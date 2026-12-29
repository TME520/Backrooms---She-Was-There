import {BufferGeometry,Float32BufferAttribute,Mesh,MeshBasicMaterial,Color,DoubleSide,BufferAttribute} from 'three'
import faces from './faces.json'
import lod from './lod.json'
const outfits=[
['Polo rayé','Cardigan'],['Chemise de bureau','Robe fleurie'],['Blouson','Ensemble à pois'],['Pull à losanges','Jupe plissée'],['Denim','Marinière'],['Chemise à carreaux','Tailleur'],['Veste de ville','Blouse à carreaux'],['Survêtement','Robe rayée']]
const hair=[['Brosse','Raie de côté','Boucles','Rideau','Golfes','Banane','Casquette','Coupe courte'],['Chignon','Carré','Queue basse','Frange','Boucles','Demi-queue','Casquette','Cheveux longs']]
const shoes=['Baskets','Mocassins','Ville','Sandales','Escarpins']
const clamp=x=>Math.max(0,Math.min(1,x)),sq=x=>x*x
function profile(i,d=0){
 const f=i%2,k=(Math.floor(i/2)+d*3)%8,seed=(Math.imul(d+1,2654435761)>>>0)
 const foreign=(i+seed%20)%20===0
 const age=[18,26,39,52,61,71,80,33][(k+f*3+d)%8]
 const build=(i*3+d+1)%5,style=(k*3+f+d)%8,cut=(5*k+2*f+d)%8
 const height=(f?[1.64,1.55,1.68,1.60,1.48,1.71,1.58,1.66]:[1.77,1.88,1.74,1.70,1.79,1.65,1.59,1.82])[k]
 return {f,k,age,build,style,cut,foreign,height,shoe:(k+f+d)%(f?5:4),specs:(k+f)%3===1,watch:k%2===1,bag:(k+f)%4===2}
}
function reduce(g,code){
 if(!code)return null
 let a=new Uint16Array(Uint8Array.from(atob(code),c=>c.charCodeAt(0)).buffer),map=new Map(),next=new BufferGeometry()
 for(let i=0;i<a.length;i++){let v=a[i];if(!map.has(v))map.set(v,map.size);a[i]=map.get(v)}
 for(const [name,attr] of Object.entries(g.attributes)){
 let n=attr.itemSize,v=new attr.array.constructor(n*map.size)
 for(const [src,dst] of map)for(let i=0;i<n;i++)v[dst*n+i]=attr.array[src*n+i]
 next.setAttribute(name,new BufferAttribute(v,n,attr.normalized))
 }
 next.setIndex(new BufferAttribute(a,1));return next
}
const colors=[0xf5dfa3,0xf1ece4,0x8b3640,0x327269,0x456c91,0xb45a69,0x343b54,0x9784ac]
let baked
function bake(g,tex){
 if(!baked){
  const cv=document.createElement('canvas'),ctx=cv.getContext('2d',{willReadFrequently:true})
  baked=new WeakMap();baked.canvas=cv;baked.ctx=ctx
 }
 if(!baked.has(tex)){
  const img=tex.image,cv=baked.canvas,c=baked.ctx;cv.width=img.width;cv.height=img.height
  c.drawImage(img,0,0);let data=c.getImageData(0,0,img.width,img.height).data
  const uv=g.attributes.uv,values=new Float32Array(uv.count*3),color=new Color()
  for(let i=0;i<uv.count;i++){
   let x=Math.min(img.width-1,Math.floor(clamp(uv.getX(i))*img.width)),y=Math.min(img.height-1,Math.floor(clamp(uv.getY(i))*img.height)),k=(y*img.width+x)*4
   color.setRGB(data[k]/255,data[k+1]/255,data[k+2]/255).convertSRGBToLinear().toArray(values,i*3)
  }
  baked.set(tex,values);cv.width=cv.height=1
 }
 g.setAttribute('color',new Float32BufferAttribute(baked.get(tex),3))
}
function create(p){
 const {k,f,age,build,style,cut,height,shoe}=p,o=window.walk71.make(f)
 const width=[.82,.94,1.02,1.16,1.33][build],depth=[.83,.95,1,1.24,1.48][build]
 const y0=f?1.585:1.692,h0=f?1.72:1.81,soft=clamp((age-46)/34)
 const preset=faces[(k+(f?2:0))%8],param=n=>(preset[n]||0)/35
 const tint=new Color(colors[(style+f*2)%8]),bottom=new Color(f&&[1,7].includes(style)?tint:[0x353443,0x503c36,0x26476b,0x665856][k%4])
 const hairColor=age>74?0xcac4b9:age>64?0x75726d:age>54?0x564e49:k%3?0x241b19:0x3b2923
 const levels=[],extras=[],mats=[],disposeGeo=new Set,parts=[]
 let eye
 o.traverse(m=>{if(m.isMesh)parts.push(m)})
 function light(m){mats.push([m,m.color.clone()]);return m}
 const pace=1-soft*.26-Math.abs(build-1)*.044
 o.userData.stride74=pace;o.userData.lean74=.11*soft+.019*(build-2)
 for(let m of parts){
 let name=m.name,top=name.includes('jacket'),pants=name.includes('trousers')||name.includes('skirt'),head=name==='Fitted_body',crown=name.includes('crown'),bun=name.includes('chignon')
 if(name==='Right_eye')eye=m
 if(bun&&cut!==0){m.visible=false;continue}
 const mat=m.material.clone(),base=m.material.onBeforeCompile
 mat.onBeforeCompile=base;mat.color.setScalar(1)
 if(crown||bun||name==='Hairline'){mat.color.setHex(hairColor);mat.vertexColors=false;mat.map=null}
 if(head)mat.color.setHex(p.foreign?0xb7785c:[0xfff3e6,0xe8c6ad,0xf5d9be,0xffebde][k%4])
 if(top||pants){
 mat.color.copy(top?tint:bottom);mat.vertexColors=false
 let pattern=top||f&&[1,7].includes(style)?(f?[0,4,3,0,1,0,2,1]:[1,0,0,5,0,2,0,6])[style]:0
 mat.customProgramCacheKey=()=> 'hk74cloth'+pattern
 mat.onBeforeCompile=s=>{base(s);s.vertexShader='varying vec3 clothPt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nclothPt=position;')
 s.fragmentShader='varying vec3 clothPt;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 #ifdef USE_MAP
 vec3 c74=texture2D(map,vMapUv).rgb;
 diffuseColor.rgb*=.60+.41*max(c74.r,max(c74.g,c74.b));
 #endif
 vec2 uv74=vec2(clothPt.x+.43*clothPt.z,clothPt.y);
 vec2 grid74=fract(uv74*22.)-.5;
 float mask74=0.;
 ${['','mask74=step(.78,fract(uv74.y*22.));','mask74=step(.38,max(abs(grid74.x),abs(grid74.y)));','mask74=1.-step(.13,length(grid74));','mask74=1.-step(.14+.055*cos(5.*atan(grid74.y,grid74.x)),length(grid74));','mask74=1.-step(.32,abs(grid74.x)+abs(grid74.y));','mask74=step(.16,abs(clothPt.x))*step(.7,fract(clothPt.y*11.));'][pattern]}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.77,.58),mask74*.62);`)}
 }
 m.material=light(mat)
 const g=m.geometry.clone();disposeGeo.add(g)
 let a=g.attributes.position
 for(let i=0;i<a.count;i++){
 let x=a.getX(i),y=a.getY(i),z=a.getZ(i),dy=y-y0,r=Math.abs(x)
 if(head&&dy>-.148&&r<.12){
 const cheek=Math.exp(-sq((dy+.038)/.035)),jaw=Math.exp(-sq((dy+.084)/.032)),nose=Math.exp(-sq((dy+.033)/.021)-sq(x/.017))*clamp((z-.054)*30),lip=Math.exp(-sq((dy+.068)/.014))*clamp((z-.04)*30)
 x*=1+.055*param('faceWidth')+.14*param('jawWidth')*jaw+.107*(param('cheekVolume')+(.23*build-.48))*cheek+.15*param('noseWidth')*nose+.10*param('mouthWidth')*lip
 y-=jaw*(.009*param('chinLength')+.005*soft)+.003*param('noseLength')*nose
 z+=nose*(.009*param('bridge')+.004*param('noseDepth')+(p.foreign?.011:0))+.006*cheek*param('cheekbone')+.003*jaw*param('chinDepth')
 }
 if(head&&y<.14){
 const fade=clamp((.14-y)/.05)*(shoe===3?.35:.75)
 x+=(Math.sign(x)*(f?.143:.15)-x)*fade*.54
 z+=((f?.063:.084)-z)*fade*.37
 y+=.016*fade
 }
 if(top&&r>.175){let ease=clamp((r-.175)/.05)*clamp((1.40-y)/.20)
 z+=(z+.024)*ease*[-.04,-.16,.12,-.12,.04,-.14,-.10,-.06][style]}
 if(pants&&!f){let ease=clamp((.89-y)/.28)*clamp((y-.13)/.15)
 z+=(z-.02)*ease*[-.16,-.23,-.14,-.24,-.06,-.12,-.19,-.10][style]}
 if(top||pants||head){
 const t=clamp((y-.12)*3)*clamp((y0-.133-y)*9)
 x*=1+t*(width-1);z=.035+(z-.035)*(1+t*(depth-1))
 if(pants&&f)y+=clamp((.98-y)/.72)*[.04,.17,.01,.23,.1,.20,.0,.14][style]
 }
 a.setXYZ(i,x,y,z)
 }
 const codes=lod[f][name]
 let far=mat
 if(head&&mat.map){
 far=light(mat.clone());far.onBeforeCompile=base;far.vertexColors=true;far.map=null
 bake(g,mat.map)
 }
 const variants=[g,...(codes||['','']).map(code=>reduce(g,code))]
 if(head)g.deleteAttribute("color");variants.filter(Boolean).forEach(q=>disposeGeo.add(q))
 levels.push([m,variants,mat,far])
 }
 const groups=new Map()
 function shape(bone,color,x,y,z,rx,ry,rz,kind=0,tilt=0,detail=2){
 const key=bone+detail
 if(!groups.has(key))groups.set(key,{bone,detail,pos:[],rgb:[],idx:[],rings:[]})
 const {pos,rgb,idx}=groups.get(key),C=new Color(color),N=kind===1?4:8
 const rows=kind===1?[[-1,1],[1,1]]:kind===2?[[-1,.84],[-.72,1],[.28,1],[1,.64]]:[[-1,.02],[-.65,.78],[0,1],[.74,.73],[1,.03]]
 let first=pos.length/3
 groups.get(key).rings.push([first,N,rows.length]);rows.forEach(([h,w],j)=>{
 for(let i=0;i<N;i++){
 const ang=(i+(kind===1?.5:0))*Math.PI*2/N,m=kind===1?1.414*w:w,dx=rx*Math.cos(ang)*m,dz=rz*Math.sin(ang)*m
 pos.push(x+dx*Math.cos(tilt)-h*ry*Math.sin(tilt),y+h*ry*Math.cos(tilt)+dx*Math.sin(tilt),z+dz)
 const v=.62+.22*h+.15*Math.sin(ang)
 rgb.push(C.r*v,C.g*v,C.b*v)
 let t=first+j*N+i,u=first+j*N+(i+1)%N
 if(j)idx.push(t-N,t,u,u,u-N,t-N)
 if(i>0&&i<N-1&&(j===0||j===rows.length-1))idx.push(first+j*N,t,u)
 }
 })
 }
 const H=(...v)=>shape('head',...v),hairPart=(x,y,z,w,h,d,r=0)=>H(hairColor,x,y0+y,z,w,h,d,0,r)
 const ear=f?.074:.082
 if(cut===6){
 H(k%2?0x982e2e:0x224659,0,y0+.083,.038,ear+.025,.059,.117,2)
 H(k%2?0x982e2e:0x224659,0,y0+.049,.125,.091,.008,.075,2)
 }else if(f){
 if([1,3,4,5,7].includes(cut)){
 let L=[0,.108,0,.08,.079,.102,0,.173][cut]
 for(let sign of [-1,1])hairPart(sign*ear,.047-L,.008,.029,L+.03,.066,.075*sign)
 hairPart(0,.05-L,-.038,.093,L+.04,.052)
 }
 if(cut===2||cut===5){hairPart(0,.016,-.067,.049,.055,.046);hairPart(.013,-.093,-.096,.041,.133,.042,.12)}
 if(cut===3||cut===7)hairPart(-.01,.047,.078,.076,.028,.029,.09)
 if(cut===4)for(let i=0;i<9;i++)hairPart(Math.cos(i*.7)*.081,.061+.012*(i%2),.022+.066*Math.sin(i*.7),.032,.035,.036)
 }else{
 if(cut===1||cut===5)hairPart(-.009,.083,.088,.092,cut===5?.053:.032,.054,.18)
 if(cut===2)for(let i=0;i<11;i++)hairPart(Math.cos(i*.57)*.067,.075+.011*(i%3),.035+.064*Math.sin(i*.57),.039,.034,.047)
 if(cut===3)for(let s of [-1,1])hairPart(.045*s,.055,.096,.044,.033,.033,-.43*s)
 if(cut===4||cut===7)for(let s of [-1,1])hairPart(.081*s,cut===4?.03:.005,.02,.017,cut===4?.038:.065,.061)
 if(cut===0)hairPart(0,.077,.038,.091,.036,.098)
 }
 if(p.specs){
 let z=f?.107:.13
 for(let sign of [-1,1]){
 for(let j=0;j<8;j++){let a=Math.PI*j/4;H(0x251e19,sign*.034+.028*Math.cos(a),y0+.019*Math.sin(a),z,.011,.0019,.002,1,a+Math.PI/2,1)}
 H(0x342c23,sign*.064,y0,.066,.002,.002,z-.067,1,0,1)
 }
 H(0x332920,0,y0,z,.009,.002,.002,1,0,1)
 }
 if(p.watch)shape('hand_l',0xb89b61,(f?.226:.275)*width,f?.94:.90,-.004,.047,.014,.048,2,0,1)
 if(p.bag){
 let x=-(f?.233:.279)*width,y=f?.88:.85
 shape('hand_r',0x65351c,x,y-.26,0,.06,.12,.16,2)
 for(let s of [-1,1])shape('hand_r',0x452514,x,y-.12,.058*s,.012,.10,.014,1)
 }
 if([1,5,6].includes(style))for(let s of [-1,1])shape('spine_04',style===6?0xe8d6bc:0xf5ecd6,s*.055*width,f?1.331:1.424,.155*depth,.026,.072,.011,1,-s*.55)
 if(!f&&style===6)shape('spine_04',0x762828,0,1.318,.19*depth,.021,.132,.012,1)
 for(let sign of [-1,1]){
 let bone='foot_'+(sign>0?'l':'r'),x=(f?.144:.15)*sign,z=f?.063:.084,d=f?.117:.134
 let c=[0xece2cd,0x6a3d29,0x191819,0x995436,0x84253d][shoe]
 shape(bone,shoe===0?0x737778:0x1c1716,x,.014,z,.064,.013,d,2)
 if(shoe===3){
 for(let q of [-.044,.057])shape(bone,c,x,.046,z+q,.067,.033,.023,2)
 }else{
 shape(bone,c,x,.055,z,.063,.041,d,2)
 shape(bone,c,x-sign*.017,.097,-.003,.056,.041,.068,2)
 if(shoe===0||shoe===2)for(let t=0;t<3;t++)shape(bone,shoe?0x564e44:0xeceae1,x,.104,z+t*.014-.018,.037,.003,.003,1,0,0)
 if(shoe===4)shape(bone,c,x,.044,-.042,.036,.042,.034,1)
 }
 }
 o.updateMatrixWorld(true)
 for(const {bone,detail,pos,rgb,idx} of groups.values()){
 let g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('color',new Float32BufferAttribute(rgb,3));g.setIndex(idx);disposeGeo.add(g)
 const smaller=new BufferGeometry()
 smaller.setAttribute('position',g.attributes.position);smaller.setAttribute('color',g.attributes.color)
 let coarse=[]
 // Keep a closed low-poly silhouette for distant accessories.
 for(let [start,n,r] of groups.get(bone+detail).rings){
 if(r===5){start+=n;r=3}let step=n===8?2:1
 for(let i=0;i<n;i+=step){
 const j=(i+step)%n,t=start+i,u=start+j,v=(r-1)*n
 coarse.push(t,t+v,u,u,t+v,u+v)
 if(i>0&&i<n-step)coarse.push(start,t,u,start+v,u+v,t+v)
 }
 }
 smaller.setIndex(coarse);disposeGeo.add(smaller)
 let m=new Mesh(g,light(new MeshBasicMaterial({vertexColors:true,side:DoubleSide})))
 o.getObjectByName(bone).attach(m);extras.push([m,detail,g,smaller])
 }
 o.scale.setScalar(height/h0)
 let last=-1,lit=-1
 function display(level,l){
 if(last!==level){
 for(let [m,gs,mat,far] of levels){m.material=level?far:mat;m.visible=!!gs[level];if(m.visible)m.geometry=gs[level]}
 for(let [m,d,g,small] of extras){m.visible=level<=d;m.geometry=level===2?small:g}
 last=level
 }
 if(lit!==l){for(let [m,c] of mats)m.color.copy(c).multiplyScalar(l);lit=l}
 }
 o.dispose74=()=>{disposeGeo.forEach(g=>g.dispose());mats.forEach(([m])=>m.dispose());o.traverse(m=>m.skeleton?.dispose())}
 const step=o.step
 o.step=(v,l,dist)=>{let level=dist<5?0:dist<12?1:2;display(level,l);step(v,l)}
 o.userData.profile74=p
 display(0,1)
 return o
}
window.hk74={profile,create,hair,outfits,shoes}
