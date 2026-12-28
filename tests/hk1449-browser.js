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
 const npc=merchants144(2),offers=npc.nodes.buy[2].shop,w=wallet144(h)
 engine055(h,npc)
 for(const o of [...offers,offers[0]])check(purchase144(h,npc,o),'achat '+o.item)
 const balance=w.balance
 Uo();inventory40(3)
 const buttons=()=>[...re('items40').querySelectorAll('button')]
 check(buttons().length===3,'articles')
 for(const o of offers.slice(0,3)){
  const b=buttons().find(v=>v.getAttribute('aria-label').endsWith(o.item))
  check(b.textContent.includes(o.price===18?'boire':'Manger'),'action')
  b.click();b.click()
 }
 check(w.bag[offers[0].item]===1&&buttons().length===1,'quantité')
 buttons()[0].click();inventory40(3)
 check(!buttons().length&&w.balance===balance&&offers.slice(3).every(o=>w.bag[o.item]===1),'graines et solde')
 return 'OK HK49'
}
