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
 function put(ids,kind,turn){
  const {x,z}=cells[ids[0]],r=turn===undefined?[kind,x,z]:[kind,turn]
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
 const {plans,pieces}=tiles810()
 const start=Math.floor(lt(X,Z,8103)*plans.length)
 // Keep the largest intact cover around existing saves and reserved structures.
 let best=[],count=-1
 for(let i=0;i<plans.length;i++){
  const fit=plans[(i+start)%plans.length].filter(p=>(free&p.mask)===p.mask)
  if(fit.length>count){best=fit;count=fit.length}
  if(count===4)break
 }
 for(const p of best)put(p.cells,p.code)
 for(const p of pieces)if((free&p.mask)===p.mask)put(p.cells,p.code)
 for(let i=0;i<16;i++)if(free&(1<<i)){
  const {x,z}=cells[i]
  if(besideBasin068(x,z))put([i],'clos')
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
 for(const [dx,dz] of [[-1,0],[0,-1]]){
  const other=room810(x+dx,z+dz)
  if(!other||other[0]==='clos'||typeof other[0]!=='string'||other.join(':')===f.room)continue
  const gap=1.8+lt(x,z,dx?8110:8111)*1.7,offset=(lt(x,z,dx?8112:8113)-.5)*2.8
  for(const side of [-1,1]){
   const length=4-gap/2-side*offset,mid=side*(4-length/2)
   if(dx)emit(-4,mid,.18,length)
   else emit(mid,-4,length,.18)
  }
 }
}
