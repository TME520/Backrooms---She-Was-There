function mini319(time){
 const el=re('mini319'),state=radar319
 const hide=Xe!=='play'||!!h.outside
 if(el.hidden!==hide)el.hidden=hide
 if(hide||time-state.last<100)return
 state.last=time
 if(state.world!==h){state.world=h;state.cells.clear()}
 const cache=state.cells
 const c=el.getContext('2d')
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,320,320)
 c.save();c.translate(160,160)
 c.beginPath();c.arc(0,0,155,0,2*Math.PI);c.fillStyle='#ebe8dc';c.fill();c.clip()
 c.save();c.scale(155/30,155/30);c.translate(-h.x,-h.z)
 const cx=Math.round(h.x/8),cz=Math.round(h.z/8),near=[]
 if(state.seen!==h.seen||state.length>h.seen.length){
  state.seen=h.seen;state.visited=new Set();state.length=0
 }
 while(state.length<h.seen.length)state.visited.add(h.seen[state.length++])
 const visited=state.visited
 for(let i=cx-5;i<=cx+5;i++)for(let j=cz-5;j<=cz+5;j++){
  if((i*8-h.x)**2+(j*8-h.z)**2>36**2)continue
  const key=i+','+j,room=Tt.get(key)
  let cell=cache.get(key)
  if(room&&(!cell||cell.source!==room.walls)){
   const walls=(room.walls||[]).filter(w=>w.bottom<1.5).map(w=>[w.x,w.z,w.a,w.b])
   if(room.mapHK067)for(const [x,X,z,Z] of room.solid){
    const w=X-x,d=Z-z
    if(Math.max(w,d)<.7)continue
    if(Math.min(w,d)<.6)walls.push([(x+X)/2,(z+Z)/2,w,d])
    else walls.push([x,(z+Z)/2,.16,d],[X,(z+Z)/2,.16,d],[(x+X)/2,z,w,.16],[(x+X)/2,Z,w,.16])
   }
   cell={source:room.walls,walls,zone:room.mapZone067}
   cache.set(key,cell)
  }
  if(cell)near.push(cell.walls)
  const seen=visited.has(key)||cell?.zone?.some(k=>visited.has(k))
  const tint=key===h.camp?'#e45454':!seen?'#c9cdd0':h.clos?.[key]||cell?.zone?'#a4e6aa':null
  if(tint){c.fillStyle=tint;c.fillRect(i*8-4,j*8-4,8.04,8.04)}
 }
 if(cache.size>600)for(const key of cache.keys()){
  const [i,j]=key.split(',').map(Number)
  if(Math.abs(i-cx)>10||Math.abs(j-cz)>10)cache.delete(key)
 }
 c.fillStyle='#000'
 for(const walls of near)for(const [x,z,w,d] of walls){
  const a=Math.max(.55,w),b=Math.max(.55,d)
  c.fillRect(x-a/2,z-b/2,a,b)
 }
 c.restore();c.rotate(-h.yaw)
 c.beginPath();c.moveTo(0,-17);c.lineTo(11,12);c.lineTo(0,7);c.lineTo(-11,12);c.closePath()
 c.strokeStyle='#160f0a';c.lineWidth=5;c.stroke();c.fillStyle='#ff6845';c.fill()
 c.restore()
 c.strokeStyle='#f8e4b4';c.lineWidth=2;c.beginPath();c.arc(160,160,155,0,Math.PI*2);c.stroke()
 c.fillStyle='#102125';c.fillRect(147,5,26,26)
 c.fillStyle='#fff2dc';c.font='bold 22px Georgia';c.textAlign='center';c.fillText('N',160,26)
}