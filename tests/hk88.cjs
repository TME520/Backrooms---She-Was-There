// Node 20+. Decode geometry and animation tracks, stub only the image decoder.
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'..')
const read=n=>fs.readFileSync(path.join(root,n),'utf8')
async function test(walk){
 const ctx={console,URL,Blob,fetch,Request,Headers,TextDecoder,TextEncoder,setTimeout,atob,performance,
  createImageBitmap:async()=>({width:1,height:1,close(){}}),
  ProgressEvent:class{},navigator:{userAgent:'Node'},document:{
   createElement(){return {remove(){}}},
   head:{appendChild(tag){
    if(!walk&&tag.src==='Walk88.js')return tag.onerror()
    vm.runInContext(read(tag.src),ctx);tag.onload()
   }}
  }}
 ctx.self=ctx.window=ctx
 vm.createContext(ctx)
 vm.runInContext(read('people88.js'),ctx)
 const api=ctx.hk88
 await api.load()
 const ids=new Set(),count=walk?72:48
 for(let i=0;i<count;i++){
  const p=api.profile(i,0)
  assert.ok(p.id<(walk?3:2)&&p.index>=1&&p.index<=24)
  ids.add(p.id+':'+p.index)
  const o=api.create(p)
  function sample(phase){
   o.step({x:1,z:2,angle:.2,stride:1,phase},.8,4)
   o.updateMatrixWorld(true)
   let bones=[]
   o.traverse(m=>{if(m.isBone)bones.push(...m.matrixWorld.elements)})
   assert.ok(bones.length&&bones.every(Number.isFinite))
   return bones
  }
  assert.notDeepEqual(sample(0),sample(2))
  o.dispose88()
 }
 assert.equal(ids.size,count)
 console.log('HK88 OK',count)
}
test(false).then(()=>fs.existsSync(path.join(root,'Walk88.js'))&&test(true)).catch(e=>{console.error(e);process.exitCode=1})
