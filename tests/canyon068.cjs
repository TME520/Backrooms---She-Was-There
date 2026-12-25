const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(require.resolve('../launcher/canyon068.js'),'utf8')
let h,mood
const Tt=new Map(),Vs=()=>mood,styxRow051=()=>-100,width052=()=>2,besideBasin068=(x,z)=>!!h.basins068?.[x+','+z]
const plan=eval(src+';planCanyon068')
function reset(){h={steps:5500,yaw:0,seen:[],polars:[],moods:{},clos:{},pits:{},zones:{},open:{}}}
reset();mood=7;plan(40,40);assert(!h.canyon068)
mood=8;plan(40,40)
const cells=Object.keys(h.canyon068)
assert.equal(cells.length,27)
assert.equal(Object.values(h.canyon068).filter(([x,z])=>!x||!z).length,11)
plan(100,100);assert.deepEqual(Object.keys(h.canyon068),cells)
for(const key of cells)for(const field of ['hk137','basins068','crawlBuffer068','city216','clos','moods']){
 reset();h[field]={[key]:8};plan(40,40);assert(!h.canyon068[key])
}
const floor=eval(src+';canyonFloor068')
global.Fr=class {}
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 if(Math.abs(j)>1&&i)continue
 const boxes=[],piers=[]
 floor([i,j],(...args)=>boxes.push(args),()=>{},piers,0,0,[])
 for(const [left,right,near,far] of piers){
  assert(boxes.some(([x,y,z,w,t,d])=>y-t/2<=20&&y+t/2>=20&&x-w/2<=left&&x+w/2>=right&&z-d/2<=near&&z+d/2>=far))
 }
}

// Cross both ways with all covers open, including re-entry from the stairs.
reset();plan(40,40)
const crawl=require('node:fs').readFileSync(require.resolve('../launcher/corridor068.js'),'utf8')
const mt=()=>{},St=()=>{},land217=()=>{},ease068=x=>x
const {bridgeFoot810:foot,crawlTick068:tick,useCrawl068:use,crawlMove068:move}=eval(src+'\n'+crawl+';({bridgeFoot810,crawlTick068,useCrawl068,crawlMove068})')
const tunnels=Object.values(h.crawls068)
assert.equal(tunnels.length,2)
for(const c of tunnels)c.open=[true,true]
for(const c of tunnels){
 const other=tunnels.find(d=>d!==c)
 const hatch=(c,end,kind)=>{assert(use({kind,c,end}));tick(1)}
 h.x=c.x-1.25;h.z=c.b;h.pitch=0
 hatch(c,1,'enterCrawl')
 assert(!move(c,c.x,c.a+2,false))
 for(let z=c.b;z>c.a;z-=.1){assert(move(c,c.x,z,true));h.z=z}
 hatch(c,0,'exitCrawl')
 assert.equal(h.x,c.x-1.25*c.side)
 const path=[[14.75,-18],[5,-18],[5,-14],[18,-14],[18,-18],[5,-18],[5,-14],[21.5,-14],[21.5,0]]
 for(const [x,z] of path.concat(path.slice().reverse().map(([x,z])=>[-x,z]))){
  const dx=c.hubX+c.side*x-h.x,dz=c.hubZ+z-h.z,n=Math.ceil(Math.hypot(dx,dz)/.08)
  for(let i=0;i<n;i++){
   h.x+=dx/n;h.z+=dz/n
   const y=foot(h.x,h.z)
   assert.notEqual(y,null);h.bridge810.y=y
  }
  if(!z)assert.equal(h.bridge810.y,26.16)
 }
 assert.equal(h.bridge810.y,0)
 hatch(other,0,'enterCrawl')
 assert(!h.bridge810)
 for(let z=other.a;z<other.b;z+=.1){assert(move(other,other.x,z,true));h.z=z}
 hatch(other,1,'exitCrawl')
 assert(!h.inCrawl068&&!h.bridge810)
}
