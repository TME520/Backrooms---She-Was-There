const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('backrooms',{
 update:()=>ipcRenderer.invoke('update125'),
 progress:fn=>ipcRenderer.on('progress125',(_,p)=>fn(p)),
 diag131:row=>ipcRenderer.invoke('diagnostic131',row),
 perf:data=>ipcRenderer.send('performance617',data),
 initial:()=>ipcRenderer.sendSync('initial'),
 save:(i,data,rev)=>ipcRenderer.invoke('save',i,data,rev),
 photo:(id,bytes)=>ipcRenderer.invoke('photo',id,bytes)
})
