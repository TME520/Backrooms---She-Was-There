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
 for(let i=-3;i<=2;i++)for(let j=-3;j<=1;j++)F1(50+i,-100+j)
 const p=Et(49,-101)
 const theta=p.turn*Math.PI/2,c=Math.cos(theta),d=Math.sin(theta)
 function world(x,z){return [392+c*x+d*z,-808-d*x+c*z]}
 const a=flat145(49,-101,2,1)
 h.lease145={...a};h.dark1414={}
 if(!district1414(48,-101)||district1414(80,2))throw Error('district')
 for(let k=0;k<4;k++){
  h.friday1414=k===0?900:1650;tick1414(0)
  let draw
  if(k<2){
   kt.position.set(400,1.6,-800);kt.lookAt(396,8,-810)
   draw=()=>Ro.render(pi,kt)
  }else{
   h.inside145=a
   const r=room145(a)
   kt.rotation.order='YXZ'
   kt.position.set(-.32,1.55,1.97);kt.lookAt(-1.06,1.3,1.59);kt.updateMatrixWorld()
   if(aim145()?.kind!=='switch145')throw Error('switch '+JSON.stringify(aim145()))
   if(k===3){ev(aim145());if(!h.dark1414[a.id])throw Error('off')}
   kt.position.set(-.19,1.51,2.07);kt.lookAt(.05,1.24,-1.4)
   h.yaw=kt.rotation.y;h.pitch=kt.rotation.x
   draw=()=>draw146(a,r)
  }
  kt.updateMatrixWorld();draw();await new Promise(q=>setTimeout(q,550));draw()
  ctx.drawImage(Ro.domElement,k%2*600,Math.floor(k/2)*340,600,340)
 }
 release145();if(!room145(a).off)throw Error('persistence')
 ev({kind:'switch145'});if(room145(a).off)throw Error('on')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK HK lighting'
};
