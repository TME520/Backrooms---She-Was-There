const {app,BrowserWindow,Menu,ipcMain,dialog}=require('electron')
const path=require('node:path'),{pathToFileURL}=require('node:url')
const file=path.join(__dirname,'game.html')
const directory140=path.join(app.getPath('home'),'Backrooms')
const journal140=path.join(directory140,'Backrooms.log')
let logging140=Promise.resolve()
function trace140(stage,detail=''){
 const line=new Date().toISOString()+' '+stage+' '+String(detail?.stack||detail).slice(0,3000).replace(/[\r\n]+/g,' ')+'\n'
 logging140=logging140.then(async()=>{
  await fsp.mkdir(directory140,{recursive:true})
  if(await fsp.stat(journal140).then(s=>s.size>2097152,()=>false))await fsp.rename(journal140,journal140+'.1')
  await fsp.appendFile(journal140,line,{mode:0o600})
 }).catch(e=>console.warn('Backrooms.log',e.code))
 return logging140
}
const win145=process.platform==='win32'
const options145=win145?['high','system','eco']:['system','software','nvidia']
const config145=path.join(directory140,win145?'gpu-windows.txt':'gpu-linux.txt')
let mode145='high',notice145=''
function preference145(previous,mode){
 const keep=previous.split(';').filter(v=>v&&!/^GpuPreference=/i.test(v))
 if(mode!=='system')keep.push('GpuPreference='+(mode==='high'?2:1))
 return keep.length?keep.join(';')+';':''
}
function windowsGpu145(mode){
 if(!win145||path.basename(process.execPath).toLowerCase()!=='backrooms.exe'||app.commandLine.getSwitchValue('use-angle')==='swiftshader')return false
 // Only this user's preference for this exact portable executable.
 const reg=path.join(process.env.SystemRoot,'System32','reg.exe')
 const key='HKCU\\Software\\Microsoft\\DirectX\\UserGpuPreferences'
 const run=(op,...args)=>require('node:child_process').spawnSync(reg,[op,key,'/v',process.execPath,...args],{windowsHide:true,timeout:2500,encoding:'utf8'})
 const read=run('query')
 if(read.error||![0,1].includes(read.status))throw Error('Lecture GPU Windows')
 const found=read.stdout.match(/\sREG_SZ\s+([^\r\n]*)/i)
 if(read.status===0&&!found)throw Error('Format GPU Windows')
 const prior=found?.[1]?.trim()||'',value=preference145(prior,mode)
 if(value===prior)return false
 const result=value?run('add','/t','REG_SZ','/d',value,'/f'):run('delete','/f')
 if(result.status!==0)throw Error('Écriture GPU Windows')
 return true
}
function prefer165(){
 try{
  const saved=require('node:fs').readFileSync(config145,'utf8').trim()
  if(options145.includes(saved))mode145=saved
 }catch{}
 try{
  if(windowsGpu145(mode145)&&!process.argv.includes('--gpu-applied145')){
   app.relaunch({args:[...process.argv.slice(1),'--gpu-applied145']})
   app.exit(0)
  }
 }catch(e){notice145='Préférence Windows indisponible. Vérifie les paramètres graphiques.';console.warn(e)}
 if(mode145==='high')app.commandLine.appendSwitch('force-high-performance-gpu')
}

