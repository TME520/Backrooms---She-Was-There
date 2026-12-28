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
 const key='50,-100',home=h.lease145=flat145(49,-101,2,1)
 h.other145=[];h.jobs17={paid:{}};h.furnished44={};h.clean43={'49,-101,1,-1':true}
 check(hire44(key)&&!hire44(key)&&work17(h,key,'accept'),'offer')
 let j=h.jobs17.active,initial=wallet144(h).balance
 check(j.sites[0].id==='49,-101,1,-1'&&new Set(j.sites.map(a=>a.i+','+a.j)).size===3&&!pay44(home),'priority')
 rt('play')
 for(const a of j.sites){
  for(let i=0;i<9;i++){
   delete h.inside145;release145()
   const t=targets44(j).find(t=>t.flat43.id===a.id)
   h.x=t.x;h.z=t.z;h.rise216=a.floor*3.2
   landingView148();pi.updateMatrixWorld(true)
   const r=landing148.find(o=>o.id===a.id)
   check(r?.box44.visible,'delivery '+i)
   const pt=r.box44.localToWorld(new z(0,.55,0))
   kt.position.copy(r.scene.localToWorld(new z(-.64*a.side,1.56,a.d+.92)));kt.lookAt(pt);kt.updateMatrixWorld()
   Hn.setFromCamera({x:0,y:0},kt)
   const n=boxAim44()
   check(n&&ev(n)&&j.carry.i===i,'take '+i)
   if(i===1){
    activate40(paused36(h.jobs17,key,'press'))
    check(!pending44(a)&&!kit44(a,r),'inactive')
    h.jobs17=JSON.parse(JSON.stringify(h.jobs17))
    activate40(paused36(h.jobs17,key,'fit'));j=h.jobs17.active
    check(j.carry.id===a.id&&j.carry.i===1&&j.done.includes(a.id+'/0'),'resume')
   }
   h.inside145=a;landingView148()
   const room=room145(a)
   check(room.parts44[i].nodes.every(o=>!o.visible),'hidden '+i)
   const targets=[[.65,.46,-1.17],[.79,.76,1.22],[.79,.46,.54],[.79,1.92,1.21],[.94,1.7,.38],[-.04,.01,.69],[.12,1.62,-2.3],[.1,1.65,-1.2],[.83,.89,1.385]]
   const [x,y,v]=targets[i]
   a.x=(i===0||i===6||i===7?.12:-.19)*a.side;a.z=i===5?1.72:i===7?-.23:i===6?-.21:i===0?.44:.83
   kt.position.set(a.x,1.56,a.z);kt.lookAt(x*a.side,y,v);kt.updateMatrixWorld()
   const hit=aim145()
   check(hit?.kind==='place44','aim '+i+' '+hit?.kind)
   if(j.sites[0].id===a.id&&[0,3,8].includes(i)){
    await new Promise(resolve=>setTimeout(resolve,320))
    Ro.render(room.scene,kt);carry44();ctx.drawImage(Ro.domElement,[0,3,8].indexOf(i)%2*600,i===8?340:0,600,340)
   }
   window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE'}));build44(1.9)
   check(j.carry&&press44,'hold '+i)
   build44(.11);window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyE'}))
   check(!j.carry&&j.done.includes(a.id+'/'+i),'installed '+i)
  }
  const done=room145(a)
  check(h.furnished44[a.id]&&done.parts44.every(p=>p.nodes.some(o=>o.visible)),'finished')
  if(j.sites[0].id===a.id){
   kt.position.set(-.45*a.side,1.58,2.11);kt.lookAt(.47*a.side,1.1,.1);Ro.render(done.scene,kt);ctx.drawImage(Ro.domElement,600,340,600,340)
  }
 }
 h.inside145=home
 check(pay44(home)&&!pay44(home)&&wallet144(h).balance===initial+150,'pay')
 h.furnished44=JSON.parse(JSON.stringify(h.furnished44))
 release145()
 for(const a of j.sites)check(room145(a).parts44.every(p=>p.nodes.some(o=>o.visible)),'persistence')
 h.day17=(h.day17||0)+1
 check(offer44(key).sites.every(a=>!h.furnished44[a.id]),'permanent')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,350));return 'OK HK44'
}
