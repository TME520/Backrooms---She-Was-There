const assert=require('assert'),s=require('fs').readFileSync(require('path').join(__dirname,'../index.html'),'utf8')
eval(s.slice(s.indexOf('const north067='),s.indexOf('let notice062Timer')))
let data=new Map(),quota=false,bad=false,confirm=()=>false
const db={getItem:k=>data.get(k)??null,removeItem:k=>data.delete(k),setItem(k,v){if(quota)throw Error();data.set(k,bad?v.slice(0,-5):v)}}
const base={seed:0,x:0,z:2.6,yaw:.092,pitch:-.107,found:[],seen:[],prints:[],ids:[],intro:true,steps:42,posters:[4,1,13],tapes:['1,0'],deep057:{humanity:100}}
function make(){return vault062(()=>db,'k',()=>{})}
data.set('k',JSON.stringify(base))
let a=make();assert.deepStrictEqual(a.load(),{...base,mapNorth:'-Z'});quota=true;assert(!a.save(base));assert(data.has('k'));quota=false
for(let steps=42;steps<46;steps++)assert(a.save({...base,steps}))
assert.equal(data.size,3);assert.equal(make().load().steps,45)
const backup=new Map(data)
data.set('k_062_0',data.get('k_062_0').replace('"steps":45','"steps":95'))
assert.equal(make().load().steps,44)
data.set('k_062_2','x');assert.equal(make().load().steps,43)
data.set('k_062_1','');a=make();assert.equal(a.load(),null);assert(!a.save(base));assert(!a.restart())
data=backup;a=make();a.load();assert(!a.save({...base,x:NaN}));assert(!a.save({...base,prints:[0]}));assert(!a.save({...base,tapes:Array(13).fill('a')}))
bad=true;assert(!a.save(base));assert.equal(make().load().steps,45)
bad=false;assert(a.save(base));let b=make();b.load();assert(a.save({...base,steps:100}));assert(!b.save({...base,steps:2}));assert.equal(make().load().steps,100)
assert(!vault062(()=>{throw Error()},'k',()=>{}).load())
console.log('OK')
const earned={...base,posters:[4,13,14,15,16],gold068:{a:12,b:13,c:14},poolPhotos068:{a:0,b:1}}
const poolSave=make();poolSave.load()
assert(poolSave.save(earned))
assert.deepStrictEqual(make().load(),{...earned,mapNorth:'-Z'})
assert(!poolSave.save({...earned,posters:[17]}))
assert(!poolSave.save({...earned,gold068:{a:12,b:12}}))
assert(!poolSave.save({...earned,poolPhotos068:{a:10}}))
