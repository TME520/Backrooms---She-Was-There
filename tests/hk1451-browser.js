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
 const a=h.inside145=h.lease145,w=wallet144(h),npc=merchants144(2)
 engine055(h,npc)
 const buy=name=>check(purchase144(h,npc,npc.nodes.buy[2].shop.find(o=>o.item===name)),name)
 buy('Œuf');buy(packet16(7))
 const key='49,-101'
 h.grow16=1
 check(farm16(h,key,0,'plant',7)&&farm16(h,key,0,'fill')&&farm16(h,key,0,'water'),'plant')
 h.grow16=400;check(farm16(h,key,0,'pick'),'pick')
 const meal=recipes51[2]
 h.jobs17.pending=[{id:'veg',crop:7,done:[0]}]
 check(!prepare51(a,meal)&&w.bag.Tomate===1,'reserved')
 h.jobs17.pending=[]
 h.lease145=null;check(!use145({kind:'gas145'}),'lease');h.lease145=a
 check(use145({kind:'gas145'}),'gas')
 const click=t=>{const b=[...document.querySelectorAll('#kitchen51 button')].find(b=>b.textContent.startsWith(t));check(b&&!b.disabled,t);b.click();return b}
 click(meal[0]);click('Cuisiner').click()
 await new Promise(r=>setTimeout(r,100))
 check(w.bag[meal[0]]===1&&!w.bag.Tomate&&!w.bag['Œuf']&&w.balance===495,'cook')
 Uo();inventory40(3)
 re('items40').querySelector('button').click()
 check(!w.bag[meal[0]],'eat')
 for(const r of recipes51){
  for(const i of r.slice(1))w.bag[i]=1
  check(prepare51(a,r)&&!prepare51(a,r),'one serving '+r[0])
 }
 return 'OK HK51'
}
