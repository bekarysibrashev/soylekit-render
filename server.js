import {createServer} from 'node:http'
import {readFileSync,readdirSync} from 'node:fs'
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',jpg:'image/jpeg',mp3:'audio/mpeg'}
const assets=new Map(readdirSync('dist').filter(f=>types[f.split('.').pop()]).map(f=>['/'+f,[types[f.split('.').pop()],readFileSync('dist/'+f)]]))
createServer((req,res)=>{
 const path=req.url.split('?')[0]
 if(req.method==='POST'&&/^\/click\/(hero|price|audit)$/.test(path)){
  console.log('whatsapp_click',path)
  return res.writeHead(204).end()
 }
 const file=assets.get(path==='/'?'/index.html':path)
 if(file&&['GET','HEAD'].includes(req.method))return res.writeHead(200,{'Content-Type':file[0],'Content-Length':file[1].length}).end(file[1])
 res.writeHead(404).end()
}).listen(Number(process.env.PORT||10000),'0.0.0.0')