let win
if(process.platform==='win32'){
 if(!app.requestSingleInstanceLock())app.exit(0)
 else prefer165()
 app.on('second-instance',()=>{if(win&&!win.isDestroyed()){if(win.isMinimized())win.restore();win.focus()}})
}
app.on('window-all-closed',()=>app.quit())
app.whenReady().then(async()=>{
 trace140('Démarrage r178',process.platform+' '+process.arch+' Electron '+process.versions.electron)
 Menu.setApplicationMenu(null)
 win=new BrowserWindow({width:1280,height:800,backgroundColor:'#120f0a',title:'Backrooms — She Was There',
 icon:path.join(__dirname,'../../backrooms.png'),webPreferences:{additionalArguments:win145?['--br-gpu='+mode145]:[],preload:path.join(__dirname,'preload.js'),sandbox:true,contextIsolation:true,nodeIntegration:false}})
 const c=win.webContents
 c.on('console-message',e=>{if(e.level==='error')trace140('Erreur JS ligne '+e.lineNumber,e.message)})
 c.on('did-fail-load',(_,code,message)=>trace140('Échec chargement '+code,message))
 c.on('preload-error',(_,file,error)=>trace140('Erreur preload',error))
 c.session.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*']},(_,cb)=>cb({cancel:true}))
 c.setWindowOpenHandler(()=>({action:'deny'}))
 c.on('will-navigate',(e,url)=>{if(url!==pathToFileURL(file).href)e.preventDefault()})
 c.on('before-input-event',(e,k)=>{if(k.key==='F11'&&k.type==='keyDown'&&!k.isAutoRepeat){e.preventDefault();win.setFullScreen(!win.isFullScreen())}})
 await win.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(`<!doctype html><meta charset=utf-8><body style="margin:0;height:100vh;display:grid;place-content:center;background:#120f0a;color:#ffebbf;text-align:center;font:18px Georgia"><i style="font-size:56px">Backrooms</i><p role=status>Recherche des fichiers de sauvegarde…</p>`))
 trace140('Lecture des sauvegardes')
 const db=await require('./store')(path.join(app.getPath('home'),'Backrooms'))
 trace140('Sauvegardes',db.initial.slots.map(v=>v===null?'absente':v?'valide':'invalide').join(', '))
 const allowed=e=>e.sender===c&&e.senderFrame===c.mainFrame&&e.senderFrame.url===pathToFileURL(file).href
 const fs=require('node:fs'),log=path.join(app.getPath('home'),'Backrooms','performance.csv')
 const diagnostic=path.join(app.getPath('home'),'Backrooms','diagnostic-r178.csv')
 // Keep the watchdog in the main process so a hung renderer cannot stop it.
 const folder165=path.dirname(diagnostic),file137=path.join(folder165,'stability-r178.jsonl')
 let stamp137=0,stalled137=false,lastError165=0,writing137=Promise.resolve()
 function event137(type,detail=''){
  if(type!=='frames_ms')trace140(type,typeof detail==='object'?JSON.stringify(detail):detail)
  const line=JSON.stringify({utc:new Date().toISOString(),type,detail,resources:type==='frames_ms'?detail146:undefined})+'\n'
  writing137=writing137.then(async()=>{
   await fsp.mkdir(folder165,{recursive:true})
   const size=await fsp.stat(file137).then(s=>s.size,()=>0)
   if(size>4194304)await fsp.rename(file137,file137+'.1')
   await fsp.appendFile(file137,line)
  }).catch(console.error)
 }
 let detail146
 ipcMain.on('resources146',(e,data)=>{
  if(!allowed(e)||typeof data?.gpu!=='string'||!Array.isArray(data.shaders)||!Array.isArray(data.transfers))return
  if(data.gpu.length<=240&&data.shaders.length<=40&&data.transfers.length<=12&&JSON.stringify(data).length<8192)detail146=data
 })
 ipcMain.on('pulse137',(e,frames)=>{
  if(!allowed(e)||!Array.isArray(frames)||frames.length>120||frames.some(v=>!Number.isFinite(v)))return
  if(stalled137)event137('resumed')
  stalled137=false;stamp137=Date.now()
  if(frames.length){event137('frames_ms',frames);detail146=undefined}
 })
 ipcMain.on('fault137',(e,msg)=>{
  if(!allowed(e)||typeof msg!=='string'||Date.now()-lastError165<300)return
  lastError165=Date.now();event137('renderer',msg.slice(0,6000))
 })
 const watch137=setInterval(()=>{
  if(!stamp137||!win||win.isDestroyed()||c.isDestroyed()||win.isMinimized()||!win.isVisible()){stamp137=0;return}
  if(!stalled137&&Date.now()-stamp137>5000){stalled137=true;event137('frame-timeout',Date.now()-stamp137)}
 },1000)
 c.on('unresponsive',()=>event137('unresponsive'))
 c.on('responsive',()=>event137('responsive'))
 c.on('render-process-gone',(_,info)=>{stamp137=0;event137('renderer-gone',info)})
 c.once('destroyed',()=>clearInterval(watch137))
 app.on('child-process-gone',(_,info)=>{if(info.type==='GPU')event137('gpu-gone',info)})
 let writing131=false,previous131=0
 ipcMain.handle('diagnostic131',async(e,row)=>{
  if(!allowed(e)||writing131||Date.now()-previous131<600||!Array.isArray(row)||row.length!==95||
    !row.every((v,i)=>Number.isFinite(v)||(i===11&&v===null)))return false
  previous131=Date.now();writing131=true
  try{
   await fsp.mkdir(path.dirname(diagnostic),{recursive:true})
   const head='utc,mood,x,z,width,height,cap_fps,frames_window,fps_avg,fps_low_1pct,frame_ms,cpu_js_ms,gpu_ms,gpu_samples,draw_calls,triangles,shown_pedestrians,simulated_pedestrians,walk_animation_ms,movement_collision_ms,interaction_ms,render_submit_ms,cell_build_ms,peak_frame_ms,calls_skinned,calls_towers,calls_streets,calls_details,calls_other,peak_prepare_ms,peak_people_ms,peak_interaction_ms,peak_cpu_ms,peak_submit_ms,peak_gpu_ms,place_id,floor,side,local_x,local_z,yaw,playing,frames_over_60_plus_0_5ms,interval_frames,skin_street,skin_school,skin_seller,skin_other,npc_created,npc_disposed,npc_reused,active_fades,errors,js_heap_mib,geometries,textures,programs,peak_idle_prepare_ms,queued_skin_jobs,texture_uploads,upload_submit_ms,shader_compiles,compile_submit_ms,room_cache_hits,preloaded,estimated_gpu_mib,prep_budget_ms,image_bytes,canvas_bytes,video_bytes,bone_bytes,other_bytes,freed_bytes,gl_deletes,unchanged_poses,rooms_warmed,lod_changes,room_warm_failures,level_transitions,cave_programs,cave_textures,frames_over_30ms,worst_upload_ms,worst_shaders,worst_lod,worst_transitions,worst_cpu_ms,worst_prep_ms,worst_calls,lod_ready,lod_deferred,missed_refreshes_60_est,frames_over_100ms,cpu_over_16_67ms,cpu_over_100ms,prep_deferred\n'
   const file=await fsp.open(diagnostic,'a')
   try{
    const header=(await file.stat()).size?'':head
    await file.appendFile(header+new Date().toISOString()+','+row.join(',')+'\n')
   }finally{await file.close()}
   return true
  }catch(err){console.error(err.message);return false}
  finally{writing131=false}
 })
 let last=0,busy=false
 ipcMain.on('performance617',(e,row)=>{
  if(!allowed(e)||busy||!Array.isArray(row)||row.length!==11||!row.every(Number.isFinite)||Date.now()-last<800)return
  busy=true;last=Date.now()
  fs.stat(log,(err,stat)=>{
   const header=stat?.size?'':'utc,mood,x,z,fps,mean_ms,p95_ms,max_ms,over50ms,calls,triangles,cells\n'
   fs.appendFile(log,header+new Date().toISOString()+','+row.join(',')+'\n',error=>{busy=false;if(error)console.error(error.message)})
  })
 })
 ipcMain.on('initial',e=>{e.returnValue=allowed(e)?db.initial:null})
 for(const name of ['save','photo'])ipcMain.handle(name,(e,...args)=>{
  if(!allowed(e))throw Error('Origin')
  return db[name](...args)
 })
 c.on('will-prevent-unload',()=>dialog.showMessageBox(win,{message:'Sauvegarde en cours. Réessaie de fermer dans un instant.'}))
 const mode138=win145?mode145:process.platform==='linux'&&['system','nvidia','software'].includes(process.env.BACKROOMS_GPU)?process.env.BACKROOMS_GPU:null
 const config138=config145
 if(win145)trace140('GPU demandé',mode145+' '+notice145)
 async function save138(mode){
  const tmp=config138+'.'+process.pid
  await fsp.writeFile(tmp,mode+'\n',{mode:0o600})
  await fsp.rename(tmp,config138)
 }
 ipcMain.handle('gpu138',async(e,mode)=>{
  if(!mode138||!allowed(e))return null
  if(mode===undefined){
   const saved=await fsp.readFile(config138,'utf8').then(s=>s.trim(),()=>null)
   return {windows:win145,notice:notice145,current:mode138,saved:options145.includes(saved)?saved:win145?'high':'system'}
  }
  if(!options145.includes(mode))throw Error('Mode GPU')
  await save138(mode)
  return true
 })
 updater125(win,allowed)
 trace140('Initialisation du jeu')
 const slow140=setTimeout(()=>trace140('Démarrage en cours depuis 30 secondes'),30000)
 await win.loadFile(file)
 clearTimeout(slow140)
 const gpu=app.getGPUFeatureStatus()
 const renderer=await c.executeJavaScript("(()=>{const g=document.querySelector('canvas')?.getContext('webgl2'),e=g?.getExtension('WEBGL_debug_renderer_info');return e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'unknown'})()").catch(()=>'unknown')
 trace140('WebGL2',(gpu.webgl2??gpu.webgl??'')+' '+renderer)
 console.log('[Backrooms r178] WebGL2',gpu.webgl2,'WebGL',gpu.webgl,'GPU',renderer)
 if(!await c.executeJavaScript("!!document.querySelector('canvas')?.getContext('webgl2')")){
  if(mode138==='nvidia'){
   await save138('system').catch(console.warn)
   app.exit(81)
  }else if(mode138==='system'){
   const choice=await dialog.showMessageBox(win,{type:'warning',title:'WebGL 2 indisponible',message:'Linux n’a pas pu initialiser WebGL 2.',detail:'Le rendu logiciel utilise le processeur et peut ralentir le jeu. Ce choix vaut pour cette session.',buttons:['Essayer le rendu logiciel','Quitter'],cancelId:1,defaultId:0})
   app.exit(choice.response===0?82:0)
  }else{
   if(mode138==='software')await save138('system').catch(console.warn)
   dialog.showErrorBox('WebGL 2 indisponible','Vérifie les pilotes graphiques puis relance le jeu.')
   app.exit(1)
  }
 }
 if(!await c.executeJavaScript("document.getElementById('load611')?.hidden===true"))throw Error("L’initialisation du jeu a échoué.")
 await trace140('Écran titre prêt')
}).catch(async e=>{await trace140('Échec du démarrage',e);dialog.showErrorBox('Backrooms',e.message+'\nJournal : '+journal140);app.quit()})

