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
 F1(49,-101)
 const board=Tt.get('49,-101').mesh.children.find(o=>o.name==='notice17')
 if(!board)throw Error('missing board')
 const img=board.material.map.image
 ctx.drawImage(img,0,0,768,512)
 kt.position.set(394.34,1.52,-808);kt.lookAt(board.position);kt.updateMatrixWorld()
 Ro.render(pi,kt);await new Promise(r=>setTimeout(r,500));Ro.render(pi,kt)
 ctx.drawImage(Ro.domElement,768,0,600,340)
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,450));return 'OK board'
};
