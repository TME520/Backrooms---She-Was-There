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
 function item117(holder,kind,x,y,z){
  if(!kind){holder.scene.remove(holder.item117);return}
  const g=holder.item117=new window.Group();holder.scene.add(g);g.position.set(x,y,z)
 }
 let low=10,high=-10
 for(let index=1;index<=24;index++){
  const o=hk88.create({id:0,index,height:1.71}),g=new window.Group();g.add(o)
  const q={x:2,y:.3,z:3,angle:2.1,stride:0,phase:0,paper213:true}
  const frame=()=>{streetStep117(o,q,1,1);paper213(o,q);o.updateMatrixWorld(true)}
  frame();const start=o.position.y;frame()
  if(Math.abs(start-o.position.y)>1e-5||o.news213.item117.rotation.x<=0)throw Error('drift or tilt')
  const v=o.position.clone();let min=9
  o.traverseVisible(m=>{if(m.isSkinnedMesh)for(let i=0;i<m.geometry.attributes.position.count;i++){m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld);min=Math.min(min,v.y-q.y)}})
  low=Math.min(low,min);high=Math.max(high,min)
  if(!(min>=0&&min<.008))throw Error([index,min])
  q.stride=1;q.phase=1;q.paper213=false;frame()
  if(o.news213||Math.abs(o.position.y-.312)>.001)throw Error('walk')
  o.dispose88()
 }
 text({low,high})
}
eval(part('function plant167','function smile167')+part('function rest117','// Absolute Friday')+part('function feet157','function night109')+part('function stand225','function portrait225')+part('function pause224','function menu224')+check.toString().replace(' await hk88.load()', ['hand136','paper213','streetStep117'].map(k=>part('function '+k+'(','\n}')+'\n}').join('\n')+'\n await hk88.load()')+';check()')
