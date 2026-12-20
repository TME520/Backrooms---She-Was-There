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
    return {type,turn:Math.floor(rand(i,j,13801)*4),hk:park?'hk_park1':'hk_block1',bx:i,bz:j,size:1,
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
      if(key==='stone'){if(!cache.has(key))cache.set(key,new Material({color:0x989182}));return cache.get(key)}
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
      const mat=new Material({map})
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
    mesh(new Plane(8,8),'stone',0,.01,0,-Math.PI/2)
    mesh(new Plane(8,8),'sky',0,p.h-.012,0,Math.PI/2)
    towers.forEach(([x,z,w,d],i)=>{
      const g=new Box(w,p.h,d),uv=g.attributes.uv
      for(let j=0;j<uv.count;j++){
        uv.setXY(j,(uv.getX(j)*Math.max(1,Math.round((j<8?d:w)/2.5))+(i+p.turn+Math.floor(j/4))%4)/4,uv.getY(j)*Math.round(p.h/2.7)/4)
      }
      mesh(g,i%3,x,p.h/2,z)
    })
  }
  return {rect,space,plan,profile,layout,details,draw,tick}
})()
