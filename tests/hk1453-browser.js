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
 const wait=ms=>new Promise(done=>setTimeout(done,ms))
 h.friday1414=750
 use145({kind:'tv145'})
 const ids=new Set()
 for(let i=0;i<1800;i++)ids.add(vtv52.schedule(i)[0])
 check(ids.size===19,'schedule '+[...ids])
 cv.width=1440;cv.height=720
 for(const [j,[id,hour,duration]] of [['runway',10,63.624],['italo',17,72.96],['love',20,139.56]].entries()){
  const start=hour*75
  check(vtv52.schedule(start)[0]===id&&vtv52.schedule(start+duration-.01)[0]===id&&vtv52.schedule(start+duration+.01)[0]==='ident53','length')
  for(const [i,offset] of [3,duration*.47].entries()){
   h.friday1414=start+offset;effects40(r,performance.now());await wait(650)
   const song=vtv52.tracks[id]
   console.log(id,song?.currentTime,song?.duration,song?.error?.message)
   check(song.readyState>=2&&!song.paused&&Math.abs(song.duration-duration)<.1&&Math.abs(song.currentTime-offset)<1.5,'audio '+id)
   check(Object.values(vtv52.tracks).every(o=>o===song||o.paused),'mix')
   h.friday1414+=.65;effects40(r,performance.now())
   ctx.drawImage(vtv52.canvas,j*480,i*360)
  }
 }
 use145({kind:'tv145'});check(Object.values(vtv52.tracks).every(o=>o.paused),'off')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1320px;height:660px'
 document.body.appendChild(cv);await wait(350);return 'OK HK53'
}
