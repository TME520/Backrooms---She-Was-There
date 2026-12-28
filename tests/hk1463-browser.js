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
 const check=(v,m)=>{if(!v)throw Error(m)}
 rt('play');h.rise216=0
 h.frames=[];h.other145=[];h.jobs17={paid:{}};h.lease145=flat145(49,-101,2,1)
 for(const [id,dx,dz] of [[0,0,0],[1,-2,0],[2,2,0],[3,0,-2],[4,0,2]]){
  const i=50+dx,j=-100+dz
  h.x=i*8;h.z=j*8+1.91
  F1(i,j)
  check(aim144({origin:{x:h.x,y:1.5,z:j*8+.45},direction:{x:0,y:0,z:-1}})?.merchant===id,'vendor '+id)
  await new Promise(done=>setTimeout(done,180))
  kt.position.set(h.x-.47,1.61,h.z);kt.lookAt(h.x+.44,1.28,j*8-.36)
  Ro.render(pi,kt)
  if(id){
   const mesh=pi.getObjectByName('hkPrint63'+id)
   check(mesh?.geometry.index.count>300,'stock '+id)
   ctx.drawImage(Ro.domElement,(id-1)%2*600,Math.floor((id-1)/2)*340,600,340)
  }
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(done=>setTimeout(done,350));return 'OK HK63'
}
