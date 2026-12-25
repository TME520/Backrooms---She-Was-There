// A8 pool. Coordinates are relative to the middle of the four cells.
// Upper gallery y=0, lower walkway y=-18, water five metres deep.
function basin068(x,z){return Math.max(Math.abs(x),Math.abs(z))<4.82}
function board068(x,z){return Math.abs(x)<.61&&z>=2.6&&z<=6.5}
function edge068(x,z){return Math.max(Math.abs(x),Math.abs(z))}
// Each door's id and opening come from the same layout as its collision.
function passage068(key,y,side,t){
 const [i,j]=key.split(',').map(Number),axis=side<2,offset=t<0?0:1
 const seed=(axis?221:401)+y*3+(t-offset*8+4)/2
 const empty=lt(i+(axis?side:offset),j+(axis?offset:side-2),seed)<.23
 const id=key+':'+y+':'+side+':'+t
 return {id,empty,open:empty||!!h.doors068?.[id]}
}
// Save the destination and the current travel separately so a reversal is continuous.
function travel068(id){
 return h.poolBody319?.slides?.[id]??Number(!!h.doors068?.[id])
}
function leaf068(leaves,id,vertices,start,axis,distance){
 const offset=distance*ease068(travel068(id))
 const initial=[]
 for(let i=start+axis;i<vertices.length;i+=3){
  initial.push(vertices[i]);vertices[i]+=offset
 }
 leaves[id]={start,end:vertices.length,axis,distance,initial}
}
function ease068(t){return t*t*(3-2*t)}
function slide068(b,dt){
 if(!b.slides)return
 const root=Tt.get(b.key)?.mesh
 for(const id in b.slides){
  const end=Number(!!h.doors068[id])
  const t=b.slides[id]=Math.min(1,Math.max(0,b.slides[id]+(end?1:-1)*dt/.85))
  const leaf=root?.userData.leaves068?.[id]
  if(leaf){
   const {start,axis,distance,initial}=leaf,pos=root.geometry.attributes.position
   const offset=distance*ease068(t)
   for(let j=0;j<initial.length;j++)pos.array[start+axis+3*j]=initial[j]+offset
   dirty064(pos,start/3,leaf.end/3)
  }
  if(t===end)delete b.slides[id]
 }
 if(!Object.keys(b.slides).length)delete b.slides
}
function toggle068(b,id){
 const doors=h.doors068??={}
 const slides=b.slides??={}
 slides[id]=travel068(id)
 doors[id]=!doors[id]
}
// Intersect the crosshair ray with the local front plane, in metres.
function aim069(x,z,alongX,plane,centre,width,height){
 const dx=-Math.sin(h.yaw),dz=-Math.cos(h.yaw),pitch=h.pitch||0
 const normal=alongX?dx:dz
 if(Math.abs(normal)<.45)return false
 const distance=(plane-(alongX?x:z))/normal
 const lateral=alongX?z+distance*dz:x+distance*dx
 const hitY=(h.crouch?.87:1.56)+distance*Math.tan(pitch)
 return distance>0&&distance<=1.85&&Math.abs(lateral-centre)<=width/2&&hitY>=0&&hitY<=height
}
function target068(b,x,z){
 if(!b.ground||b.wet||b.stairs)return
 if(b.y===0&&Math.abs(x+6.75)<.88&&z>.82&&z<2.1)return {hint:'Descendre'}
 if(b.y===-18&&Math.abs(z)<.6&&x< -4.8){
  if(x< -6.38&&-Math.sin(h.yaw||0)<.55)return {hint:'Monter'}
  if(Math.abs(x+6.04)>.35&&aim069(x,z,true,-6.04,0,1.13,2.15))return {hint:h.doors068?.[b.key]?'Fermer':'Ouvrir',id:b.key}
  return
 }
 if(b.y>=0)return
 const side=Math.abs(x)>Math.abs(z)?(x<0?0:1):(z<0?2:3)
 const t=side<2?z:x,mid=Math.floor(t/4)*4+2
 if(Math.abs(edge068(x,z)-8)>1.35||Math.abs(t-mid)>.81||Math.abs(mid)>6)return
 const door=passage068(b.key,b.y,side,mid)
 if(!door.empty&&Math.abs(edge068(x,z)-8)>.4&&aim069(x,z,side<2,side%2?8:-8,mid,1.08,2.14))return {hint:door.open?'Fermer':'Ouvrir',id:door.id}
}
function ladderHint068(b,x,z){
 if(b.climb)return upKey068+' · Monter    S · Descendre'
 const target=target068(b,x,z)
 if(target)return 'E · '+target.hint
 if(b.y===-18&&x< -4.8&&Math.abs(z)<.6&&h.doors068?.[b.key])return 'Avancer vers l’échelle'
 return ''
}
function use068(){
 const b=h.poolBody319
 if(!b||!h.basins068?.[b.key]||poolAt319(h.x,h.z)!==b.key)return false
 if(b.climb)return true
 const [x,z]=local319(h.x,h.z,b.key),target=target068(b,x,z)
 if(!target)return false
 if(target.id)toggle068(b,target.id)
 else{
  if(!h.doors068?.[b.key])toggle068(b,b.key)
  h.x+=-6.74-x;h.z-=z;h.crouch=false;h.yaw=Math.PI/2
  b.climb=b.y===0?-1:1;b.ground=false;b.v=0
 }
 mt();return true
}
function below068(){
 const b=h.poolBody319
 return b&&h.basins068?.[b.key]&&(b.climb||b.y<-.01||b.deck<0)?b:null
}
function can068(b,x,z){
 if(!b)return !(x< -5.87&&Math.abs(z)<.86)
 if(b.climb)return false
 const d=edge068(x,z)
 if(!b.deck&&b.y>=-.01){
  if(x< -5.87&&Math.abs(z)<.86)return false
  return d>=6.04||board068(x,z)||(!b.ground&&Math.abs(x)<1.1&&z>0&&z<4.4)
 }
 if(!b.deck&&!b.ground&&!b.wet&&b.y> -18)return d<=5.59
 const floor=b.deck||-18
 if(b.wet)return basin068(x,z)||(Jt.has('Space')&&b.y>=-19.53)
 if(floor===-18&&x< -5.7&&x> -6.39&&z>-.93&&z<2.05){
  return Math.abs(z)<.36&&travel068(b.key)===1
 }
 if(x< -5.77&&x> -7.8&&Math.abs(z)<.93){
  return floor===-18&&Math.abs(z)<.42&&x> -7.01
 }
 if(floor>-18&&d<6.04)return false
 if(z< -9.75){
  if(b.stairs&&z>=-10.26&&Math.abs(x)<2.75)return false
  if(z< -11.73||Math.abs(x)>4.02)return false
  if(Math.abs(x)<2.52)return !!b.stairs&&z< -10.26
  return true
 }
 if(d>9.75)return false
 if(d>7.6&&Math.min(Math.abs(x),Math.abs(z))<8.4&&d<8.4){
  const side=Math.abs(x)>Math.abs(z)?(x<0?0:1):(z<0?2:3)
  const t=side<2?z:x,mid=Math.floor(t/4)*4+2
  const door=passage068(b.key,floor,side,mid)
  return Math.abs(t-mid)<.34&&(door.empty||travel068(door.id)===1)
 }
 return true
}
// Five stacked flights. Left landing goes up, right landing goes down.
function walk068(b,x,z){
 const [u,v]=local319(x,z,b.key)
 if(!can068(b,u,v))return
 if(b.stairs&&v>=-10.26&&Math.abs(u)<2.75)return
 if(b.ground&&v< -10.26&&Math.abs(u)<2.75){
  if(!b.stairs){
   const base=u<0?b.deck:b.deck-3
   if(base< -18||base>=-3)return
   b.stairs=base
  }
  b.y=b.stairs+Math.max(0,Math.min(3,(u+2.5)*.6))
 }else if(b.stairs){
  b.y=b.deck=b.stairs+(u>0?3:0)
  delete b.stairs
 }
 h.x=x;h.z=z
}
function tick068(b,dt,input){
 slide068(b,dt)
 const [x,z]=local319(h.x,h.z,b.key)
 if(b.stairs)return
 if(b.climb){
  const dir=Number(Jt.has('KeyW')||Jt.has('ArrowUp'))-Number(Jt.has('KeyS')||Jt.has('ArrowDown'))
  if(!dir)return
  const previous=b.y
  b.y+=dir*dt*2.45
  // One contact every other rung, only while moving.
  const step=y=>Math.floor((y+.3)/.6)
  if(step(previous)!==step(b.y)){
   const f=step(b.y)%2?782:718
   Ht(0,2450,320,.23,.085,true,.003)
   Ht(.002,160,81,.086,.1)
   Ht(.004,f,f*.99,.034,.21,false,.002)
   Ht(.006,f*2.41,f*2.39,.012,.13)
  }
  if(b.y>=0||b.y<=-18){
   const top=b.y>=0
   b.y=b.deck=top?0:-18;b.climb=0;b.ground=true
   h.x+=-6.74-x;h.z+=(top?1.35:0)-z
   h.yaw=top?Math.PI:-Math.PI/2;h.pitch=0
   nn();mt()
  }
  return
 }
 if(!b.wet){
  const upper=b.y>=-.001&&(edge068(x,z)>=5.82||board068(x,z))
  const floor=upper?0:b.deck> -18&&b.deck<0?b.deck:basin068(x,z)?-23.08:-18
  b.y+=dt*(b.v-4.905*dt);b.v-=9.81*dt
  b.ground=b.y<=floor&&b.v<=0
  if(b.ground){b.deck=floor;b.y=floor;b.v=0}
  if(floor< -18&&b.y< -18.16){
   b.deck=-18;b.wet=true;b.v=-3;h.crouch=false
   Ht(0,1400,140,.45,.22,true)
  }
  return
 }
 const exit=Jt.has('Space')
 const goal=exit||b.air<=0?2.45:input?.moving?input.vertical:Math.min(.65,(-19.39-b.y)*5)
 b.v+=(goal-b.v)*(1-Math.exp(-dt*7))
 b.y=Math.max(-23.08,Math.min(-19.39,b.y+b.v*dt))
 if(b.y===-23.08||b.y===-19.39)b.v=0
 b.air=b.y< -19.64?Math.max(0,b.air-dt):Math.min(12,b.air+5*dt)
 if(exit&&b.y>=-19.53&&edge068(x,z)>4.4){
  if(Math.abs(x)>Math.abs(z))h.x+=Math.sign(x)*5.22-x
  else h.z+=Math.sign(z)*5.22-z
  b.y=b.deck=-18;b.wet=false;b.ground=true;b.v=0
 }
}
function build068(root,key,X,Z){
 const geo=new Gt(9.64,9.64,48,48);geo.rotateX(-Math.PI/2)
 const mat=poolWater319()
 mat.fragmentShader=mat.fragmentShader.replace('length(p.xz)','max(abs(p.x),abs(p.z))').replaceAll('4.27','4.82').replace('4.16','4.71')
 const water=new ot(geo,mat);water.userData.owned068=true;water.position.set(X,-18.08,Z);root.add(water)

}

