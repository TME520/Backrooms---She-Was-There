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
   const neighbor=h.mesh810[(x-(a===-4))+','+(z-(b===-4))]
   assert(neighbor&&neighbor.join(':')!==p.room)
  })
 }
 for(const [id,cells] of rooms){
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
