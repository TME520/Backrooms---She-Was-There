// A sector is four by four 8 m cells. Enumerate exact covers only once.
// Rotation keeps chirality: J/L and S/Z have separate room codes.
function tiles810(){
 if(tiles810.cache)return tiles810.cache
 const all=new Map(),plans=[]
 for(const [code,shape] of Object.entries({I:[0,1,2,3],O:[0,1,4,5],T:[0,1,2,5],J:[0,4,5,6],L:[2,4,5,6],S:[1,2,4,5],Z:[0,1,5,6]})){
  let points=shape.map(i=>[i%4,i>>2])
  for(let r=0;r<4;r++){
   for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){
    if(points.some(([a,b])=>a+x<0||a+x>3||b+z<0||b+z>3))continue
    const cells=points.map(([a,b])=>a+x+4*(b+z)).sort((a,b)=>a-b)
    const mask=cells.reduce((m,i)=>m|1<<i,0)
    all.set(mask,{code,cells,mask})
   }
   points=points.map(([a,b])=>[3-b,a])
  }
 }
 const pieces=[...all.values()]
 function cover(free,list){
  if(!free){plans.push(list);return}
  const first=free&-free
  for(const p of pieces)if((p.mask&first)&&(p.mask&free)===p.mask)cover(free^p.mask,list.concat(p))
 }
 cover(65535,[])
 // Zigzags are rare in the 117 exact covers. Give the interlocking
 // pairs extra weight so long runs of straight halls do not dominate.
 const bends=plans.filter(a=>a.filter(p=>p.code==='Z'||p.code==='S').length===2)
 return tiles810.cache={plans:plans.concat(...Array(10).fill(bends)),pieces}
}
function room810(x,z){
 const key=x+','+z
 return h.moods[key]===8&&h.mesh810?.[key]
}
function profile810(x,z,r){
 const [kind,bx,bz]=r
 if(typeof kind==='string'&&kind.startsWith('N8-'))
  return {wide:true,h:3+Math.floor(lt(x,z,8180)*3),room:r.join(':'),code:kind,entry613:true,pocket814:[Number(kind[3]),r[3]]}
 if(typeof kind==='string'&&kind.startsWith('R8-'))
  return {wide:true,h:3,room:r.join(':'),code:kind,prop630:r[3],entry613:kind==='R8-entry',fill613:kind.length===4?kind[3]:null}
 if(r.length===6)return baseProfile812(r)
 if(typeof kind==='string'){
  if(kind==='clos')return {h:3}
  return {wide:true,h:3+Math.floor(lt(bx,bz,8104)*43),code:'M8-'+kind,room:r.join(':')}
 }
 if(kind>=16){
  const p=HK137.profile(kind,x,z,lt,bx)
  // The urban well in a chain needs the four open sides of its district variant.
  if(kind===18)p.town=true
  return p
 }
 const p={type:kind,bx,bz,size:kind===5?4:kind===15?1:2,wide:true}
 if(kind===15)return {...p,h:2.5+22.5*lt(x,z,2162),lighting:lt(x,z,2161)<.2?1:0}
 if(kind===12)p.hasPrint=lt(bx/2,bz/2,21341)<.5
 p.h=kind===5?10:kind===14?30:kind===13&&x===bx?50:kind===12?3:6
 return p
}
function sector810(X,Z,seen){
 const cells=[],mesh=h.mesh810
 // Earlier saves may have a 32 m atrium crossing the sector boundary.
 function oldAtrium(x,z){
  for(let a=X-4;a<=X+2;a+=2)for(let b=Z-4;b<=Z+2;b+=2){
   const size=h.atria068?.[a+','+b]
   if(size&&x>=a&&z>=b&&x<a+size&&z<b+size)return true
  }
  return false
 }
 let free=0
 for(let i=0;i<16;i++){
  const x=X+i%4,z=Z+(i>>2),k=x+','+z,q=Math.floor(x/2)+','+Math.floor(z/2)
  cells.push({x,z,k,q})
  if(styxRow051(x,z)>=-width052()||(!x&&!z)||h.moods[k]!=null||seen.has(k)||Tt.has(k)||
    h.camp===k||h.polars.includes(k)||h.clos[k]||h.relics?.[k]||Object.hasOwn(h.open,k)||
    h.hk137?.[k]||h.hk_mini_town?.[k]||h.city216?.[k]||h.pool319?.[k]||h.basins068?.[k]||
    h.canyon068?.[k]||h.crawlCells068?.[k]||h.crawlBuffer068?.[k]||h.pits[q]||
    h.sanctuary068===q||oldAtrium(x,z))continue
  free|=1<<i
 }
 if(!free)return
 function put(ids,kind,turn,extra=[]){
  const {x,z}=cells[ids[0]],r=turn===undefined?[kind,x,z,...extra]:[kind,turn]
  for(const i of ids){
   const {k,q}=cells[i]
   free&=~(1<<i);mesh[k]=r;h.moods[k]=8;h.zones[q]??=11;h.pits[q]??=false
   if(kind==='clos')h.clos[k]=true
  }
 }
 const roll=lt(X,Z,8100),flip=lt(X,Z,8101)<.5
 const safe=()=>cells.every(c=>!besideBasin068(c.x,c.z))
 if(free===65535&&roll<.044&&safe()){
  put(cells.map((_,i)=>i),5);return
 }
 // Two destinations share a connector. Leave the other half open to the maze.
 if(free===65535&&roll<.23&&safe()){
  const row=flip?8:0
  let first=roll<.13?8:12
  if(first===8&&!allowAtrium068(X,Z+row/4,2))first=12
  put([row,row+1,row+4,row+5],first)
  put([row+2,row+3,row+6,row+7],lt(X,Z,8102)<.65?13:14)
  const lane=flip?4:8
  const bridge=lt(X,Z,8115)<.5?18:15
  put([lane],'clos');put([lane+1],bridge,bridge===18?0:undefined);put([lane+2],17,flip?2:0);put([lane+3],bridge===15?18:15,bridge===15?0:undefined)
 }else if(free===65535&&roll<.39&&safe()){
  // A north-facing block opens into the aligned pedestrian tunnel.
  const a=flip?1:2
  put([a],17,0);put([a+4],15);put([a+8],20,0);put([a+12],flip?16:19,0)
 }
 const used613=free===65535?cluster613(X,Z,seen):0
 free&=~used613
 const mix=variety814(X,Z)
 if(reserveBase812(X,Z,free,put,mix,0))reserveBase812(X,Z,free,put,mix,1)
 if(!used613)reserve613(X,Z,free,put)
 const {plans,pieces}=tiles810()
 const start=Math.floor(lt(X,Z,8103)*plans.length)
 // Keep the largest intact cover around existing saves and reserved structures.
 let best=[],count=-1,quality=-Infinity
 for(let i=0;i<plans.length;i++){
  const fit=plans[(i+start)%plans.length].filter(p=>(free&p.mask)===p.mask)
  if(fit.length<count)continue
  const score=new Set(fit.map(p=>p.code)).size*.76-fit.reduce((a,p)=>a+mix.cost(p.code),0)+lt(X,Z,8300+i)*.7
  if(fit.length>count||score>quality){best=fit;count=fit.length;quality=score}
 }
 for(const p of best)put(p.cells,p.code)
 for(const p of pieces)if((free&p.mask)===p.mask)put(p.cells,p.code)
 for(let i=0;i<16;i++)if(free&(1<<i)){
  const {x,z}=cells[i]
  if(lt(x,z,8400)<.63){
   let best=-Infinity,code,turn
   for(let k=0;k<4;k++)for(let q=0;q<(k===1?1:k===3?4:2);q++){
    const key='N8-'+k,score=lt(x,z,8410+k*4+q)-mix.cost(key,q)
    if(score>best){best=score;code=key;turn=q}
   }
   put([i],code,undefined,[turn]);mix.add(code,turn)
  }else if(besideBasin068(x,z))put([i],'clos')
  else if(lt(x,z,8105)<.15)put([i],18,Math.floor(lt(x,z,8106)*4))
  else put([i],lt(x,z,8107)<.55?15:'clos')
 }
}
// Components use a local four-cell frontage. The long axis follows the
// existing north/south shaft geometry. Mirror the approaches independently.
function district812(X,Z,dir,mirror,hub,centre,span,seen){
 const height=hub===5?4:2,side=centre===23?4:3
 const start=height+1,end=start+span,front=end+2
 const cells=new Map(),key=(x,z)=>(X+(mirror?3-x:x))+','+(Z+dir*z)
 function add(x,z,kind,turn=0){
  const k=key(x,z),[i,j]=k.split(',').map(Number)
  cells.set(k,{i,j,k,q:Math.floor(i/2)+','+Math.floor(j/2),kind,turn})
 }
 // Leave a walkable landing on both sides of each hatch.
 for(let z=height;z<front;z++){
  for(let x=-1;x<=1;x++)add(x,z,x===0&&z>=start&&z<=end?'shaft':'landing')
  add(2,z,20)
 }
 // The middle of the tunnel can open into a lateral passage or a crossroad.
 const branch=lt(X,Z,8124),middle=start+Math.floor(span/2)
 if(branch<.30){
  // Offset the middle stretch by one bay. Both turns use open wells,
  // so each straight tunnel ends on an actual opening, even mirrored.
  for(const z of [start,end]){
   add(2,z,18);add(3,z,18)
  }
  for(let z=start+1;z<end;z++){
   cells.delete(key(2,z))
   add(3,z,20)
  }
 }else if(branch<.80){
  add(2,middle,branch<.55?18:15)
  add(3,middle,20,1)
  if(branch<.55)add(4,middle,20,1)
 }
 for(let x=0;x<height;x++)for(let z=0;z<height;z++)add(x+(hub===5?0:1),z,hub)
 // An open well at each entrance keeps the two axes clear. The corner
 // buildings are rotated to connect both adjacent edges of the square.
 const swap=lt(X,Z,8125)<.5
 for(let x=0;x<side;x++)for(let z=0;z<side;z++){
  const u=x+4-side,v=front+z
  const edgeX=x===0||x===side-1,edgeZ=z===0||z===side-1
  if(edgeX&&edgeZ){
   const left=mirror?x!==0:x===0,top=dir>0?z===0:z!==0
   add(u,v,((left===top)!==swap)?16:19,top?(left?3:2):(left?0:1))
  }else if(edgeX||edgeZ)add(u,v,18)
  else add(u,v,centre,centre===17&&dir>0?2:0)
 }
 // Validate before writing anything, including legacy multi-cell atria.
 for(const {i,j,k,q} of cells.values()){
  if(k==='0,0'||styxRow051(i,j)>=-width052()-1||h.moods[k]!=null||h.zones[q]!=null||
     seen.has(k)||Tt.has(k)||h.camp===k||h.polars.includes(k)||h.clos[k]||h.relics?.[k]||
     Object.hasOwn(h.open,k)||h.hk137?.[k]||h.hk_mini_town?.[k]||h.city216?.[k]||
     h.pool319?.[k]||besideBasin068(i,j)||h.canyon068?.[k]||h.crawlCells068?.[k]||
     h.crawlBuffer068?.[k]||h.pits[q]||h.sanctuary068===q||h.mesh810[k])return false
  for(let a=i-3;a<=i;a++)for(let b=j-3;b<=j;b++){
   const size=h.atria068?.[a+','+b]
   if(size&&i<a+size&&j<b+size)return false
  }
 }
 const first=dir>0?start:end,shaft=key(0,first)
 const pool=key(mirror?2:1,front+(dir>0?1:2))
 const anchor=[hub,X+(hub===5?0:1),Z+(dir>0?0:1-height)]
 for(const {i,j,k,q,kind,turn} of cells.values()){
  h.moods[k]=8;h.zones[q]=11;h.pits[q]=false
  if(kind==='landing')(h.crawlBuffer068??={})[k]=true
  else if(kind==='shaft')(h.crawlCells068??={})[k]=shaft
  else if(kind===23)(h.pool319??={})[k]=pool
  else h.mesh810[k]=kind===hub?anchor:kind===15?[15,i,j]:[kind,turn]
 }
 const a=(Z+dir*first)*8
 ;(h.crawls068??={})[shaft]={key:shaft,x:(X+(mirror?3:0))*8,a,b:a+8*span,open:[false,false]}
 return true
}
function planDistrict812(x,z,seen){
 if(h.steps<(h.nextDistrict812||0))return
 const n=h.districtCount812||0
 const hub=lt(n,0,8120)<.5?5:14
 // Each group of three includes all three destinations in seeded order.
 const group=Math.floor(n/3),offset=Math.floor(lt(group,1,8121)*3)
 const centre=[17,23,18][(offset+n*(lt(group,2,8121)<.5?1:2))%3]
 const span=lt(n,0,8122)<.5?2:3,mirror=lt(n,0,8123)<.5
 const dx=-Math.sin(h.yaw),dz=-Math.cos(h.yaw)
 const options=[]
 for(const dir of [-1,1])for(const d of [6,9,12])for(const shift of [0,-4,4,-8,8]){
  options.push([x-2+shift,z+dir*d,dir,dir*dz*d+dx*shift-.45*d-.55*Math.abs(shift)])
  for(const s of [-1,1])options.push([x+s*d-2,z+shift,dir,s*dx*d+dir*dz*3-.45*d-.55*Math.abs(shift)])
 }
 for(const [X,Z,dir] of options.sort((a,b)=>b[3]-a[3])){
  if(!district812(X,Z,dir,mirror,hub,centre,span,seen))continue
  h.districtCount812=n+1
  h.nextDistrict812=h.steps+155+Math.floor(lt(n,0,8126)*76)
  return
 }
 h.nextDistrict812=h.steps+24
}
function meshPlan810(x,z){
 if(Vs()!==8)return
 h.mesh810??={}
 let seen
 if(h.steps>=(h.nextDistrict812||0))planDistrict812(x,z,seen=new Set(h.seen))
 for(let X=Math.floor((x-5)/4)*4;X<=x+5;X+=4)for(let Z=Math.floor((z-5)/4)*4;Z<=z+5;Z+=4){
  const k=X+','+Z
  if(h.sectors810?.[k])continue
  sector810(X,Z,seen??=new Set(h.seen))
  ;(h.sectors810??={})[k]=1
 }
}
// Only one cell owns each partition. Open seams inside each four-cell room.
// At a landmark keep the full opening so an offset HK alley cannot be sealed.
function walls810(x,z,f,emit){
 if(f.pocket814)return pocket814(f,emit)
 if(f.fill613){emit(...filler613(f.fill613));return}
 for(const [dx,dz] of [[-1,0],[0,-1]]){
  const other=room810(x+dx,z+dz)
  if(!other||String(other[0]).startsWith('N8-')||String(other[0]).startsWith('R8-')&&other[0].length===4||other[0]==='clos'||typeof other[0]!=='string'||other.join(':')===f.room)continue
  const gap=1.8+lt(x,z,dx?8110:8111)*1.7,offset=(lt(x,z,dx?8112:8113)-.5)*2.8
  for(const side of [-1,1]){
   const length=4-gap/2-side*offset,mid=side*(4-length/2)
   if(dx)emit(-4,mid,.18,length)
   else emit(mid,-4,length,.18)
  }
 }
}

