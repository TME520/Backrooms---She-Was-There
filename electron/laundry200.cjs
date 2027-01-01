const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({i,j,id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:5+Math.abs(x+z)%5,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
const Ot=class{setAttribute(k,v){this[k]=v.data}},ut=class{constructor(data){this.data=data}}
eval(part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+`
const turns=new Set()
let total=0,skipped=0
const Et=(i,j)=>cityProfile216(i,j,[i-town109.cx,j-town109.cz])
for(let x=0;x<10;x++)for(let day=0;day<5;day++){
 h.day17=day
 const town=residents109(x+',3')
 assert.equal(wash200(town.ling111),null)
 for(const p of town.list){
  total++
  const w=wash200(p)
  if(!w){skipped++;continue}
  turns.add((Math.round(w.yaw/(Math.PI/2))+4)%4)
  const height=p.child?1.39:1.55
  assert(Math.abs(Math.atan2(w.reach211,height-1.09)-Math.PI/9)<1e-7)
  // Every vertex stays outside the outer face of the 6 cm top rail, even at peak sway.
  for(const bottom of [false,true]){
   const pos=fabric200(p.child?2:1,bottom).position
   for(let i=0;i<pos.length;i+=3){
    for(const angle of [-.073,-.003]){
     const depth=w.reach211+pos[i+1]*Math.sin(angle)+pos[i+2]*Math.cos(angle)
     assert(depth>.03)
    }
   }
  }
  const [a,b,c,d,e,f]=w.trips
  assert.equal(pieces200(w,b.start),0)
  for(const [s,v] of [[b,[0,1,2]],[e,[2,1,0]]]){
   for(const [i,t] of [3.999,4,8].entries())assert.equal(pieces200(w,s.start+t),v[i])
   assert.equal(travel109(p,s.start+1).laundry200.bring,s===e)
   assert(Math.abs(Math.hypot(w.rail.x-s.x,w.rail.z-s.z)-.39)<1e-6)
  }
  for(const [q,r] of [[a,c],[d,f]]){
   assert(q.out136&&r.in136)
   assert(p.agenda.some(s=>s.kind==='home'&&q.start-1.52>=s.start&&r.end+.64<=s.end))
   assert.equal(q.line[0].x,r.line[1].x)
   assert.equal(q.line[1].z,r.line[0].z)
   assert.equal(travel109(p,q.start+.95).stride,1)
  }
 }
}
assert.equal(turns.size,4);console.log({total,skipped})
assert(skipped<total*.05)
assert.equal(wash200({agenda:[],a:{large94:true,floor:1}}),null)
for(let id=0;id<3;id++)for(const bottom of [false,true]){
 const g=fabric200(id,bottom)
 assert(g.position.length>0&&g.position.every(Number.isFinite))
 assert.equal(g.position.length,g.color.length)
}
`)
