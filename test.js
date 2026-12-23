'use strict'
const assert=require('node:assert/strict')
const S=require('./dist/engine')
const {decide,validate,config}=require('./providers')
async function test(){
 const counts={}
 for(let seed=1;seed<=25;seed++){
  const s=S.advance(S.create(seed),S.END+300)
  assert.equal(s.phase,'done')
  assert.equal(s.daily.length,15)
  assert.equal(s.time,21600)
  assert.equal(s.towns.length,4)
  for(const t of s.towns){
   assert.equal(t.agents.length,10)
   for(const a of t.agents){
    assert(a.energy>=0&&a.energy<=100)
    assert(a.credits>=0)
    assert.equal(!a.energy,a.died!=null)
    if(!a.energy)assert(!s.events.some(e=>e.town===t.id&&e.agent===a.id&&e.at>a.died))
   }
  }
  for(const e of s.events){
   counts[e.type]=(counts[e.type]||0)+1
   if(e.type==='vote'){
    assert(e.winners.length*e.prize<=48)
    assert(!e.rows.some(r=>r.id===r.vote))
   }
  }
  if(seed===1)console.log('Seed 1 survivors',s.towns.map(t=>S.alive(t).length))
 }
 for(const k of ['energy','steal','burn','punch','law','vote','death'])assert(counts[k]>0)
 assert.equal(JSON.stringify(S.advance(S.create(5),960)),JSON.stringify(S.advance(JSON.parse(JSON.stringify(S.advance(S.create(5),530))),430)))
 console.log('25 full simulations passed',counts)
 assert.throws(()=>config({}))
 const s=S.create(2,['OpenAI','Claude','Grok','Gemini'])
 assert.equal(S.advance(s,500).time,0)
 const c={key:'mock',model:'mock'}
 await assert.rejects(decide(s,s.towns[0],c,async()=>({ok:false,status:429})),/429/)
 await assert.rejects(decide(s,s.towns[1],c,async()=>{throw Error('mock')}),/Network/)
 assert.throws(()=>validate(s,s.towns[2],'[]'))
 let calls=0
 while(s.phase!=='done'){
  const rows=await Promise.all(s.towns.map(async t=>{
   const live=S.alive(t)
   let arr=live.map((a,j)=>s.phase==='plan'?{id:a.id,action:'pitch',work:'help the town'}:{id:a.id,vote:live.length===1?null:live[(j+1)%live.length].id,seats:4,fine:1})
   if(live.length){
    assert.throws(()=>validate(s,t,JSON.stringify([...arr,arr[0]])))
    assert.throws(()=>validate(s,t,JSON.stringify([{...arr[0],action:'punch',target:arr[0].id,vote:arr[0].id},...arr.slice(1)])))
   }
   return decide(s,t,c,async(url,opts)=>{
    calls++
    assert(url.startsWith('https://'))
    assert(!opts.body.includes('API_KEY'))
    const text=JSON.stringify(arr)
    const json=async()=>t.id===1?{content:[{type:'text',text}]}:t.id===3?{candidates:[{content:{parts:[{text}]}}]}:{output:[{content:[{type:'output_text',text}]}]}
    return {ok:true,json}
   })
  }))
  S.resolve(s,rows)
  S.advance(s,21600)
 }
 assert.equal(s.daily.length,15)
 assert.equal(calls,360)
 console.log('Provider simulation passed with',calls,'mock responses, including validation and failure tests.')
}
test().catch(e=>{console.error(e);process.exitCode=1})

