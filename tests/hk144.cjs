const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../index.html','utf8')
const HK137=eval(fs.readFileSync(__dirname+'/../assets/hk137.js','utf8')+';HK137')
const h={city216:{},rise216:0}
const {merchants144,wallet144,purchase144,aim144,engine055}=Function('HK137','h',src.slice(src.indexOf('function merchants144('),src.indexOf('let finish055='))+';return {merchants144,wallet144,purchase144,aim144,engine055}')(HK137,h)
let n=0,total=500
for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
 const id=HK137.lot144(i,j)
 if(id==null)continue
 h.city216[i+','+j]=[i,j];n++
 const talk=aim144({origin:{x:i*8,z:j*8,y:1.55},direction:{x:0,y:0,z:-1}})
 assert.equal(talk.merchant,id)
 const npc=merchants144(id),e=engine055(h,npc)
 for(const [,key] of e.visit(npc.start).choices)assert(e.visit(key).text)
 for(const o of e.visit('buy').shop){
  assert(purchase144(h,npc,o));total-=o.price
  assert.equal(wallet144(h).bag[o.item],id?1:undefined)
 }
}
assert.equal(n,5)
assert.equal(wallet144(JSON.parse(JSON.stringify(h))).balance,total)
assert.equal(Object.keys(h.wallet144.bag).length,12)
h.wallet144.balance=0
const cafe=merchants144(0)
assert(!purchase144(h,cafe,cafe.nodes.buy[2].shop[0]))
assert.equal(h.wallet144.balance,0)
for(const s of [-1,1])for(const t of [-1,1]){
 const a=aim144({origin:{x:0,z:.88+t*.85,y:1.56},direction:{x:s*.75,z:0,y:-.66}})
 assert.equal(a.kind,'sit')
}
console.log('HK OK',n,total)
