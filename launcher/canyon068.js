// Five 8 m bays. The high opening narrows to one bay above the colonnade.
// Upper street, local coordinates relative to the crossing. Two reserved Canyon bays.
const quayY=20.46
function quayLevels(x,z){return 4+Math.abs(Math.round(x*13+z*7))%3}
function quayFoot(x,z,y,count){
 const dy=y-quayY,k=Math.round(dy/3),ground=Math.abs(dy)<.52
 // Court galleries and the longitudinal stair. Both levels share the same X/Z.
 if(x>=9.05&&x<14.43&&z>=4.77&&z<=10.52&&dy>2.5){
  if(x<=10.03&&z>=5.85&&z<=8.9){
   const rise=3+(8.9-z)*3/3.05
   if(Math.abs(dy-rise)<.48)return quayY+rise
  }
  if(Math.abs(dy-3)<.46&&z>=8.9&&(x<=10.03||z>=9.22))return quayY+3
  if(Math.abs(dy-6)<.46&&(
    z>=9.22&&x>=10.76||x>=10.76&&x<=11.66&&z>=5.32||
    x<=11.66&&z<=5.48||x<=10.03&&z<=5.85))return quayY+6
  return null
 }
 if(x<5.9||x>19.54||z<3.3||z>11.49)return null
 if(z<4.39)return ground&&(x>6.42&&x<8.18||x>10.43&&x<11.97)?quayY:null
 if(x<14.39){
  if(!ground||x<6.42||x>8.18&&x<8.98&&z<9.46)return null
  if(x<6.78&&z>8.85||x<6.98&&z>6.6&&z<8.5||x>13.61&&(z<8.92||z>10.64))return null
  if(x>10.49&&x<12.29&&z>6.39&&z<8.23||x<10.34&&x>8.97&&z<5.62||x>12.46&&z<5.5||x<12.46&&x>9.49&&z>10.66)return null
  return quayY
 }
 if(z>5.53&&z<10.47){
  if(x>17.72&&x<18.46)return null
  if(x>=18.46){
   const rise=Math.max(0,Math.min(3,(z-5.85)*3/4.3))
   const flight=Math.round((dy-rise)/3)
   if(flight<0&&ground&&z>9.55)return quayY
   if(flight===count-1&&k===count-1&&z<5.85)return quayY+3*k
   return flight>=0&&flight<count-1&&Math.abs(dy-flight*3-rise)<.46?quayY+flight*3+rise:null
  }
 }
 if(k<0||k>=count||Math.abs(dy-3*k)>.46||x<14.42&&k)return null
 if(z<8.73&&x<17.08){
  if(x>16.27&&(z<6.49||z>7.38)||z>7.94)return null
  const a=room142(k)
  if(a.bed&&x<15.41&&z<6.91||a.tv&&x>15.29&&z<5.26||Math.abs(x-a.x)<.52&&Math.abs(z-a.z)<.54||z<4.54)return null
 }
 if(z>10.98&&x<16.65)return null
 return quayY+k*3
}
function quayDraw(v,X,Z){
 const levels=quayLevels(X-8,Z-8),stone=0x939086,iron=0x394342,jade=0x236055,cream=0xe7dabc
 function b(x,y,z,w,h,d,col=stone,m=86){v(x-8,quayY+y,z-8,w,h,d,col,m)}
 const lamp=(x,y,z,w)=>{b(x,y,z,w+.1,.08,.27,iron);b(x,y-.05,z,w,.04,.2,0xffefbb,84)}
 const door=(x,z,y,w,col)=>{b(x,y+1.06,z,w,2.12,.08,col);b(x,y+1.63,z-.05,w*.49,.19,.04,cream);b(x+.3,y+1,z-.08,.09,.08,.12,iron)}
 // C1 service lane
 b(10,-.09,7.9,8,.18,7.8,0x646767,85)
 b(6.1,2,7.9,.16,4,7.8,cream,95);b(8.58,2,6.55,.16,4,5.1,cream,95)
 b(7.34,3.7,7.9,2.48,.16,7.8)
 for(const z of [5.5,8.6,10.9]){
  lamp(7.4,3.55,z,1.14)
  b(7.26,.005,z+.44,.65,.008,.38,0x384543)
  b(7.5,.009,z,1.22,.012,.27,iron)
  for(let n=0;n<9;n++)b(7+n*.125,.018,z,.03,.012,.27,stone)
 }
 for(const z of [7.1,7.78]){
  b(6.48,.04,z,.53,.08,.59,0x101b19)
  for(const q of [-1,1]){
   b(6.48+.25*q,.417,z,.03,.834,.59,0x173c32)
   b(6.48,.417,z+.28*q,.47,.834,.03,0x173c32)
  }
 }
 for(const y of [2.48,2.67,3.1])b(8.39,y,6.58,.09,.095,5,0x8b3924)
 b(8.47,1.04,7.5,.06,2.08,1.15,iron);b(8.415,1,7.86,.06,.09,.18,cream)
 // C3 courtyard
 b(10.06,6,11.82,8.04,12,.16,cream,95)
 b(8.59,7.85,7.92,.15,8.3,7.84,stone,95)
 b(11.33,7.55,4.12,5.34,9.1,.12,stone,95)
 b(11.31,12,7.95,5.55,.14,8,0x657789,84)
 b(11.39,.75,7.31,1.12,.11,1.12,jade);b(11.39,.35,7.31,.35,.7,.35)
 for(let k=0;k<4;k++){
  const a=k*Math.PI/2,u=Math.cos(a),w=Math.sin(a)
  for(let i=-5;i<=5;i++)b(11.39+u*.42+w*i*.061,.85,7.31+w*.42-u*i*.061,.054,.084,.055,i%5?cream:0xc3402a)
 }
 // Two steel footbridges and an open stair above the mahjong court.
 function deck(x1,x2,z1,z2,y){
  b((x1+x2)/2,y-.075,(z1+z2)/2,x2-x1,.15,z2-z1,0x92918a,85)
 }
 function rail(x,z,X,Z,y,Y=y){
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.82)
  for(let i=0;i<=n;i++){
   const u=i/n
   b(x+(X-x)*u,y+(Y-y)*u+.52,z+(Z-z)*u,.045,1.06,.045,jade)
  }
  const m=y===Y?1:18
  for(let i=0;i<m;i++)for(const h of [.52,1.04]){
   const u=(i+.5)/m
   b(x+(X-x)*u,y+(Y-y)*u+h,z+(Z-z)*u,Math.abs(X-x)/m+.05,.06,Math.abs(Z-z)/m+.05,jade)
  }
 }
 for(const y of [3,6]){
  const start=y===3?8.74:10.4
  deck(start,14,8.9,10.88,y)
  rail(start,10.84,13.94,10.84,y)
  rail(y===3?10.36:12.02,8.94,13.94,8.94,y)
  if(y===3)rail(8.78,8.94,8.78,10.84,y)
  lamp(12.66,y-.21,9.8,1.04)
 }
 deck(8.74,12.02,4.36,5.85,6)
 deck(10.4,12.02,5.85,8.9,6)
 rail(11.98,4.39,11.98,8.94,6)
 rail(8.78,4.39,8.78,5.85,6)
 rail(10.44,5.85,10.44,10.84,6)
 for(const x of [8.78,10.34])rail(x,8.9,x,5.85,3,6)
 for(let t=0;t<18;t++)b(9.55,3+(t+.5)/6,8.9-(t+.5)*3.05/18,1.62,1/6,3.05/18,stone,85)
 // C4 gallery, separate stairwell and split floor slabs
 const height=levels*3
 b(19.86,height/2,7.9,.16,height,7.8,stone)
 b(16.94,height/2,11.82,5.88,height,.14,cream)
 b(16.94,height/2,4.15,5.88,height,.14,stone)
 b(16.96,height,7.94,5.88,.18,7.8,stone)
 for(let k=0;k<levels;k++){
  const y=k*3,paint=[jade,0x7e4230,0x35506a][k%3]
  if(!k)b(18.96,-.09,7.99,1.76,.18,4.28,stone,85)
  b(16.04,y-.09,7.92,4.08,.18,7.8,0xb5b2a2,85)
  for(const z of [4.99,10.99])b(18.96,y-.09,z,1.76,.18,1.72,0xb5b2a2,85)
  if(k>2)b(14,y+1.5,7.92,.16,3,7.8,cream,95)
  else {b(14,y+1.5,6.31,.16,3,4.62,cream,95);b(14,y+1.5,11.38,.16,3,.84,cream,95);b(14,y+2.69,9.79,.16,.62,2.34,cream)}
  for(const [z,d] of [[5.18,1.94],[8.02,.53]])b(16.68,y+1.45,z,.14,2.9,d,cream)
  b(16.68,y+2.55,6.95,.14,.7,1.61,cream)
  b(15.35,y+1.46,8.32,2.7,2.92,.14,cream)
  const a=room142(k),wood=[0x81492d,0x314d46,0x653733][k%3],sg=a.z>6?1:-1
  if(a.tv)b(15.94,y+.38,4.63,.69,.76,.62,0x624434,4)
  b(a.x,y+.442,a.z,.45,.055,.44,wood,4)
  for(const t of [-1,1]){
   b(a.x+t*.183,y+.21,a.z-sg*.17,.038,.42,.038,wood,4)
   b(a.x+t*.183,y+.46,a.z+sg*.17,.038,.92,.038,wood,4)
  }
  for(let j=0;j<2;j++)b(a.x,y+.73+j*.14,a.z+sg*.17,.36,.098,.032,wood,4)
  for(const z of [4.26,8.22])b(15.34,y+.05,z,2.52,.1,.036,wood)
  b(14.11,y+.05,6.24,.036,.1,3.95,wood)
  b(16.58,y+1.19,5.98,.035,.13,.09,cream)
  b(16.555,y+1.19,5.98,.018,.06,.04,iron)

  lamp(15.43,y+2.76,6.58,1.16);lamp(17.38,y+2.76,9.6,1.42)
  b(15.33,y+1.18,11.58,1.62,2.36,.22,iron)
  for(const side of [-1,1])b(15.33+side*.364,y+1.11,11.45,.71,2.21,.06,0x909694)
  for(let i=0;i<=k;i++)b(15.05+i*.11,y+2.31,11.45,.07,.06,.04,0xffc364,84)
  for(let i=0;i<12;i++){
   const x=16.42+i%3*.34,Y=y+.82+Math.floor(i/3)*.25
   b(x,Y,11.708,.34,.25,.02,0x231e19)
   for(const t of [-1,1]){
    b(x+t*.164,Y,11.615,.012,.25,.17,paint)
    b(x,Y+t*.119,11.615,.316,.012,.17,paint)
   }
  }
  b(18.08,y+1.42,8,.13,2.84,4.3,paint)
  if(k+1<levels)for(let i=0;i<18;i++)b(18.95,y+(i+.5)/6,5.85+(i+.5)*4.3/18,1.68,1/6,4.3/18,0xb2aa96,85)
 }
}
function door623(ray){
 const p=h.bridge810
 if(!p||ray.direction.x<.35)return false
 const t=(p.x+8.432-ray.origin.x)/ray.direction.x
 return t>0&&t<1.85&&Math.abs(ray.origin.z+t*ray.direction.z-p.z-7.5)<.573&&Math.abs(ray.origin.y+t*ray.direction.y-quayY-1.04)<1.04
}
function fan623(clock,ms){
 if(ms>=clock.next){
  clock.which=Math.floor(Math.random()*2)
  clock.start=ms;clock.next=ms+26000+Math.random()*16000
 }
 return ms-clock.start<20000?clock.which:-1
}
let mail142=''
function room142(k){
 return {bed:k%3!==1,tv:k%3!==2,x:[15.12,14.65,15.9,14.55,15.6,15.86][k],z:k%3===1?4.75:7.88}
}
function aim142({origin:o,direction:d}){
 const p=h.bridge810
 if(!p)return
 const k=Math.round((p.y-quayY)/3),base=quayY+3*k,x=o.x-p.x,y=o.y-base,z=o.z-p.z
 if(k<0||k>=quayLevels(p.x,p.z)||Math.abs(p.y-base)>.32)return
 if(x>16.12&&x<18&&z>9.73&&d.z>.01){
  const t=(11.525-z)/d.z,c=(x+d.x*t-16.42)/.34,r=(y+d.y*t-.82)/.25,i=Math.round(c),j=Math.round(r)
  if(t>0&&t<1.8&&i>=0&&i<3&&j>=0&&j<4&&Math.abs(c-i)<.47&&Math.abs(r-j)<.46){
   const key=[p.x,p.z,k,i+3*j].join(',')
   return {kind:key===mail142?'close142':'open142',key}
  }
 }
 if(x<14.38||x>17.72||z<4.22||z>8.25)return
 const a=room142(k)
 let near=0,far=1.95
 for(const [v,u,r] of [[x-a.x,d.x,.25],[z-a.z,d.z,.25],[y-.57,d.y,.41]]){
  if(Math.abs(u)<1e-6){if(Math.abs(v)>r)return;continue}
  const l=(-r-v)/u,b=(r-v)/u
  near=Math.max(near,Math.min(l,b));far=Math.min(far,Math.max(l,b))
 }
 if(near>far)return
 if(x>16.61){
  const at=z+(16.68-x)*d.z/d.x
  if(at<6.15||at>7.755)return
 }
 return {kind:'sit',seat142:{x:p.x+a.x,y:base+1.19,z:p.z+a.z},angle:a.z>6?0:Math.PI}
}
const lids624=new Map()
function aim624(ray){
 const p=h.bridge810
 if(!p||Math.abs(p.y-quayY)>.3||ray.origin.x-p.x<6.2||ray.origin.x-p.x>8.5)return
 const o=ray.origin,d=ray.direction
 let best
 for(let i=0;i<2;i++){
  const id=[p.x,p.z,i].join(','),lid=lids624.get(id)
  if(!lid)continue
  let near=0,far=1.75
  for(const [v,u,r] of [[o.x-p.x-6.48,d.x,.286],[o.z-p.z-7.1-i*.68,d.z,.311],[o.y-quayY-.45,d.y,.45]]){
   if(Math.abs(u)<1e-6){if(Math.abs(v)>r)far=-1;continue}
   const a=(-r-v)/u,b=(r-v)/u
   near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b))
  }
  if(near<=far&&(!best||near<best.range))best={kind:lid.open?'close624':'open624',lid,range:near}
 }
 return best
}
function move624(lid){
 lid.open=!lid.open
 if(lid.open)St('Poubelle vide',1450)
 return true
}
function set624(panel,texture,X,Z,levels,root){
 const cache=props623.cache
 if(!cache.has('entry'))cache.set('entry',texture('assets/quay623/entry.png'))
 const mat=cache.get('entry')
 function surface(g,k,x,y,d,angle=0,material=mat){
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(k%2)*.5+.009+.482*uv.getX(i),(k>>1)*.5+.009+.482*(1-uv.getY(i)))
  return panel(g,material,x-8,quayY+y,d-8,angle)
 }
 for(const [x,y,r] of [[9.62,.755,.328],[13.12,.49,.343]]){
  const pos=[],uv=[]
  for(let i=0;i<48;i++)for(const j of [-1,i,i+1]){
   const c=j<0?0:Math.cos(j*Math.PI/24),s=j<0?0:Math.sin(j*Math.PI/24)
   pos.push(r*c,j<0?.017:0,r*s);uv.push(.5+.49*c,.5+.49*s)
  }
  const g=new Ot()
  g.setAttribute('position',new ut(new Float32Array(pos),3));g.setAttribute('uv',new ut(new Float32Array(uv),2))
  surface(g,1,x,y,4.96)
 }
 for(let i=0;i<2;i++){
  const d=7.1+i*.68,id=[X-8,Z-8,i].join(',')
  const lid={open:false,angle:0,last:0}
  lids624.set(id,lid)
  const g=new vn(.568,.054,.638);g.translate(.284,0,0)
  const obj=surface(g,0,6.209,.863,d)
  obj.userData.lid624=id
  obj.onBeforeRender=()=>{
   const t=performance.now(),step=Math.min(.055,(t-lid.last)/1000)*4.5
   lid.last=t
   const a=Math.max(0,Math.min(1.48,lid.angle+(lid.open?step:-step)))
   if(a!==lid.angle){lid.angle=a;obj.rotation.z=a;obj.updateMatrixWorld(true)}
  }
 }
 function tile(x,z,w,angle,base=0,h=2.91){
  for(const [dy,height,k] of [[0,Math.min(h,1.02),3],[1.02,h-1.02,2]]){
   if(height<=0)continue
   const cols=Math.ceil(w/1.95)
   for(let i=0;i<cols;i++){
    const off=w*((i+.5)/cols-.5)
    surface(new Gt(w/cols,height),k,x+Math.cos(angle)*off,base+dy+height/2,z-Math.sin(angle)*off,angle)
   }
  }
 }
 for(const key of ['mail','walls'])if(!cache.has(key))cache.set(key,texture('assets/quay623/'+key+'.webp'))
 const R=Math.PI/2
 tile(14.086,11.38,.83,R)
 tile(14.086,8.435,.36,R)
 tile(13.914,9.79,2.34,-R,2.385,.61)
 for(let k=0;k<levels;k++){
  const y=k*3,H=k===levels-1?2.91:2.82
  for(const [x,z,w,r] of [[15.35,8.395,2.7,0],[16.94,11.735,5.86,2*R],[18.009,8,4.29,-R],[18.152,8,4.29,R],[19.772,7.9,7.76,-R],[18.2,4.238,3.14,0],[16.758,5.18,1.94,R],[16.758,8.02,.53,R]])
   tile(x,z,w,r,y,x===18.009||x===18.152?2.84:H)
  if(k>2)tile(14.086,10.07,3.37,R,y,H)
  else if(k){
   tile(14.086,11.38,.83,R,y,H)
   tile(14.086,8.435,.36,R,y,H)
   tile(13.914,9.79,2.34,-R,y+2.385,.61)
  }
  tile(16.758,6.95,1.61,R,y+2.2,H-2.2)
  const pattern=[2,1,3,0,2,3][k]
  for(const [x,z,w,r] of [[14.088,6.24,4.02,R],[16.602,5.18,1.94,-R],[16.602,8.02,.53,-R],[15.34,4.238,2.52,0],[15.34,8.241,2.52,2*R],[16.602,6.95,1.61,-R]]){
   const low=w===1.61?2.2:0,g=new Gt(w,H-low),uv=g.attributes.uv
   for(let i=0;i<4;i++)uv.setXY(i,uv.getX(i)*w/4,uv.getY(i)*(H-low)/H+low/H)
   surface(g,pattern,x,y+(H+low)/2,z,r,cache.get('walls'))
  }
  for(let i=0;i<12;i++){
   const g=new Gt(.316,.226),key=[X-8,Z-8,k,i].join(',')
   g.translate(0,.113,0)
   const obj=surface(g,(k+(i===k?1:0))%4,16.42+i%3*.34,y+.707+Math.floor(i/3)*.25,11.525,2*R,cache.get('mail'))
   obj.rotation.order='YXZ'
   obj.onBeforeRender=()=>{
    const target=mail142===key?1.72:0
    if(obj.rotation.x!==target){obj.rotation.x=target;obj.updateMatrixWorld(true)}
   }
  }
  if(room142(k).tv)root.add(haven810('Television_01',X+7.94,quayY+.762+k*3,Z-3.35))
 }
}

