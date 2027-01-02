const assert=require('node:assert/strict')
global.window=global.self=global
global.createImageBitmap=async()=>({width:1,height:1,close(){}})
global.document={createElement:()=>({remove(){}}),head:{appendChild(h){eval(fs209.readFileSync('Alina88.js','utf8'));h.onload()}}}
const fs209=require('node:fs')
const people209=fs209.readFileSync('people88.js','utf8')
eval(people209.replace('window.hk88={','window.Gn=it;window.hk88={').replace('of ga.entries()){try','of ga.entries()){if(l!==0){Gr.push(null);continue}try'))
const src=require('fs').readFileSync('index.html','utf8')
const f=n=>{let i=src.indexOf('function '+n+'(');return src.slice(i,src.indexOf('\n}',i)+2)}
const h={day17:0}
eval(['feet157','grip176','pose174','rest117'].map(f).join('\n'))
hk88.load().then(()=>{
for(let index=1;index<=24;index++){const height=1.71
 const o=hk88.create({id:0,index,height}),g=new Gn();g.add(o)
 const v=o.position.clone()
 pose174(o,{x:0,y:0,z:0,seated:true,angle:0,stride:0,bench189:true})
 o.updateMatrixWorld(true)
 let y=1
 o.traverse(m=>{if(m.visible&&m.isSkinnedMesh)for(let i=0;i<m.geometry.attributes.position.count;i++){m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld);y=Math.min(v.y,y)}});assert(y>=0&&y<.008,[index,y]);o.dispose88()
}
})
