window.probe74=async()=>{
 try{
 await sellers72.load()
 const cv=document.createElement('canvas');cv.width=1600;cv.height=1560
 const ctx=cv.getContext('2d'),scene=new pi.constructor(),camera=kt.clone()
 scene.background=pi.background.clone();scene.background.setHex(0x545152)
 camera.fov=32;camera.updateProjectionMatrix()
 for(let i=0;i<24;i++){
 let p=hk74.profile(i%16),o=hk74.create(p);scene.add(o)
 let dist=i<16?2:i<20?7:15
 o.step({x:0,z:0,angle:.24,phase:i*.69,stride:1},1,dist)
 let count=0;o.traverseVisible(m=>{if(m.isMesh)count+=m.geometry.index.count/3})
 console.log('NPC',i,count)
 camera.position.set(0,.935,3.51);camera.lookAt(0,.935,0)
 Ro.render(scene,camera)
 let b=Ro.domElement,w=b.height/2.6
 ctx.drawImage(b,(b.width-w)/2,0,w,b.height,i%8*200,Math.floor(i/8)*520,200,520)
 scene.remove(o);o.dispose74()
 }
 return cv.toDataURL('image/png').split(',')[1]
 }catch(e){console.error(e.stack);throw e}
}
