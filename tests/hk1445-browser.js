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
 h.frames=[];h.takenFrames=[1,2];h.prints=[0];h.posters=[0];h.rolls=[0];h.other145=[]
 const key=(code,down=true)=>window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code}))
 const wait=()=>new Promise(resolve=>setTimeout(resolve,300))
 for(const side of [-1,1]){
  const a=h.inside145=flat145(49,-101,2,side)
  h.lease145={...a,art:[]}
  rt('play')
  const aim=(z,y=1.6)=>{
   kt.position.set(0,1.55,-.5);kt.lookAt(side*1.1,y,z);kt.updateMatrixWorld()
   return aim145()
  }
  const snap=async i=>{
   await wait();aim145()
   Ro.render(room145(a).scene,kt)
   ctx.drawImage(Ro.domElement,i%2*600,Math.floor(i/2)*340,600,340)
  }
  const target=aim(-1)
  check(target?.kind==='hang146','wall')
  decorate146(a,target)
  const dlg=[...document.querySelectorAll('dialog[open]')].at(-1);dlg.querySelector('button').onclick();check(placement45,'immediate '+dlg.innerText.slice(0,70))
  await wait()
  if(Xe==='menu'){skipHeld06=true;rt('play')}
  check(placement45&&aim(-1)?.valid,'preview '+Xe+' '+aim(-1)?.label)
  await snap(0)
  key('KeyE');tick45(1);key('KeyE',false);tick45(1.5)
  check(Ks()===2&&!h.lease145.art.length,'interrupted')
  key('KeyE');tick45(2.01);key('KeyE',false)
  check(Ks()===1&&h.lease145.art.length===1,'frame')
  preview45(a,{side:1,type:'pit',id:0,w:.32,H:.44,y:1.6,z:-1})
  check(!aim(-1)?.valid,'overlap');await snap(1)
  check(aim(-.32)?.valid,'move '+aim(-.32)?.label);await snap(2)
  key('KeyE');tick45(2.01);key('KeyE',false)
  check(h.lease145.art.length===2&&Ks()===1,'polaroid')
  preview45(a,{side:1,type:'poster',id:0,w:.75,H:1.04,y:1.6,z:-1.86})
  check(!aim(-2.25)?.valid&&aim(-1.86)?.valid,'poster')
  key('Escape')
  check(!placement45&&h.lease145.art.length===2,'cancel')
  aim(-.68);await snap(3)
  check(aim(-1)?.kind==='remove146','remove')
  release145()
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await wait();return 'OK HK45'
}
