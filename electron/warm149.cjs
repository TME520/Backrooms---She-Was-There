const fs=require('node:fs'),assert=require('node:assert/strict')
const s=fs.readFileSync('index.html','utf8')
const src=s.slice(s.indexOf('let warm149='),s.indexOf('function showGPU128'))
const resume=src.slice(0,src.indexOf('async function warm214'))
const warm=src.slice(src.indexOf('async function warm214'),src.indexOf(' done149()'))+' done149()\n}'
const actors=s.slice(s.indexOf('async function prime137'),s.indexOf('function cacheFade137'))
async function verify(){
 let calls=0,cmd,uploads=0,decodes=0,callback=0,ready=false
 const button={textContent:'Continuer'},panel={}
 const globals={re:id=>id==='resume210'?button:panel,canContinue062:()=>true,local17:()=>true,Xe:'title210',rt:()=>calls++,setTimeout:f=>{cmd=f;return 1},clearTimeout:()=>{},console}
 const api=require('node:vm').runInNewContext(resume+';({resume149,start:p=>warm149=p})',globals)
 api.start(new Promise(()=>{}));let p=api.resume149();await api.resume149();assert.equal(calls,0);assert(panel.inert);cmd();await p
 assert.equal(calls,1);assert(!panel.inert);assert.equal(button.textContent,'Continuer')
 api.start(Promise.resolve());await api.resume149();assert.equal(calls,2)
 const t={image:{width:1024,decode:async()=>{decodes++}},version:1,isTexture:true}
 const m={isMesh:true,visible:true,material:{map:t},geometry:{dispose(){}}}
 class Group{constructor(){this.children=[]} traverse(f){f(m)}}
 const opts={...globals,Gn:Group,pi:new Group(),window:{hk88:{create:()=>new Group()}},pupil101:()=>new Group(),load89:async()=>{},pinned137:[],stageLod144(){},rig141(){},fade136(){},compile146:async()=>callback++,performance:{now:()=>1},pending139:new Map(),Ro:{properties:{get:()=>({})},initTexture:()=>uploads++},labelMap146(){},HTMLVideoElement:class{},lost137:false,cityProfile216(){},HK137:{draw:(p,g)=>g.children.push(m),profile(){}},ot:Group,Gt:Group,vn:Group,Ft:Group,hkTexture812(){},fixed134:()=>false}
 await require('node:vm').runInNewContext(actors+warm+';warm214',opts)(()=>{ready=true})
 assert(ready);assert.equal(opts.pinned137.length,3);assert.equal(callback,23);assert.equal(uploads,1);assert.equal(decodes,1)
 console.log('OK prewarm, deduplication, timeout, double click')
}
verify().catch(e=>{console.error(e);process.exitCode=1})
