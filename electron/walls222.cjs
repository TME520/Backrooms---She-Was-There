const assert=require('node:assert/strict'),source=require('fs').readFileSync('index.html','utf8')
const f=n=>{const i=source.indexOf('function '+n+'(');assert(i>0);return source.slice(i,source.indexOf('\n}',i)+2)}
eval(['face222','position222','occupied222','aim45','gallery146','wallSource146','Ks'].map(n=>n==='Ks'?source.match(/function Ks\(\)\{[^}]*\}/)[0]:f(n)).join('\n'))
const a={large94:true,area:50,side:1,w:3.82,d:3.82,x:0,z:0,art:[]},h={lease145:a,frames:[],takenFrames:[1],sketch217:{owned:2},prints:[],posters:[]},picture217=i=>i
assert.deepEqual(gallery146(a).map(o=>o.id),['ling:0','ling:1'])
assert.equal(wallSource146('frame','ling:1')[0],1)
assert.equal(gallery146({cell120:true}).length,0)
const node=()=>({position:{set(x,y,z){Object.assign(this,{x,y,z})}},rotation:{},material:{color:{setHex(){}}}})
const rented15=()=>a,r={},placement45={room:r,nodes:[node(),node()],obstacles:[]}
for(const axis of [1,2])for(const dir of [-1,1]){
 const m={axis,center:1,depth:.1,lo:-1,hi:1,sign:0}
 const hit={object:{userData:{mount222:m}},distance:1,point:{x:0,z:0,y:1.5},face:{normal:{x:axis===1?-dir:0,z:axis===2?-dir:0}}}
 for(const type of ['clock214','frame']){
  const art=placement45.art={type,w:.62,H:.445}
  assert(aim45(a,r,hit).valid)
  assert.equal(art.side,axis*dir)
  const saved=JSON.parse(JSON.stringify(art)),back=node(),pic=node()
  position222(saved,back,pic)
  assert.equal(pic.position[axis===1?'x':'z'],1-dir*.05-dir*.046)
  a.art.push(saved);assert(!aim45(a,r,hit).valid);assert.equal(Ks(),type==='frame'?0:1);a.art.pop()
 }
 assert(!face222(hit,{x:-3,z:1}));assert(!face222(hit,{x:1,z:-2}))
 m.sign=-dir;assert(!face222(hit,a))
}
assert(occupied222({side:2,z:0,y:1,plane222:1},.6,.4,[{min:{x:-.1,y:.9,z:.9},max:{x:.1,y:1.1,z:1}}]))
