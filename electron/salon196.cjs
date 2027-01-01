const fs=require('fs'),assert=require('node:assert/strict')
const s=fs.readFileSync('index.html','utf8'),h=fs.readFileSync('assets/hk137.js','utf8')
class Ot{setAttribute(k,v){this[k]=v}setIndex(v){this.index=v}}
class ot{constructor(g){this.g=g}position={set(){}};userData={}}
const ut=Float32Array,Ft=Object
const salon=eval(s.slice(s.indexOf('function salon196('),s.indexOf('function lobby97('))+';salon196')
const objects=[],walls=[],scene={add:m=>objects.push(m)}
for(const q of [-1,1])salon(scene,walls,q*2.23,2.84,true)
salon(scene,walls,-2.46,-3.22,false)
assert.equal(walls.length,4)
assert.equal(objects.length,3)
for(const {g,userData} of objects){
 assert(g.position.every(Number.isFinite)&&g.color.every(Number.isFinite))
 assert.equal(g.position.length,g.color.length)
 assert(g.index.every(i=>i>=0&&i<g.position.length/3))
 assert.equal(g.index.length%3,0)
 const y=g.position.filter((_,i)=>i%3===1)
 assert(Math.min(...y)>=-1e-6&&Math.max(...y)<2)
 if(!userData.pilot)assert(g.index.length>88*36)
}
const handles=[],box=(...a)=>handles.push(a),solid=()=>{},block=()=>{}
eval(h.slice(h.indexOf('// Two bookcases'),h.indexOf('  solid(-1.43,1.82')))
const books=handles.filter(a=>a[7]===196)
assert.equal(new Set(books.map(a=>a[10])).size,64)
assert(books.every(a=>a[8]===(a[0]<0?0:1)))
assert(s.includes('F11 · Plein écran')&&fs.readFileSync('electron/main.js','utf8').includes("k.key==='F11'"))
console.log('Salon, F11 and',books.length,'textured books OK')
