const assert=require('node:assert/strict'),fs=require('node:fs')
const hk=fs.readFileSync('assets/hk137.js','utf8'),s=fs.readFileSync('index.html','utf8')
const cityTorch217={},lampMasks160={},lampCenter160={},lanternHK160={}
const shade=eval(hk.slice(hk.indexOf('const sunX14='),hk.indexOf('function stairMat04'))+';stairShader04')
const shader={uniforms:{},vertexShader:'void main(){#include <project_vertex>}',fragmentShader:'void main(){vec4 diffuseColor=vec4(1.);#include <color_fragment>gl_FragColor=diffuseColor;}'}
shade(shader)
assert(shader.vertexShader.includes('last198=top198'))
assert(shader.fragmentShader.includes('albedo217*landing04(local04,face04)'))
assert(shader.fragmentShader.includes('flights198(local04,face04)*mix('))
assert(hk.includes('if(!lamp)faces04.push(normal.getX(k)'))
assert(hk.includes('box(0,y+2.97,1.98,1.06')&&hk.includes('box(0,y+4.6,-2.86,.93'))
const all40=()=>[]
const offer=eval(s.slice(s.indexOf('function civic157('),s.indexOf('function hire157('))+';offer157')
for(const [state,a,b] of [[[0,0,0,0],0,undefined],[[2,1,0,0],2,1],[[2,2,2,2],undefined,undefined]]){
 const save={jobs17:{works157:{HK:state}}}
 assert.equal(offer(save,'HK','paint157')?.section,a)
 assert.equal(offer(save,'HK','lamp157')?.section,b)
 assert.equal(offer(save,'other','paint157').section,0)
}
module.exports=shader
console.log('Tower shader injection, basement lights and municipal phases OK')
