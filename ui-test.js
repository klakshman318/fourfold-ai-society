'use strict'
// Exercise the UI's scripts without a browser or network.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let paintCount=0
const ctx={translate(){},scale(){},save(){},restore(){},drawImage(){},clearRect(){},fillRect(...x){assert(x.every(Number.isFinite));paintCount++}}
const elements=new Map(),storage=new Map()
const element=()=>({style:{},dataset:{},value:'',innerHTML:'',clientWidth:900,clientHeight:650,scrollTop:0,scrollHeight:700,
 classList:{toggle(){}},setAttribute(){},getContext:()=>ctx,showModal(){this.open=true},close(){this.open=false},querySelector:()=>element(),reportValidity:()=>true})
const ids=new Set([...fs.readFileSync('dist/index.html','utf8').matchAll(/id="([^"]+)"/g)].map(m=>m[1]))
const getElementById=id=>{
 if(!ids.has(id)&&!/^pop[0-3]$|^(ht|he|results|more|reset|speed|seed)$/.test(id))throw Error('Unknown element '+id)
 if(!elements.has(id))elements.set(id,element())
 return elements.get(id)
}
const zones=Array.from({length:4},element)
const rates=[1,5,20].map(rate=>({...element(),dataset:{rate}}))
const document={createElement:element,getElementById,querySelectorAll:q=>q==='.zone canvas'?zones:q==='[data-rate]'?rates:[],addEventListener(){}}
const localStorage={setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)}
const sandbox={console,document,localStorage,window:{addEventListener(){}},matchMedia:()=>({matches:false}),setInterval(){},assert}
vm.createContext(sandbox)
function run(code){return vm.runInContext(code,sandbox)}
if(process.argv[2]){
 const html=fs.readFileSync(process.argv[2],'utf8')
 const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
 assert.equal(scripts.length,4)
 for(const m of scripts)run(m[1])
}else for(const file of ['engine','map','app','clock'])run(fs.readFileSync('dist/'+file+'.js','utf8'))
run(`
assert.equal($('living').textContent,40)
$('pause').onclick()
assert(!playing)
$('skip').onclick()
assert.equal(s.time,1440)
$('plus').onclick()
assert.equal(z,1.25)
$('zoom').onclick()
assert.equal(z,1)
switchView('agents')
assert($('page').innerHTML.includes('Arlo'))
switchView('insights')
assert($('page').innerHTML.includes('Survivors'))
switchView('world')
for(const id of ['agent.1.2','town.3','vote.'+s.events.findIndex(e=>e.type==='vote'),'history','settings','mode','rules']){
 panel(id)
 assert($('body').innerHTML.length>40)
}
for(let i=0;i<14;i++)$('skip').onclick()
assert.equal(s.phase,'done')
assert.equal($('live').textContent,'Complete')
draw()
`)
assert(paintCount>20000)
console.log('UI logic passed including pause, zoom, day skip, agent, town, ballot, history, insights and final state.',paintCount,'drawing operations.')

