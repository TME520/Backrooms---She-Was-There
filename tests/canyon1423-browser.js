window.check065=async()=>{
 override617=8
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.x=23;h.z=14;h.canyon068={};h.moods={};for(const [i,j] of [[1,1],[1,0],[2,0]]){const key=(i+1)+","+(j+1);h.canyon068[key]=[i,j,1];h.moods[key]=8;F1(i+1,j+1)}
 h.bridge810={x:8,z:8,y:quayY+3};h.curtains147={};h.dark1414={}
 const ray={origin:{x:23.75,y:quayY+4.6,z:13.48},direction:{x:-1,y:0,z:0}}
 const sw={origin:{x:23.75,y:quayY+4.19,z:14.49},direction:{x:1,y:0,z:0}}
 const means=[]
 for(let k=0;k<4;k++){
  if(k===1||k===3)ev(aim142(ray))
  if(k===2){if(aim142(sw)?.kind!=='lightOff23')throw Error('switch');ev(aim142(sw))}
  kt.position.set(24.28,quayY+4.58,15.92);kt.lookAt(22.98,quayY+4.18,13.27)
  kt.updateMatrixWorld()
  for(let j=0;j<2;j++){Ro.render(pi,kt);await new Promise(q=>setTimeout(q,400))}
  Ro.render(pi,kt)
  const u=k%2*600,v=Math.floor(k/2)*340
  ctx.drawImage(Ro.domElement,u,v,600,340)
  const px=ctx.getImageData(u,v,600,340).data
  let sum=0;for(let i=1;i<px.length;i+=4)sum+=px[i]
  means.push(Math.round(sum/204000))
 }
 if(!(means[0]>means[1]+10&&means[1]>means[2]+20&&means[3]>means[2]+10))throw Error("contrast "+means)
 console.log('MEANS',means.join(','))
 if(aim142(sw)?.kind!=='lightOn23')throw Error('switch on')
 ev(aim142(sw))
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,450));return 'OK lights '+means
};
