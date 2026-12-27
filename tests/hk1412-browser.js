window.check065=async()=>{
 override617=5
 h.curtains147={}
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.city216={};h.moods={};h.x=392;h.z=-808
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  const key=(50+i)+','+(-100+j)
  h.city216[key]=[i,j];h.moods[key]=5
 }
 for(let i=-4;i<=-1;i++)for(let j=-2;j<=0;j++)F1(50+i,-100+j)
 const p=Et(49,-101)
 const theta=p.turn*Math.PI/2,c=Math.cos(theta),d=Math.sin(theta)
 function world(x,z){return [392+c*x+d*z,-808-d*x+c*z]}
 for(let k=0;k<4;k++){
  const sign=k%2?1:-1
  const [x,z]=world(.83*sign,k<2?.22:-2.99),[u,v]=world(1.11*sign,k<2?-2.95:.78)
  kt.position.set(x,k<2?(sign>0?4.3:2.04):3.12,z)
  kt.lookAt(u,k<2?2.04:(sign>0?3.76:1.1),v)
  kt.updateMatrixWorld();Ro.render(pi,kt);await new Promise(q=>setTimeout(q,550));Ro.render(pi,kt)
  ctx.drawImage(Ro.domElement,k%2*600,Math.floor(k/2)*340,600,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK HK stairs'
};
