"use strict"
const assert=require('node:assert/strict'),fs=require('node:fs')
const source=fs.readFileSync(require.resolve('../assets/hk137.js'),'utf8')
const pick=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)))
const patches=[]
const document={createElement:()=>({getContext:()=>({drawImage(...args){patches.push(args)}})})}
const {cleanGlassHK,racksHK}=eval(pick('function rect(p,x,z','// Check both footprints')+
 pick('const baseRowHK','const centers=')+pick('const washingHK','// Only the handheld beam')+
 ';({cleanGlassHK,racksHK})')
for(const key of [0,1,2,4,5,6]){
 patches.length=0
 cleanGlassHK({width:400,height:400},key)
 assert.equal(patches.length,key%4===0?4:3)
 if(key%4===1)assert(patches[1][6]+patches[1][8]>=109)
 for(let turn=0;turn<4;turn++){
  const root={userData:{}}
  racksHK(root,{turn},key%4,0,0,0,1,10,4,0,3,10)
  assert(root.userData.lines068.length)
  for(const [,y,,nx,nz] of root.userData.lines068){
   assert(y>=4.2)
   assert.equal(nx*nx+nz*nz,1)
  }
 }
}
