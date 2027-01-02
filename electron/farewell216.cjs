 const h={inside145:{id:'home'}},family111=()=>true,ready109=true
 let t,normal=0
 const schoolTime101=()=>({t}),fade136=()=>normal++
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
 rest117(o)
 const trip={start:470,out136:true},p={agenda:[trip]},a={id:'home',d:4,side:1}
 const tv={userData:{fx40:'tv145'},position:{x:-2,z:1}}
 const r={scene:g,awake117:o,hits:[{userData:{act145:'exit145'},position:o.position.clone().set(2.9,1,3.858)}],fx40:[tv]}
 o.door136=true
 const at=age=>{t=470+.8*(age-6);return homeDoor136(r,{},p,a,true)}
 assert(!at(-.1))
 t=467;assert(!homeDoor136(r,{},p,a,false));assert(!homeDoor136(r,{},p,a,true,true))
 h.inside145=null;assert(!at(1));h.inside145=a
 for(const x of [-2,6]){
  tv.position.x=x
  for(let i=1;i<=40;i++){
   const age=i/10
   assert(at(age));check('wave')
   if(age>.9&&age<3.2){
    assert.equal(o.smile167.amount,1)
    assert(Math.cos(o.rotation.y-Math.atan2(x-o.position.x,1-o.position.z))>.999)
    const pos=i=>o.wave216[i].getWorldPosition(o.position.clone())
    assert(pos(2).y>pos(1).y)
   }
  }
 }
 assert.equal(normal,0);assert(at(4.2));assert.equal(normal,1)
 assert.equal(o.smile167.amount,0);assert(!o.wave216);o.dispose88()
}
const s=fs.readFileSync('index.html','utf8')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
eval(fs.readFileSync('people88.js','utf8').replace('for(let[l,e]of ga.entries())','for(let[l,e]of [[2,"Walk"]])').replace('Gr.push({scene:i,clip:o,box:r})','Gr[2]={scene:i,clip:o,box:r}').replace('window.hk88={','window.Group=it;window.hk88={'))
eval(part('function ride174','function tick174')+part('function step164','function actor164')+part('function plant167','const stats137')+part('function streetStep117','function clear117')+part('function feet157','function night109')+part('function farewell216','// All districts use')+test.toString()+';test()')