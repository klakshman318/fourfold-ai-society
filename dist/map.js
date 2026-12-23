'use strict';
// All terrain and sprites are drawn on an integer pixel grid.
const Atlas=(()=>{
const palettes=[
 ['#295d43','#5b9c52','#76bb58','#97d468','#c7e673','#226539','#369444','#69bf49','#a4e352','#0a5f53','#138573','#2cb999','#70e3bc','#d2ad66','#ffda8d'],
 ['#9b5038','#ca793f','#e39b4c','#f9b855','#ffdb70','#9c3f32','#d4592d','#f57c2b','#ffbd3f','#912f29','#bf4130','#e95d32','#ff9c52','#e8a45e','#ffd08a'],
 ['#583f84','#7454a3','#9670be','#af84d9','#cc9de6','#493375','#69419e','#9754ce','#c58cff','#402f76','#5b3c9d','#7953c6','#b587ff','#b38baf','#e3b9bf'],
 ['#3b6e97','#70a7cf','#a6d5e7','#d7f2f6','#ffffff','#25527b','#367ba4','#60b0c9','#ecfdff','#204784','#2866ae','#418edc','#83cbff','#8fbcd1','#d0e6ef']
]
const homes=[[-78,-23],[-40,-36],[39,-36],[78,-23],[-98,12],[98,12],[-73,44],[-30,51],[30,51],[73,44]]
const spots=[[-62,-7],[-31,-16],[29,-15],[64,-4],[-77,17],[78,19],[-51,33],[-18,41],[21,36],[55,33]]
const ink='#202133'
let g,p,rnd,idx
const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function oval(x,y,w,h,c){
 for(let i=-h;i<=h;i++){const a=Math.round(w*Math.sqrt(1-i*i/(h+.3)**2));rect(x-a,y+i,a*2+1,1,c)}
}
function line(x,y,u,v,c,r=1){
 const n=Math.max(1,Math.abs(u-x),Math.abs(v-y))
 for(let i=0;i<=n;i++)rect(x+(u-x)*i/n-r,y+(v-y)*i/n-r,1+2*r,1+2*r,c)
}
function tree(x,y,s){
 g.save();g.translate(x,y);const h=s?15:10
 oval(0,0,s?8:5,2,'#17233950');rect(-2,-7,4,8,'#493039');rect(-1,-7,2,7,'#92503a')
 if(idx===3||idx===2||rnd()<.25){
  for(let k=0;k<3;k++){
   const bottom=-4-k*(s?6:4), w=(s?8:6)-k
   for(let i=0;i<=w+2;i++){
    let j=Math.floor(i*w/(w+2)),yy=bottom-w-2+i
    rect(-j,yy,j*2+1,2,p[5]);rect(-j,yy,j+1,1,p[6]);if(i<w+1)rect(-j,yy,Math.ceil(j*1.5)+1,1,p[i<w-1?8:7])
   }
  }
 }else{
  for(let [u,v,w] of [[0,-h+3,s?9:6],[-4,-h-1,s?6:4],[4,-h-2,s?5:4],[0,-h-6,s?7:5]]){
   oval(u,v,w,w,p[5]);oval(u,v-1,w-1,w-1,p[6]);oval(u-1,v-2,w-2,w-3,p[7]);rect(u-2,v-w+1,4,2,p[8])
  }
  for(let k=0;k<9;k++)rect(rnd()*10-6,-h-rnd()*10,2,2,rnd()<.5?p[7]:p[8])
 }
 g.restore()
}
function stone(x,y,w){
 oval(x,y,w,2,'#152d4455');oval(x,y-2,w,3,'#4b5062');oval(x,y-3,w-1,2,'#8796a3');rect(x-w+1,y-5,w,2,'#c8d3d9')
}
function land(i){
 idx=i;p=palettes[i]
 const c=document.createElement('canvas');c.width=304;c.height=196;g=c.getContext('2d');g.translate(152,100)
 let a=i+223;rnd=()=>((a=(Math.imul(1664525,a)+1013904223)>>>0)/4294967296)
 const edges=[]
 for(let x=-130;x<=130;x+=2){
  let d=Math.sqrt(1-(x/131)**2)
  edges.push([x,-Math.round((67*d+Math.sin(x*.09+i)*3+Math.sin(x*.26)*1.3+rnd()*2)/2)*2,Math.round((67*d+Math.sin(x*.1+i)*4+Math.cos(x*.24)*2+rnd()*2)/2)*2])
 }
 for(const [pad,dy,color] of [[12,4,'#126287'],[8,5,'#188da5'],[5,5,'#29b5bb'],[3,6,'#a1eee2'],[1,5,'#3e3941'],[0,0,'#b37b50']]){
  for(const [x,y,b] of edges)rect(x-pad,y-pad+dy,2+pad*2,b-y+pad*2,color)
 }
 for(const [x,y,b] of edges){
  rect(x,y,2,b-y+8,rnd()<.4?'#87543d':'#976349')
  rect(x,y,2,b-y+4,rnd()<.4?'#cb8751':'#ebad68')
  rect(x,y,2,b-y,'#ffe2a1')
  rect(x,y+3,2,b-y-7,p[0]);rect(x,y+3,2,b-y-10,p[1]);rect(x,y+4,2,b-y-13,p[2])
 }
 for(let k=0;k<1200;k++){
  let x=Math.floor(rnd()*248)-124,y=Math.floor(rnd()*120)-60
  if((x/121)**2+(y/53)**2>1)continue
  let col=rnd()<.42?p[1]:p[3];rect(x,y,2+Math.floor(rnd()*4),1,col)
  if(k%4===0)rect(x+1,y-1,1,1,col)
 }
 // paths radiate from the central voting square
 const paths=[[-97,8,97,8],[-72,-9,-40,-20],[-40,-20,40,-20],[40,-20,72,-9],[-72,-9,-72,29],[72,-9,72,29],[-72,29,72,29],[0,-20,0,52],...homes.map(([x,y])=>[x,y,x,y<0?8:y>22?29:8])]
 for(let k=0;k<2;k++){
  for(let l of paths)line(...l,p[13+k],4-k)
  oval(0,9,30-k,13-k,p[13+k])
 }
 for(let u=0;u<170;u++){
  let [x,y,a,b]=paths[Math.floor(rnd()*paths.length)],v=rnd()
  rect(x+v*(a-x)+rnd()*4-2,y+v*(b-y)+rnd()*5-2,2,1,p[13])
 }
 for(let k=0;k<115;k++){
  const x=Math.floor(rnd()*236)-118,y=Math.floor(rnd()*100)-50
  if((x/119)**2+(y/52)**2>.96||Math.abs(y-8)<6||Math.abs(y-29)<6||Math.abs(x)<8)continue
  rect(x,y,1,3,p[0]);rect(x-1,y,2,1,['#fff0a6','#fff','#fa7e79',p[4]][k%4])
 }
 for(const [x,y] of [[-63,-27],[49,-27],[-53,50],[40,50],[-114,16],[101,16],[-24,-32],[10,-32]]){
  rect(x,y-3,15,3,'#734339');rect(x,y-3,15,1,'#ffc67c')
  for(let j=0;j<3;j++){rect(x+j*7,y-5,2,7,'#774333');rect(x+j*7,y-5,2,3,'#ffdb91')}
 }
 for(const [x,y] of [[-110,-11],[109,-12],[-88,27],[91,29],[-49,38],[46,39],[-30,3],[29,4],[-103,-20],[100,-21]])stone(x,y,3)
 const trees=[[-104,-15],[-89,-27],[-62,-31],[-53,-38],[-25,-41],[-12,-43],[9,-43],[25,-42],[57,-35],[67,-29],[91,-27],[103,-13],[-116,2],[-109,-4],[115,3],[109,-6],[-118,20],[116,17],[-107,32],[106,31],[-95,34],[95,37],[-57,45],[57,42],[-48,51],[49,52],[-14,55],[14,55],[-53,19],[50,20],[-19,-19],[19,-19]]
 for(const [x,y] of trees)tree(x,y,rnd()<.65)
 // Timber dock
 let dx=i%2?-1:1
 g.save();g.scale(dx,1)
 rect(123,4,24,11,'#4d3932')
 for(let k=0;k<6;k++){rect(123+k*4,3,3,10,'#bf7d47');rect(123+k*4,4,2,6,'#e8a465')}
 for(let x of [124,143])for(let y of [2,12]){rect(x,y,3,6,'#643f34');rect(x,y,3,2,'#f8be72')}
 g.restore()
 return c
}
function roof(x,y,w,h){
 for(let j=0;j<h;j++){
  let n=w-Math.floor((h-1-j)*.68)
  rect(x-n-1,y+j,2*n+2,3,ink);rect(x-n,y+j,2*n,1,p[9]);rect(x-n,y+j,Math.floor(n*1.6),1,p[j%3===2?10:11])
  rect(x-n,y+j,2,1,p[12]);if(j%3===0)rect(x-n+1,y+j,n*2-2,1,p[10])
 }
 rect(x-w+Math.floor(h*.68),y-1,2*w-Math.floor(h*.68)*2,2,p[12])
}
function windowAt(x,y){
 rect(x-1,y-1,5,6,'#6c4137');rect(x,y,3,4,'#ffb546');rect(x,y,2,3,'#fff3ae');rect(x-1,y+4,5,1,'#ffedb2')
}
function house(x,y,hall,home,f){
 g.save();g.translate(x,y)
 let w=hall?17:10,h=hall?16:11
 oval(1,0,w+3,3,'#1b183c4f')
 if(!home){
  for(let j=-9;j<=9;j+=3){rect(j,-3,3,4,'#5f4547');rect(j,-3,2,1,'#ad9489');if(j%2)rect(j,-7,2,6,'#35303f')}
  for(let j=-6;j<9;j+=5){const k=Math.floor(4+3*Math.sin(f*6+j));rect(j,-k,4,k,'#f5662d');rect(j+1,-k+2,2,k-2,'#ffd768')}
  g.restore();return
 }
 rect(-w-1,-h-1,2*w+2,h+2,ink);rect(-w,-h,2*w,h,'#b87850');rect(-w+1,-h,2*w-4,h-2,'#ffe2a3')
 rect(-w+1,-h,2*w-4,3,'#c08455')
 rect(-3,-8,6,9,'#654037');rect(-2,-7,4,7,'#975234');rect(1,-4,1,1,'#ffdd74')
 rect(-4,0,8,2,'#754d43');rect(-4,0,8,1,'#eebf89')
 windowAt(4,-7);windowAt(-8,-7)
 if(hall){
  windowAt(-14,-8);windowAt(10,-8)
  for(let j of [-16,-10,8,14]){rect(j,-14,2,14,'#754436');rect(j,-14,1,13,'#fff2c6')}
 }else{
  rect(4,-22,5,10,'#623932');rect(5,-21,2,7,'#b8674e');rect(3,-22,6,2,'#693d3b')
 }
 roof(0,-h-(hall?10:9),w+2,hall?11:10)
 if(hall){
  rect(-7,-34,14,15,ink);rect(-6,-33,12,13,'#ffe9ab')
  rect(-4,-31,8,8,'#8d533d');rect(-3,-30,6,6,'#fffacf')
  rect(-1,-30,1,4,ink);rect(-1,-27,3,1,ink)
  rect(0,-51,1,13,'#643d33');rect(1,-51,10,6,p[10]);rect(1,-51,9,4,p[12]);rect(1,-51,3,4,'#fff')
  roof(0,-43,9,10);roof(0,-17,8,6)
 }
 g.restore()
}
function bot(x,y,a,f){
 g.save();g.translate(Math.round(x),Math.round(y))
 if(!a.energy){rect(-4,-1,9,2,'#625c70');rect(-3,-7,7,7,'#7f8493');rect(-2,-8,5,7,'#bdc3cd');rect(0,-7,1,5,ink);rect(-1,-6,3,1,ink);g.restore();return}
 oval(0,0,6,2,'#21193455')
 let b=Math.sin(f*7+a.id*8)>0?1:0
 rect(-3,-5,2,6-b,ink);rect(1,-5,2,5+b,ink)
 rect(-4,-7,8,5,ink);rect(-3,-6,6,3,p[11]);rect(-1,-6,2,2,'#fff')
 rect(-5,-13+b,10,7,ink);rect(-4,-14+b,8,9,ink);rect(-4,-12+b,8,5,'#e5eef5');rect(-3,-13+b,6,1,'#fff')
 rect(-3,-11+b,7,4,'#182b40');rect(-2,-10+b,1,2,'#73fffa');rect(1,-10+b,1,2,'#73fffa')
 rect(-5,-11+b,1,3,p[12]);rect(-1,-16+b,1,3,ink);rect(-2,-16+b,3,2,p[12])
 rect(-6,-20,12,3,'#132435');rect(-5,-19,Math.ceil(a.energy/10),1,a.energy<26?'#ff634d':a.energy<50?'#ffc14a':'#66fa88')
 g.restore()
}
const islands=palettes.map((_,i)=>land(i))
function paint(c,t,f,now,recent){
 g=c.getContext('2d');p=palettes[t.id];idx=t.id;g.clearRect(0,0,304,196);g.drawImage(islands[idx],0,0)
 g.save();g.translate(152,100)
 for(let i=0;i<10;i++)house(...homes[i],false,t.agents[i].home,f)
 house(0,6,true,true,f)
 let targets=[]
 for(const a of t.agents){
  let [x,y]=spots[a.id], k=f*.48+a.id*4.3+idx
  if(a.energy){
   x+=Math.sin(k)*8;y+=Math.cos(k*.93)*4
   const event=recent.find(e=>e.town===t.id&&(e.agent===a.id||e.winners?.includes(a.id)))
   if(event){
    const u=(now-event.at)/39, move=Math.sin(Math.PI*u)
    if(['punch','burn','steal','pitch'].includes(event.type)){
     const [dx,dy]=event.target==null?[(x<0?-1:1)*10,19]:event.type==='burn'?homes[event.target]:spots[event.target]
     x+=(dx-x+(event.target==null?0:dx<x?11:-11))*move
     y+=(dy-y+2)*move
     if(u>.32&&u<.68){
      if(event.type==='pitch'){
       rect(x-3,y-31,7,9,ink);rect(x-2,y-30,5,7,'#fff2cc')
       rect(x-1,y-28,3,1,'#765137');rect(x-1,y-26,3,1,'#765137')
      }else{
       rect(x-1,y-31,3,6,'#ff685d');rect(x-1,y-24,3,2,'#ffdf8e')
      }
     }
    }else if(event.type==='vote'||event.type==='energy'){
     oval(Math.round(x),Math.round(y-24-move*5),3,3,'#945736')
     oval(Math.round(x),Math.round(y-25-move*5),2,2,event.type==='vote'?'#ffcf45':'#62ffae')
    }
   }
  }
  bot(x,y,a,f);targets.push([x+152,y+91])
 }
 g.restore()
 return targets
}
function sea(c,f){
 let w=Math.round(c.clientWidth/2),h=Math.round(c.clientHeight/2)
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 g=c.getContext('2d');g.clearRect(0,0,w,h)
 let a=414;rnd=()=>((a=(Math.imul(1664525,a)+1013904223)>>>0)/4294967296)
 for(let i=0;i<w*h/470;i++){
  let x=rnd()*w+3*Math.sin(f+i),y=rnd()*h
  rect(x,y,Math.floor(rnd()*10)+2,1,i%4?'#64c2df22':'#04193640')
  if(i%6===0){rect(x+3,y-1,4,1,'#71e2ff44');rect(x+7,y,3,1,'#60bedc44')}
 }
 for(let [x,y] of [[.044,.38],[.95,.52],[.25,.505],[.495,.129],[.484,.79],[.658,.49],[.031,.92],[.94,.24],[.85,.934],[.12,.07]]){
  x*=w;y*=h;oval(x,y,8,2,'#3489a5');stone(x,y,5);stone(x+7,y+2,3)
 }
 for(let [x,y] of [[.43,.5],[.973,.71],[.21,.042],[.64,.96],[.03,.57]]){
  x=x*w+Math.sin(f*.23+y*20)*14;y=y*h+2*Math.sin(f*2+x)
  for(let j of [0,1]){rect(x+j*8,y-j*5,2,1,'#d4faff');rect(x+2+j*8,y+1-j*5,2,1,'#d4faff');rect(x+4+j*8,y-j*5,2,1,'#d4faff')}
 }
}
return {paint,sea,homes}
})()
