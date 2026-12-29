window.check065=async()=>{
 const check=(v,m)=>{if(!v)throw Error(m)}
 rt('play')
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 const scene=new pi.constructor();scene.background=pi.background?.isColor?pi.background.clone():null
 const camera=kt.clone();camera.aspect=1200/680;camera.fov=23;camera.position.set(0,1.29,7);camera.lookAt(0,.96,0);camera.updateProjectionMatrix()
 const faces=new Set(),hair=new Set(),actors=[]
 let max=0
 for(let i=0;i<240;i++){
  const p=HK66.profile((i+.34)/241,i%12)
  faces.add(p.face);hair.add(p.style)
  const o=HK66.make(p)
  max=Math.max(max,o.geometry.attributes.position.count/3)
  if(i<12){
   actors.push(o);scene.add(o)
   o.position.set((i%6-2.5)*.76,0,0)
  }else{o.geometry.dispose();o.material.dispose()}
 }
 check(faces.size===16&&hair.size===12&&max<=2500,'variants '+max)
 await new Promise(done=>setTimeout(done,600));for(let j=0;j<2;j++){
  actors.forEach((o,i)=>o.visible=Math.floor(i/6)===j)
  Ro.render(scene,camera);ctx.drawImage(Ro.domElement,j*600,0,600,340)
 }
 check(actors.every(o=>o.material.map===actors[0].material.map),'atlas')
 override617=5;h.city216={};h.moods={};h.x=400;h.z=-800
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  const key=(50+i)+','+(-100+j);h.city216[key]=[i,j];h.moods[key]=5
 }
 for(const [x,z] of [[0,0],[-2,0],[2,0],[0,-2],[0,2]])F1(50+x,-100+z)
 const vendors=[];pi.traverse(o=>{if(o.userData.profile66?.vendor>=0)vendors.push(o)})
 check(vendors.length>=5,'vendors '+vendors.length)
 await new Promise(done=>setTimeout(done,350))
 for(const [k,x,z] of [[0,0,0],[1,2,0]]){
  kt.position.set(400+x*8+.04,1.56,-800+z*8+.31);kt.lookAt(400+x*8,1.34,-800+z*8-1.78)
  Ro.render(pi,kt);ctx.drawImage(Ro.domElement,k*600,340,600,340)
 }
 for(const o of vendors)check(o.geometry.attributes.position.count/3<=2500,"vendor triangles "+o.geometry.attributes.position.count/3)
 const shots=[...vendors.sort((a,b)=>a.userData.profile66.vendor-b.userData.profile66.vendor).slice(0,5),actors[3],actors[4],vendors.find(o=>o.userData.profile66.vendor===2)]
 for(let k=0;k<8;k++){
  const o=shots[k];scene.add(o);scene.children.forEach(v=>v.visible=v===o)
  o.position.set(0,0,0);o.rotation.y=k===7?.65:.12
  const y=o.scale.y*1.515
  camera.position.set(0,y,1.16);camera.lookAt(0,y,0)
  Ro.render(scene,camera)
  const b=Ro.domElement,w=b.height*300/340
  ctx.drawImage(b,(b.width-w)/2,0,w,b.height,(k%4)*300,Math.floor(k/4)*340,300,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(done=>setTimeout(done,350));return 'OK HK70 '+max
}
