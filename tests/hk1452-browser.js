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
 const a=h.inside145=h.lease145,r=room145(a)
 h.friday1414=12*75+9
 use145({kind:'tv145'})
 const flags=h.devices40[a.id]
 check(flags.tv145,'power')
 const wait=ms=>new Promise(done=>setTimeout(done,ms))
 await wait(650)
 console.log('audio52',JSON.stringify(Object.values(vtv52.tracks).map(a=>[a.readyState,a.paused,a.currentTime])))
 check(vtv52.tracks.voice.readyState>=2,'voice')
 check(vtv52.schedule(2250)[0]==='open','repeat')
 const crt=r.fx40.find(o=>o.userData.fx40==='tv145')
 console.log('glass',JSON.stringify(crt.geometry.boundingBox))
 for(const k of [1,2,6,12,20,23])console.log(k,vtv52.schedule(k*75)[0])
 check(vtv52.schedule(75)[0]==='bars'&&vtv52.schedule(160)[0]==='snow','closed')
 check(vtv52.schedule(450)[0]==='open','opening')
 const names=new Set()
 for(let t=0;t<1800;t++)names.add(vtv52.schedule(t)[0])
 check(names.size===19,'schedule '+[...names])
 for(const [i,sec] of [528,1697,1203,1428].entries()){
  h.friday1414=sec;effects40(r,performance.now())
  kt.position.set(a.side*.35,1.86,1.24)
  kt.lookAt(a.side*.75,1.91,1.21);Ro.render(r.scene,kt)
  ctx.drawImage(Ro.domElement,i%2*600,Math.floor(i/2)*340,600,340)
 }
 window.dispatchEvent(new KeyboardEvent('keydown',{code:'Equal'}))
 check(flags.volume52===.6,'volume')
 use145({kind:'tv145'});check(!flags.tv145,'off')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await wait(350);return 'OK HK52'
}
