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
 const j={done:[]}
 for(const a of [flat145(49,-101,1,-1),flat145(49,-101,2,1),flat145(49,-101,3,-1)]){
  for(let i=0;i<pieces44.length;i++){
   j.done.push(a.id+'/'+i)
   notice59(j,a,i,!missing44(j,a).length)
   const msg=re('photoToast').textContent
   check(msg.includes(j.done.length+'/27'),'progress')
   check(msg.includes(i===8?'Appartement '+a.number+' entièrement aménagé !':'Retournez aux cartons.'),'completion')
   check(msg.includes('150 HK$')===(j.done.length===27),'payment')
  }
 }
 return 'OK HK59'
}
