const assert=require('node:assert/strict'),fs=require('fs')
const src=fs.readFileSync(__dirname+'/../launcher/mood8.js','utf8')
const html=fs.readFileSync(__dirname+'/../index.html','utf8')
assert(html.includes('titleTrack613.volume=.5'))
assert(html.includes(src))
const run=Function('h','Tt','styxRow051','width052','besideBasin068','lt',src+';return {cluster613,filler613}')
const sizes=new Set(),codes=new Set()
for(let seed=0;seed<1000;seed++){
 const h={moods:{},mesh810:{},zones:{},pits:{},polars:[],clos:{},open:{}}
 const lt=(x,z,t)=>t===6130?0:t===6210?seed%2:Math.abs(Math.sin(x*67+z*97+seed*193+t*199)*12345)%1
 const {cluster613,filler613}=run(h,new Map(),()=>-80,()=>4,()=>false,lt)
 assert(!cluster613(40,40,new Set(['40,40'])))
 assert.equal(Object.keys(h.mesh810).length,0)
 const seen=new Set()
 if(seed%4===0)seen.add('43,43')
 if(seed%7===0)seen.add('42,42')
 if(!cluster613(40,40,seen))continue
 const open=new Set()
 for(const [key,[name,x,z]] of Object.entries(h.mesh810)){
  assert(!seen.has(key))
  const entry=name==='R8-entry'
  if(!entry)codes.add(name)
  const [a,b,w,d]=entry?[0,0,0,0]:filler613(name[3])
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   if(entry||Math.abs(i*8/3-a)>w/2+.225||Math.abs(j*8/3-b)>d/2+.225)open.add((3*x+i)+','+(3*z+j))
  }
 }
 sizes.add(Object.keys(h.mesh810).length-2)
 const queue=[open.values().next().value]
 open.delete(queue[0])
 for(const key of queue){
  const [x,z]=key.split(',').map(Number)
  for(const id of [[x+1,z],[x-1,z],[x,z+1],[x,z-1]])if(open.delete(id.join(',')))queue.push(id.join(','))
 }
 assert.equal(open.size,0,'seed '+seed)
}
assert.equal(codes.size,8)
assert.deepEqual(sizes,new Set([6,9,12,16,20]))
