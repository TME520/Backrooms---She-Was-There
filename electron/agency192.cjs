const fs=require('fs'),assert=require('node:assert/strict'),s=fs.readFileSync('index.html','utf8')
const part=(a,b)=>s.slice(s.indexOf('function '+a+'('),s.indexOf('function '+b+'(',s.indexOf('function '+a+'(')))
const h={plots172:{tea:{id:5},cloth:{id:6}}},local17=()=>'-27,-35',campus104=null
let t=0
const schoolTime101=()=>({t})
eval(part('hours165','look109')+part('available192','recommend190')+part('open174','visit174')+part('aim94','contract94')+`
const agency=(x,z)=>aim94({origin:{x,y:1.6,z},direction:{x:0,y:0,z:-1}})
for(const file of process.argv.slice(2)){
 const a=JSON.parse(fs.readFileSync(file)).state
 t=a.friday1414*.8
 const target=agency(a.x,a.z)
 assert.equal(target.kind,'office94')
 assert(!available192(target))
}
for(t=0;t<1440;t++){
 const check=(kind,key)=>!!available192({kind,key})
 assert.equal(!!available192(agency(-215.57,-309)),t>=540&&t<1080&&(t<750||t>=810))
 for(const k of ['jade183','library190'])assert.equal(check(k),t>=540&&t<1140&&(t<750||t>=780))
 assert.equal(check('cash174','tea'),t>=540&&t<1260)
 assert.equal(check('cash174','cloth'),t>=540&&t<1140)
}
assert(fs.readFileSync('assets/hk137.js','utf8').includes('vendor66(parent,9,X+.92,Z+1.23,0,true)'))
console.log('HK 1440 minutes and',process.argv.length-2,'saves OK')
`)
