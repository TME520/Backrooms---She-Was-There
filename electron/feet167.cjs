global.window=global;global.self=global;if(!global.navigator)global.navigator={userAgent:'node'}
const fs=require('fs')
global.document={createElement:()=>({remove(){}}),head:{appendChild:o=>{eval(fs.readFileSync('Walk88.js','utf8'));o.onload()}}}
const assert=require('node:assert/strict')
async function test(){
 await window.hk88.load()
 const o=window.hk88.create({id:2,index:23,height:1.31}),g=new Group();g.add(o)
 const joints=['LeftFoot','RightFoot','LeftToeBase','RightToeBase'].map(s=>o.getObjectByName('rig'+s))
 function read(){
  o.updateMatrixWorld(true)
  const root=o.getWorldQuaternion(o.quaternion.clone()).invert()
  return joints.map(b=>root.clone().multiply(b.getWorldQuaternion(o.quaternion.clone())).normalize())
 }
 const neutral=read()
 function check(label){
  read().forEach((q,i)=>assert(q.angleTo(neutral[i])<.001,label+' '+joints[i].name+' '+q.angleTo(neutral[i])))
 }
 const q={x:0,y:0,z:0,angle:1.17,stride:0,phase:0}
 o.step(q,1,1)
 assert(read()[3].angleTo(neutral[3])>.1)
 for(const seated of [false,true]){
  o.step({...q,stride:1},1,1);o.step(q,1,1);rest117(o,seated);check('rest')
 }
 for(const action of ['clap','ask','down','low','up','miel','base','lift','sink']){
  const crouch=action==='low'?1:action==='down'?.5:0
  step164(o,{time:.7},{...q,action,crouch,stride:+(action==='low')})
  check(action)
  if(action==='clap'){
   assert(o.smile167.points.some(([i,x,y])=>o.smile167.pos.getY(i)>y+.003))
  }else assert(o.smile167.points.every(([i,x,y])=>o.smile167.pos.getY(i)===y))
 }
 streetStep117(o,{...q,stride:1,phase:1.1},1,1)
 assert(read()[3].angleTo(neutral[3])>.03)
 streetStep117(o,q,1,1);check('stop')
 for(const seat of [0,1,2]){
  const a={x:seat===2?1.68:-2,z:2.55,start:0,end:14,site174:{seat}}
  for(let t=0;t<14;t+=.2){
   const frame=ride174(a,t,{id:48})
   streetStep117(o,frame,1,1)
   if(frame.seated&&!frame.slide){
    for(const [side,sign] of [['Left',1],['Right',-1]]){
     const point=bone=>o.getObjectByName('rig'+side+bone).getWorldPosition(o.position.clone())
     const palm=point('HandMiddle1').lerp(point('HandMiddle2'),.5)
     const dx=palm.x-frame.x-sign*.258
     const dz=(palm.z-frame.z)*Math.cos(frame.swing)-(palm.y-(2.57-2.06*Math.cos(frame.swing)))*Math.sin(frame.swing)
     assert(Math.hypot(dx,dz)<.023,'Chain contact '+side+' '+t+' '+dx+' '+dz)
     assert(sign*(point('ForeArm').x-frame.x)>.10,'Elbow crossed torso')
    }
   }
   o.updateMatrixWorld(true)
   assert(joints.every(b=>b.matrixWorld.elements.every(Number.isFinite)))
  }
 }
 streetStep117(o,q,1,1)
 o.dispose88()
 console.log('Ling r167 OK')
}
const s=fs.readFileSync('index.html','utf8')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
eval(fs.readFileSync('people88.js','utf8').replace('for(let[l,e]of ga.entries())','for(let[l,e]of [[2,"Walk"]])').replace('Gr.push({scene:i,clip:o,box:r})','Gr[2]={scene:i,clip:o,box:r}').replace('window.hk88={','window.Group=it;window.hk88={'))
eval(part('function ride174','function tick174')+part('function step164','function actor164')+part('function plant167','const stats137')+part('function streetStep117','function clear117')+part('function feet157','function night109')+test.toString()+';test()')