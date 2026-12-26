const {app,BrowserWindow,Menu,ipcMain,dialog}=require('electron')
const path=require('node:path'),{pathToFileURL}=require('node:url')
const file=path.join(__dirname,'game.html')
let win
app.on('window-all-closed',()=>app.quit())
app.whenReady().then(async()=>{
 Menu.setApplicationMenu(null)
 win=new BrowserWindow({width:1280,height:800,backgroundColor:'#120f0a',title:'Backrooms — She Was There',
 icon:path.join(__dirname,'../../backrooms.png'),webPreferences:{preload:path.join(__dirname,'preload.js'),sandbox:true,contextIsolation:true,nodeIntegration:false}})
 const c=win.webContents
 c.session.webRequest.onBeforeRequest({urls:['http://*/*','https://*/*']},(_,cb)=>cb({cancel:true}))
 c.setWindowOpenHandler(()=>({action:'deny'}))
 c.on('will-navigate',(e,url)=>{if(url!==pathToFileURL(file).href)e.preventDefault()})
 c.on('before-input-event',(e,k)=>{if(k.key==='F11'&&k.type==='keyDown'&&!k.isAutoRepeat){e.preventDefault();win.setFullScreen(!win.isFullScreen())}})
 await win.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(`<!doctype html><meta charset=utf-8><body style="margin:0;height:100vh;display:grid;place-content:center;background:#120f0a;color:#ffebbf;text-align:center;font:18px Georgia"><i style="font-size:56px">Backrooms</i><p role=status>Recherche des fichiers de sauvegarde…</p>`))
 const db=await require('./store')(path.join(app.getPath('home'),'Backrooms'))
 const allowed=e=>e.sender===c&&e.senderFrame===c.mainFrame&&e.senderFrame.url===pathToFileURL(file).href
 const fs=require('node:fs'),log=path.join(app.getPath('home'),'Backrooms','performance.csv')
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
 await win.loadFile(file)
 if(!await c.executeJavaScript("!!document.querySelector('canvas')?.getContext('webgl2')"))dialog.showErrorBox("WebGL 2 indisponible","Vérifie le pilote graphique ou relance cette AppImage avec --software pour tester le rendu logiciel hors ligne.")
}).catch(e=>{dialog.showErrorBox('Backrooms',e.message);app.quit()})
