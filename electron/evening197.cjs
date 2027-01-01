const fs=require('node:fs'),assert=require('node:assert/strict'),s=fs.readFileSync('index.html','utf8')
function part(a,b){const i=s.indexOf('function '+a+'(');assert(i>=0);return s.slice(i,s.indexOf(b,i))}
const h={inside145:{floor:9,hall97:true}},zt={piano197:true},Xe='play',notes=[],Ht=(...a)=>notes.push(a),scheduleSave064=()=>{}
eval(part('untilSeven197','function night1429')+part('piano197','window.addEventListener')+part('curtains197','function arrival142')+`
for(const clock of [0,449,525,700,1799])assert.equal((clock+untilSeven197(clock))%1800,525)
for(const code of ['KeyE','Space','KeyW','KeyG','KeyR','F11'])piano197({code})
assert.equal(notes.length,0)
piano197({code:'Digit1'});piano197({code:'Numpad8'})
assert.equal(notes[5][1],notes[0][1]*2)
zt.piano197=false;piano197({code:'Digit1'});assert.equal(notes.length,10)
const choices=new Set()
for(let id=0;id<6;id++){
 const r={id:'flat'+id},p={id}
 curtains197(r,p,3,true);lights127(r,3,true)
 assert(h.dark1414[r.id]);choices.add(h.curtains147[r.id])
 assert.equal(h.curtains147[r.id],h.curtains147[r.id+':landing'])
 curtains197(r,p,3,false);lights127(r,3,false)
 assert(!h.dark1414[r.id]&&!h.curtains147[r.id])
}
assert.equal(choices.size,2)
`)
const fix=fs.readFileSync('electron/vendors165.cjs','utf8').split('let count=0')[0]
eval(fix+`
const Et=(i,j)=>cityProfile216(i,j,[i,j])
let adult=0,kid=0
for(let x=0;x<8;x++){
 const town=residents109(x+',3')
 for(const p of town.list)for(const seg of p.agenda)if(seg.rail197){
  const q=travel109(p,seg.end-4)
  assert(q.rail197&&q.stride===0)
  assert.equal(q.y,p.a.floor*3.2)
  assert(Math.abs(Math.hypot(q.x-seg.line.at(-1).x,q.z-seg.line.at(-1).z)-Math.hypot(.98,1.84))<1e-5)
  assert.equal(activity117(p,seg.end+.01).kind,'home')
  if(p.child)kid++;else adult++
 }
}
assert(adult&&kid);console.log({adult,kid})
`+'\x60)')
const feet=fs.readFileSync('electron/feet167.cjs','utf8')
eval(feet.slice(0,feet.indexOf('async function test'))+feet.slice(feet.indexOf("eval(fs.readFileSync('people88"),feet.indexOf("eval(part('function ride174"))+part('feet157','let ready109=false')+`
;(async()=>{
 await window.hk88.load()
 global.Gn=Group;const look110={id:2,index:23,height:1.31}
 const tmp=window.hk88.create(look110)
 let Attr;tmp.traverse(m=>{if(m.isMesh)Attr=m.geometry.attributes.position.constructor})
 tmp.dispose88();global.ut=Attr
 const group=night109(null,{a:{side:1},id:48,look110,pose116:3,read197:true,awake116:true})
 let prev
 for(const t of [0,1,2]){
  group.userData.read197(t);group.updateMatrixWorld(true)
  const ankle=group.getObjectByName('rigLeftFoot').getWorldPosition(group.position.clone())
  if(prev)assert(ankle.distanceTo(prev)>.005)
  assert(ankle.y>.58&&ankle.y<1.5)
  prev=ankle
 }
 group.userData.free109()
 console.log('Reading pose OK')
})()
`)
