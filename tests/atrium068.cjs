'use strict'
const fs=require('node:fs'), assert=require('node:assert/strict')
const code=fs.readFileSync(require.resolve('../launcher/atrium068.js'),'utf8')
const lt=(x,z,k)=>Math.abs(x+z+k)%4===0?0:1
const h={x:0,z:2.7}, Jt=new Set(), Tt=new Map()
const key='0,0'
h.basins068={[key]:key}
const local319=(x,z)=>[x,z],poolAt319=()=>key,mt=()=>{},nn=()=>{},Ht=(delay,hz)=>{if(hz===2450)contacts++}
let contacts=0
const {tick068,use068,can068,walk068,passage068}=eval(code+';({tick068,use068,can068,walk068,passage068})')
let b=h.poolBody319={key,y:0,ground:true,air:12,v:0}
function tick(n,input){while(n--)tick068(b,.025,input)}
assert(!can068(b,2,5))
assert(can068(b,0,3))
b.ground=false;b.v=3.65
h.z=2
tick(110)
assert(b.wet)
tick(150,{moving:true,vertical:-2})
assert.equal(b.y,-23.08)
assert(b.air<12)
h.x=-4.6;h.z=0;Jt.add('Space');tick(140);Jt.clear()
assert.equal(b.y,-18)
h.yaw=0;assert(!use068());h.yaw=Math.PI/2;h.pitch=1;assert(!use068());h.pitch=0
assert(use068()&&h.doors068[key]&&!b.climb)
tick(17);assert(!can068(b,-6,0))
assert(use068());tick(20);assert(!h.doors068[key])
assert(use068());tick(36);assert(can068(b,-6,0))
walk068(b,-6.7,0);assert.equal(h.x,-6.7)
assert(use068()&&b.climb)
tick(5);assert.equal(contacts,0)
Jt.add('KeyW');tick(90)
b=h.poolBody319=JSON.parse(JSON.stringify(b))
tick(215);Jt.clear()
assert.equal(b.y,0)
assert.equal(contacts,30)
assert(use068())
Jt.add('KeyS');tick(301)
assert.equal(b.y,-18)
assert(!b.climb)
assert.equal(contacts,60)
function go(x,z){
 const n=Math.ceil(Math.hypot(h.x-x,h.z-z)/.08),dx=(x-h.x)/n,dz=(z-h.z)/n
 for(let k=0;k<n;k++){walk068(b,h.x+dx,h.z+dz);tick(1)}
 assert(Math.hypot(h.x-x,h.z-z)<.001,JSON.stringify({x,z,h,b}))
}
go(-5.32,0);go(-5.32,-5.32);go(-2,-5.32);go(-2,-7)
h.yaw=0
if(!passage068(key,-18,2,-2).open)assert(use068())
tick(36);go(-2,-9)
for(let i=0;i<5;i++){
 go(-3.5,-9);go(-3.5,-11);go(3.5,-11);go(3.5,-9)
 assert.equal(b.y,-15+3*i)
}
go(-3.5,-9);go(-3.5,-11);walk068(b,-2.6,-11)
assert(!b.stairs);go(-3.5,-9)
for(let i=0;i<5;i++){
 go(3.5,-9);go(3.5,-11);go(-3.5,-11);go(-3.5,-9)
 assert.equal(b.y,-6-3*i)
}
for(let y=-18;y<=-3;y+=3)for(let s=0;s<4;s++)for(const t of [-6,-2,2,6]){
 b.deck=b.y=y
 const dir=s%2?1:-1
 h.x=s<2?dir*7:t;h.z=s<2?t:dir*7
 h.yaw=[Math.PI/2,-Math.PI/2,0,Math.PI][s]
 const p=passage068(key,y,s,t)
 assert.equal(can068(b,s<2?dir*8:t,s<2?t:dir*8),p.open)
 if(!p.open)assert(use068())
 tick(36)
 go(s<2?dir*8:t,s<2?t:dir*8)
 assert(!use068())
 go(s<2?dir*9:t,s<2?t:dir*9)
 if(!p.empty){
  assert(!use068());h.yaw+=Math.PI
  assert(use068());tick(36)
  assert(!can068(b,s<2?dir*8:t,s<2?t:dir*8))
  assert(use068());tick(36)
 }
 go(s<2?dir*7:t,s<2?t:dir*7)
}
