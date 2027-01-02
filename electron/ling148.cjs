// Run the shipped dialogue graph and relationship rules with a synthetic save.
const source=require('node:fs').readFileSync('index.html','utf8')
function part(from,to){
 const start=source.indexOf('function '+from+'('),end=source.indexOf('function '+to+'(',start)
 if(start<0||end<=start)throw Error(from)
 return source.slice(start,end)
}
const rules=part('bond148','diary110')+source.match(/function diary110\([^]*?\n\}/)[0]+part('identity115','median115')+part('begin164','bed111')+part('sketch221','cityMove216')+part('engine055','talk055')
const tests=require('node:fs').readFileSync(__filename,'utf8').split('// Fixtures below.\n')[1]
require('node:vm').runInNewContext(rules+'\n'+tests,{require,console})
process.exit(0)
// Fixtures below.
const assert=require('assert').strict
let h={deep04:{x:1,z:-10},ling110:{hk:{visits:2,trust:4,last:410,care120:{rats:3,clean:63,art:[]}}},cell110:{key:'hk'},wallet:{bag:{bread:6},balance:500}}
const cellar110={girl:{position:{x:0,z:-11}},rats:[{},{}]},key='hk',a={id:'vh',number:'PH'},home111=()=>a,bed111=()=>[3,.7],fitting44=()=>false,job143=()=>false,wallet144=()=>h.wallet,schoolTime101=()=>({t:510}),select15=()=>{},mt=()=>{},St=()=>{},consume48=()=>true,supplies117=()=>{},greet111=()=>true,hello117=()=>'ok'
let npc,choose
function talk055(n){npc=n;let e=engine055(h,n);choose=id=>e.visit(n.choose114(id));choose('hello')}
assert.equal(new Set([-100,-60,-30,-10,11,26,41,56,71,86,100].map(tier148)).size,11)
migrate148();assert(!('trust' in h.ling110.hk))
change148(key,50)
const poster={type:'poster',id:0}
assert.equal(poster148(poster,false),5)
assert.equal(poster148(poster,true),-5)
h=JSON.parse(JSON.stringify(h))
assert.equal(poster148(poster,false),0)
h.ling110.hk.care120.art.push(poster)
talk110();talk110();assert.equal(bond148(),53);assert.equal(h.ling110.hk.visits,3)
choose('gift0');choose('gift0');assert.equal(bond148(),58)
choose('paper');assert.equal(bond148(),64)
assert(!adopt111(key,a,true));change148(key,7)
assert(!adopt111(key,a));assert(!requirements148(key,a).length)
for(const [obj,k,v] of [[h.wallet,'balance',499],[h.ling110.hk,'visits',2],[h.ling110.hk.care120,'clean',62],[h.ling110.hk.care120,'rats',1],[h.ling110.hk.care120,'art',[]]]){
 const old=obj[k];obj[k]=v;assert(!adopt111(key,a,true));obj[k]=old
}
talk110();choose('invite');choose('adopt');assert(!h.family111);choose('welcome');assert.equal(h.family111.trip164.mode,'clap');assert.equal(bond148(),81)
talk110();choose('gift0');assert.equal(bond148(),84)
change148(key,-200);assert.equal(bond148(),-100);assert(h.family111)
change148(key,300);assert.equal(bond148(),100)
h.day17=2;midnight148();assert.equal(bond148(),95)
console.log('Ling OK')
function atHome111(){return false} function status111(){return "Caves"} function local17(){return 'hk'}
h={cell110:{key:'hk'},wallet:{balance:1000,bag:{}},day17:2}
talk110();assert.equal(bond148(),3)
choose('promise');h.day17=3;midnight148();talk110();assert.equal(bond148(),6);assert.equal(h.social148.promise,undefined)
choose('promise');h.day17=5;midnight148();assert.equal(bond148(),-4)
const nodes=[]
function add(p,t,label){nodes.push(label);return {style:{}}}
friends148({replaceChildren(){}},add)
assert(nodes.includes('Ling'))
