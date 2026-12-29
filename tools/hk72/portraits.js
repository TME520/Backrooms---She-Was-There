window.probe72=async()=>{
 await sellers72.load()
 const cv=document.createElement('canvas');cv.width=1280;cv.height=640
 const ctx=cv.getContext('2d'),scene=new pi.constructor(),camera=kt.clone()
 scene.background=pi.background.clone();scene.background.setHex(0x49443d)
 camera.fov=24;camera.updateProjectionMatrix()
 for(let id=0;id<7;id++){
 const o=sellers72.make(id);scene.add(o)
 const y=[1.74,1.65,1.57,1.69,1.82,1.70,1.61][id]*.916
 camera.position.set(.14,y,1.24);camera.lookAt(0,y-.032,0)
 Ro.render(scene,camera)
 const b=Ro.domElement
 ctx.drawImage(b,(b.width-b.height)/2,0,b.height,b.height,id%4*320,Math.floor(id/4)*320,320,320)
 scene.remove(o)
 }
 return cv.toDataURL('image/png').split(',')[1]
}
