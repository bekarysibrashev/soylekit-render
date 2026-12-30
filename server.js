import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
const assets=new Map(Object.entries({'index.html':'text/html; charset=utf-8','site.css':'text/css','phone.png':'image/png','favicon.svg':'image/svg+xml','site.js':'text/javascript'}).map(([file,type])=>[file==='index.html'?'/':'/'+file,[type,readFileSync('dist/'+file)]]))
createServer((req,res)=>{
 const path=req.url.split('?')[0]
 res.setHeader('X-Content-Type-Options','nosniff')
 if(['GET','HEAD'].includes(req.method)&&assets.has(path)){
  const [type,data]=assets.get(path)
  return res.writeHead(200,{'Content-Type':type}).end(data)
 }
 res.writeHead(404).end()
}).listen(Number(process.env.PORT||10000),'0.0.0.0')
