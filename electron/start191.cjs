// Replay the library furniture call with only initializers available at the first world build.
const fs=require('fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const s=fs.readFileSync(process.argv[2]||'index.html','utf8')
const first=s.indexOf('nn();function Hf(')
assert(first>0)
const cache=s.match(/const assets98=window\.assets98,cache98=new Map\(\)/)
assert(cache&&cache.index<first,'seat cache must exist before the first nn()')
const start=s.indexOf('function seatAsset135('),end=s.indexOf('function timber100(',start)
assert(start>0&&end>start)
const window={assets98:{couch:['','','','','texture']}}
class Geo {setAttribute(){} setIndex(){}}
class Mesh {constructor(){this.scale=this.position={set(){}};this.rotation={}}}
const nodes=[],Ce={add(m){nodes.push(m)}}
const call=s.match(/const chairs=\[\]\s+seat98\(Ce,chairs,[^\n]+\s+chairs\[0\].position.y=.03/)
assert(call&&call.index<first)
vm.runInNewContext([cache[0],s.slice(start,end),call[0]].join('\n'),{window,Ce,Ot:Geo,ot:Mesh,ut:class{},Ft:class{},Nt:{load:()=>({})},atob,r:0,s:0})
assert.equal(nodes[0].userData.seat98,'couch')
console.log('Library sofa initialized before first world build')
