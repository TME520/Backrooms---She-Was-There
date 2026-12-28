window.check065=async()=>{
 override617=8
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.x=23;h.z=14;h.canyon068={};h.moods={};for(const [i,j] of [[1,1],[1,0],[2,0]]){const key=(i+1)+","+(j+1);h.canyon068[key]=[i,j,1];h.moods[key]=8;F1(i+1,j+1)}
 const walls=[]
 pi.traverse(o=>{if(o.name==='C3 blocks'&&o.position.z<12)walls.push(o)})
 if(walls.length!==3)throw Error('street panels '+walls.length)
 for(let i=0;i<4;i++){
  const [x,y,z,u,v,w]=[[9,7.4,1.23,10,14.35,4],[15,7.4,1.23,15,17.2,4],[7,1.55,0,10,5,4],[18,1.6,0,16,6,4]][i]
  kt.position.set(x+8,quayY+y,z+8);kt.lookAt(u+8,quayY+v,w+8)
  kt.updateMatrixWorld();Ro.render(pi,kt);await new Promise(r=>setTimeout(r,400));Ro.render(pi,kt)
  ctx.drawImage(Ro.domElement,i%2*600,Math.floor(i/2)*340,600,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,450));return 'OK street'
};
