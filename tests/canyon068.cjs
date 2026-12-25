const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(require.resolve('../launcher/canyon068.js'),'utf8')
let h,mood
const Tt=new Map(),Vs=()=>mood,styxRow051=()=>-100,width052=()=>2,besideBasin068=(x,z)=>!!h.basins068?.[x+','+z]
const plan=eval(src+';planCanyon068')
function reset(){h={steps:5500,yaw:0,seen:[],polars:[],moods:{},clos:{},pits:{},zones:{},open:{}}}
reset();mood=7;plan(40,40);assert(!h.canyon068)
mood=8;plan(40,40)
const cells=Object.keys(h.canyon068)
assert.equal(cells.length,17)
assert.equal(Object.values(h.canyon068).filter(([x,z])=>!x||!z).length,9)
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
