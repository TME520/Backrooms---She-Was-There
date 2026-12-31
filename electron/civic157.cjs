const s=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const block=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
let h={balance:0,rise216:-15,pitch:0},key='7,-3'
const local17=()=>key,kt={position:{y:-13.45}},tenant17=()=>true,wallet144=s=>s
const all40=s=>[...missions35(s),...(s.jobs17?.pending||[])]
eval(block('function civic157(','function canvas157(')+block('const jobs17={','function tenant17(')+block('function missions35(','function leases15(')+block('function feet157(','function night109(')+`
assert(!hire157(h,key,'lamp157'))
for(let section=0;section<4;section++){
 for(const id of ['paint157','lamp157']){
  assert(hire157(h,key,id))
  assert(!hire157(h,key,id))
  for(const k of [1,0,2]){
   const job=h.jobs17.active
   assert.equal(job.section,section)
   const w=wall157(key,section,k)
   h.x=w.x+1.5*w.dx;h.z=w.z+1.5*w.dz
   h.yaw=w.angle+Math.PI;assert(!aim157())
   h.yaw=w.angle;assert.equal(aim157().k,k)
   assert(finish157(h,job,k));assert(!finish157(h,job,k))
   h=JSON.parse(JSON.stringify(h))
   if(id==='paint157'&&k!==2)assert(!offer157(h,key,'lamp157'))
  }
  assert(!h.jobs17.active)
  assert.equal(h.balance,350*section+(id==='paint157'?200:350))
 }
}
assert(!hire157(h,key,'paint157'));assert(!hire157(h,key,'lamp157'))
assert(hire157(h,'9,9','paint157'))
const b={position:{copy(v){this.x=v}},quaternion:{copy(v){this.x=v}}}
feet157({feet157:[[b,3,4]]});assert.equal(b.position.x,3);assert.equal(b.quaternion.x,4)
console.log('B5: 4 sections, 24 interactions, save/load and payouts OK')
`)
