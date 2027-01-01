const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:8,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
const pent96=a=>a.ph,medium95=a=>!a.ph
let Xe='play'
eval(part('profile154','function homeDoor136(')+part('break151','function bond148(')+part('schoolTime101','// Cache immutable box')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+part('tick164','function adopt111(')+part('bed111','function lingAgenda117(')+part('space168','function screen168(')+part('caveClothes201','function drop110(')+`
const cloth={name:'clothes',onBeforeCompile(){}},model={traverse(fn){fn({isMesh:true,material:cloth})}}
caveClothes201(model);caveClothes201(model)
assert.equal(cloth.customProgramCacheKey(),'ling110')
for(const ph of [false,true])for(const start of [120,600,1070,1190,1320]){
 const a={ph,id:'VH97:2,3:3',w:4,d:4},key='2,3'
 town109=null
 h.day17=3;h.friday1414=start/.8;h.inside145=a
 h.family111={key,home:a.id,trip164:{mode:'sink',time:0,seen:true}}
 const town=residents109(key)
 Xe='pause';tick164(40);assert.equal(h.family111.trip164.time,0)
 Xe='play';tick164(3)
 assert(settling201(key))
 h.family111=JSON.parse(JSON.stringify(h.family111))
 tick164(11.95);assert(h.family111.trip164)
 tick164(.06);assert(!h.family111.trip164)
 const p=town.ling111,r={walls:ph?[]:[[-2.95,-.22,1.74,.12],[-2.08,1.35,.12,3.14],[-2.5,2.1,.702,.45],[-3.57,3.37,.373,.49]]}
 const state=activity117(p,start)
 assert.equal(state.kind,'home')
 const q=indoor151(r,a,start,state,p)
 assert.equal(q.q.kind,'walk')
 assert.equal(q.city201,start>=390&&start<1175)
 assert(!inside168(space168(a),...q.q.to,0))
 const last=indoor151(r,a,start+7,state,p)
 assert.equal(last.q.kind,'sit')
 assert(!inside168(space168(a),...last.q.to,0))
 if(start===600)assert.equal(activity117(p,800).kind,'home')
 h.day17++
 const next=residents109(key).ling111
 assert.equal(activity117(next,600).kind,'school')
 assert.equal(activity117(next,1350).kind,'sleep')
 assert(!settling201(key))
 for(const t of [next.wake154+32,next.end+9,1220]){
  const day=activity117(next,t)
  assert.equal(day.kind,'home')
  const route=indoor151(r,a,t,day,next)
  assert(!inside168(space168(a),...route.q.to,0))
  assert.equal(route.q.kind,'sit')
 }
 assert.equal(routine168(a,next,activity117(next,1196),1196,true),ph?'bath145':'shower145')
}
console.log('Ling: save, pause, first wash, daytime/night exit and next school day OK')
const sample={day17:8,friday1414:670,family111:{day:7,key:'2,3',move201:{day:8,start:449}},enrollment101:{'2,3':{name:'Ling'}}}
for(const save of process.argv.length>2?process.argv.slice(2).map(file=>JSON.parse(require('fs').readFileSync(file)).state):[sample]){
 town109=null
 const {day17,friday1414,family111,enrollment101}=save
 Object.assign(h,{day17,friday1414,family111,enrollment101})
 const key=family111.key,p=residents109(key).ling111,t=schoolTime101().t
 assert(!settling201(key))
 assert.equal(enroll101(key).name,'Ling')
 assert.equal(activity117(p,t).kind,'school')
 assert.equal(activity117(p,1100).kind,'home')
 console.log('HK',t,p.start,p.arrive,p.leave,activity117(p,t).label)
}
`)
