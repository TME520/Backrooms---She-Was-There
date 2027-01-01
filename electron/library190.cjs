const fs=require('fs'),assert=require('node:assert/strict'),s=fs.readFileSync('index.html','utf8')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const h={},home={art:[],decor183:{owned:{rug:1,plant:1,books:2,jade:1,plum:1,lotus:1,shelf:1}}}
const rented15=()=>home
eval(part('function library190','function recommend190')+part('const stock183=','function buy183')+part('function decorMenu183','function shelf183')+part('function label190','function aim145')+part('const poolBooks068=','const asset068=')+part('const volumes065=','let book065=')+`
const o={x:16,z:-16,y:1.6}
assert.equal(library190(0,0,o,{x:0,y:0,z:-1}).kind,'library190')
assert.equal(library190(-1.43,0,o,{x:0,y:-.59,z:.8}).kind,'sofa190')
assert(!library190(0,0,o,{x:0,y:-.59,z:.8}))
h.books190=[]
while(unread190()){
 const b=unread190()
 assert(b.title&&b.pages.length>=3&&!h.books190.includes(b.title))
 h.books190.push(b.title)
}
assert(h.books190.length>=2)
function choices(slot,art){
 const buttons=[]
 decorMenu183(home,{art,mount190:true},(title,fn)=>buttons.push({title,fn}),{},()=>{},()=>{},slot)
 return buttons
}
for(const [slot,n] of Object.entries({fabric:2,wall:2,plant:1,rug:1}))assert.equal(choices(slot).length,n)
choices('plant')[0].fn()
assert.equal(home.decor183.plant,'plant')
assert.equal(home.decor183.rug,undefined)
const shelf={type:'shelf183'}
home.art.push(shelf)
choices('books',shelf)[0].fn()
assert.equal(shelf.books,1)
assert.equal(choices('wall').length,1)
console.log('r190',h.books190.length,'books, decor and library OK')
`)
