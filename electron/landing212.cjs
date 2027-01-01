const assert=require('node:assert/strict')
global.window=global.self=global
global.createImageBitmap=async()=>({width:1,height:1,close(){}})
global.document={createElement:()=>({remove(){}}),head:{appendChild(h){eval(fs209.readFileSync('Alina88.js','utf8'));h.onload()}}}
const fs209=require('node:fs')
const people209=fs209.readFileSync('people88.js','utf8')
eval(people209.replace('window.hk88={','window.Gn=it;window.hk88={').replace('of ga.entries()){try','of ga.entries()){if(l!==0){Gr.push(null);continue}try'))
const src=require('fs').readFileSync('index.html','utf8')
const f=n=>{let i=src.indexOf('function '+n+'(');return src.slice(i,src.indexOf('\n}',i)+2)}
const h={day17:0}
eval(['feet157','streetStep117','tread121','travel109','sample117','activity117','wash200','step171','pieces200','hand136','pose200','rest117','door136'].map(f).join('\n'))
const walker={},turn=(angle,time)=>{const q={x:0,y:0,z:0,angle,stride:1};step171(walker,q,time);return q.angle}
turn(Math.PI-.1,0)
assert(Math.abs(turn(-Math.PI+.1,16)-Math.PI)<.1)
assert.equal(turn(0,600),0)
hk88.load().then(()=>{
 const look={id:0,index:1,height:1.71},actor=hk88.create(look),parent=new Gn()
 parent.add(actor)
 const v=actor.position.clone(),length=Math.hypot(1.6,2.97)
 const line=[{x:0,y:0,z:0,d:0},{x:0,y:1.6,z:2.97,d:length}]
 const p={woman156:{},agenda:[{kind:'walk',line,length,start:0,end:3}]}
 for(let j=1;j<36;j++){
  const q=travel109(p,j/12)
  assert(q.stair121)
  streetStep117(actor,q,1,1)
  actor.updateMatrixWorld(true)
  let gap=Infinity
  for(const [m,i] of actor.feet121){
   m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld)
   gap=Math.min(gap,v.y-Math.max(0,Math.min(9,Math.ceil(v.z/.33-1e-6)))*1.6/9)
  }
  assert(gap>=-.001&&gap<.01,'step '+j+' gap '+gap)
 }
 const resident={id:0,a:{floor:1,side:1},line:[{x:0,y:0,z:-1.755},{x:-1.3,y:0,z:-1.77}],agenda:[{kind:'home',start:400,end:445,label:'Matin'},{kind:'home',start:960,end:1010,label:'Soir'}]}
 const w=wash200(resident)
 for(const i of [1,4]){
  const start=w.trips[i].start
  assert.deepEqual([0,4,8].map(dt=>pieces200(w,start+dt)),i===1?[0,1,2]:[2,1,0])
  for(const dt of [0,2,4,6,8]){
   streetStep117(actor,travel109(resident,start+dt),1,1)
   actor.updateMatrixWorld(true)
   assert(actor.washL200&&actor.washR200)
  }
 }
 console.log('35 stair samples, both laundry sequences and short turn OK')
})
