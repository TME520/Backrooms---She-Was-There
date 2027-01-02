global.window=global;global.self=global;if(!global.navigator)global.navigator={userAgent:'node'}
const fs=require('fs'),s=fs.readFileSync('index.html','utf8')
global.createImageBitmap=async()=>({width:2,height:2})
global.document={createElement:()=>({remove(){}}),head:{appendChild:o=>{eval(fs.readFileSync(o.src,'utf8'));o.onload()}}}
eval(fs.readFileSync('people88.js','utf8').replace('window.hk88={','window.Group=it;window.hk88={'))
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const text=console.log
let paused224=null
async function check(){
 await hk88.load()
 for(const [id,index,height] of [[0,4,1.71],[1,3,1.79],[2,4,1.34],[2,23,1.31]]){
 const o=hk88.create({id,index,height}),g=new window.Group();g.add(o)
 o.step({x:0,z:0,angle:-1,stride:1,phase:2},1,1)
 pause224({o,cam:{position:o.position.clone().set(2,1,0)}})
 const v=o.position.clone()
 let extent=Array.from({length:7},()=>10),lo=999,hi=-999,feet=[]
 o.traverseVisible(m=>{if(m.isBone&&/ToeBase_|Foot_|Head_/.test(m.name))feet.push([m.name,m.getWorldPosition(v).toArray().map(n=>+n.toFixed(3))])
 if(!m.isSkinnedMesh)return
 for(let i=0;i<m.geometry.attributes.position.count;i++){m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);let k=Math.floor(20*v.x)+2;if(k>=0&&k<7)extent[k]=Math.min(extent[k],v.y);lo=Math.min(lo,v.y);hi=Math.max(hi,v.y)}})
 if(!(Math.abs(lo)<.007&&Math.abs(hi-height)<.055&&Math.abs(extent[1]-extent[4])<.031))throw Error(JSON.stringify({id,lo,hi,extent}))
 text({id,index,lo,hi,diff:Math.abs(extent[1]-extent[4])})
 resume224()
 for(const angle of [-3,-2,-1,0,1,2,3,Math.PI]){
  o.step({x:0,z:0,angle,stride:1,phase:1.43},1,1)
  const before=[]
  o.traverse(m=>{if(m.isBone)before.push(m.quaternion.clone())})
  pause224({o,cam:{position:o.position.clone().set(-2,1,0)}})
  if(o.getWorldDirection(v).x>-.999)throw Error('face')
  resume224()
  let i=0
  o.traverse(m=>{if(m.isBone&&Math.abs(m.quaternion.dot(before[i++]))<.9999)throw Error('pose')})
  o.step({x:Math.sin(angle),z:Math.cos(angle),angle,stride:1,phase:1.56},1,1)
  const forward=o.getWorldDirection(v)
  if(forward.x*Math.sin(angle)+forward.z*Math.cos(angle)<.9999)throw Error('reverse '+id+' '+angle)
 }
 text('8 directions OK')
 }
}
eval(part('function plant167','function smile167')+part('function rest117','// Absolute Friday')+part('function feet157','function night109')+part('function stand225','function portrait225')+part('function pause224','function menu224')+check.toString()+';check()')
