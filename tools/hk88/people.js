import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
function factory(id){
const sets=[
['Cerise b92e45 304664 942236','Jade 288574 e1d6b7 244042','Lavande a38fc8 354057 845485','Soleil e9ad49 496e94 166567','Marin 234774 b7ccda b83937','Ivoire f1e5ce 754338 435875'],
['Central ece0c7 383b42 564d47 842330 37221b 554e44','Victoria aacbe3 222c42 365273 d69e4a 693b24 35475a','Happy-Valley bfcbb4 453b31 48604b 613b2b 392718 927557','Kowloon e2b3ae 352e39 69384a 352439 221c24 473844','Wan-Chai ddbd89 263639 2f5b60 973d24 643521 5a4738','Minuit 58647e 1e202c 303140 c3ac88 202028 252533'],
['Pêche e68069 304060 45726d e7aa52','Lagon 45aaa7 464050 b75349 9a3645','Prune 844774 828595 e8b49c 344660','Citron eac34a 37517a 315395 3f7056','Ciel 81b2da b7a389 6f4c77 bc6851','Framboise bb345f 222a3b e59a54 537498']
][id]
const looks=[['Frange · Sneakers','Sans frange · Sneakers','Frange · Tongs','Sans frange · Tongs'],['Complet','Gilet et cravate','Casquette seule','Chemise seule'],['Avec sac · Tongs','Sans sac · Tongs','Avec sac · Pieds nus','Sans sac · Pieds nus']][id]
const variants=[{label:'Tenue d’origine',colors:[],v:0}]
sets.forEach(row=>{let [title,...colors]=row.split(' ');looks.forEach((tag,v)=>variants.push({label:(id===0?'A14-':'AWM'[id])+String(variants.length).padStart(2,'0')+' · '+title.replace('-',' ')+' · '+tag,colors,v:id===1?v:v%2,bare:id===2&&v>=2,tongs:id===0&&v>=2}))})
const cloth=[{Camisole:[0,.80],Denim_shorts:[1,.38],Canvas_shoes:[2,.31]},{FS_Shirt:[0,.73],TT_color:[1,.068],FS_waistcoat:[2,.41],FS_Tie:[3,.17],shoes_001:[4,.032],Flat_Cap:[5,.25]},{clothes:[0,.61],bag:[2,.78],flipflops:[3,.38],pink:[3,1]}][id]
function shoes(root){
 let leg,nails,canvas
 root.traverse(o=>{if(o.isMesh)switch(o.material.name){
 case 'Std_Skin_Leg':leg=o;break
 case 'Std_Nails':nails=o;break
 case 'Canvas_shoes':canvas=o;break
 }})
 const bare=leg.geometry,closed=bare.clone(),p=closed.attributes.position
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  if(y>=12)continue
  // Keep the Achilles and malleoli intact above the back of the collar.
  const s=Math.sign(x),fore=T.MathUtils.smoothstep(z,1,8)
  const heel=1-T.MathUtils.smoothstep(y,3,7.6),front=fore*(1-T.MathUtils.smoothstep(y,7,11))
  const width=1-.24*(1-T.MathUtils.smoothstep(y,6,11.5))*(1-fore)-.42*front
  p.setXYZ(i,s*(8.7+(Math.abs(x)-8.7)*width),Math.max(3.6,y),z*(1-.13*heel*(1-fore)-.48*front))
 }
 const hands=nails.geometry.clone(),idx=hands.index.array,kept=[]
 for(let i=0;i<idx.length;i+=3)if(hands.attributes.position.getY(idx[i])>40)kept.push(...idx.slice(i,i+3))
 hands.setIndex(kept)
 const all=nails.geometry,parts=[],a=bare.attributes
 function add(g,color){
  let joints=[],weights=[],q=g.attributes.position
  for(let i=0;i<q.count;i++){
   let x=q.getX(i),y=q.getY(i),z=q.getZ(i),best=Infinity,j
   for(let k=0;k<p.count;k++){
    let d=(x-a.position.getX(k))**2+(y-a.position.getY(k))**2+(z-a.position.getZ(k))**2
    if(d<best){best=d;j=k}
   }
   for(let k=0;k<4;k++){joints.push(a.skinIndex.getComponent(j,k));weights.push(a.skinWeight.getComponent(j,k))}
  }
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
  let m=new T.SkinnedMesh(g,new T.MeshStandardMaterial({color,roughness:.76,side:T.DoubleSide}))
  m.position.copy(leg.position);m.quaternion.copy(leg.quaternion);m.scale.copy(leg.scale);m.bind(leg.skeleton,leg.bindMatrix);m.frustumCulled=false;leg.parent.add(m);parts.push(m)
 }
 for(let side of [-1,1]){
  let shape=new T.Shape()
  shape.moveTo(8.65,-6.8);shape.bezierCurveTo(3,-6.8,5,1,4.2,8);shape.bezierCurveTo(3.4,16.7,5.4,19.3,8,19.2);shape.bezierCurveTo(12,19,15.1,15.5,14.4,9);shape.bezierCurveTo(13.4,2,14,-6.8,8.65,-6.8)
  function sole(y,depth,c){
   let g=new T.ExtrudeGeometry(shape,{depth,curveSegments:7,bevelSegments:1,bevelThickness:.09,bevelSize:.08})
   g.rotateX(Math.PI/2);g.scale(side,1,1);g.translate(0,y,0);add(g,c)
  }
  sole(1.87,1.6,0x202837);sole(2.54,.52,0xefd9ac)
  for(let dir of [-1,1]){
   let path=[[7.85,2.25,14.6],[7.85,5.8,14.3],[8.02+dir*1.08,6.72,12.8],[8.45+dir*3.1,7.65,9.6],[8.75+dir*4.24,6.8,6.9],[8.75+dir*4.35,2.25,4.8]]
   add(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(([x,y,z])=>new T.Vector3(x*side,y,z))),14,.47,7,false),0xd33934)
  }
 }
 return (open,tint)=>{if(open)for(let m of parts)if(m.geometry.type==='TubeGeometry')m.material.color.set('#'+tint);canvas.visible=!open;leg.geometry=open?bare:closed;nails.geometry=open?all:hands;for(let m of parts)m.visible=open}
}

