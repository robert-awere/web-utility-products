let block
export default {async fetch(req){
const u=new URL(req.url),headers={'Cache-Control':'no-store, no-transform','Content-Type':'application/octet-stream'}
if(u.pathname==='/')return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8'}})
if(req.headers.get('x-probe')!=='1')return new Response(null,{status:403})
if(u.pathname==='/ping')return new Response('ok',{headers})
if(u.pathname==='/down'){
block ??=crypto.getRandomValues(new Uint8Array(65536));let n=Math.min(128,Math.max(1,parseInt(u.searchParams.get('n'))||1))
return new Response(new ReadableStream({pull(c){c.enqueue(block.slice());if(!--n)c.close()}}),{headers})
}
if(u.pathname==='/up'&&req.method==='POST'){
let size=0;for await(const b of req.body){size+=b.length;if(size>8388608)return new Response(null,{status:413})}
return new Response(String(size),{headers})
}
return new Response(null,{status:404})
}}
