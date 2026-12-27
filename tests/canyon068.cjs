const game143=require("fs").readFileSync(__dirname+"/../index.html","utf8")
const lt=eval("("+game143.slice(game143.indexOf("function lt(n,e,t=0)"),game143.indexOf("}",game143.indexOf("function lt(n,e,t=0)"))+1)+")")
const edges630=eval("("+game143.match(/const edges630=(.*)/)[1]+")")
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
   assert.notEqual(y,null)
   assert(Math.abs(y-h.bridge810.y)<.07,"stair camera discontinuity")
   h.bridge810.y=y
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

// Walk around the hatch and the partition on both sides without falling in.
for(const c of tunnels){
 const X=c.hubX,Z=c.hubZ
 h.bridge810={x:X,z:Z,y:0}
 h.x=X+c.side*14.75;h.z=Z-18
 const at=(x,z)=>foot(X+x*c.side,Z+z)
 assert.equal(at(16,-18),null)
 assert.equal(at(12,-16.2),null)
 for(const [x,z] of [[14.75,-19.25],[18,-19.25],[18,-14],[5,-14],[5,-18],[11,-18]]){
  const dx=X+x*c.side-h.x,dz=Z+z-h.z,n=Math.ceil(Math.hypot(dx,dz)/.08)
  for(let j=0;j<n;j++){
   assert.equal(foot(h.x+dx/n,h.z+dz/n),0)
   h.x+=dx/n;h.z+=dz/n
  }
 }
 assert.equal(at(12,-18),null)
}

// Walk the entire sidewalk circuit from each landing and return via the other door.
for(const c of tunnels){
 const X=c.hubX,Z=c.hubZ
 h.bridge810={x:X,z:Z,y:20.46};h.x=X+5*c.side;h.z=Z-16
 const loop=[[3,-16],[3,-18.7],[-3,-18.7],[-3,-3],[-21.5,-3],[-21.5,3],[-3,3],[-3,18.7],[3,18.7],[3,3],[21.5,3],[21.5,-3],[3,-3],[3,-16],[5,-16]]
 for(const [x,z] of loop){
  const dx=X+x*c.side-h.x,dz=Z+z-h.z,n=Math.ceil(Math.hypot(dx,dz)/.08)
  for(let k=0;k<n;k++){
   h.x+=dx/n;h.z+=dz/n
   assert.equal(foot(h.x,h.z),20.46)
  }
 }
 for(const [x,z] of [[0,0],[4,-10],[4,-14],[16,1],[20,0]])assert.equal(foot(X+x*c.side,Z+z),null)
}

// The handrail covers the entire perimeter, including both gallery returns.
const rail=eval(src+';canyonRail810'),handrails=[],posts=new Set()
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 rail(i,j,(x,y,w,width,height,depth)=>{
  if(height===1.14)posts.add([x+8*i,w+8*j].map(v=>v.toFixed(3)).join(','))
  if(height===.078)handrails.push([x+8*i,w+8*j,width,depth])
 })
}
assert.equal(handrails.length,12)
for(const [x,z,w,d] of handrails)for(const side of [-1,1]){
 const end=[x+(w>d?side*(w+.067)/2:0),z+(d>w?side*(d+.067)/2:0)]
 assert(posts.has(end.map(v=>v.toFixed(3)).join(',')))
}

// Exercise every sign and its two brackets with a lightweight geometry recorder.
const signHeights=[]
const vendingPanels=[]
const skyline=eval(src+`;
class Gt {constructor(w,h){this.h=h;this.attributes={uv:{count:h===60?360:0,getX:()=>0,getY:()=>0,setXY(){}}}}toNonIndexed(){return this}setAttribute(){}setIndex(indices){assert.ok([323,341].includes(Math.max(...indices)))}}
class vn extends Gt {}
class ot {constructor(g){this.rotation={};this.position={set(x,y,z){if(g?.h===7.6||g?.h===.11)signHeights.push(y-g.h/2)}}}}
class ut {}
vendingFace613=k=>vendingPanels.push(k)
neon068=steel068=fittings068=utilityAtlas068=()=>null
skyline068`)
for(let k=-2;k<=2;k++){
 skyline([k,0,1],{add(){}},8*k,0,()=>null)
 if(k)skyline([0,k,1],{add(){}},0,8*k,()=>null)
}
assert.equal(signHeights.length,40)
assert(Math.min(...signHeights)>=23.46-1e-6)

// Both ends have a continuous tiled fascia and two brick jambs per stair door.
const arcade=eval(src+';arcades810')
const finishes=[]
for(const [i,j] of [[-2,0],[2,0],[0,-2]])arcade(i,j,(x,y,z,w,t,d,col,mat)=>{
 if(mat===94||mat===95)finishes.push({x:x+i*8,z:z+j*8,d,mat})
})
for(const side of [-1,1]){
 const onSide=finishes.filter(f=>Math.sign(f.x)===side)
 assert.equal(onSide.filter(f=>f.mat===94&&f.d===8).length,1)
 const jambs=onSide.filter(f=>f.mat===95)
 assert.equal(jambs.length,2)
 for(const j of jambs)assert(Math.abs(j.z+16)-j.d/2>1.3)
}

