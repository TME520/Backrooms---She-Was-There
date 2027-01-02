const assert=require('node:assert/strict'),fs=require('node:fs'),s=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)}
const h={day17:1},person={id:'HK/0,0/resident-13',name:'A',city:'0,0'},p={id:13,a:{id:'a'},agenda:[{start:0,end:800,kind:'walk'},{start:800,end:900,kind:'work'}]}
const town109={key:'0,0',list:[p,{id:14,a:{id:'b'}}]}
const residents109=()=>town109,schoolTime101=()=>({t:600}),address15=()=>'',mt=()=>{},St=()=>{}
let zt=null
function run(){
 assert.deepEqual([-61,-60,-21,-20,20,21,60,61].map(rank225),[0,1,1,2,2,3,3,4])
 assert(free225(p,600,25));assert(!free225(p,790,25))
 const types=new Set()
 for(let day=0;day<4;day++)for(const rank of [3,4])types.add(offerJob225(p,person,rank,day).k)
 assert.equal(types.size,6)
 opinion115(h,person,21)
 const npc={nodes:{},choose114:k=>k}
 personal225(npc,{person,role:'man'})
 npc.choose114('special224');assert.equal(npc.nodes.special224[2].choices.length,2)
 npc.choose114('take225')
 const job=h.errand225=JSON.parse(JSON.stringify(h.errand225))
 const w=wallet144(h),start=w.balance
 paid225(job);paid225(job)
 assert.equal(w.balance,start+job.pay+(job.cost||0))
 npc.choose114('special224');assert.match(npc.nodes.special224[1],/aujourd/)
 const d=h.date225={kind:'tea',person,duration:20,topics:['a','b']}
 assert(order225(d,'Bubble Tea',10));assert(!order225(d,'Bubble Tea',10))
 const score=h.reputation115[person.id].score
 d.together=20;settle225(d);settle225(d);assert.equal(h.reputation115[person.id].score,score+7)
 const line=[{x:0,z:0,d:0},{x:2,z:0,d:2},{x:2,z:4,d:6}]
 assert.equal(along225(line,4,p).z,2)
}
eval(part('function wallet144','function purchase144')+part('function opinion115','function median115')+part('const tasks225=','let paused224=null')+run.toString()+';run()')
console.log('r225 · daily limits, 6 contracts, routes, payment and reputation OK')
