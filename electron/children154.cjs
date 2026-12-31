const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:8,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
eval(part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+`
let count=0,outings=new Set(),max=0
for(const t of [495,509,510,629,630,649,650,750,764,765,794,795,929,930]){
 h.friday1414=t/.8;assert.equal(schoolTime101().pause,t<510||t>=630&&t<650||t>=765&&t<795||t>=930)
}
for(let day=0;day<20;day++){
 h.day17=day
 const town=residents109('1,3')
 assert.equal(town.list.length,54)
 for(const p of [...town.list.slice(0,12),town.ling111]){
  assert(p.arrive>=495&&p.arrive<=505);assert(p.leave>=930)
  let last=0
  for(const v of p.agenda){
   assert.equal(v.start,last);assert(v.end>v.start);last=v.end
   if(v.kind==='walk')max=Math.max(max,.8*v.length/(v.end-v.start-(v.out136?.64:v.in136?1.52:0)))
  }
  assert.equal(last,1440)
  if(p.id===48)continue
  const r={walls:[]}
  outings.add(p.profile154.outing)
  assert.deepEqual(uniform154(town,p,false),[p.id,town.key])
  for(let t=0;t<1440;t++){
   const a=activity117(p,t)
   if(t>=505&&t<930)assert.equal(a.kind,'school')
   if(t>=1140)assert(['home','sleep','pajamas'].includes(a.kind))
   if(a.kind==='home'){
    const v=childHome154(r,p,p.a,t,a)
    assert(v.q&&Number.isFinite(v.q.to[0]+v.q.to[1]))
    if(t>=p.end&&t<p.bath154)assert(!v.changed)
    if(t>=p.read154)assert(v.changed)
   }
  }
  count++
 }
}
assert(max<1.801);assert.equal(outings.size,8)
console.log(count,'child days OK',max)
`)
