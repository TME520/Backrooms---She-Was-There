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
 const a=h.lease145,j={done:[]},toast=()=>re('photoToast').textContent
 notice56(j,a);check(toast().startsWith('Ménage'),'partial')
 j.done=chores43.map((_,i)=>a.id+'/'+i)
 notice56(j,a);check(toast().includes(a.number+' entièrement nettoyé')&&!toast().includes('paie'),'flat')
 while(j.done.length<12)j.done.push('other/'+j.done.length)
 notice56(j,a);check(toast().includes('entièrement nettoyé')&&toast().includes('paie'),'last')
 const size=()=>{mini319(performance.now());return re('mini319').getBoundingClientRect().width}
 const base=size()
 h.x=394.35;h.z=-808.5;check(work17(h,'50,-100','accept'),'accept')
 check(base>0&&Math.abs(size()-base*2)<.1,'double')
 h.jobs17.active=null;check(size()===base,'reset')
 return 'OK HK56'
}
