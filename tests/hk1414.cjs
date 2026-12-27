const assert=require('node:assert/strict')
const src=require('fs').readFileSync(__dirname+'/../index.html','utf8')
const h={city216:{'49,-101':[-1,-1],'48,-101':[-2,-1],'79,-101':[-1,-1]}}
let values
const make=Function('h','HK137','Xe',src.slice(src.indexOf('function district1414'),src.indexOf('function lighting1414'))+';return [tick1414,clock1414]')
const hk={sun1414(...v){values=v}}
const [tick,clock]=make(h,hk,'play')
tick(1);assert.equal(clock(48,-101),'');assert.equal(values[2],1)
h.lease145={i:49,j:-101};tick(0)
assert.deepEqual(values,[400,-800,1]);assert.match(clock(48,-101),/08 h 00/)
assert.equal(clock(79,-101),'')
tick(1199);assert.match(clock(48,-101),/23 h 59/)
make(h,hk,'menu')[0](20);assert.equal(h.friday1414,1799)
tick(1);assert.match(clock(48,-101),/13\/04\/1990 · 00 h 00/);assert.equal(values[2],-1)
tick(1800);assert.equal(h.friday1414,0)
h.lease145.i=79;tick(0);assert.equal(clock(48,-101),'');assert.deepEqual(values,[640,-800,-1])
console.log('HK cycle, pause, midnight, lease transfer OK')
