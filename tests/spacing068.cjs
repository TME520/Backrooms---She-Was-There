const fs=require('node:fs'),assert=require('node:assert/strict')
const h={atria068:{},basins068:{}},events={}
const api=Function('h','window','navigator',fs.readFileSync(require.resolve('../launcher/spacing068.js'),'utf8')+';return {nearOther068,allowAtrium068,key:()=>upKey068}')(h,{addEventListener:(k,f)=>events[k]=f},{})
for(const n of [2,4]){
 h.atria068={'-2,2':n}
 h.basins068={'4,-4':'4,-4'}
 for(let x=-16;x<=16;x+=2)for(let z=-16;z<=16;z+=2){
  const close=(a,b,k,i,j,m)=>Math.hypot(Math.max(0,a-i-m,i-a-k),Math.max(0,b-j-m,j-b-k))*8/.91<50
  assert.equal(api.nearOther068(x,z,2,true),close(x,z,2,-2,2,n))
  assert.equal(api.nearOther068(x,z,n,false),close(x,z,n,4,-4,2))
 }
}
assert(!api.allowAtrium068(8,-4,2))
assert(api.allowAtrium068(12,-4,2))
for(const [code,key,expected] of [['KeyW','z','Z'],['KeyA','a','W'],['KeyA','Q','Z'],['KeyW','W','W']]){
 events.keydown({code,key});assert.equal(api.key(),expected)
}
// Force a crossroads roll on every side, before and after basin placement.
const html=fs.readFileSync(require.resolve('../index.html'),'utf8')
const planner=html.slice(html.indexOf('function plan319('),html.indexOf('function poolProfile319('))
const setup=Function('h','window','navigator',fs.readFileSync(require.resolve('../launcher/spacing068.js'),'utf8')+
 '\nconst lt=()=>.1,Vs=()=>8,styxRow051=()=>-99,width052=()=>2,Tt=new Map();\n'+planner+';return {plan319,crossroads068}')
function world(){
 const state={steps:5000,yaw:0,pits:{},zones:{},seen:[],polars:[],clos:{},open:{},moods:{}}
 return {state,...setup(state,{addEventListener(){}},{})}
}
const basin=world()
basin.plan319(40,40)
const origin=Object.keys(basin.state.basins068)[0]
const [x,z]=origin.split(',').map(Number)
for(let i=x-1;i<=x+2;i++)for(let j=z-1;j<=z+2;j++){
 const id=i+','+j
 if(basin.state.basins068[id])continue
 basin.state.moods[id]=8
 assert(!basin.crossroads068(i,j))
 const prior=world()
 prior.state.moods[id]=8
 assert(prior.crossroads068(i,j))
 prior.plan319(40,40)
 assert(!prior.state.basins068[origin])
 assert(prior.crossroads068(i,j))
}
