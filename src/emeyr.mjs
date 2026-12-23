import * as T from "three"
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js"
import {mergeGeometries} from "three/examples/jsm/utils/BufferGeometryUtils.js"
const tau=Math.PI*2,{sin,cos,pow,abs}=Math,V=(...p)=>new T.Vector3(...p)
function build(atlas){
 const root=new T.Group(),boat=new T.Group(),person=new T.Group(),lamp=new T.Group()
 root.add(boat,person,lamp)
 let seed=82
 function rnd(){return (seed=seed*16807%2147483647)/2147483647}
 const mat=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.87,side:2,...o})
 function grain(){
 let c=document.createElement("canvas");c.width=512;c.height=128
 let ctx=c.getContext('2d');ctx.fillStyle='#cab6a0';ctx.fillRect(0,0,512,128)
 for(let i=0;i<1800;i++){
 let a=rnd()*640-130,b=rnd()*128
 ctx.strokeStyle=rnd()<.36?'#fff0c944':'#331b1244';ctx.lineWidth=.24+rnd()
 ctx.beginPath();ctx.moveTo(a,b);ctx.quadraticCurveTo(a+60,b+3*rnd(),a+200*rnd(),b);ctx.stroke()
 }
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex
 }
 const map=grain(),wood=[0x805039,0x6d4637,0x96674a,0x624031].map(k=>mat(k,{map,bumpMap:map,bumpScale:.025})),trim=mat(0x563c30),metal=mat(0x795334,{metalness:.52,roughness:.45}),rope=mat(0xad875a),iron=mat(0x302626)
 function mesh(parent,g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
 const box=(p,m,x,y,z,a,b,c)=>mesh(p,new T.BoxGeometry(a,b,c),m,x,y,z)
 const tube=(p,m,arr,r,n=18)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(arr.map(a=>V(...a))),n,r,7,false),m)
 const cyl=(p,m,x,y,z,r,R,h,n=12)=>mesh(p,new T.CylinderGeometry(r,R,h,n),m,x,y,z)
 function surface(p,m,w,h,fn){
 let pos=[],uv=[],idx=[]
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
 let u=i/w,v=j/h,k=pos.length/3;pos.push(...fn(u,v));uv.push(u,v)
 if(i<w&&j<h)idx.push(k,k+1,k+w+1,k+1,k+w+2,k+w+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(p,g,m)
 }
 const hull=(a,v,s)=>[a*(2.08+.23*v),-.49+.81*v+(.45+.25*v)*a**6+.085*a,s*((.38+.36*Math.sqrt(v))*(1-a*a)+.013)]
 for(let s of [-1,1]){
 for(let j=0;j<7;j++){
 surface(boat,wood[j%4],48,3,(u,v)=>hull(2*u-1,(j+v)/7,s))
 const arc=Array.from({length:25},(_,i)=>hull(i/12-1,j/7,s))
 tube(boat,trim,arc,.009,44)
 }
 for(let j of [1,.89])tube(boat,j===1?wood[2]:metal,Array.from({length:25},(_,i)=>hull(i/12-1,j,s)),j===1?.048:.016,48)
 for(let i=-8;i<=8;i+=2)tube(boat,trim,[0,.32,.67,.98].map(v=>{let [x,y,z]=hull(i/10,v,s);return [x*.97,y+.038,z*.84]}),.035)
 tube(boat,wood[1],[0,.45,.9,1.12].map(v=>hull(s,v,0)),.066)
 for(let i=0;i<6;i++){
 let [x,y]=hull(s,.8+i*.021,0)
 mesh(boat,new T.TorusGeometry(.082,.014,6,18),rope,x,y,0).rotation.x=1.57
 }
 }
 surface(boat,wood[1],48,1,(u,v)=>hull(2*u-1,0,v*2-1));for(let i=-5;i<=5;i++)box(boat,wood[(i+5)%4],0,-.046,.094*i,3.10-.31*abs(i),.09,.092)
 for(let x of [-1.27,.91])box(boat,wood[2],x,.23,0,.29,.085,x>0?1.08:.88)
 const hook=[[1.36,.04,-.24],[1.46,1.45,-.24],[1.58,1.86,-.24],[1.91,2.01,-.24],[2.06,1.87,-.24],[2,1.77,-.24],[1.91,1.825,-.24]]
 tube(boat,metal,hook,.026,44)
 for(let y of [.35,.4,1.42,1.47])cyl(boat,metal,1.36+.076*y,y,-.24,.05,.05,.035)
 lamp.position.set(1.99,1.79,-.24)
 mesh(lamp,new T.TorusGeometry(.06,.009,6,18),metal,0,-.053,0)
 cyl(lamp,metal,0,-.148,0,.04,.155,.083,8)
 cyl(lamp,iron,0,-.195,0,.16,.16,.02,8)
 cyl(lamp,metal,0,-.49,0,.153,.075,.049,8)
 cyl(lamp,metal,0,-.54,0,.05,.011,.058,8)
 for(let i=0;i<8;i++)cyl(lamp,iron,.131*cos(i*tau/8),-.33,.131*sin(i*tau/8),.009,.009,.27,6)
 cyl(lamp,new T.MeshBasicMaterial({color:0xffdc87}),0,-.33,0,.129,.129,.27,8)
 const point=new T.PointLight(0xffa54f,5,5);point.position.y=-.33;lamp.add(point)
 person.position.x=-.14
 const cloth=mat(0x101015,{bumpMap:map,bumpScale:.016}),cloak=mat(0x1b1a20,{bumpMap:map,bumpScale:.022}),lining=mat(0x040406),hem=mat(0x242329)
 const ball=(p,m,x,y,z,a,b,c)=>{let o=mesh(p,new T.SphereGeometry(1,14,10),m,x,y,z);o.scale.set(a,b,c);return o}
 function dress(m,rows,fold){
 surface(person,m,96,rows.length-1,(u,v)=>{
 const [y,x,z,d=0]=rows[Math.round(v*(rows.length-1))],a=u*tau
 const r=1+fold*(.08*sin(15*a+y)+.043*cos(24*a-2*y)+.036*sin(7*a))
 return [x*sin(a)*r,y,z*cos(a)*r+d]
 })
 }
 dress(cloth,[[.006,.34,.3],[.08,.33,.285],[.52,.257,.221],[1.11,.183,.15],[1.36,.205,.16],[1.6,.242,.148],[1.69,.22,.13],[1.76,.105,.109]],1)
 dress(cloak,[[1.36,.26,.2],[1.5,.3,.21],[1.62,.29,.19],[1.71,.19,.151],[1.775,.122,.135]],.65)
 for(let side of [-1,1]){
 surface(person,cloak,28,20,(u,v)=>{
 let y=.04+v*1.65+.034*sin(u*27)*(1-v),a=.22+.28*(1-v)+u*2.55
 let r=(.294+.081*(1-v)-.068*sin(v*Math.PI)+.017*cos(35*u+v))*(1-.47*Math.max(0,(v-.90)/.10)**1.7)
 return [side*sin(a)*r,y,cos(a)*r*.87-.018]})
 tube(person,hem,[[side*.19,.05,.263],[side*.134,.68,.21],[side*.079,1.19,.205],[side*.03,1.54,.211],[-side*.11,1.729,.096]],.009)
 // Closed sleeves, with one forearm tucked beneath the other.
 const path=new T.CatmullRomCurve3([[.191,1.582,.008],[.252,1.464,.067],[.261,1.326,.145],[.202,1.31,.222],[.09,1.358,.271],[-.065,1.39,.273],[-.168,1.398,.09]].map(([x,y,z],i)=>V(side*x,y+(i>2?side*.039:0),z+(i>2?side*.038:0))))
 const frames=path.computeFrenetFrames(42,false)
 function sleeve(u,v){
   const k=Math.round(v*42),a=tau*u,p=path.getPointAt(v)
   const fold=.011*sin(7*a+v*8)+.006*cos(4*a-9*v)+.005*sin(35*v+3*a)
   const r=(.076+.023*sin(v*Math.PI)+.7*fold)*Math.min(1,(1-v)*6,v*9)
   p.addScaledVector(frames.normals[k],cos(a)*r).addScaledVector(frames.binormals[k],sin(a)*r)
   p.y-=.045*sin(v*Math.PI)*Math.max(0,(path.getPointAt(v).y-p.y)*7)**2
   return p.toArray()
 }
 surface(person,side>0?cloak:cloth,44,42,sleeve)
 for(let j of [30,32])tube(person,hem,Array.from({length:45},(_,k)=>sleeve(k/44,j/42)),.0035,44)
 }
 for(let i=0;i<3;i++)tube(person,rope,Array.from({length:37},(_,k)=>[.24*sin(k*tau/36),1.106+.014*i+.028*sin(k*tau/36),.229*cos(k*tau/36)]),.009,40)
 for(let i=0;i<2;i++)tube(person,rope,[[.09,1.14,.215],[.09,1.04,.232],[.134,.78,.213],[.16,.58+i*.12,.224]],.009)
 const head=new T.Group();person.add(head);head.position.y=1.905
 ball(head,lining,0,-.015,-.022,.117,.146,.116)
 const faceMap=atlas.clone();faceMap.needsUpdate=true
 const face=new T.MeshBasicMaterial({map:faceMap,side:2,vertexColors:true})
 const patch=surface(head,face,48,48,(u,v)=>{
 const x=2*u-1,y=2*v-1
 const nose=.029*Math.exp(-x*x*34-(y+.04)**2/0.13)
 return [x*(.105-.029*Math.max(0,-y)),y*.13,.077+Math.sqrt(Math.max(0,1-x*x))*.06-.026*y*y+nose]})
 const tex=patch.geometry.attributes.uv,shades=[]
 for(let i=0;i<tex.count;i++){
 let x=tex.getX(i),y=tex.getY(i)
 const value=.85*Math.min(1,y*5,(1-y)*5)*(1-.76*Math.pow(2*x-1,4))*(1-.86*Math.max(0,(y-.52)/.48)**1.2)
 shades.push(value,value,value)
 tex.setXY(i,(135+x*270)/1536,1-(382-y*342)/1024)
 }
 patch.geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 function hood(u,v){
 const a=tau*u,r=1+.026*sin(9*a+5*v)+.018*cos(13*a-2*v)
 const w=.119-.036*cos(a)+.043*sin(Math.PI*v)
 return [sin(a)*w*r,(.162+.051*sin(Math.PI*v))*cos(a)*r+.029*Math.max(0,cos(a))**6*(1-v)-.046*v,.208-.37*v-.053*sin(a)**2+.025*cos(a)]}
 surface(head,cloak,72,22,hood)
 surface(head,cloak,72,12,(u,v)=>{const [x,y,z]=hood(u,1);let r=cos(v*Math.PI*.5);return [x*r,y*r-.035*(1-r),z*r-.245*(1-r)]})
 surface(head,lining,72,8,(u,v)=>{let [x,y,z]=hood(u,0);return [x*(1-v*.21),y*(1-v*.19),z-.164*v]})
 tube(head,hem,Array.from({length:73},(_,i)=>hood(i/72,0)),.0045,72)
 for(let s of [-1,1])tube(person,cloak,[[s*.113,1.836,.094],[s*.154,1.735,.139],[s*.11,1.661,.174],[-s*.13,1.484,.176]],.029)
 for(const parent of [boat,person,head,lamp]){
 const batches=new Map()
 for(const m of parent.children){if(!m.isMesh)continue;let group=batches.get(m.material)||[];group.push(m);batches.set(m.material,group)}
 for(const [m,objects] of batches)if(objects.length>1){
 let pieces=objects.map(o=>{o.updateMatrix();o.geometry.applyMatrix4(o.matrix);parent.remove(o);return o.geometry})
 mesh(parent,mergeGeometries(pieces),m);pieces.forEach(g=>g.dispose())
 }}
 return {root,lamp,person,point,head}
}
export {build}
export function setup(){
 const $=s=>document.getElementById(s),dlg=$('em053'),canvas=$('stage053'),panel=$('gallery053'),atlas=$('art053')
 let renderer,scene,controls,camera,actor,frame,detail=false
 const names=['Neutre','Bienveillant','Inquiet','Sévère','Mystérieux','En pied']
 function portrait(i){
 canvas.hidden=true;panel.hidden=false;cancelAnimationFrame(frame)
 panel.style.backgroundPosition=(i%3)*50+'% '+(i<3?0:100)+'%'
 $('name053').textContent=names[i]
 }
 function render(t){
 if(!dlg.open||canvas.hidden)return
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(w&&h){if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
 actor.lamp.rotation.z=.048*Math.sin(t*.0013)
 actor.point.intensity=5+.26*Math.sin(t*.0065)+.17*Math.cos(t*.017)
 controls.update();renderer.render(scene,camera)}
 frame=requestAnimationFrame(render)
 }
 function inspect(close){
 cancelAnimationFrame(frame);canvas.hidden=false;panel.hidden=true
 try{
 if(!renderer){
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5))
 camera=new T.PerspectiveCamera(35,1,.03,40);scene=new T.Scene()
 controls=new OrbitControls(camera,canvas);controls.enablePan=false;controls.minDistance=.72;controls.maxDistance=12;controls.maxPolarAngle=1.93;controls.minPolarAngle=.3
 const texture=new T.Texture(atlas);texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true
 actor=build(texture);scene.add(actor.root)
 scene.add(new T.HemisphereLight(0xffe9db,0x8785bc,1.45))
 let rim=new T.DirectionalLight(0xb1b2ff,3.3);rim.position.set(-3,4,-4);scene.add(rim)
 let key=new T.DirectionalLight(0xffcf97,1.55);key.position.set(2,3,3);scene.add(key)
 }
 camera.position.set(...(close?[.07,1.73,1.78]:[2.87,2.01,7.52]))
 controls.target.set(...(close?[-.14,1.61,.08]:[0,.83,0]))
 $('name053').textContent=close?'Emeyr · Détail':'La barque · Vue 3D'
 frame=requestAnimationFrame(render)
 }catch(e){console.error(e);portrait(5);$('name053').textContent='Aperçu 3D indisponible'}
 }
 panel.style.backgroundImage='url('+atlas.src+')'
 for(let i=0;i<8;i++){
 let b=document.createElement('button');b.textContent=names[i]|| (i===6?'Barque 3D':'Emeyr 3D')
 b.onclick=()=>i<6?portrait(i):inspect(i===7);$('choices053').append(b)
 }
 $('open053').onclick=()=>{dlg.showModal();portrait(0)}
 $('back053').onclick=()=>dlg.close()
 dlg.onclose=()=>{cancelAnimationFrame(frame);if(renderer)renderer.setSize(1,1,false)}
 for(const type of ['keydown','keyup','click','pointerdown','mousedown','wheel'])dlg.addEventListener(type,e=>e.stopPropagation())
}
// The ferryman shares the world depth buffer but has isolated lighting.
export function ferry(image){
 const texture=new T.Texture(image);texture.colorSpace=T.SRGBColorSpace;texture.needsUpdate=true
 const a=build(texture),scene=new T.Scene()
 scene.add(a.root,new T.HemisphereLight(0xffedd9,0x736882,1.2))
 const rim=new T.DirectionalLight(0xc2bcff,2.5);rim.position.set(-3,4,-4)
 const key=new T.DirectionalLight(0xffca95,1.2);key.position.set(2,3,3)
 a.root.add(rim,key);a.root.add(rim.target,key.target)
 const fog={value:1},reveal={value:0}
 a.root.traverse(o=>{
   if(!o.isMesh)return
   o.material.onBeforeCompile=s=>{
     s.uniforms.styxMist=fog;s.uniforms.styxReveal=reveal
     s.fragmentShader='uniform float styxMist,styxReveal;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
       if(styxReveal<1. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=styxReveal)discard;
       outgoingLight=mix(outgoingLight,vec3(.285,.23,.238),styxMist);
       #include <opaque_fragment>`)
   }
 })
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 for(const [r,v] of [[0,1],[.05,.95],[.15,.35],[.4,.09],[1,0]])g.addColorStop(r,'rgba(255,255,255,'+v+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),color:0xffac50,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 glow.position.set(0,-.33,.175);a.lamp.add(glow)
 const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
 const model=a.root.children[0]
 function frame(s,f,eye,clock){
   const t=s.t,turn=Math.atan2(-f.dx,-f.dz),u=smooth(5,45,t)
   const gap=1.06+56*(1-u),drift=(1-u)*(3.6+1.1*sin(.14*t))
   const x=s.x+gap*f.dx-drift*f.dz,z=s.z+gap*f.dz+drift*f.dx
   // A continuous time base independent of the frame rate.
   const phase=t+clock
   a.root.position.set(x,-.265+.042*sin(phase*1.14),z)
   a.root.rotation.set(.012*cos(phase*.91),turn+.63*(1-u),.009*sin(phase*.86),'YXZ')
   a.lamp.rotation.z=.055*sin(phase*1.36)+.047*(1-u)
   a.point.intensity=5+.32*sin(phase*6.3)+.18*sin(phase*10)
   const lateral=(eye.x-x)*(-f.dz)+(eye.z-z)*f.dx+.14
   const depth=(x-eye.x)*f.dx+(z-eye.z)*f.dz
   const look=smooth(45.3,48.6,t)
   a.head.rotation.y=.62*(1-look)+look*T.MathUtils.clamp(Math.atan2(lateral,Math.max(.25,depth)),-.98,.98)
   a.head.rotation.x=.16*(1-look)+look*T.MathUtils.clamp(Math.atan2(1.65-eye.y,Math.max(.25,depth)),-.25,.42)+.04*Math.exp(-((t-49.4)**2))
   fog.value=.91*smooth(2,55,Math.hypot(eye.x-x,eye.z-z))
   glow.scale.setScalar(1.3+(1-u)*5.7)
   glow.material.opacity=smooth(3,7,t)*(.86+.04*sin(phase*7))
   reveal.value=smooth(8,19,t);model.visible=a.person.visible=t>=8
   for(const m of a.lamp.children)if(m.isMesh)m.visible=t>=8
   a.root.visible=t>=3
 }
 return {scene,frame}
}
