"use strict";
// Traverse both entrances and every landing, then walk back down.
const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync(require.resolve('../launcher/canyon068.js'),'utf8')
const quayFoot=eval(source+';quayFoot')
for(let N=4;N<=6;N++){
 let x=7.25,z=3.38,y=20.46
 function walk(X,Z){
 const n=Math.ceil(Math.hypot(X-x,Z-z)/.08)
 for(let i=n;i>0;i--){
 x+=(X-x)/i;z+=(Z-z)/i
 const next=quayFoot(x,z,y,N)
 if(next==null)throw Error(JSON.stringify({x,z,y,X,Z}))
 y=next
 }}
 walk(x,10);walk(13,10);walk(13,5.9);walk(11.3,5.9);walk(11.3,3.4);walk(x,5.9);walk(13,z);walk(13,9.6);walk(17.45,9.6)
 for(let n=1;n<N;n++){
 walk(17.45,5.06);walk(19,z);walk(19,10.92);walk(17.4,z);walk(17.4,7);walk(15.98,7);walk(17.4,7)
 if(y!==20.46+n*3)throw Error('height')
 }
 for(let n=N-1;n>0;n--){
 walk(17.4,10.86);walk(19,z);walk(19,5);walk(17.45,z)
 }
 if(y!==20.46)throw Error('down')
 assert.equal(quayFoot(11.39,7.31,20.46,N),null)
 assert.equal(quayFoot(15,6,20.46,N),null)
}
