const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({i,j,id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:5+Math.abs(x+z)%5,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
eval(part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+`
const profiles=new Map(),roles=new Set()
let max=0,escort=0,roof=0,late=0,miss=0,count=0
for(let x=0;x<20;x++)for(let day=0;day<20;day++){
 h.day17=day
 const town=residents109(x+',3')
 for(const p of town.list.filter(v=>v.man163)){
  const w=p.man163
  const key=x+','+p.id,profile=[w.role,w.fav,w.other]
  if(day)assert.deepEqual(profile,profiles.get(key))
  profiles.set(key,profile);roles.add(w.role)
  assert(Math.abs(p.shift)<=15)
  assert(p.agenda.some(q=>q.label==='Dîner'))
  assert.equal(p.agenda.at(-1).kind,'sleep')
  assert.equal(p.agenda.at(-1).start,(w.role?1350:1320)+p.shift)
  count++
  assert.equal(w.day,day)
  assert.notEqual(w.fav,w.other)
  let last=0
  for(const q of p.agenda){
   assert(Math.abs(q.start-last)<1e-6&&q.end>q.start,JSON.stringify([x,day,p.id,last,q.start,q.end,q.label]))
   last=q.end
   if(q.kind==='walk')max=Math.max(max,.8*q.length/(q.end-q.start-(q.out136?.64:q.in136?1.52:0)))
   if(q.label==='Retour en famille'){escort++;const child=town.list[w.relative],trip=child.agenda.find(k=>k.in136);assert(child.child);for(const [t,v] of [[q.start,q.line[0]],[q.end,q.line.at(-1)]]){const pt=trip.line.find(k=>k.x===v.x&&k.z===v.z);assert(Math.abs(t-(trip.start+pt.d*(trip.end-trip.start-1.52)/trip.length))<.001,[x,day,p.id,t])}}
   if(q.label==='Promenade sur le toit')roof++
   if(q.label==='Déjeuner entre amis'){
    const other=town.list[w.friend].agenda.find(a=>a.label===q.label)
    if(!other||other.end<=q.start||other.start>=q.end)miss++
   }
  }
  assert.equal(last,1440)
  assert.equal(p.agenda.at(-2).kind,'pajamas')
  if(p.start<420)late++
 }
}
console.log({count,max,escort,roof,late,miss})
assert(roles.size===4&&count===7200&&!late&&max<1.500001&&escort&&roof&&!miss)
`)
