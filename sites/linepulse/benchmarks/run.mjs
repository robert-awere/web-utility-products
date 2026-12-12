// Real loopback HTTP. Emulate a link by delaying each response until its
// scheduled delivery time. No kernel traffic shaping or external traffic.
import http from 'node:http'
import {setTimeout as wait} from 'node:timers/promises'
import {writeFileSync} from 'node:fs'
import worker from '../dist/server/index.js'
import {engine} from '../tests/engine.mjs'
const profiles=[[5,1,150],[10,2,100],[25,5,60],[50,10,40],[100,20,30],[250,50,20],[500,100,20],[1000,500,5]]
const median=a=>{const b=[...a].sort((x,y)=>x-y);return (b[4]+b[5])/2}
async function run([down,up,rtt]){
  let downBytes,upBytes,maxUpload,requests
  const server=http.createServer(async(req,res)=>{
    const start=performance.now()
    const body=req.method==='POST'?{body:req,duplex:'half'}:{}
    const response=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:req.headers,...body}))
    const payload=Buffer.from(await response.arrayBuffer())
    const sent=Number(req.headers['content-length']||0)
    const received=req.url.startsWith('/down')?payload.length:0
    upBytes+=sent;downBytes+=received;requests++;maxUpload=Math.max(maxUpload,sent)
    const duration=rtt+0.008*(sent/up+received/down)
    await wait(Math.max(0,start+duration-performance.now()))
    res.writeHead(response.status,Object.fromEntries(response.headers))
    res.end(payload)
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const request=(path,options)=>fetch('http://127.0.0.1:'+server.address().port+path,options)
  const runs=[]
  try{
    for(let trial=1;trial<=10;trial++){
      upBytes=downBytes=requests=maxUpload=0
      const ctx=engine(request)
      const start=performance.now()
      await ctx.by('start').onclick()
      if(!ctx.result)throw Error(ctx.failure)
      const [download,upload,ping,jitter]=ctx.result
      runs.push({trial,download,upload,ping,jitter,downBytes,upBytes,maxUpload,requests,ms:Math.round(performance.now()-start)})
    }
    const stats={}
    for(const [key,target] of Object.entries({download:down,upload:up,ping:rtt})){
      const values=runs.map(r=>r[key])
      stats[key]={median:median(values),min:Math.min(...values),max:Math.max(...values),
        medianAbsolutePercentError:+median(values.map(v=>100*Math.abs(v-target)/target)).toFixed(2)}
    }
    return {down,up,rtt,stats,runs}
  }finally{server.close()}
}
const data=await Promise.all(profiles.map(run))
writeFileSync('reports/loopback.json',JSON.stringify(data,null,2)+'\n')
console.table(data.map(({down,up,rtt,stats})=>({down,up,rtt,d:stats.download.median,u:stats.upload.median,ping:stats.ping.median,de:stats.download.medianAbsolutePercentError,ue:stats.upload.medianAbsolutePercentError})))
