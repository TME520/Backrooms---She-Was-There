const assert=require('node:assert/strict')
global.window=global.self=global
global.createImageBitmap=async()=>({width:1,height:1,close(){}})
global.document={createElement:()=>({remove(){}}),head:{appendChild(h){eval(fs209.readFileSync('Walk88.js','utf8'));h.onload()}}}
const fs209=require('node:fs')
const people209=fs209.readFileSync('people88.js','utf8')
eval(people209.replace('window.hk88={','window.Gn=it;window.hk88={').replace('of ga.entries()){try','of ga.entries()){if(l<2){Gr.push(null);continue}try'))
const src=require('fs').readFileSync('index.html','utf8')
const f=n=>{let i=src.indexOf('function '+n+'(');return src.slice(i,src.indexOf('\n}',i)+2)}
const h={day17:0},schoolTime101=()=>({t:h.time}),look111={id:2,index:23,height:1.31}

eval(f('feet157')+f('night109'))
hk88.load().then(()=>{
 const probe=hk88.create(look111)
 global.ut=probe.getObjectByName('rigHips').position.constructor
 probe.traverse(m=>{if(m.isSkinnedMesh)global.ut=class extends m.geometry.attributes.position.constructor{constructor(a,n){super(new Float32Array(a),n)}}})
 for(const [day,time,edge] of [[0,1320,true],[1,120,true],[4,1320,false],[5,120,false],[8,1320,true]]){
  h.day17=day;h.time=time
  const g=night109(null,{ling210:true,child:true,id:2,a:{side:1,area:50,large94:true},look110:look111})
  assert.equal(!!g.userData.offset210,edge)
  g.userData.breathe116(1);g.updateMatrixWorld(true)
  const v=g.position.clone(),clear=[Infinity,Infinity]
  for(const side of ['Left','Right']){
   const toe=g.getObjectByName('rig'+side+'ToeBase').getWorldPosition(v).sub(g.position)
   assert.equal(toe.z>.95,edge)
  }
  // Measure against makeBed95's rounded, folded cover in bed coordinates.
  g.traverse(m=>{
   if(!m.visible||!m.isSkinnedMesh)return
   for(let i=0;i<m.geometry.attributes.position.count;i++){
    m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld).sub(g.position)
    if(v.z<(edge?.83:.30)||v.z>.9415)continue
    const x=v.x+.045,L=v.z-.239,side=+(v.x>0)
    const r=Math.min(1,Math.min(.3945-Math.abs(x),.7025-Math.abs(L))/.046)
    const top=.493+.084*Math.sqrt(r*(2-r))+.009*Math.sin(43*x+3*L)+.005*Math.cos(26*x-7*L)
    clear[side]=Math.min(clear[side],v.y-top)
   }
  })
  assert(clear.every(d=>d>=0&&d<(edge?.05:.005)),clear.join())
  g.userData.free109()
 }
 console.log('Ling prone: both poses, overnight continuity and cover clearance OK')
})
