const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const s=fs.readFileSync('index.html','utf8')
const src=s.slice(s.indexOf('let warm149='),s.indexOf('function showGPU128'))
const actors=s.slice(s.indexOf('async function prime137'),s.indexOf('function cacheFade137'))
async function verify(){
 const els={},re=id=>els[id]??={focus(){}}
 let calls=0,uploads=0,decodes=0,callback=0,ready=false,polls=0,deleted=false
 const t={image:{width:1024,decode:async()=>{decodes++}},version:1,isTexture:true}
 const m={isMesh:true,visible:true,material:{map:t},geometry:{dispose(){}}}
 class Group{constructor(){this.children=[]} traverse(f){f(m)} add(m){this.children.push(m)} dispose(){}}
 const gl={isContextLost:()=>false,fenceSync:()=>1,flush(){},TIMEOUT_EXPIRED:1,clientWaitSync:()=>++polls<3?1:0,deleteSync:()=>deleted=true}
 const globals={console,re,canContinue062:()=>true,local17:()=>true,Xe:'title210',rt:()=>calls++,requestAnimationFrame:fn=>setImmediate(fn),setTimeout,
   Ro:{getContext:()=>gl,properties:{get:()=>({})},initTexture:()=>uploads++,setScissor(){},setScissorTest(){},render(){}},
   fn:2,pi:new Group(),Gn:Group,Gt:Group,vn:Group,Ft:Group,ot:Group,window:{hk88:{create:()=>new Group()}},pupil101:()=>new Group(),load89:async()=>{},pinned137:[],stageLod144(){},rig141(){},fade136(){},compile146:async()=>callback++,performance:{now:()=>1},pending139:new Map(),labelMap146(){},HTMLVideoElement:class{},lost137:false,cityProfile216(){},HK137:{draw:(p,g)=>g.children.push(m),profile(){}},hkTexture812(){},fixed134:()=>false,
   apartments146:async()=>{},fault137:assert.fail,Zr:{uniforms:{}},P1:{},storm319(){},poolSurface319(){},poolWater319(){},gu:t,h:{},kt:{position:{set(){}},rotation:{set(){}}}}
 const warm=src.slice(0,src.indexOf(' done149()'))+' done149()\n}'
 const api=vm.runInNewContext(actors+warm+';({resume149,start:p=>warm149=p,warm214})',globals)
 let finish
 api.start(new Promise(done=>finish=done))
 const first=api.resume149()
 await api.resume149()
 assert(re('title210').inert);assert.equal(calls,0)
 re('cancel150').onclick();await first
 assert(!re('title210').inert&&re('gate150').hidden);assert.equal(calls,0)
 const second=api.resume149()
 await api.warm214(()=>{assert(deleted);assert.equal(calls,0);ready=true;finish()})
 await second
 assert(ready);assert.equal(calls,1);assert.equal(re('bar150').value,95)
 assert.equal(globals.pinned137.length,3);assert.equal(callback,25);assert.equal(uploads,1);assert.equal(decodes,1)
 console.log('Progress, cancellation, resume, shader variants, deduplication and GPU fence OK')
}
verify().catch(e=>{console.error(e);process.exitCode=1})
