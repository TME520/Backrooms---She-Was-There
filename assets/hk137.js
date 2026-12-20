// Hong Kong rooms, local coordinates in metres. Textures shared across streamed cells.
const HK137 = (()=>{
  const towers=[[-2.55,-3,2.9,2],[-3.1,-.4,1.8,3.2],[-.85,2.6,6.3,2.8],[2.55,-2.55,2.9,2.9]]
  const cache=new Map()
  // 8 m per grid cell. Keep the first park when upgrading a dense save.
  const migrated=new WeakSet()
  function near(parks,i,j){
    return parks.some(([x,z])=>(i-x)**2+(j-z)**2<100)
  }
  function space(state){
    if(migrated.has(state))return
    const parks=[]
    for(const [key,type] of Object.entries(state.hk137||{})){
      if(type!==17)continue
      const [x,z]=key.split(',').map(Number)
      if(near(parks,x,z))delete state.hk137[key]
      else parks.push([x,z])
    }
    migrated.add(state)
  }
  function plan(state,i,j,key,mood,rand,desk,profile){
    if(![1,2,3].includes(mood)||rand(i,j,13701)>=.09||desk(i,j)||state.clos[key]||
      state.polars.includes(key)||state.readShelves.includes(key)||state.tapes.includes(key)||
      Object.hasOwn(state.open,key)||state.relics?.[key]||state.camp===key)return
    if(mood===3&&state.moods[key]!==3)return
    const p=profile(i,j)
    if(p.type||p.wide)return
    if(mood===1){
      for(let x=i-9;x<=i+9;x++)for(let z=j-9;z<=j+9;z++){
        if((i-x)**2+(j-z)**2<100&&state.hk137?.[x+','+z]===17)return
      }
    }
    state.moods[key]=mood
    ;(state.hk137??={})[key]=mood===1?17:16
  }
  function profile(type,i,j,rand){
    const park=type===17
    return {type,hk:park?'hk_park1':'hk_block1',bx:i,bz:j,size:1,
      h:(park?4:8)*(1+4*rand(i,j,13702))}
  }
  function layout(type,emit){
    for(const b of type===16?towers:[[0,-3.94,8,.12],[-.5,-2,2.1,.62]])emit(...b)
  }
  function details(p,box){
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
    rect(['#bfb4a2','#acc2be','#c6b1a9'][key],0,0,w,h)
    for(let i=0;i<5000;i++)rect('#463b3009',rnd()*w,rnd()*h,1+rnd()*4,12+rnd()*110)
    for(let y=0;y<h;y+=192){
      rect('#43392f60',0,y,w,13);rect('#ede3cd',0,y,w,4)
      for(let x=12;x<w;x+=128){
        rect('#443f37',x,y+34,104,105)
        for(let a=0;a<3;a++){
          const lit=rnd()<.29
          rect(lit?(rnd()<.5?'#ffe4a3':'#ffc675'):(rnd()<.5?'#31414a':'#526164'),x+5+a*32,y+40,29,91)
          rect('#12192555',x+5+a*32,y+40,29,9)
        }
        rect('#a59f92',x,y+64,104,4);rect('#38353177',x-4,y+139,112,9)
        rect('#e1ded3',x-4,y+135,112,5)
        if(rnd()<.65){
          rect('#423e38aa',x+42,y+149,58,37);rect('#dfddd4',x+39,y+144,56,35)
          for(let a=0;a<8;a++)rect('#636867',x+43,y+148+3.5*a,33,2)
        }
      }
    }
    for(let x of [1,247,254]){rect('#605448',x,0,6,h);rect('#dfd8c4',x,0,3,h)}
  }
  function draw(p,parent,solids,X,Z,{Mesh,Plane,Box,Material,Texture}){
    parent.name=p.hk
    function material(key){
      if(key==='stone'){if(!cache.has(key))cache.set(key,new Material({color:0x989182}));return cache.get(key)}
      if(cache.has(key))return cache.get(key)
      let map
      if(key==='sky'||key==='harbour'){
        const img=new Image()
        map=new Texture(img)
        img.onload=()=>{map.needsUpdate=true;if(key==='sky')animate(img)}
        img.src='assets/'+(key==='sky'?'sky.gif':'harbour.webp')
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
      m.position.set(X+x,y,Z+z);m.rotation.x=angle;parent.add(m)
    }
    layout(p.type,(x,z,w,d)=>{if(p.type!==17||w<8)solids.push([X+x-w/2,X+x+w/2,Z+z-d/2,Z+z+d/2])})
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
        uv.setXY(j,uv.getX(j)*(j<8?d:w)/6,uv.getY(j)*Math.round(p.h/2.7)/4)
      }
      mesh(g,i%3,x,p.h/2,z)
    })
  }
  return {space,plan,profile,layout,details,draw,tick}
})()
