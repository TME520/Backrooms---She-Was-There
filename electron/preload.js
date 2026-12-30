const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('backrooms',{
 power145:process.platform==='win32'?({'--br-gpu=high':'high-performance','--br-gpu=eco':'low-power'}[process.argv.find(v=>v.startsWith('--br-gpu='))]||'default'):'default',
 gpu138:mode=>ipcRenderer.invoke("gpu138",mode),
 update:()=>ipcRenderer.invoke('update125'),
 progress:fn=>ipcRenderer.on('progress125',(_,p)=>fn(p)),
 resources146:data=>ipcRenderer.send('resources146',data),
 pulse137:frames=>ipcRenderer.send('pulse137',frames),
 fault137:msg=>ipcRenderer.send('fault137',msg),
 diag131:row=>ipcRenderer.invoke('diagnostic131',row),
 perf:data=>ipcRenderer.send('performance617',data),
 initial:()=>ipcRenderer.sendSync('initial'),
 save:(i,data,rev)=>ipcRenderer.invoke('save',i,data,rev),
 photo:(id,bytes)=>ipcRenderer.invoke('photo',id,bytes)
})
