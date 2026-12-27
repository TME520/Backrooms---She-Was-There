// The first farewell starts the clock. Older saves only record the choice.
function phase613(state){
 if(!state.stayed068||state.deep057||!state.styx051)return 0
 state.afterEmeyr613??=state.steps
 const n=state.steps-state.afterEmeyr613
 return n>=18000?3:n>=14000&&n<17000?2:n>=10000&&n<12000?1:0
}
function planSpent613(cx,cz){
 const stage=phase613(h)
 if(!stage)return
 const seen=new Set(h.seen)
 const saved=h.spent613??={}
 for(let x=cx-5;x<=cx+5;x++)for(let z=cz-5;z<=cz+5;z++){
  const k=x+','+z,q=Math.floor(x/2)+','+Math.floor(z/2)
  if(h.moods[k]!=null||styxRow051(x,z)>=-width052()-1||k==='0,0'||seen.has(k)||Tt.has(k)||
    k===h.camp||h.clos[k]||h.polars.includes(k)||h.pits[q]||h.sanctuary068===q||
    h.mesh810?.[k]||h.relics?.[k]||Object.hasOwn(h.open,k)||h.quest319?.late?.[k]||
    h.hk137?.[k]||h.hk_mini_town?.[k]||h.city216?.[k]||h.pool319?.[k]||
    h.basins068?.[k]||h.canyon068?.[k]||h.crawlCells068?.[k]||h.crawlBuffer068?.[k])continue
  let reserved=false
  for(let a=x-3;a<=x;a++)for(let b=z-3;b<=z;b++){
   const size=h.atria068?.[a+','+b]
   if(size&&x<a+size&&z<b+size)reserved=true
  }
  if(reserved)continue
  h.zones[q]??=11;h.pits[q]??=false
  h.moods[k]=10;saved[k]=stage
 }
}
// Saved stage, not current step count, determines what a returning player sees.
function spentRoom613(x,z,stage){
 const r=lt(x,z,6136),rare=r*(stage+1)
 const kind=rare<.018?'exit':rare<.04?'clock':rare<.058?'calendar':rare<.078?'tv':
  rare<.108?'chair':rare<.16?'shelf':rare<.21?'fallen':rare<.28?'pool':rare<.40?'shop':
  r<.40+.12*stage?'wall':r<.88?'pillars':'empty'
 const along=kind==="exit"?!!h.styx051.dz:stage===3?false:lt(x,z,6137)<.5
 return {wide:true,h:3,spent613:stage,kind,along,X:x*8,Z:z*8,
  shoes:kind==='pool'&&lt(x,z,6139)<.24,dark:lt(x,z,6138)<.17*stage}
}
function spentWalls613(f,emit){
 const rect=(x,z,w,d)=>f.along?emit(z,x,d,w):emit(x,z,w,d)
 if(f.kind==='pillars')for(const side of [-1,1])rect(side*1.8,0,.65,.65)
 else if(f.kind==='shop')rect(0,0,4.5,1.8)
 else if(!['pool','empty','chair','fallen'].includes(f.kind))rect(0,0,4.6,.22)
}
function dryHeight613(f,x,z){
 const dist=Math.max(Math.abs(x-f.X),Math.abs(z-f.Z))
 return -Math.min(.9,Math.max(0,(2.8-dist)*.75))
}
function dryFloor613(f,v){
 // Four continuous approaches to a drained tiled basin.
 for(let i=0;i<=6;i++){
  const a=i?3-i*.2:4,b=i?a-.2:2.8,y=-i*.15
  for(const s of [-1,1]){
   v(0,y-.13,s*(a+b)/2,2*a,.26,a-b,0xb4b6af,85)
   v(s*(a+b)/2,y-.13,0,a-b,.26,2*b,0xb4b6af,85)
  }
 }
 v(0,-1.03,0,3.2,.26,3.2,0x899c99,85)
 v(0,-.895,0,.24,.01,.24,0x252622,0)
 for(let i=-2;i<=2;i++)v(i*.044,-.888,0,.016,.009,.22,0x777870)
 if(f.shoes)for(const side of [-1,1]){
  v(.56+side*.073,-.884,.71,.126,.032,.238,0xecd6cd)
  v(.56+side*.073,-.842,.71,.124,.064,.232,0xef8197)
  v(.56+side*.073,-.807,.66,.086,.007,.088,0x763547)
 }
}
function spentProps613(f,v){
 const wood=0x654c39,metal=0x484843
 function box(x,y,z,w,h,d,color,tex=0,solid=false){
  if(f.along)v(z,y,x,d,h,w,color,tex,solid)
  else v(x,y,z,w,h,d,color,tex,solid)
 }
 if(f.kind==='pool'){dryFloor613(f,v);return}
 if(f.kind==='shop'){
  box(0,1.5,0,4.5,3,1.8,0x54504b,85,true)
  for(const s of [-1,1]){
   box(0,1.18,s*.922,3.96,2.36,.04,0x565952)
   for(let i=0;i<25;i++)box(0,.045+i*.094,s*.952,3.98,.016,.025,0x292c28)
   box(0,2.62,s*.98,4.32,.49,.18,0x232421)
   box(0,2.62,s*1.08,4.06,.37,.03,0x413a34)
   box(0,1.39,s*.991,1,.38,.04,0x201c17)
  }
  return
 }
 if(f.kind==='shelf'){
  for(const side of [-1,1])box(side*.87,1,.34,.065,2,.4,wood,0,true)
  for(let i=0;i<=5;i++)box(0,.055+i*.38,.34,1.7,.055,.4,wood,0,i===0)
 }else if(f.kind==='chair'){
  const a=h.styx051
  v(0,.46,0,.5,.075,.5,wood,0,true)
  for(const i of [-1,1])for(const j of [-1,1]){
   const high=i*a.dx+j*a.dz<0
   v(i*.2,high?.48:.22,j*.2,.048,high?.96:.44,.048,wood)
  }
  v(-a.dx*.2,.86,-a.dz*.2,a.dx?.05:.45,.17,a.dz?.05:.45,wood)
 }else if(f.kind==='fallen'){
  box(0,.33,0,1.7,.66,.08,wood,0,true)
  for(const i of [-1,1])for(const y of [.055,.60])box(.77*i,y,.41,.065,.065,.76,metal,0,true)
  box(.18,.032,-.51,1.22,.064,.12,wood)
 }else if(f.kind==='tv'){
  box(0,.38,.53,.98,.76,.69,wood,0,true)
  box(-.07,.42,.89,.71,.51,.04,0x999999,99)
  for(const y of [.43,.60])box(.37,y,.91,.09,.09,.08,metal)
 }
}
function spentSign613(f,root){
 const kind=f.kind
 if(!['shop','exit','clock','calendar'].includes(kind))return
 const canvas=document.createElement('canvas')
 canvas.width=512;canvas.height=kind==='shop'||kind==='exit'?192:512
 const ctx=canvas.getContext('2d'),half=canvas.height/2
 ctx.fillStyle=kind==='exit'?'#304439':kind==='shop'?'#221e1b':'#c1b693'
 ctx.fillRect(0,0,512,canvas.height)
 ctx.textAlign='center';ctx.textBaseline='middle'
 if(kind==='clock'){
  ctx.clearRect(0,0,512,512);ctx.translate(256,256)
  ctx.beginPath();ctx.arc(0,0,240,0,Math.PI*2);ctx.fill()
  ctx.lineWidth=24;ctx.strokeStyle='#302b26';ctx.stroke()
  ctx.fillStyle='#322920'
  for(let i=0;i<60;i++){ctx.fillRect(-3,-206,6,i%5?12:37);ctx.rotate(Math.PI/30)}
  ctx.fillRect(-6,-6,12,12)
 }else if(kind==='calendar'){
  ctx.fillStyle='#733329';ctx.fillRect(0,0,512,115)
  ctx.font='bold 74px serif';ctx.fillStyle='#e7dabc';ctx.fillText('1990',256,60)
  for(let i=0;i<32;i++){ctx.fillStyle='#ede4cb';ctx.fillRect(i*16,116,16,12+(i*37)%42);ctx.fillStyle='#514738';ctx.fillRect(i*16,110,6,22)}
 }else{
  ctx.fillStyle='#d6cfb8';ctx.font='bold 98px sans-serif'
  ctx.fillText(kind==='exit'?'SORTIE':'CLOSED',256,half,kind==='exit'?330:460)
 }
 const texture=kind==='exit'?null:new ui(canvas)
 for(const s of [-1,1]){
  if(kind==='shop'){
   const board=document.createElement('canvas')
   board.width=1024;board.height=96
   const c=board.getContext('2d')
   c.fillStyle='#282924';c.fillRect(0,0,1024,96)
   const title=['TSING YI PHARMACY','SHEK LEI RESTAURANT','KAM SHAN LOANS','FO TAN OPTOMETRIST'][Math.floor(lt(f.X,f.Z,6142)*4)]
   c.font='bold 71px sans-serif';c.textAlign='center';c.textBaseline='middle'
   c.lineWidth=7;c.strokeStyle='#0e100f';c.strokeText(title,512,50,972)
   c.strokeStyle='#756759';c.lineWidth=2;c.strokeText(title,512,48,972)
   for(let i=0;i<280;i++){
    c.fillStyle='rgba(23,20,17,.24)';c.fillRect(lt(i,1,6143)*1024,0,2,lt(i,2,6143)*96)
   }
   const fascia=new ot(new Gt(4.04,.36),new Ft({map:new ui(board)}))
   fascia.position.set(f.X+(f.along?s*1.1:0),2.62,f.Z+(f.along?0:s*1.1))
   fascia.rotation.y=f.along?s*Math.PI/2:s<0?Math.PI:0
   fascia.userData.spent613=true;root.add(fascia)
  }
  const sign=new ot(new Gt(kind==='exit'?1.55:kind==='shop'?.98:.54,kind==='exit'?.58:kind==='shop'?.36:.54),new Ft({map:texture,transparent:true}))
  const z=s*(kind==='shop'?1.016:.118)
  sign.position.set(f.X+(f.along?z:0),kind==='shop'?1.39:1.81,f.Z+(f.along?0:z))
  sign.rotation.y=f.along?s*Math.PI/2:s<0?Math.PI:0
  if(kind==='exit'){
   // The arrow is relative to the reader's right, on either side.
   const a=h.styx051,side=f.along?-s*a.dz:s*a.dx
   const copy=document.createElement('canvas');copy.width=512;copy.height=192
   const c=copy.getContext('2d');c.drawImage(canvas,0,0);c.fillStyle='#eee8ce';c.font='bold 76px sans-serif'
   c.fillText(side>0?'→':'←',side<0?4:424,120)
   sign.material.map=new ui(copy)
  }
  sign.userData.spent613=true;root.add(sign)
 }
}
