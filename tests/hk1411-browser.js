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
 for(let i=-4;i<=-1;i++)for(let j=-2;j<=0;j++)F1(50+i,-100+j)
 const p=Et(49,-101)
 const theta=p.turn*Math.PI/2,c=Math.cos(theta),d=Math.sin(theta)
 function world(x,z){return [392+c*x+d*z,-808-d*x+c*z]}
 for(const k of [2,3,0,1]){
  const side=k%2?1:-1,a=flat145(49,-101,2,side)
  let draw
  if(k<2){
   release145();delete h.inside145
   const [x,z]=world(side*.15,3.31),[u,v]=world(side*1.69,.92)
   h.x=x;h.z=z;h.rise216=6.4
   kt.position.set(x,7.94,z);kt.lookAt(u,7.85,v)
   landingView148()
   if(!landing148.every(r=>r.panels[2].scale.x===(r.id.endsWith(',1')?.51:.132)))throw Error('landing state')
   draw=()=>Ro.render(pi,kt)
  }else{
   h.inside145=a;landingView148()
   const r=room145(a)
   for(const wall of r.hits.filter(o=>o.userData.side146)){const left=2.75+side*wall.position.x-wall.geometry.parameters.width/2;if(left<=1.64)throw Error("stair overlap")}
   if(!walk145(a,-.66*side,1.81))throw Error('entrance')
   for(let z=1.8;z>=-1.4;z-=.02)if(!walk145(a,-.26*side,z))throw Error("bath route "+z)
   function target(x,y,z,u,v,w,kind){kt.position.set(x*side,y,z);kt.lookAt(u*side,v,w);kt.updateMatrixWorld();if(aim145()?.kind!==kind)throw Error(kind+" "+JSON.stringify(aim145()))}
   target(-.66,1.55,1.81,-.66,1.4,2.46,"exit145")
   target(-.1,1.55,1.81,.92,1.45,1.99,"phone145")
   target(-.1,1.55,.65,.79,.45,.54,"chair145")
   target(.56,1.55,-.11,.58,.45,-1.32,"bed145")
   if(walk145(a,.67*side,-1.32)||!walk145(a,.02*side,-.42))throw Error("bed footprint")
   target(.56,1.55,-.14,.151,1.62,-2.30,"curtain145")
   target(.14,1.55,1.28,-.07,1.56,2.28,'landingCurtain145')
   ev(aim145())
   if(!h.curtains147[a.id+':landing']||h.curtains147[a.id])throw Error('independence')
   if(k===2)ev(aim145())
   if(!!h.curtains147[a.id+':landing']!==(k===3))throw Error('toggle')
   kt.rotation.order='YXZ'
   kt.position.set(-.12*side,1.51,.31);kt.lookAt(.58*side,.63,-1.37)
   h.yaw=kt.rotation.y;h.pitch=kt.rotation.x
   draw=()=>draw146(a,r)
  }
  kt.updateMatrixWorld();draw();await new Promise(q=>setTimeout(q,500));draw()
  ctx.drawImage(Ro.domElement,k%2*600,Math.floor(k/2)*340,600,340)
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK HK windows'
};
