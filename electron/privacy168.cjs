const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({i,j,id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:5+Math.abs(x+z)%5,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
eval(part('space168','function lighting1414(')+part('walk145','function threshold106(')+part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+`
const pent96=a=>a.area===65,medium95=a=>a.area===50,Xe='test'
let room
const room145=()=>room
const small={w:1.1,d:2.46,side:1},mid={w:4,d:4,area:50},ph={w:5,d:5,area:65}
for(const a of [small,{...small,side:-1},mid,ph]){
 const z=space168(a)
 room={zone168:z,private168:'flush145',walls:[]}
 a.x=(z.l+z.r)/2;a.z=(z.b+z.f)/2
 const x=a.x,v=a.z
 outside168(a,room)
 assert(!inside168(z,a.x,a.z))
 assert(!walk145(a,x,v))
 assert(crosses168(z,z.l-4,v,z.r+4,v))
 assert(crosses168(z,x,z.f+3,x,z.b-3))
 room.private168=null
 assert(walk145(a,x,v))
}
for(let i=0;i<6;i++){
 h.day17=i
 const town=residents109(i+',3')
 for(const p of [...town.list,town.ling111]){
  const ling=p===town.ling111
  for(const a of ling?[mid,ph]:[small]){
   const kinds=new Set()
   for(const q of p.agenda.filter(q=>q.kind==='home')){
    for(let t=q.start;t<q.end;t+=.1)kinds.add(routine168(a,p,q,t,ling))
   }
   for(const k of ['flush145','bTap145',a===ph?'bath145':'shower145'])assert(kinds.has(k),[p.job,k,...kinds].join())
  }
 }
}
const children=[{},{},{}],group={children,parent:true},r={veil168:{group,clock:{},strength:{}}}
for(const kind of ['flush145','bath145','shower145','bTap145',null]){
 veil168(r,kind)
 assert.equal(group.visible,!!kind)
 if(kind)assert.deepEqual(children.map(o=>o.visible),kind==='flush145'?[true,false,false]:[false,true,true])
}
console.log('Intimité r168 OK')
`)
