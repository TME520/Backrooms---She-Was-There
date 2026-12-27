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
  const a=flat145(49,-101,k===2||k===0?p.floors:1,k===1?1:-1)
  a.plan=k;a.x=0;a.z=1;h.inside145=a;h.lease145={id:a.id,art:[{type:'polar',id:0,side:-1,y:1.65,z:-1,w:.32,H:.44},{type:'frame',id:1,side:-1,y:1.6,z:-1.72,w:.62,H:.47}]}
  release145()
  const r=room145(a),s=k%2?-1:1
  if(!k){
   kt.position.set(-.65*s,1.55,-a.d+2.62);kt.lookAt(-.65*s,.47,-a.d+1.43);kt.updateMatrixWorld()
   if(aim145()?.kind!=='chair145')throw Error('chair')
   ev(aim145());if(!zt)throw Error('seat');Ao()
  }
  const W=a.w,D=a.d
  const [x,z,u,y,v]=[[.63,D-2.85,-W,1.29,D-1.45],[W-1.23,D-2.16,W-.48,.79,D-.97],[0,-D+2.03,0,1.55,-D],[0,-D+2.03,0,1.55,-D]][k]
  kt.rotation.order='YXZ'
  kt.position.set(-1.08*s,1.5,D-1.5);kt.lookAt(-1.08*s,1.45,D);kt.updateMatrixWorld();if(aim145()?.kind!=="phone145")throw Error("phone")
  if(k>=2){
   kt.position.set(0,1.56,-D+1.57);kt.lookAt(1.36,1.46,-D+.21);kt.updateMatrixWorld()
   if(aim145()?.kind!=='curtain145')throw Error('curtain '+JSON.stringify(aim145()))
   ev(aim145());if(!h.curtains147[a.id])throw Error('close')
   if(k===2)ev(aim145())
  }
  kt.position.set(x*s,1.54,z);kt.lookAt(u*s,y,v)
  h.yaw=kt.rotation.y;h.pitch=kt.rotation.x;kt.updateMatrixWorld()
  draw146(a,r);await new Promise(q=>setTimeout(q,850));draw146(a,r)
  ctx.drawImage(Ro.domElement,k%2*600,Math.floor(k/2)*340,600,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK HK windows'
};
