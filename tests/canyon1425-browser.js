window.check065=async()=>{
 override617=8
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.x=23;h.z=14;h.canyon068={};h.moods={};for(const [i,j] of [[1,1],[1,0],[2,0]]){const key=(i+1)+","+(j+1);h.canyon068[key]=[i,j,1];h.moods[key]=8;F1(i+1,j+1)}
 for(let i=0;i<4;i++){
  const [x,y,z,u,v,w]=[[11.28,7.55,9.12,14,10.15,9.01],[11.35,7.55,9.7,11.25,12,7.4],[15.55,13.57,5.54,11,12.1,5.5],[15.45,13.56,5.5,12,12.1,6.45]][i]
  kt.position.set(x+8,quayY+y,z+8);kt.lookAt(u+8,quayY+v,w+8)
  kt.updateMatrixWorld();Ro.render(pi,kt);await new Promise(r=>setTimeout(r,400));Ro.render(pi,kt)
  ctx.drawImage(Ro.domElement,i%2*600,Math.floor(i/2)*340,600,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,450));return 'OK roof'
};
