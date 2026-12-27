'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/../index.html','utf8')
const source=fs.readFileSync(__dirname+'/../launcher/mood8.js','utf8')
assert(html.includes(source))
function between(a,b){
 const i=html.indexOf(a),j=html.indexOf(b,i)
 assert(i>=0&&j>i)
 return html.slice(i,j)
}
const setup=Function('h','Vs','Tt','styxRow051','width052','hall217',source+
 between('function lt(n,e,t=0)','var Ro;')+between('function nearOther068','function initAtria068')+
 between('function allowAtrium068','let upKey068')+between('function besideBasin068','function crawlAt068')+
 between('function planCanyon068','const ads068')+between('function plan319','function poolProfile319')+
 ';return {meshPlan810,plan319,planCrawl068,planCanyon068,profile810,tiles810,walls810,nearOther068}')
for(const seed of [183,23455,1023]){
 const h={seed,yaw:0,steps:3001,moods:{'0,1':2},seen:['1,1'],zones:{},polars:[],clos:{},open:{},pits:{},atria068:{}}
 let mood=7
 const api=setup(h,()=>mood,new Map(),x=>x-8,()=>5,()=>false)
 api.meshPlan810(0,0);assert(!h.mesh810);mood=8
 for(let j=0;j<300;j++){
  h.steps+=9
  for(const fn of [api.planCanyon068,api.plan319,api.planCrawl068,api.meshPlan810])fn(0,-j)
 }
 const kinds=new Set(),rooms=new Map(),values=new Set()
 for(const [key,r] of Object.entries(h.mesh810)){
  const [x,z]=key.split(',').map(Number),[k]=r
  assert(x<3&&key!=='0,1'&&key!=='1,1'&&key!=='0,0')
  assert(!h.basins068?.[key]&&!h.canyon068?.[key]&&!h.crawlCells068?.[key])
  kinds.add(k)
  if(typeof k!=='string'||k==='clos')continue
  const p=api.profile810(x,z,r)
  assert(p.h>=3&&p.h<=45);values.add(p.h)
  if(!rooms.has(p.room))rooms.set(p.room,[])
  const group=rooms.get(p.room)
  if(group.length)assert.equal(group[0][2],p.h)
  group.push([x,z,p.h])
  api.walls810(x,z,p,(a,b)=>{
   if(p.pocket814){assert(Math.abs(a)<4&&Math.abs(b)<4);return}
   if(p.fill613)return
   const neighbor=h.mesh810[(x-(a===-4))+','+(z-(b===-4))]
   assert(neighbor&&neighbor.join(':')!==p.room)
  })
 }
 for(const [id,cells] of rooms){
  if(id.startsWith("N8-")){assert.equal(cells.length,1);assert(/^N8-[0-3]:/.test(id));continue}
  if(id.startsWith("R8-")){assert.equal(cells.length,1);continue}
  if(id.startsWith("B8-")){
   const [,x,z,w,d,q]=id.split(":").map(Number)
   assert.equal(cells.length,w*d)
   assert(q>=0&&q<4)
   for(const [i,j] of cells)assert(i>=x&&i<x+w&&j>=z&&j<z+d)
   continue
  }
  assert.equal(cells.length,4)
  const x=Math.floor(cells[0][0]/4)*4,z=Math.floor(cells[0][1]/4)*4
  const mask=cells.reduce((m,[a,b])=>m|1<<(a-x+4*(b-z)),0)
  assert(api.tiles810().pieces.some(p=>p.mask===mask&&p.code===id[0]))
 }
 for(const k of [...'IOTJLSZ','clos',5,8,12,13,14,15,16,17,18,19,20])assert(kinds.has(k),k)
 assert.equal(values.size,43)
 for(const field of ['basins068','crawls068','canyon068'])assert(Object.keys(h[field]).length>1)
 for(const c of Object.values(h.crawls068))assert(c.b-c.a>11.59&&c.b-c.a<31.61)
 for(const id in h.atria068)assert(!api.nearOther068(...id.split(',').map(Number),2,false))
 const before=JSON.stringify(h.mesh810);h.mesh810=JSON.parse(before);api.meshPlan810(0,-299);assert.equal(JSON.stringify(h.mesh810),before)
}

