global.window=global;global.self=global;if(!global.navigator)global.navigator={userAgent:'node'}
const fs=require('fs')
global.document={createElement:()=>({remove(){}}),head:{appendChild:o=>{eval(fs.readFileSync('Walk88.js','utf8'));o.onload()}}}
const assert=require('node:assert/strict')
const h={},medium95=a=>a.area===50
let zt=null
async function test(){
 await hk88.load()
 const Gn=Group
 const look110={id:2,index:23,height:1.31},o=hk88.create(look110),g=new Group()
 g.add(o);g.position.set(0,0,1.8)
 const legs=[
 [[.82,-6,-8.5],[.82,-6*1.32/9.5,-.32],'walk'],
 [[.82,-6*1.32/9.5,-.32],[.82,0,1],'low'],
 [[-.83,0,1.2],[-.83,1.5,-1.77],'walk'],
 [[.83,1.5,-1.77],[.83,3,1.2],'walk'],
 [[4,-15,1],[6.97,-13.5,1],'walk']]
 for(const [from,to,action] of legs){
  const angle=Math.atan2(to[0]-from[0],to[2]-from[2])
  const j={list:[{zone:from[1]===-15?'city':'cave',from,to,action,angle,seconds:3}],mode:'travel',index:0}
  for(let i=0;i<20;i++){
   j.time=i*.15
   const q=position164(j),s=q.flight203
   assert(s)
   step164(o,j,q);o.updateMatrixWorld(true)
   const inv=g.matrixWorld.clone().invert(),v=o.position.clone()
   let gap=Infinity
   for(const [m,k] of o.feet121){
    m.getVertexPosition(k,v);v.applyMatrix4(m.matrixWorld).applyMatrix4(inv)
    const u=((v.x-s.x)*s.dx+(v.z-s.z)*s.dz)/(s.dx*s.dx+s.dz*s.dz)
    const step=s.descending?Math.floor(u*36):Math.ceil(u*9)
    gap=Math.min(gap,v.y-s.low-Math.max(0,Math.min(s.steps,step))/6)
   }
   assert(gap>=0&&gap<.18,'sole '+gap)
  }
 }
 const sun=night109(null,{look110,a:{side:1},id:48,sun203:true,pose116:0})
 sun.position.set(2.40,-.207,-2.79);sun.rotation.y=-Math.PI/2
 sun.updateMatrixWorld(true)
 for(let frame=0;frame<=48;frame++){
  sun.userData.breathe116(frame/10)
  sun.updateMatrixWorld(true)
  for(const side of ['Left','Right']){
   const pos=n=>sun.worldToLocal(sun.getObjectByName('rig'+side+n).getWorldPosition(o.position.clone()))
   const thigh=pos('UpLeg').lerp(pos('Leg'),.30)
   for(const n of ['Hand','HandMiddle1','HandMiddle3','HandPinky3','HandIndex3']){
    const point=pos(n)
    assert(point.y-thigh.y>.038&&point.y-thigh.y<.11,[side,n,point.y-thigh.y])
    assert(Math.abs(point.x-thigh.x)<.085&&Math.abs(point.z-thigh.z)<.11)
   }
  }
 }
 for(const name of ['Hips','Head','RightFoot']){
  const b=sun.getObjectByName('rig'+name)
  const pt=b.getWorldPosition(o.position.clone());assert(Math.abs(pt.z+2.79)<.14&&pt.y>.40&&pt.y<.90&&pt.x>1.5&&pt.x<3.43)
 }
 const panel=[.285,-1.78,1.11,.068],r={walls:[panel,[-.27,-1.73,.1,.88],[.84,-.8,.11,1.8],[.32,-3.27,.64,.62],[2.46,-2.79,1.94,.72],[-1.49,1.95,.434,.54]],leaves105:[{block:panel}]}
 const state={start:1100,end:1125,label:'Temps libre'},a={area:50}
 for(const day of [0,1,2]){
  h.day17=day
  assert(!pause203(r,{area:65},state,1110))
  const pause=pause203(r,a,state,1110)
  
  assert.equal(pause.name,day%2?'sun':'plastic')
  assert(!pause.v.moving)
  for(const t of [1101,1124])assert(pause203(r,a,state,t).v.moving)
  let last,count=0
  for(let t=1119;t<1124.99;t+=.035){
   const v=pause203(r,a,state,t).v
   if(!v.moving)continue
   if(last){
    assert(v.phase>last.phase,'cycle backwards')
    assert((v.x-last.x)*Math.sin(v.angle)+(v.z-last.z)*Math.cos(v.angle)>-.06)
    count++
   }
   last=v
  }
  assert(count>40)
  zt=pause.rest;assert(!pause203(r,a,state,1110));const next=pause203({...r,visit217:null},a,state,1110);assert.notEqual(next.name,pause.name);zt=null
 }
 const pos=n=>o.getObjectByName('rig'+n).getWorldPosition(o.position.clone())
 for(const support218 of ['lap',.795,.7025]){
  o.step({x:0,z:0,stride:1,angle:0,phase:0},1,1)
  o.step({x:0,z:0,stride:0,angle:0},1,1)
  rest117(o,true,true)
  grip176(o,{support218})
  for(const side of ['Left','Right']){
   const palm=pos(side+'HandMiddle1')
   const thigh=pos(side+'UpLeg').lerp(pos(side+'Leg'),.65)
   const y=support218==='lap'?thigh.y+.067:support218+.017
   console.log(side,support218,palm.y,y)
   assert(Math.abs(palm.y-y)<.025)
   if(support218==='lap')assert(Math.hypot(palm.x-thigh.x,palm.z-thigh.z)<.025)
   else assert(palm.z>.30)
  }
 }
 sun.userData.free109();o.dispose88()
}
const s=fs.readFileSync('index.html','utf8')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
eval(fs.readFileSync('people88.js','utf8').replace('for(let[l,e]of ga.entries())','for(let[l,e]of [[2,"Walk"]])').replace('Gr.push({scene:i,clip:o,box:r})','Gr[2]={scene:i,clip:o,box:r}').replace('window.hk88={','window.Group=it;window.hk88={'))
const Gn=Group
eval(part('function flight203','function actor164')+part('function plant167','const stats137')+part('function streetStep117','function clear117')+part('function feet157','let ready109')+part('function tread121','let lamp121')+part('function pause203','function balconyLing203')+part('function path152','function cavePath151')+part('function balcony195','function equipment195')+part('function grip176','function pose174')+test.toString()+';test()')

// On the top face, the top of the unrotated sheet points along -Z.
{
 const picture217=()=>({}),ui=class {},vn=class {},Ft=class {},ot=class{position={set(){}};rotation={};material={}},Gn=class{position={set(){}};add(m){this.first??=m}}
 const h={}
 const start=s.indexOf('function item117(')
 eval(s.slice(start,s.indexOf('\n}',start)+2))
 for(const angle of [0,Math.PI/2,-Math.PI/2]){
  const room={scene:{add(){}}}
  item117(room,'Dessin',0,0,0,angle)
  assert(-Math.cos(room.item117.first.rotation.y-angle)>.9999)
 }
}
