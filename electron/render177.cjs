'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const probe=part('function district172(','function check172(')+part('const rescue177=', 'addEventListener(\'keydown\'')+part('function draw04(){',' lowCam04??=')+'}'
const fixtures=process.argv.slice(2).map(f=>JSON.parse(fs.readFileSync(f,'utf8')))
if(!fixtures.length)fixtures.push({x:8,z:-8,rise216:1.6,city216:{'1,-1':[1,-1]},friday1414:570})
for(const h of fixtures){
 let now=100,normal=0,direct=0,reset=0,fail=true,errors=[]
 const performance={now:()=>now},voyage057=false,noop=()=>{},fault137=e=>errors.push(e.message)
 const pi={},kt={updateMatrixWorld:noop},Ro={setRenderTarget:noop,setScissorTest:noop,setViewport:noop,domElement:{width:1280,height:720},getPixelRatio:()=>1,autoClear:false,resetState(){reset++},render(a,b){assert.equal(a,pi);assert.equal(b,kt);direct++}}
 const tickCanyon068=noop,HK137={tick:noop,setTorch04:noop},Zr={uniforms:{torch:{}}}
 const litter199=noop,panels157=noop,refresh16=noop,homeSigns15=noop,animateShop613=noop,vista052=noop,tick110=noop,cellar04=noop,caveWorld04=null,draw054=noop,carry44=noop
 function broken(){if(fail)throw Error('injected')}
 const landingView148=broken,crowd65={frame:broken}
 function render123(){normal++;broken()}
 const before=JSON.stringify(h)
 eval(probe+`
 assert(surface177())
 scene177(now);assert.equal(direct,1);assert.equal(reset,1);assert.equal(errors.length,3)
 now+=17;scene177(now);assert.equal(direct,2);assert.equal(normal,1);assert.equal(errors.length,3)
 now+=5100;fail=false;scene177(now);assert.equal(normal,2);assert.equal(direct,2)
 rescue177.manual=true;scene177(now);assert.equal(direct,3);assert.equal(Ro.autoClear,false)
 assert.equal(JSON.stringify(h),before)
 h.rise216=-15;assert(!surface177());h.rise216=0;h.inside145={};assert(!surface177())
 `)
}
console.log('HK: optional stage failures, direct redraw, retry and manual mode OK')
