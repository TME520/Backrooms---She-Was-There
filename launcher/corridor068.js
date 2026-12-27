// A tunnel owns a straight row of unvisited 8 m cells. Its two endpoint shafts
// are 1.6 m wide; length is the usable distance between their inner faces.
function planCrawl068(cx,cz){
 if(Vs()!==8||h.steps<(h.nextCrawl068||0))return
 const candidates=[]
 for(let x=cx-10;x<=cx+10;x++)for(let z=cz-10;z<=cz+10;z++){
  const dx=x-cx,dz=z-cz,d=Math.hypot(dx,dz)
  if(d<5||d>10)continue
  candidates.push([x,z,d+dx*Math.sin(h.yaw)*.62+dz*Math.cos(h.yaw)*.62])
 }
 for(const [x,z] of candidates.sort((a,b)=>a[2]-b[2])){
  const length=10+Math.floor(lt(x,z,6801)*21),span=Math.round((length+1.6)/8)
  const start=z<cz?z-span:z
  // Validate the entire footprint and its apron before modifying the world.
  const cells=[],apron=[]
  let clear=true
  scan:for(let i=x-1;i<=x+1;i++)for(let j=start-1;j<=start+span+1;j++){
   const id=i+','+j,zone=Math.floor(i/2)+','+Math.floor(j/2)
   if(styxRow051(i,j)>=-width052()-1||id==='0,0'||h.zones[zone]!=null||h.pits[zone]||
      h.moods[id]!=null||h.hk137?.[id]!=null||h.city216?.[id]!=null||h.hk_mini_town?.[id]!=null||
      h.basins068?.[id]!=null||h.pool319?.[id]!=null||h.crawlCells068?.[id]!=null||
      h.camp===id||h.clos[id]||h.seen.includes(id)||h.polars.includes(id)||Tt.has(id)||Object.hasOwn(h.open,id)){
    clear=false;break scan
   }
   if(i===x&&j>=start&&j<=start+span)cells.push([id,zone])
   else apron.push([id,zone])
  }
  if(!clear)continue
  h.crawlBuffer068??={}
  for(const [id,zone] of apron){
   h.crawlBuffer068[id]=true;h.zones[zone]=0;h.pits[zone]=false
  }
  const key=cells[0][0],mid=8*start+4*span
  h.crawlCells068??={};h.crawls068??={}
  h.crawls068[key]={key,x:x*8,a:mid-length/2-.8,b:mid+length/2+.8,open:[false,false]}
  // Only the intermediate cell has no shaft or cover travel on the surface.
  if(span>=2)h.crawls068[key].surface613={[start+1]:'ABCDEFIJ'[Math.min(7,Math.floor(lt(x,z,6132)*8))]}
  for(const [id,zone] of cells){
   h.crawlCells068[id]=key;h.moods[id]=8;h.zones[zone]=0;h.pits[zone]=false
  }
  h.nextCrawl068=h.steps+185
  return
 }
}
function crawlAt068(id){return h.crawls068?.[h.crawlCells068?.[id]]}
function shaft068(c,z){return Math.abs(z-c.a)<.59?0:Math.abs(z-c.b)<.59?1:-1}
function crawlMove068(c,x,z,crouch){
 const dx=Math.abs(x-c.x)
 if(dx>.59||z<c.a-.59||z>c.b+.59)return false
 return crouch||shaft068(c,z)>=0
}
function safeCover068(x,z){
 const c=crawlAt068(Math.round(x/8)+','+Math.round(z/8))
 if(!c||Math.abs(x-c.x)>=.92)return true
 for(const [end,center] of [[0,c.a],[1,c.b]]){
  if(Math.abs(z-center)>=.92||!(c.open[end]||h.cover068?.key===c.key&&h.cover068.end===end))continue
  // A player already over the slab may always walk away.
  return Math.abs(h.x-c.x)<.92&&Math.abs(h.z-center)<.92
 }
 return true
}
function crawlAction068(ray){
 if(h.bridge810?.y>0)return
 if(h.crawlTransit068||h.cover068||h.outside||zt||h.deep04||h.deep057||jump217.lift)return
 const c=crawlAt068(Math.round(h.x/8)+','+Math.round(h.z/8))
 if(!c)return
 const inside=h.inCrawl068===c.key
 const {origin:o,direction:d}=ray
 if(inside?d.y<=.05:d.y>=-.05)return
 const t=((inside?-.09:0)-o.y)/d.y
 if(t<0||t>3.1||Math.abs(o.x+t*d.x-c.x)>.78)return
 for(const end of [0,1]){
  const z=end?c.b:c.a
  if(Math.abs(o.z+t*d.z-z)>.78)continue
  if(inside&&shaft068(c,h.z)!==end)return
  if(!c.open[end])return {kind:'slideCrawl',c,end}
  return {kind:inside?'exitCrawl':'enterCrawl',c,end}
 }
}
function useCrawl068({kind,c,end}){
 if(h.cover068||h.crawlTransit068)return false
 if(kind==='slideCrawl'){h.cover068={key:c.key,end,time:0}}
 else{
  const down=kind==='enterCrawl'
  h.crawlTransit068={key:c.key,end,down,x:h.x,z:h.z,pitch:h.pitch,time:0}
  if(down){delete h.bridge810;h.inCrawl068=c.key}
  land217()
 }
 mt();return true
}
function coverOffset068(c,end){
 if(c.open[end])return [1.68,-.15]
 const m=h.cover068
 if(m?.key!==c.key||m.end!==end)return [0,0]
 return [1.68*ease068(Math.max(0,(m.time-.24)/.86)),-.15*ease068(Math.min(1,m.time/.24))]
}
function crawlTick068(dt){
 const m=h.cover068
 if(m){
  const c=h.crawls068[m.key],z=m.end?c.b:c.a
  m.time=Math.min(1.1,m.time+dt)
  const mesh=Tt.get(c.x/8+','+Math.round(z/8))?.mesh
  const leaf=mesh?.userData.hatch068
  if(leaf){
   const [x,y]=coverOffset068(c,m.end),pos=mesh.geometry.attributes.position
   for(let k=0;k<leaf.xyz.length;k+=3){
    pos.array[leaf.start+k]=leaf.xyz[k]+x
    pos.array[leaf.start+k+1]=leaf.xyz[k+1]+y
   }
   dirty064(pos,leaf.start/3,(leaf.start+leaf.xyz.length)/3)
  }
  if(m.time>=1.1){c.open[m.end]=true;delete h.cover068;mt()}
 }
 const q=h.crawlTransit068
 if(!q)return
 const c=h.crawls068[q.key],z=q.end?c.b:c.a
 q.time=Math.min(1,q.time+dt/.95)
 const v=ease068(Math.min(1,q.time/.35))
 const stepOut=q.down?0:ease068(Math.max(0,(q.time-.78)/.22))
 h.x=q.x+(c.x-q.x)*v+(c.side&&!q.end?-c.side:-1)*1.25*stepOut;h.z=q.z+(z-q.z)*v;h.pitch=q.pitch*(1-ease068(q.time))
 if(q.time===1){
  if(!q.down){
   delete h.inCrawl068
   if(c.side){
    h.crouch=false
    if(!q.end){h.bridge810={x:c.hubX,z:c.hubZ,y:0};h.yaw=c.side*Math.PI/2}
    else delete h.bridge810
   }
  }
  else St('Clic milieu · S’accroupir pour traverser',3000)
  delete h.crawlTransit068;mt()
 }
}
function crawlHeight068(){
 const q=h.crawlTransit068
 if(!q)return h.inCrawl068?-2.6:0
 const v=ease068(Math.min(1,Math.max(0,(q.time-.35)/(q.down?.65:.43))))
 return -2.6*(q.down?v:1-v)
}
function crawlFloor068(c,Z,v,a,N,leaves,xe,tint){
 const end=Math.abs(c.a-Z)<4?0:Math.abs(c.b-Z)<4?1:-1
 const floor=(x,z,w,d)=>{
  N.push([a.length/3,a.length/3+36]);v(x,-.035,z,w,.07,d,12034410,c.surface613?.[Z/8]?97:2)
 }
 if(end<0)floor(0,0,8,8)
 else{
  const z=(end?c.b:c.a)-Z
  floor(-2.4,0,3.2,8);floor(2.4,0,3.2,8)
  floor(0,(z-4.8)/2,1.6,z+3.2);floor(0,(z+4.8)/2,1.6,3.2-z)
  const start=a.length
  v(0,-.036,z,1.55,.08,1.55,0x464948,83)
  for(const sign of [-1,1]){
   v(sign*.69,.006,z,.032,.014,1.4,0x85847e,83)
   v(0,.006,z+sign*.69,1.4,.014,.032,0x85847e,83)
   v(sign*.51,.008,z,.09,.018,.27,0x121211,83)
  }
  for(let n=-5;n<=5;n++)v(0,.007,z+n*.112,.87,.012,.029,0x77776d,83)
  const xyz=a.slice(start),[dx,dy]=coverOffset068(c,end)
  leaves.hatch={start,xyz}
  for(let i=start;i<a.length;i+=3){a[i]+=dx;a[i+1]+=dy}
  // Concrete well, recessed slot and metal climbing rungs.
  const cement=0xaba9a3
  v(-.9,-1.34,z,.2,2.52,1.6,cement,85)
  v(.9,-1.43,z,.2,2.34,1.6,cement,85)
  v(1.7,-.3,z,1.4,.08,1.6,cement,85)
  v(2.51,-.17,z,.12,.2,1.6,cement,85)
  for(const side of [-1,1])v(1.64,-.17,z+side*.84,1.68,.2,.08,cement,85)
  const s=end?1:-1
  v(0,-1.34,z+s*.9,2,2.52,.2,cement,85)
  // Stop the lintel at the top of the ceiling slab, with a recessed reveal.
  v(0,-.66,z-s*.9,1.6,1.18,.2,cement,85)
  v(0,-1.303,z-s*.814,1.606,.134,.082,0x69645a,86)
  for(let k=1;k<=8;k++)v(0,-.3*k,z+s*.712,.65,.043,.06,0xb29965,83)
 }
 const lo=Math.max(-4,c.a-Z+.8),hi=Math.min(4,c.b-Z-.8)
 if(hi>lo){
  const mid=(lo+hi)/2,len=hi-lo
  for(const s of [-1,1]){
   v(.88*s,-1.975,mid,.16,1.25,len,c.side?0xf2f0e8:16769157,c.side?93:1)
   v(.79*s,-2.54,mid,.03,.12,len,5322531,4)
  }
  v(0,-1.30,mid,1.6,.1,len,15785906,3)
  for(let n=lo+1.3;n<hi-.4;n+=3.4)v(0,-1.37,n,.43,.04,.87,0xfff3cb,84)
 }
 const from=Math.max(-4,c.a-Z-.8),to=Math.min(4,c.b-Z+.8)
 if(c.side){
  const len=to-from,mid=(to+from)/2
  v(0,-3.65,mid,1.7,.1,len,0x343640,83)
  for(const side of [-1,1])v(.85*side,-3.1,mid,.1,1,len,0x414244,83)
  if(end>=0)v(0,-3.1,end?to:from,1.65,1,.07,0x434445,83)
  pipes810(xe,tint,0,-3.1,mid,len,.45)
 }
 // HK grating: 100 mm centres, 200 mm crossbars, 2 m supports.
 for(let k=-8;k<=8;k++)v(k*.1,-2.624,(from+to)/2,.016,.048,to-from,0x646663,83)
 for(let k=0;from+k*.2<to-.001;k++){
  v(0,-2.633,from+k*.2,1.6,.062,.018,0x494b4a,83)
  if(k%10===5)v(0,-2.716,from+k*.2,1.6,.112,.068,0x303230,83)
 }
}
var taxiTexture068
function crawlDepth068(root,c,Z,leaf){
 root.userData.hatch068=leaf
 if(c.side)return
 const lo=Math.max(Z-4,c.a-.8),hi=Math.min(Z+4,c.b+.8),mid=(lo+hi)/2
 const bottom=-32.6
 // Widen the concrete shaft below the narrow steel walkway.
 const quads=[]
 const quad=(a,b,d,e)=>quads.push(...a,...b,...d,...a,...d,...e)
 for(const s of [-1,1]){
  for(let j=0;j<30;j++){
   const width=k=>s*(.8+Math.min(1,k/4)*1.18+.095*Math.sin(k*7.3+s))
   const y=-2.6-j
   quad([width(j),y,lo],[width(j),y,hi],[width(j+1),y-1,hi],[width(j+1),y-1,lo])
  }
  const z=s<0?c.a-.8:c.b+.8
  if(z>=lo&&z<=hi)quad([-2.2,-2.6,z],[2.2,-2.6,z],[2.2,bottom,z],[-2.2,bottom,z])
 }
 const geo=new Ot()
 geo.setAttribute('position',new ut(quads,3))
 const vs='varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
 function add(g,frag,uniforms){
  const mat=new jt({side:2,uniforms,vertexShader:vs,fragmentShader:'varying vec3 p;'+frag})
  const obj=new ot(g,mat);obj.userData.owned068=true;root.add(obj)
 }
 add(geo,`
 float hash(vec2 v){return fract(sin(dot(v,vec2(41.53,72.19)))*5432.87);}
 float noise(vec2 v){vec2 q=floor(v),f=smoothstep(0.,1.,fract(v));return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);}
 void main(){
 vec2 uv=vec2(p.z+p.x,p.y);float y=abs(p.y+2.6);
 float rough=.34*noise(uv*3.)+.23*noise(uv*13.)+.2*noise(uv*57.)+.23*noise(uv*vec2(7.,.45));
 float joints=step(.015,fract(y*.5))*step(.008,fract(uv.x*.33));
 float light=.12+.58*exp(-y*.27)+.21*exp((y-30.)*.34);
 gl_FragColor=vec4(vec3(.94,.91,.83)*(.28+rough)*light*(.62+.38*joints),1.);
 }`,{})
 const road=new Gt(4.4,hi-lo);road.rotateX(-Math.PI/2);road.translate(0,bottom,mid)
 if(!taxiTexture068)taxiTexture068=Nt.load('TAXI_DATA_068')
 add(road,`
 uniform sampler2D cab;uniform float clock;
 void main(){
 // 48 m between cabs at 6.8 m/s. World coordinates keep cell seams continuous.
 float offset=mod(p.z+clock*6.8,48.)-24.;
 vec2 uv=vec2(.5-offset/6.12,.151-p.x/6.12);
 float asphalt=.115+.055*fract(sin(dot(floor(p.xz*34.),vec2(52.,19.)))*4567.);
 vec3 color=vec3(asphalt)*vec3(.93,.96,1.)*(1.-.4*smoothstep(1.3,2.,abs(p.x)));
 if(abs(abs(p.x)-1.55)<.046)color=vec3(.68,.53,.2);
 float lamp=abs(abs(p.x)-.67);
 color+=vec3(1.,.86,.62)*.58*exp(-pow(lamp*2.2,2.)-abs(offset+3.1));
 color+=vec3(.78,.06,.018)*exp(-pow(lamp*5.,2.)-abs(offset-2.4)*3.);
 if(uv.x>.08&&uv.x<.92&&uv.y>.002&&uv.y<.30){
   vec4 taxi=texture2D(cab,uv);
   color=mix(color,taxi.rgb,taxi.a);
 }
 gl_FragColor=vec4(color,1.);
 }`,{clock:zn,cab:{value:taxiTexture068}})
 root.children.slice(-2).forEach(o=>o.position.x=c.x)
}

// Surface maps only know individual covers. A trip below never explores the floor above.
function hatchMarks068(ctx,visited){
 if(!h.crawls068||h.deep057)return
 ctx.save()
 for(const c of Object.values(h.crawls068)){
  for(let end=0;end<2;end++){
   const z=end?c.b:c.a
   if(!c.open[end]&&!visited.has(c.x/8+','+Math.round(z/8)))continue
   ctx.fillStyle='#292925';ctx.fillRect(c.x-.8,z-.8,1.6,1.6)
   ctx.fillStyle='#f1bc54';ctx.fillRect(c.x-.45,z-.45,.9,.9)
  }
 }
 ctx.restore()
}
