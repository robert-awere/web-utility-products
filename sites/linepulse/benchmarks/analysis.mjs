import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {engine} from '../tests/engine.mjs'
const data=JSON.parse(readFileSync('reports/loopback.json'))
assert.equal(data.length,8)
const all=data.flatMap(p=>p.runs)
assert.equal(all.length,80)
console.log('Target D/U, RTT, ideal sequential D/U, mean payload MiB down/up, uploads over 4.5 MB')
for(const {down,up,rtt,runs} of data){
  assert.equal(runs.length,10)
  let t=0
  const c=engine((path,{body})=>{
    t+=rtt
    if(path==='/ping')return new Response('ok')
    if(body){t+=body.length*.008/up;return new Response(String(body.length))}
    const size=Number(path.split('=')[1])*65536
    t+=size*.008/down
    return new Response(new Uint8Array(size))
  },{now:()=>t})
  await c.by('start').onclick()
  assert.equal(c.result[2],rtt)
  const average=k=>(runs.reduce((s,r)=>s+r[k],0)/10/2**20).toFixed(2)
  console.log(down,up,rtt,...c.result.slice(0,2),average('downBytes'),average('upBytes'),runs.filter(r=>r.maxUpload>4500000).length)
}
const mean=key=>all.reduce((sum,r)=>sum+r[key],0)/all.length
console.log('Mean bytes down, up, requests, ms', ...['downBytes','upBytes','requests','ms'].map(mean))
// Input prices and exclusions are documented in ECONOMICS.md.
console.log('Tests, full-cap outbound GiB, hosting USD, USD/1k, margins at 2/5/8 RPM, 1.5 tests/view')
for(const n of [10000,100000,1000000]){
  const traffic=n*24/1024
  const cost=20+24+Math.max(0,traffic-4000)*.01
  console.log(n,traffic,cost.toFixed(2),(cost*1000/n).toFixed(3),...[2,5,8].map(r=>(r*n/1500-cost).toFixed(2)))
}
