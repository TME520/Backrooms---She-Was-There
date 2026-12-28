window.check065=async()=>{
 override617=8
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.x=23;h.z=14;h.canyon068={};h.moods={};for(const [i,j] of [[1,1],[1,0],[2,0]]){const key=(i+1)+","+(j+1);h.canyon068[key]=[i,j,1];h.moods[key]=8;F1(i+1,j+1)}
 let count19=0;pi.traverse(o=>{if(o.name==="C3 blocks")count19++});if(count19!==4)throw Error("wall count "+count19)
 if(quayLevels(8,8)!==5)throw Error('levels')
 for(const count of [4,5,6]){
  for(let k=0;k<count;k++){
   const a=room142(k)
   if(a.tv&&Math.abs(a.x-15.94)<.57&&Math.abs(a.z-4.63)<.53)throw Error('chair')
   if(k===count-1&&quayFoot(19,6.78,quayY+3*k,count)!==null)throw Error('drop')
   if(k<count-1)for(let j=0;j<=100;j++){
    const y=quayY+3*k+.03*j
    if(Math.abs(quayFoot(19,6.95+.032*j,y,count)-y)>.001)throw Error('stairs')
   }
  }
 }
 for(let k=0;k<4;k++){
  const [x,y,z,u,v,w]=[[15.52,4.55,7.88,15.18,4.15,4.9],[17.4,4.54,6.61,17.44,3.76,4.63],[16.63,1.53,9.65,16.45,1.3,11.73],[17.16,4.5,8.58,17.32,4.44,11.89]][k]
  kt.position.set(x+8,y+quayY,z+8);kt.lookAt(u+8,v+quayY,w+8)
  kt.updateMatrixWorld();Ro.render(pi,kt);await new Promise(q=>setTimeout(q,550));Ro.render(pi,kt)
  ctx.drawImage(Ro.domElement,k%2*600,Math.floor(k/2)*340,600,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK Canyon C4'
};
