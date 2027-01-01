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

// r207: exercise both shelves and the reader, including a second visit.
{
 const h={},Jt=new Set(),volumes065={},poolBooks068=[],rt=()=>{},scheduleSave064=()=>{}
 let book065,spread065
 class Element{
  style={};children=[];clientHeight=640
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(){this.children=[]}
  get lastElementChild(){return this.children.at(-1)}
  showModal(){}
  close(value){this.returnValue=value;this.onclose()}
  remove(){}
 }
 const document={body:new Element(),createElement:()=>new Element(),createTextNode:s=>s}
 const pages=[new Element(),new Element()],re=()=>({querySelectorAll:()=>pages})
 eval(part('function philosophers199','function aim144')+part('function paintBook065','function turnBook065')+`
 const shelf=series207().flatMap(([,books])=>books)
 assert.equal(shelf.length,6)
 for(const [i,b] of shelf.entries()){
  assert.equal(unread190(),b)
  recommend190()
  document.body.lastElementChild.children.find(n=>n.textContent===b.title).onclick()
  assert.equal(book065,b)
  assert.equal(pages[0].children[0].children[0].textContent,b.series)
  for(let n=1;n<=3;n++){
   spread065=Math.floor(n/2);paintBook065()
   assert.equal(pages[n%2].children[1].children.map(p=>p.textContent).join(String.fromCharCode(10,10)),b.pages[n-1])
  }
 }
 assert(!unread190())
 recommend190()
 document.body.lastElementChild.children.find(n=>n.textContent===shelf[4].title+' · Lu').onclick()
 assert.equal(book065,shelf[4]);assert.equal(h.books190.length,6)
 console.log('r207: both series, selection, 18 pages and rereading OK')
 `)
}
