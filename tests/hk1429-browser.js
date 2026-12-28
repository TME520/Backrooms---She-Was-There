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
 const a={i:49,j:-101,id:'home',number:'1A',side:1}
 h.lease145=a;h.inside145=a;h.gardens16={};rt('play')
 for(const [now,target,day] of [[1350,525,1],[1799,525,1],[0,525,0],[449,525,0],[450,450,0],[1349,1349,0]]){
  h.friday1414=now;h.day17=0;h.grow16=0
  use145({kind:'bed145'})
  if(h.friday1414!==target||h.day17!==day||h.grow16!==target-now+day*1800)throw Error(JSON.stringify([now,h.friday1414,h.day17,h.grow16]))
  Ao()
 }
 h.friday1414=1500
 use145({kind:'chair145'});Ao()
 h.inside145={...a,id:'other'}
 use145({kind:'bed145'})
 if(h.friday1414!==1500||zt)throw Error('chair or unleased bed')
 return 'OK sleep'
};
