const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('backrooms',{
 initial:()=>ipcRenderer.sendSync('initial'),
 save:(i,data,rev)=>ipcRenderer.invoke('save',i,data,rev),
 photo:(id,bytes)=>ipcRenderer.invoke('photo',id,bytes)
})
