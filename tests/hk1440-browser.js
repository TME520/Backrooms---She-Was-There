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
 h.lease145=null;h.other145=[];h.devices40={};h.flash=true;h.jobs17={paid:{}}
 for(const side of [-1,1]){
  const a=h.inside145=flat145(49,-101,2,side)
  const r=room145(a)
  check(!use145({kind:'gas145'}),'lease')
  h.lease145=a
  for(const kind of Object.keys(devices40)){
   check(r.hits.some(o=>o.userData.act145===kind),'hit '+kind)
   check(ev({kind})&&r.fx40.some(o=>o.visible&&o.userData.fx40===kind),'on '+kind)
   if(kind!=='flush145')check(ev({kind})&&!r.fx40.some(o=>o.visible&&o.userData.fx40===kind),'off '+kind)
  }
 }
 delete h.inside145
 const key='50,-100'
 check(work17(h,key,'hire')&&work17(h,key,'drop','1,1'),'delivery')
 check(veg34(h,key,'accept')&&hire39(key)&&!hire39(key),'queue')
 h.jobs17=JSON.parse(JSON.stringify(h.jobs17))
 check(all40(h).length===3&&workTargets31().length===3,'save')
 wallet144(h).bag[packet16(5)]=3
 Uo()
 for(const b of [...re('tabs40').children])b.click()
 check(re('jobs40').querySelectorAll('button').length===2,'tabs')
 re('jobs40').querySelector('button').click()
 check(h.jobs17.active.id==='veg'&&!work17(h,key,'drop','1,-1'),'inactive')
 activate40(paused36(h.jobs17,key,'press'))
 check(h.jobs17.active.done.length===1,'resume')
 inventory40(4)
 await new Promise(r=>setTimeout(r,400))
 return 'OK HK40'
}
