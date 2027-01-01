// Midnight Courier — Kowloon, 1989. Logical coordinates are CRT pixels.
globalThis.Midnight184=(()=>{
 const today='13/04/1990',cat=['CAT',12490,'12/04/1990']
 function board(save){
  return save.arcade184??=[cat,...['MEI','WAI','LIN','LEE','KIT','MAN','YIN','SAM','CHU'].map((name,i)=>[name,9000-i*1000,today])]
 }
 function submit(save,id,score){
  const rows=board(save)
  if(!/^[A-Z]{3}$/.test(id)||id==='CAT'||score<=rows[9][1])return false
  rows.push([id,score,today]);rows.sort((a,b)=>b[1]-a[1]);rows.length=10
  return true
 }
 function race(demo=false){
  return {demo,x:160,y:185,life:3,score:0,time:75,age:0,road:0,spawn:0,items:[],silver:0,count:0,done:false}
 }
 function tick(r,dt,k,fx){
  if(r.done)return
  r.age+=dt;r.time=Math.max(0,r.time-dt);r.silver=Math.max(0,r.silver-dt)
  const speed=92+Math.min(85,r.age*1.45),move=dt*speed
  r.road+=move;r.score+=dt*22
  if((r.spawn-=move)<=0){
   const i=r.count++,drop=i%3===2
   r.items.push({x:drop?(i%2?88:232):88+36*Math.floor(Math.random()*5),y:-18,drop,cone:!drop&&i%3===1})
   r.spawn=112
  }
  const next=r.items.find(o=>o.y<r.y+6)
  const dx=r.demo?(next?Math.sign((next.drop?next.x:next.x<160?195:125)-r.x):0):+k.has('R')-k.has('L')
  r.x=Math.max(80,Math.min(240,r.x+dx*dt*177))
  r.y=Math.max(74,Math.min(216,r.y+(+k.has('D')-k.has('U'))*dt*140))
  for(const o of r.items){
   o.y+=move
   if(Math.abs(o.y-r.y)<(o.cone?15:21)&&Math.abs(o.x-r.x)<(o.drop?20:13)){
    if(o.drop){r.score+=1100;r.time+=1;fx(1);o.y=300}
    else if(!r.silver){r.life--;r.silver=1.5;fx(2);o.y=300}
   }
  }
  r.items=r.items.filter(o=>o.y<260)
  r.done=r.life<=0||!r.time
 }
 function screen(){
  const c=document.createElement('canvas');c.width=320;c.height=240
  return c
 }
 function draw(c,r,rows,mode,id=''){
  const g=c.getContext('2d'),a='#63fff0',p='#ff457d',y='#ffdc75',dark='#100e24'
  const box=(x,z,w,h,col)=>{g.fillStyle=col;g.fillRect(x|0,z|0,w,h)}
  const txt=(str,x,z,col,size=10)=>{g.font='bold '+size+'px monospace';g.textAlign='center';g.fillStyle=col;g.fillText(str,x,z)}
  box(0,0,320,240,dark);box(66,0,188,240,'#272841')
  for(let i=0;i<6;i++)for(const x of [0,256]){
   const z=(i*54+r.road)%324-54
   box(x,z,64,51,'#392552')
   for(let j=0;j<6;j++)box(x+4+j*10,z+5,6,9,j%3?'#87608c':y)
   box(x+3,z+20,58,22,dark);txt(['JADE','TAXI','TEA','88','VIDEO','CAFE'][i],x+32,z+36,i%2?p:a,13)
   box(x?252:65,z,3,51,i%2?p:a)
   box(x?245:69,z,5,43,i%2?'#623055':'#275562')
  }
  for(let x=106;x<=214;x+=36)for(let i=0;i<10;i++)box(x,(i*28+r.road)%280-24,1,14,'#74738a')
  for(const {x,y:z,drop,cone} of r.items){
   if(drop){
    box(x-16,z-14,32,28,a);box(x-14,z-12,28,24,dark);box(x-8,z-7,16,14,y);box(x-2,z-7,4,14,'#c27042')
    txt('+1s',x,z-17,a)
   }else if(cone){
    for(let j=0;j<6;j++)box(x-j-1,z-7+2*j,2*j+2,2,j===3?'white':'#ff692f')
    box(x-8,z+5,16,3,y)
   }else{
    box(x-9,z-16,18,32,p);box(x-7,z-8,14,6,dark);box(x-7,z+5,14,5,dark)
    for(const u of [-8,4])box(x+u,z+13,4,3,y)
   }
  }
  if(!(r.silver&&Math.floor(r.age*12)%2)){
   const {x,y:z}=r
   box(x-3,z-14,6,30,dark);box(x-5,z-10,10,21,a);box(x-9,z-7,18,3,'white')
   box(x-4,z-8,8,8,'#35458d');box(x-4,z+1,8,8,y);box(x-2,z+10,4,3,p)
  }
  for(let i=0;i<75;i++)box(i*71%320,(i*53+r.age*362)%240,1,7,'#bccfff66')
  box(0,0,320,20,dark);txt('HK  '+Math.floor(r.score).toString().padStart(6,'0')+'     '+Math.ceil(r.time)+'s     MOTO x'+r.life,160,14,y,12)
  if(mode==='demo'&&r.age%12>=6){
   box(38,24,244,210,dark);txt('KOWLOON  /  TOP 10',160,43,a,14)
   rows.forEach(([n,v,d],i)=>txt(n+'   '+String(v).padStart(6)+'   '+d,160,62+i*15,n==='CAT'?y:'white',12))
   if(!rows.some(row=>row[0]==='CAT'))txt('CAT   012490   12/04/1990',160,221,p)
  }else if(mode!=='play'){
   box(18,70,284,102,dark)
   txt(mode==='demo'?'MIDNIGHT COURIER':mode==='pause'?'PAUSE':'FIN DE COURSE',160,101,p,23)
   txt(mode==='demo'?'KOWLOON   •   1 HK$':mode==='name'?'INITIALES   '+id.padEnd(3,'_'):mode==='pause'?'P   REPRENDRE':'ENTRÉE   REJOUER   1 HK$',160,129,a,14)
   txt(mode==='name'?'ENTRÉE POUR VALIDER':'CAT   012490   12/04/1990',160,156,y,12)
  }
  for(let i=0;i<240;i+=2)box(0,i,320,1,'#05041733')
 }
 function demo(save){
  const c=screen(),keys=new Set()
  let last=0,r=race(true)
  return {c,frame(now){
   if(last&&now-last<80)return false
   let dt=Math.min(.12,(now-last)/1000);last=now
   if(r.done||r.age>=12)r=race(true)
   while(dt>0){tick(r,Math.min(dt,.016),keys,()=>{});dt-=.016}
   draw(c,r,board(save),'demo');return true
  }}
 }
 function open(save,wallet,commit,exit,beep){
  const dlg=document.createElement('dialog'),c=screen(),keys=new Set()
  let r,mode,id,last=0,raf,beat=0
  dlg.style.cssText='background:#110f22;color:#83fff0;padding:14px;text-align:center;border:3px solid #fc5186;font: bold 14px monospace'
  c.style.cssText='display:block;width:min(91vw,102vh);image-rendering:pixelated;border-radius:6% / 4%;margin:10px auto'
  const info=document.createElement('div')
  dlg.append('M I D N I G H T   •   C O U R I E R',c,info)
  function start(){
   if(!(wallet.balance>=1)){info.textContent='Crédit insuffisant · Échap pour sortir';return}
   wallet.balance--;commit();mode='play';id='';beat=0;r=race()
   info.textContent='Flèches / ZQSD · Vise les colis turquoise · P pause · Échap quitter'
  }
  function pause(){keys.clear();if(mode==='play')mode='pause'}
  function key(e){
   e.stopPropagation();e.preventDefault()
   const dir={KeyW:'U',KeyZ:'U',KeyS:'D',KeyQ:'L',KeyA:'L',KeyD:'R',ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.code]
   if(e.type==='keyup'){keys.delete(dir);return}
   if(e.repeat)return
   if(e.key==='Escape')return dlg.close()
   if(mode==='name'){
    if(e.key==='Backspace')id=id.slice(0,-1)
    else if(/^[a-z]$/i.test(e.key)&&id.length<3)id+=e.key.toUpperCase()
    if(id==='CAT'){id='';info.textContent='CAT est réservé · Choisis trois autres lettres'}
    if(e.key==='Enter'&&submit(save,id,Math.floor(r.score))){commit();mode='end';info.textContent='Classement • '+(board(save).findIndex(row=>row[0]===id&&row[1]===Math.floor(r.score))+1)+' / 10'}
   }else if(mode==='end'){if(e.key==='Enter')start()}
   else if(e.code==='KeyP'){if(mode==='pause')mode='play';else pause()}
   else if(dir)keys.add(dir)
  }
  function frame(now){
   let dt=last?Math.min(.1,(now-last)/1000):0;last=now
   if(mode==='play'){
    while(dt>0){tick(r,Math.min(dt,.016),keys,i=>beep(i===1?980:112,i===1?1470:42,.065,.19));dt-=.016}
    // Original eight-step bass pulse and syncopated lead via the game's Ht synth.
    if(r.age>=beat*.15){
     const n=[0,7,12,15,5,12,19,12,3,10,15,22,10,7,14,2][beat%16]
     const f=110*2**(n/12);beep(f,f,.022,.12);beat++
    }
    if(r.done){keys.clear();mode=Math.floor(r.score)>board(save)[9][1]?'name':'end'}
   }
   draw(c,r,board(save),mode,id);raf=requestAnimationFrame(frame)
  }
  dlg.onkeydown=dlg.onkeyup=key;dlg.oncancel=e=>e.preventDefault()
  dlg.onclose=()=>{cancelAnimationFrame(raf);window.removeEventListener('blur',pause);dlg.remove();exit()}
  window.addEventListener('blur',pause);document.body.append(dlg);dlg.showModal();start();frame(performance.now())
 }
 return {board,submit,race,tick,open,demo}
})()
