const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({i,j,id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:5+Math.abs(x+z)%5,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
eval(part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+`

for(const [x,z] of [[0,0],[74,-63],[-27,35]]){
 town109=null
 const town=residents109([x,z].join()),cook=town.list.find(p=>p.merchant165===5)
 const legs=cook.agenda.filter(q=>q.kind==='walk')
 for(const [leg,dir] of [[legs.find(q=>q.label==='Vers Dumplings'),-1],[legs.at(-1),1]]){
  const line=dir<0?leg.line.slice().reverse():leg.line
  for(let k=0;k<2;k++)for(let i=0;i<=50;i++){
   const px=line[k].x+(line[k+1].x-line[k].x)*i/50-x*8
   const pz=line[k].z+(line[k+1].z-line[k].z)*i/50-z*8
   assert(Math.abs(px)>2.44+.25||Math.abs(pz-5.55)>.89+.25)
  }
 }
}
`)
global.window=global.self=global
global.createImageBitmap=async()=>({width:1,height:1,close(){}})
global.document={createElement:()=>({remove(){}}),head:{appendChild(h){eval(fs209.readFileSync('Walk88.js','utf8'));h.onload()}}}
const fs209=require('node:fs')
const people209=fs209.readFileSync('people88.js','utf8')
eval(people209.replace('of ga.entries()){try','of ga.entries()){if(l<2){Gr.push(null);continue}try'))
const src=require('fs').readFileSync('index.html','utf8')
const f=n=>{let i=src.indexOf('function '+n+'(');return src.slice(i,src.indexOf('\n}',i)+2)}
eval(['plant167','feet157','rest117','grip176','pose174','ride174','streetStep117'].map(f).join('\n'))
hk88.load().then(()=>{
assert(window.dataHK88===undefined)
for(const height of [1.27,1.305,1.31,1.34,1.375,1.41]){
const o=hk88.create({id:2,index:23,height}),parent=new o.constructor()
parent.add(o)
for(let i=0;i<=50;i++){
 const t=i<3?4+i*.6:6.6+(i-3)*3/48
 const q=ride174({x:1.68,z:2.55,site174:{seat:i<3?0:2},start:0,end:14},t,{child:true})
 streetStep117(o,q,1,1)
 o.updateMatrixWorld(true)
 const v=o.position.clone(),min=[9,9]
 o.traverse(m=>{if(!m.visible||!m.isSkinnedMesh)return;for(let j=0;j<m.geometry.attributes.position.count;j++){
 m.getVertexPosition(j,v).applyMatrix4(m.matrixWorld);v.x-=q.x
 if(q.feet209){
 let side=v.x>0?0:1
 min[side]=Math.min(min[side],v.y-q.feet209[side].y)
 }else{
 v.y-=q.y+.337;v.z-=q.z;v.applyAxisAngle(o.position.clone().set(1,0,0),-q.swing)
 if(Math.abs(v.z)<.185&&Math.abs(v.x)<.28)min[0]=Math.min(min[0],v.y-.0335)
 }
 }})
 for(const d of min.slice(0,q.feet209?2:1))assert(d>=-.001&&d<.008,[height,i,d])
}
}
})
