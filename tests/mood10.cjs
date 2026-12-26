const fs=require('fs'),assert=require('assert/strict')
const html=fs.readFileSync(__dirname+'/../index.html','utf8')
const code=fs.readFileSync(__dirname+'/../launcher/mood10.js','utf8')
assert(html.includes(code))
const start=html.indexOf('function Vs()'),end=html.indexOf('function If()',start)
const build=Function('h','Tt','styxRow051','width052','lt',code+html.slice(start,end)+
 ';return {Vs,planSpent613,spentRoom613,dryHeight613}')
const h={steps:19323,styx051:{},zones:{},pits:{},moods:{'1,1':8},seen:['2,2'],polars:[],clos:{},open:{},crawlCells068:{'3,3':'shaft'},atria068:{'4,4':2}}
const setup=s=>build(s,new Map(),()=>-80,()=>4,()=>.5)
const a=setup(h)
assert.equal(a.Vs(),7)
assert.equal(h.afterEmeyr613,undefined)
h.stayed068=true
for(const [n,m] of [[0,8],[9999,8],[10000,10],[11999,10],[12000,8],[13999,8],[14000,10],[16999,10],[17000,8],[17999,8],[18000,10],[90000,10]]){
 h.steps=19323+n
 assert.equal(a.Vs(),m)
 assert.equal(setup(JSON.parse(JSON.stringify(h))).Vs(),m)
 a.planSpent613(0,0)
 if(n<10000)assert.equal(h.spent613,undefined)
 else{
  for(const id of ['0,0','1,1','2,2','3,3','4,4','5,5'])assert(!h.spent613[id])
  assert.equal(h.spent613['1,2'],1)
 }
}
assert.equal(h.afterEmeyr613,19323)
a.planSpent613(50,0)
assert.equal(h.spent613['50,0'],3)
assert.equal(a.dryHeight613({X:0,Z:0},0,0),-.9)
h.deep057=true
assert.equal(a.Vs(),9)
