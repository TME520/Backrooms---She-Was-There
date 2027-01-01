const assert=require('node:assert/strict'),fs=require('fs')
const s=fs.readFileSync('index.html','utf8'),hk=fs.readFileSync('assets/hk137.js','utf8')
class Gn{
 position={};children=[];scale={set:(x,y,z)=>this.factor=[x,y,z]}
 add(o){this.children.push(o)}
}
function seat98(g,h,w,...args){const m={args,material:{}};g.add(m);h.push(m)}
const api=eval(s.slice(s.indexOf('function balcony195('),s.indexOf('function seatAsset135('))+';({equipment195,balcony195})')
const boxes=[],box=(...a)=>{assert(a.every(Number.isFinite));assert(a.slice(3,6).every(x=>x>0));boxes.push(a)},jade=1,brass=2
eval(hk.slice(hk.indexOf('function interior195('),hk.indexOf('function cityDraw216('))+hk.slice(hk.indexOf('for(let f=1;f<=10;f++){',hk.indexOf('name.position.set(X,2.68')),hk.indexOf('box(0,34.98')))
assert.equal(boxes.filter(b=>b[7]===195).length,26)
assert(hk.includes('ix.concat(lining,market,returnsHK,tile98,glazing195)'))
assert(hk.includes('model.rotation.y=p.turn*Math.PI/2;parent.add(model)'))
for(const ph of [true,false])assert(s.includes('of balcony195('+ph+'))seat98(scene,hits,walls,...item)'))
const root=new Gn()
api.equipment195(root,()=>{})
assert.equal(root.children.length,8)
for(const [i,f] of [2,3,4,5,6,7,9,10].entries()){
 const g=root.children[i]
 assert.equal(g.position.y,3.92+(f-1)*3.1)
 if(f===9)continue
 assert.deepEqual(g.children.slice(0,2).map(m=>m.args),api.balcony195(f===10))
 for(const {args:[name,x,z,a,w,H,d]} of g.children.slice(0,2)){
  const [sx,,sz]=g.factor||[1,1,1]
  for(const turn of [0,1,2,3]){
   const u=(x+(a?d:w)/2)*sx,v=(z-(a?w:d)/2)*sz,t=turn*Math.PI/2
   assert(Math.abs(u*Math.cos(t)+v*Math.sin(t))<3.82)
   assert(Math.abs(v*Math.cos(t)-u*Math.sin(t))<3.82)
  }
 }
}
console.log('Victoria Heights, 26 panes, 7 furnished balconies, four orientations OK')