// Keep the perimeter clear for arbitrary door positions in adjacent cells.
// Store the footprint and orientation in the existing saved mesh.
// Sample nearby saved anchors once per sector, including partial sectors.
function variety814(X,Z){
 const anchors=[],counts=new Map(),turns=new Map(),visited=new Set()
 function add(k,q){
  counts.set(k,(counts.get(k)||0)+1)
  if(q!=null)turns.set(k+':'+q,true)
 }
 for(let x=X-5;x<X+9;x++)for(let z=Z-5;z<Z+9;z++){
  const r=h.mesh810[x+','+z]
  if(!r||typeof r[0]!=='string')continue
  const id=r.join(':')
  if(visited.has(id))continue
  visited.add(id)
  if(r.length===6)anchors.push(r)
  add(r[0],r.length===6?r[5]:r[3])
 }
 function cost(k,q){
  const count=counts.get(k)||0
  return (count ? .84:0)+.29*count+(turns.has(k+':'+q) ? .65:0)
 }
 function nearby(k,x,z){
  let penalty=0
  for(const [type,a,b] of anchors)if(type===k){
   const d=Math.max(Math.abs(x-a),Math.abs(z-b))
   if(d<=5)penalty+=1.9-.16*d
  }
  return penalty
 }
 return {add,cost,nearby}
}
// Four walk-through arrangements. Leave a clear strip along every cell edge.
function pocket814(f,emit){
 const [id,q]=f.pocket814
 function panel(x,z,w,d){
  const [a,b]=[[x,z],[-z,x],[-x,-z],[z,-x]][q]
  emit(a,b,q%2?d:w,q%2?w:d)
 }
 for(const s of [-1,1]){
  if(id===0){
   panel(s*1.68,0,.32,3.92)
   panel(s*1.16,s*1.8,.72,.32)
  }else if(id===1){
   for(const t of [-1,1])panel(s*1.55,t*1.55,.68,.68)
  }else if(id===2)panel(s*.69,s*1.26,3.1,.32)
  else{
   panel(s*1.78,0,.36,3.4)
   panel(s*.8,-1.52,1.6,.36)
  }
 }
}
function reserveBase812(X,Z,free,put,mix,round){
 const salt=8140+round*100
 if(lt(X,Z,salt)>(round ? .36:.78))return
 let pick,best=-Infinity
 for(let id=1;id<=6;id++){
  const code='B8-0'+id
  for(let q=0;q<4;q++){
   const score=lt(X,Z,salt+id*4+q)-mix.cost(code,q)
   if(score<=best||round&&mix.cost(code,q)>0)continue
   const max=id===3||round?2:id===1?4:lt(X,Z,salt+30+id)<.32?3:2
   const start=Math.floor(lt(X,Z,salt+50+id)*16)
   outer:for(let n=max;n>=2;n--){
    const w=id===1&&q%2?1:n,d=id===1&&!(q%2)?1:n
    for(let a=0;a<16;a++){
     const b=(start+a)%16,i=b%4,j=b>>2
     if(i+w>4||j+d>4)continue
     const ids=[]
     for(let z=j;z<j+d;z++)for(let x=i;x<i+w;x++)ids.push(x+4*z)
     if(!ids.every(k=>free&(1<<k)))continue
     const quality=score-mix.nearby(code,X+i,Z+j)
     if(quality>best){best=quality;pick={ids,code,w,d,q}}
     if(quality===score)break outer
    }
   }
  }
 }
 if(pick&&best> -1.15){
  const {ids,code,w,d,q}=pick
  put(ids,code,undefined,[w,d,q]);mix.add(code,q)
  return true
 }
}
function baseProfile812(r){
 const [code,x,z,w,d,q]=r,id=Number(code.slice(-1))
 const h=id===1?3+Math.floor(43*lt(x,z,8150)):7+Math.floor(8*lt(x,z,8150))
 return {room:r.join(':'),code,wide:true,h,base812:{id,q,X:x*8+4*(w-1),Z:z*8+4*(d-1),R:4*Math.max(w,d),variant:lt(x,z,8151)}}
}
function localBase812(b,x,z){
 x-=b.X;z-=b.Z
 return [[x,z],[z,-x],[-x,-z],[-z,x]][b.q]
}
function level812(b,x,z){
 if(b.id===3&&Math.abs(x)<5.8)return -Math.min(2.16,Math.max(0,(6-Math.abs(z))*.54))
 if(b.id===5&&Math.abs(x)<=1.21&&z<2&&z>=-3)return (2-z)*.6
 if(b.id===5&&Math.abs(x)<=b.R-2&&z<=-3&&z>=2-b.R)return 3
 return 0
}
function drawBase812(f,X,Z,v,solid,positions,normals){
 const b=f.base812,{q,id,R,variant}=b,H=f.h
 const [cx,cz]=localBase812(b,X,Z)
 // Clip each piece to its owning chunk for streaming, shadows and collision.
 function box(x,y,z,w,h,d,color,tex=0,block=false){
  const l=Math.max(-4,x-cx-w/2),r=Math.min(4,x-cx+w/2)
  const t=Math.max(-4,z-cz-d/2),u=Math.min(4,z-cz+d/2)
  if(r-l<.0001||u-t<.0001)return
  const a=(l+r)/2,c=(t+u)/2
  const [i,j]=[[a,c],[-c,a],[-a,-c],[c,-a]][q]
  v(i,y,j,q%2?u-t:r-l,h,q%2?r-l:u-t,color,tex,block)
 }
 const wall=(x,z,w,d,h=H)=>box(x,h/2,z,w,h,d,0xffe085,1,true)
 const floor=(x,z,w,d,y)=>box(x,y-.06,z,w,.12,d,12034410,2)
 const steel=0x38443f
 if(id===1){
  for(let z=-R+2;z<R;z+=4){
   const depth=.5+lt(b.X,z+b.Z,8152)*1.35
   for(const s of [-1,1])wall(s*(2.35-depth/2),z,depth,.32)
   box(0,H-.26,z,8,.46,.36,0xdbc790,1)
   if(lt(b.Z,z+b.X,8153)>.27)box(0,H-.54,z,2,.11,.25,0xfff6cd,8)
  }
 }
 if(id===2){
  for(let x=4-R;x<R;x+=8)for(let z=4-R;z<R;z+=8){
   const a=lt(b.X+x,b.Z+z,8154),h=1.2+2.8*lt(b.X+x,b.Z+z,8155)
   const across=variant<.33||variant<.66&&z<0||variant>=.66&&a<.5
   wall(x,z,across?5:.18,across?.18:5,h)
   if(a>.55)wall(x+(across?2.4:1.28),z+(across?1.28:2.4),across?.18:2.38,across?2.38:.18,h)
  }
 }
 if(id===3){
  for(const s of [-1,1]){
   box(0,-.12,7*s,16,.24,2,12034410,2)
   for(let i=0;i<12;i++){
    const z=s*(6-(i+.5)/3),y=level812(b,0,z)
    box(0,y-.15,z,11.6,.30,1/3,12034410,2.25)
   }
   box(s*5.8,(H-2.3)/2,0,.19,H+2.3,12,16769157,1,true)
   floor(s*6.95,0,2.1,12,0)
  }
  floor(0,0,11.6,4,-2.16)
 }
 if(id===4){
  // Faceted circular drum with four radial entrances and an outer aisle.
  const radius=R-2.4,step=Math.PI/16
  for(let i=0;i<32;i++){
   if(i%8===0||i%8===7)continue
   const angle=(i+.5)*step+q*Math.PI/2,C=Math.cos(angle),S=Math.sin(angle)
   const x=b.X+C*radius-X,z=b.Z+S*radius-Z,len=2*radius*Math.tan(step/2)
   if(x< -4||x>=4||z< -4||z>=4)continue
   const start=positions.length
   v(0,H/2,0,.2,H,len,16769157,1)
   for(let k=start;k<positions.length;k+=3)for(const arr of [positions,normals]){
    // v emits world vertices. Rotate around the chunk origin, then
    // translate to the same facet centre used by the collision samples.
    const point=arr===positions
    const a=arr[k]-(point?X:0),d=arr[k+2]-(point?Z:0)
    arr[k]=C*a-S*d+(point?X+x:0)
    arr[k+2]=S*a+C*d+(point?Z+z:0)
   }
   for(let j=0;j<=Math.ceil(len/.2);j++){
    const off=len*(j/Math.ceil(len/.2)-.5),a=X+x-S*off,d=Z+z+C*off
    solid.push([a-.11,a+.11,d-.11,d+.11])
   }
  }
  if(variant>.5)wall(0,0,1.6,1.6)
  for(let i=0;i<12;i++)box(Math.cos(i*Math.PI/6)*(radius-1),H-.11,Math.sin(i*Math.PI/6)*(radius-1),.65,.2,.65,0xfffada,8)
 }
 if(id===5){
  const W=R-2
  box(0,1.5,(-W-3)/2,2*W,3,W-3,12034410,2)
  for(let i=0;i<18;i++){
   const z=2-(i+.5)*5/18,y=level812(b,0,z)
   box(0,y/2,z,2.4,y,5/18,12034410,2.25)
  }
  // Enclose the plinth so crossing an edge cannot teleport the player upstairs.
  function rail(x,z,w,d){
   box(x,1.5,z,w,3,d,16769157,1,true)
   for(const y of [3.5,4.02])box(x,y,z,w,.065,d,steel)
   const n=Math.ceil(Math.max(w,d)/1.5)
   for(let i=0;i<=n;i++)box(x+(w>.1?w*(i/n-.5):0),3.5,z+(d>.1?d*(i/n-.5):0),.06,1,.06,steel)
  }
  rail(0,-W,2*W,.08)
  for(const s of [-1,1]){
   rail(s*W,(-W-3)/2,.08,W-3)
   rail(s*(W+1.2)/2,-3,W-1.2,.08)
   for(let i=0;i<18;i++){
    const z=2-(i+.5)*5/18,y=level812(b,0,z)
    box(s*1.2,(y+1)/2,z,.075,y+1,5/18,steel,0,true)
   }
  }
 }
 if(id===6){
  for(let radius=R-2.5,i=0;radius>2;radius-=2.65,i++){
   const flip=(i%2?1:-1)*(variant>.5?1:-1)
   for(const s of [-1,1]){
    const gap=flip*s*radius*.43
    for(const side of [-1,1]){
     const len=radius-1-side*gap
     wall(side*(radius-len/2),s*radius,len,.18)
     wall(s*radius,side*(radius-len/2),.18,len)
    }
   }
   const height=H-(i+1)*(H-3.2)/6
   box(0,height,0,2*radius,.13,2*radius,15785906,3)
   box(0,height-.105,0,1.4,.08,.44,0xfff7cc,8)
  }
 }
}

