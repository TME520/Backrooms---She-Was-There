const signs199=()=>{} // Sign materials are tested separately in collection199.cjs
const assert=require('node:assert/strict'),s=require('fs').readFileSync('index.html','utf8')
function part(a,b){const start=s.indexOf(a);assert(start>=0);return s.slice(start,s.indexOf(b,start))}
const h={x:0,z:0},front165={active:new Map()},schoolTime101=()=>({t}),load89=()=>Promise.resolve()
const kt={position:{clone:()=>({})}},queue135=()=>{},track121=()=>{},shop121=()=>({})
const rooms130=[{children:[]}],campus104=null,crowd65={state:{}},tag136=()=>{},drawActor135=o=>{if(o)o.visible=false}
let t=0,created=0
const window={hk88:{create:look=>{
 created++
 const mesh={isMesh:true,isSkinnedMesh:true,visible:true}
 return {userData:{look},mesh,step(q){assert.equal(q.x,0);assert.equal(q.z,0);assert.equal(q.stride,0);this.visible=true},updateWorldMatrix(){},updateMatrixWorld(){},traverse(f){f(mesh)},dispose88(){}}
}}}
eval(part('function hours165','function look109')+part('function roll193','const HK66=')+part('function renderPeople135','function restore135')+`
;(async()=>{
 let now=0
 for(const id of [0,1,2,3,4,5,7,8,9]){
  const a={name:'Stand72',userData:{},visible:true,position:h,add(o){o.parent=this},updateWorldMatrix(){},matrixWorld:{elements:Array(16).fill(0)}}
  const entry={id,hoursPanel:{},lamp:{},shutter:{geometry:{parameters:{height:2}},position:{y:1},scale:{},material:{}}}
  rooms130[0].children=[a];front165.active.set(a,entry)
  const [start,end,pause,resume]=hours165(id)
  for(t of [start-1,start,pause-1,pause,resume,end-1,end]){
   tick165(now+=100)
   await new Promise(setImmediate)
   renderPeople135({x:0,y:1.6,z:2})
   const o=a.userData.seller72
   assert.equal(!!o?.visible,open165(id,t))
   if(id===9&&open165(id,t)){assert(!entry.shutter.visible);assert(!entry.hoursPanel.visible)}
   if(o){assert(!o.mesh.frustumCulled);assert(o.parent===a);o.parent=null}
  }
  sellers72.release(a)
  assert(!front165.active.has(a))
 }
 assert.equal(created,9)
 console.log('Neuf comptoirs OK')
})().catch(e=>{console.error(e);process.exitCode=1})`)
