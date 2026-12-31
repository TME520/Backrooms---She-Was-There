const assert=require('node:assert/strict'),s=require('fs').readFileSync('index.html','utf8')
const boxes=[],b=(...args)=>{boxes.push(args);return {geometry:{attributes:{uv:{count:0}}},material:{},userData:{}}}
const document={createElement:()=>({getContext:()=>({fillRect(){}})})}
class ui{}
const poolWater319=()=>({})
class Gt{rotateX(){};attributes={position:{count:0}};setAttribute(){}}
class ot{constructor(g){this.geometry=g;this.rotation={};this.position={set:(...v)=>this.xyz=v}}}
const ut=ui,Ft=ui
let water
eval(s.slice(s.indexOf('const basin161='),s.indexOf('function private97('))+check.toString()+';check()')
function check(){
 pool155({add:o=>water=o},b,()=>{})
 assert.deepEqual(water.xyz,[.5,-.1,.95])
 assert(wet155(2.78,2.72)&&!wet155(-1.9,0)&&!wet155(.12,-1.1))
 const deck=boxes.filter(v=>v[1]===.005)
 assert.equal(deck.length,4)
 const area=deck.reduce((sum,[,,,w,,d])=>sum+w*d,0)
 assert(Math.abs(area+4.96*4-7.6*7.2)<1e-6)
 for(const [x,y,z,w,h,d] of deck){
  assert(Math.abs(x)+w/2<=3.80001&&Math.abs(z)+d/2<=3.60001)
  assert(Math.abs(x-.5)>=2.48+w/2-1e-6||Math.abs(z-.95)>=2+d/2-1e-6)
 }
 const near=deck.find(v=>v[2]<0)
 assert(Math.abs(near[5]-2.55)<1e-6)
 assert.equal(s.slice(s.indexOf('}else if(pool){pool155'),s.indexOf('}else if(!roof){',s.indexOf('}else if(pool){pool155'))).split("'sun'").length,2)
 assert(s.includes('if(zt)kt.position.set(zt.x,zt.y,zt.z)'))
 console.log('B1 deck, water, lift clearance and lounger OK')
}
