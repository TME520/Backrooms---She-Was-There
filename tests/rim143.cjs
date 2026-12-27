const fs=require('fs'),assert=require('assert')
const html=fs.readFileSync(__dirname+'/../index.html','utf8')
const part=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)))
const init=Function('h','Tt','Vs','styxRow051','width052','besideBasin068',part('function lt(n,e,t=0)','var Ro;')+part('const edges630','// Oasis:')+part('function planCanyon068','const ads068=')+';return planCanyon068')
let wide=0
for(let seed=0;seed<100;seed++){
 const h={seed,yaw:seed,steps:0,moods:{},zones:{},pits:{},clos:{},polars:[],open:{},seen:['100,-100']}
 const plan=init(h,new Map(),()=>8,()=>-100,()=>3,()=>false)
 for(const x of [100,200]){
  const old=Object.keys(h.mesh810||{}).length
  plan(x,-100)
  assert.equal(h.nextCanyon068,h.steps+440)
  h.steps+=440
  if(Object.keys(h.mesh810||{}).length===old)continue
  wide++
  const [X,Z]=Object.keys(h.canyon068).map(k=>k.split(',').map(Number)).find(([a,b])=>Math.abs(a-x)<25&&h.canyon068[a+','+b].slice(0,2).join()==='0,0')
  for(const s of [-1,1])for(let j=3;j<=4;j++)assert.equal(h.mesh810[X+','+(Z+s*j)][0],'R8-entry')
  for(const k of 'ABCDEFIJ')assert(Object.values(h.mesh810).some(r=>r[0]==='R8-'+k))
 }
 assert.equal(Object.keys(h.canyon068).length,54)
 assert(!h.moods['100,-100'])
}
console.log({wide})
assert.equal(wide,200)
const foot=Function(part('const quayY=','function quayDraw')+';return quayFoot')()
const path=[[15,9.8],[9.55,9.8],[9.55,5.1],[11.22,5.1],[11.22,9.8],[15,9.8]]
for(const points of [path,[...path].reverse()]){
 let y=points===path?23.46:26.46
 for(let j=1;j<points.length;j++){
  const [x,z]=points[j-1],[a,b]=points[j]
  for(let t=0;t<=100;t++){
   y=foot(x+(a-x)*t/100,z+(b-z)*t/100,y,4)
   assert(y!=null,[x,z,a,b,t].join())
  }
 }
 assert.equal(y,points===path?26.46:23.46)
}
