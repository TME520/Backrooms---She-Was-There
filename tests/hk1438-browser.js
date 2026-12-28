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
 const w=prepare04(true)
 const check=(v,m)=>{if(!v)throw Error(m)}
 h.flash=h.lit=true;h.eternal04=false;h.rise216=-15;rt('play')
 const p=h.deep04={x:0,z:14.45,y:0,eye:0,bx:49,bz:-101,turn:1}
 delete h.gate38
 let gate,other,count=0
 for(let i=0;i<16;i++){
  p.x=0;p.z=14.45
  const open=gate38(p)
  if(open){gate={...p};count++}else other={...p}
  check((caveAction04()==='candle04')===open,'pickup')
  check((w.walk(.83,2.95,0,open)!==null)===open,'gate')
  check(w.walk(-.8,2.95,0,open)!==null,'return stair')
  if(!open)check(!rewardAction04('candle04'),'guard')
  deepPose04(p);draw04()
  check(w.scene.children.find(o=>o.name==='stone38').visible===!open,'wall')
  p.x=32;p.z=mineZ37(32);cross37(p)
 }
 check(count===1,'unique')
 for(let k=0;k<4;k++){
  Object.assign(p,k===0||k===2?other:gate)
  p.x=k<2?.18:0;p.z=k<2?5.4:11.6
  h.yaw=p.turn*Math.PI/2+(k<2?0:Math.PI);h.pitch=k<2?-.15:-.2
  deepPose04(p);draw04();await new Promise(r=>setTimeout(r,300));draw04()
  ctx.drawImage(Ro.domElement,k%2*600,Math.floor(k/2)*340,600,340)
 }
 p.z=14.45;check(rewardAction04('candle04')&&h.eternal04,'take')
 check(!caveAction04()&&!rewardAction04('candle04'),'duplicate')
 delete h.gate38;Object.assign(p,other,{y:-4.2,z:-7})
 check(gate38(p),'legacy')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK gate38'
};
