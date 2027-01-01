const assert=require('node:assert/strict'),fs=require('node:fs'),src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>src.slice(src.indexOf('function '+a+'('),src.indexOf('function '+b+'(',src.indexOf('function '+a+'(')))
const roll=eval(part('roll193','tick165')+';roll193')
for(const height of [2.21,2.28,2.44,1.14,2.3]){
 const m={position:{y:1.4},geometry:{parameters:{height}},material:{map:{repeat:{}}},scale:{}}
 const top=1.4+height/2
 function step(t,closed,inside=false){
  roll(m,closed,t,540,810,inside)
  assert(Math.abs(m.position.y+height*m.roll193.applied/2-top)<1e-6)
  assert.equal(m.material.map.repeat.y,m.scale.y)
  return m.roll193.applied
 }
 assert.equal(step(60,true),1)
 assert.equal(step(538,true),1)
 assert.equal(step(539,true),.5)
 assert.equal(step(540,false),0)
 assert(!m.visible)
 step(749.99,false)
 assert(step(750,true)<.01)
 assert(Math.abs(step(751,true)-.5)<.01)
 assert.equal(step(752,true),1)
 assert.equal(step(809,true),.5)
 assert.equal(step(810,false),0)
 assert.equal(step(1081,true,true),0)
 assert.equal(step(1082,true),.5)
 assert.equal(step(1083,true),1)
 assert.equal(step(0,true),1)
}
const shade=eval(part('lobbyLight193','lobby97')+';lobbyLight193')
let sun=1
function sun1414(){return sun}
const color={v:1,b:1,clone(){return {...this}},copy(x){this.v=x.v;this.b=x.b;return this},multiplyScalar(n){this.v*=n;return this}}
const r={scene:{children:[{material:{color},position:{x:0,y:1},userData:{}}]}}
shade(r,{floor:3});const day=color.v
sun=-1;shade(r,{floor:3});assert(color.v<day)
sun=1;shade(r,{floor:3});assert.equal(color.v,day)
console.log('Rollers and hall cycle OK')
