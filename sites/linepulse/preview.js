import http from 'node:http'
import app from './dist/server/index.js'
http.createServer(async(req,res)=>{
let r=await app.fetch(new Request('http://localhost'+req.url,{headers:req.headers,method:req.method,...(req.method==='POST'?{body:req,duplex:'half'}:{})}))
res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
}).listen(Number(process.env.PORT||process.argv[process.argv.indexOf('--port')+1])||5173,'0.0.0.0')
