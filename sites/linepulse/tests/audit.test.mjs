import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import worker from '../dist/server/index.js'
import {engine} from './engine.mjs'
const call=(path,body)=>worker.fetch(new Request('http://localhost/'+path,{
  headers:{'x-probe':'1'},...body && {method:'POST',body}
}))
test('preview contains source page',async()=>assert.equal(await(await call('')).text(),readFileSync('index.html','utf8')))
test('ping bypasses caches',async()=>{
  const r=await call('ping')
  assert.match(r.headers.get('cache-control'),/no-store/)
  assert.equal(await r.text(),'ok')
})
test('probe header required',async()=>assert.equal((await worker.fetch(new Request('http://localhost/down'))).status,403))
test('unknown route',async()=>assert.equal((await call('missing')).status,404))
for(const [n,count] of [[0,1],[1,1],[4,4],[128,128],[129,128]])
  test('download n='+n,async()=>assert.equal((await(await call('down?n='+n)).arrayBuffer()).byteLength,count*65536))
test('8 MiB upload',async()=>assert.equal(await(await call('up',new Uint8Array(8388608))).text(),'8388608'))
test('oversized upload',async()=>assert.equal((await call('up',new Uint8Array(8388609))).status,413))
for(const [counts,d,u] of [[[0,0,0],0,0],[[1,0,0],32,2],[[0,1,0],7,7],[[0,0,1],7,3],[[1,2,1],50,17]]){
  test('planner '+counts,()=>{
    const html=readFileSync('index.html','utf8'), fields={plan:{value:500},estimate:{},planResult:{}}
    vm.runInNewContext(html.slice(html.indexOf('function planner()'),html.indexOf(";['4K streams'"))+';planner()',
      {counts,by:id=>fields[id],result:[342,43]})
    assert.ok(fields.estimate.textContent.includes(d+' Mbps down / '+u+' Mbps up'))
    assert.match(fields.planResult.textContent,/68%/)
  })
}
test('cancel saves no result',async()=>{
  const c=engine((_,o)=>new Promise((resolve,reject)=>o.signal.addEventListener('abort',()=>reject(o.signal.reason))))
  const run=c.by('start').onclick()
  await c.by('start').onclick()
  await run
  assert.match(c.by('status').textContent,/Cancelled/)
  assert.equal(c.rows.length,0)
})
for(const [label,request] of [['HTTP error',()=>new Response(null,{status:503})],['invalid ping',()=>new Response('wrong')],
  ['short download',p=>new Response(p==='/ping'?'ok':'x')],['lost route',()=>{throw Error('offline')}]])
  test(label,async()=>{
    const c=engine(request)
    await c.by('start').onclick()
    assert.match(c.by('status').textContent,/interrupted/)
    assert.equal(c.rows.length,0)
    assert.equal(c.controller,null)
  })
test('warmup excluded, median, jitter, history cap and payload budgets',async()=>{
  let time=0,d=0,u=0
  const timings=[501,8,2,6,10,4,12]
  const c=engine((p,o)=>{
    if(p==='/ping'){time+=timings.shift();return new Response('ok')}
    time+=50
    if(o.body){u+=o.body.length;return new Response(String(o.body.length))}
    const n=Number(p.split('=')[1])*65536
    d+=n
    return new Response(new Uint8Array(n))
  },{now:()=>time})
  c.rows=Array(30).fill([])
  await c.by('start').onclick()
  assert.equal(c.result[2],7)
  assert.equal(c.result[3],5.6)
  assert.equal(d,24*1024**2)
  assert.equal(u,d)
  assert.equal(JSON.parse(c.localStorage.linepulse).length,30)
})
for(const mode of ['cancel after first block','failed upload','wrong upload count','storage denied']){
  test(mode,async()=>{
    let d=0,u=0,t=0
    const c=engine((p,o)=>{
      t+=100
      if(p==='/ping')return new Response('ok')
      if(o.body){
        u+=o.body.length
        if(mode==='failed upload')return new Response(null,{status:413})
        return new Response(mode==='wrong upload count'?'0':String(o.body.length))
      }
      if(d && mode==='cancel after first block'){
        c.by('start').onclick()
        o.signal.throwIfAborted()
      }
      const n=Number(p.split('=')[1])*65536
      d+=n
      return new Response(new Uint8Array(n))
    },{now:()=>t})
    if(mode==='storage denied')c.localStorage={set linepulse(value){throw Error('Storage denied')}}
    await c.by('start').onclick()
    if(mode==='storage denied'){
      assert.match(c.by('status').textContent,/session only/)
      assert.equal(c.rows.length,1)
    }else{
      assert.equal(c.rows.length,0)
      assert.equal(c.result,null)
      assert.deepEqual([d,u],mode.startsWith('cancel')?[262144,0]:[25165824,262144])
    }
  })
}
