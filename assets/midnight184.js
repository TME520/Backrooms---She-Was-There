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
   r.items.push({x:drop?(i%2?88:232):88+36*Math.floor((r.random||Math.random)()*5),y:-18,drop,cone:!drop&&i%3===1})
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
 const ink='#090b21',ice='#6effee',gold='#ffe089',pink='#ff446d'
 function paint(c){
  const g=c.getContext('2d')
  g.imageSmoothingEnabled=false
  function b(x,y,w,h,k){g.fillStyle=k;g.fillRect(Math.floor(x),Math.floor(y),w,h)}
  function t(str,x,y,k,size=10,font='bold monospace'){
   g.font=font.replace(' ', ' '+size+'px ');g.textAlign='center';g.fillStyle=k;g.fillText(str,x,y)
  }
  function disk(x,y,r,k){
   for(let i=-r;i<=r;i++){const w=Math.round(Math.sqrt(r*r-i*i));b(x-w,y+i,w*2+1,1,k)}
  }
  function line(x,y,X,Y,w,k){
   const n=Math.max(Math.abs(X-x),Math.abs(Y-y),1)
   for(let i=0;i<=n;i++)b(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,k)
  }
  return {g,b,t,disk,line}
 }
 // Build the static pixel layers once. No texture reads or image downloads in the frame loop.
 function artwork(){
  if(artwork.data)return artwork.data
  const city=screen(),road=screen(),{b,t,disk,line,g}=paint(city)
  let seed=186
  const rnd=n=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296*n)|0
  const sky=['#111035','#201557','#382065','#572076','#882a80','#b43373','#ea505e','#ff875b','#ffb05b']
  b(0,0,320,240,ink)
  for(let i=0;i<9;i++)b(0,i*16,320,16,sky[i])
  for(let i=0;i<86;i++)b(rnd(320),rnd(94),1+rnd(2),1,'#fffbcd')
  disk(231,115,39,'#ffdd80')
  for(let i=0;i<7;i++)b(190,107+i*6,84,1+(i>>1),sky[6+Math.min(2,i>>1)])
  for(let layer=0;layer<3;layer++){
   for(let x=-4;x<320;){
    const w=8+rnd(18),y=90+layer*14+rnd(35),k=['#773575','#38265c','#151634'][layer]
    b(x,y,w,162-y,k);b(x+3,y-4,w-7,4,k)
    if(rnd(3)===0){b(x+4,y-16,1,13,k);b(x+4,y-16,1,1,pink)}
    for(let u=2;u<w-2;u+=4)for(let v=y+3;v<158;v+=5)if(rnd(3))b(x+u,v,2,2,[gold,'#fb7199','#7190d5',ice][rnd(4)])
    x+=w+1
   }
  }
  b(0,162,320,32,'#373363')
  for(let i=0;i<240;i++)b(rnd(320),163+rnd(31),rnd(18),1,['#8375af','#466098','#dc517e',ink][rnd(4)])
  for(const x of [100,205]){
   disk(x,164,26,ink);disk(x,164,20,'#566599');disk(x,164,18,ice);disk(x,164,16,ink)
   for(let i=0;i<6;i++)line(x,164,x+Math.round(14*Math.cos(i*1.047)),164+Math.round(14*Math.sin(i*1.047)),2,'#777fa1')
   disk(x,164,7,'#9eabc4');disk(x,164,4,ink)
  }
  const red='#da214b',wine='#70183f',hi='#ff8d69',blue='#2779ac'
  line(200,161,182,114,5,'#dbbc82');line(98,162,151,145,6,'#7f90a8')
  line(83,122,144,149,15,ink);line(80,120,139,144,10,red)
  line(130,150,176,123,17,wine);line(136,145,174,119,12,red)
  line(129,164,174,159,8,red);line(156,161,190,128,10,red)
  line(160,123,186,110,12,ink);line(174,118,204,129,12,red)
  line(180,117,207,127,3,hi);line(207,130,217,131,5,'#ffffd2')
  for(let i=0;i<9;i++)b(216+i*12,130-i,12,7+2*i,'#ffffa420')
  line(76,120,117,134,3,hi);b(76,126,15,4,gold);b(18,127,58,2,pink)
  line(108,163,137,159,7,'#b5cad6');line(108,167,137,163,4,'#515071')
  b(81,99,30,22,ink);b(83,101,26,17,'#e18937');b(83,101,26,4,gold);b(94,101,5,16,'#fff2ae')
  line(121,125,148,102,16,ink);line(123,122,147,101,11,blue);line(120,123,146,100,4,ice)
  line(148,105,164,122,8,blue);line(164,122,185,115,5,ice)
  line(126,129,153,135,10,ink);line(150,134,131,155,9,ink);line(149,135,131,155,3,'#56508c')
  disk(161,96,15,ink);disk(161,96,13,red);disk(159,94,10,hi)
  b(156,93,20,10,ink);b(159,94,16,3,ice);b(149,94,6,6,wine)
  line(143,103,106,92,4,pink);line(106,92,73,97,3,red)
  // Hand-stacked chrome lettering.
  g.save();g.transform(1,0,-.18,1,8,0)
  for(const [word,y,size] of [['MIDNIGHT',39,37],['COURIER',76,46]]){
   g.font='900 '+size+'px sans-serif';g.textAlign='center';g.lineJoin='round'
   g.lineWidth=6;g.strokeStyle=ink;g.strokeText(word,160,y+2)
   g.lineWidth=2;g.strokeStyle=pink;g.strokeText(word,160,y+2)
   const grad=g.createLinearGradient(0,y-size*.76,0,y)
   ;['#ffffff','#9affff','#548ade','#181343','#f777ac','#fff3c9'].forEach((k,i)=>grad.addColorStop([0,.35,.53,.54,.77,1][i],k))
   g.fillStyle=grad;g.fillText(word,160,y)
  }
  g.restore()
  b(0,192,320,2,pink);t('CAT   012490    •    12 APR 1990',160,231,ice,10)
  const {b:B,t:T}=paint(road)
  B(0,0,320,240,'#222241')
  for(let i=0;i<900;i++)B(70+rnd(180),rnd(240),1+rnd(3),1,['#303052','#191d37','#393457'][rnd(3)])
  for(let x=106;x<=214;x+=36)for(let i=0;i<240;i+=24)B(x,i,1,12,'#6d7090')
  for(const side of [0,1]){
   const x=side?258:0,edge=side?250:62
   B(edge,0,8,240,'#646180')
   for(let i=0;i<240;i+=8)B(edge,i,8,1,ink)
   for(let i=0;i<4;i++){
    const y=i*60,k=[pink,ice,gold,'#c58aff'][(i+side)%4]
    B(x,y,62,60,ink);B(x+2,y+1,58,56,'#423666')
    for(let j=0;j<7;j++){
     B(x+4+j*8,y+4,6,16,'#191932')
     if(rnd(3))B(x+5+j*8,y+6,4,10,k)
     B(x+4+j*8,y+44,6,10,j%2?k:'#77336e')
    }
    B(x+1,y+22,60,20,k);B(x+2,y+23,58,18,ink)
    T(['JADE','DIM SUM','VIDEO','TAXI','HOTEL','TEA','KTV','88'][i+side*4],x+31,y+36,k,12)
    B(side?249:69,y+12,2,35,k)
    for(let n=0;n<42;n++)B(side?247-rnd(10):72+rnd(10),y+rnd(60),1,rnd(10),k+'44')
   }
  }
  return artwork.data={city,road}
 }
 function draw(c,r,rows,mode,id=''){
  const {b,t,g,disk}=paint(c),{city,road}=artwork()
  if(mode==='title'||mode==='demo'&&r.age<4){
   g.drawImage(city,0,0)
   t('ENTRÉE   •   1 HK$',160,214,mode==='demo'?gold:ice,15)
  }else if(mode==='demo'&&r.age>=7){
   g.drawImage(city,0,0);b(22,10,276,228,'#090b21ef')
   t('KOWLOON   /   TOP 10',160,34,ice,16)
   rows.forEach(([n,v,d],i)=>t(n+'   '+String(v).padStart(6)+'   '+d,160,56+i*17,n==='CAT'?gold:'white',13))
   if(!rows.some(row=>row[0]==='CAT'))t('CAT   012490   12/04/1990',160,228,pink)
  }else{
   const offset=Math.floor(r.road)%240
   g.drawImage(road,0,offset);g.drawImage(road,0,offset-240)
   for(const {x,y,drop,cone} of r.items){
    if(drop){
     disk(x,y,16,'#18dace55');disk(x,y,14,ice);disk(x,y,12,ink)
     b(x-8,y-6,16,14,'#bf622a');b(x-8,y-7,16,5,gold);b(x-2,y-7,4,15,'#fff6be');t('+1s',x,y-17,ice)
    }else if(cone){
     b(x-8,y+4,16,5,ink);b(x-7,y+4,14,3,'#ff671f')
     for(let j=0;j<6;j++){b(x-j-1,y-7+2*j,2*j+2,2,j===3?'white':'#ff692f');b(x-j-1,y-7+2*j,2,2,gold)}
    }else{
     const k=x%8?pink:'#f5ad35'
     b(x-11,y-15,22,32,ink);b(x-9,y-17,18,34,k);b(x-8,y-16,16,2,'#ffecd9')
     b(x-8,y-10,16,20,'#211c3e');b(x-7,y-4,14,10,k);b(x-6,y-3,12,2,'#ffffff80')
     for(const side of [-1,1]){
      b(x+side*8-1,y-8,2,17,'#461337');b(x+side*6-2,y+13,5,3,'#ffffb2')
      b(x+side*6-2,y+17,5,17,'#fff1b933');b(x+side*6-2,y-16,5,2,pink)
     }
     b(x-6,y+7,10,2,'#5991ad');b(x-6,y-9,7,2,'#528bb1')
    }
   }
   if(!(r.silver&&Math.floor(r.age*12)%2)){
    const x=r.x,y=r.y
    for(let j=0;j<10;j++)b(x-5-j,y-16-j*4,11+j*2,4,'#caffff22')
    b(x-4,y-16,8,34,ink);b(x-3,y-16,6,3,'#ffffbb')
    for(const q of [-1,1]){
     b(x+q*6-2,y-5,4,17,ink);b(x+q*6-2,y-6,4,9,'#2187be')
     b(x+q*9-1,y-9,3,5,ice);b(x+q*5-1,y+10,2,5,'#b5d8ee')
     for(let j=0;j<5;j++)b(x+q*(6+j),y+14+(Math.floor(r.road)+j*3)%11,1,3,'#b5d8ee')
    }
    b(x-5,y-3,11,13,ice);disk(x,y-6,7,ink);disk(x,y-6,6,pink)
    b(x-4,y-10,8,2,'#fffad2');b(x-4,y-4,9,3,'#7c204f')
    b(x-5,y+4,11,8,'#c65a29');b(x-5,y+4,11,5,gold);b(x-1,y+4,3,7,'white')
    b(x-3,y+13,7,3,pink);b(x-3,y+16,7,10,'#ff34684d')
   }
   for(let i=0;i<67;i++)b(i*71%320,(i*53+r.age*362)%240,1,6,'#bccfff66')
   b(0,0,320,23,ink);b(0,22,320,1,pink)
   t('1P '+String(Math.floor(r.score)).padStart(6,'0'),54,16,ice,13)
   t(Math.ceil(r.time)+' s',160,17,r.time<10?pink:gold,16)
   t('MOTO × '+r.life,265,16,'white',12)
   if(mode!=='play'&&mode!=='demo'){
    b(24,78,272,86,pink);b(26,80,268,82,ink)
    t(mode==='pause'?'PAUSE':'FIN DE COURSE',160,105,pink,21)
    t(mode==='name'?'INITIALES   '+id.padEnd(3,'_'):mode==='pause'?'P   REPRENDRE':'ENTRÉE   REJOUER   1 HK$',160,130,ice,14)
    t(mode==='name'?'ENTRÉE POUR VALIDER':'CAT   012490   12/04/1990',160,151,gold)
   }
  }
  for(let i=0;i<240;i+=2)b(0,i,320,1,'#05041726')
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
// Upright cabinet in metres. Cross sections run from the kickplate to the hood.
function cabinet187(){
 const pos=[],rgb=[],tri=(a,b,c,k)=>{
  pos.push(...a,...b,...c)
  for(let i=0;i<3;i++)rgb.push(...[16,8,0].map(n=>(((k>>n)&255)/255)**2.2))
 }
 function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
 const black=0x0d1020,steel=0x778494,aqua=0x48ffe3,red=0xff3057
 const edge=[[0,2.56],[.09,2.56],[.14,2.50],[.75,2.50],[.88,2.24],[.98,2.24],[1.04,2.57],[1.79,2.70],[1.83,2.44],[2.07,2.44],[2.14,2.72]]
 for(let i=1;i<edge.length;i++){
  const [a,z]=edge[i-1],[b,Z]=edge[i]
  const pt=(x,y,w)=>[x,y,w]
  quad(pt(-.49,a,z),pt(.49,a,z),pt(.49,b,Z),pt(-.49,b,Z),[0,black,steel,0x20243b,black,0x542151,0x342f63,black,0x443550,black,0x392653][i])
  for(const q of [-1,1]){
   const x=q*.515
   quad([x,a,z],[x,b,Z],[x,b,3.43],[x,a,3.43],i%2?0x291a48:0x231941)
   quad([x,a,z-.005],[x,b,Z-.005],[q*.49,b,Z-.005],[q*.49,a,z-.005],i<6?red:aqua)
   quad([q*.49,a,z],[q*.49,b,Z],[q*.49,b,3.43],[q*.49,a,3.43],0x211837)
  }
 }
 for(const q of [-1,1]){
  const x=q*.516
  for(let i=0;i<4;i++){
   const z=2.74+.09*i
   quad([x,.17,z],[x,.17,z+.046],[x,1.95,z+.34],[x,1.95,z+.294],[red,0xff9360,0x7752c6,aqua][i])
  }
 }
 quad([-.515,2.14,2.72],[.515,2.14,2.72],[.515,2.14,3.43],[-.515,2.14,3.43],black)
 function plate(x,y,z,w,h,k){quad([x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],k)}
 plate(0,.46,2.494,.37,.48,steel);plate(0,.46,2.49,.35,.46,black)
 for(const x of [-.073,.073]){
  plate(x,.56,2.48,.097,.137,0xbc213e);plate(x,.578,2.47,.067,.064,0xffad55)
  plate(x,.58,2.46,.014,.053,black);plate(x,.35,2.48,.088,.056,0x363849)
 }
 for(let i=0;i<6;i++)plate(0,.9+i*.011,2.236,.55,.005,black)
 // Turned controls, with an elliptical highlight on the ball top.
 function turn(x,y,z,rings){
  const point=([h,r],i)=>[x+r*Math.cos(i*Math.PI/10),y+h,z+r*Math.sin(i*Math.PI/10)]
  for(let j=1;j<rings.length;j++)for(let i=0;i<20;i++){
   const a=rings[j-1],b=rings[j]
   quad(point(a,i),point(b,i),point(b,i+1),point(a,i+1),i===13||i===14?b[3]||b[2]:b[2])
  }
 }
 turn(.26,1,2.38,[[-.025,.09],[.023,.086,black],[.031,.022,steel],[.17,.018,steel,0xffffff]])
 turn(.26,1.198,2.38,Array.from({length:13},(_,i)=>[-.064*Math.cos(i*Math.PI/12),.064*Math.sin(i*Math.PI/12),i<6?0x971534:i<10?red:0xff8391,i>7&&i<11?0xffdfcd:red]))
 for(let i=0;i<3;i++)turn(-.10-.129*i,1.01,2.39,[[-.03,.06],[.018,.06,black],[.022,.048,steel],[.04,.045,[0xc5214b,0xc98b28,0x197e84][i]],[.044,0,[red,0xffd54e,aqua][i]]])
 return {pos,rgb}
}

 function cue187(i,beep){
  if(i===2)return beep(112,42,.065,.19)
  // Time pickup: two bright upward sweeps and a short ringing tail.
  beep(710,990,.13,.08)
  beep(1230,1740,.12,.115,.066)
  beep(2030,1990,.075,.22,.14)
 }
 function open(save,wallet,commit,exit,beep){
  const dlg=document.createElement('dialog'),c=screen(),keys=new Set()
  let r=race(),mode="title",id="",last=0,raf,beat=0
  dlg.style.cssText='background:#110f22;color:#83fff0;padding:14px;text-align:center;border:3px solid #fc5186;font: bold 14px monospace'
  c.style.cssText='display:block;width:min(91vw,102vh);image-rendering:pixelated;border-radius:6% / 4%;margin:10px auto'
  const info=document.createElement('div')
  dlg.append('M I D N I G H T   •   C O U R I E R',c,info)
  const theme=new Audio('assets/midnight186.mp3')
  theme.loop=true;theme.volume=.42
  info.textContent='Entrée · Course 1 HK$     /     Échap · Quitter'
  function start(){
   if(!(wallet.balance>=1)){info.textContent='Crédit insuffisant · Échap pour sortir';return}
   theme.pause();theme.currentTime=0;wallet.balance--;commit();mode='play';id='';beat=0;r=race()
   info.textContent='Flèches / ZQSD · Vise les colis turquoise · P pause · Échap quitter'
  }
  function pause(){keys.clear();if(mode==='play')mode='pause'}
  function key(e){
   e.stopPropagation();e.preventDefault()
   const dir={KeyW:'U',KeyZ:'U',KeyS:'D',KeyQ:'L',KeyA:'L',KeyD:'R',ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.code]
   if(e.type==='keyup'){keys.delete(dir);return}
   if(e.repeat)return
   if(e.key==='Escape')return dlg.close()
   if(mode==='title'){if(e.key==='Enter')start();return}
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
    while(dt>0){tick(r,Math.min(dt,.016),keys,i=>cue187(i,beep));dt-=.016}
    // Original eight-step bass pulse and syncopated lead via the game's Ht synth.
    if(r.age>=beat*.15){
     const n=[0,7,12,15,5,12,19,12,3,10,15,22,10,7,14,2][beat%16]
     const f=110*2**(n/12);beep(f,f,.022,.12);beat++
    }
    if(r.done){info.textContent="Échap · Quitter";keys.clear();mode=Math.floor(r.score)>board(save)[9][1]?'name':'end'}
   }
   draw(c,r,board(save),mode,id);raf=requestAnimationFrame(frame)
  }
  dlg.onkeydown=dlg.onkeyup=key;dlg.oncancel=e=>e.preventDefault()
  dlg.onclose=()=>{theme.pause();theme.removeAttribute("src");theme.load();cancelAnimationFrame(raf);window.removeEventListener('blur',pause);dlg.remove();exit()}
  window.addEventListener('blur',pause);document.body.append(dlg);dlg.showModal();theme.play().catch(()=>{});frame(performance.now())
 }
 function bot188(seed){
  const r=race(),keys=new Set()
  r.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  return {r,keys,skill:.53+r.random()*.42}
 }
 function advance188(bot,phase){
  const {r,keys}=bot
  while(!r.done&&r.age+1/120<phase*22){
   const target=r.items.find(o=>o.y<r.y+5)
   if(target&&!target.aim){
    const hit=r.random()<bot.skill
    target.aim=hit===target.drop?target.x:target.x<160?196:124
   }
   keys.clear()
   if(target&&Math.abs(target.aim-r.x)>2)keys.add(target.aim>r.x?'R':'L')
   tick(r,1/60,keys,()=>{})
  }
 }
 function display188(c,bot,save){
  if(bot.drawn===bot.r.age)return false
  bot.drawn=bot.r.age;draw(c,bot.r,board(save),'play');return true
 }
 return {bot188,advance188,display188,cabinet187,cue187,board,submit,race,tick,open,demo}
})()