// Signed dimensions in thirds. Positive anchors the mass east/south.
function filler613(code){
 const [a,b]={A:[2,2],B:[-2,2],C:[2,-2],D:[-2,-2],
  E:[-2,3],F:[2,3],I:[3,-2],J:[3,2]}[code]
 const unit=8/3
 const offset=n=>Math.sign(n)*(3-Math.abs(n))*unit/2
 return [offset(a),offset(b),Math.abs(a)*unit,Math.abs(b)*unit]
}
function reserve613(X,Z,free,put){
 if(lt(X,Z,6130)>=.38)return
 for(const i of [5,6,9,10]){
  const apron=[i-4,i+4,i-1,i+1]
  if(![i,...apron].every(j=>free&(1<<j)))continue
  put([i],'R8-'+ 'ABCDEFIJ'[Math.floor(lt(X,Z,6131)*8)])
  for(const j of apron)put([j],'R8-entry')
  return
 }
}

// N/E/S/W edge masks, one bit per third, ordered west-east or north-south.
// A common bit gives a clear opening of at least 8/3 metres.
const edges630={A:[7,1,1,7],B:[7,7,4,1],C:[1,4,7,7],D:[4,7,7,4],E:[4,7,4,0],F:[1,0,1,7],I:[0,4,7,4],J:[7,1,0,1]}
// Oasis: reuse the R8 footprint and storage. Directions N,E,S,W.
function layout630(X,Z,w,d){
 const dir=[[0,-1],[1,0],[0,1],[-1,0]]
 const cells=new Map(),gates=[],key=(x,z)=>x+','+z
 const L=-Math.floor((w-2)/2),R=L+w-1,T=-Math.floor((d-2)/2),B=T+d-1
 const cuts=dir.map((_,i)=>1+Math.floor(lt(X,Z,6301+i)*(Math.min(w,d)>=8?3:2)))
 for(let z=T;z<=B;z++)for(let x=L;x<=R;x++){
  const dx=Math.max(-x,x-1),dz=Math.max(-z,z-1)
  if(dx&&dz&&Math.abs(x-(x<0?L:R))+Math.abs(z-(z<0?T:B))<cuts[(x>0?1:0)+(z>0?2:0)])continue
  cells.set(key(x,z),{x,z,dist:dx+dz,code:dx+dz?null:'pool'})
 }
 const edge={pool:[7,7,7,7],...edges630}
 const list=[...cells.values()].sort((a,b)=>a.dist-b.dist)
 for(const c of list)c.near=dir.map(([u,v])=>cells.get(key(c.x+u,c.z+v)))
 // Each approach keeps one continuous third clear, including its outside apron.
 for(let i=0;i<4;i++){
  const [u,v]=dir[i],side=+(lt(X,Z,6310+i)<.5)
  let x=u?+(u>0):side,z=v?+(v>0):side
  const options=['ACF','ABJ','BDE','CDI'][i]
  for(;;){
   x+=u;z+=v
   const c=cells.get(key(x,z))
   if(!c){gates.push([x,z]);break}
   c.route=true
   c.code=c.dist===1?options[2]:options[Math.floor(lt(X+x,Z+z,6315)*2)]
  }
 }
 const linked=(c,k,i)=>edge[k][i]&edge[c.near[i]?.code]?.[(i+2)%4]
 const codes='ABCDEFIJ'
 const rest=list.filter(c=>!c.code)
 for(let pass=0;pass<12;pass++){
  for(const c of rest)c.code=null
  const used=new Set(list.map(c=>c.code))
  for(const c of rest){
   let best=-Infinity
   for(const k of codes){
    let links=0,free=0
    for(let i=0;i<4;i++)if(c.near[i]){
     if(linked(c,k,i))links++
     else if(!c.near[i].code&&edge[k][i])free++
    }
    if(!links)continue
    const score=links+free*.48+lt(X+c.x,Z+c.z,6320+pass*16+k.charCodeAt(0))*.84
      +(used.has(k)?0:1.3)
    if(score>best){best=score;c.code=k}
   }
   if(!c.code)break
   used.add(c.code)
  }
  if(rest.some(c=>!c.code)||[...codes].some(k=>!used.has(k)))continue
  // Every new cell joined an older neighbour. Prefer loops to blind ends.
  const dead=list.filter(c=>!c.route&&dir.filter((_,i)=>linked(c,c.code,i)).length<2)
  if(dead.length)continue
  const spots=rest.filter(c=>!dead.includes(c)).sort((a,b)=>lt(X+a.x,Z+a.z,6351)-lt(X+b.x,Z+b.z,6351))
  spots.slice(0,Math.max(3,Math.floor(list.length/10))).forEach((c,i)=>c.prop=1+(i+Math.floor(3*lt(X,Z,6352)))%3)
  return {list,gates}
 }
}
function planOasis630(cx,cz){
 if(Vs()!==8||h.deep057||h.outside||h.steps<(h.nextOasis630||0))return
 const n=h.oasisCount630||0,seen=new Set(h.seen)
 const w=6+Math.floor(lt(n,0,6360)*5),d=6+Math.floor(lt(n,0,6361)*5)
 const kind=Math.floor(lt(n,0,6362)*3)
 const vx=-Math.sin(h.yaw),vz=-Math.cos(h.yaw)
 const candidates=[]
 for(let x=Math.floor(cx/2)*2-16;x<=cx+16;x+=2)for(let z=Math.floor(cz/2)*2-16;z<=cz+16;z+=2){
  const a=x+.5-cx,b=z+.5-cz,r=Math.hypot(a,b)
  if(r>=9&&r<=16)candidates.push([x,z,r*1.3-a*vx-b*vz])
 }
 function busy(x,z){
  const id=x+','+z,q=Math.floor(x/2)+','+Math.floor(z/2)
  if(styxRow051(x,z)>=-width052()-1||id==='0,0'||Tt.has(id)||seen.has(id)||h.moods[id]!=null||
   h.zones[q]!=null||h.pits[q]||h.camp===id||h.polars.includes(id)||h.clos[id]||Object.hasOwn(h.open,id)||
   h.sanctuary068===q||besideBasin068(x,z))return true
  return [h.quest319?.late,h.relics,h.mesh810,h.canyon068,h.city216,h.hk137,h.hk_mini_town,h.pool319,h.crawlCells068,
   h.crawlBuffer068,h.classic620,h.spent613].some(m=>m?.[id]!=null)
 }
 for(const [X,Z] of candidates.sort((a,b)=>a[2]-b[2])){
  if(busy(X,Z)||busy(X+1,Z+1)||busy(X-2,Z)||busy(X+3,Z)||busy(X,Z-2)||busy(X,Z+3))continue
  const plan=layout630(X,Z,w,d)
  if(!plan||plan.list.some(c=>busy(X+c.x,Z+c.z))||plan.gates.some(([x,z])=>busy(X+x,Z+z)))continue
  h.mesh810??={};h.basins068??={};h.pool319??={}
  const root=X+','+Z
  ;(h.oasis630??={})[root]=[w,d,kind]
  for(const {x,z,code,prop} of plan.list.concat(plan.gates.map(([x,z])=>({x,z,code:'entry'})))){
   const a=X+x,b=Z+z,id=a+','+b,q=Math.floor(a/2)+','+Math.floor(b/2)
   h.moods[id]=8;h.zones[q]=code==='pool'?0:11;h.pits[q]=false
   if(code==='pool'){
    if(kind===0)h.basins068[id]=root
    else h.pool319[id]=root
   }else h.mesh810[id]=['R8-'+code,a,b,prop||0]
  }
  if(kind===2)(h.pool628??={})[root]=true
  h.oasisCount630=n+1;h.nextOasis630=h.steps+480
  return
 }
 h.nextOasis630=h.steps+24
}
function furniture630(kind,rect,v){
 if(!kind)return
 const [x,z,w,d]=rect
 const side=w<8&&(d===8||Math.abs(x)>0&&kind===2)
 const sign=-Math.sign(side?x:z)
 const face=(side?x:z)+sign*(side?w:d)/2
 function put(a,y,b,W,H,D,color,mat=4,solid=false){
  const t=face+sign*(b+.018)
  if(side)v(t,y,z+a,D,H,W,color,mat,solid)
  else v(x+a,y,t,W,H,D,color,mat,solid)
 }
 if(kind===1){
  put(0,.24,.45,2.1,.35,.86,3429756,8,true)
  for(const s of [-1,1]){
   put(s*.95,.46,.45,.2,.46,.86,3429756,8)
   put(s*.43,.47,.52,.84,.16,.68,3429756,8)
   put(s*.43,.74,.13,.84,.66,.22,3429756,8)
  }
 }else if(kind===2){
  for(const a of [-.2,.2])for(const b of [.07,.48])put(a,.21,b,.05,.42,.05,4464136)
  // sit uses the last two boxes as seat and backrest.
  put(0,.45,.28,.51,.075,.51,10182715,4,true)
  put(0,.74,.05,.51,.51,.065,10182715)
 }else{
  put(0,1,.05,1.44,2,.08,4464136,4,true)
  for(const s of [-1,1])put(s*.69,1,.23,.07,2,.42,10182715,4,true)
  for(let k=0;k<6;k++)put(0,.06+k*.38,.23,1.4,.055,.41,10182715,4,true)
 }
}

