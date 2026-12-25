'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs')
const source=fs.readFileSync(require.resolve('../launcher/atrium068.js'),'utf8').match(/function aim069[\s\S]*?(?=function target068)/)[0]+fs.readFileSync(require.resolve('../launcher/rewards068.js'),'utf8')
const lt=()=>.53,passage068=(key,y,s,t)=>({empty:t===2,id:[key,y,s,t].join(':')})
const edge068=(x,z)=>Math.max(Math.abs(x),Math.abs(z))
const Tt=new Map(),mt=()=>{},St=()=>{}
let h={tapes:[]},Ni=0
const {plan,pick,take,ids}=eval(source.replace('BOOK_DATA068','[]')+';({plan:rewardPlan068,pick:pickPool068,take:takePool068,ids:tapeIds068})')
for(let n=0;n<12;n++){
 const key=n+',0',b={key,y:-23,wet:true},p=plan(key)
 assert.equal(p.book,n%10)
 assert(!p.door.id.endsWith(':2'))
 assert.equal(pick(b,0,0),n<10?'photo':undefined)
 take(b,'photo');assert(!pick(b,0,0))
 Object.assign(b,{y:p.door.y,wet:false,ground:true})
 assert.equal(pick(b,p.door.x,p.door.z),n<3?'gold':undefined)
 take(b,'gold');assert(!pick(b,p.door.x,p.door.z))
 b.y=-3;h.yaw=Math.PI;assert.notEqual(pick(b,3.36,-11),'read');h.yaw=0;assert.equal(pick(b,3.36,-11),'read')
 h=JSON.parse(JSON.stringify(h));assert.deepEqual(plan(key),p)
}
assert.deepEqual(ids(),[12,13,14]);assert.equal(Object.keys(h.poolPhotos068).length,10)
assert.equal(h.tapes.length,0)
const {noteCase068,noteRow068}=eval(source.replace('BOOK_DATA068','[]')+';({noteCase068,noteRow068})')
const boxes=[],box=(...args)=>boxes.push(args)
noteCase068(box,0,0)
assert.equal(boxes.length,9)
assert.equal(boxes.filter(b=>b[4]===.055).length,6)
noteRow068(box,0,0,[1,2,3,4,5,6,7])
assert.deepEqual(boxes.slice(9).map(b=>b[6]),[1,2,3,4,5,6,7])
