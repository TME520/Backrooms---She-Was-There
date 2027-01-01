'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(process.env.TEST_HTML||'index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const files=process.argv.slice(2)
for(const file of files.length?files:[null]){
 const h=file?JSON.parse(fs.readFileSync(file)).state:{jobs17:{active:{id:'fit',sites:[{i:1,j:1,floor:6,side:1,id:'1,1,6,1'}],done:[]}}}
 const original=h.jobs17.active
 const line=x=>part(x,'\n')+';'
 const code=part('function vacancy157(','function panels157(')+part('function flat145(','// lease145')+part('function missions35(','function task35(')+line('function all40(')+line('const pieces44=')+line('function missing44(')+part('function fitting44(','function boxAim44(')+part('let landing148=[]','function apartment04(')
 const noop=()=>{},Et=()=>({type:21,floors:12,turn:0}),lt=()=>0,local17=noop,rented15=()=>false,point96=()=>({x:1,z:1}),towerLocal216=()=>[0,2]
 const view146=()=>({dx:0,dz:-1,theta:0}),signature44=()=>1,limit141=()=>1,warm141=noop,lighting1414=noop,effects40=noop,remember139=noop
 class Mesh{children=[];position={set:noop};rotation={};add(m){this.children.push(m)}remove(m){this.children=this.children.filter(o=>o!==m)}}
 const ot=Mesh,vn=Mesh,Gt=Mesh,Ft=Mesh,pi=new Mesh,room145=a=>({scene:new Mesh,id:a.id,flat44:a,sig44:1})
 let rise143=0,up143=true,local145,occupied=new Set,fail=false,errors=0
 const paper157=noop,report177=()=>errors++,residents109=()=>{if(fail)throw Error('sign');return {byHome:occupied}}
 eval(code+`
 for(const a of [...original.sites].sort((a,b)=>b.side-a.side)){
  const {i,j,floor}=a
  Object.assign(h,{x:i*8,z:j*8+2,rise216:floor*3.2,inside145:null})
  h.city216??={};h.city216[[i,j]]??=[1,1]
  occupied=new Set([[i,j,floor,-a.side].join(',')])
  landingView148();landingView148()
  assert.equal(errors,0)
  assert.equal(landing148.length,2)
  const target=landing148.find(r=>r.id===a.id)
  assert(target.box44.visible&&target.box44.children.length===12)
  assert(!landing148.find(r=>r!==target).box44)
  assert.equal(vacancy157.signs.filter(m=>m.visible).length,1)
  landing148.pop();fail=true;landingView148();fail=false
  assert.equal(landing148.length,2);assert.equal(errors,1);errors=0
  h.rise216=0;landingView148();assert.equal(landing148.length,0)
  assert(!vacancy157.signs.some(m=>m.visible))
 }
 `)
}
console.log('Landing, vacant doors, parcels and recovery OK')
