'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const h={x:8,z:16,rise216:6.4},a={number:'2A',i:1,j:2,floor:2,side:-1}
let turn=0,p={flat43:a},now=0,painted=[]
const scene={add(m){this.mesh=m}}
const render=new Function('h','Et','pickup1430','performance','painted',`
 const window={matchMedia:()=>({matches:false})}
 class ot{constructor(g,m){this.position={set:(...v)=>this.xyz=v};this.rotation={};this.material=m}}
 class Ft{constructor(opts){Object.assign(this,opts)}};class Gt{}
 const canvas157=()=>({image:{getContext:()=>({fillRect(){},strokeRect(){},fillText(t){painted.push(t)}})}})
 ${part('function point96(','function listing94(')}
 ${part('function placement179(','function markDoors57(')}
 return plaque179
`)(h,()=>({turn}),()=>p,{now:()=>now},painted)
for(const [x,z] of [[-2.09,1.3],[1.3,2.09],[2.09,-1.3],[-1.3,-2.09]]){
 render(scene);assert.deepEqual(scene.mesh.xyz,[8+x,6.4+1.77,16+z]);turn++
}
assert.deepEqual(painted,['2A'])
now=625;render(scene);assert(scene.mesh.material.opacity<.5)
scene.mesh.reduce179.matches=true;render(scene);assert.equal(scene.mesh.material.opacity,1)
h.rise216=3.2;render(scene);assert(!scene.mesh.visible)
h.rise216=6.4;turn=0;p={flat43:{...a,side:1,number:'2B'}};render(scene)
assert.equal(scene.mesh.xyz[0],10.09);assert.equal(painted.at(-1),'2B')
p={home179:{vh97:true,id:'VH97:1,2:10',number:'PH 10'}}
render(scene);assert(!scene.mesh.visible)
render(scene,{key:'1,2',floor:10});assert(scene.mesh.visible)
render(scene,{key:'1,3',floor:10});assert(!scene.mesh.visible)
p=null;render(scene);assert(!scene.mesh.visible)
