const assert=require('node:assert/strict'),s=require('fs').readFileSync(__dirname+'/../index.html','utf8')
const part=(x,y)=>s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)))
const h={seed:123,city216:{'1,1':[1,1]},lease145:{i:1,j:1},friday1414:1799,gardens16:{}}
const f=Function('h','HK137','Xe',part('function lt(n,e,t=0)','var Ro;')+part('function cityProfile216','function towerLocal216')+part('function missions35','function leases15')+part('const flora16=','function aimGarden16')+part('function wallet144','function purchase144')+part('function district1414','function lighting1414')+';return {farm16,packet16,tick1414,cityProfile216,wallet144}')(h,{sun1414(){}},'play')
for(let x=-5;x<5;x++)for(let z=-5;z<5;z++){
 let count=0
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(f.cityProfile216(x*6+i,z*6+j,[i,j]).garden16)count++
 assert.equal(count,4)
}
for(let id=0;id<10;id++){
 const key='garden'+id
 f.wallet144(h).bag[f.packet16(id)]=1
 assert(f.farm16(h,key,0,'plant',id))
 assert(f.farm16(h,key,0,'fill'))
 assert(f.farm16(h,key,0,'water'))
}
f.tick1414(2)
assert.equal(h.friday1414,1)
Object.assign(h,JSON.parse(JSON.stringify(h)))
f.tick1414(358)
for(let id=0;id<10;id++){
 const key='garden'+id
 assert(f.farm16(h,key,0,'pick'))
 assert(!f.farm16(h,key,0,'pick'))
 assert(f.farm16(h,key,0,'plant',id))
}
