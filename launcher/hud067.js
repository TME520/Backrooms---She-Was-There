// Count presented gameplay frames; refresh the small bitmap only twice a second.
const fps067=document.createElement('canvas')
fps067.width=72;fps067.height=12;fps067.hidden=true
fps067.style.cssText='position:fixed;inset:12px auto auto 12px;width:144px;height:24px;z-index:9;pointer-events:none;image-rendering:pixelated;background:#101238d9'
document.body.append(fps067)
const digits067=['3c666e7666663c','1838181818187e','3c66061c30607e','3c66061c06663c','0c1c3c6c7e0c0c','7e607c0606663c','1c30607c66663c','7e660c18181818','3c66663c66663c','3c66663e060c38']
Object.assign(digits067,{F:'7e606078606060',P:'7c66667c606060',S:'3c66603c06663c','-':'0000007e000000'})
let sample067=null,count067=0
function frame067(now){
 if(Xe!=='play'||voyage057||document.hidden){
  if(!fps067.hidden)fps067.hidden=true
  sample067=null;return
 }
 if(sample067!==null){count067++;if(now-sample067<500)return}
 const number=sample067===null||now-sample067>3000?'--':Math.round(1000*count067/(now-sample067))
 sample067=now;count067=0
 const c=fps067.getContext('2d')
 c.clearRect(0,0,72,12);c.fillStyle='#d3d5ff'
 const label=String(number).padStart(3)+' FPS'
 for(let j=0;j<label.length;j++){
  const rows=digits067[label[j]]
  if(!rows)continue
  for(let y=0;y<7;y++){
   const row=parseInt(rows.slice(y*2,y*2+2),16)
   for(let x=0;x<8;x++)if(row&(128>>x))c.fillRect(5+9*j+x,y+2,1,1)
  }
 }
 fps067.hidden=false
}
// Exploration of a tile alone never proves entry into the enclosure.
function visit067(room){
 const x=h.x,z=h.z,i=Math.round(x/8),j=Math.round(z/8)
 let key=i+','+j
 if(room.type===12||room.type===13){
  const dx=x-room.bx*8-4,dz=z-room.bz*8-4
  if(room.type===12){
   if(Cf(x,z,room)>=0||jump217.lift>0)return
  }else if(dx<=1.31||dx>=7.7||dz<=-6.62||dz>=6.18)return
  key=room.bx+','+room.bz
 }else if(!Ef(x,z)||key===h.camp)return
 const visits=h.entered067??={}
 if(!visits[key]){visits[key]=true;scheduleSave064()}
}
