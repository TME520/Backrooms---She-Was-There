const assert=require('node:assert/strict'),src=require('fs').readFileSync('index.html','utf8')
const part=(a,b)=>{let i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const lingCathy224='Cathy',merchants144=()=>({nodes:{cathy:[0,'Cathy']}})
eval(part('function face222(','function position222(')+part('function smallWall224(',' atlas147??=')+part('let paused224=null','function talk055(')+`
for(const s of [-1,1]){
 const a={x:.6*s,z:0,side:s,w:1.1},mesh={position:{x:.035*s,z:-1.62},geometry:{parameters:{width:.055,depth:1.68}},userData:{}}
 smallWall224(mesh,-s,1)
 const hit={object:mesh,point:{z:-1.62,y:1.3},face:{normal:{x:s}}}
 assert.equal(face222(hit,a).side,-s)
 assert(!face222(hit,{...a,x:-.6*s,z:-1.2}))
 hit.face.normal.x=-s
 assert(!face222(hit,a))
 smallWall224(mesh,1,2,2.12)
 hit.face.normal.z=-1;hit.point.x=mesh.position.x
 assert(!face222(hit,a))
 hit.point.y=2.4;assert(face222(hit,a))
}
for(const [id,label] of [['resident-13','Un emploi ?'],['resident-12','Boire un verre ?'],['resident-0','Tu aimes étudier ?'],['ling','Jouer ?'],['hk144-0','Voir menu/catalogue']]){
 const tag={id:id==='ling'?id:'HK/0,0/'+id,merchant224:id==='hk144-0'?0:undefined}
 const npc=conversation224({role:role224(tag),tag,person:tag})
 assert.deepEqual(npc.topics.map(t=>t[0]),['Bonjour !','Vous connaissez Cathy ?',label,'Une recommandation ?'])
 for(const [,key] of npc.topics)assert(npc.nodes[key])
}
const o={position:{x:0,z:0,clone(){return this}},quaternion:{clone(){return 4},copy(v){this.restored=v}},rotation:{},parent:{worldToLocal:v=>v},updateMatrixWorld(){}}
pause224({o,cam:{position:{clone:()=>({x:1,z:0})}}})
assert.equal(o.rotation.y,Math.PI/2)
resume224();assert.equal(o.quaternion.restored,4);assert.equal(paused224,null)
`)

eval(part('function products224(','function sale174('))
assert.deepEqual(products224(5),[['Bubble Tea',10]])
assert.equal(products224(6).length,4)
assert.equal(products224(7)[0][1],20)