function props623(panel,levels,X,Z,root){
 const cache=props623.cache??=new Map()
 function texture(url,lit=false){
  const im=new Image(),map=new ui(im)
  map.colorSpace='srgb';map.flipY=false;map.anisotropy=4
  im.onload=()=>map.needsUpdate=true;im.src=url
  return new Ft({map,vertexColors:lit,side:2,color:lit?0xd8cbbc:0xb8ada1})
 }
 if(!cache.has('atlas'))cache.set('atlas',texture('assets/quay623/atlas.png'))
 set624(panel,texture,X,Z,levels,root)
 function face(x,y,d,w,h,ang,a,b){
  const g=new Gt(w,h),uv=g.attributes.uv
  for(let i=0;i<4;i++)uv.setXY(i,a*.5+.004+.492*uv.getX(i),b*.5+.004+.492*(1-uv.getY(i)))
  panel(g,cache.get('atlas'),x-8,quayY+y,d-8,ang)
 }
 face(8.435,1.04,7.5,1.15,2.08,-Math.PI/2,1,0)
 for(let i=0;i<levels;i++)face(15.33,i*3+1.11,11.415,1.443,2.21,Math.PI,0,0)
 for(let i=0;i<2;i++){
  const d=7.1+i*.68
  face(6.749,.415,d,.59,.83,Math.PI/2,i,1)
  for(const s of [-1,1]){
   face(6.48,.415,d+s*.298,.53,.83,s===1?0:Math.PI,i,1)

  }
 }
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer
 function prop(key,x,d,scale,angle){
  if(!cache.has(key)){
   const bike=key==='bike', [textures,parts]=bike?[[],[[0,window.bike623,null]]]:window.assets623[key]
   const mats=bike?[new Ft({side:2,vertexColors:true})]:textures.map(src=>texture('data:image/jpeg;base64,'+src,true))
   cache.set(key,parts.map(([id,raw,idx])=>{
    const buf=new Float32Array(bytes(raw)),pos=[],uv=[],col=[],g=new Ot()
    for(let i=0;i<buf.length;i+=6){
     pos.push(buf[i],buf[i+1],buf[i+2])
     uv.push(buf[i+3],buf[i+4])
     const v=buf[i+5];col.push(bike?buf[i+3]**2.2:v,bike?buf[i+4]**2.2:v,bike?v**2.2:v)
    }
    for(const [k,a,n] of [['position',pos,3],['color',col,3],['uv',uv,2]])g.setAttribute(k,new ut(new Float32Array(a),n))
    if(idx)g.setIndex(Array.from(new Uint32Array(bytes(idx))))
    return [g,mats[id]]
   }))
  }
  for(const [g,m] of cache.get(key)){
   const obj=panel(g,m,x-8,quayY,d-8,angle)
   obj.userData.haven810=true;obj.scale.setScalar(scale)
  }
 }
 prop('bike',6.39,10.04,1,0)
 prop('potted_plant_01',9.62,4.96,1.49,0)
 prop('potted_plant_02',13.12,4.96,1.58,Math.PI)
 for(let i=0;i<4;i++){
  const a=i*Math.PI/2
  prop('chinese_stool',11.39+.72*Math.cos(a),7.31+.72*Math.sin(a),.72,a)
 }
 const clock={next:0}
 for(const [i,d] of [8.6,10.9].entries()){
  const g=new Ot(),pos=[]
  for(let j=0;j<5;j++){
   const a=j*Math.PI*.4
   for(const [r,t] of [[.035,0],[.267,.18],[.24,.69],[.035,0],[.24,.69],[.045,.89]])pos.push(r*Math.cos(a+t),r*Math.sin(a+t),0)
  }
  g.setAttribute('position',new ut(new Float32Array(pos),3))
  const rotor=panel(g,steel068(0x88857a),-1.238,23.08,d-7.8,Math.PI/2)
  rotor.material.side=2
  rotor.onBeforeRender=()=>{
   const ms=performance.now(),moving=fan623(clock,ms)===i
   if(moving){rotor.rotation.z=(ms-clock.start)*.011;rotor.updateMatrixWorld(true)}
  }
  panel(new vn(.023,.066,.066),steel068(0x323232),-1.22,23.08,d-7.8,0)
  for(const s of [-1,1])panel(new vn(.015,.604,.012),steel068(0x444541),-1.218,23.08,d-7.8+s*.104,0)
 }
}

