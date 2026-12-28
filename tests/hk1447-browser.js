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
 const turns=new Set()
 for(const i of [-3,-1,1,3])for(const j of [-3,-1,1,3]){
  const a=50+i,b=-100+j,p=cityProfile216(a,b,[i,j])
  function point(x,z){
   for(let t=0;t<p.turn;t++)[x,z]=[z,-x]
   return new kt.position.constructor(x+a*8,1.5,z+b*8)
  }
  for(const side of [-1,1])for(const k of [-1,1]){
   const x=side*2.635+k*.497,origin=point(x,5),direction=point(x,3.4).sub(origin).normalize()
   const hit=aimBay46({origin,direction})
   if((p.style+(side<0?0:3))%8===5)check(hit.kind==='dumpling46','stand')
   else {check(hit.kind==='machine46'&&hit.miso===(k>0),'aim');turns.add(p.turn)}
  }
 }
 check(turns.size===4,'rotations')
 const w=wallet144(h),wait=()=>new Promise(r=>setTimeout(r,100))
 const click=s=>{const b=[...document.querySelectorAll('#vend47 button')].find(b=>b.textContent.startsWith(s));check(b,s);b.click();return b}
 ev({kind:'machine46',miso:false})
 click('Eau');click('Retour');check(w.balance===500,'cancel')
 click('Cola');click('Confirmer').click();await wait()
 check(w.balance===497&&w.bag.Cola===1,'drink')
 ev({kind:'machine46',miso:true});click('Soupe');click('Confirmer');await wait()
 check(w.balance===492&&w.bag['Soupe miso']===1,'soup')
 w.balance=1;ev({kind:'machine46',miso:true});click('Soupe')
 check(w.balance===1&&document.querySelector('#vend47 p').textContent.includes('insuffisant'),'funds')
 click('Fermer');await wait();return 'OK HK47'
}
