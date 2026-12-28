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
 const eye=pos(2.79,1.65,1.55)
 h.x=eye.x;h.z=eye.z;h.rise216=6.4
 h.friday1414=528
 use145({kind:'enter145',flat:a});use145({kind:'tv145'})
 await new Promise(done=>setTimeout(done,500))
 use145({kind:'exit145'});landingView148()
 const screen=side=>landing148.find(r=>r.flat44.side===side).fx40.find(o=>o.userData.fx40==='tv145')
 check(screen(1).visible&&!screen(-1).visible,'first frame')
 const before=vtv52.texture.version
 h.friday1414=1203;landingView148()
 check(vtv52.texture.version>before&&Object.values(vtv52.tracks).every(t=>t.paused),'silent live picture')
 kt.position.copy(eye);kt.lookAt(pos(3.53,1.92,-.12));Ro.render(pi,kt)
 ctx.drawImage(Ro.domElement,0,0,1200,680)
 h.rise216=3.2;landingView148();check(!screen(1).visible,'other floor')
 h.rise216=6.4;landingView148();check(screen(1).visible,'return')
 use145({kind:'enter145',flat:a});use145({kind:'tv145'});use145({kind:'exit145'});landingView148()
 check(!screen(1).visible,'switched off')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(done=>setTimeout(done,350));return 'OK HK55'
}