function liftAim617(){
 const p=h.bridge810
 if(!p||h.x-p.x<14.42||h.x-p.x>16.33||h.z-p.z<9.64||h.z-p.z>11.15)return false
 const dir=kt.getWorldDirection(new z)
 return dir.z>.55&&Math.abs(kt.position.x-p.x+dir.x*(11.42-h.z+p.z)/dir.z-15.33)<.83
}
function ride617(){
 const p=h.bridge810,N=quayLevels(p.x,p.z)
 const floor=(Math.round((p.y-quayY)/3)+1)%N
 p.y=quayY+floor*3;St(floor?'Étage '+floor:'Rez-de-chaussée',1400)
 Ht(0,720,720,.27,.045)
}
function planCanyon068(cx,cz){
 if(Vs()!==8||h.steps<(h.nextCanyon068||0))return
 const options=[],r=19
 for(let x=cx-r;x<=cx+r;x++)for(let z=cz-r;z<=cz+r;z++){
  const d=Math.hypot(x-cx,z-cz)
  if(d>=12&&d<=r)options.push([x,z,d+.72*((x-cx)*Math.sin(h.yaw)+(z-cz)*Math.cos(h.yaw))])
 }
 const seen=new Set(h.seen)
// Extend a single intact Canyon. Check the entire footprint before reserving it.
function rim143(X,Z,busy){
 const W=5+Math.floor(lt(X,Z,14301)*3),D=4+Math.floor(lt(X,Z,14302)*3)
 const cells=new Map(),dirs=[[0,-1],[1,0],[0,1],[-1,0]]
 const cuts=dirs.map((_,j)=>1+Math.floor(lt(X,Z,14310+j)*3))
 for(let x=-W;x<=W;x++)for(let z=-D;z<=D;z++){
  const u=Math.abs(x),v=Math.abs(z)
  if(u<=3&&v<=2&&(u===3?z<=0:z!==2||!x))continue
  if(W-u+D-v<cuts[+(x>0)+2*(z>0)])continue
  if(busy(X+x,Z+z))return
  // Full-width approaches clear the colonnade and the two stair enclosures.
  cells.set(x+','+z,{x,z,route:!x||!z,dist:Math.max(0,u-3)+Math.max(0,v-2)})
 }
 const list=[...cells.values()].sort((a,b)=>a.dist-b.dist)
 const edges={...edges630,entry:[7,7,7,7],pocket:[7,7,7,7]}
 const used=new Set()
 for(const c of list){
  c.near=dirs.map(([dx,dz])=>cells.get((c.x+dx)+','+(c.z+dz)))
  if(c.route)c.code='entry'
 }
 const linked=(c,k,i)=>edges[k][i]&edges[c.near[i]?.code]?.[(i+2)%4]
 for(const c of list){
  if(c.route)continue
  const x=X+c.x,z=Z+c.z
  let score=-Infinity
  for(const code of 'ABCDEFIJ'){
   let links=0,potential=0
   for(let i=0;i<4;i++){
    if(linked(c,code,i))links++
    else if(c.near[i]&&!c.near[i].code&&edges[code][i])potential++
   }
   if(!links||links+potential<2)continue
   const s=links+.65*potential+lt(x,z,14400+code.charCodeAt(0))*1.4+(used.has(code)?0:3)
   if(s>score){score=s;c.code=code}
  }
  if(!c.code||used.size===8&&lt(x,z,14500)<.19)c.code='pocket'
  else used.add(c.code)
 }
 // Repair disconnected components and blind ends by opening perimeter loops.
 for(const c of list)if(!c.route&&dirs.filter((_,i)=>linked(c,c.code,i)).length<2)c.code='pocket'
 const reach=new Set([cells.get('0,-3')])
 for(const c of reach)c.near.forEach((b,i)=>{if(b&&linked(c,c.code,i))reach.add(b)})
 if(reach.size!==list.length||[...'ABCDEFIJ'].some(k=>!list.some(c=>c.code===k)))return
 let n=Math.floor(lt(X,Z,14502)*4)
 return list.map(({x,z,code,route})=>{
  const a=x+X,b=z+Z
  if(code==='pocket'){
   const t=n++%4
   return ['N8-'+t,a,b,Math.floor(lt(a,b,14503)*[2,1,2,4][t])]
  }
  return ['R8-'+code,a,b,!route&&lt(a,b,14504)<.085?1+Math.floor(lt(a,b,14505)*3):0]
 })
}
 function busy(a,b){
  const id=a+','+b,k=Math.floor(a/2)+','+Math.floor(b/2)
  return styxRow051(a,b)>=-width052()-1||id==='0,0'||Tt.has(id)||seen.has(id)||h.moods[id]!=null||
    h.zones[k]!=null||h.pits[k]||h.clos[id]||h.camp===id||h.polars.includes(id)||Object.hasOwn(h.open,id)||
    h.sanctuary068===k||besideBasin068(a,b)||[h.quest319?.late,h.relics,h.mesh810,h.canyon068,h.city216,
    h.hk137,h.hk_mini_town,h.pool319,h.crawlCells068,h.crawlBuffer068,h.classic620,h.spent613].some(m=>m?.[id]!=null)
 }
 options.sort((a,b)=>a[2]-b[2])

 next:for(const [x,z] of options){

  const cells=[]
  for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){
   if(Math.abs(i)===3?j>0:j===2&&i)continue
   const a=x+i,b=z+j,id=a+','+b,k=Math.floor(a/2)+','+Math.floor(b/2)
   if(busy(a,b))continue next
   cells.push([id,k,i,j])
  }
  {
   const ring=rim143(x,z,busy)
   if(!ring)continue
   h.mesh810??={}
   for(const row of ring){
    const [,a,b]=row,id=a+','+b,q=Math.floor(a/2)+','+Math.floor(b/2)
    h.mesh810[id]=row;h.moods[id]=8;h.zones[q]=11;h.pits[q]=false
   }
  }
  h.canyon068??={}
  for(const [id,k,i,j] of cells){
   h.canyon068[id]=[i,j,1];h.moods[id]=8;h.zones[k]=0;h.pits[k]=false
  }
  h.crawls068??={};h.crawlCells068??={}
  for(const side of [-1,1]){
   const key='bridge:'+x+','+z+':'+side
   h.crawls068[key]={key,side,hubX:x*8,hubZ:z*8,x:x*8+side*16,a:z*8-18,b:z*8-6.4,open:[false,false]}
   for(const j of [-2,-1])h.crawlCells068[(x+2*side)+','+(z+j)]=key
  }
  h.nextCanyon068=h.steps+440
  return
 }
 h.nextCanyon068=h.steps+12
}
const ads068=[
 'Tsing Yi Pharmacy - Open 24/7 - Prescriptions and over the counter',
 'Shek Lei Restaurant - Open 24/7 - All you can eat',
 'Kam Shan Loans - Easy finance for your projects',
 'Fo Tan Optometrist - 24/7 - Unblur your life, love your eyes'
]
const panels068=new Map()
function neon068(index,led){
 const key=index+(led?20:0)
 if(panels068.has(key))return panels068.get(key)
 const canvas=document.createElement('canvas')
 canvas.width=led?2048:128;canvas.height=led?64:768
 const ctx=canvas.getContext('2d'),color=['#ff424c','#48aaff','#42ffab','#ffb950'][index%(led?3:4)]
 ctx.fillStyle='#100e18';ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.shadowColor=ctx.strokeStyle=ctx.fillStyle=color
 if(led){
  ctx.font='bold 51px monospace';ctx.shadowBlur=5
  ctx.fillText(ads068[index],18,51,1980)
  ctx.shadowBlur=0;ctx.fillStyle='#08080dd0'
  for(let x=0;x<2048;x+=4)ctx.fillRect(x,0,1,64)
  for(let y=0;y<64;y+=4)ctx.fillRect(0,y,2048,1)
 }else{
  const word=['TSING','SHEK','LOANS','FO TAN','LEI','SHAN','KAM','OPTIC','HOTEL','JADE'][index]
  ctx.lineWidth=4;ctx.shadowBlur=10;ctx.strokeRect(9,9,110,750)
  ctx.font='bold 87px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
  Array.from(word).forEach((ch,i)=>ctx.fillText(ch,64,384+(i-(word.length-1)/2)*118,95))
  ctx.fillStyle='#fff1cf';ctx.font='bold 26px monospace';ctx.fillText('H K',64,48);ctx.fillText('24 H',64,720)
 }
 const map=new ui(canvas);map.colorSpace='srgb';map.needsUpdate=true
 if(led){map.wrapS=1000;map.repeat.x=.28}
 const mat=new Ft({map,side:0})
 mat.userData={led,index}
 panels068.set(key,mat)
 return mat
}
function tickCanyon068(ms){
 for(const mat of panels068.values()){
  const {led,index}=mat.userData
  if(led)mat.map.offset.x=(ms/15800+index*.14)%1
  else mat.color.setScalar((ms+index*380)%3200<2450?1:.14)
 }
}
function canyonFloor068([i,j,access],v,xe,solid,X,Z,tint,a,uv){
 if(access){
  if(Math.abs(i)===3){v(0,20.1,0,8,.2,8,0xbebbb2,85);return}
  if(i&&j===-2){
   // Paper the outside of the stair enclosure, below the gallery entrance.
   v(0,15,-4.025,8,30,.03,16769157,1)
   if(Math.abs(i)===2)v(Math.sign(i)*4.025,13,0,.03,26,8,16769157,1)
   solid.push([X-4,X+4,Z-4,Z+4])
   if(Math.abs(i)===2)stairs810(Math.sign(i),v,xe,tint,a,uv,X,Z)
   return
  }
  if(i&&j===-1)v(0,1.5,-3.91,8,3,.12,0x827664,85)
 }
 const pier=(x,z)=>{
  solid.push([X+x-.64,X+x+.64,Z+z-.64,Z+z+.64])
  for(const [y,height,r] of [[10,20,.65],[.22,.44,.79],[19.64,.72,.88]]){
   const first=tint.length
   xe(new Fr(r,r,height,20),x,y,z,1,1,1,85)
   for(let k=first;k<tint.length;k+=4){
    tint[k]=.51;tint[k+1]=.49;tint[k+2]=.45
   }
  }
 }
 // The arcades and stair jambs supply their own street-level walls.
 if(!i||!j)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
  if(Math.max(Math.abs(i+a),Math.abs(j+b))<=2&&(!(i+a)||!(j+b)))continue
  if(access&&((Math.abs(i)===2&&a)||(Math.abs(j)===2&&b)||(j===-2&&a)))continue
  if(access&&i===1&&j===0&&b===1){
   for(const [left,right] of [[4,6.1],[8.5,10.1]])v((left+right)/2-8,21.5,3.975,right-left,3,.1,0xffffff,95)
   // Each lintel spans only its opening. Leave the brick pier exposed on both sides.
   for(const [left,right] of [[6.1,8.5],[10.1,12]])v((left+right)/2-8,22.89,3.975,right-left,.22,.1,0x47534d,86)
   continue
  }
  if(access&&i===2&&j===0&&b===1){v(.15,21.5,3.975,7.7,3,.1,0xffffff,95);continue}
  if(access&&!i&&j===1&&a===1){vendingWall613(v);continue}
  if(access&&!i&&j===1&&a===-1){shop613(v);continue}
  v(a*3.975,21.5,b*3.975,a?.1:8,3,b?.1:8,0xffffff,95)
 }
 if(access&&i===1&&j===1)quayDraw(v,X,Z);if(access){arcades810(i,j,v);canyonRail810(i,j,v)}
 // Continuous edge beams carry the slab and the upper facades.
 if(!j&&i)for(const sign of [-1,1])v(0,20.22,sign*3.1,8,.48,1.8,0x999288,85)
 if(!i&&j)for(const sign of [-1,1])v(sign*3.04,20.22,0,1.92,.48,8,0x999288,85)
 if(j===0&&i)for(const x of [-2,2])for(const z of [-3.1,3.1])pier(x,z)
 if(!i&&j)for(const x of [-3,3])for(const z of [-2,2])pier(x,z)
 for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
  if(Math.abs(i+a)<=2&&Math.abs(j+b)<=2&&(! (i+a)||Math.abs(j+b)<=1))continue
  // Backrooms side only. Keep the three-metre passages clear.
  if(!(access&&(j===-1&&i&&b===-1||j===-2&&a)))
   v(a*3.987,11.5,b*3.987,a?.018:8,17,b?.018:8,16769157,1)
  for(let k=0;k<4;k++){
   const t=k*2-3
   v(a*3.91+b*t,11.5,b*3.91+a*t,a?.12:1.98,17,b?.12:1.98,0x827664,85)
  }
  for(const y of [3.2,11.5,19.7])v(a*3.8,y,b*3.8,a?.19:8,.26,b?.19:8,0x564c42,83)
  v(a*3.76,3.05,b*3.76,a?.14:5,.055,b?.14:5,0xffeda8,84)
 }
 if(i&&j)v(0,20.1,0,8,.2,8,0xbebbb2,85)
 if(!j){
  // HK open grating. Stagger the two bar heights at every crossing.
  for(let j=-9;j<=9;j++)v(0,26.136,j*.1,8,.048,.016,0x777e7e,86)
  for(let j=0;j<80;j++){
   const x=-3.95+j*.1
   v(x,26.124,0,.016,.056,1.86,0x535c61,86)
   if(j%10===5)v(x,26.037,0,.068,.122,1.92,0x38404a,86)
  }
  for(const z of [-.94,.94])v(0,26.04,z,8,.23,.07,0x484745,86)
  if(access&&Math.abs(i)===2){
   const edge=Math.sign(i)*3.955
   for(const z of [-1.302,1.302])v(edge,27.52,z,.21,3.09,.114,0x454849,86)
   v(edge,28.98,0,.23,.14,2.72,0x414649,86)
   v(edge,26.072,0,.25,.171,2.66,0x555657,86)
  }
  for(const s of [-1,1]){
   for(let n=-4;n<4;n++)v(n,26.72,s*.91,.055,1.15,.055,0x473931,83)
   for(const y of [25.8,26.56,27.29])v(0,y,s*.91,8,y<26?.29:.07,.095,0x9e6845,83)
   v(0,25.62,s*.83,7.65,.045,.08,0xffdfac,84)
  }
 }
}
function skyline068([i,j,access],root,X,Z,material){ if(access&&i===1&&j===1){
  props623(panel,quayLevels(X-8,Z-8),X,Z,root)
  // Three clean bays per atlas. Leave the doors and the ground-floor brickwork exposed.
  function elevation(x,z,w,base,rows,bays,angle,id){
   const g=new Gt(w,rows*3,bays,rows).toNonIndexed(),uv=g.attributes.uv,colors=[]
   for(let n=0;n<uv.count;n++){
    const bay=Math.floor(n/6)%bays,row=Math.floor(n/(6*bays))
    const col=(bay+id)%3,light=.94-.09*row
    uv.setXY(n,(col+.012+.976*(uv.getX(n)*bays-bay))/4,uv.getY(n)*rows/4)
    colors.push(light,light*.98,light*.95)
   }
   g.setAttribute('color',new ut(new Float32Array(colors),3))
   panel(g,material(4+id),x-8,20.46+base+rows*1.5,z-8,angle)
  }
  elevation(11.3,11.707,5.37,0,4,2,Math.PI,2)
  elevation(11.3,4.2,5.35,3,3,2,0,1)
  elevation(13.904,6.38,4.4,3,2,2,-Math.PI/2,0)
  elevation(13.904,7.95,7.55,9,1,3,-Math.PI/2,0)
  elevation(8.681,7.95,7.55,4,2,3,Math.PI/2,2)
  for(const d of [5.5,8.6,10.9]){
   panel(fittings068(0,false,null,true),utilityAtlas068(d!==5.5),-1.81,23.08,d-8,Math.PI/2)
  }
  panel(fittings068(1,false,[[3.5,26.73,3.73,0,-1,.81,1],[5,29.71,3.73,0,-1,.74,2]]),utilityAtlas068(),0,0,0,0)
  panel(new Gt(5.55,8),material('sky'),3.31,32.34,-.05,0).rotation.x=Math.PI/2
  const strip=panel(new vn(1.25,.05,.23),steel068(0xfef5cd),-.6,23.9,-1.4,0)
  strip.onBeforeRender=()=>strip.scale.x=performance.now()%8100<95?.02:1
 }

 if(access&&(Math.abs(i)===3||i&&j===-2))return
 if(i&&j){
  if(Math.abs(i)===1){
   const idx=(i>0?2:0)+Number(j>0),angle=j>0?Math.PI:0
   panel(new vn(7.85,1.16,.23),steel068(0x161617),0,7,j*3.63,angle)
   panel(new Gt(7.6,.88),neon068(idx,true),0,7,j*3.5,angle)
  }
  return
 }
 function panel(g,m,x,y,z,angle){
  const obj=new ot(g,m);obj.position.set(X+x,y,Z+z);obj.rotation.y=angle;root.add(obj);return obj
 }
 if(access&&!i&&j===1)for(const [k,z] of [-2.5,0,2.5].entries())panel(new Gt(1.14,1.8),vendingFace613(k),4.13,21.51,z,-Math.PI/2)
 const sky=new Gt(8,8),uv=sky.attributes.uv
 for(let k=0;k<4;k++)uv.setXY(k,(i+2+uv.getX(k))/5,(j+2+uv.getY(k))/5)
 panel(sky,material('sky'),0,80,0,0).rotation.x=Math.PI/2
 for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
  if(Math.max(Math.abs(i+a),Math.abs(j+b))<=2&&(!(i+a)||!(j+b)))continue
  const angle=Math.atan2(-a,-b),id=(3*i+7*j+2*a+b+33)%3
  // The fourth bay contains washing. Jade also has a line in row 2, bay 1.
  const face=new Gt(8,60,3,20).toNonIndexed(),tex=face.attributes.uv,colors=[]
  for(let n=0;n<tex.count;n++){
   const row=Math.floor(n/18),bay=Math.floor(n/6)%3
   const clean=id===1&&row%4===2&&bay===1?0:bay
   const y=tex.getY(n),light=(.54+.4*y)*(tex.getX(n)===0?.79:1)
   colors.push(light,light*(id===2?.84:.95),light*(id===0?.73:1))
   tex.setXY(n,(clean+.01+.98*(tex.getX(n)*3-bay))/4,y*5)
  }
  // Keep the facade in front of the stair shell and the adjoining room walls.
  // Preserve the exact doorway plane where the bridge meets the tiled corridor.
  const plane=access&&a&&Math.abs(i)===2&&!j?4:3.925
  if(Math.abs(i)===1&&!j){
   const end=-i
   panel(new vn(.2,60,.2),steel068(0x48413e),end*3.94,50,b*3.94,0)
  }
  // Remove only the street-level bays and the existing bridge doorway.
  const stairDoor=access&&j===-2&&a
  const arcade=access&&((Math.abs(i)===2&&a)||(Math.abs(j)===2&&b))
  face.setIndex(Array.from({length:tex.count},(_,n)=>n).filter(n=>{
   const bay=Math.floor(n/6)
   return !(bay>=57||i&&arcade&&bay>=54||i&&arcade&&bay===52)
  }))
  if(!arcade&&Math.abs(j)!==2)panel(fittings068(45+7*i+11*j+3*a+b,!!(a&&i)),utilityAtlas068(),a*plane,0,b*plane,angle)
  face.setAttribute('color',new ut(new Float32Array(colors),3))
  panel(face,material(4+id),a*plane,50,b*plane,angle)
  const bar=(u,y,r,w,h,d,color)=>panel(new vn(w,h,d),steel068(color),a*r-b*u,y,b*r+a*u,angle)
  bar(-3.89,50,3.91,.18,60,.22,0x494442)
  for(const y of [20.25,35,50,65,79.8])if(y>21||!(arcade||stairDoor))bar(0,y,3.88,8,.29,.27,0x635c53)
  if((b&&i)||(a&&j===1)){
   const idx=b?(i<0?i+2:i+1)*2+Number(b>0):8+Number(a>0)
   const y=Math.max(20.46+3+3.8,25.5+(idx*7%10))
   for(const dy of [-3,3])bar(1.4,y+dy,3, .1,.11,2,0x362e2d)
   for(const turn of [0,Math.PI])panel(new Gt(1.38,7.6),neon068(idx,false),a*2.65-b*1.4,y,b*2.65+a*1.4,angle+1.08+turn)
  }

 }
}
const trim068=new Map()
function steel068(color){
 if(!trim068.has(color))trim068.set(color,new Ft({color}))
 return trim068.get(color)
}

