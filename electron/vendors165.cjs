const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({i,j,id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:5+Math.abs(x+z)%5,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
eval(part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+`
let count=0
for(let x=0;x<40;x++){
 h.day17=Math.floor(x/2)%2;const key=x+',3',town=residents109(key)
 assert.equal(town.byHome.size,54)
 const vendors=town.list.filter(p=>p.merchant165!=null)
 assert.equal(vendors.length,6)
 for(const p of vendors){
  const m=p.merchant165,[a,b,c,d]=hours165(m)
  for(const t of [a-1,a,c-1,c,d-1,d,b-1,b]){
   assert.equal(open165(m,t),activity117(p,t).label==='Service')
  }
  let t=0
  for(const q of p.agenda){
   assert(q.start===t&&q.end>t,[m,t,q.start,q.end,q.label])
   if(q.kind==='walk')assert(q.length*.8/(q.end-t-(q.out136?.64:q.in136?1.52:0))<1.51)
   t=q.end
  }
  assert.equal(t,1440);count++
 }
 town109=null
 assert.deepEqual(residents109(key).list.slice(-6).map(p=>p.a.id),vendors.map(p=>p.a.id))
}
console.log({count})
`)
