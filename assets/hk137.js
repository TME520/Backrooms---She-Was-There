// Hong Kong rooms, local coordinates in metres. Textures shared across streamed cells.
const HK137 = (()=>{
  const towers=[[-2.55,-3,2.9,2],[-3.1,-.4,1.8,3.2],[-.85,2.6,6.3,2.8],[2.55,-2.55,2.9,2.9]]
  const cache=new Map()
  const facades=['assets/ivory.webp','assets/jade.webp','assets/rose.webp']
  // Centres are 8 m apart per grid unit. Sprint is the longest stride.
  const migrated=new WeakSet()
  const radius=type=>(type===17?180:200)*.91/.81/8
  function space(state){
    if(migrated.has(state))return
    const kept={16:[],17:[]}
    for(const [key,type] of Object.entries(state.hk137||{})){
      if(!kept[type])continue
      const [x,z]=key.split(',').map(Number)
      if(kept[type].some(([i,j])=>(i-x)**2+(j-z)**2<radius(type)**2))delete state.hk137[key]
      else kept[type].push([x,z])
    }
    migrated.add(state)
  }
  function rect(p,x,z,w=0,d=0){
    for(let k=0;k<p.turn;k++) [x,z,w,d]=[z,-x,d,w]
    return [x,z,w,d]
  }
  function plan(state,i,j,key,mood,rand,desk,profile){
    if(![1,2,3].includes(mood)||rand(i,j,13701)>=.09||desk(i,j)||state.clos[key]||
      state.polars.includes(key)||state.readShelves.includes(key)||state.tapes.includes(key)||
      Object.hasOwn(state.open,key)||state.relics?.[key]||state.camp===key)return
    if(mood===3&&state.moods[key]!==3)return
    const p=profile(i,j)
    if(p.type||p.wide)return
    const type=mood===1?17:16
    const limit=radius(type)
    for(const [other,kind] of Object.entries(state.hk137||{})){
      if(kind!==type)continue
      const [x,z]=other.split(',').map(Number)
      if((i-x)**2+(j-z)**2<limit**2)return
    }
    state.moods[key]=mood
    ;(state.hk137??={})[key]=mood===1?17:16
  }
  function profile(type,i,j,rand){
    const park=type===17
    return {type,depth:type===16?5+20*rand(i,j,13812):0,turn:Math.floor(rand(i,j,13801)*4),hk:park?'hk_park1':'hk_block1',bx:i,bz:j,size:1,
      h:(park?4:8)*(1+4*rand(i,j,13702))}
  }
  function layout(p,emit){
    for(const b of p.type===16?towers:[[0,-3.94,8,.12],[-.5,-2,2.1,.62]])emit(...rect(p,...b))
  }
  function details(p,add){
    function box(x,y,z,w,h,d,...rest){
      const [a,b,c,e]=rect(p,x,z,w,d)
      add(a,y,b,c,h,e,...rest)
    }
    if(p.type!==17)return
    // Enamelled slats, pale worn edges, cast iron uprights and armrests
    for(let k=0;k<5;k++){
      box(-.5,.465,-2.22+k*.112,2.06,.049,.102,0x187047,4)
      box(-.5,.56+k*.112,-2.23-k*.018,2.06,.098,.054,0x196943,4)
    }
    for(const x of [-1.38,.38]){
      for(const z of [-2.2,-1.81]){
        box(x,.22,z,.067,.44,.063,0x133e35)
        box(x,.029,z,.15,.05,.14,0x243c34)
      }
      box(x,.41,-2,.077,.07,.62,0x17382c)
      box(x,.7,-2.34,.06,.69,.07,0x11362b)
      box(x,.6,-1.81,.048,.27,.048,0x184731)
      box(x,.735,-2,.069,.05,.52,0x155033)
    }
  }
  let sky,frames=[],last=-1
  async function animate(img){
    if(!window.ImageDecoder)return
    try{
      const data=await (await fetch(img.src)).arrayBuffer()
      const decoder=new ImageDecoder({type:'image/gif',data})
      await decoder.tracks.ready
      const decoded=[]
      for(let i=0;i<decoder.tracks.selectedTrack.frameCount;i++){
        const {image}=await decoder.decode({frameIndex:i})
        decoded.push(await createImageBitmap(image));image.close()
      }
      decoder.close();frames=decoded
    }catch{/* Local file or unsupported decoder: scroll the seamless first frame. */}
  }
  function tick(ms){
    if(!sky)return
    const phase=(ms%9600)/9600
    if(!frames.length){sky.offset.x=phase;return}
    const i=Math.floor(phase*frames.length)
    if(last!==i){sky.offset.x=0;sky.image=frames[i];sky.needsUpdate=true;last=i}
  }
  function paint(canvas,key){
    const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height
    let seed=key==='park'?23:71+Number(key)
    const rnd=()=> (seed=seed*16807%2147483647)/2147483647
    function rect(color,...args){ctx.fillStyle=color;ctx.fillRect(...args)}
    if(key==='park'){
      rect('#507329',0,0,w,h)
      for(let i=0;i<205000;i++){
        const x=rnd()*w,y=rnd()*h
        rect(rnd()<.5?'#bfcf585a':'#12391c88',x,y,1+rnd()*2,rnd()*6)
      }
      ctx.translate(448,256);ctx.scale(1,.35)
      const shade=ctx.createRadialGradient(0,0,5,0,0,175)
      shade.addColorStop(0,'#071908b0');shade.addColorStop(1,'#08150600');rect(shade,-180,-180,360,360)
      return
    }
  }
  function draw(p,parent,solids,X,Z,{Mesh,Plane,Box,Material,Texture}){
    parent.name=p.hk
    function material(key){
      if(key==='steel'){if(!cache.has(key))cache.set(key,new Material({vertexColors:true}));return cache.get(key)}
      if(cache.has(key))return cache.get(key)
      let map
      if(key!=='park'){
        const img=new Image()
        map=new Texture(img)
        img.onload=()=>{map.needsUpdate=true;if(key==='sky')animate(img)}
        img.src=typeof key==='number'?facades[key]:'assets/'+(key==='sky'?'sky.gif':'harbour.webp')
        if(typeof key==='number')map.wrapS=map.wrapT=1000
        if(key==='sky'){sky=map;map.wrapS=1000}
      }else{
        const c=document.createElement('canvas')
        c.width=key==='park'?1024:512;c.height=key==='park'?1024:768
        paint(c,key);map=new Texture(c)
        map.wrapS=map.wrapT=1000
      }
      map.colorSpace='srgb';map.anisotropy=4
      const mat=new Material({map,vertexColors:typeof key==='number'})
      cache.set(key,mat);return mat
    }
    function mesh(geometry,key,x,y,z,angle=0){
      const m=new Mesh(geometry,material(key))
      const [a,b]=rect(p,x,z)
      m.position.set(X+a,y,Z+b);m.rotation.set(angle,p.turn*Math.PI/2,0,'YXZ');parent.add(m)
    }
    layout(p,(x,z,w,d)=>{if(p.type!==17||Math.max(w,d)<8)solids.push([X+x-w/2,X+x+w/2,Z+z-d/2,Z+z+d/2])})
    if(p.type===17){
      // The original carpet remains exposed beyond the diagonal lawn.
      const lawn=new Plane(8,8)
      for(const [k,f] of [[2,.49],[3,.85]]){
        lawn.attributes.position.setY(k,4-8*f)
        lawn.attributes.uv.setY(k,1-f)
      }
      mesh(lawn,'park',0,.011,0,-Math.PI/2)
      mesh(new Plane(7.96,2.65),'harbour',0,1.86,-3.869)
      return
    }
    mesh(new Plane(8,8),'sky',0,p.h-.012,0,Math.PI/2)
    // Combine the bars and housings into one indexed mesh per material.
    const unit=new Box(1,1,1),{position,normal,uv}=unit.attributes
    function batch(key,name){
      const xyz=[],rgb=[],st=[],indices=[]
      function add(x,y,z,w,h,d,tone,front=-1,patch=null){
        const start=xyz.length/3
        for(const k of unit.index.array)indices.push(start+k)
        for(let k=0;k<24;k++){
          const yy=y+h*position.getY(k),side=k>>2
          xyz.push(x+w*position.getX(k),yy,z+d*position.getZ(k))
          const light=side===front?1:side===2?1:side===3?.18:side===0||side===5?.45:.65
          const c=tone*light*Math.exp(Math.min(0,yy)*.17)
          rgb.push(c,c,c)
          if(patch){
            const [u,v,du,dv]=patch
            st.push(u+du*(side===front?uv.getX(k):.04),v+dv*uv.getY(k))
          }
        }
      }
      function finish(){
        if(!indices.length)return
        const g=new Box()
        g.deleteAttribute('normal');g.clearGroups()
        g.setAttribute('position',new position.constructor(new Float32Array(xyz),3))
        g.setAttribute('color',new position.constructor(new Float32Array(rgb),3))
        if(st.length)g.setAttribute('uv',new uv.constructor(new Float32Array(st),2))
        else g.deleteAttribute('uv')
        g.setIndex(indices)
        mesh(g,key,0,0,0)
        parent.children.at(-1).name=name
      }
      return {add,finish}
    }
    const below=p.depth,metal=batch('steel','grating')
    for(let n=0;n<=80;n++)metal.add(n*.1-4,-.024,0,.016,.048,8,.32)
    for(let n=0;n<=40;n++)metal.add(0,-.033,n*.2-4,8,.062,.018,.21)
    for(let n=-3;n<=3;n+=2)metal.add(0,-.116,n,8,.112,.068,.095)
    metal.add(0,-below-.06,0,8,.12,8,.023)
    for(const sign of [-1,1]){
      metal.add(4.02*sign,-below/2,0,.04,below,8,.09)
      metal.add(0,-below/2,4.02*sign,8,below,.04,.09)
    }
    metal.finish()
    // Centres in a 400 x 400 reference grid, top to bottom. Zero means no unit.
    const centers=[
      [[28,128,227,326],[[29,178,274,377],[30,0,231,0],[30,0,271,0],[30,0,274,0]]],
      [[32,128,228,326],[[22,179,223,378],[81,179,223,379],[22,179,223,378],[22,177,223,378]]],
      [[31,127,224,321],[[77,177,278,377],[79,178,278,377],[77,179,280,378],[77,178,278,378]]]
    ]
    towers.forEach(([x,z,w,d],i)=>{
      const key=i%3,ac=batch(key,'window AC'),[rows,cols]=centers[key]
      const floors=Math.round(p.h/2.7),pitch=p.h/floors
      const offset=face=>(i+p.turn+face)%4
      const bays=len=>Math.max(1,Math.round(len/2.5))
      const shell=new Box(w,p.h+below,d,1,Math.ceil(p.h+below),1)
      const pos=shell.attributes.position,uvs=shell.attributes.uv,shades=[]
      for(let k=0;k<pos.count;k++){
        const face=shell.attributes.normal.getX(k)>0?0:shell.attributes.normal.getX(k)<0?1:shell.attributes.normal.getZ(k)>0?4:5
        const y=pos.getY(k)+(p.h-below)/2
        uvs.setXY(k,(uvs.getX(k)*bays(face<2?d:w)+offset(face))/4,y/pitch/4)
        const c=Math.exp(Math.min(0,y)*.17)
        shades.push(c,c,c)
      }
      shell.setAttribute('color',new position.constructor(new Float32Array(shades),3))
      mesh(shell,key,x,(p.h-below)/2,z)
      for(const face of [0,1,4,5]){
        const alongX=face>=4,sign=face===0||face===4?1:-1
        const count=bays(alongX?w:d),width=(alongX?w:d)/count
        for(let b=0;b<count;b++)for(let level=-Math.ceil(below/pitch);level<floors;level++){
          const row=3-((level%4+4)%4),col=(offset(face)+b)%4
          const cx=cols[row][col],cy=rows[row]
          if(!cx)continue
          const y=(level+1-(cy%100)/100)*pitch
          if(y< -below+.28||Math.abs(y)<.38)continue
          const lateral=(b+(cx%100)/100-count/2)*width
          const ax=x+sign*(alongX?lateral:w/2+.146)
          const az=z+sign*(alongX?d/2+.146:-lateral)
          const aw=alongX?.232*width:.3,ad=alongX?.3:.232*width
          if(Math.abs(ax)+aw/2>4||Math.abs(az)+ad/2>4)continue
          if(towers.some(([tx,tz,tw,td],j)=>i!==j&&Math.abs(tx-ax)<(tw+aw)/2&&Math.abs(tz-az)<(td+ad)/2))continue
          ac.add(ax,y,az,aw,.186*pitch,ad,1,face,[(cx-11.6)/400,1-(cy+9.3)/400,23.2/400,18.6/400])
        }
      }
      ac.finish()
    })
    unit.dispose()
  }
  // pose() adds 44 cm to the z anchor. Anchored tables align to the room axes.
  function table(rand,solid,reserved,X,Z,preferred){
    const candidates=[]
    if(preferred)candidates.push([preferred.x,preferred.z+.44])
    if(preferred||rand(13820)<.36){
      const start=Math.floor(rand(13821)*4)
      for(let n=0;n<4;n++){
        const q=(start+n)%4
        candidates.push([q&1?2.86:-2.86,q&2?2.86:-2.86])
      }
    }
    for(let n=0;n<24;n++)candidates.push([(rand(13830+n*2)-.5)*1.24,(rand(13831+n*2)-.5)*1.24])
    const blockers=solid.concat(reserved)
    for(const [x,z] of candidates){
      if(Math.max(Math.abs(x),Math.abs(z))>2.86)continue
      if(!blockers.some(([a,b,c,d])=>X+x+.76>a&&X+x-.76<b&&Z+z+.76>c&&Z+z-.76<d))return {x,z:z-.44}
    }
    return null
  }
  return {table,rect,space,plan,profile,layout,details,draw,tick}
})()
