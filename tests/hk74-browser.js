window.probe74=async()=>{
 try{
 await sellers72.load();rt('play')
 override617=5;h.city216={};h.moods={};h.x=400;h.z=-800
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  const key=(50+i)+','+(-100+j);h.city216[key]=[i,j];h.moods[key]=5
 }
 for(const [x,z] of [[0,0],[-2,0],[2,0],[0,-2],[0,2]])F1(50+x,-100+z)
 crowd65.frame(performance.now())
 await new Promise(resolve=>setTimeout(resolve,300))
 const state=crowd65.state;if(!state.city.live)Object.assign(state.city,streets65(50,-100),{live:true})
 const list=state.people;list.length=0
 for(let id=0;id<3;id++)list.push({look74:hk74.profile(id),id,x:402.4+id*.6,z:-801-id*.83,phase:1.4*id,angle:0,stride:1,wait:0,from:{x:403,z:-803},node:state.city.nodes.find(q=>q.x===403&&q.z===-797),speed:1.1,seed:id*.43})
 kt.position.set(403,1.35,-798.6);kt.lookAt(403,1,-801)
 crowd65.frame(performance.now()+100)
 console.log('ACTORS',crowd65.report(),crowd65.state.mesh.children.length)
 Ro.render(pi,kt)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680;cv.getContext('2d').drawImage(Ro.domElement,0,0,1200,680)
 return cv.toDataURL('image/png').split(',')[1]
 }catch(e){console.error(e.stack);throw e}
}