// One atlas for the metalwork, fan grilles and three fabrics.
const utilityMaterials624=new Map()
function utilityAtlas068(rotor=false){
 if(utilityMaterials624.has(rotor))return utilityMaterials624.get(rotor)
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#fff';g.fillRect(0,0,512,512)
 g.fillStyle='#262829';g.fillRect(4,4,248,248)
 g.translate(128,128)
 if(!rotor)for(let k=0;k<6;k++){
  g.rotate(Math.PI/3);g.fillStyle='#555859'
  g.beginPath();g.ellipse(0,56,26,51,.31,0,Math.PI*2);g.fill()
 }
 g.lineWidth=3;g.strokeStyle='#9d9a90'
 for(let r=16;r<122;r+=8){g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()}
 g.resetTransform()
 for(let i=0;i<3;i++){
  const x=i*168
  g.fillStyle=['#b5ac9d','#8398aa','#b37c72'][i];g.fillRect(x,256,168,256)
  for(let k=0;k<168;k++){
   g.fillStyle='rgba(22,14,16,'+(.15+.1*Math.sin(k*.19)+.04*Math.cos(k*.63))+')'
   g.fillRect(x+k,256,1,256)
  }
  g.fillStyle='rgba(255,248,231,.35)'
  for(let k=0;k<256;k+=21){
   if(i!==1)g.fillRect(x,256+k,168,3)
   if(i&&k<168)g.fillRect(x+k,256,3,256)
  }
  g.fillRect(x,492,168,6)
 }
 const tex=new ui(c);tex.colorSpace='srgb';tex.needsUpdate=true;tex.anisotropy=4
 const mat=new Ft({map:tex,vertexColors:true,side:2});utilityMaterials624.set(rotor,mat);return mat
}
function fittings068(seed,endWall,lines,unitOnly=false){
 const pts=[],uv=[],rgb=[]
 function quad(p,q,r,s,col,rect=[.75,.75,0,0]){
  const [x,y,w,h]=rect
  pts.push(...p,...q,...r,...p,...r,...s)
  uv.push(x,y,x+w,y,x+w,y+h,x,y,x+w,y+h,x,y+h)
  for(let i=0;i<6;i++)rgb.push(...col)
 }
 const metal=[.17,.16,.15],shade=[.12,.12,.115],edge=[.36,.35,.31]
 function box(x,y,z,w,h,d,color){
  const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z+d/2,k=z-d/2
  quad([l,b,f],[r,b,f],[r,t,f],[l,t,f],color)
  quad([l,b,k],[r,b,k],[r,b,f],[l,b,f],shade)
  quad([l,t,k],[r,t,k],[r,t,f],[l,t,f],edge)
  for(const u of [l,r])quad([u,b,k],[u,b,f],[u,t,f],[u,t,k],metal)
 }
 function hang(x,y,mix){
   for(const s of [-1,1])box(x+s*1.02,y,.5,.05,.055,1,metal)
   box(x,y,.91,2.19,.055,.055,edge)
   for(let t=0;t<3;t++){
    const len=.74+((t+mix)%4)*.145
    for(let k=0;k<10;k++){
     const point=(j,b)=>[x-.96+t*.66+j*.06,y+.035-b*(len+.025*Math.sin(j*.7)),.91+.052*Math.sin(j*1.8)+b*.11]
     quad(point(k,1),point(k+1,1),point(k+1,0),point(k,0),[.95,.95,.95],[((t+mix)%3)*168/512+.01+k*.03,.01,.03,.47])
    }
    for(const u of [.09,.51])box(x-.96+t*.66+u,y+.04,.94,.035,.13,.09,edge)
   }
 }
 function airUnit(x,y){
   box(x,y,.28,1.12,.72,.56,[.52,.48,.41])
   quad([x-.51,y-.31,.565],[x+.11,y-.31,.565],[x+.11,y+.31,.565],[x-.51,y+.31,.565],[1,1,1],[.01,.51,.48,.48])
   for(let k=-3;k<=3;k++)box(x+.33,y+k*.073,.57,.32,.033,.03,shade)
   for(const s of [-1,1])box(x+s*.4,y-.4,.33,.068,.08,.66,metal)
 }
 if(unitOnly)airUnit(0,0)
 else if(lines)for(const [x,y,z,nx,nz,scale,mix] of lines){
  const first=pts.length
  hang(0,0,mix)
  for(let k=first;k<pts.length;k+=3){
   const u=pts[k]*scale,v=pts[k+2]*scale
   pts[k]=x+nz*u+nx*v
   pts[k+1]=y+pts[k+1]*scale
   pts[k+2]=z-nx*u+nz*v
  }
 }
 else for(let n=1;n<19;n++){
  const mix=seed+n*7
  if(mix%5===0)continue
  const x=((mix%3)-1)*2.56,y=20.85+n*3
  if((endWall&&Math.abs(x)<1&&n===2)||(x>1&&n<5))continue
  if(mix%3===1||mix%7===2){
   // Leave the first three storeys clear, including the longest hems.
   if(y-1.2>26.16)hang(x,y,mix)
  }else{
   airUnit(x,y)
  }
 }
 const geo=new Ot()
 for(const [name,data,size] of [['position',pts,3],['uv',uv,2],['color',rgb,3]])geo.setAttribute(name,new ut(new Float32Array(data),size))
 return geo
}

