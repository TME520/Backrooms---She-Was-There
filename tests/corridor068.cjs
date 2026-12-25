'use strict'
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(require.resolve('../launcher/corridor068.js'),'utf8')
let h,seed,mood
const Tt=new Map(),jump217={lift:0},zt=null,mt=()=>{},St=()=>{},land217=()=>{}
const lt=()=>seed,Vs=()=>mood,styxRow051=()=>-100,width052=()=>2
const ease068=t=>t*t*(3-2*t)
const {plan,aim,move,use,tick,height,offset}=eval(src+';({plan:planCrawl068,aim:crawlAction068,move:crawlMove068,use:useCrawl068,tick:crawlTick068,height:crawlHeight068,offset:coverOffset068})')
const wait=()=>{for(let n=0;n<50;n++)tick(.025)}
const reload=()=>{h=JSON.parse(JSON.stringify(h))}
for(let length=10;length<=30;length++){
 seed=(length-10+.5)/21
 h={zones:{},moods:{},open:{},pits:{},clos:{},seen:[],polars:[],steps:5000,yaw:0,pitch:0}
 mood=7;plan(0,0);assert(!h.crawls068)
 mood=8;plan(0,0)
 const c=Object.values(h.crawls068)[0]
 assert(Math.abs(c.b-c.a-1.6-length)<1e-6)
 for(const z of [c.a,c.b]){
  h.x=c.x-1.25;h.z=z
  const ray={origin:{x:h.x,y:1.56,z},direction:{x:.625,y:-.78,z:0}}
  assert(!aim({...ray,direction:{x:0,y:-1,z:0}}))
  const a=aim(ray)
  assert.equal(a.kind,'slideCrawl');use(a)
  tick(.24);assert.deepEqual(offset(c,a.end),[0,-.15]);reload();wait()
  assert.equal(aim(ray).kind,'enterCrawl');use(aim(ray));tick(.4);reload();wait()
  assert.equal(height(),-2.6)
  h.z=(c.a+c.b)/2;reload()
  assert(move(c,h.x,h.z,true));assert(!move(c,h.x,h.z,false))
  assert(!move(c,h.x+1,h.z,true))
  h.z=z
  const up={origin:{x:h.x,y:-1.73,z},direction:{x:0,y:1,z:0}}
  assert.equal(aim(up).kind,'exitCrawl')
  use(aim(up));wait();assert(!h.inCrawl068);assert.equal(height(),0)
 }
}
// Replay the same seed with an obstruction anywhere along the route or its apron.
for(let length=10;length<=30;length++){
 seed=(length-9.5)/21
 const reset=()=>{h={zones:{},moods:{},open:{},pits:{},clos:{},seen:[],polars:[],steps:5000,yaw:0}}
 reset();plan(0,0);reload()
 const route=Object.keys(h.crawlCells068),buffer=Object.keys(h.crawlBuffer068)
 assert.equal(buffer.length,2*route.length+6)
 for(const id of [...route,...buffer]){
  const zone=id.split(',').map(n=>Math.floor(n/2)).join(',')
  assert.equal(h.zones[zone],0);assert.equal(h.pits[zone],false)
 }
 for(const id of [...route,...buffer]){
  for(const field of ['hk137','city216','hk_mini_town','basins068','pool319','moods','zones','loaded']){
   reset()
   if(field==='loaded')Tt.set(id,{})
   else h[field]={[field==='zones'?id.split(',').map(n=>Math.floor(n/2)).join(','):id]:8}
   plan(0,0);Tt.clear()
   assert(!h.crawlCells068[route[0]]||Object.keys(h.crawls068)[0]!==route[0],field+' '+id)
   assert(!h.crawlCells068[id]&&!h.crawlBuffer068[id])
  }
 }
}
const marks=eval(src+';hatchMarks068')
const rectangles=[],ctx={save(){},restore(){},fillRect(...r){rectangles.push(r)}}
const tunnel=Object.values(h.crawls068)[0]
const seen=new Set()
marks(ctx,seen);assert.equal(rectangles.length,0)
seen.add(tunnel.key)
marks(ctx,seen);assert.equal(rectangles.length,2)
rectangles.length=0
tunnel.open[1]=true
reload();marks(ctx,seen)
assert.equal(rectangles.length,4)
assert(rectangles.every(([x,z,w,d])=>w<=1.6&&d<=1.6&&[tunnel.a,tunnel.b].includes(z+d/2)))
// Adjacent road segments must agree at their common edge even at negative Z.
const [,speed,period,half]=src.match(/mod\(p\.z\+clock\*([\d.]+),([\d.]+)\)-([\d.]+)/).map(Number)
assert.equal(period,2*half)
assert(period/speed>=7&&period/speed<7.2)
assert(src.includes('road.translate(0,bottom,mid)'))
for(const c of [{a:-42,b:-10.4},{a:15,b:46.6}]){
 for(let z=Math.round(c.a/8)*8;z+4<c.b;z+=8){
  const phase=(center,side)=>{
   const lo=Math.max(center-4,c.a-.8),hi=Math.min(center+4,c.b+.8)
   return ((lo+hi)/2+side*(hi-lo)/2+speed*3.75)%period-half
  }
  assert(Math.abs(phase(z,1)-phase(z+8,-1))<1e-6)
 }
}