const current=178
const repo='TME520/Backrooms---She-Was-There'
const fsp=require('node:fs/promises'),crypto=require('node:crypto')
async function latest125(request=fetch){
 const res=await request('https://api.github.com/repos/'+repo+'/releases?per_page=100',{headers:{'User-Agent':'Backrooms-Updater','Accept':'application/vnd.github+json'},signal:AbortSignal.timeout(18000),redirect:'error'})
 if(!res.ok)throw Error('GitHub indisponible (HTTP '+res.status+'). Réessaie plus tard.')
 let best=null
 for(const release of await res.json()){
  if(release.draft||release.prerelease)continue
  for(const a of release.assets){
   const match=/^Backrooms-(\d+)\.(\d+)\.(\d+)-Electron-r(\d+)-x86_64\.AppImage$/.exec(a.name)
   if(!match||a.state!=='uploaded')continue
   const version=match.slice(1).map(Number)
   const newer=(v,w)=>{for(let i=0;i<4;i++)if(v[i]!==w[i])return v[i]>w[i];return false}
   if(!newer(version,best?.version||[0,6,14,current]))continue
   best={...a,version}
  }
 }
 if(best&&(!/^sha256:[a-f0-9]{64}$/.test(best.digest)||!Number.isSafeInteger(best.size)||best.size<1048576||best.size>2147483648||!Number.isSafeInteger(best.id)))throw Error('Version sans empreinte SHA-256 ou taille valide. Installation annulée.')
 return best
}
async function install125(file,asset,progress,request=fetch){
 const temp=await fsp.mkdtemp(path.join(path.dirname(file),'.backrooms-'))
 const dest=path.join(temp,'new.AppImage')
 try{
  const res=await request('https://api.github.com/repos/'+repo+'/releases/assets/'+asset.id,{headers:{'User-Agent':'Backrooms-Updater',Accept:'application/octet-stream'},signal:AbortSignal.timeout(1200000)})
  if(!res.ok||!res.body||!res.url.startsWith('https://'))throw Error('Échec du téléchargement (HTTP '+res.status+').')
  const sha=crypto.createHash('sha256')
  let received=0,last=-1
  await require('node:stream/promises').pipeline(res.body,async function*(chunks){
   for await(const b of chunks){
    received+=b.length
    if(received>asset.size)throw Error('Taille incorrecte.')
    sha.update(b)
    const percent=Math.floor(received*100/asset.size)
    if(percent!==last)progress(last=percent)
    yield b
   }
  },require('node:fs').createWriteStream(dest,{flags:'wx',mode:0o600}))
  if(received!==asset.size||'sha256:'+sha.digest('hex')!==asset.digest)throw Error('Fichier incomplet ou altéré. Réessaie.')
  const handle=await fsp.open(dest,'r+')
  try{
   const head=Buffer.alloc(20);await handle.read(head,0,20,0)
   if(head.readUInt32BE(0)!==0x7f454c46||head.toString('hex',8,11)!=='414902'||head.readUInt16LE(18)!==62)throw Error('Format AppImage x86-64 incorrect.')
   await handle.chmod(0o755);await handle.sync()
  }finally{await handle.close()}
  const backup=file+'.r'+current+'.bak'
  await fsp.copyFile(file,path.join(temp,'backup'))
  await fsp.rename(path.join(temp,'backup'),backup)
  await fsp.rename(dest,file)
  return backup
 }finally{await fsp.rm(temp,{recursive:true,force:true}).catch(()=>{})}
}
function updater125(win,allowed){
 let busy=false,installed=false
 ipcMain.handle('update125',async e=>{
  if(!allowed(e)||busy)return
  if(installed)return 'Mise à jour installée. Relance le jeu.'
  busy=true
  try{
   if(process.platform==='win32'){
    await require('electron').shell.openExternal('https://github.com/'+repo+'/releases')
    return 'Windows · Télécharge la dernière archive Windows x64 et extrais-la dans un nouveau dossier.'
   }
   const asset=await latest125()
   if(!asset)return 'r178 · Aucune version stable plus récente sur GitHub.'
   if(!process.env.APPIMAGE) return 'Lance le jeu depuis son AppImage pour installer la mise à jour.'
   const file=await fsp.realpath(process.env.APPIMAGE)
   const answer=await dialog.showMessageBox(win,{type:'question',title:'Mise à jour',message:asset.name,detail:'Télécharger '+Math.ceil(asset.size/1e6)+' Mo et remplacer '+file+' ? Une copie de la version actuelle sera conservée.',buttons:['Installer','Annuler'],defaultId:0,cancelId:1})
   if(answer.response!==0)return 'Installation annulée.'
   const backup=await install125(file,asset,p=>{
    if(!win.isDestroyed()){win.setProgressBar(p/100);win.webContents.send('progress125',p)}
   })
   installed=true
   await dialog.showMessageBox(win,{message:'Mise à jour installée',detail:'Relance le jeu depuis '+file+' pour jouer.\nAncienne version : '+backup,buttons:['Fermer le jeu']})
   setImmediate(()=>app.quit())
   return 'Mise à jour installée.'
  }catch(err){return 'Mise à jour impossible · '+({EACCES:'Dossier non accessible en écriture.',EROFS:'Dossier en lecture seule.',ENOSPC:'Espace disque insuffisant.'}[err.code]|| (err.message==='fetch failed'?'Connexion à GitHub impossible.':err.message))}
  finally{busy=false;if(!win.isDestroyed())win.setProgressBar(-1)}
 })
}