function finishLines068(root,x,z){
 const racks=root.userData.lines068
 if(!racks)return
 delete root.userData.lines068
 const neighbors=new Map()
 const lines=racks.filter(([px,y,pz,nx,nz,scale])=>{
  const dx=Math.round((px+nx*scale*1.12)/8),dz=Math.round((pz+nz*scale*1.12)/8)
  if(!dx&&!dz)return true
  const key=dx+','+dz
  if(!neighbors.has(key))neighbors.set(key,Et(x/8+dx,z/8+dz,true))
  const room=neighbors.get(key)
  if(room.h<y+.18)return false
  if(!room.city&&[16,17,18,19,20].includes(room.type)){
   let clear=true
   HK137.layout(room,(a,b,w,d)=>{
    if(Math.abs(px+nx*scale*.57-dx*8-a)<w/2+scale*(nx?.58:1.1)&&
       Math.abs(pz+nz*scale*.57-dz*8-b)<d/2+scale*(nz?.58:1.1))clear=false
   })
   return clear
  }
  return true
 })
 if(!lines.length)return
 const mesh=new ot(fittings068(0,false,lines),utilityAtlas068())
 mesh.position.set(x,0,z);mesh.name='HK drying racks'
 root.add(mesh)
}
// Local coordinates mirrored about the centre of the elevated street.
function bridgeFoot810(x,z){
 const p=h.bridge810,u=Math.abs(x-p.x),v=z-p.z
 if(x-p.x>=5.9&&v>=3.3){
  const floor=quayFoot(x-p.x,v,p.y,quayLevels(p.x,p.z))
  if(floor!==null)return floor
 }
 const near=y=>Math.abs(p.y-y)<.58
 // Saves from the previous landing height can still enter the adjusted flights.
 const upper=y=>Math.abs(p.y-y)<1.25
 if(near(20.46)&&shopWalk613(p.x-x,v-8,p.shopOpen613||0))return 20.46
 if(near(20.46)&&sidewalk810(u,v))return 20.46
 if(near(26.16)){
  if(u<=22.65&&Math.abs(v)<.67)return 26.16
  if(u>=20.32&&u<=22.65&&v>=-15.65&&v<=.94)return 26.16
  if(u>=16&&u<=20.4&&v>=-15.65&&v<=-13)return 26.16
 }
 if(u<4.4||u>19.62||v< -19.59||v> -12.42)return null
 // The ground floor continues around both ends of the central partition.
 // Allow standing under the first flight only where the soffit clears the player.
 if(near(0)){
  const around=u>=16.24||u<=5.76
  const under=v< -16.54&&u<=11.38
  const foot=v< -16.54&&u>=14.4
  if(around||under||foot||v> -15.86)return safeCover068(x,z)?0:null
 }
 if(u>=16){
  for(const y of [13.08,26.16])if(near(y))return y
 }else if(u<=6){
  if(near(6.54))return 6.54
  if(upper(20.46))return 20.46
 }else if(v< -16.54||v> -15.86){
  const back=v> -16.2
  const rise=(back?u-6:16-u)*.654
  for(const y of [0,13.08]){
   const level=y?(back?20.46+(u-6)*.57:13.08+(16-u)*.738):back?6.54+rise:(14.4-u)*6.54/8.4
   if(y?upper(level):near(level))return level
  }
 }
 return null
}
function stairs810(side,v,xe,tint,a,uv,X,Z){
 const start=a.length
 const box=(x,y,z,w,t,d,col=0xada595,mat=90)=>v(side*(x-16),y,z+16,w,t,d,col,mat)
 box(4.08,10.23,-16,.16,20.46,8)
 box(4.08,26.5,-16,.16,7,8)
 for(const d of [-1,1])box(4.08,21.73,-16+d*2.66,.16,2.54,2.68)
 box(4,20.37,-16,.42,.176,2.65,0x676961,86)
 box(12,15,-19.95,16,30,.1)
 box(12,15,-12.02,16,30,.1)
 box(19.94,13,-16,.12,26,8)
 box(19.94,28,-18,.12,4,4)
 box(19.94,28,-12.35,.12,4,.7)
 box(11,14,-16.2,10,28,.2)
 // Closed light well above the glass. No opaque slab between player and cubes.
 box(12,43,-16,16,.2,8,0xc9ddea,84)
 for(const x of [4.05,19.95])box(x,36.42,-16,.1,13.18,8,0xc2ced8,83)
 for(const z of [-19.95,-12.05])box(12,36.42,z,16,13.18,.1,0xc2ced8,83)
 for(let x=4;x<=20;x+=2)box(x,29.76,-16,.108,.22,8,0x333b41,86)
 for(let z=-20;z<=-12;z+=2)box(12,29.77,z,16,.17,.09,0x353d41,86)
 const levels=[0,6.54,13.08,20.46,26.16]
 for(let f=0;f<4;f++){
  const back=f%2,z=back?-14.05:-18.05,y=levels[f+1]
  box(back?18:5,y-.12,-16,back?4:2,.24,7.96)

  for(let k=0;k<36;k++){
   const tread=(f?10:8.4)/36,x=back?6+(k+.5)*tread:(f?16:14.4)-(k+.5)*tread,top=levels[f]+(k+1)*(y-levels[f])/36
   box(x,top-.19,z,tread,.38,back?4.1:3.7)
   box(x+(back?-.11:tread/2-.025),top+.004,z,.04,.009,back?4:3.58,0xb28c4e,83)
  }
 }
 // The lower lintel seals the difference between stairwell and corridor ceilings.
 box(19.94,29.49,-14.35,.14,1.04,3.32)
 box(19.94,27.52,-12.49,.18,3.04,.45,0x535863,86)
 box(19.94,27.52,-15.93,.18,3.04,.18,0x535863,86)
 box(19.94,28.95,-14.23,.18,.12,3.55,0x535863,86)
 // Protect the exposed half of the upper landing.
 for(let j=0;j<=4;j++){
  const z=-19.77+j*.91
  box(16.07,26.73,z,.06,1.14,.06,0x63747b,86)
  box(16.07,26.19,z,.17,.06,.17,0x39434b,86)
 }
 for(const y of [26.29,26.66,27.26])box(16.07,y,-17.95,.084,.079,3.77,0x8e9ca1,86)
 // Service lights, fixed to the end walls, including a light at street level.
 for(let f=0;f<=4;f++){
  const x=f%2?4.16:19.88,dir=f%2?1:-1,y=levels[f]+2.46,z=f===3?-13.45:f%2?-14:-18
  box(x+dir*.055,y,z,.12,.36,1.65,0x353c42,86)
  box(x+dir*.164,y,z,.115,.225,1.48,0xfff7dc,84)
  for(const dz of [-.7,-.36,0,.36,.7])box(x+dir*.22,y,z+dz,.04,.28,.029,0x535960,86)
 }
 box(21.5,25.11,-7.32,3,.1,17.36,0x252933,83)
 for(const x of [20.03,22.97])box(x,25.65,-7.32,.08,1,17.36,0x494d52,83)
 for(const z of [-15.96,1.32])box(21.5,25.65,z,3,1,.08,0x393e45,83)
 for(let j=0;j<=30;j++)box(20.015+j*.099,26.136,-7.32,.017,.048,17.36,0x808783,86)
 for(let j=0;j<=173;j++){
  const z=-16+j*.1
  box(21.5,26.123,z,3,.058,.016,0x51595d,86)
  if(j%10===0)box(21.5,26.055,z,3,.09,.065,0x333c42,86)
 }
 pipes810(xe,tint,5.5*side,25.62,8.68,17.36,.74)
 box(21.52,29.1,-7.32,2.96,.2,17.36)
 box(22.98,27.5,-7.32,.12,3,17.36,0xeeeeea,91)
 for(const z of [-16,1.35])box(21.52,27.5,z,2.96,3,.12,0xeeeeea,91)
 box(20.11,27.5,-6.67,.12,3,10.66,0xeeeeea,91)
 for(const z of [-14,-7,0]){
  box(21.5,28.95,z,1.67,.12,.37,0x43454a,86)
  box(21.5,28.84,z,1.5,.11,.24,0xffefbf,84)
 }
 // Supply room-local coordinates to the lighting shader.
 for(let k=start;k<a.length;k+=3){
  const idx=k/3
  if(tint[idx*4+3]===90||tint[idx*4+3]===91){
   uv[idx*2]=16+side*(a[k]-X)
   uv[idx*2+1]=a[k+2]-Z-16
  }
 }
}
function pipes810(xe,tint,x,y,z,len,spacing){
 for(const [i,col] of [0xcb3124,0xf0bb23,0xe8e6db].entries()){
  const radius=[.122,.079,.106][i]
  function tube(at,r,d,color){
   const k=tint.length
   xe(new Fr(r,r,d,12).rotateX(Math.PI/2),x+(i-1)*spacing,y,at,1,1,1,92)
   for(let j=k;j<tint.length;j+=4){
    tint[j]=(color>>16)/255;tint[j+1]=((color>>8)&255)/255;tint[j+2]=(color&255)/255
   }
  }
  tube(z,radius,len,col)
  for(let t=.5;t<len;t+=2)tube(z-len/2+t,radius+.019,.079,0x525965)
 }
}
// Four continuous sidewalks. The side galleries pass below the bridge landings.
// At the two blind ends the covered crossing stays within the reserved cells.
function arcades810(i,j,v){
 const stone=0x999288,steel=0x45494a
 if(Math.abs(i)===1&&!j){
  for(const d of [-1,1])v(-4.96*i,20.22,d*3.1,1.92,.48,1.8,stone,85)
 }
 if(Math.abs(i)===2&&!j){
  const box=(x,y,z,w,t,d,col,mat)=>v(i/2*(x-16),y,z,w,t,d,col,mat)
  box(21.42,20.22,0,2.84,.48,8,stone,85)
  // Hide the service slab behind one continuous mosaic fascia.
  box(19.979,24.5,0,.098,3,8,0xffffff,94)
  box(21.42,23.12,0,2.84,.25,8,stone,85)
  box(22.84,21.72,0,.14,2.62,8,0xc2bbb0,85)
  for(const d of [-1,1]){
   box(21.42,21.72,d*3.95,2.84,2.62,.12,0x979187,85)
   box(20.11,21.72,d*1.99,.22,2.63,.24,steel,86)
   box(21.44,22.94,d*2.87,1.22,.115,.24,0xffedbf,84)
  }
  box(20.09,22.98,0,.24,.17,8,steel,86)
 }
 if(!i&&Math.abs(j)===2){
  const box=(x,y,z,w,t,d,col,mat)=>v(x,y,j/2*(z-16),w,t,d,col,mat)
  box(0,20.22,18.72,4.16,.48,2.56,stone,85)
  box(0,23.13,18.67,7.8,.26,2.64,stone,85)
  box(0,21.74,19.86,7.93,2.57,.14,0xb8b3a6,85)
  for(const d of [-1,1]){
   box(d*2.08,21.73,17.56,.19,2.62,.19,steel,86)
   box(d*2.87,22.94,18.66,.25,.115,1.26,0xffedbf,84)
  }
  box(0,22.99,17.45,7.9,.17,.19,steel,86)
  if(j<0)for(const d of [-1,1]){
   // Leave the opening clear. Each jamb overlaps the masonry edge.
   for(const e of [-1,1])box(d*3.979,21.5,16+e*8/3,.11,3,8/3,0xffffff,95)
   for(const e of [-1,1])box(d*3.93,21.68,16+e*1.3,.26,2.5,.1,steel,86)
   box(d*3.93,22.94,16,.26,.16,2.7,steel,86)
  }
 }
}
function sidewalk810(u,v){
 const w=Math.abs(v)
 if(v>=-16.98&&v<=-15.02&&u>=3.45&&u<=4.55)return true
 if(u>=2.36&&u<=3.56&&w>=2.48&&w<=19.46)return true
 if(w>=2.48&&w<=3.56&&u>=2.36&&u<=22.48)return true
 if(w>=17.94&&w<=19.46&&u<=3.56)return true
 if(u>=20.52&&u<=22.48&&w<=3.56)return true
 return false
}
// Follow the void as one closed outline, with one post per shared corner.
function canyonRail810(i,j,v){
 const points=[[2.14,2.26],[2.14,17.51],[-2.14,17.51],[-2.14,2.26],
  [-19.94,2.26],[-19.94,-2.26],[-2.14,-2.26],[-2.14,-17.51],
  [2.14,-17.51],[2.14,-2.26],[19.94,-2.26],[19.94,2.26]]
 const green=0x185441
 for(let n=0;n<points.length;n++){
  const [x,z]=points[n],[endX,endZ]=points[(n+1)%points.length]
  const dx=endX-x,dz=endZ-z,len=Math.abs(dx+dz)
  const ownerX=Math.abs((x+endX)/2)>6?Math.sign(x+endX)*(dx?1:2):0
  const ownerZ=ownerX?0:Math.sign(z+endZ)*(dz?1:2)
  if(i!==ownerX||j!==ownerZ)continue
  const box=(t,y,w,h,d,c=green)=>v(x+dx*t-8*i,20.46+y,z+dz*t-8*j,w,h,d,c,86)
  const count=Math.ceil(len/1.55)
  for(let k=0;k<count;k++){
   box(k/count,.035,.116,.07,.116,0x143d32)
   box(k/count,.57,.067,1.14,.067)
  }
  for(const [y,s] of [[.17,.041],[.61,.045],[1.12,.078]])
   box(.5,y,dx?len-.067:s,s,dz?len-.067:s,y>1?0x23644f:green)
 }
}

