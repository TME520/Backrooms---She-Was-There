window.probe72=async()=>{
 await sellers72.load()
 const cv=document.createElement('canvas');cv.width=1200;cv.height=800
 const ctx=cv.getContext('2d'),scene=new pi.constructor(),camera=kt.clone()
 scene.background=pi.background.clone();scene.background.setHex(0xeb8644)
 camera.fov=25;camera.updateProjectionMatrix()
 let o=window.walk71.make(0);scene.add(o)
 for(let i=0;i<6;i++){
 if(i===5){scene.remove(o);o=sellers72.make(3);scene.add(o)}
 else o.step({x:0,z:0,angle:0,phase:i*1.5,stride:i?1:0},.87)
 let angle=[0,1.25,3.14,-1.42,.5,0][i]
 camera.position.set(Math.sin(angle)*1.21,1.125,Math.cos(angle)*1.21);camera.lookAt(0,1.125,0)
 Ro.render(scene,camera)
 let b=Ro.domElement;ctx.drawImage(b,(b.width-b.height)/2,0,b.height,b.height,i%3*400,Math.floor(i/3)*400,400,400)
 }
 return cv.toDataURL('image/png').split(',')[1]
}
