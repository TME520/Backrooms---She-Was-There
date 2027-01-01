const fs=require('node:fs'),assert=require('node:assert/strict')
const s=fs.readFileSync('index.html','utf8'),hk=fs.readFileSync('assets/hk137.js','utf8')
function part(a,b){const i=s.indexOf(a),k=s.indexOf(b,i);assert(i>=0&&k>i,a);return s.slice(i,k)}
const HK137={campus103:(i,j)=>j===-4&&i<=-2||i===-4&&j===-3}
const key='-27,-35',kt={position:{y:1.6}},surface177=()=>true,zt=null,Ht=()=>{},St=()=>{},mt=()=>{}
let h={day17:12,friday1414:1730,jobs17:{paid:{}},plots172:{}},memo31
class Ot{setAttribute(k,a){this[k]=a}}
const ut=Float32Array,Ft=Object,pi={add(o){o.parent=this}}
class ot{rotation={};position={set(){}}}
eval(part('function clock199','function panels157')+part('function sign199','HK137.equipment195=')+part('function hours165','function vendorLook165')+part('function open174','function visit174')+part('const jobs17={','function tenant17')+part('function wallet144','function purchase144')+part('const lots172=','const faces172')+part('function philosophers199','function unread190')+part('function missions35','function leases15')+part('function all40(','\n')+`
for(const id of [0,1,4])h.plots172[(id-37)+',-35']={id,district:key}
let j=contract199(h,key)
assert(track35(h,j));assert(!track35(h,contract199(h,key)))
const first=live199().length
h.friday1414+=42
assert(live199().length>first)
for(const id of [0,1,4])assert(live199().some(p=>p.address===lots172[id][0]))
for(let i=0;i<5;i++){
 const [g]=litterMesh199(i)
 assert(g.position.length>0&&g.position.every(Number.isFinite)&&g.position.length===g.color.length)
}
for(let i=0;i<20;i++){
 const p=live199()[0]
 h.x=p.x;h.z=p.z+1.3;h.pitch=Math.atan2(-1.48,1.3);h.yaw=0
 litter199()
 const action=aim199()
 assert.equal(action.item,p)
 assert(use199(action));assert(!use199(action))
 assert.equal(j.done.length,(i+1)%10)
 assert.equal(wallet144(h).balance,500+Math.floor((i+1)/10)*50)
 if(i===7){h=JSON.parse(JSON.stringify(h));j=h.jobs17.active}
}
h.day17++;h.friday1414=110
assert.equal(live199().length,sites199(h,j).length)
remove35(h,q=>q===j);litter199()
assert(!aim199());assert(litter199.pool.every(m=>!m.visible))
assert(track35(h,contract199(h,key)))
for(const [plot,ids] of [[false,[0,1,2,3,4,5,7,8,9]],[true,[5,6,7]]]){
 for(const id of ids){
  let lit
  sign199({material:{color:{setRGB:r=>lit=r>1}}},id,plot)
  for(const t of [30,419,420,540,749,750,780,810,1080,1140,1260,1320,1439]){
   signs199(t);assert.equal(lit,plot?open174(id,t):open165(id,t))
  }
 }
}
assert.equal(philosophers199().length,3)
for(const b of philosophers199())assert(b.pages.length===3&&b.pages.every(p=>p.length>750))
console.log('20 collections, 2 automatic payments, reload, midnight, stop, signs and books OK')
`)
assert(hk.includes("office&&key==='name4'")&&hk.includes('id===185?7:id')&&hk.includes('p.plot172.id,true'))
