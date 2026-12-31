'use strict'
const assert=require('node:assert/strict'),src=require('node:fs').readFileSync('index.html','utf8')
function part(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
let h={x:0,z:0,city216:{},moods:{},zones:{},pits:{},wallet144:{balance:7300}}
for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)h.city216[x+','+z]=[x,z]
const I1=()=>5,HK137={campus103:()=>false},styxRow051=()=>-Infinity,width052=()=>1
const Et=(x,z)=>{h.zones['2,0']=9;return {type:z===3?8:0}}
const {buy172,check172,district172,draw172,plotProfile172}=eval(part('function wallet144(','function purchase144(')+part('const lots172=','let library89')+part('function district172(','function office94(')+';({buy172,check172,district172,draw172,plotProfile172})')
const key='0,0',before=JSON.stringify(h),footprint=JSON.stringify(h.city216)
for(const [x,z] of [[5,5],[6,0],[4,0],[5,3]])assert(!buy172(x,z,key,0))
assert.equal(check172(5,0,key),'')
assert.equal(JSON.stringify(h),before)
h.rise216=-15;assert(!buy172(5,0,key,0));h.rise216=0
h.camp='5,0';assert(!buy172(5,0,key,0));delete h.camp
for(const [id,[x,z]] of [[5,0],[6,0],[0,-5],[-5,0]].entries()){
 assert(buy172(x,z,key,id))
 assert(!buy172(x,z,key,id))
 h=JSON.parse(JSON.stringify(h))
 assert.equal(district172(x,z),key)
 assert.equal(JSON.stringify(h.city216),footprint)
 const plot=plotProfile172(x,z,h.plots172[x+','+z])
 let boxes=0,walls=0,faces=0
 draw172(plot,(a,y,b,w,H,d)=>{
  assert([a,y,b,w,H,d].every(Number.isFinite)&&Math.min(w,H,d)>0&&y-H/2>=-.151);boxes++
 },(a,b,w,d)=>{
  assert(Math.abs(a)+w/2<=3.5&&Math.abs(b)+d/2<=3.5);walls++
 },()=>faces++,()=>{})
 assert(boxes>0&&walls>0);assert.equal(plot.props173.filter(v=>v[0]==="lamp").length,id<2?2:1);assert.equal(plot.props173.filter(v=>v[0]==="Ling").length,Number(id===1));assert.equal(plot.props173.filter(v=>v[0]==="grass").length,id===0?4:0);assert.equal(faces,id===3?4:0)
}
assert.equal(h.wallet144.balance,0)
assert(!buy172(0,5,key,0))
console.log('r172: surface, B5 footprint, placement, prices, geometry and persistence OK')
// Exercise bundled Three geometry, with a stand-in for the asynchronously loaded character.
const yt611=false,document={createElement:()=>({getContext:()=>({fillRect(){},beginPath(){},lineTo(){},moveTo(){},stroke(){}})})}
const three=part('(()=>{var td=0','var re=n=>document.getElementById')
eval(three+part('function parks173(','function office94(')+`
const h={},vendorLook165=()=>({}),schoolTime101=()=>({t:640}),load89=()=>({then(cb){cb();return {catch(){}}}}),look111={},noBag151=()=>{},rest117=()=>{}
var window={hk88:{create(){const actor=new ot(new Gt(1,1));actor.userData={};actor.step=actor.dispose88=()=>{};return actor}}}
for(let id=0;id<7;id++){
 const p=plotProfile172(5,0,{id,district:'0,0'}),root=new Gn()
 draw172(p,()=>{},()=>{},()=>{},()=>{})
 root.add(new Gn());parks173(root,p,40,0)
 assert.equal(root.children.length,1+p.props173.length)
 if(id>=4){
  install174(root,p,40,0)
  const v=install174.live.get(root)
  assert(id===4?v.riders.length===2:v.actor.visible)
  drop174(root);assert(!install174.live.has(root))
 }
 for(const m of root.children.slice(1)){
  const g=m.geometry
  assert(g.attributes.position.array.every(Number.isFinite))
  assert(g.index.array.every(i=>i<g.attributes.position.count))
  if(id===1&&m.position.y===.55){g.computeBoundingBox();assert.equal(g.boundingBox.min.y,0)}
 }
}
console.log('r173: static mesh generation OK')
})()`)

