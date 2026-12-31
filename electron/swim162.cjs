const s=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const block=(x,y)=>s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)))
const h={x:4,z:0},Jt=new Set(),Ht=()=>{},walk145=()=>true
let moved=false
const local319=(x,z,key)=>{assert.equal(key,'round');return [x,z]},raft319=1,radius319=4.2,canPool319=()=>true,er=()=>true,cityMove216=()=>moved=true
eval(block('function launch319','function tickPool319')+block('function integrate319','function poolHud319')+block('const basin161','function pool155')+test.toString()+';test()')
function test(){
 for(const [x,z] of [[-1.7,1],[2.7,1],[0,-.75],[0,2.65]]){
  const a={x,z},b=body162(a)
  Jt.clear();launch319(b)
  const tick=input=>integrate319(b,1/60,input,-2.1,()=>lip162(a,b))
  tick();assert(b.y>0)
  for(let i=0;i<120;i++)tick()
  assert(b.wet&&b.air===12)
  for(let i=0;i<120;i++)tick(swimVector319(0,1,-1,false))
  assert.equal(b.y,-2.1);assert(b.air<12)
  Jt.add('Space')
  for(let i=0;i<120&&b.wet;i++)tick()
  assert(b.ground&&!b.wet&&!wet155(a.x,a.z))
 }
 integrate319({key:'round',wet:true,air:10,y:-1.39,v:0},.016,null,-4,lip319)
 assert(moved)
 console.log('Jump, swim, dive, air, four exits, original round lip OK')
}
