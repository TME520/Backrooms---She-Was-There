window.check065=async()=>{
 override617=8
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.x=23;h.z=14;h.canyon068={};h.moods={};for(const [i,j] of [[1,1],[1,0],[2,0]]){const key=(i+1)+","+(j+1);h.canyon068[key]=[i,j,1];h.moods[key]=8;F1(i+1,j+1)}
 const panels=[];pi.traverse(o=>{if(o.name==='C4 curtain')panels.push(o)})
 if(panels.length!==10)throw Error('panels '+panels.length)
 h.bridge810={x:8,z:8,y:quayY+3};h.curtains147={}
 const ray={origin:{x:23.75,y:quayY+4.6,z:13.48},direction:{x:-1,y:0,z:0}}
 const first=aim142(ray)
 if(first?.kind!=='pullShut22')throw Error('target')
 for(let k=0;k<2;k++){
  kt.position.set(23.79,quayY+4.57,13.96);kt.lookAt(22.15,quayY+4.57,13.45)
  kt.updateMatrixWorld();Ro.render(pi,kt)
  if(k)ev(first)
  for(let j=0;j<5;j++){await new Promise(q=>setTimeout(q,130));Ro.render(pi,kt)}
  ctx.drawImage(Ro.domElement,k*600,0,600,340)
 }
 h.curtains147=JSON.parse(JSON.stringify(h.curtains147))
 if(aim142(ray).kind!=='pullOpen22'||panels.filter(o=>o.scale.z>.75).length!==2)throw Error('isolation')
 ev(aim142(ray))
 if(aim142(ray).kind!=='pullShut22')throw Error('reopen')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,450));return 'OK curtains'
};