// East sidewalk. The brick face is at x=3.925, the cabinets start behind it.
function vendingWall613(v){
 const box=(x,y,z,d,h,w,c,m=86)=>v(x,20.46+y,z,d,h,w,c,m)
 for(const z of [-3.7,-1.25,1.25,3.7])box(3.975,1.27,z,.1,2.54,Math.abs(z)>3?.6:.7,0xffffff,95)
 box(3.975,2.41,0,.1,.26,8,0xffffff,95)
 // Sidewalk ends at x=4. Start the recess there without a buried brick sill.
 for(const [k,z] of [-2.5,0,2.5].entries()){
  box(4.67,-.08,z,1.34,.16,1.8,0x898682,85)
  box(4.68,2.34,z,1.31,.12,1.8,0x908e87,85)
  box(5.36,1.14,z,.08,2.28,1.8,0x484744)
  for(const sign of [-1,1])box(4.68,1.14,z+sign*.96,1.31,2.28,.12,0x464440)
  // Running bond with recessed mortar on both returns and the back.
  for(let row=0;row<10;row++){
   const y=(row+.5)*.228
   for(const side of [-1,0,1]){
    const span=side?1.30:1.8
    for(let p=row%2?-.225:0;p<span-.001;p+=.45){
     const lo=Math.max(0,p),hi=Math.min(span,p+.45),u=(hi+lo)/2,len=hi-lo-.009
     const c=0x999892+0x010101*((row*13+Math.round(p*20)+side*5+40)%22)
     box(side?4.025+u:5.31,y,z+(side?side*.89:u-.9),side?len:.04,.219,side?.04:len,c,85)
    }
   }
  }
  const paint=[0xbb2224,0xe5b868,0x197668][k]
  box(4.65,1.05,z,1,1.94,1.26,paint)
  box(4.14,1.05,z,.018,1.84,1.18,0x28282a)
  box(4.6,.04,z,.82,.08,1.12,0x222222)
  box(4.38,2.244,z,.39,.059,1.03,0xffefc3,84)
 }
}


function vendingFace613(k){
 const cache=vendingFace613.cache??=[]
 if(cache[k])return cache[k]
 const image=new Image(),material=new Ft()
 image.onload=()=>{material.map=new ui(image);material.needsUpdate=true}
 image.src='assets/vending613/'+['soda','miso','bento'][k]+'.png'
 return cache[k]=material
}

function vendingAim613(){
 const p=h.bridge810
 if(!p||Math.abs(p.y-20.46)>.05)return false
 const eye=kt.position,dir=kt.getWorldDirection(new z)
 if(dir.x<=0)return false
 const t=(p.x+4.13-eye.x)/dir.x
 if(t<=0||t>2.05||Math.abs(eye.y+t*dir.y-21.51)>.9)return false
 const u=eye.z-p.z-8+t*dir.z
 return [-2.5,0,2.5].some(center=>Math.abs(u-center)<=.57)
}

function vendingError613(){
 Ht(0,610,580,.16,.15)
 Ht(.115,360,265,.18,.27)
}

