const assert=require('node:assert/strict'),source=require('fs').readFileSync('index.html','utf8')
const f=n=>{const i=source.indexOf('function '+n+'(');return source.slice(i,source.indexOf('\n}',i)+2)}
eval(f('sketch221')+'\n'+f('share221')+'\n'+f('consume48'))
let b={ready:4,owned:1}
assert(sketch221(b,2,'offer217'))
assert(sketch221(b,2,'take217'))
b=JSON.parse(JSON.stringify(b))
assert(!sketch221(b,2))
assert(!sketch221(b,2,'take217'))
assert.equal(b.owned,2)
assert(sketch221(b,3,'offer217'))
assert(!sketch221(b,3))
assert(sketch221(b,4))
const recipes51=[['Repas','Riz','Tomate']],soup48='Soupe',bento64='Bento',drinks48=[['Eau']],free51=name=>name==='Riz'?1:0
for(const k of ['Repas','Bento','Riz','Eau','Pain perdu','Soupe'])assert(share221(k,{[k]:1}))
for(const k of ['Tomate','Lampe'])assert(!share221(k,{[k]:1}))
assert(source.includes('aspect-ratio:640/440'))
assert(source.includes('id=drawings221'))
