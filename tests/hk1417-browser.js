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
 const key='50,-100',sleep=()=>new Promise(r=>setTimeout(r,100))
 function check(ok,msg){if(!ok)throw Error(msg)}
 function click(label){
  finish055?.()
  const b=[...document.querySelectorAll('dialog[open] button')].find(b=>b.textContent.startsWith(label))
  check(b,'missing '+label);b.click()
 }
 h.wallet144={balance:500,bag:{}};h.jobs17=null;h.rise216=0;h.lease145=null;h.other145=[]
 check(!work17(h,key,'hire'),'no lease')
 h.lease145={i:49,j:-101,id:'home',number:'1A'}
 function hall(dx,dz){
  const i=50+dx,j=-100+dz,p=Et(i,j)
  h.x=i*8+2.34*(dx<0?1:-1);h.z=j*8
  F1(i,j)
  kt.position.set(h.x,1.5,h.z);kt.lookAt(h.x,1.52,h.z+(dx<0?-1:1)*1.5);kt.updateMatrixWorld()
  const dir=kt.position.clone();kt.getWorldDirection(dir)
  check(aimBoard17({origin:kt.position,direction:dir}),'board '+dx+','+dz)
  Ro.render(pi,kt)
  open17()
 }
 function kiosk(){h.x=400;h.z=-816;talk055(merchants144(3));click('Ma tournée')}
 hall(-1,-1);click('Accepter');click('Fermer');await sleep()
 kiosk();click('Prendre les journaux');click('Échap');await sleep()
 for(const i of [-1,1])for(const j of [-1,1]){
  hall(i,j);click('Déposer');click('Fermer');await sleep()
  check(!work17(h,key,'drop',i+','+j),'duplicate')
 }
 kiosk();click('Toucher');click('Échap');await sleep()
 check(wallet144(h).balance===530&&!work17(h,key,'pay')&&!work17(h,key,'hire'),'pay')
 h.friday1414=1799;rt('play');tick1414(2)
 check(work17(h,key,'hire'),'renewal')
 return 'OK HK jobs 530'
};
