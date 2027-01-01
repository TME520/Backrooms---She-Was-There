const s=require('node:fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
let h,zt,fade,midnights,stored,Xe='play'
const document={body:{append(){}},createElement:()=>({style:{},animate:()=>fade={},remove(){}})}
const district1414=()=>null,local17=()=>h.inside145.key,HK137={sun1414(){}}
const migrate148=()=>{},midnight148=()=>midnights++,Ao=()=>zt=null,mt=()=>stored=h.friday1414,St=()=>{}
assert(s.includes('if(bed)sleep205()'))
eval(s.slice(s.indexOf('function clock1414('),s.indexOf('function space168('))+`
for(const area of [15,50,65])for(const clock of [0,1,250.33,524.99999,525,525.01,670,900,1530,1799.99999]){
 h={inside145:{key:'HK',area},day17:15,friday1414:clock,gardens16:{}}
 zt={};midnights=0;stored=null
 sleep205();sleep205()
 for(let i=0;i<240;i++)tick1414(1/60)
 assert(zt)
 fade.onfinish()
 assert.equal(stored,525)
 assert.equal(zt,null)
 assert.equal(midnights,Number(clock>=525))
 assert.equal(h.day17,15+midnights)
 assert.equal(h.friday1414,525)
 assert(clock1414().endsWith('07 h 00'))
 assert(Math.abs(h.grow16-(525-clock+1800*midnights))<1e-8)
 tick1414(1.25);assert(clock1414().endsWith('07 h 01'))
}
console.log('30 wake-up scenarios OK')
`)
