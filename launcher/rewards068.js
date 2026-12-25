const poolBooks068=BOOK_DATA068
const asset068=file=>'assets/rewards068/'+file
const poolPhotos068=Array.from({length:10},(_,i)=>asset068('P'+(i+1)+'.webp'))
const goldTitles068=['Wind Over Neon City','Paper Cranes for a Ghost','Magnetic Dust']
function tapeIds068(){return h.tapes.map((_,i)=>i).concat(Object.values(h.gold068||{}).sort((a,b)=>a-b))}
function poolAlbum068(){
 const ids=Object.values(h.poolPhotos068||{}).sort((a,b)=>a-b)
 let list=re('poolIcons068')
 if(!list){list=document.createElement('div');list.id='poolIcons068';list.style.cssText='display:flex;flex-wrap:wrap;gap:6px';const title=document.createElement('h3');title.id='poolCount068';re('rolls215').after(title,list)}
 list.replaceChildren()
 re('poolCount068').textContent='Polaroids de piscine · '+ids.length+'/10'
 for(const id of ids){
  const button=document.createElement('button')
  button.title='P'+(id+1);button.setAttribute('aria-label',button.title)
  button.style.cssText='width:18%;aspect-ratio:4/5;background:center/cover url("'+poolPhotos068[id]+'");padding:0'
  button.onclick=()=>{Zf(null,true);Ys(Ki.indexOf(id))}
  list.append(button)
 }
}
let poolGallery068=false
function goldLabel068(el,id){
 el.style.filter=id>=12?'sepia(1) saturate(3.8) brightness(1.23)':''
 if(id>=12)el.style.backgroundPosition=((id-12)*100/3)+'% 0%'
}
// The same room keeps its assignments even when rewards are collected out of order.
function rewardPlan068(key){
 const plans=h.poolPlans068??={}
 if(plans[key])return plans[key]
 const index=Object.keys(plans).length
 const doors=[]
 for(let y=-18;y<=-3;y+=3)for(let s=0;s<4;s++)for(const t of [-6,-2,2,6]){
  const door=passage068(key,y,s,t)
  if(!door.empty){
   const r=s%2?9.48:-9.48
   doors.push({x:s<2?r:t,z:s<2?t:r,y,id:door.id})
  }
 }
 const [a,b]=key.split(',').map(Number)
 return plans[key]={book:index%10,door:doors[Math.floor(lt(a,b,6831)*doors.length)%doors.length]}
}
function rewardAvailable068(data,key,max){
 return data?.[key]==null&&Object.keys(data||{}).length<max
}
function pickPool068(b,x,z){
 if(b.climb||b.stairs)return
 if(b.wet){
  if(b.y< -22.24&&Math.hypot(x,z)<1.55&&rewardAvailable068(h.poolPhotos068,b.key,10))return 'photo'
  return
 }
 if(!b.ground||b.y>=0)return
 if(b.y===-3&&z> -11.51&&x>2.53&&x<4.19&&aim069(x,z,false,-11.51,3.36,1.44,2)&&Math.hypot(x-3.36,z+11.42)<1.63)return 'read'
 const door=h.poolPlans068?.[b.key]?.door
 if(door&&door.y===b.y&&Math.hypot(x-door.x,z-door.z)<1.26&&edge068(x,z)>8.4&&rewardAvailable068(h.gold068,b.key,3))return 'gold'
}
function takePool068(b,kind){
 const key=b.key
 if(kind==='read'){
  book065=poolBooks068[rewardPlan068(key).book];spread065=0;rt('tome065');paintBook065()
  return
 }
 const photo=kind==='photo',data=photo?(h.poolPhotos068??={}):(h.gold068??={})
 if(!rewardAvailable068(data,key,photo?10:3))return
 const id=data[key]=Object.keys(data).length+(photo?0:12)
 if(!photo)Ni=id
 syncPool068()
 mt();St(photo?'Polaroid de piscine P'+(id+1):'K7 dorée '+(id+1)+' · '+goldTitles068[id-12])
}
function syncPool068(){
 for(const key of Object.keys(h.poolPlans068||{})){
  const drops=Tt.get(key)?.mesh.userData.drops068
  if(!drops)continue
  for(const m of drops.photo)m.visible=rewardAvailable068(h.poolPhotos068,key,10)
  for(const m of drops.gold)m.visible=rewardAvailable068(h.gold068,key,3)
 }
}
const rewardMaps068=new Map()
function prizeMap068(src){
 if(!rewardMaps068.has(src)){
  const tex=Nt.load(src);tex.colorSpace='srgb';rewardMaps068.set(src,tex)
 }
 return rewardMaps068.get(src)
}
function rewards068(root,key,X,Z){
 const plan=rewardPlan068(key),d=plan.door
 const drops=root.userData.drops068={photo:[],gold:[]}
 function add(g,m,x,y,z,list){
  const obj=new ot(g,m);obj.position.set(X+x,y,Z+z);root.add(obj);list?.push(obj);return obj
 }
 const block=(x,y,z,w,t,l,color,list)=>add(new vn(w,t,l),steel068(color),x,y,z,list)
 const wood=0x65412d
 stairSky068(root,X,Z)
 if(rewardAvailable068(h.poolPhotos068,key,10)){
  const src=poolPhotos068[Object.keys(h.poolPhotos068||{}).length]
  block(0,-23.058,0,.46,.025,.56,0xfff5dd,drops.photo)
  const face=add(new Gt(.44,.54),new Ft({map:prizeMap068(src)}),0,-23.043,0,drops.photo)
  face.rotation.x=-Math.PI/2;face.userData.owned068=true
 }
 if(d&&rewardAvailable068(h.gold068,key,3)){
  const {x,y,z}=d
  block(x,y+.37,z,.52,.74,.52,wood,drops.gold)
  block(x,y+.76,z,.61,.05,.61,0xad875a,drops.gold)
  block(x,y+.8,z,.212,.029,.138,0xab7721,drops.gold)
  const label=add(new vn(.207,.002,.131),goldenFace068(Object.keys(h.gold068||{}).length),x,y+.815,z,drops.gold)
  label.userData.owned068=true
 }
}
// Shared with Cathy's note shelves. Coordinates refer to the back panel.
function noteCase068(box,x,z){
 box(x,1,z,1.44,2,.08,4464136,4,true)
 for(const s of [-1,1])box(x+.69*s,1,z+.18,.07,2,.42,10182715,4,true)
 for(let k=0;k<6;k++)box(x,.06+k*.38,z+.18,1.4,.055,.41,10182715,4,true)
}
function noteRow068(box,x,z,colors){
 for(let k=0;k<7;k++)box(x-.54+k*.089,.995,z+.17,.084,.3,.26,colors[k%colors.length])
}
function stairSky068(root,X,Z){
 // One continuous cloud field across all four faces. No per-frame texture uploads.
 const points=[]
 function strip(x,z,dx,dz,y){
  const a=[x,y-.204,z],b=[x+dx,y-.204,z+dz],c=[x+dx,y+.004,z+dz],d=[x,y+.004,z]
  points.push(...a,...b,...c,...a,...c,...d)
 }
 for(let y=-15;y<=0;y+=3){
  strip(-4.25,-12,8.5,0,y)
  // The corridor slab already seals the front at z=-10.
  for(const s of [-1,1])strip(s*4.25,-12,0,2,y)
 }
 const g=new Ot();g.setAttribute('position',new ut(new Float32Array(points),3))
 const mat=storm319()
 mat.side=2;mat.uniforms.clock=zn
 mat.fragmentShader=`uniform sampler2D clouds;uniform float clock;varying vec3 ray319;
 void main(){
  vec3 d=normalize(ray319);
  vec2 uv=.5+.34*vec2(d.x-.32*d.z,d.y);
  uv+=vec2(.095*sin(.13*clock+d.z),.055*cos(.09*clock+d.x));
  vec3 sky=texture2D(clouds,uv).rgb;
  vec3 haze=texture2D(clouds,1.-uv*.78-.1+vec2(.065*cos(.18*clock),0.)).rgb;
  gl_FragColor=vec4(.82*sky+.4*haze+vec3(.006,.012,.016),1.);
  #include <colorspace_fragment>
 }`
 const mesh=new ot(g,mat);mesh.name='Stair cloud slits';mesh.position.set(X,0,Z)
 mesh.userData.owned068=true;root.add(mesh)
}
function goldenFace068(index){
 // Sample the sofa cassette atlas with its original inset and row orientation.
 return new jt({uniforms:{sheet:Zr.uniforms.hintTex,index:{value:index}},
  vertexShader:`varying vec2 st;
  void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D sheet;uniform float index;varying vec2 st;
  void main(){
   vec2 p=(vec2(index*512.,1240.)+vec2(2.)+vec2(508.,316.)*st)/vec2(2048.,1560.);
   float value=dot(texture2D(sheet,p).rgb,vec3(.299,.587,.114));
   vec3 gold=mix(vec3(.052,.032,.009),vec3(1.,.69,.14),value);
   gold+=vec3(.17,.21,.41)*smoothstep(.77,1.,value);
   gl_FragColor=vec4(gold,1.);
  }`})
}
