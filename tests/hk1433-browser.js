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
 for(let k=0;k<4;k++){
  const a=flat145(49,-101,1,k===1||k===2?1:-1)
  a.plan=k;a.x=0;a.z=1;h.inside145=a;h.lease145={...a,art:[]}
  release145()
  const r=room145(a),s=a.side
  const lamp=r.scene.children.find(o=>o.userData.tube&&o.position.z<0)
  if(!lamp||lamp.position.x*s!==.67||lamp.geometry.parameters.depth!==1.24)throw Error('lamp')
  if(!r.hits.some(o=>o.userData.door33&&o.material.map&&o.userData.act145==='exit145'))throw Error('door')
  kt.rotation.order='YXZ'
  const [x,Y,z,u,y,v]=[[.38,1.63,.09,-.8,1.02,.13],[-.35,1.46,.48,-.45,1.11,2.46],[.41,1.75,.17,-.8,.94,.13],[.44,1.47,.28,.6,2.6,-1.3]][k]
  kt.position.set(x*s,Y,z);kt.lookAt(u*s,y,v)
  h.yaw=kt.rotation.y;h.pitch=kt.rotation.x;kt.updateMatrixWorld()
  draw146(a,r);await new Promise(q=>setTimeout(q,480));draw146(a,r)
  ctx.drawImage(Ro.domElement,k%2*600,Math.floor(k/2)*340,600,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK HK flats'
};
