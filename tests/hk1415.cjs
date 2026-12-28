const assert=require('node:assert/strict')
const s=require('fs').readFileSync(__dirname+'/../index.html','utf8')
const part=(x,y)=>s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)))
const {sign,end,select}=Function(part('function wallet144','function purchase144')+part('function missions35','function owner145')+'return {sign:sign145,end:end15,select:select15}')()
const a={id:'1,1,2,1',number:'2B',i:1,j:1,art:[{type:'frame'}],rent:80}
const b={id:'3,1,4,-1',number:'4A',i:3,j:1,rent:130}
const c={id:'21,1,2,1',number:'2B',i:21,j:1,rent:110}
let save={lease145:a,city216:{'1,1':[1,1],'3,1':[3,1],'21,1':[1,1]},inside145:b,target619:{x:3,z:2}}
assert(!sign(save,b));assert(!end(save,a))
save.inside145=c;assert(sign(save,c))
save=JSON.parse(JSON.stringify(save))
assert(select(save,a.id));assert.deepEqual(save.lease145.art,a.art)
const money=save.wallet144.balance
save.inside145=a;assert(end(save,a));assert(!end(save,a))
assert.equal(save.wallet144.balance,money);assert.equal(save.lease145.id,c.id)
save.inside145=b;assert(sign(save,b));assert.equal(save.wallet144.balance,money-130)
assert.deepEqual(save.target619,{x:3,z:2})
console.log('Legacy lease, same district, multiple rents, cancellation, target OK')
