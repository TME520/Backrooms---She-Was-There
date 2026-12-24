const fs=require('node:fs')
const src=fs.readFileSync(__dirname+'/../index.html','utf8')
const start=src.indexOf('const rooms=[[.06,1.6,-5,3]')
const end=src.indexOf('const startU=',start)
const w=Function('block','stone','const depth=-4.2;'+src.slice(start,end)+';return {walk:secretWalk066,doorState066(){lift066=2.84}}')(()=>{},null)
 if(w.walk(6.5,-16,-4.2)!==null)throw Error('closed')
 w.doorState066(true,true)
 let x=6.5,z=-15,y=-4.2
 function move([a,b]){
 const n=Math.ceil(Math.hypot(a-x,b-z)*20)
 for(let j=n;j;j--){
 x+=(a-x)/j;z+=(b-z)/j
 const next=w.walk(x,z,y)
 if(next===null||Math.abs(y-next)>.22)throw Error([x,z,y,next].join())
 y=next
 }}
 const path=[[6.5,-15],[6.5,-19],[3.6,-19],[3.6,-20.4],[1.6,-20.4],[3.6,-20.4],[3.6,-19],[9,-19],[14,-19],[14,-24],[9,-24],[9,-19],[14,-19],[14,-24]]
 path.forEach(move)
 if(y!==-14.2||w.walk(12.9,-24,y)!==null)throw Error('end '+y)
 path.reverse().forEach(move)
 console.log("OK",y)
