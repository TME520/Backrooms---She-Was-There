const fs=require('node:fs/promises'), path=require('node:path'), crypto=require('node:crypto'),{crc32}=require('node:zlib')
const checksum=s=>crc32(Buffer.from(s,'utf16le')).toString(16).padStart(8,'0')
function encode(raw){
 const m=/^([a-f0-9]{8})\|([1-9]\d{0,15})\|([\s\S]+)$/.exec(raw)
 if(!m||checksum(raw.slice(9))!==m[1]||!Number.isSafeInteger(+m[2])||!m[3].startsWith('{'))throw Error('CRC')
 JSON.parse(m[3])
 return Buffer.from('{"crc32":"'+m[1]+'","sequence":'+m[2]+',"state":'+m[3]+'}')
}
function decode(b){
 if(!b)return null
 try{
  const s=b.toString(),m=/^\{"crc32":"([a-f0-9]{8})","sequence":(\d+),"state":([\s\S]*)\}$/.exec(s)
  const raw=m[1]+'|'+m[2]+'|'+m[3]
  if(encode(raw).equals(b))return raw
 }catch{}
 return ''
}
async function read(f){try{return await fs.readFile(f)}catch(e){if(e.code!=='ENOENT')throw e;return null}}
async function atomic(f,data){
 const tmp=f+'.'+crypto.randomUUID()
 try{
  const fd=await fs.open(tmp,'wx',0o600)
  try{await fd.writeFile(data);await fd.sync()}finally{await fd.close()}
  if(!data.equals(await read(tmp)))throw Error('Verification')
  await fs.rename(tmp,f)
  // Windows cannot flush a directory handle via Node. The file was synced above.
  if(process.platform==='win32')return
  const dir=await fs.open(path.dirname(f),'r')
  try{await dir.sync()}finally{await dir.close()}
 }finally{await fs.rm(tmp,{force:true})}
}
module.exports=async home=>{
 const settings=await read(path.join(home,'settings.json'))
 const root=settings?JSON.parse(settings).directory:home
 if(!path.isAbsolute(root))throw Error('Dossier de sauvegarde invalide')
 const saves=path.join(root,'saves'),photos=path.join(root,'screenshots')
 for(const d of [saves,photos])await fs.mkdir(d,{recursive:true})
 const files=[0,1,2].map(i=>path.join(saves,'save_'+i+'.json'))
 async function snapshot(){
  const data=await Promise.all(files.map(read))
  const hash=crypto.createHash('sha256')
  for(const b of data)hash.update(b?crypto.createHash('sha256').update(b).digest():Buffer.alloc(32))
  return {rev:hash.digest('hex'),data}
 }
 const first=await snapshot()
 let busy=false
 return {
  initial:{rev:first.rev,slots:first.data.map(decode)},
  async save(i,raw,rev){
   if(busy||![0,1,2].includes(i)||typeof raw!=='string'||raw.length>32000000)throw Error('Invalid save')
   busy=true
   try{
    const data=encode(raw)
    if((await snapshot()).rev!==rev)return null
    await atomic(files[i],data)
    const after=await snapshot()
    if(!data.equals(after.data[i]))throw Error('Verification')
    this.initial={rev:after.rev,slots:after.data.map(decode)}
    return after.rev
   }finally{busy=false}
  },
  async photo(id,bytes){
   if(typeof id!=='string'||!/^Backrooms-\d{4}-\d\d-\d\dT\d\d-\d\d-\d\d-\d{3}Z-\d\d$/.test(id))throw Error('Photo')
   const f=path.join(photos,id+'.png')
   if(!bytes){
    if((await fs.lstat(f).catch(()=>null))?.isSymbolicLink())return null
    return read(f)
   }
   const b=Buffer.from(bytes)
   if(b.length>33554432||b.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||await read(f))throw Error('Photo')
   await atomic(f,b)
   return true
  }
 }
}
