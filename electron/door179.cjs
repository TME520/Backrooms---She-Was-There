'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const h={x:8,z:16,rise216:19.2},a={i:1,j:2,floor:6,side:1}
let p={flat43:a},now=0,brightness
const mat={onBeforeCompile(s){s.fragmentShader='if(cityTorch217>.5){ }'}}
const mesh={children:[{name:'hk_tower5',position:{x:8,z:16},material:[mat]}]}
const body=part('function pulse181(','function markDoors57(')
assert(!body.includes('new ot(')&&!body.includes('fillText('))
const render=new Function('h','Tt','pickup1430','performance','window',body+';return plaque179')(h,new Map([['1,2',{mesh}]]),()=>p,{now:()=>now},{matchMedia:()=>({matches:false})})
render({})
const shader={uniforms:{},vertexShader:'#include <project_vertex>'}
mat.onBeforeCompile(shader)
assert(shader.vertexShader.includes('modelMatrix[3].xz'))
assert(shader.fragmentShader.includes('px181')&&shader.fragmentShader.includes('cityTorch217'))
const u=shader.uniforms.job181.value
assert.deepEqual([...u],[8,16,45,1])
now=625;render({});assert(u[3]<.01)
now=1250;a.side=-1;render({});assert.deepEqual([...u],[8,16,44,1])
h.rise216=3.2;render({});assert.equal(u[3],0)
p={home179:{vh97:true,id:'VH97:1,2:10'}}
const scene={entry181:{material:{color:{setScalar(v){brightness=v}}}}}
render(scene,{key:'1,2',floor:10});assert.equal(brightness,2)
render(scene,{key:'1,3',floor:10});assert.equal(brightness,1)
p=null;render(scene,{key:'1,2',floor:10});assert.equal(brightness,1)
