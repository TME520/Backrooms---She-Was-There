const s=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const key='1,2',h={day17:1},wallet={balance:0,bag:{}}
const leases15=()=>[{}],zone15=()=>key,lt=()=>0,roofKey94=()=>1,local17=()=>key,schoolTime101=()=>({t:600}),open165=()=>true,open174=()=>true,commerce115=()=>{},wallet144=()=>wallet,flora16={5:'chou'}
function test(){
 const ho={id:'hk144-3'},chan={merchant224:2},pearl={merchant224:10,lot224:'1,9'}
 const first=n=>employer229(n)[0]
 assert.equal(first(ho).label,'Offre emploi 30 HK$')
 assert.equal(first(chan).label,'Offre emploi 90 HK$')
 assert.equal(employer229(chan).length,2)
 assert.equal(first({merchant224:4}),undefined)
 assert(run229(first(ho)));assert(!first(ho).ready)
 assert(run229(first(chan)));assert(!employer229(chan).some(v=>v.id==='veg'))
 for(const k of Object.keys(jobs17.press.stops))assert(work17(h,key,'drop',k))
 const pay=first(ho)
 assert.equal(pay.label,'Travail fini 30 HK$')
 assert(run229(pay));assert(!run229(pay));assert(!first(ho))
 h.jobs17.active=h.jobs17.pending.pop();h.jobs17.active.done=[1,2,3]
 assert(!employer229(chan).find(v=>v.id==='veg').ready)
 wallet.bag.chou=3
 assert.equal(first(chan).label,'Travail fini 90 HK$')
 assert(run229(first(chan)))
 assert.equal(wallet.balance,120)
 assert.equal(first(chan).label,'Offre emploi 100 HK$')
 h.plots172={'1,9':{district:key,id:5}}
 assert(!first(chan));assert.equal(first(pearl).label,'Offre emploi 100 HK$')
 h.jobs17.active={id:'tea182',key,shop:'1,9',loaded:true,done:[1,2,3,4]}
 assert(!first(pearl).ready)
 h.jobs17.active.done.push(5)
 const tea=first(pearl)
 assert.equal(tea.label,'Travail fini 100 HK$')
 assert(run229(tea));assert(!run229(tea))
 assert.equal(wallet.balance,220);assert(!first(pearl))
 h.day17++;assert(first(ho));assert(first(chan));assert(first(pearl))
}
eval(part('const jobs17={','function open17(')+part('function missions35(','function leases15(')+part('function all40(','\n')+part('function employer229','function talk055')+test.toString()+';test()')