// Shop coordinates: depth west of the canyon centre line, z relative to bay 1.
function shopWalk613(d,z,open){
 if(Math.hypot(d-5.44,z-2.85)<.49)return false
 if(d<3.5||d>9.58||Math.abs(z)>3.03)return false
 if(d<4.36)return Math.abs(z)<open*1.04-.26
 return !(d>4.44&&d<6.44&&z>1.34&&z<2.74)
}
function shop613(v){
 const ivory=0xe9e6d7,steel=0x454f52,jade=0x12665b
 const box=(d,y,z,w,h,l,c=ivory,m=86)=>v(-d,20.46+y,z,w,h,l,c,m)
 box(7.35,-.09,0,6.7,.18,8,0xc4c1ae,85)
 box(7.35,2.48,0,6.7,.12,8)
 for(const s of [-1,1]){
  box(7.35,1.21,s*3.9,6.7,2.42,.2)
  box(3.98,1.03,s*3.84,.12,2.06,.32,steel)
  box(3.98,.085,s*2.39,.1,.17,2.58,jade)
  box(3.98,1.04,s*1.08,.08,2.08,.06,steel)
  box(3.98,1.04,s*2.46,.08,2.08,.05,steel)
  box(3.954,.99,s*2.39,.02,.048,2.58,jade)
  // Steel shelf supports and price strips.
  for(let k=0;k<=4;k++)box(7.16+k*1.26-2.52,1.01,s*3.72,.048,2.02,.09)
  for(let row=0;row<6;row++){
   const y=.17+row*.345
   box(7.16,y,s*3.55,5.1,.04,.48)
   box(7.16,y,s*3.301,5.1,.042,.018,row%2?jade:0xdc8738)
   for(let k=0;k<10;k++)box(4.85+k*.51,y,s*3.29,.11,.029,.006,0xfff4cc)
  }
  for(const d of [5.48,7.05,8.62]){
   box(d,2.38,s*1.65,.32,.08,2.15,steel)
   box(d,2.329,s*1.65,.25,.025,2.06,0xfffce8,84)
  }
 }
 box(3.98,2.3,0,.17,.48,8,jade)
 // Recessed chillers. The two end walls project beyond the cabinet faces.
 for(const s of [-1,1])box(10.22,1.21,s*3.14,.8,2.42,1.32)
 box(10.58,1.21,0,.16,2.42,4.96,steel)
 box(10.16,2.3,0,.68,.24,4.96)
 box(10.16,.1,0,.68,.2,4.96,steel)
 for(let k=0;k<=4;k++)box(9.92,1.19,-2.48+k*1.24,.14,1.98,.07,steel)
 for(let k=0;k<4;k++){
  const z=-1.86+k*1.24
  box(9.812,1.17,z-.52,.055,.58,.04,steel)
  box(9.94,2.134,z,.22,.072,1.15,0xe0faff,84)

 }
 // Till and counter.
 box(5.44,.49,2.04,1.38,.98,.76,jade)
 box(5.44,.99,2.04,1.48,.08,.88)
 box(5.44,1.11,2.12,.42,.16,.44,steel)
 box(5.44,1.23,2.01,.39,.12,.18)
 box(5.44,1.23,2.106,.3,.075,.014,0x102422)
 for(let i=0;i<5;i++)box(5.58-i*.066,1.2,2.23,.045,.025,.115)
}

function shopGlass613(root,X,Z){
 cashier613(root,X,Z)
 const plane=(d,y,z,w,h,options)=>{
  const obj=new ot(new Gt(w,h),new Ft({side:2,...options}))
  obj.position.set(X-d,20.46+y,Z+z)
  obj.rotation.y=Math.PI/2
  obj.userData.owned068=true
  root.add(obj)
  return obj
 }
 const glass={color:0x9cdada,opacity:.16,transparent:true,depthWrite:false}
 const leaves=[]
 for(const s of [-1,1]){
  plane(3.98,1.11,s*2.39,2.58,1.88,glass)
  const leaf=(z,y,w,h,opt)=>leaves.push([plane(4.075,y,s*z,w,h,opt),s,z])
  leaf(.525,1.02,1.05,2.04,glass)
  for(const z of [.024,1.026])leaf(z,1.02,.048,2.04,{color:0x505c60})
  for(const y of [.07,1,1.995])leaf(.525,y,.95,y===1?.055:.09,{color:y===1?0x137367:0x525d61})
 }
 root.userData.shop613={Z,leaves}
 function panel(w,h,draw){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  draw(canvas.getContext('2d'))
  return new ui(canvas)
 }
 const sign=panel(2048,112,g=>{
  g.fillStyle='#075951';g.fillRect(0,0,2048,112)
  for(const x of [0,1510])for(const [i,c] of ['#ffab36','#fff2cd','#f65135'].entries()){
   g.fillStyle=c;g.fillRect(x,30+i*22,538,15)
  }
  g.textAlign='center';g.fillStyle='#fff6d2';g.font='italic bold 88px sans-serif'
  g.fillText('HARBOUR   MART',920,88,700)
  g.fillStyle='#ffb147';g.font='bold 74px monospace';g.fillText('24H',1392,84)
 })
 plane(3.89,2.3,0,7.84,.43,{map:sign}).userData.spent613=true
 for(const [i,file] of ['cola','fruit'].entries()){
  const face=plane(9.99,1.15,i?-1.24:1.24,2.48,1.9,{})
  face.material=martMaterial613(file,false)
  delete face.userData.owned068
 }
 for(const side of [-1,1]){
  const stock=new ot(stockGeometry613(side),martMaterial613(side<0?'snacks':'tea',true))
  stock.position.set(X-7.16,20.46,Z)
  root.add(stock)
 }
 plane(9.85,1.19,0,4.94,1.98,glass)
}

// Keep one texture per design shared across streamed canyons.
function martMaterial613(file,vertexColors){
 const cache=martMaterial613.cache??=new Map()
 if(cache.has(file))return cache.get(file)
 const mat=new Ft({side:2,vertexColors})
 const image=new Image()
 image.onload=()=>{mat.map=new ui(image);mat.map.anisotropy=4;mat.needsUpdate=true}
 image.src='assets/mart613/'+file+'.png'
 cache.set(file,mat)
 return mat
}

// One batched mesh per wall. Atlas coordinates run from the top of the photo.
function stockGeometry613(side){
 const pos=[],uv=[],rgb=[]
 function quad(a,b,c,d,u,v,r,t,light){
  for(const [p,x,y] of [[a,u,t],[b,r,t],[c,r,v],[a,u,t],[c,r,v],[d,u,v]]){
   pos.push(...p);uv.push(x,1-y);rgb.push(light,light,light)
  }
 }
 const rows=side<0?
  [[1,134,4,.16],[139,294,4,.207],[301,416,4,.137],[422,525,4,.127],[532,615,4,.105],[622,722,4,.123]]:
  [[2,154,6,.207],[162,271,4,.144],[280,391,5,.145],[402,501,6,.14],[513,605,6,.132],[617,722,6,.143]]
 rows.forEach(([start,stop,n,height],row)=>{
  const v=start/724,t=stop/724
  const y=.19+(5-row)*.345
  for(let i=0;i<2*n;i++){
   const u=(i%n)/n,r=u+1/n
   const x=-side*(2.5*i/n-2.5+.002),end=-side*(2.5*(i+1)/n-2.5-.002)
   const top=y+height,front=side*(3.324+.009*((row*3+i)%4)),back=side*3.67
   const a=[x,y,front],b=[end,y,front],c=[end,top,front],d=[x,top,front]
   const e=[x,y,back],f=[end,y,back],g=[end,top,back],j=[x,top,back]
   quad(a,b,c,d,u,v,r,t,.89)
   quad(e,a,d,j,u,v,u+.018,t,.54)
   quad(b,f,g,c,r-.018,v,r,t,.54)
   quad(d,c,g,j,u,v,r,v+.025,.78)
  }
 })
 const geo=new Ot()
 for(const [name,data,size] of [['position',pos,3],['uv',uv,2],['color',rgb,3]])geo.setAttribute(name,new ut(new Float32Array(data),size))
 return geo
}
function animateShop613(){
 const p=h.bridge810
 if(!p)return
 const now=performance.now(),dt=Math.min(.1,(now-(animateShop613.last??now))/1000)
 animateShop613.last=now
 const near=Math.abs(p.y-20.46)<.3&&Math.abs(h.x-p.x+4)<2&&Math.abs(h.z-p.z-8)<2.15
 p.shopOpen613=Math.max(0,Math.min(1,(p.shopOpen613||0)+dt*(near?2.1:-1.4)))
 const shop=Tt.get(p.x/8+','+(p.z/8+1))?.mesh?.userData.shop613
 if(shop)for(const [obj,s,z] of shop.leaves)obj.position.z=shop.Z+s*(z+1.04*p.shopOpen613)
}

