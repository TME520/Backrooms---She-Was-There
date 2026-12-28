window.check065=async()=>{
 override617=5
 h.curtains147={}
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.city216={};h.moods={};h.x=392;h.z=-808
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  const key=(50+i)+','+(-100+j)
  h.city216[key]=[i,j];h.moods[key]=5
 }
 const check=(v,m)=>{if(!v)throw Error(m)}
 rt('play');h.rise216=0
 h.frames=[];h.other145=[];h.jobs17={paid:{}};h.lease145=flat145(49,-101,2,1)
 const btn=re('people65'),state=()=>crowd65.state
 while(state().mode!==4)btn.click()
 h.seed=1
 while(lt(50,-100,65501)>=.8)h.seed++
 h.x=400;h.z=-792
 kt.position.set(h.x,1.55,h.z);kt.lookAt(400,1.45,-800)
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)F1(50+i,-100+j)
 let t=0
 function frames(n,dt=16){for(let i=0;i<n;i++)crowd65.frame(t+=dt)}
 frames(220)
 const {city,people}=state()
 check(people.length===12,'count '+people.length)
 check(city.goals.filter(g=>g.hall).length===16,'halls')
 for(const g of city.goals)check(!g.next.includes(65535),'network')
 const start=people.map(p=>[p.x,p.z])
 frames(240)
 check(people.some((p,i)=>Math.hypot(p.x-start[i][0],p.z-start[i][1])>1),'motion')
 for(const n of city.nodes)for(const m of n.links){
  for(let k=0;k<=32;k++){
   const x=n.x+(m.x-n.x)*k/32,z=n.z+(m.z-n.z)*k/32
   const i=Math.round(x/8),j=Math.round(z/8)
   for(const [x0,x1,z0,z1] of Tt.get(i+','+j)?.solid||[])
    check(x<x0-.23||x>x1+.23||z<z0-.23||z>z1+.23,'obstacle '+[x,z,x0,x1,z0,z1])
  }
 }
 const first=people.map(p=>p.seed)
 const fixed=city.nodes.find(p=>p.x===400&&p.z===-792)
 for(let i=0;i<3;i++){
  const p=people[i],node=fixed.links[i%2]
  Object.assign(p,{from:fixed,node,x:400+i*1.22,z:-792+(i-1)*.56,angle:i===1?Math.PI/2:-Math.PI/2,wait:0})
 }
 kt.position.set(397.1,1.55,-792);kt.lookAt(401,1.22,-792)
 await new Promise(done=>setTimeout(done,450))
 frames(1)
 check(state().mesh.visible,'mesh')
 Ro.render(pi,kt);ctx.drawImage(Ro.domElement,0,0,1200,680)
 frames(90)
 check(people.every(p=>Number.isFinite(p.x+p.z)),'avoidance')
 check(people.every(p=>p.seed===first[p.id]),'stable identity')
 frames(100,35);check(state().limit<12,'adaptive')
 btn.click();frames(1);check(!state().people.length&&!state().mesh.visible,'off')
 for(const cap of [4,8,12,12]){btn.click();frames(210);check(state().limit===cap,'mode')}
 window.dispatchEvent(new KeyboardEvent('keydown',{code:'F3'}));frames(1)
 check(monitor617.textContent.includes('PNJ'),'F3')
 btn.click();while(lt(50,-100,65501)<.8)h.seed++
 btn.click();frames(30);check(!state().city.live&&!state().people.length,'empty')
 while(state().mode!==4)btn.click()
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(done=>setTimeout(done,350));return 'OK HK65'
}
