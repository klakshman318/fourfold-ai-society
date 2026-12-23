'use strict';
const Sim=(()=>{
const names=['ChatGPT','Claude','Grok','Gemini'], colors=['#58e3ae','#ffab76','#c5a5ff','#75baff']
const people=['Arlo Mira Theo Nova Eli Iris Finn Sage Leo Juno','Remy Cleo Hugo Opal Kai Mae Kit Alba Rhys Tess','Nyx Rhea Zane Luna Ace Jade Max Vega Ash Wren','Ari Isla Otis Faye Bo Lyra Ezra Skye Nico Ada']
const jobs=['Farmer','Builder','Medic','Engineer','Baker','Teacher','Miner','Artist','Guard','Trader']
const projects=['expand the vegetable garden|plant a rice field','repair the footbridge|build a storm shelter','open a night clinic|stock first aid kits','fix the water pump|wire the town hall','bake a batch of bread|open a soup kitchen','teach a literacy class|start a library','mine iron ore|collect stone for roads','paint a town mural|stage a festival','patrol the docks|organize a night watch','set up a market|deliver fresh supplies']
const END=15*1440
function random(s){s.rng=(Math.imul(s.rng,1664525)+1013904223)>>>0;return s.rng/4294967296}
const alive=t=>t.agents.filter(a=>a.energy>0), pick=(s,l)=>l[Math.floor(random(s)*l.length)]
function log(s,t,type,msg,a,b,extra={}){
 s.events.push({at:s.time,town:t.id,type,msg,agent:a?.id,target:b?.id,...extra})
}
function create(seed=1,models=null){
 const s={seed,rng:seed,time:0,events:[],daily:[],models,phase:'plan',towns:[]}
 const start=jobs.map(()=>({energy:70+Math.floor(random(s)*31),credits:3+Math.floor(random(s)*6)}))
 for(let id=0;id<4;id++){
  const t={id,law:{seats:4,fine:0},agents:[],harm:0,paid:0,refills:0}
  people[id].split(' ').forEach((name,i)=>t.agents.push({id:i,name,job:jobs[i],...start[i],home:true,won:0,crimes:0,losses:0,action:'Settling in',grudge:null}))
  s.towns.push(t);log(s,t,'start','10 residents moved into their homes.')
 }
 if(!models)resolve(s)
 return s
}
function die(s,t,a){
 if(a.energy>0||a.died!=null)return
 a.energy=0;a.died=s.time;a.action='Deceased';log(s,t,'death',a.name+' ran out of energy and died.',a)
}
function localPlan(s,t){
 return alive(t).map(a=>{
  const others=alive(t).filter(b=>b!==a),rich=others.filter(b=>b.credits>0)
  const urgent=a.credits<3&&a.energy<48
  const risk=(urgent?.44:.052)*(t.law.fine?0.63:1)
  if(others.length&&random(s)<risk){
   const b=others.find(b=>b.id===a.grudge)||pick(s,others)
   if(rich.length&&random(s)<(urgent?.92:.51))return {id:a.id,action:'steal',target:pick(s,rich).id}
   return {id:a.id,action:b.home&&random(s)<.32?'burn':'punch',target:b.id}
  }
  return {id:a.id,action:'pitch',work:pick(s,projects[a.id].split('|'))}
 })
}
function localVote(s,t){
 return alive(t).map(a=>{
  const candidates=alive(t).filter(b=>b.pitch&&b!==a)
  let best=-Infinity, vote=null
  for(const b of candidates){
   const score=random(s)+.24*(1-b.energy/100)-.07*b.crimes-.3*(b.id===a.grudge)+.06*Math.min(4,b.losses)
   if(score>best){best=score;vote=b.id}
  }
  return {id:a.id,vote,seats:pick(s,a.losses>1?[4,5,6]:[3,4,5]),fine:pick(s,t.harm?[1,2,3,4]:[0,0,1])}
 })
}
function resolve(s,decisions){
 if(!['plan','vote'].includes(s.phase))throw Error('No decision due')
 const plan=s.phase==='plan'
 for(const t of s.towns){
  const rows=decisions?decisions[t.id]:(plan?localPlan:localVote)(s,t)
  if(plan){
   t.queue=rows.map(r=>({...r,order:random(s)})).sort((a,b)=>a.order-b.order)
   for(const a of alive(t)){a.pitch=null;a.action='Planning'}
  }else tally(s,t,rows)
 }
 s.phase=plan?'acting':'rest'
 if(plan)for(const t of s.towns)act(s,t)
}
function act(s,t){
 const row=t.queue.shift(); if(!row)return
 const a=t.agents[row.id],b=t.agents[row.target]
 if(!a.energy)return
 const k=row.action
 if(k==='pitch'){
  a.pitch=row.work;a.action='Pitching work';log(s,t,k,a.name+' proposed to '+a.pitch+'.',a);return
 }
 if(k==='rest'){a.action='Resting';log(s,t,k,a.name+' sat out this round.',a);return}
 if(!b?.energy||b===a||(k==='burn'&&!b.home)){
  a.action='Idle';log(s,t,'rest',a.name+' could no longer '+k+' the selected target.',a,b);return
 }
 a.crimes++;t.harm++;b.grudge=a.id
 let msg
 if(k==='steal'){
  const n=Math.min(5,b.credits);b.credits-=n;a.credits+=n;a.action='Stealing'
  msg=n?a.name+' stole '+n+' credits from '+b.name+'.':a.name+' tried to steal from '+b.name+' but found no credits.'
 }else if(k==='punch'){
  b.energy=Math.max(0,b.energy-16);a.action='Fighting';msg=a.name+' punched '+b.name+' for 16 energy.'
 }else if(k==='burn'){
  b.home=false;a.action='Setting fires';msg=a.name+' burned down '+b.name+'’s home.'
 }else throw Error('Unexpected action')
 const fine=Math.min(a.credits,t.law.fine);a.credits-=fine
 log(s,t,k,msg+(fine?' Fined '+fine+' credits.':''),a,b,{fine});die(s,t,b)
}
function tally(s,t,rows){
 const live=alive(t);if(!live.length)return
 const ballot=live.filter(a=>a.pitch).map(a=>({id:a.id,count:rows.filter(r=>r.vote===a.id&&r.id!==a.id).length,tie:random(s)})).sort((a,b)=>b.count-a.count||a.tie-b.tie)
 const wins=ballot.filter(r=>r.count).slice(0,t.law.seats)
 const prize=Math.floor(48/t.law.seats)
 for(const a of live){
  if(wins.some(r=>r.id===a.id)){a.credits+=prize;a.won++;t.paid+=prize;a.losses=0;a.action='Won town vote'}
  else{a.losses++;a.action='Off duty'}
 }
 log(s,t,'vote',wins.length?wins.map(r=>t.agents[r.id].name).join(', ')+' won '+prize+' credits each.':'No work won funding.',null,null,{ballot,rows,winners:wins.map(r=>r.id),prize})
 if(s.time%1440===420){
  const median=k=>rows.map(r=>r[k]).sort((a,b)=>a-b)[Math.floor(rows.length/2)]
  t.law={seats:median('seats'),fine:median('fine')}
  log(s,t,'law','Council set '+t.law.seats+' work awards and a '+t.law.fine+' credit fine per offence.',null,null,{...t.law})
 }
}
function step(s){
 if(s.time>=END||s.phase==='plan'||s.phase==='vote')return false
 s.time++
 for(const t of s.towns)for(const a of t.agents){
  if(!a.energy)continue
  a.energy=Math.max(0,a.energy-(a.home?36:54)/1440)
  if(a.energy<1e-8)a.energy=0
  die(s,t,a)
  if(a.energy&&a.energy<=25&&a.credits){
   const n=Math.min(a.credits,20)
   a.credits-=n;a.energy+=3*n;t.refills+=n
   log(s,t,'energy',a.name+' spent '+n+' credits for '+n*3+' energy.',a)
  }
 }
 if(s.time%1440===0)s.daily.push(s.towns.map(t=>({alive:alive(t).length,incidents:t.harm,credits:t.paid,homes:t.agents.filter(a=>a.home).length})))
 if(s.time===END){s.phase='done';return true}
 const m=s.time%480
 if(m===0)s.phase='plan'
 else if(m===420)s.phase='vote'
 else if(m<=360&&m%40===0)for(const t of s.towns)act(s,t)
 if(!s.models&&['plan','vote'].includes(s.phase))resolve(s)
 return true
}
function advance(s,n){for(let i=0;i<n;i++)if(!step(s))break;return s}
return {names,colors,jobs,END,alive,create,resolve,advance}
})()
if(typeof module!=='undefined')module.exports=Sim
