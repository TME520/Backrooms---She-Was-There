const assert=require('node:assert/strict')
const s=require('fs').readFileSync(__dirname+'/../index.html','utf8')
const part=(x,y)=>s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)))
const {work,end}=Function(part('function wallet144','function purchase144')+part('function missions35','function owner145')+part('const jobs17=','function status17')+';return {work:work17,end:end15}')()
const a={id:'a',i:1,j:1},b={id:'b',i:21,j:1},k='0,0',l='20,0'
let state={lease145:a,other145:[b],city216:{'1,1':[1,1],'21,1':[1,1]}}
assert(work(state,k,'hire'))
assert(!work(state,k,'hire'))
assert(!work(state,l,'drop','1,1'))
assert(work(state,k,'drop','1,1'))
state=JSON.parse(JSON.stringify(state))
state.day17=1
assert(!work(state,k,'pay'))
for(const n of ['1,-1','-1,1','-1,-1'])assert(work(state,k,'drop',n))
assert(!work(state,l,'pay'))
assert(work(state,k,'pay'))
assert.equal(state.wallet144.balance,530)
assert(!work(state,k,'accept'))
assert(work(state,l,'accept'))
state.inside145=b
assert(end(state,b))
assert(!state.jobs17.active)
assert(!work(state,l,'hire'))
const multi={lease145:a,other145:[b],city216:state.city216}
assert(work(multi,k,'hire')&&work(multi,l,'hire'))
assert(work(multi,k,'drop','1,1'))
assert.deepEqual(multi.jobs17.active.done,[])
multi.inside145=b
assert(end(multi,b))
assert.equal(multi.jobs17.active.key,k)
assert.deepEqual(multi.jobs17.active.done,['1,1'])
