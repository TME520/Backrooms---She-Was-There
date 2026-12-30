// CI only. Start the packaged main process against an isolated home.
const {app}=require('electron')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const home=fs.mkdtempSync(path.join(app.getPath('temp'),'br-test-'))
app.setPath('home',home)
app.setPath('userData',home)
let done=false
app.on('web-contents-created',(_,c)=>c.on('did-finish-load',async()=>{
 if(done||!c.getURL().endsWith('/game.html'))return
 done=true
 try{
  const info=await c.executeJavaScript("document.getElementById('gpu128').textContent")
  assert.ok(info)
  assert.ok(await c.executeJavaScript(`(()=>{
   const p=document.getElementById('diagnostic131')
   const key=()=>dispatchEvent(new KeyboardEvent('keydown',{code:'F6'}))
   if(!p?.hidden)return false
   key();if(p.hidden)return false
   key();return p.hidden
  })()`))
  assert.ok(await c.executeJavaScript('window.backrooms.diag131(Array(34).fill(1))'))
  const csv=fs.readFileSync(path.join(home,'Backrooms','diagnostic-r135.csv'),'utf8').trim().split('\n')
  assert.deepEqual(csv.map(x=>x.split(',').length),[35,35])
  const data='1|{"test":128}'
  const raw=require('node:zlib').crc32(Buffer.from(data,'utf16le')).toString(16).padStart(8,'0')+'|'+data
  const rev=await c.executeJavaScript('window.backrooms.save(0,'+JSON.stringify(raw)+',window.backrooms.initial().rev)')
  assert.ok(rev)
  const store=await require('./store')(path.join(home,'Backrooms'))
  assert.equal(store.initial.slots[0],raw)
  assert.ok(await store.save(0,raw,rev))
  fs.writeFileSync(path.join(__dirname,'smoke-ok.txt'),info+' F6/CSV/save/read/replace OK')
  app.exit(0)
 }catch(err){console.error(err);app.exit(1)}
}))
setTimeout(()=>app.exit(2),90000)
