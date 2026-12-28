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
 h.gate38=p.bx+','+p.bz
 check(caveAction04()==='candle04','initial')
 rewardAction04('candle04')
 check(!caveAction04()&&h.eternal04,'taken')
 for(let i=0;i<16;i++){
  p.x=32;p.z=mineZ37(32);cross37(p)
  p.x=0;p.z=14.45;check(!caveAction04(),'duplicate')
 }
 check(p.bx===49&&p.bz===-101,'ring')
 for(let x=1.3;x<32;x+=.05)for(const q of [-1,1])check(w.walk(x*q,mineZ37(q*x),0)===0,'blocked '+x)
 p.x=14.6;p.z=14.45;mineStep37(p,.02);check(p.fall37,'fall')
 for(let k=0;k<55;k++)mineStep37(p,.02)
 check(!p.fall37&&p.x<14,'recovery')
 p.x=14.27;window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));check(jump217.speed>0,'keyboard');Jt.clear()
 for(let k=0;k<48;k++){p.x+=.04;mineStep37(p,.02);check(!p.fall37,'jump')}
 check(p.x>15.5&&!jump217.lift,'landing')
 p.x=15.79;window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));check(jump217.speed>0,'reverse');Jt.clear()
 for(let k=0;k<48;k++){p.x-=.04;mineStep37(p,.02);check(!p.fall37,'reverse jump')}
 check(p.x<14.5&&!jump217.lift,'reverse landing')
 h.deep057={entry:h.steps-1000};humanity057();check(h.deep057.humanity===91,'humanity');delete h.deep057
 for(let k=0;k<2;k++){
  p.x=k?10.1:4;p.z=mineZ37(p.x)+(k?0:1.28)
  h.lit=true;h.yaw=p.turn*Math.PI/2-Math.PI/2+(k?0:.35);h.pitch=.13
  deepPose04(p);draw04();await new Promise(r=>setTimeout(r,250));draw04()
  ctx.drawImage(Ro.domElement,k*600,340,600,340)
 }
 delete h.deep04;h.rise216=0
 for(const side of [-1,1]){
  const a=h.lease145=h.inside145=flat145(49,-101,2,side),r=room145(a)
  h.devices40={[a.id]:{tv145:true,kTap145:true}}
  effects40(r,performance.now())
  const crt=r.fx40.find(o=>o.userData.fx40==='tv145')
  check(crt.visible&&crt.geometry.attributes.position.count===486,'screen')
  await new Promise(r=>setTimeout(r,400))
  const span=1.68/(3+(a.plan>>1))
  for(const k of [0,1]){
   const z=k?1.21:side<0?-.69+span/2:.99-span/2
   kt.position.set(side*(k?.19:-.26),k?1.65:1.42,z+.13)
   kt.lookAt(side*(k?.75:-.87),k?1.91:.98,z)
   Ro.render(r.scene,kt)
   ctx.drawImage(Ro.domElement,k*600,0,600,340)
  }
 }
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK HK41'
}
