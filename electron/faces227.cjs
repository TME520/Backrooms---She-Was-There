const s=require('node:fs').readFileSync('index.html','utf8')
const assert=require('node:assert/strict')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
function test(){
 for(let seed=0;seed<72;seed++){
  const seen=new Set()
  for(let id=0;id<48;id++){
   const tag={id:'HK/a/resident-'+id},p={id,child:id<12}
   const look=look109({seed},p),[sheet,slot,color]=index227(look,tag,false,false)
   assert.equal(look.id,id<12?2:id%2)
   assert.match(color,/^[a-f0-9]{6}$/)
   assert(slot>=0&&slot<(sheet===0||sheet===3?16:36))
   const key=sheet+'/'+slot
   assert(!seen.has(key),key)
   seen.add(key)
   if(id<12)assert.equal(index227(look,tag,true,false)[2],'f7f5ed')
   assert.deepEqual(index227(look,tag,false,true).slice(0,2),[sheet,slot])
   if(id>=12&&id%2)assert(sheet===1&&slot>=12&&slot<24||sheet===2&&slot>=12)
   if(id>=12&&!(id%2))assert(sheet===3||slot<12)
  }
 }
 const images=portraits227()
 for(const img of images){
  const buf=Buffer.from(img,'base64')
  assert.equal(buf.readUInt32LE(4)+8,buf.length)
  assert.equal(buf.toString('ascii',8,12),'WEBP')
 }
}
const window={hk88:{profile:(i,s)=>({id:(25*i+17*s)%3,index:1+Math.floor((25*i+17*s)%72/3)})}}
eval(part('function portraits227','let paused224')+part('function index227','function profile227')+part('function look109','function feet157')+test.toString()+';test()')
