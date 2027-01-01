'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict'),src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i,a);return src.slice(i,j)}
const flat={id:'flat',floor:2,w:1.1,d:2.46,side:-1,art:[{type:'frame',side:1,y:1.85,z:-.9,w:.62,H:.47}]}
const h={inside145:flat,lease145:flat,jobs17:{},wallet144:{balance:200}},radar319={},els={},re=id=>els[id]??={style:{}}
const code=part('function working169','function mini319')+part('function missions35','function paused36')+part('function remove35','function leases15')+part('function small183','function store183')+part('function wallet144','function purchase144')+part('function rented15','function wallSource146')+part('function shelf183','function decorate146')+part('function aim45','function tick45')+part('function sample183','async function warm214')
eval(code+`
for(const id of ['fit','clean','rats']){
 const job=h.jobs17.active={id,done:Array(27)}
 size183();assert(radar319.working)
 remove35(h,j=>j!==job);assert(radar319.working)
 remove35(h,j=>j===job);assert(!radar319.working)
 assert.match(els.mini319.style.width,/19vmin/);assert.match(els.nowPlaying.style.bottom,/19vmin/)
}
assert(!small183({...flat,large94:true}));assert(!small183({...flat,hall97:true}))
assert(!buy183({...flat,id:'other'},'rug'))
assert(buy183(flat,'shelf'));assert(!buy183(flat,'shelf'))
assert.equal(h.wallet144.balance,135)
const art={type:'shelf183',side:1,w:.72,H:.43,z:-.9,y:1.85},nodes=[]
const b=()=>{const m={userData:{}};nodes.push(m);return m}
shelf183(flat,b,art);assert.equal(nodes.length,5)
assert(buy183(flat,'books'));assert(buy183(flat,'books'));assert.equal(h.wallet144.balance,119)
nodes.length=0;shelf183(flat,b,{...art,books:2});assert.equal(nodes.length,9)
const frame=JSON.stringify(flat.art)
assert(buy183(flat,'lotus'));assert(buy183(flat,'plum'));assert(!buy183(flat,'rug'))
const hit={object:{userData:{side146:1}},distance:1,point:{z:-.9,y:1.85}},pick133=()=>hit
const node=()=>({position:{set(){}},rotation:{},material:{color:{setHex(){}}}})
const r={hits:[]},placement45={art,nodes:[node(),node()],obstacles:[],room:r}
assert(!aim45(flat,r,hit).valid)
hit.point.z=-1.99;assert(aim45(flat,r,hit).valid)
flat.art.push({...art});placement45.art={type:'frame',w:.62,H:.47}
assert(!aim45(flat,r,hit).valid)
assert.equal(JSON.stringify(flat.art.slice(0,1)),frame)
const Xe='title210',lost137=false,kt={clone:()=>({position:{set(){}},rotation:{set(){}},updateMatrixWorld(){}})}
let scissor=9,enabled=false
const Ro={getScissor:()=>scissor,getScissorTest:()=>enabled,setScissor:x=>scissor=x,setScissorTest:b=>enabled=b,domElement:{width:720,height:480},getPixelRatio:()=>1,render(){throw Error('test draw')}}
assert.throws(()=>sample183({},0,0,0),/test draw/);assert.equal(scissor,9);assert.equal(enabled,false)
h.x=8;h.z=0;h.city216={'1,0':[1,1]}
const Tt=new Map([5,2,1].map(i=>[i,{i,j:0,mesh:{},mapHK067:true}]))
assert.deepEqual(priority183().map(m=>m.i),[1,2])
`)
console.log('Interior payment, shop, shelf placement, frame preservation and loading OK')
