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
 const seen=new Set()
 for(const i of [-3,-1,1,3])for(const j of [-3,-1,1,3]){
  const a=50+i,b=-100+j,p=cityProfile216(a,b,[i,j])
  for(const side of [-1,1]){
   const books=(p.style+(side<0?0:3))%8===5
   function world(x,y,z){
    for(let k=0;k<p.turn;k++)[x,z]=[z,-x]
    return new z46(x+8*a,y,z+8*b)
   }
   const z46=kt.position.constructor,eye=world(side*2.635,1.53,5.97),target=world(side*2.635,1.53,3.4)
   const hit=aimBay46({origin:eye,direction:target.clone().sub(eye).normalize()})
   check(hit?.kind===(books?'dumpling46':'machine46'),'aim '+[i,j,side,hit?.kind])
   if(seen.has(books))continue
   seen.add(books)
   const group=new Gn()
   HK137.draw(p,group,[],a*8,b*8,{Mesh:ot,Plane:Gt,Box:vn,Material:Ft,Texture:hkTexture812})
   check(group.getObjectByName(books?'sign46':'vending46')&&group.getObjectByName('press32'),'model')
   await new Promise(r=>setTimeout(r,750))
   kt.position.copy(eye);kt.lookAt(target);kt.updateMatrixWorld()
   Ro.render(group,kt);ctx.drawImage(Ro.domElement,Ro.domElement.width*.25,0,Ro.domElement.width*.5,Ro.domElement.height,books?600:0,0,600,680)
  }
 }
 check(seen.size===2,'both')
 ev({kind:'dumpling46'})
 const click=s=>{finish055?.();const b=[...document.querySelectorAll('button')].find(b=>b.textContent.includes(s));check(b,'missing '+s);b.click()}
 click('Commander');click('Panier de six');click('Acheter · Panier')
 check(wallet144(h).balance===492,'payment '+wallet144(h).balance)
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,350));return 'OK HK46'
}
