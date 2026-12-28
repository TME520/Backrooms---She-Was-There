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
 h.lease145=a;h.jobs17={paid:{}};rt('play')
 const key='50,-100',roof='49,-101'
 function check(v,t){if(!v)throw Error(t)}
 h.day17=0;h.grow16=370;h.rise216=0;h.noGuide31=false
 h.wallet144={balance:500,bag:{}};h.gardens16={}
 async function board(label){
  open17()
  const d=document.getElementById('notices17')
  const b=[...d.querySelectorAll('button')].find(b=>b.textContent.includes(label))
  check(b,label);b.click();d.close();await new Promise(r=>setTimeout(r,100))
 }
 await board('Accepter la commande')
 const id=h.jobs17.active.crop
 check(veg34(h,key,'seeds'),'seeds')
 farm16(h,roof,0,'fill')
 for(let i=0;i<3;i++)check(farm16(h,roof,i,'plant',id)&&farm16(h,roof,i,'water'),'plant')
 await board('Accepter la tournée')
 check(missions35(h).length===2&&pickup1430().x===400,'press target')
 check(work17(h,key,'collect'),'collect')
 for(const k of Object.keys(jobs17.press.stops))check(work17(h,key,'drop',k),'drop')
 h.jobs17=JSON.parse(JSON.stringify(h.jobs17))
 await board('Suivre cette mission')
 check(pickup1430().roof,'roof target')
 check(work17(h,key,'pay')&&h.jobs17.active.id==='veg','pay')
 h.grow16+=370
 for(let i=0;i<3;i++)check(farm16(h,roof,i,'pick'),'pick')
 check(veg34(h,key,'deliver')&&h.wallet144.balance===611,'both paid')
 check(!veg34(h,key,'accept')&&!work17(h,key,'hire'),'daily')
 h.day17++
 check(work17(h,key,'hire')&&veg34(h,key,'accept'),'reverse')
 talk055(merchants144(2),true)
 const click=t=>[...document.querySelectorAll('button')].find(b=>b.textContent===t).click()
 click('Travail')
 const list=document.querySelector('.entries055')
 check(list.textContent.includes('Mme Chan')&&list.textContent.includes('Oncle Ho'),'journal')
 click('Suivre cette mission')
 check(h.jobs17.active.id==='press','switch')
 h.inside145=a;check(end15(h,a)&&!missions35(h).length,'cancel')
 return 'OK parallel jobs'
};
