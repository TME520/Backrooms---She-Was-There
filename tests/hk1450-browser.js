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
 for(const [i,j] of [[-3,-3],[-1,1],[3,3],[1,1]]){
  const p=cityProfile216(50+i,-100+j,[i,j]),group=new Gn()
  turns.add(p.turn)
  HK137.draw(p,group,[],0,0,{Mesh:ot,Plane:Gt,Box:vn,Material:Ft,Texture:hkTexture812})
  const panes=group.children.filter(o=>o.name==='rear50')
  check(!group.getObjectByName('tower elevation')&&panes.length===p.floors*2,'count')
  group.updateMatrixWorld(true)
  for(const side of [-1,1])for(let n=1;n<=p.floors;n++){
   const a=flat145(p.bx,p.bz,n,side)
   const point=(x,y,z)=>new kt.position.constructor(x,y,z).applyAxisAngle(new kt.position.constructor(0,1,0),p.turn*Math.PI/2)
   const pos=point(side*(2.75+.58),n*3.2+1.73,-1.33-a.d-.016)
   check(panes.some(o=>o.position.distanceTo(pos)<.001),'alignment')
   const dir=point(0,0,-1)
   Hn.set(pos.clone().addScaledVector(dir,-1),dir)
   check(!Hn.intersectObject(group,true).some(hit=>hit.distance<2),'inside blocked')
   Hn.set(pos.clone().addScaledVector(dir,1),dir.negate())
   check(Hn.intersectObject(group,true)[0]?.object.name==='rear50','outside')
  }
  if(p.turn===0){
   await new Promise(r=>setTimeout(r,650))
   kt.position.set(-6,6,-11);kt.lookAt(0,6,0);kt.updateMatrixWorld()
   Ro.render(group,kt);ctx.drawImage(Ro.domElement,0,0,1200,680)
  }
 }
 check(turns.size===4,'turns')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,350));return 'OK HK50'
}
