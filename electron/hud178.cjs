'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const panel={dataset:{}},home={number:'PH 10',id:'home',large94:true,vh97:true,i:0,j:0}
const run=new Function('panel','home',`
 const h={},jobs17={press:{stops:{}}},leases15=()=>[home],civic157=()=>false,due44=j=>j.done.length===27
 const cityProfile216=()=>({turn:0}),address15=()=>'HK',left43=()=>1,pieces44=['lit']
 ${part('function targets43(','function progress43(')}
 ${part('function targets44(','function progress44(')}
 ${part('function workTargets31(','function route31(')}
 ${part('function door178(','function compass1430(')}
 return (id,n=0)=>{const site={i:0,j:1,id:'site',number:'3A'}
 door178(panel,id?workTargets31({id,key:'0,0',home:'home',done:Array(n),sites:[site],carry:{id:'site',i:0}})[0]:null)
 return panel.dataset.door}
`)(panel,home)
for(const [id,n] of [['clean',12],['fit',27],['rats',6]]){
 if(id!=='rats')assert.equal(run(id),'3A')
 assert.equal(run(id,n),'PH 10')
 assert.equal(run('press'),undefined)
}
home.large94=false;home.number=12
assert.equal(run('rats',6),'12')
assert.equal(run(null),undefined)
assert(src.includes('door178(panel,panel.hidden?null:p)'))
