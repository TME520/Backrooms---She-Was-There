// Five 8 m bays. The high opening narrows to one bay above the colonnade.
function planCanyon068(cx,cz){
 if(Vs()!==8||h.steps<(h.nextCanyon068||0))return
 const options=[]
 for(let x=cx-12;x<=cx+12;x++)for(let z=cz-12;z<=cz+12;z++){
  const d=Math.hypot(x-cx,z-cz)
  if(d>=8&&d<=12)options.push([x,z,d+.72*((x-cx)*Math.sin(h.yaw)+(z-cz)*Math.cos(h.yaw))])
 }
 const seen=new Set(h.seen)
 next:for(const [x,z] of options.sort((a,b)=>a[2]-b[2])){
  const cells=[]
  for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){
   if(Math.abs(i)===3?j>0:j===2&&i)continue
   const a=x+i,b=z+j,id=a+','+b,k=Math.floor(a/2)+','+Math.floor(b/2)
   if(styxRow051(a,b)>=-width052()-1||id==='0,0'||Tt.has(id)||seen.has(id)||h.moods[id]!=null||
    h.zones[k]!=null||h.pits[k]||h.clos[id]||h.camp===id||h.polars.includes(id)||Object.hasOwn(h.open,id)||
    h.city216?.[id]||h.hk137?.[id]||h.hk_mini_town?.[id]||h.pool319?.[id]||besideBasin068(a,b)||
    h.crawlCells068?.[id]||h.crawlBuffer068?.[id])continue next
   cells.push([id,k,i,j])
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
  v(a*3.975,21.5,b*3.975,a?.1:8,3,b?.1:8,0xffffff,95)
 }
 if(access){arcades810(i,j,v);canyonRail810(i,j,v)}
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
function skyline068([i,j,access],root,X,Z,material){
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
let utilityMaterial068
function utilityAtlas068(){
 if(utilityMaterial068)return utilityMaterial068
 const c=document.createElement('canvas');c.width=c.height=512
 const g=c.getContext('2d')
 g.fillStyle='#fff';g.fillRect(0,0,512,512)
 g.fillStyle='#262829';g.fillRect(4,4,248,248)
 g.translate(128,128)
 for(let k=0;k<6;k++){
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
 return utilityMaterial068=new Ft({map:tex,vertexColors:true,side:2})
}
function fittings068(seed,endWall,lines){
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
 if(lines)for(const [x,y,z,nx,nz,scale,mix] of lines){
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
   box(x,y,.28,1.12,.72,.56,[.52,.48,.41])
   quad([x-.51,y-.31,.565],[x+.11,y-.31,.565],[x+.11,y+.31,.565],[x-.51,y+.31,.565],[1,1,1],[.01,.51,.48,.48])
   for(let k=-3;k<=3;k++)box(x+.33,y+k*.073,.57,.32,.033,.03,shade)
   for(const s of [-1,1])box(x+s*.4,y-.4,.33,.068,.08,.66,metal)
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
 const near=y=>Math.abs(p.y-y)<.58
 // Saves from the previous landing height can still enter the adjusted flights.
 const upper=y=>Math.abs(p.y-y)<1.25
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
