const assert=require('node:assert/strict'),s=require('fs').readFileSync('index.html','utf8')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const r={blocks:[]},wall=(x,z,w,d)=>r.blocks.push([x-w/2-.21,x+w/2+.21,z-d/2-.21,z+d/2+.21])
eval(part('wall(-3.74,-8.5',' box(-1.42,-5.68'))
for(const [x,z] of [[-5,-11],[0,-16]]){
 wall(x,z-1.35,1.27,1.27)
 for(const sign of [-1,1])wall(x+sign*.94,z-1.35,.51,.52)
}
wall(6.67,-16.74,.94,2.04);wall(-1.42,-18.16,.78,.39)
eval(part('function path152','function noBag151')+part('function follow171','function cave117')+part('function step171','function avoid121')+`
let prev,visits=new Set()
for(let i=0;i<=18000;i++){
 const t=.08*i,q=cavePath151(t,r)
 if(t<450)continue
 const a=follow171(r,q,i/10)
 if(prev)assert(Math.hypot(a.x-prev.x,a.z-prev.z)<.156,'jump '+t)
 assert(!r.blocks.some(([l,b,z,f])=>a.x>l&&a.x<b&&a.z>z&&a.z<f),'blocked '+t)
 if(a.seat>=0)visits.add(a.seat)
 prev=a
}
assert.equal(visits.size,2)
assert(prev.bed)
const p={}
step171(p,{x:0,y:0,z:0},0)
const q={x:2,z:0,y:0}
step171(p,q,50);assert(q.x<=.106&&q.stride)
const room={blocks:[[-1,1,-1,1]]}
follow171(room,{x:-2,z:0},0)
for(let i=1;i<=60;i++){
 const a=follow171(room,{x:2,z:0},i/10)
 assert(Math.abs(a.x)>=1||Math.abs(a.z)>=1)
}
assert.equal(room.walk171.x,2)
`)
const hud={mini319:{style:{}},nowPlaying:{style:{}}},re=k=>hud[k],radar319={},h={jobs17:{active:{id:'clean',done:Array(12)}}}
eval(part('function working169',' const hide=Xe')+'}\n'+`
mini319(0)
assert(hud.nowPlaying.style.bottom.includes('38vmin'))
h.jobs17.active=null;mini319(1)
assert(hud.nowPlaying.style.bottom.includes('19vmin'))
`)
console.log('r171 OK')
const diary110=()=>({}),supplies117=()=>{},item117=()=>{},rest117=()=>{},grip176=()=>{},zt=null,St=()=>{}
h.cell110={};h.deep04={y:-6}
const bond148=()=>62
r.walk171=null;r.chairs=[null,{x:-4.06,z:-12.35,angle:-1.57},null,{x:.94,z:-17.35,angle:-1.57}]
const o={userData:{},getObjectByName(){},step({x,z}){this.position={x,z,y:0}},updateMatrixWorld(){}}
const streetStep117=(o,q)=>o.step(q)
eval(part('const caveDay151','function path152')+part('function path152','function noBag151')+part('function follow171','function aim110')+`
for(const [a,b] of [[450,765],[810,1170]]){
 r.walk171=null
 let prev
 for(let i=a*20;i<b*20;i++){
  const t=i/20,u=t/.8
  cave117(r,o,t,t>558&&t<580?-4:8,t>558&&t<580?-12:0,u)
  if(prev)assert(Math.hypot(o.position.x-prev.x,o.position.z-prev.z)<.15,'cave '+t)
  prev={...o.position}
 }
 assert(Math.hypot(prev.x-5.91,prev.z+16.26)<.32)
}
`)
