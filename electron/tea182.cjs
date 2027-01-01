'use strict'
const assert=require('node:assert/strict'),src=require('fs').readFileSync('index.html','utf8')
function part(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i,a);return src.slice(i,j)}
const key='0,0',shop='0,5',h={day17:4,jobs17:{paid:{}},plots172:{}},wallet={balance:30}
const residents109=()=>({byHome:new Map(Array.from({length:8},(_,i)=>[i,{a:{id:String(i),i,j:1,floor:1,side:1,number:'1B'}}]))})
const point96=a=>({x:a.i*8,z:8}),address15=()=>'',wallet144=()=>wallet,St=()=>{},refreshTracking68=()=>{}
const drop=part(" if(n.kind==='tea182'){"," if(n.kind==='cash174')")
eval(part('const jobs17={','function tenant17(')+part('function missions35(','function leases15(')+part('function all40(','\n')+part('function offer182(','function status17(')+`
function deliver(n){${drop}}
const fallback=offer182(key,new Set())
assert.equal(fallback.shop,null);assert(fallback.address.includes('Chan'))
h.plots172[shop]={id:5,district:key}
let j=offer182(key,new Set(['1']))
assert.equal(j.shop,shop);assert.equal(j.orders.length,5)
assert(!j.orders.some(a=>a.id==='1'))
assert(track35(h,j));assert(!track35(h,j))
assert.equal(targets182(j).length,1)
assert(!counter182(key,null));assert(!counter182('2,2',shop))
assert(!order182(j.orders[0]));assert(handover182(j));assert(!handover182(j))
for(const a of j.orders){
 const n=j.done.length
 assert(order182(a));deliver({kind:'tea182',flat:a});deliver({kind:'tea182',flat:a})
 assert.equal(j.done.length,n+1);assert.equal(wallet.balance,30)
 if(n<4){assert(!handover182(j));assert.equal(targets182(j).length,4-n)}
 j=h.jobs17.active=JSON.parse(JSON.stringify(j))
}
assert.equal(targets182(j)[0].z,42.45)
assert(handover182(j));assert(!handover182(j));assert.equal(wallet.balance,130)
assert.equal(h.jobs17.teaPaid[key],4);assert(!h.jobs17.active)
assert(track35(h,fallback));assert.equal(counter182(key,null),fallback)
`)
const badges=part('function badges121(','boxes.push(')
assert(!badges.includes('head.matrixWorld'));assert(badges.includes('v.y+=t.height'))
console.log('5 doors, pickup, resume, payment, badge anchor OK')
