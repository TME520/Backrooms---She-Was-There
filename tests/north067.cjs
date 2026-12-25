const fs=require('node:fs')
const s=fs.readFileSync(process.argv[2]||__dirname+'/../index.html','utf8')
const {vault062,mapFrame067}=Function(s.slice(s.indexOf("const north067="),s.indexOf('return {load,save,restart}'))+'return {load,save,restart}};return {vault062,mapFrame067}')()
 const check=(v,msg)=>{if(!v)throw Error(msg)}
 for(let i=0;i<4;i++){
 const s={seed:42,x:5,z:6,yaw:i*Math.PI/2,pitch:0,found:[],prints:[],seen:['1,-2'],ids:[],styx051:{dx:[1,0,-1,0][i],dz:[0,-1,0,1][i],last:23}}
 const data=new Map([['test',JSON.stringify(s)]])
 const db={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}
 const open=()=>vault062(()=>db,'test',m=>{throw Error(m)})
 const v=open(),old=v.load()
 check(old.mapNorth==='-Z','legacy')
 check(v.save(old),'save')
 check([...data.values()].some(x=>x.includes('"mapNorth":"-Z"')),'disk')
 const loaded=open().load()
 check(JSON.stringify(loaded)===JSON.stringify(old),'restore')
 for(const scale of [1.5,155/30,45]){
  const ctx={setTransform(...m){this.m=m}}
  mapFrame067(ctx,scale,160,160,s.x,s.z)
  const [a,b,c,d,x,y]=ctx.m
  check(b===0&&c===0&&a===scale&&d===scale&&x+a*s.x===160&&y+d*s.z===160,'north up')
 }
}
console.log('North OK')
