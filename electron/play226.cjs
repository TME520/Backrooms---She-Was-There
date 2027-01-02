const assert=require('node:assert/strict'),s=require('node:fs').readFileSync('index.html','utf8')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const h={day17:2,reputation115:{}},p={id:'ling',name:'Ling'},kid={id:'kid',name:'Kid'}
let t=1000
const schoolTime101=()=>({t}),town109=null,mt=()=>{},St=()=>{},series207=()=>[],break151=()=>true,caveNow151=()=>[1050,'Temps libre','free']
function check(){
 assert.deepEqual([-61,-60,-21,-20,20,21,40,41,60,61,80,81].map(grade226),[0,1,1,2,2,3,3,4,4,5,5,6])
 assert.equal(reward226(h,kid,'a',8),8)
 assert.equal(reward226(h,kid,'a',8),0)
 assert.equal(reward226(h,kid,'b',5),2)
 assert.equal(reward226(h,p,'a',8),8)
 h.day17++
 assert.equal(reward226(h,kid,'a',8),8)
 for(const score of [-99,-40,0,35,55,75,95])for(const ling of [true,false]){
  const person=ling?p:kid,npc={nodes:{}}
  h.cell110=ling
  h.reputation115[person.id].score=score
  games226(npc,person,ling)
  let k=npc.choose114(ling?'game':'special224')
  const choices=npc.nodes[k][2].choices
  assert.equal(!!choices,score>=-20)
  if(score===75&&ling){
   k=npc.choose114(choices[0][1])
   npc.choose114(npc.nodes[k][2].choices[0][1])
   h.game226=JSON.parse(JSON.stringify(h.game226))
   t+=4;tick226();assert(h.game226)
   t++;tick226();assert(!h.game226)
   assert.equal(h.reputation115.ling.score,77)
  }
 }
 assert.equal(slot226({site174:{id:4,seat:2}}),'slide')
 assert.equal(slot226({site174:{id:4,seat:1}}),'swing')
 assert.equal(slot226({park189:{id:0}}),'cloud')
 assert.equal(slot226({site174:{id:7}}),'snack')
}
eval(part('function opinion115','function median115')+part('function roll225','function board225')+part('function reward226','function talk055')+check.toString()+';check()')
console.log('r226 activities OK')
