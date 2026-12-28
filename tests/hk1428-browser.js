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
 h.lease145={i:49,j:-101,id:'home',number:'1A'}
 h.jobs17=null
 open17()
 const d=document.getElementById('notices17')
 function check(){
  if(getComputedStyle(d.querySelector('small')).color!=='rgb(105, 65, 40)'||d.querySelectorAll('p').length<1||[...d.querySelectorAll('p')].some(p=>getComputedStyle(p).color!=='rgb(49, 38, 25)'))throw Error('contrast')
 }
 check();d.querySelector('button').click();check()
 if(!h.jobs17.active)throw Error('accept')
 h.jobs17=null;d.close();await new Promise(r=>setTimeout(r,120));open17()
 await new Promise(r=>setTimeout(r,350))
 const box=document.getElementById('notices17').getBoundingClientRect()
 return 'OK contrast '+JSON.stringify(box)
};
