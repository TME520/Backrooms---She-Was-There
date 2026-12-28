const assert=require('node:assert/strict')
const s=require('fs').readFileSync(__dirname+'/../index.html','utf8')
class Mesh {setAttribute(name,data){this[name]=data}}
const fittings=Function('Ot','ut',s.slice(s.indexOf('function fittings068('),s.indexOf('function finishLines068('))+';return fittings068')(Mesh,class {constructor(data){this.array=data}})
for(const count of [4,5,6])for(const heights of [[35,35,0],[23+count*3,23+count*3,35]]){
 for(let seed=0;seed<105;seed++){
  const pts=fittings(seed,false,null,false,heights).position.array
  for(let i=0;i<pts.length;i+=3){
   const bay=Math.floor((pts[i]+4)*3/8)
   assert(pts[i+1]>heights[bay])
  }
 }
}