// Exercise the real HK footprints, including mirror images and both
// directions of approach. No partial writes if the far edge is occupied.
const HK137=eval(fs.readFileSync(__dirname+'/../assets/hk137.js','utf8')+';HK137')
for(const hub of [5,14])for(const centre of [17,18,23])
for(const mirror of [false,true])for(const dir of [-1,1])
for(const span of [2,3])for(const branch of [.1,.4,.65,.95]){
 const h={moods:{},mesh810:{},zones:{},pits:{},polars:[],clos:{},open:{}}
 const district=Function('h','lt','Tt','styxRow051','width052','besideBasin068',source+';return district812')(
  h,()=>branch,new Map(),()=>-100,()=>2,()=>false)
 const height=hub===5?4:2,front=height+span+3,side=centre===23?4:3
 const key=(x,z)=>[30+(mirror?3-x:x),20+dir*z].join(',')
 const blocked=key(3,front+side-1)
 const before=JSON.stringify(h)
 assert(!district(30,20,dir,mirror,hub,centre,span,new Set([blocked])))
 assert.equal(JSON.stringify(h),before)
 assert(district(30,20,dir,mirror,hub,centre,span,new Set()))
 const [crawl]=Object.values(h.crawls068)
 assert.equal(crawl.b-crawl.a,8*span)
 assert.equal(Object.keys(h.crawlCells068).length,span+1)
 for(const k of Object.keys(h.crawlCells068))assert(!h.mesh810[k]&&!h.pool319?.[k])
 assert.equal(Object.values(h.mesh810).filter(r=>r[0]===hub).length,height**2)
 if(centre===23){
  assert.equal(Object.keys(h.pool319).length,4)
  for(const [id,anchor] of Object.entries(h.pool319)){
   const [x,z]=id.split(',').map(Number),[a,b]=anchor.split(',').map(Number)
   assert([0,1].includes(x-a)&&[0,1].includes(z-b))
  }
 }else assert.equal(h.mesh810[key(2,front+1)][0],centre)
 function room(x,z){
  const [type,turn]=h.mesh810[key(x,z)]||[]
  return {type,turn,town:type===18}
 }
 function link(x,z,dx,dz){
  const a=room(x,z),b=room(x+dx,z+dz)
  assert.notEqual(HK137.passage(a,b,mirror?-dx:dx,dir*dz),null)
 }
 for(let j=0;j<side-1;j++){
  for(const x of [4-side,3])link(x,front+j,0,1)
  for(const z of [front,front+side-1])link(4-side+j,z,1,0)
 }
 link(2,front-1,0,1)
 if(centre!==23)link(2,front,0,1)
 if(branch<.3){
  for(const z of [height+1,front-2])link(2,z,1,0)
  for(let z=height+1;z<front-2;z++)link(3,z,0,1)
 }
}

// Check the walkable routes against actual chunk collision boxes.
const base=Function('lt',source+';return {baseProfile812,drawBase812,localBase812,level812}')(()=>.6)
for(let id=1;id<=6;id++)for(let q=0;q<4;q++){
 const w=id===1&&q%2?1:2,d=id===1&&!(q%2)?1:2
 const f=base.baseProfile812(['B8-0'+id,0,0,w,d,q])
 const b=f.base812,solid=[]
 for(let x=0;x<w*8;x+=8)for(let z=0;z<d*8;z+=8){
  base.drawBase812(f,x,z,(a,y,c,width,height,depth,color,tex,block)=>{
   assert(width>0&&height>0&&depth>0)
   if(block)solid.push([x+a-width/2,x+a+width/2,z+c-depth/2,z+c+depth/2])
  },solid,[],[])
 }
 function check(i,j){
  const [x,z]=[[i,j],[-j,i],[-i,-j],[j,-i]][q]
  const a=x+b.X,c=z+b.Z
  assert(!solid.some(([l,r,t,u])=>a>l-.225&&a<r+.225&&c>t-.225&&c<u+.225),[id,q,i,j].join())
  return base.level812(b,...base.localBase812(b,a,c))
 }
 if(id===6){
  for(let z=7;z>=4;z-=.1)check(-2.365,z)
  for(let x=-2.365;x<=1.23;x+=.1)check(x,4)
  for(let z=4;z>=0;z-=.1)check(1.23,z)
 }else{
  let prev=0
  for(let k=70;k>=(id===5?-45:-70);k--){
   const y=id===1?check(k/10,0):check(id===4&&Math.abs(k)<35?1.5:0,k/10)
   assert(Math.abs(y-prev)<.07)
   prev=y
  }
  if(id===3)assert.equal(check(0,0),-2.16)
  if(id===5)assert.equal(prev,3)
 }
}

// World-space facet centres must coincide with the collision arc, even
// thousands of metres from spawn. Simulate v() adding the chunk offset.
for(let size=2;size<=4;size++)for(let q=0;q<4;q++){
 const f=base.baseProfile812(['B8-04',152,-400,size,size,q])
 let count=0
 for(let i=0;i<size;i++)for(let j=0;j<size;j++){
  const X=(152+i)*8,Z=(-400+j)*8,points=[],normals=[],solids=[]
  base.drawBase812(f,X,Z,(x,y,z,w,h,d)=>{
   if(w!==.2||h!==f.h)return
   points.push(X+x,y,Z+z)
   normals.push(1,0,0)
  },solids,points,normals)
  for(let k=0;k<points.length;k+=3){
   const x=points[k],z=points[k+2]
   assert(Math.abs(Math.hypot(x-f.base812.X,z-f.base812.Z)-(size*4-2.4))<1e-8)
   assert(solids.some(([l,r,t,u])=>x>=l&&x<=r&&z>=t&&z<=u))
   assert(Math.abs(Math.hypot(normals[k],normals[k+2])-1)<1e-8)
   count++
  }
 }
 assert.equal(count,24)
}
