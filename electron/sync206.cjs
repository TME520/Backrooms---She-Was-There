const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({i,j,id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:5+Math.abs(x+z)%5,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
eval(part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+part('begin164','function adopt111(')+part('drop110','function sound110(')+part('door136','function hand136(')+part('clock1414','function space168(')+test.toString().slice(test.toString().indexOf('{')+1,-1))
function test(){
 let fade,Xe='play'
 const document={body:{append(){}},createElement:()=>({style:{},animate:()=>fade={},remove(){}})}
 const district1414=()=>null,local17=()=>key,HK137={sun1414(){}},key='2,3'
 const migrate148=()=>{},midnight148=()=>{},Ao=()=>{},mt=()=>{},St=()=>{}
 const route=route164({x:1,z:-16.65},{blocks:[]},{bx:1,bz:2,turn:1},residents109(key))
 const duration=route.reduce((n,q)=>n+q.seconds,0)
 const run=(clock,trip,skip)=>{
  town109=null;h.day17=14;h.friday1414=clock
  h.family111={key,day:14,trip164:structuredClone(trip)}
  residents109(key)
  Xe='pause';tick1414(1);Xe='play'
  assert.deepEqual(h.family111.trip164,trip)
  if(skip){
   sleep205()
   const frozen=structuredClone(h.family111)
   tick1414(1);assert.deepEqual(h.family111,frozen)
   fade.onfinish()
  }else{
   const n=Math.round(untilSeven197(clock)*100)
   for(let i=0;i<n;i++){
    tick1414(.01)
    if(i===1100)h.family111=JSON.parse(JSON.stringify(h.family111))
   }
  }
  assert(Math.abs(h.friday1414-525)<.00001)
  return structuredClone(h.family111)
 }
 const travel={mode:'travel',list:route,index:0,time:0}
 for(const clock of [1700,300,512,524]){
  const a=run(clock,travel,true),b=run(clock,travel,false)
  assert.equal(a.trip164?.mode,b.trip164?.mode)
  if(a.trip164){
   assert.equal(a.trip164.index,b.trip164.index)
   assert(Math.abs(a.trip164.time-b.trip164.time)<.00001)
  }else{
   assert.equal(a.move201.day,b.move201.day)
   assert(Math.abs(a.move201.start-b.move201.start)<.00001)
   assert(Math.abs(a.move201.day*1800+a.move201.start/.8-(14*1800+clock+duration+15))<.00001)
  }
 }
 const sink={mode:'sink',time:4,seen:true}
 assert.equal(run(520,sink,true).trip164.time,9)
 const before=run(1700,sink,true)
 assert.equal(before.move201.day,14);assert.equal(before.move201.start,1711*.8)
 assert.equal(activity117(residents109(key).ling111,600).kind,'school')
 const pending={mode:'ask',time:0}
 assert.deepEqual(run(1650,pending,true).trip164,pending)
 const end={...travel,index:route.length-1,time:.3}
 assert(Math.abs(run(519,end,true).trip164.time-5.5)<1e-8)
 assert.equal(run(510,end,true).trip164.time,14.5)
 console.log('Adoption clock, sleep, midnight, shower, reload and consent OK')
}