function walkShoes(root){
 let flip
 root.traverse(o=>{if(o.isMesh&&o.material.name==='flipflops')flip=o})
 const base=root.position.y
 return bare=>{flip.visible=!bare;root.position.y=base-(bare?.010:0)}
}
function fit(root){
 const smooth=T.MathUtils.smoothstep
 const depth=(x,y,z)=>{
  const a=Math.abs(x),limit=10.1-.023*x*x-.035*Math.max(0,y-132)
  const gap=z-limit
  return .5*(gap+Math.sqrt(gap*gap+1.2))*smooth(y,113,123)*(1-smooth(y,137,146))*smooth(z,-1,5)*(1-smooth(a,13.8,18))
 }
 const meshes=[]
 root.traverse(o=>{
  if(!o.isMesh||!['Camisole','Std_Skin_Body'].includes(o.material.name))return
  const base=o.geometry,cache=[base]
  meshes.push(level=>{
   if(!cache[level]){
    const g=base.clone(),p=g.attributes.position,n=g.attributes.normal,d=.34,v=new T.Vector3()
    for(let k=0;k<p.count;k++){
     const x=p.getX(k),y=p.getY(k),z=p.getZ(k),w=depth(x,y,z)
     if(!w)continue
     const clearance=o.material.name==="Std_Skin_Body"?0.65*smooth(y,117,126)*(1-smooth(y,134,141))*smooth(z,2,9)*(1-smooth(Math.abs(x),11,16)):0;p.setZ(k,z-d*w-clearance)
     const dx=50*d*(depth(x+.01,y,z)-depth(x-.01,y,z)),dy=50*d*(depth(x,y+.01,z)-depth(x,y-.01,z)),dz=50*d*(depth(x,y,z+.01)-depth(x,y,z-.01))
     const nz=n.getZ(k)/(1-dz)
     v.set(n.getX(k)+dx*nz,n.getY(k)+dy*nz,nz).normalize()
     n.setXYZ(k,v.x,v.y,v.z)
    }
    g.computeBoundingSphere();cache[level]=g
   }
   o.geometry=cache[level]
  })
 })
 return i=>meshes.forEach(f=>f(i?1:0))
}
function wardrobe(root){
 let changes=[],seen=new Set()
 root.traverse(o=>{
 if(!o.isMesh)return
 let k=o.material.name;seen.add(k)
 if(['Hair_Transparency','Flat_Cap','FS_waistcoat','FS_Tie','bag'].includes(k))
 changes.push(({v})=>o.visible=k==='Flat_Cap'?v%2===0:v<(['FS_waistcoat','FS_Tie'].includes(k)?2:1))
 if(!cloth[k])return
 const [slot,mid]=cloth[k],m=o.material=o.material.clone(),u={shadeA:{value:new T.Color()},shadeB:{value:new T.Color()},dye:{value:0}}
 changes.push(({colors})=>{u.dye.value=colors.length?1:0;if(colors.length){u.shadeA.value.set('#'+colors[slot]);u.shadeB.value.set('#'+colors[1])}})
 m.customProgramCacheKey=()=> 'dye'+k
 m.onBeforeCompile=s=>{
 Object.assign(s.uniforms,u)
 s.fragmentShader='uniform vec3 shadeA,shadeB; uniform float dye;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 if(dye>0.5){
 vec3 px=sqrt(max(diffuseColor.rgb,vec3(0.)));
 float grey=dot(px,vec3(.299,.587,.114));
 float maskD=1.;vec3 hueD=shadeA;float midD=${mid.toFixed(3)};
 ${({Canvas_shoes:'maskD=smoothstep(.05,.21,px.r-px.g);',Denim_shorts:'maskD=1.-smoothstep(.02,.14,px.r-px.b);',clothes:'maskD=smoothstep(.025,.095,px.b-px.g);if(vMapUv.y>.60 && px.b-px.g<.052 && px.r<.65){midD=.24;hueD=shadeB;maskD=smoothstep(.04,.15,grey);}',bag:'maskD=smoothstep(.03,.20,px.g-px.r);',pink:'grey=1.;',shoes_001:'grey=.024+grey*.35; maskD=1.-smoothstep(.28,.65,grey);',TT_color:'grey=.018+grey*.75;'})[k]||''}
 diffuseColor.rgb=mix(diffuseColor.rgb,hueD*pow(clamp(grey/midD,0.,1.68),1.65),maskD);
 }`)
 }
 })

 const adjust=id===0?fit(root):null
 const apply=id===0?shoes(root):id===2?walkShoes(root):null
 return i=>{changes.forEach(f=>f(variants[i]));if(adjust)adjust(i);if(apply)apply(id===2?!!variants[i].bare:!!variants[i].tongs,variants[i].colors[2])}

}
// Bake an in-place cycle in each rig's own joint coordinates.
function stride(root){
 const V=T.Vector3,Q=T.Quaternion,vec=(...p)=>new V(...p),rot=(x,y,z)=>new Q().setFromEuler(new T.Euler(x,y,z,'YXZ'))
 const bones={},rest=new Map(),times=[],tracks=new Map(),pos=b=>b.getWorldPosition(vec()),world=b=>b.getWorldQuaternion(new Q())
 root.updateMatrixWorld(true)
 root.traverse(b=>{if(b.name.startsWith('CC_Base_')){bones[b.name.replace(/^CC_Base_/,'').replace(/_\d+$/,'')]=b;rest.set(b,{q:world(b),p:pos(b),local:b.quaternion.clone()})}})
 const hip=bones.Hip,origin=rest.get(hip).p,local=hip.position.clone(),base=b=>rest.get(b).p.clone()
 const yaw=Math.atan2(base(bones.L_Thigh).z-base(bones.R_Thigh).z,base(bones.L_Thigh).x-base(bones.R_Thigh).x)
 const align=rot(0,yaw,0),line=(b,c)=>base(c).sub(base(b)).applyQuaternion(align)
 const length=line(bones.L_Thigh,bones.L_Calf).length()+line(bones.L_Calf,bones.L_Foot).length()
 const duration=id?1.18:1.08,pi=Math.PI,step=id?.327:.349
 function record(b,prop){
  const key=b.name+'.'+prop
  if(!tracks.has(key))tracks.set(key,[])
  tracks.get(key).push(...b[prop].toArray())
 }
 function pose(b,q){
  b.quaternion.copy(world(b.parent).invert().multiply(q).multiply(align).multiply(rest.get(b).q)).normalize()
  record(b,'quaternion')
 }
 function aim(b,c,to){
  pose(b,new Q().setFromUnitVectors(line(b,c).normalize(),to.normalize()))
 }
 // Periodic cubic interpolation, including heel strike and toe-off.
 function curve(u,a){
  const n=a.length,t=u*n,i=Math.floor(t),f=t-i,A=a[(i+n-1)%n],B=a[i%n],C=a[(i+1)%n],D=a[(i+2)%n]
  return B+.5*f*(C-A+f*(2*A-5*B+4*C-D+f*(3*(B-C)+D-A)))
 }
 for(let k=0;k<=80;k++){
  const t=(k%80)/80,h=t*pi*2,swing=Math.cos(h-.22),sway=Math.sin(h-.26)
  times.push(k*duration/80)
  const drop=.056+.023*Math.cos(2*h-.7)
  hip.position.copy(hip.parent.worldToLocal(origin.clone().add(vec(.032*sway,-drop,0).multiplyScalar(length))))
  record(hip,'position')
  pose(hip,rot(0,-.071*swing,-.033*sway))
  pose(bones.Spine01,rot(.023,.017*swing,.012*sway))
  pose(bones.Spine02,rot(.035,.09*swing,.019*sway))
  pose(bones.Head,rot(.012, .014*swing,.008*sway))
  for(let s of [1,-1]){
   const joint=n=>bones[(s>0?'L_':'R_')+n],th=joint('Thigh'),calf=joint('Calf'),foot=joint('Foot')
   const u=(t+(s<0?.5:0))%1
   const z=step*curve(u,[1,.67,.34,.01,-.32,-.65,-.94,-.77,-.12,.63])
   const lift=curve(u,[.021,0,0,0,0,.016,.094,.161,.128,.072])
   const pitch=curve(u,[-.215,0,0,0,0,.10,.49,.68,.34,-.062])
   const ankle=vec(s*(id?.084:.068)*length,base(foot).y+Math.max(0,lift)*length,origin.z+(z-.013)*length)
   const delta=ankle.sub(pos(th)),a=line(th,calf).length(),b=line(calf,foot).length(),d=Math.min(a+b-.00001,delta.length())
   delta.normalize()
   const fwd=vec(s*.066,0,1);fwd.addScaledVector(delta,-fwd.dot(delta)).normalize()
   const along=(a*a-b*b+d*d)/(2*d),knee=delta.clone().multiplyScalar(along).addScaledVector(fwd,Math.sqrt(Math.max(0,a*a-along*along)))
   aim(th,calf,knee.clone());aim(calf,foot,delta.multiplyScalar(d).sub(knee))
   pose(foot,rot(pitch,0,0));pose(joint('ToeBase'),rot(Math.max(0,pitch-.49),0,0))
   const arm=joint('Upperarm'),elbow=joint('Forearm'),hand=joint('Hand'),sweep=-s*(id?.24:.31)*Math.cos(h-.33)
   aim(arm,elbow,vec(s*(id?.195:.25),-1,sweep-.09))
   aim(elbow,hand,vec(s*(id?-.025:.07),-1,sweep+.18))
  }
 }
 hip.position.copy(local)
 rest.forEach((r,b)=>b.quaternion.copy(r.local))
 root.updateMatrixWorld(true)
 return new T.AnimationClip('Marche HK',duration,[...tracks].map(([key,data])=>new (key.endsWith('.position')?T.VectorKeyframeTrack:T.QuaternionKeyframeTrack)(key,times,data)))
}

return {wardrobe,stride,variants}}
const templates=[],names=['Alina','Wong','Walk'],rules=names.map((_,i)=>factory(i))
let pending
function profile(i,d){
 const count=templates.length||3,n=(i*25+d*17)%(24*count),id=n%count,index=Math.floor(n/count)+1
 return {id,index,height:[1.71,1.79,1.34][id],cycle:[1.16,1.08,1.23][id],pace:[1,.96,.89][id]}
}
function load(){return pending??=(async()=>{
 for(const [id,name] of names.entries()){
  try{await new Promise((ok,no)=>{const tag=document.createElement('script');tag.src=name+'88.js';tag.onload=()=>{tag.remove();ok()};tag.onerror=no;document.head.appendChild(tag)})}catch(err){if(name!=='Walk')throw err;console.info('HK88: optional Walk88.js absent, using 48 profiles');continue}
  const b=atob(window.dataHK88);delete window.dataHK88
  const bytes=new Uint8Array(b.length);for(let i=0;i<b.length;i++)bytes[i]=b.charCodeAt(i)
  const {scene,animations}=await new GLTFLoader().parseAsync(bytes.buffer,'')
  scene.updateMatrixWorld(true)
  const box=new T.Box3().setFromObject(scene,true)
  const clip=id===2?animations[0]:rules[id].stride(scene)
  scene.traverse(m=>{
   if(!m.isMesh)return
   let a=m.material
   m.material=new T.MeshBasicMaterial({name:a.name,color:a.color,map:a.map,transparent:a.transparent,side:a.side,depthWrite:a.depthWrite,opacity:a.opacity,alphaTest:a.alphaTest})
   m.frustumCulled=false
  })
  templates.push({scene,clip,box})
  await new Promise(ok=>setTimeout(ok,0))
 }
})()}
function relaxed90(root){
 const joints=[]
 root.updateMatrixWorld(true)
 for(const side of ['L','R']){
  const bone={}
  root.traverse(n=>{if(n.isBone&&n.name.startsWith('CC_Base_'+side+'_'))bone[n.name.split('_')[3]]=n})
  if(!bone.Hand||!bone.Index1||!bone.Pinky1)continue
  const world=n=>n.getWorldPosition(n.position.clone())
  // Curl about the knuckle line in each phalanx's own bind frame.
  const across=world(bone.Index1).sub(world(bone.Pinky1)).normalize().multiplyScalar(side==='L'?-1:1)
  for(const [name,angles] of Object.entries({Index:[10,16,7],Mid:[13,21,9],Ring:[16,25,11],Pinky:[19,28,12],Thumb:[4,8,6]})){
   angles.forEach((angle,i)=>{
    const n=bone[name+(i+1)]
    if(!n)return
    const axis=across.clone().applyQuaternion(n.getWorldQuaternion(n.quaternion.clone()).invert())
    joints.push([n,n.quaternion.clone(),n.quaternion.clone().setFromAxisAngle(axis,angle*Math.PI/180)])
   })
  }
 }
 return after=>{for(const [n,rest,delta] of joints)if(after)n.quaternion.multiply(delta);else n.quaternion.copy(rest)}
}
function create(p){
 const {id,index}=p,{scene,clip,box}=templates[id],root=clone(scene),o=new T.Group(),holder=new T.Group()
 const originals=new Set()
 root.traverse(m=>{if(m.isMesh)originals.add(m.geometry)})
 rules[id].wardrobe(root)(index)
 const mats=[],geos=new Set(),skeletons=new Set(),far=[]
 root.traverse(m=>{
  if(!m.isMesh)return
  if(m.skeleton)skeletons.add(m.skeleton)
  if(!originals.has(m.geometry))geos.add(m.geometry)
  if(!m.visible)return
  const src=m.material
  const mat=m.material=src.isMeshBasicMaterial?src.clone():new T.MeshBasicMaterial({color:src.color,side:src.side})
  const before=src.onBeforeCompile,key=src.customProgramCacheKey(),light={value:.84}
  mat.customProgramCacheKey=()=>key+'hk88'
  mat.onBeforeCompile=shader=>{
   before.call(src,shader);shader.uniforms.street88=light
   shader.vertexShader='varying float shade88;\n'+shader.vertexShader.replace('#include <begin_vertex>',`shade88=.81+.24*dot(normalize(normalMatrix*normal),normalize(vec3(-.38,.83,.44)));
   #include <begin_vertex>`)
   shader.fragmentShader='varying float shade88;uniform float street88;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=shade88*street88;')
  }
  mats.push([mat,light])
  if(/Tongue|Eyelash|Tearline|Teeth|Occlusion|Cornea|caruncles|eyelashes|teeth|mouth/.test(src.name))far.push(m)
 })
 const scale=p.height/(box.max.y-box.min.y)
 holder.scale.setScalar(scale);holder.position.y=-box.min.y*scale
 holder.add(root);o.add(holder)
 const relax=id<2?relaxed90(root):null
 const mixer=new T.AnimationMixer(root),action=mixer.clipAction(clip).play()
 let prev=-10,lit=-1,detail=true
 o.userData.look=p
 o.step=(v,l,dist)=>{
  o.visible=true;o.position.set(v.x,.012,v.z);o.rotation.y=v.angle
  if(lit!==l){for(const [,u] of mats)u.value=l;lit=l}
  if(detail!==(dist<8)){detail=dist<8;for(const m of far)m.visible=detail}
  const t=v.stride>.01?v.phase/(Math.PI*2):.25
  if(Math.abs(t-prev)>(dist<6?0:dist<14?.04:.08)){relax?.(false);mixer.setTime((t%1)*clip.duration);relax?.(true);prev=t}
 }
 o.dispose88=()=>{action.stop();mixer.uncacheRoot(root);for(const [mat] of mats)mat.dispose();geos.forEach(g=>g.dispose());skeletons.forEach(s=>s.dispose())}
 return o
}
window.hk88={load,create,profile}
