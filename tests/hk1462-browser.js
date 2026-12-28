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
 const visible=()=>{homeSigns15();return entrances60.filter(o=>o.visible)}
 h.flash=true
 check(hire39('50,-100'),'accept')
 const job=h.jobs17.active
 check(visible().length===3&&visible().every(o=>o.name==='SOUS-SOL · 2 RATS'),'three basements')
 kt.position.copy(eye);kt.lookAt(pos(0,1.5,4));Ro.render(pi,kt)
 ctx.drawImage(Ro.domElement,0,0,1200,680)
 h.jobs17.active=null;check(!visible().length,'inactive')
 h.jobs17.active=job;h.noGuide31=true;check(!visible().length,'guide off')
 h.noGuide31=false;h.rise216=-15;check(!visible().length,'underground')
 h.rise216=0
 for(const id of [3,0,2,5,4,1]){
  job.done.push(id)
  const remaining=job.sites.filter((_,k)=>!job.done.includes(2*k)||!job.done.includes(2*k+1))
  const signs=visible()
  check(signs.length===remaining.length,'count '+id)
  for(const [i,j] of remaining){
   const k=job.sites.findIndex(([x,z])=>x===i&&z===j)
   const sign=signs.find(o=>Math.hypot(o.position.x-i*8,o.position.z-j*8)<4.13&&Math.abs(o.position.z-j*8)<.01)
   check(sign&&sign.name===(job.done.some(v=>Math.floor(v/2)===k)?'SOUS-SOL · 1 RAT':'SOUS-SOL · 2 RATS'),'label '+id)
  }
 }
 check(!visible().length&&targets39(job).length===1,'pay only')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(done=>setTimeout(done,350));return 'OK HK62'
}
