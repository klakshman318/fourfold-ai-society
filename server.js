'use strict'
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const Sim=require('./dist/engine'),{config,decide}=require('./providers')
process.chdir(__dirname)
const cloud=process.argv.includes('--providers')
const cfg=cloud?config(process.env):[]
const models=cloud?cfg.map(c=>c.model):null
const rate=Number(process.env.SPEED||0)
if(![0,1,5,20].includes(rate))throw Error('SPEED must be 0, 1, 5 or 20')
const file=cloud?'provider-run.json':'local-run.json'
const run=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{state:Sim.create(Math.floor(Math.random()*2147483646)+1,models),pending:{},attempts:0,stamp:Date.now(),rate}
const s=run.state
if(JSON.stringify(s.models)!==JSON.stringify(models)||run.rate!==rate)throw Error('Models or speed changed. Archive '+file+' elsewhere to start a new run.')
const cap=Number(process.env.MAX_CALLS||400)
if(!Number.isSafeInteger(cap)||cap<1)throw Error('Invalid MAX_CALLS')
function save(){
 fs.writeFileSync(file+'.tmp',JSON.stringify(run),{mode:0o600})
 fs.renameSync(file+'.tmp',file)
}
let busy=false,error='',status=''
const ms=rate===0?60000:125/rate
async function decisions(){
 for(let attempt=0;attempt<3;attempt++){
  const missing=s.towns.filter(t=>!run.pending[t.id])
  if(!missing.length)break
  if(run.attempts+missing.filter(t=>Sim.alive(t).length).length>cap){error='Request limit reached. Review MAX_CALLS before restarting.';return}
  status='Waiting for '+missing.map(t=>Sim.names[t.id]).join(', ')+' · '+s.phase+' · attempt '+(attempt+1)
  run.attempts+=missing.filter(t=>Sim.alive(t).length).length
  save()
  const failures=[]
  await Promise.all(missing.map(async t=>{
   try{run.pending[t.id]=await decide(s,t,cfg[t.id])}
   catch(e){failures.push(Sim.names[t.id]+' · '+e.message)}
  }))
  save()
  if(!failures.length)break
  console.warn(failures.join(' | '))
  if(attempt===2){error=failures.join(' | ')+'. Clock stopped. Check configuration and restart to retry.';return}
  await new Promise(done=>setTimeout(done,3000*(attempt+1)))
 }
 Sim.resolve(s,run.pending);run.pending={};status='';save()
}
async function update(){
 if(busy||error||s.phase==='done')return
 busy=true
 try{
  if(s.phase==='plan'||s.phase==='vote'){await decisions();return}
  const due=Math.min(Sim.END-s.time,Math.floor((Date.now()-run.stamp)/ms))
  if(due>0){
   let before=s.time
   Sim.advance(s,due)
   run.stamp+=(s.time-before)*ms
   save()
  }
 }catch(e){console.error(e.message);error='Run suspended. Check server log and disk access.'}
 finally{busy=false}
}
const staticFiles=['index.html','app.js','engine.js','clock.js','map.js','style.css']
const server=http.createServer((req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('Cross-Origin-Resource-Policy','same-origin')
 const send=(code,type,value)=>{res.writeHead(code,{'Content-Type':type+'; charset=utf-8'});res.end(value)}
 if(req.method!=='GET'||!['127.0.0.1:5189','localhost:5189'].includes(req.headers.host))return send(403,'text/plain','Forbidden')
 if(req.url==='/state')return send(200,'application/json',JSON.stringify({state:s,rate,error,status:status||(cloud?'Provider mode · '+run.attempts+' of '+cap+' requests used':'')}))
 let f=req.url==='/'?'index.html':req.url.slice(1)
 if(!staticFiles.includes(f))return send(404,'text/plain','Missing')
 let data=fs.readFileSync(path.join('dist',f),'utf8')
 if(f==='index.html')data=data.replace('<head>','<head><script>window.FOURFOLD_SERVER=true</script>')
 send(200,f.endsWith('.css')?'text/css':f.endsWith('.js')?'text/javascript':'text/html',data)
})
server.listen(5189,'127.0.0.1',()=>{
 console.log('Fourfold at http://127.0.0.1:5189/ · '+(cloud?'Live provider mode':'Local rules')+' · '+(rate?rate+'x':'real time'))
 save();update();setInterval(update,rate?300:2000)
})