// Static parts share the atrium's geometry. Only the moving leaves update their vertex ranges.
function corridors068(key,slab,vertices,leaves){
 const wall=0xb8a981,metal=0x654f38
 // Shaft pocket continues along the positive Z side of the doorway.
 for(const face of [-1,1]){
  slab(-6.04+face*.12,-16.9,1.24,.08,2.2,1.32,wall,80)
  slab(-6.04+face*.12,-16.9,.55,.1,2.2,.06,metal,83)
 }
 slab(-6.04,-16.9,1.85,.16,2.2,.1,metal,83)
 slab(-6.04,-16.9,-.61,.32,2.2,.18,metal,83)
 slab(-6.04,-15.76,.6,.32,.16,2.6,metal,83)
 const startShaft=vertices.length
 slab(-6.04,-16.91,0,.075,2.15,1.13,0x805637,83)
 for(const face of [-1,1])slab(-6.04+face*.05,-17,-.39,.025,.26,.055,0xe5b95b,83)
 leaf068(leaves,key,vertices,startShaft,2,1.2)
 for(let y=-18;y<=-3;y+=3){
  for(let side=0;side<4;side++){
   const sign=side%2?1:-1
   function part(t,h,r,w,height,depth,color=wall,tex=80){
    if(side<2)slab(sign*r,y+h,t,depth,height,w,color,tex)
    else slab(t,y+h,sign*r,w,height,depth,color,tex)
   }
   if(y>-18){
    if(side===0){
     for(const dir of [-1,1])part(dir*3.28,-.1,6.91,5.08,.2,2.18,12034410,88)
    }else part(0,-.1,6.91,side<2?11.64:16,.2,2.18,12034410,88)
   }
   part(0,-.1,9,side<2?16:20,.2,2,12034410,88)
   if(side!==2)part(0,1.4,10,side<2?20:20.2,2.8,.1)
   else{
    for(const dir of [-1,1]){
     part(dir*7.12,1.4,10,5.76,2.8,.1)
     part(dir*2.42,1.4,10,.16,2.8,.16,metal,83)
    }
    part(0,1.4,10,4.8,2.8,.1)
   }
   for(const t of [-6,-2,2,6]){
    const d=passage068(key,y,side,t)
    part(t-1.3,1.4,8,1.4,2.8,.32)
    part(t-.57,1.1,8,.06,2.2,.37,metal,83)
    if(d.empty){
     part(t+1.3,1.4,8,1.4,2.8,.32)
     part(t+.57,1.1,8,.06,2.2,.37,metal,83)
    }else{
     // Two 8 cm skins leave a 16 cm slot for the leaf and its recessed grips.
     for(const r of [7.88,8.12]){
      part(t+1.3,1.1,r,1.4,2.2,.08)
      part(t+.57,1.1,r,.06,2.2,.11,metal,83)
     }
     part(t+1.9,1.1,8,.2,2.2,.16)
     part(t+1.3,2.5,8,1.4,.6,.32)
    }
    part(t,2.5,8,1.2,.6,.32)
    part(t,2.18,8,1.12,.06,.37,metal,83)
    part(t,2.77,9,.87,.055,.31,0xffefc5,84)
    if(!d.empty){
     const start=vertices.length
     part(t,1.07,8,1.08,2.14,.075,0xbd9971,83)
     for(const r of [7.95,8.05])part(t-.38,1,r,.055,.26,.025,0xe5b95b,83)
     leaf068(leaves,d.id,vertices,start,side<2?2:0,1.16)
    }
   }
  }
  for(const sign of [-1,1]){
   slab(sign*3.375,y-.1,-11,1.75,.2,2,12034410,88)
   slab(sign*4.25,y+1.4,-11,.1,2.8,2,wall,80)
   slab(sign*3.36,y+2.76,-11,.68,.05,.32,0xffedb5,84)
  }
  slab(0,y+1.4,-12,8.5,2.8,.1,wall,80)
  if(y< -3)for(let k=0;k<18;k++){
   const x=-2.5+(k+.5)*5/18
   slab(x,y+(k+1)/6-.11,-11,5/18,.22,1.9,12034410,88)
  }
 }
 for(const s of [-1,1]){
  if(s>0)slab(s*2.5,-16.6,-11,.1,2.8,2,wall,80)
  if(s<0)slab(-2.5,-1.6,-11,.1,2.8,2,wall,80)
  slab(s*9,-.22,0,2,.18,16)
  slab(0,-.22,s*9,20,.18,2)
 }
 slab(0,-.22,-11,8.5,.18,2)
}
