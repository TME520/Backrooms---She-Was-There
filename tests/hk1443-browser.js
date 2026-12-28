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
 h.other145=[];h.clean43={};h.jobs17={paid:{}}
 check(hire43(key)&&!hire43(key)&&work17(h,key,'accept'),'offer')
 const job=h.jobs17.active,initial=wallet144(h).balance
 check(!!pickup1430()?.flat43,"guidance");h.noGuide31=true;check(!pickup1430(),"disable");h.noGuide31=false
 check(new Set(job.sites.map(a=>a.i+','+a.j)).size===3&&!pay43(home),'sites')
 rt('play')
 for(const a of job.sites){
  h.inside145=a
  const r=room145(a)
  await new Promise(resolve=>setTimeout(resolve,420));const list=sync43(a,r)
  check(list.length===4,'tasks')
  for(const o of list){
   const i=o.userData.cleanIndex
   kt.position.set(a.side*[0,0,.48,-.45][i],1.56,[.55,.88,1.45,-1.35][i])
   kt.lookAt(o.position);kt.updateMatrixWorld()
   const n=aim145()
   check(n?.kind==='clean43'&&n.i===i,'aim '+i+' '+n?.kind)
   if(job.sites[0]===a){
    Ro.render(r.scene,kt)
    ctx.drawImage(Ro.domElement,i%2*600,Math.floor(i/2)*340,600,340)
   }
   window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE'}))
   scrub43(1.8);check(o.visible&&hold43,'hold')
   window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyE'}))
   scrub43(.3);check(o.visible,'release')
   window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE'}))
   scrub43(2);check(!o.visible,'clean')
   window.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyE'}))
  }
 }
 check(job.done.length===12&&targets43(job).length===1,'return')
 h.inside145=home
 check(pay43(home)&&!pay43(home)&&wallet144(h).balance===initial+75,'pay')
 h.day17=(h.day17||0)+1
 h.clean43=JSON.parse(JSON.stringify(h.clean43))
 check(offer43(key).sites.every(a=>!h.clean43[a.id]),'permanent')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,350));return 'OK HK43'
}
