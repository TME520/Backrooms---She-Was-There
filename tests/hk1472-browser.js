window.probe72=async()=>{
 await sellers72.load()
 rt('play')
 override617=5;h.city216={};h.moods={};h.x=400;h.z=-800
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  const key=(50+i)+','+(-100+j);h.city216[key]=[i,j];h.moods[key]=5
 }
 for(const [x,z] of [[0,0],[-2,0],[2,0],[0,-2],[0,2]])F1(50+x,-100+z)
 const shop=new pi.constructor()
 cashier613(shop,5.44,-2.85)
 await new Promise(r=>setTimeout(r,400))
 const stores=[]
 pi.traverse(o=>{if(o.userData.seller72)stores.push(o)})
 console.log('SHOP72',stores.map(s=>s.userData.seller72.name).join(','),shop.children[0].userData.seller72.name)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=900
 const ctx=cv.getContext('2d')
 let k=0
 for(let id=0;id<6;id++){
 const o=stores.find(a=>a.userData.seller72.name.endsWith(' '+id))
 if(!o)continue
 const q=kt.position.clone().set(0,1.48,1.72)
 kt.position.copy(o.localToWorld(q));kt.lookAt(o.localToWorld(q.set(0,1.34,0)))
 Ro.render(pi,kt)
 const b=Ro.domElement
 ctx.drawImage(b,0,0,b.width,b.height,k%2*600,Math.floor(k/2)*300,600,300)
 k++
 }
 return cv.toDataURL('image/png').split(',')[1]
}
