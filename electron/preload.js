const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('backrooms',{
 perf:data=>ipcRenderer.send('performance617',data),
 initial:()=>ipcRenderer.sendSync('initial'),
 save:(i,data,rev)=>ipcRenderer.invoke('save',i,data,rev),
 photo:(id,bytes)=>ipcRenderer.invoke('photo',id,bytes)
})
