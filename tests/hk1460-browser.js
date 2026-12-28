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
 const a=h.lease145
 F1(a.i,a.j)
 const tower=Et(a.i,a.j),theta=tower.turn*Math.PI/2
 function pos(x,y,z){return new kt.position.constructor(x,y,z).applyAxisAngle(new kt.position.constructor(0,1,0),theta).add(new kt.position.constructor(a.i*8,0,a.j*8))}
 const eye=pos(0,1.55,7.4)
 h.x=eye.x;h.z=eye.z
 const b=flat145(51,-101,3,-1),job={id:'clean',sites:[a,b],done:[]}
 h.jobs17.active=job
 const visible=()=>{homeSigns15();return entrances60.filter(o=>o.visible)}
 check(visible().length===2&&visible()[0].name==='À NETTOYER · 2B','clean')
 kt.position.copy(eye);kt.lookAt(pos(0,1.5,4));Ro.render(pi,kt)
 ctx.drawImage(Ro.domElement,0,0,1200,680)
 job.done=chores43.map((_,i)=>a.id+'/'+i);check(visible().length===1,'cleaned')
 job.id='fit';job.done=[];job.carry={id:a.id}
 check(visible().length===1&&visible()[0].name==='À AMÉNAGER · 2B','carry')
 delete job.carry;job.done=pieces44.map((_,i)=>a.id+'/'+i)
 check(visible().length===1&&visible()[0].name.endsWith('3A'),'finished')
 h.noGuide31=true;check(!visible().length,'guide off')
 h.noGuide31=false;h.x=b.i*8;h.z=b.j*8;h.rise216=9.6;check(!visible().length&&fitDoors58.some(o=>o.visible),'floor')
 h.rise216=0;h.jobs17.active=null;check(!visible().length,'inactive')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(done=>setTimeout(done,350));return 'OK HK60'
}