// Cross sections in reference pixels, +Z towards the customer before rotation.
// Each row gives height, horizontal centre, half width, rear and front depth.
function clerkMesh613(){
 const position=[],uv=[],color=[],index=[]
 function loft(rows,texture,n=24,face=false){
  const base=position.length/3
  const columns=[]
  for(let k=0;k<=n;k++){
   if(k===n/4||k===3*n/4)columns.push(k-.00001,k+.00001)
   else columns.push(k)
  }
  for(const [i,[y,c,w,b,f]] of rows.entries()){
   for(const [k,step] of columns.entries()){
    const angle=(step/n-.5)*2*Math.PI,s=Math.sin(angle),q=Math.cos(angle)
    const x=c+w*s
    let z=(b+f)/2+(f-b)*q/2
    if(face&&q>0){
     const bump=(a,t,r,h)=>Math.exp(-(((x-a)/r)**2+((y-t)/h)**2))
     z+=q*(10*bump(0,111,9,7)+7*bump(0,100,6,17)+4*bump(0,131,18,8)
      -5*bump(19,91,13,8)-5*bump(-19,91,13,8)+3*bump(0,150,13,7))
    }
    const [u,v]=texture(x,y,z,q,s)
    position.push(x*.00163,(1008-y)*.00163,z*.00163)
    uv.push(u/1536,1-v/1024)
    const l=.72+.22*Math.max(0,q)+.06*s
    color.push(l,l,l)
    if(i&&k&&step-columns[k-1]>.1){
     const a=base+i*columns.length+k,b=a-columns.length
     index.push(b-1,a-1,a,b-1,a,b)
    }
   }
  }
 }
 function oval(cx,cy,cz,w,h,d,texture,n=16){
  loft(Array.from({length:13},(_,i)=>{
   const t=i*Math.PI/12,r=Math.sin(t)
   return [cy-h*Math.cos(t),cx,w*r,cz-d*r,cz+d*r]
  }),texture,n)
 }
 const skin=(x,y,z,q,s)=>[275+10*s,175+6*q]
 const hair=(x,y,z,q,s)=>[738+23*s,54+18*q]
 const dark=(x,y,z,q,s)=>[225+16*s,790+42*q]
 const green=(x,y,z,q,s)=>[277+32*s,418+15*q]
 // Skull, cheeks, jaw, nose and lips. Sample the profile beyond the temples.
 loft([[9,0,0,-2,-2],[14,0,23,-39,33],[23,0,38,-58,46],[38,0,50,-73,57],
 [53,0,56,-80,62],[68,0,58,-82,64],[79,0,57,-82,64],[85,0,55,-81,64],
 [91,0,54,-79,63],[97,0,53,-76,64],[104,0,51,-71,65],[110,0,49,-65,65],
 [114,0,48,-61,64],[119,0,46,-56,64],[125,0,43,-48,64],[131,0,40,-39,64],
 [137,0,36,-29,63],[145,0,30,-16,61],[152,0,22,4,59],[158,0,13,28,54],[161,0,0,42,42]],
 (x,y,z,q)=>q>=0?[281+x*.94,Math.max(13,y)]:y<118?[Math.max(710,757+z*.66),Math.max(32,y*.84)]:z< -27?hair(x,y,z,q,0):skin(x,y,z,q,0),64,true)
 oval(0,128,-79,39,34,35,hair,28)
 loft([[103,0,36,-40,32],[150,0,30,-39,31],[186,0,34,-39,38],[211,0,49,-45,48]],skin)
 // Blouse and apron, including the waistband and flared hem.
 loft([[167,0,34,-42,36],[180,0,54,-52,44],[198,0,93,-60,56],[219,0,115,-65,63],
 [251,0,108,-67,78],[282,0,103,-66,89],[314,0,97,-63,85],[354,0,88,-58,73],
 [375,0,86,-59,69],[380,0,89,-62,72],[391,0,89,-62,72],[398,0,89,-61,71],
 [442,0,105,-77,76],[482,0,111,-85,78],[545,0,111,-82,79],[615,0,111,-74,82],
 [646,0,112,-71,84],[650,0,108,-70,81]],(x,y,z,q,s)=>{
  if(q>0)return [280+x*.978,y<195?Math.max(y,174+Math.abs(x)*.28):y]
  if(y<375)return [181+9*s,279+24*q]
  return y<394?green(x,y,z,q,s):dark(x,y,z,q,s)
 },40)
 for(const side of [-1,1]){
  oval(51*side,109,-5,8,15,9,(x,y,z)=>[766+z*.65,y])
  const limb=(rows,tex)=>loft(rows.map(([y,c,...a])=>[y,c*side,...a]),tex)
  limb([[205,89,7,-16,16],[215,101,19,-32,32],[238,106,28,-43,43],[278,111,29,-46,45],
   [318,115,32,-49,47],[335,117,32,-50,48],[336,117,0,0,0]],
   (x,y,z,q,s)=>[280+side*(109+13*s),Math.min(335,y+side*s*5)])
  limb([[313,114,23,-34,30],[357,117,23,-34,21],[402,119,20,-35,10],[425,120,21,-31,17],
   [467,121,17,-16,23],[501,122,13,0,29],[528,123,15,9,39],[551,124,15,10,43],[563,124,12,16,40]],
   (x,y,z,q,s)=>[side>0?402+10*s:158+10*s,Math.min(546,Math.max(350,y))])
  for(let j=0;j<4;j++){
   const a=side*(114+7*j)
   oval(a,568-j*2,32-j*4,4,24-j*1.3,6,(x,y,z,q,s)=>[side>0?406+4*s:153+4*s,530+q*10],10)
  }
  oval(106*side,550,40,6,19,8,skin)
  if(side===1){
   limb([[491,122,16,-4,32],[501,122,16,-4,32]],dark)
   oval(137,496,15,4,10,10,(x,y,z)=>[413+(z-15)*.5,y])
  }
  limb([[495,50,52,-67,68],[633,51,50,-62,65],[714,50,46,-53,55],[801,50,42,-48,49],
   [906,50,36,-41,42],[946,50,36,-40,41],[963,50,24,-31,33]],
   (x,y,z,q,s)=>[280+side*50+26*s,Math.min(940,Math.max(660,y))])
  limb([[939,50,23,-30,32],[966,50,29,-43,52],[978,50,32,-45,86],[991,50,33,-46,102],
   [1004,50,32,-45,101],[1008,50,0,28,28]],(x,y,z,q,s)=>[280+side*50+23*s,Math.min(1000,Math.max(y,957))])
 }
 return {position,uv,color,index}
}
function cashier613(root,X,Z){
 const geo=new Ot(),data=clerkMesh613()
 for(const name of ['position','uv','color'])geo.setAttribute(name,new ut(new Float32Array(data[name]),name==='uv'?2:3))
 geo.setIndex(data.index)
 const source=martMaterial613('cashier',true)
 const mesh=new ot(geo,source.clone())
 animateClerk613(mesh,source,X,Z)
 mesh.name='Harbour Mart cashier'
 mesh.rotation.y=Math.PI
 mesh.position.set(X-5.44,20.46,Z+2.85)
 root.add(mesh)
}

// Local +Z points out from the till. A soft falloff prevents snapping at the aisle.
function clerkPose613(x,z,eye,time){
 const t=time%18
 let blink=0
 for(const start of [2.1,6.7,9.9,10.22,15.3]){
  const u=t-start
  if(u>=0&&u<.21)blink=Math.min(1,u/.065,(.21-u)/.11)
 }
 const distance=Math.hypot(x,z)
 const attention=z>.32?Math.min(1,Math.max(0,(3.15-distance)/1.15)):0
 const yaw=attention*Math.max(-.92,Math.min(.92,Math.atan2(x,z)))
 const pitch=attention*Math.max(-.27,Math.min(.14,Math.atan2(eye-1.495,distance)))
 return [Math.sin(time*1.51+.18*Math.sin(time*.61)),blink,yaw,pitch]
}

function animateClerk613(mesh,source,X,Z){
 const pose=new Float32Array(4)
 let last=0,time=(Math.abs(X+Z)%17)*.43
 const mat=mesh.material
 mesh.userData.owned068=true
 mesh.onBeforeRender=()=>{
  if(!mat.map&&source.map){mat.map=source.map;mat.needsUpdate=true}
  const now=performance.now(),dt=Math.min(.1,(now-last)/1000)
  last=now
  if(Xe!=='play')return
  time+=dt
  const active=h.bridge810&&Math.abs(h.bridge810.y-20.46)<.15
  const target=clerkPose613(X-5.44-h.x,active?Z+2.85-h.z:0,kt.position.y-20.46,time)
  pose[0]=target[0];pose[1]=target[1]
  for(let i=2;i<4;i++)pose[i]+=(target[i]-pose[i])*(1-Math.exp(-6*dt))
 }
 mat.customProgramCacheKey=()=> 'clerk613'
 mat.onBeforeCompile=shader=>{
  shader.uniforms.clerk={value:pose}
  shader.vertexShader='uniform vec4 clerk;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float chest=smoothstep(.89,1.25,position.y);
   float neck=smoothstep(1.325,1.43,position.y);
   transformed.y+=chest*clerk.x*.0034;
   transformed.z+=chest*clerk.x*(.0015+.003*(1.-neck));
   vec3 pivot=vec3(0.,1.394,0.);
   vec3 p=transformed-pivot;
   float tilt=clerk.w*.65*neck,turn=clerk.z*.76*neck;
   p.yz=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*p.yz;
   p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
   transformed=p+pivot;
  `)
  shader.fragmentShader='uniform vec4 clerk;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   #ifdef USE_MAP
   vec2 sizePx=vec2(1536.,1024.);
   vec2 px=vMapUv*sizePx;
   px.y=1024.-px.y;
   vec2 eye=px-(px.x<282.?vec2(263.,91.5):vec2(301.,91.));
   if(abs(eye.x)<12. && abs(eye.y)<6.){
    float radius=eye.x/11.;
    float edge=sqrt(max(0.,1.-radius*radius));
    float top=-4.*edge+1.1*radius*radius;
    float bottom=3.8*edge;
    float mask=(1.-smoothstep(9.,11.8,abs(eye.x)))*smoothstep(top-1.3,top+.6,eye.y)*(1.-smoothstep(bottom-.7,bottom+1.,eye.y));
    vec2 offset=vec2(-clerk.z*2.65,-clerk.w*6.)/sizePx;
    vec3 iris=texture2D(map,vMapUv+offset).rgb;
    float lid=mix(top-1.8,bottom+.6,clerk.y);
    vec3 skin=texture2D(map,vMapUv+vec2(0.,(eye.y+5.4)/1024.)).rgb;
    float fold=1.-smoothstep(.1,1.3,abs(eye.y-lid+1.2));
    skin*=1.-.48*fold;
    vec3 shade=mix(iris,skin,clerk.y>0.?1.-smoothstep(lid-.45,lid+.45,eye.y):0.);
    diffuseColor.rgb=mix(diffuseColor.rgb,shade,mask);
   }
   #endif
  `)
 }
}

function clerkAim613(){
 const p=h.bridge810
 if(!p||Math.abs(p.y-20.46)>.08)return false
 const eye=kt.position,dx=p.x-5.44-eye.x,dz=p.z+10.85-eye.z
 if(eye.x>p.x-4.2||dz<.2||Math.hypot(dx,dz)>2.55)return false
 const dir=kt.getWorldDirection(new z)
 const t=dx*dir.x+dz*dir.z+(21.81-eye.y)*dir.y
 if(t<=0)return false
 const height=eye.y+t*dir.y-20.46
 return height>=1.04&&height<=1.73&&Math.hypot(dx-t*dir.x,dz-t*dir.z)<.34
}

const cashierTalk613={
 id:'harbourMart',name:'La caissière',title:'Harbour Mart',portrait:'assets/mart613/cashier.png',
 start:'bonjour',return:'retour',
 topics:[
  ['Vous êtes ouverte toute la nuit ?','nuit'],
  ['Qu’est-ce que vous me conseillez ?','rayon'],
  ['Les distributeurs sont en panne ?','panne'],
  ['Vous avez vu une fille en robe rouge ?','cathy']
 ],
 nodes:{
  bonjour:[0,'Bonsoir ! Bienvenue chez Harbour Mart. Vous cherchez quelque chose ?'],
  retour:[0,'Je vous écoute.'],
  nuit:[0,'Vingt-quatre heures sur vingt-quatre. Moi, je finis à six heures. Enfin… dès que ma collègue arrive.',{choices:[['Elle a du retard ?','retard']]}],
  retard:[0,'Je ne sais pas. À chaque fois que je regarde ma montre, il est six heures moins cinq.'],
  rayon:[0,'Le thé au citron, bien frais. Et les biscuits aux amandes, sur l’étagère du haut. Prenez le paquet du fond, ceux de devant sont en miettes.'],
  panne:[0,'Vous aussi, ils vous ont fait ce petit bip ? J’ai mis un mot sur chacun des trois. Quelqu’un les enlève.',{choices:[['Qui fait ça ?','mot']]}],
  mot:[0,'Si vous le découvrez, dites-lui de me rendre mon ruban adhésif. C’était mon dernier rouleau.'],
  cathy:[0,'En robe rouge ? D’ici, je vois surtout les reflets de la boutique dans la vitre. Comment s’appelle-t-elle ?',{choices:[['Elle s’appelle Cathy.','nom']]}],
  nom:[0,'Cathy… Je vais noter son prénom près de la caisse. Si elle passe, je lui dirai que vous la cherchez.']
 }
}
