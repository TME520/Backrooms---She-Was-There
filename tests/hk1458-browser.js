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
 function pos(x,y,z){return new kt.position.constructor(x,y,z).applyAxisAngle(new kt.position.constructor(0,1,0),theta).add(new kt.position.constructor(a.i*8,a.floor*3.2,a.j*8))}
 const eye=pos(0,1.55,3.5)
 h.x=eye.x;h.z=eye.z;h.rise216=6.4
 const b=flat145(a.i,a.j,2,-1),job={id:'fit',sites:[b],done:[]}
 h.jobs17.active=job;landingView148();homeSigns15()
 const visible=()=>fitDoors58.filter(o=>o.visible)
 check(visible().length===1&&visible()[0].position.distanceTo(pos(-2.09,1.2,1.39))<.001,'door A')
 kt.position.copy(eye);kt.lookAt(pos(-2.09,1.2,1.39));Ro.render(pi,kt)
 ctx.drawImage(Ro.domElement,0,0,1200,680)
 job.carry={id:a.id,i:0};homeSigns15();check(!visible().length,'different address')
 job.carry={id:b.id,i:0};homeSigns15();check(visible().length===1,'carrying')
 delete job.carry
 h.jobs17.active={...job,id:'clean'};homeSigns15();check(!visible().length&&cleanDoors57[0].visible,'clean switch')
 h.jobs17.active=job;homeSigns15();check(!cleanDoors57[0].visible&&visible().length===1,'fit switch')
 h.noGuide31=true;homeSigns15();check(!visible().length,'disabled')
 h.noGuide31=false;h.jobs17.active=null;homeSigns15();check(!visible().length,'inactive')
 h.jobs17.active=job;job.sites=[a];homeSigns15();check(visible()[0].position.distanceTo(pos(2.09,1.2,1.39))<.001,'door B')
 job.done=pieces44.map((_,i)=>a.id+'/'+i);homeSigns15();check(!visible().length,'finished')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(done=>setTimeout(done,350));return 'OK HK58'
}
