const fs=require('fs'),M=require('./opt/meshopt_simplifier.js').MeshoptSimplifier
let src=fs.readFileSync('humanoit-main/src/head/catalog.js','utf8')
let cards=Function('return ({'+src.slice(src.indexOf('  iris:'),src.indexOf('\n}',src.indexOf('  iris:')))+'})')()
fs.writeFileSync('faces.json',JSON.stringify([{},...Object.values(cards).map(x=>x.values)]))
let walk=fs.readFileSync('../V/resources/app/walk71.js','utf8').replace('d=o?.204:.245','d=(o?.204:.245)*(u.userData.stride74||1)').replace('.045+.28*Xe','.045+.28*Xe*(u.userData.stride74||1)').replace('a("spine_01",.045','a("spine_01",.045+(u.userData.lean74||0)')
fs.writeFileSync('V/resources/app/walk71.js',walk)
M.ready.then(()=>{
let result=[]
for(let n of ['wai','mei']){
let b=Buffer.from(fs.readFileSync('../V/resources/app/'+n+'.js','utf8').split('"')[1],'base64'),l=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+l)),lod={}
function read(i,T){let a=j.accessors[i];return new T(b.buffer,b.byteOffset+l+28+j.bufferViews[a.bufferView].byteOffset,a.count*(+a.type.at(-1)||1))}
for(let o of j.nodes.filter(o=>o.mesh!=null)){
let p=j.meshes[o.mesh].primitives[0],idx=Uint32Array.from(read(p.indices,Uint16Array)),pos=read(p.attributes.POSITION,Float32Array),i=o.mesh
let sizes=[[180,180,450,100,630,0,4520,700,820],[60,60,64,0,160,0,1230,260,310]]
lod[o.name.replaceAll(' ','_')]=sizes.map(r=>{
let count=r[i-(n==='mei'&&i>=7?1:0)]
if(i===6&&n==='mei')count=0
if(!count)return ''
let [res]=o.name==='Fitted body'?M.simplifyWithAttributes(idx,pos,3,read(p.attributes.TEXCOORD_0,Float32Array),2,[.06,.06],null,count*3,1,['Permissive']):M.simplify(idx,pos,3,count*3,1,o.name==='Fitted body'?['Permissive']:['Prune'])
console.log(o.name,count,res.length/3)
return Buffer.from(Uint16Array.from(res).buffer).toString('base64')
})
}
result.push(lod)}
fs.writeFileSync('lod.json',JSON.stringify(result))
})
