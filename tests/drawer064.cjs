const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(process.argv[2]||'index.html','utf8')
function chunk(a,b){let i=src.indexOf(a);assert(i>=0);let j=src.indexOf(b,i);assert(j>i);return src.slice(i,j)}
const engine=chunk('(()=>{var td=0,Iu=1','var re=n=>document.getElementById')
const code=chunk('function dirty064','function F1(n,e)')
const handlers=chunk('function wo(n=!1,e=null)','var Ui=re(')+chunk('function ev(n){if(n.kind==="camera04"','var jn=new Audio')
const test=()=>{
 const h={open:{},closed:{}},ru=[],Tt=new Map(),wf=new po(1,1,1,2,.15),C1=new vn().toNonIndexed(),Zr=new Ft()
 const pos=new ut([1,2,3,0,0,0,0,0,1],3),tint=new ut([1,2,3,4,0,0,0,0,0,0,0,2],4)
 const mesh=new ot(new Ot().setAttribute('position',pos).setAttribute('tint',tint),Zr)
 const d={first:1,end:3,open:false,x:0,z:0},room={mesh,drawer:d,solid:[],items:[[1,3,'read']]}
 Tt.set('a',room)
 for(let value of [-1,-2,-3,-4,-5,0,23]){
  h.open.a=value;delete h.closed.a
  updateDrawer064(room,'a')
  assert.equal(ru.length,1);assert.equal(room.solid.length,1)
  assert(Math.abs(pos.getZ(1)-.59)<.00001)
  assert.equal(pos.getZ(0),3)
  if(value>=0||value<-2){
   const hit=new Ds(new z(0,1,.67),new z(0,-1,0)).intersectObject(d.cargo,false)[0]
   assert(hit)
   if(value>=0)assert.equal(d.cargo.geometry.attributes.tint.getW(hit.face.a),10+value)
   else assert.equal(d.kind,({'-3':'flash','-4':'marker','-5':'spray'})[value])
   h.open.a=-2;updateDrawer064(room,'a')
   assert.equal(mesh.children.length,0);assert.equal(ru.length,1)
  }
  h.closed.a=true;updateDrawer064(room,'a')
  assert.equal(room.solid.length,0);assert.equal(ru.length,0)
  assert(Math.abs(pos.getZ(1))<.00001)
 }
 const noop=()=>{},mt=noop,cf=noop,Co=noop,Lo=noop,Wf=noop,Q1=noop,B1=noop,use068=noop,can055=noop,lt=()=>0,mu=()=>"silver",Yr={},kt={getWorldDirection:noop}
 const action={id:'a',r:room,a:d,dx:0,dz:1.5},jr=()=>action
 Object.assign(h,{prints:[],found:[],open:{},readShelves:[]})
 wo();assert.equal(room.index,0);assert(d.open)
 action.take=false;wo();assert(!d.open)
 wo();action.take=true;wo();assert.deepEqual(h.prints,[0]);assert(!d.cargo)
 action.take=false;wo();assert(!d.open)
 clearTimeout(pendingSave064)
 const Hf=id=>!h.readShelves.includes(id),vt=Array.from({length:42},(_,i)=>i),Xr=vt,kf=noop,bo=noop,St=noop,rt=noop,MEMORIES='art',document={createElement:()=>({style:{}})},re=()=>({replaceChildren:noop})
 for(let j=0;j<42;j++){
  const note={kind:'read',id:String(j),r:room}
  assert.equal(ev(note),true)
  assert.equal(ev(note),false)
 }
 assert.equal(h.readShelves.length,42)
 read064(room,1)
 assert.deepEqual([...tint.array],[1,2,3,4,1,1,1,0,1,1,1,2])
}
Function('assert','addEventListener',engine+';('+test.toString().replace('=>{',()=>'=>{'+code+handlers)+')()})()')(assert,()=>{})
console.log('OK')
