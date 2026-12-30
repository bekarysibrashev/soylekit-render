import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
const assets=new Map(Object.entries({'index.html':'text/html; charset=utf-8','site.css':'text/css','phone.png':'image/png','favicon.svg':'image/svg+xml','site.js':'text/javascript'}).map(([file,type])=>[file==='index.html'?'/':'/'+file,[type,readFileSync('dist/'+file)]]))
createServer(async(req,res)=>{
 const path=req.url.split('?')[0]
 const reply=(status,ok=false)=>res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify({ok}))
 res.setHeader('X-Content-Type-Options','nosniff')
 if(['GET','HEAD'].includes(req.method)&&assets.has(path)){
  const [type,data]=assets.get(path)
  return res.writeHead(200,{'Content-Type':type}).end(data)
 }
 if(path!=='/api/leads'||req.method!=='POST')return reply(404)
 if(req.headers['sec-fetch-site']==='cross-site'||!req.headers['content-type']?.startsWith('application/json'))return reply(400)
 try{
  const chunks=[]
  let size=0
  for await(const chunk of req){
   if((size+=chunk.length)>1600)return reply(413)
   chunks.push(chunk)
  }
  const upstream=await fetch('https://soylekit.enthusiastichill1.chatgpt.site/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:Buffer.concat(chunks),redirect:'error',signal:AbortSignal.timeout(12000)})
  if(upstream.status===400)return reply(400)
  if(upstream.ok&&(await upstream.json()).ok===true)return reply(200,true)
 }catch{}
 return reply(502)
}).listen(Number(process.env.PORT||10000),'0.0.0.0')
