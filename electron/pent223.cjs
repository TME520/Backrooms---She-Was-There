const assert=require('node:assert/strict'),s=require('fs').readFileSync('index.html','utf8')
const part=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j)}
const D=3.09,W=5.9,ivory=1,meshes=[],b=()=>{const o={userData:{}};meshes.push(o);return o}
eval(part('function face222(','function position222(')+part('function wall(x,z,w,d,t=0){\n   const mesh=b','  b(-2.31,.022'))
const a={area:65,x:0,z:0},hit=(i,x,z,n)=>({object:meshes[i],point:{x,z,y:1.5},face:{normal:{x:n,z:n}}})
assert.equal(face222(hit(1,-4.6,3,-1),a).hi,-4.45)
assert.equal(face222(hit(1,1,3,-1),a).lo,-.17)
assert(!face222(hit(1,-2,3,-1),a))
assert(!face222(hit(1,1,3,-1),{...a,x:-2,z:2}))
assert(!face222(hit(1,1,3,-1),{...a,x:4,z:-1}))
assert(face222(hit(3,0,-2,1),a)&&face222(hit(3,0,-2,-1),a))
assert(face222(hit(8,-4.4,2,-1),a)&&!face222(hit(8,-4.4,2,1),a))
const nodes={},re=id=>nodes[id]??={children:[],append(v){this.children.push(v)},replaceChildren(){this.children=[]},classList:{toggle(){}}}
let Di,Ki,qn,poolGallery068,resets=0
const h={rolls:[1],poolPhotos068:{a:0}},xu=['','pit'],poolPhotos068=['pool'],rt=()=>{},zoom065={reset(){resets++}}
const picture217=i=>({title:'Ling '+i,toDataURL:()=>String(i)}),document={createElement:()=>({style:{},scrollIntoView(){}})}
eval(part('const pages223=[]','function Xf()')+`
Zf(null,false,album223(40),39)
assert.equal(re('preview215').src,'39')
assert(re('mount215').hidden)
Ys(40);assert.equal(qn,0)
re('strip215').children[2].onclick();assert.equal(qn,2)
assert.equal(album223(1).length,1)
Zf();assert.equal(re('preview215').src,'pit')
Zf(null,true);assert.equal(re('preview215').src,'pool')
assert.equal(resets,5)
`)
