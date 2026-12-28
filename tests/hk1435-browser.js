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
 async function board(labels,choose){
  open17()
  const d=document.getElementById('notices17'),buttons=[...d.querySelectorAll('button')]
  check(buttons.map(b=>b.textContent).join('|')===[...labels,'Fermer'].join('|'),d.innerText)
  if(choose)buttons.find(b=>b.textContent===choose).click()
  d.close();await new Promise(r=>setTimeout(r,80))
 }
 const v='Accepter la commande',p='Accepter la tournée'
 await board([p,v],v)
 const id=h.jobs17.active.crop
 check(veg34(h,key,'seeds'),'seeds')
 farm16(h,roof,0,'fill')
 for(let i=0;i<3;i++)check(farm16(h,roof,i,'plant',id)&&farm16(h,roof,i,'water'),'plant')
 await board([])
 check(!work17(h,key,'hire')&&!work17(h,key,'accept'),'no stacking')
 h.grow16+=370
 for(let i=0;i<3;i++)check(farm16(h,roof,i,'pick'),'harvest')
 await board([])
 check(veg34(h,key,'deliver')&&!h.jobs17.active,'pay veg')
 await board([p],p)
 check(!veg34(h,key,'accept')&&work17(h,key,'collect'),'collect')
 for(const k of Object.keys(jobs17.press.stops))check(work17(h,key,'drop',k),'delivery')
 await board([])
 check(work17(h,key,'pay')&&h.wallet144.balance===611,'payment')
 await board([])
 h.day17++;await board([p,v],p)
 check(!veg34(h,key,'accept'),'press blocks veg')
 work17(h,key,'collect')
 for(const k of Object.keys(jobs17.press.stops))work17(h,key,'drop',k)
 check(work17(h,key,'pay'),'press first')
 await board([v],v)
 return 'OK sequential jobs'
};
