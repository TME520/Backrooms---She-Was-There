'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const s=fs.readFileSync(process.argv[2]||'index.html','utf8')
const part=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)}
const catalog=part('const lots172=', 'const faces172=')+part('const faces172=', '\n')
const initial=part('function K1(){','h.readShelves.length>=vt.length&&(h.oldShelves')
const et=part('function Et(n,e,previewWave=false)', 'function Ef(')
const profile=part('function plotProfile172(', 'function plan172(')
const probe=[catalog,initial,et,profile].sort((a,b)=>s.indexOf(a)-s.indexOf(b)).join('\n')
const initAtria068=()=>{},goals217=()=>[true],styxRow051=()=>-1,width052=()=>1,heights052=()=>3
for(let id=-1;id<7;id++){
 const h={x:40,z:0,seen:['5,0'],zones:{'2,0':21}}
 if(id>=0)h.plots172={'5,0':{district:'0,0',id,due:70}}
 const saved=JSON.stringify(h)
 eval(probe+'\nassert.equal(faces172.length,4);if(id>=0)assert.equal(Et(5,0).address31,lots172[id][0])')
 assert.equal(JSON.stringify(h),saved)
}
console.log('r175: K1 / Et before first frame, legacy save and seven restored parcels OK')
