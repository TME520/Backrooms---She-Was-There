// Bounding boxes in 8 m cells. A normal walking step advances the counter by .91 m.
function nearOther068(x,z,size,aquatic){
 const other=aquatic?h.atria068:h.basins068
 if(!other)return false
 // Both structure types start on even cell coordinates. Check a bounded neighbourhood.
 for(let i=x-8;i<=x+size+4;i+=2)for(let j=z-8;j<=z+size+4;j+=2){
  const id=i+','+j,n=aquatic?other[id]:other[id]===id?2:0
  if(!n)continue
  const dx=Math.max(0,x-i-n,i-x-size),dz=Math.max(0,z-j-n,j-z-size)
  if((dx*dx+dz*dz)*64<(50*.91)**2)return true
 }
 return false
}
function initAtria068(){
 if(h.atria068)return
 h.atria068={}
 // Recover old, already planned atria before the first new pool is placed.
 for(const [zone,code] of Object.entries(h.zones)){
  if(!atrium217(code))continue
  const [i,j]=zone.split(',').map(Number),c=Math.floor(i/2)*2,u=Math.floor(j/2)*2
  const m=lt(c,u,1901),o=lt(i,j,601)
  const group=[c+','+u,(c+1)+','+u,c+','+(u+1),(c+1)+','+(u+1)]
  if(m<.08&&group.every(k=>hall217(h.zones[k])))continue
  const wide=m>=.16&&m<.24&&!h.beforeAtrium?.[group[0]]&&group.every(k=>atrium217(h.zones[k]))
  if(!wide&&!(o>=.45&&o<.53))continue
  const x=2*(wide?c:i),z=2*(wide?u:j),size=wide?4:2
  if(['0,0',h.camp,...h.polars].some(key=>{
   if(!key)return false
   const [a,b]=key.split(',').map(Number)
   return a>=x&&a<x+size&&b>=z&&b<z+size
  }))continue
  h.atria068[x+','+z]=size
 }
}
function allowAtrium068(x,z,size){
 const id=x+','+z
 if(h.atria068?.[id]===size)return true
 if(nearOther068(x,z,size,false))return false
 if(h.atria068)h.atria068[id]=size
 return true
}

let upKey068='W',observed068=0
function learnKeys068(code,key){
 const label=key?.toUpperCase()
 if(code==='KeyW'&&(label==='W'||label==='Z'))upKey068=label
 else if(code==='KeyA'&&(label==='A'||label==='Q'))upKey068=label==='Q'?'Z':'W'
 else return
 observed068++
}
async function layout068(){
 const rev=observed068
 try{
  const map=await navigator.keyboard?.getLayoutMap?.()
  if(map&&rev===observed068)learnKeys068('KeyW',map.get('KeyW'))
 }catch{} // The keydown fallback also works without keyboard-map access.
}
window.addEventListener('keydown',e=>learnKeys068(e.code,e.key),true)
window.addEventListener('focus',layout068)
layout068()

// The stairwell projects four metres outside the basin. Also covers older saves.
function besideBasin068(x,z){
 if(!h.basins068)return false
 for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++)
  if(h.basins068[i+','+j])return true
 return false
}
function crossroads068(x,z){
 return h.moods[x+','+z]>=3&&lt(x,z,2160)<.2&&!besideBasin068(x,z)
}
