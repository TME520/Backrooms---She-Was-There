const assert=require('node:assert/strict')
const s=require('fs').readFileSync(__dirname+'/../index.html','utf8')
function part(x,y){return s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)))}
const h={seed:485,frames:[],takenFrames:[1,2],lease145:{art:[{type:'frame'},{type:'polar'}]}}
const {view,profile,ks}=Function('h','Et',part('function lt(n,e,t=0)','var Ro;')+part('function cityProfile216','function towerLocal216')+part('function view146','function draw146')+part('function Ks()','function ou(')+';return {view:view146,profile:cityProfile216,ks:Ks}')(h,(x,z)=>profile(x,z,[x,z]))
assert.equal(ks(),1)
let total=0,blocked=0
for(let i=-3;i<=3;i+=2)for(let j=-3;j<=3;j+=2){
 const p=profile(i,j,[i,j])
 for(const side of [-1,1])for(let floor=1;floor<=p.floors;floor++){
  const {dx,dz,close}=view({i,j,side,floor})
  total++;blocked+=+close
  assert.equal(profile(i+dx,j+dz,[i+dx,j+dz]).type,22)
  if(floor<=2)assert(close)
  if(floor>=6)assert(!close)
 }
}
console.log({total,blocked})
const a={id:'home',d:3}
h.lease145={id:a.id}
Object.assign(h,{prints:[0],polars:[0,1,2,3],posters:[1],rolls:[0],poolPhotos068:{a:0}})
const buttons=[]
const doc={body:{append(){}},createElement(){return {style:{},querySelector(){return {}},append(b){if(b?.onclick)buttons.push(b)},prepend(){},showModal(){},close(){},remove(){}}}}
const menu=Function('h','document','rt','mt','release145','art611','ALBUM','POL','kIds061','kSheets061','poolPhotos068','xu','Jt',part('function rented15','function art146')+part('function Ks()','function ou(')+';return decorate146')(h,doc,()=>{},()=>{},()=>{},()=>'',0,'',[1],[''],[''],[''],new Set)
for(let i=0;i<4;i++){
 buttons.length=0;menu(a,{side:-1,y:1.4,z:0});assert.equal(buttons.length,5);assert(!buttons.some(b=>b.textContent.startsWith('Polaroid')));buttons[i].onclick()
 assert.equal(h.lease145.art.length,1)
 assert.equal(ks(),i===0?1:2)
 buttons.length=0;menu(a,{art:h.lease145.art[0]});buttons[0].onclick()
 assert.equal(ks(),2);assert.equal(h.lease145.art.length,0)
}
buttons.length=0;menu({id:'other'},{});assert.equal(buttons.length,0)
console.log('4 decoration categories and lease restriction OK')
