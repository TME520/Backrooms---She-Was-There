// CI only. Start the packaged main process against an isolated home.
const {app}=require('electron')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const home=fs.mkdtempSync(path.join(app.getPath('temp'),'br-test-'))
// Synthetic HK save to exercise texture initialization before the title screen.
const fixture={"seed":1932530413,"x":404,"z":-868,"yaw":0.092,"pitch":-0.107,"found":[],"camp":null,"seen":["0,0"],"prints":[],"ids":[],"intact":[],"posters":[],"tapes":[],"player":false,"readShelves":[],"open":{},"closed":{},"completed":false,"exitArmed":false,"quest319":{"desks":{},"notes":{"0,0":1,"-1,2":1,"-3,-3":1,"-1,-3":1,"1,3":1,"3,-2":1,"3,3":1}},"exitDoor":null,"relics":{},"bag":[],"assigned":0,"frames":[],"takenFrames":[],"clos":{},"pits":{},"moods":{},"legacyDesk294":{},"noteWalls":{},"noteDeck":[],"noteCount":0,"steps":3000,"zones":{},"beforeAtrium":{},"terrain229":true,"polars":["1,3","-1,2","3,-2","-1,-3"],"legacyRead":0,"atria068":{},"classic620":{},"rolls":[],"hung":{},"detached":{},"mapNorth":"-Z","friday1414":690,"city216Cycle":1,"city216":{},"cityGoal216":{"name":"hk_ville_vide","structure":"A10","x":400,"z":-872,"cycle":1,"arrived":false},"intro":true}
for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)fixture.city216[(50+x)+','+(-109+z)]=[x,z]
const crc32=require('node:zlib').crc32(Buffer.from('1|'+JSON.stringify(fixture),'utf16le')).toString(16).padStart(8,'0')
const saves=path.join(home,'Backrooms','saves')
fs.mkdirSync(saves,{recursive:true})
fs.writeFileSync(path.join(saves,'save_1.json'),JSON.stringify({crc32,sequence:1,state:fixture}))
app.setPath('home',home)
app.setPath('userData',home)
const trace=(text)=>fs.appendFileSync(path.join(__dirname,'smoke-log.txt'),new Date().toISOString()+' '+String(text).slice(0,600)+'\n')
trace('start')
process.on('uncaughtException',err=>{trace(err.stack);process.exit(3)})
require('electron').dialog.showErrorBox=(title,detail)=>{trace(title+' '+detail);process.exit(4)}
app.on('web-contents-created',(_,c)=>{
 trace('window')
 c.on('render-process-gone',(_,info)=>trace(JSON.stringify(info)))
 c.on('console-message',(_,msg)=>{if(msg.level==='error')trace(msg.message)})
})
let done=false
app.on('web-contents-created',(_,c)=>c.on('did-finish-load',async()=>{
 if(done||!c.getURL().endsWith('/game.html'))return
 done=true;trace("game loaded")
 try{
  const info=await c.executeJavaScript("document.getElementById('gpu128').textContent")
  trace(info);assert.ok(info)
  const html153=fs.readFileSync(path.join(__dirname,'game.html'),'utf8')
  const ui153=html153.slice(html153.indexOf('function tasks153('),html153.indexOf('function break151('))
  assert.ok(ui153.startsWith('function tasks153('))
  assert.ok(await c.executeJavaScript(`(()=>{
   ${ui153}
   const h={cell110:{key:'hk'},social148:{}},wallet144=()=>({balance:700,bag:{}}),bond148=()=>42,tier148=()=>'Amicale',cellar110={rats:[1,2]},home111=()=>null,requirements148=()=>['attendre'],d={visits:1},diary110=()=>d
   const p=document.getElementById('talk055'),o=p.querySelector('aside'),foot=p.querySelector('footer')
   p.append(foot);p.showModal()
   try{
    const width=p.offsetWidth,rect=q=>p.querySelector(q).getBoundingClientRect()
    care153(p,o,true)
    if(width!==p.offsetWidth||rect('meter').top<rect('aside').bottom||rect('table').top<rect('footer').bottom-.5||!p.querySelector('td').textContent.includes('Offrir'))throw Error('layout')
    d.supplies117=1;care153(p,o,true)
    if(!p.querySelector('td+td').textContent.includes('Provisions')||p.querySelectorAll('table').length!==1)throw Error('state')
    care153(p,o,false)
    return !p.querySelector('table,meter')&&p.querySelector('main').firstElementChild===o
   }finally{p.close()}
  })()`))
  assert.ok(await c.executeJavaScript("document.getElementById('load611').hidden && !document.getElementById('resume210').hidden"),'HK resume unavailable')
  assert.ok(await c.executeJavaScript(`(()=>{
   const p=document.getElementById('diagnostic131')
   const key=()=>dispatchEvent(new KeyboardEvent('keydown',{code:'F6'}))
   if(!p?.hidden)return false
   key();if(p.hidden)return false
   key();return p.hidden
  })()`))
  assert.ok(await c.executeJavaScript('window.backrooms.diag131(Array(95).fill(1))'))
  trace('CSV');const csv=fs.readFileSync(path.join(home,'Backrooms','diagnostic-r153.csv'),'utf8').trim().split('\n')
  assert.deepEqual(csv.map(x=>x.split(',').length),[96,96])
  if(process.platform==='win32'){
   const check=await c.executeJavaScript(`(async()=>{
    const api=window.backrooms
    if(api.power145!=='high-performance')return 'preference'
    for(let i=0;i<50&&document.getElementById('linux138').hidden;i++)await new Promise(r=>setTimeout(r,30))
    const menu=document.getElementById('gpu138')
    if(menu.value!=='high'||menu.options.length!==3)return 'menu'
    for(const choice of ['eco','system','high']){
     await api.gpu138(choice)
     if((await api.gpu138()).saved!==choice)return 'save'
    }
    return 'ok'
   })()`)
   assert.equal(check,'ok');trace('GPU selector passed')
  }
  const data='1|{"test":128}'
  const raw=require('node:zlib').crc32(Buffer.from(data,'utf16le')).toString(16).padStart(8,'0')+'|'+data
  const rev=await c.executeJavaScript('window.backrooms.save(0,'+JSON.stringify(raw)+',window.backrooms.initial().rev)')
  assert.ok(rev)
  const store=await require('./store')(path.join(home,'Backrooms'))
  assert.equal(store.initial.slots[0],raw)
  assert.ok(await store.save(0,raw,rev))
  fs.writeFileSync(path.join(__dirname,'smoke-ok.txt'),info+' F6/CSV/save/read/replace OK')
  trace("passed");app.exit(0)
 }catch(err){trace(err.stack);console.error(err);app.exit(1)}
}))
setTimeout(()=>{trace('timeout');process.exit(2)},120000)
