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
 const a=h.lease145,art={type:'frame',id:0}
 h.takenFrames=[1,2,3];a.art=[art]
 decorate146(a,{art})
 const d=document.querySelector('dialog[open]'),p=d.querySelector('p')
 check(getComputedStyle(p).color==='rgb(57, 41, 27)'&&getComputedStyle(p).opacity==='1','contrast')
 check(d.querySelector('button').textContent==='Décrocher','action')
 await new Promise(done=>setTimeout(done,400))
 return 'OK HK54'
}
