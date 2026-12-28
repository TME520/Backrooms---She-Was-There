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
 for(const balance of [0,4,500]){
  h.jobs17={paid:{}};h.gardens16={};h.wallet144={balance,bag:{}}
  const id=order34(h,key).crop
  check(id>=5&&id<=9,'vegetable')
  garden16(h,roof).plots[0]={id,water:0}
  garden16(h,'other').plots[0]={id,water:0}
  if(balance===500){
   open17()
   const d=document.getElementById('notices17')
   const btn=[...d.querySelectorAll('button')].find(b=>b.textContent.includes('Accepter la commande'))
   check(btn,'board');btn.click();d.close();await new Promise(r=>setTimeout(r,100))
  }else check(veg34(h,key,'accept'),'accept')
  check(!veg34(h,key,'accept')&&!work17(h,key,'collect'),'no duplicate order')
  check(pickup1430().x===416&&journal31().includes('Mme Chan'),'shop')
  check(veg34(h,key,'seeds')&&!veg34(h,key,'seeds'),'supplies')
  const cost=Math.min(2,Math.floor(balance/3))*3
  check(h.wallet144.balance===balance-cost&&h.wallet144.bag[packet16(id)]===2,'cost')
  check(pickup1430().roof,'roof')
  farm16(h,'other',0,'pick');check(!h.jobs17.active.done.length,'wrong roof')
  farm16(h,roof,0,'pick');check(h.jobs17.active.done.length===1,'old crop')
  farm16(h,roof,0,'fill')
  for(let i=1;i<=2;i++)check(farm16(h,roof,i,'plant',id)&&farm16(h,roof,i,'water'),'plant')
  h.jobs17=JSON.parse(JSON.stringify(h.jobs17))
  check(!veg34(h,key,'deliver'),'early')
  h.grow16+=370
  for(let i=1;i<=2;i++)check(farm16(h,roof,i,'pick'),'pick')
  check(pickup1430().x===416,'return')
  if(balance===500){
   h.x=416;h.z=-800;talk055(merchants144(2));finish055?.()
   for(const label of ['Ma commande','Livrer et toucher']){
    const btn=[...document.querySelectorAll('button')].find(b=>b.textContent.includes(label))
    check(btn,label);btn.click()
   }
  }else check(veg34(h,key,'deliver'),'deliver')
  check(h.wallet144.balance===balance-cost+90&&h.wallet144.bag[flora16[id]]===1,'payment')
  check(!veg34(h,key,'deliver')&&!veg34(h,key,'accept')&&work17(h,key,'hire'),'daily')
  for(const k of Object.keys(jobs17.press.stops))work17(h,key,'drop',k)
  check(work17(h,key,'pay')&&!work17(h,key,'hire'),'press')
  h.day17++;check(veg34(h,key,'accept'),'tomorrow')
 }
 return 'OK Chan'
};
