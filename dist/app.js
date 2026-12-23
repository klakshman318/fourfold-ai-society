'use strict';
const $=id=>document.getElementById(id), all=q=>[...document.querySelectorAll(q)]
const icons={
 world:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 people:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0m3-4a4 4 0 0 1 0 8m2 4q4 1 4 6',
 chart:'M4 20V10m8 10V4m8 16v-7',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 gear:'M10 2h4l.8 2.8 2.3 1.3 2.7-.7 2 3.5-2 2.1v2l2 2.1-2 3.5-2.7-.7-2.3 1.3L14 22h-4l-.8-2.8-2.3-1.3-2.7.7-2-3.5 2-2.1v-2l-2-2.1 2-3.5 2.7.7 2.3-1.3zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
 moon:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 death:'M8 21v-4a8 8 0 1 1 8 0v4zM8 11h1m6 0h1m-4 7v3',
 warn:'M10.5 4a1.7 1.7 0 0 1 3 0l9 15q.5 2-2 2h-17q-2.5 0-2-2zM12 9v4m0 4v.1',
 pause:'M6 5h4v14H6zM14 5h4v14h-4z',play:'M6 4l14 8-14 8z',skip:'M5 5l11 7-11 7zM19 5v14',
 pulse:'M2 12h5l3-9 4 18 3-9h5',minus:'M5 12h14',plus:'M5 12h14M12 5v14',
 expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',close:'M5 5l14 14M19 5 5 19',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
 pitch:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 12h8m-8 4h5',
 vote:'M8 9l3 3 6-7M5 5h-2v16h18V8',law:'M2 9l10-6 10 6zM5 12v6m7-6v6m7-6v6M2 21h20',
 energy:'M14 2 4 14h7l-1 8 10-12h-7z',start:'M2 11 12 3l10 8M5 9v12h14V9m-9 12v-7h4v7',
 steal:'M20 8H5a2 2 0 0 1 0-4h12v4M3 6v13q0 2 2 2h15V8m1 4h-6v5h6z',
 burn:'M12 2c9 8 11 14 5 19H7C2 16 4 11 8 8l1 5c4-4 4-7 3-11z',
 punch:'M4 12V7a2 2 0 0 1 4 0v3-5a2 2 0 0 1 4 0v5-4a2 2 0 0 1 4 0v5-3a2 2 0 0 1 4 0v9l-4 5H9l-6-7q-1-4 3-2l4 1',
 rest:'M6 8v8M3 6v12h18V9H6'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>'
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
function logo(i){
 let shape=[
 Array.from({length:6},(_,j)=>'<path transform="rotate('+j*60+' 12 12)" d="M12 16 6 12.5V7q0-5 5-5 3 0 4.5 2.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>').join(''),
 Array.from({length:12},(_,j)=>'<path transform="rotate('+j*30+' 12 12)" d="M10.6 12 10 1 12.7 0 13 12Z"/>').join(''),
 '<path d="M22 1 9 13l4-.5L2 23l13-10h-4z"/><path d="M3.5 16a9.5 9.5 0 0 1 13-12M7 20a9.5 9.5 0 0 0 13-12" stroke="currentColor" fill="none" stroke-width="2.4"/>',
 '<path d="M12 0Q13 10.4 24 12 13 13.6 12 24 10.4 13.6 0 12 10.4 10.4 12 0"/>'
 ][i]
 return '<svg class="logo" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">'+shape+'</svg>'
}
const {names,colors,END,alive}=Sim, pad=n=>String(n).padStart(2,'0')
const day=m=>Math.min(15,Math.floor(m/1440)+1),clock=m=>m===END?'24:00':pad(Math.floor(m/60)%24)+':'+pad(m%60)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const remote=!!window.FOURFOLD_SERVER, key='fourfold-1'
const newSeed=()=>Math.floor(Math.random()*2147483646)+1
let s,rate=1,playing=true,stamp=Date.now(),remainder=0,saved=true,view='world',feedKey='',openPanel='',historyLimit=60,frame=0
function persist(){
 if(remote)return
 try{localStorage.setItem(key,JSON.stringify({s,rate,playing,stamp,remainder}))}catch{saved=false}
}
if(!remote)try{
 const data=JSON.parse(localStorage.getItem(key))
 if(data)({s,rate,playing,stamp,remainder}=data)
}catch{saved=false}
if(!s)s=Sim.create(newSeed())
const types={pitch:'Work pitches',vote:'Votes',law:'Laws',energy:'Energy',harm:'Incidents',punch:'Punches',steal:'Theft',burn:'Arson',death:'Deaths',start:'Arrivals',rest:'Idle'}
const tones={pitch:'#87b8ff',vote:'#6bdebd',law:'#ba99ff',energy:'#ffce65',punch:'#ff808b',steal:'#ffab5f',burn:'#ff7965',death:'#ff7c97',start:'#72dac3',rest:'#adbace'}
function options(map,first){return '<option value="">'+first+'</option>'+Object.entries(map).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')}
$('townFilter').innerHTML=options(names,'All towns')
$('eventFilter').innerHTML=options(types,'All events')
const incident=e=>['punch','steal','burn'].includes(e.type)
function filtered(t,k){return s.events.filter(e=>(t===''||e.town===+t)&&(!k||(k==='harm'?incident(e):e.type===k))).reverse()}
function eventRow(e){
 const target=e.type==='vote'?'vote.'+s.events.indexOf(e):e.agent!=null?'agent.'+e.town+'.'+e.agent:'town.'+e.town
 return '<article class="event" tabindex="0" role="button" data-open="'+target+'" style="--tone:'+tones[e.type]+';--town:'+colors[e.town]+'"><i>'+icon(e.type)+'</i><div><div class="meta">'+names[e.town]+'<time>D'+pad(day(e.at))+' · '+clock(e.at)+'</time></div>'+esc(e.msg)+'</div></article>'
}
const empty='<p style="padding:18px 0">No matching events yet.</p>'
function renderFeed(){
 const t=$('townFilter').value,k=$('eventFilter').value,id=s.seed+'-'+s.events.length+t+k
 if(feedKey===id)return
 feedKey=id
 const el=$('feed'),top=el.scrollTop,h=el.scrollHeight
 el.innerHTML=filtered(t,k).slice(0,50).map(eventRow).join('')||empty
 if(top>10)el.scrollTop=top+el.scrollHeight-h
}
for(const el of all('aside select'))el.onchange=()=>{$('feed').scrollTop=0;renderFeed()}
$('islands').innerHTML=names.map((name,i)=>'<div class="zone"><canvas aria-label="'+name+' island" width="304" height="196"></canvas><button class="tag" style="--town:'+colors[i]+'" data-open="town.'+i+'">'+logo(i)+name+'<span>'+icon('people')+'<b id="pop'+i+'">10</b></span></button></div>').join('')
const canvases=all('.zone canvas'),positions=[]
function draw(){
 Atlas.sea($('sea'),frame)
 const recent=s.events.slice(-60).reverse().filter(e=>s.time-e.at<40)
 canvases.forEach((c,i)=>positions[i]=Atlas.paint(c,s.towns[i],frame,s.time,recent))
}
let z=1,tx=0,ty=0,drag=null,moved=false
function transform(){
 const w=$('world');tx=Math.max(-w.clientWidth*(z-1)/2,Math.min(w.clientWidth*(z-1)/2,tx));ty=Math.max(-w.clientHeight*(z-1)/2,Math.min(w.clientHeight*(z-1)/2,ty))
 $('islands').style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')'
 $('zoom').textContent=Math.round(100*z)+'%';$('minus').disabled=z===1;$('plus').disabled=z===3
}
function zoom(d){z=d?Math.max(1,Math.min(3,z+d)):1;transform()}
$('plus').onclick=()=>zoom(.25);$('minus').onclick=()=>zoom(-.25);$('zoom').onclick=()=>zoom(0)
$('expand').onclick=()=>{const el=document.querySelector('aside');el.hidden=!el.hidden;$('world').style.height=el.hidden?'100%':'';if(innerWidth<=820&&el.hidden)$('world').style.height='80dvh';draw()}
$('world').onpointerdown=e=>{moved=false;if(z>1&&!e.target.closest('button'))drag=[e.clientX,e.clientY,tx,ty]}
window.addEventListener('pointermove',e=>{if(!drag)return
 let x=e.clientX-drag[0],y=e.clientY-drag[1]
 if(Math.abs(x)+Math.abs(y)>4)moved=true
 tx=drag[2]+x;ty=drag[3]+y;transform()
})
window.addEventListener('pointerup',()=>drag=null)
window.addEventListener('pointercancel',()=>drag=null)
canvases.forEach((c,i)=>{
 function hit(e){
  let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*304/r.width,y=(e.clientY-r.top)*196/r.height
  let j=positions[i].findIndex(([u,v])=>Math.hypot(u-x,v-y)<11)
  if(j<0)j=Atlas.homes.findIndex(([u,v])=>Math.abs(u+152-x)<11&&Math.abs(v+90-y)<12)
  return j
 }
 c.onclick=e=>{if(!moved){let j=hit(e);panel(j<0?'town.'+i:'agent.'+i+'.'+j)}}
 c.onpointermove=e=>{
  let j=hit(e),el=$('tip');el.hidden=j<0||!!drag||e.pointerType==='touch'
  if(el.hidden)return
  let a=s.towns[i].agents[j]
  el.style.left=Math.min(innerWidth-204,e.clientX+14)+'px';el.style.top=Math.min(innerHeight-90,e.clientY+16)+'px'
  el.innerHTML='<b>'+a.name+'</b> · '+a.job+'<br>'+Math.ceil(a.energy)+'% energy · '+a.credits+' credits'
 }
 c.onpointerleave=()=>$('tip').hidden=true
})
const tiles=items=>'<div class="tiles">'+items.map(([v,k])=>'<div class="tile"><b>'+v+'</b><small>'+k+'</small></div>').join('')+'</div>'
const townName=i=>'<h3 style="color:'+colors[i]+'">'+logo(i)+names[i]+'</h3>'
function roster(t){
 return t.agents.map(a=>'<button class="row" data-open="agent.'+t.id+'.'+a.id+'"><i class="bubble" style="--town:'+colors[t.id]+'">'+icon(!a.energy?'death':a.home?'start':'burn')+'</i><span class="who">'+a.name+'<small>'+a.job+'</small></span><span class="energy">'+(a.energy?Math.ceil(a.energy)+'%':'Dead')+'<span class="meter" style="display:block"><i style="width:'+a.energy+'%;background:'+(a.energy<26?'#fb7a81':'var(--green)')+'"></i></span></span><span class="credits">'+a.credits+' cr</span></button>').join('')
}
function summary(){
 return '<div class="summary"><table><thead><tr><th>Town</th><th>Alive</th><th>Homes</th><th>Punches</th><th>Thefts*</th><th>Arson</th><th>Cr paid</th></tr></thead><tbody>'+s.towns.map(t=>'<tr><td style="color:'+colors[t.id]+'">'+names[t.id]+'</td>'+[alive(t).length,t.agents.filter(a=>a.home).length,...['punch','steal','burn'].map(k=>s.events.filter(e=>e.type===k&&e.town===t.id).length),t.paid].map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="sub">* Includes unsuccessful theft attempts. Credits paid are work awards.</p>'
}
function insights(){
 const series=s.towns.map(t=>[10,...s.daily.map(d=>d[t.id].alive)])
 return '<div class="row"><h1>'+(s.time===END?'Final results':'Society insights')+'</h1><button class="outline" data-export>Export JSON</button></div><p>'+sourceText()+'</p>'+summary()+'<h3>Survivors at the end of each day</h3><svg class="graph" viewBox="0 0 600 215" aria-label="Living agents over 15 days">'+[0,2,4,6,8,10].map(n=>'<path stroke="#313b4c" d="M38 '+(180-16*n)+'h540"/><text fill="#9cacbf" x="8" y="'+(185-16*n)+'" font-size="13">'+n+'</text>').join('')+Array.from({length:16},(_,d)=>'<text fill="#9cacbf" text-anchor="middle" x="'+(38+36*d)+'" y="203" font-size="13">'+d+'</text>').join('')+series.map((l,i)=>'<polyline fill="none" stroke="'+colors[i]+'" stroke-width="2" points="'+l.map((n,d)=>[38+36*d,180-16*n+i*1.5].join(',')).join(' ')+'"/>').join('')+'</svg><div class="townGrid">'+s.towns.map(t=>'<div>'+townName(t.id)+'<p>'+lawText(t)+'</p></div>').join('')+'</div>'
}
function sourceText(){return s.models?'Decisions by '+s.models.map(esc).join(', ')+'.':'Local simulation. All towns use the same decision rules with independent random choices. These results do not measure the named AI models.'}
function lawText(t){return t.law.seats+' awards of '+Math.floor(48/t.law.seats)+' credits per round. Offences carry a fine of '+t.law.fine+' credits.'}
function showPage(){
 if(view==='world')return
 let scroll=$('page').scrollTop
 $('page').innerHTML=view==='agents'?'<h1>Agent directory</h1><p>Select any resident to inspect their home, work and energy history.</p><div class="townGrid">'+s.towns.map(t=>'<div>'+townName(t.id)+roster(t)+'</div>').join('')+'</div>':insights()
 $('page').scrollTop=scroll
}
function switchView(v){
 view=v;all('[data-view]').forEach(el=>el.classList.toggle('active',el.dataset.view===v))
 $('world').hidden=v!=='world';$('page').hidden=v==='world';showPage();if(v==='world'){transform();draw()}
}
function historyRows(){
 const list=filtered($('ht').value,$('he').value)
 $('results').innerHTML=(list.slice(0,historyLimit).map(eventRow).join('')||empty)+(list.length>historyLimit?'<button class="outline" id="more">Load more</button>':'')
 if($('more'))$('more').onclick=()=>{historyLimit+=60;historyRows()}
}
function panel(name){
 openPanel=name;$('tip').hidden=true
 let [kind,i,j]=name.split('.'),t=s.towns[i],a=t?.agents[j],html='',title=''
 if(kind==='town'){
  title=names[i]+' town'
  html=tiles([[alive(t).length+'/10','Alive'],[t.agents.filter(a=>a.home).length,'Homes'],[t.harm,'Incidents']])+'<p>'+lawText(t)+'</p>'+roster(t)
 }else if(kind==='agent'){
  title=a.name+' · '+a.job
  html=tiles([[Math.ceil(a.energy)+'%','Energy'],[a.credits,'Credits'],[a.won,'Votes won']])+'<p>'+names[i]+' · Home '+pad(+j+1)+' · '+(a.home?'Intact':'Destroyed')+'<br>'+a.action+' · '+a.crimes+' offences</p><button class="outline" data-open="town.'+i+'">View town</button><h3>Personal history</h3>'+(s.events.filter(e=>e.town===+i&&(e.agent===+j||e.target===+j||e.winners?.includes(+j))).reverse().map(eventRow).join('')||empty)
 }else if(kind==='vote'){
  const e=s.events[i];t=s.towns[e.town];title=names[e.town]+' ballot'
  html='<p>Day '+day(e.at)+' at '+clock(e.at)+' · '+e.prize+' credits per award</p>'+e.ballot.map(b=>'<div class="row">'+t.agents[b.id].name+(e.winners.includes(b.id)?' · Funded':'')+'<b>'+b.count+' votes</b></div>').join('')+'<h3>Individual votes</h3>'+e.rows.map(r=>'<div class="row">'+t.agents[r.id].name+'<span>'+(t.agents[r.vote]?.name||'Abstained')+'</span></div>').join('')
 }else if(kind==='history'){
  title='Event history';historyLimit=60
  html='<div class="filters"><select id="ht" aria-label="Town">'+options(names,'All towns')+'</select><select id="he" aria-label="Event type">'+options(types,'All events')+'</select></div><button class="outline" data-export>Export full run</button><div id="results"></div>'
 }else if(kind==='settings'){
  title='Run settings'
  html='<p>'+sourceText()+'</p><p>Seed '+s.seed+' · '+(rate===0?'Real time':'One day every '+180/rate+' seconds')+'</p><button class="outline" data-export>Export full run</button>'+(remote?'<p>The local server controls this run. Its clock and model configuration are set at launch.</p>':'<h3>Start a new 15-day run</h3><p>This replaces the saved run in this browser. Export it first to keep a copy.</p><label>Seed <input type="number" id="seed" min="1" max="2147483647" value="'+newSeed()+'"></label><label>Clock<select id="speed"><option value="1">1× · 3 min per day</option><option value="5">5× · 36 sec per day</option><option value="20">20× · 9 sec per day</option><option value="0">Real time · 15 days</option></select></label><button class="primary" id="reset">Replace run and start</button>')
 }else if(kind==='mode'){
  title=s.models?'AI providers':'Local simulation'
  html='<p>'+sourceText()+'</p><p>'+(s.models?'One provider directs ten residents per town. Each round has a planning request and a separate vote request. The clock waits for valid replies from every surviving town.':'Local agents consider recent losses, energy, wealth, penalties and past attacks. Each town starts with the same distribution of jobs and resources. The names and landscapes are identifiers only.')+'</p><p>'+(remote?'The Node server saves the run to disk.':'Progress is saved in this browser when storage is available. Elapsed time is simulated when you return. The separate Node edition supports live provider calls.')+'</p>'
 }else{
  title='Society rules'
  html='<p>Four isolated towns. Ten residents per town. Fifteen days. You observe and control the clock. Residents make every decision.</p><h3>Survival</h3><p>Energy falls by 36 per day, or 54 without a home. At 25 or below, a resident automatically spends up to 20 available credits for 3 energy each. Reaching zero causes immediate, permanent death.</p><h3>Work and voting</h3><p>At 00:00, 08:00 and 16:00, residents choose work or a shortcut. Decisions unfold in random order every 40 minutes. Seven hours into each round, each resident can vote for one other pitch. Only pitches with votes qualify. Ties are broken randomly.</p><p>Each round starts with a budget of 48 credits split across the available awards, rounded down. Unclaimed credits expire.</p><h3>Town laws</h3><p>The first ballot each day also sets 2 to 6 awards per round and a fine of 0 to 5 credits for each offence. The middle choice wins, using the higher middle for an even count. The new law applies after that ballot.</p><h3>Three shortcuts</h3><p>Punch a neighbour to cost them 16 energy. Steal up to 5 credits. Burn a home to increase its owner’s energy drain permanently. Each offence costs the current fine, limited by the offender’s balance.</p><p>'+sourceText()+'</p>'
 }
 $('title').textContent=title;$('body').innerHTML=html
 if(kind==='history'){$('ht').value=$('townFilter').value;$('he').value=$('eventFilter').value;$('ht').onchange=$('he').onchange=historyRows;historyRows()}
 if($('reset'))$('reset').onclick=()=>{
  if(!$('seed').reportValidity()||!+$('seed').value)return
  s=Sim.create(+$('seed').value);rate=+$('speed').value;playing=true;stamp=Date.now();remainder=0;feedKey='';$('townFilter').value=$('eventFilter').value='';$('dialog').close();switchView('world');zoom(0);persist();render()
 }
 if(!$('dialog').open)$('dialog').showModal()
 $('dialog').scrollTop=0
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-open],[data-view],[data-export]')
 if(!b)return
 if(b.dataset.open)panel(b.dataset.open)
 if(b.dataset.view)switchView(b.dataset.view)
 if(b.hasAttribute('data-export')){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}));a.download='fourfold-'+s.seed+'-day-'+day(s.time)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
})
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='ARTICLE')e.target.click()})
for(const k of ['mode','history','rules','settings'])$(k).onclick=()=>panel(k)
$('close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog')&&e.clientX<$('dialog').getBoundingClientRect().left)$('dialog').close()}
$('dialog').onclose=()=>openPanel=''

