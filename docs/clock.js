'use strict';
let statusText='',lastMinute=-1
function render(){
 const done=s.time>=END,total=s.towns.reduce((n,t)=>n+alive(t).length,0)
 $('day').textContent='Day '+pad(day(s.time))
 $('track').innerHTML=Array.from({length:15},(_,n)=>'<i class="'+(n<day(s.time)?'filled':'')+'"></i>').join('')
 $('clock').innerHTML=icon(s.time%1440>=360&&s.time%1440<1080?'sun':'moon')+clock(s.time)
 $('living').textContent=total;$('dead').textContent=40-total;$('harm').textContent=s.towns.reduce((n,t)=>n+t.harm,0)
 s.towns.forEach(t=>$('pop'+t.id).textContent=alive(t).length)
 $('pause').innerHTML=icon(playing&&!done?'pause':'play');$('pause').title=playing&&!done?'Pause':'Resume'
 $('pause').setAttribute('aria-label',$('pause').title)
 $('pause').disabled=done||remote;$('skip').disabled=done||remote
 all('[data-rate]').forEach(b=>{b.classList.toggle('chosen',+b.dataset.rate===rate);b.disabled=done||remote})
 $('live').textContent=done?'Complete':playing?'Live':'Paused';$('live').classList.toggle('off',done||!playing)
 $('mode').querySelector('span').textContent=s.models?'Provider mode':'Local simulation'
 const banner=done?'15 days complete · '+total+' of 40 survived. Open Insights for results.':statusText||(!saved?'Storage unavailable. Export your run before closing.':rate===0?'Real time · 1 simulated minute per minute.':'')
 $('notice').hidden=!banner;$('notice').textContent=banner
 renderFeed();showPage()
 if(lastMinute!==s.time&&$('dialog').open&&/^(agent|town)\./.test(openPanel)){
  const top=$('dialog').scrollTop;panel(openPanel);$('dialog').scrollTop=top
 }
 lastMinute=s.time
}
function tick(){
 if(remote)return
 const now=Date.now(),elapsed=Math.max(0,now-stamp);stamp=now
 if(!playing||s.time===END)return
 remainder+=elapsed*(rate===0?1/60000:rate/125)
 const count=Math.floor(remainder);if(count<1)return
 remainder-=count;Sim.advance(s,count);render()
}
$('pause').onclick=()=>{tick();playing=!playing;stamp=Date.now();persist();render()}
$('skip').onclick=()=>{tick();Sim.advance(s,1440-s.time%1440);stamp=Date.now();remainder=0;persist();render();draw()}
all('[data-rate]').forEach(b=>b.onclick=()=>{tick();rate=+b.dataset.rate;stamp=Date.now();persist();render()})
async function poll(){
 try{
  const response=await fetch('/state',{cache:'no-store'})
  if(!response.ok)throw Error()
  let data=await response.json()
  s=data.state;playing=!data.error;rate=data.rate;statusText=data.error||data.status||''
 }catch{playing=false;statusText='Waiting for the local server. Retrying…'}
 render();setTimeout(poll,1500)
}
if(remote){document.querySelector('main').hidden=true;poll().then(()=>{document.querySelector('main').hidden=false;draw()})}
else{tick();persist();render();setInterval(tick,250);setInterval(persist,3000);window.addEventListener('pagehide',()=>{tick();persist()})}
transform();draw()
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
setInterval(()=>{
 if(document.hidden||view!=='world')return
 if(playing&&s.time<END&&!reduce)frame+=.1
 draw()
},100)
window.addEventListener('resize',()=>{transform();if(view==='world')draw()})

