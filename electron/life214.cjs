const assert=require('node:assert/strict'),src=require('fs').readFileSync('index.html','utf8')
for(const m of src.matchAll(/<script>([\s\S]*?)<\/script>/g))new (require('vm').Script)(m[1])
const f=n=>{let i=src.indexOf('function '+n+'(');return src.slice(i,src.indexOf('\n}',i)+2)}
const h={},wallet144=()=>h,rented15=a=>a,sounds=[],Ht=(...v)=>sounds.push(v)
eval(src.slice(src.indexOf('function small183('),src.indexOf('function store183('))+
['park189','dial214','stepSound214'].map(f).join('\n')+`
for(const area of [20,50,65]){
 const a={area,floor:1,w:1.1,large94:area>20}
 h.balance=100;assert(buy183(a,'clock'));assert(!buy183(a,'clock'));assert.equal(h.balance,85)
 assert.equal(buy183(a,'rug'),area===20)
}
const angles=[],c=new Proxy({rotate:x=>angles.push(x)},{get:(o,k)=>o[k]||(()=>{})})
dial214(c,435);assert(Math.abs(angles[1]-Math.PI/2)<1e-6);assert(Math.abs(angles[0]-435*Math.PI/360)<1e-6)
for(const id of [0,1]){
 const a={start:0,end:16,x:1.26,z:1.84,park189:{id,seat:5,x:0,z:0,mode:'walk'}}
 assert.equal(!!park189(a,14,{}).grass214,id===0)
 assert(!park189(a,15.9,{}).seated)
}
for(const k of [0,1,2])stepSound214(k,2)
assert.equal(sounds.length,4);assert.equal(new Set(sounds.map(s=>s[1])).size,4)
`)
assert(src.includes('small183(h.inside145)||h.inside145?.large94'))