assert.deepEqual(vendingPanels,[0,1,2])
const cabinets=[]
eval(src+';vendingWall613')((x,y,z,w,t,d,col,mat)=>{
 assert(x-w/2>=3.925-1e-6,'Keep the sidewalk clear')
 if(t===1.94)cabinets.push(z)
 if(mat===95&&y-t/2<22.7&&y+t/2>20.47)
  for(const center of [-2.5,0,2.5])assert(Math.abs(z-center)-d/2>=.899)
})
assert.deepEqual(cabinets,[-2.5,0,2.5])

{
 const h={bridge810:{x:80,z:40,y:20.46}}
 class z {}
 const kt={position:{x:83,y:22,z:48},getWorldDirection:()=>({x:1,y:0,z:0})}
 const aim=eval(src+';vendingAim613')
 for(const offset of [-2.5,0,2.5]){
  kt.position.z=48+offset
  assert(aim())
 }
 kt.position.z=49.25
 assert(!aim())
 kt.position.z=48
 kt.position.x=81
 assert(!aim())
 kt.position.x=83
 kt.getWorldDirection=()=>({x:-1,y:0,z:0})
 assert(!aim())
 h.bridge810=null
 assert(!aim())
}

{
 const h={bridge810:{x:80,z:40,y:20.46}}
 const foot=eval(src+';bridgeFoot810')
 assert.equal(foot(76,48),null)
 h.bridge810.shopOpen613=1
 for(let d=2.5;d<9.55;d+=.05)assert.equal(foot(80-d,48),20.46)
 assert.equal(foot(76,46),null)
 assert.equal(foot(74.6,50),null)
 assert.equal(foot(72,51.5),null)
 assert.equal(foot(70,48),null)
 h.bridge810.y=26.16
 assert.equal(foot(74,48),null)
 const recess=eval(src+';vendingWall613')
 recess((x,y,z,w,height)=>{
  if(Math.abs(y+height/2-20.46)<1e-6)assert(x-w/2>=4-1e-6)
 })
}

{
 let now=0
 const performance={now:()=>now}
 const h={bridge810:{x:80,z:40,y:20.46},x:77,z:48}
 const [tick,foot]=eval(src+';[animateShop613,bridgeFoot810]')
 const advance=()=>{for(let i=0;i<26;i++){now+=40;tick()}}
 advance()
 assert.equal(h.bridge810.shopOpen613,1)
 h.x=72
 advance()
 assert.equal(h.bridge810.shopOpen613,0)
 h.x=75
 advance()
 assert.equal(foot(76,48),20.46)
 h.x=76
 advance()
 assert.equal(h.bridge810.shopOpen613,1)
 h.x=77;h.z=51
 advance()
 assert.equal(foot(76,48),null)
}

{
 const walk=eval(src+';shopWalk613')
 for(let d=4.4;d<6.6;d+=.05){
  assert.equal(walk(d,2.88,0),Math.hypot(d-5.44,.03)>=.49)
  assert(walk(d,1.22,0))
 }
 assert(!walk(6.15,2.04,0))
 assert(!walk(4.73,2.04,0))
}

{
 const m=eval(src+';clerkMesh613()')
 const count=m.position.length/3
 assert(m.position.every(Number.isFinite))
 assert.equal(m.uv.length,count*2)
 assert(m.uv.every(c=>c>=0&&c<=1))
 assert(m.index.every(i=>i>=0&&i<count))
 const height=m.position.filter((_,i)=>i%3===1)
 assert.equal(Math.min(...height),0)
 assert(Math.max(...height)>1.6&&Math.max(...height)<1.7)
}

{
 const pose=eval(src+';clerkPose613')
 assert.equal(pose(0,1,1.6,2.18)[1],1)
 assert.equal(pose(0,1,1.6,2.4)[1],0)
 assert.notEqual(pose(0,1,1.6,1)[0],pose(0,1,1.6,3)[0])
 assert(pose(1,1,1.6,0)[2]>0&&pose(-1,1,1.6,0)[2]<0)
 assert(pose(1,1,1,0)[3]<0)
 for(const d of [-1,4])assert.equal(pose(1,d,1.6,0)[2],0)
}

{
 const h={bridge810:{x:0,y:20.46,z:0}}
 class z {}
 const kt={position:{x:-5.44,y:22,z:9},getWorldDirection:()=>({x:0,y:0,z:1})}
 const [aim,npc]=eval(src+';[clerkAim613,cashierTalk613]')
 assert(aim())
 kt.position.z=8
 assert(!aim())
 kt.position.z=9
 kt.getWorldDirection=()=>({x:0,y:0,z:-1})
 assert(!aim())
 const visited=new Set()
 function walk(id){
  if(visited.has(id))return
  visited.add(id)
  const [,line,options]=npc.nodes[id]
  assert(line)
  for(const [,next] of options?.choices||npc.topics)walk(next)
 }
 walk(npc.start);walk(npc.return)
 assert.equal(visited.size,Object.keys(npc.nodes).length)
}
