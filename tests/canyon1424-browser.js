window.check065=async()=>{
 override617=8
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.x=23;h.z=14;h.canyon068={};h.moods={};for(const [i,j] of [[1,1],[1,0],[2,0]]){const key=(i+1)+","+(j+1);h.canyon068[key]=[i,j,1];h.moods[key]=8;F1(i+1,j+1)}
 const mat=Tt.get('2,2').mesh.material, fixed=mat.fragmentShader
 for(let i=0;i<4;i++){
  const floor=i<2?4:3
  mat.fragmentShader=i%2?fixed:fixed.replace('clamp(floor((p.y+.045)/3.),0.,5.)','floor((p.y+.09)/3.)')
  mat.needsUpdate=true
  kt.position.set(25.36,quayY+floor*3+1.55,19.12)
  kt.lookAt(25.24,quayY+floor*3+2.86,17.92)
  kt.updateMatrixWorld();Ro.render(pi,kt);await new Promise(r=>setTimeout(r,400));Ro.render(pi,kt)
  ctx.drawImage(Ro.domElement,i%2*600,Math.floor(i/2)*340,600,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,450));return 'OK ceiling'
};