function weave613(X,Z,w,d){
 const edges=edges630
 const grid=[]
 for(let j=0;j<d;j++)for(let i=0;i<w;i++){
  const left=i&&edges[grid.at(-1)],above=j&&edges[grid[grid.length-w]]
  let best=-1,pick
  for(const [k,e] of Object.entries(edges)){
   const west=left&&(left[1]&e[3]),north=above&&(above[2]&e[0])
   if((i||j)&&!west&&!north)continue
   if(!i&&!j&&!e[3]||i===w-1&&j===d-1&&!e[1])continue
   // Keep both forward edges available, except on the outer boundary.
   if(i<w-1&&!e[1]&&!j||j<d-1&&!e[2]&&!i)continue
   const score=lt(X+i,Z+j,6200+k.charCodeAt(0))+(west&&north ? .28 : 0)
     -(left===e||above===e ? .23 : 0)
   if(score>best){best=score;pick=k}
  }
  if(!pick)return null
  grid.push(pick)
 }
 return grid
}
function cluster613(X,Z,seen){
 if(lt(X,Z,6130)>=.44)return null
 const flip=lt(X,Z,6210)<.5
 const shapes=[[5,4],[4,4],[4,3],[3,3],[3,2]]
 const start=Math.floor(lt(X,Z,6211)*3)
 for(const [w,d] of shapes.slice(start)){
  const at=(i,j)=>flip?[X+j,Z+i]:[X+i,Z+j]
  const cells=[at(-1,0),at(w,d-1)]
  for(let j=0;j<d;j++)for(let i=0;i<w;i++)cells.push(at(i,j))
  if(cells.some(([x,z])=>{
   const k=x+','+z,q=Math.floor(x/2)+','+Math.floor(z/2)
   if(styxRow051(x,z)>=-width052()-1||k==='0,0'||seen.has(k)||Tt.has(k)||h.moods[k]!=null||
    h.mesh810[k]||h.camp===k||h.polars.includes(k)||h.clos[k]||h.relics?.[k]||Object.hasOwn(h.open,k)||
    h.hk137?.[k]||h.hk_mini_town?.[k]||h.city216?.[k]||h.pool319?.[k]||besideBasin068(x,z)||
    h.canyon068?.[k]||h.crawlCells068?.[k]||h.crawlBuffer068?.[k]||h.pits[q]||h.sanctuary068===q)return true
   for(let a=x-3;a<=x;a++)for(let b=z-3;b<=z;b++){
    const n=h.atria068?.[a+','+b]
    if(n&&x<a+n&&z<b+n)return true
   }
   return false
  }))continue
  const grid=weave613(X,Z,w,d)
  if(!grid)continue
  const transpose={A:'A',B:'C',C:'B',D:'D',E:'I',F:'J',I:'E',J:'F'}
  let used=0
  cells.forEach(([x,z],i)=>{
   const id=x+','+z,q=Math.floor(x/2)+','+Math.floor(z/2),code=grid[i-2]
   h.mesh810[id]=['R8-'+(i<2?'entry':flip?transpose[code]:code),x,z]
   h.moods[id]=8;h.zones[q]??=11;h.pits[q]??=false
   if(x>=X&&z>=Z&&x<X+4&&z<Z+4)used|=1<<(x-X+4*(z-Z))
  })
  return used
 }
 return null
}
