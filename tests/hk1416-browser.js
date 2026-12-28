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
 const key='49,-101',i=49,j=-101,x=i*8,z=j*8
 h.lease145={i,j,id:key,number:'1A'};h.gardens16={};h.grow16=0
 F1(i,j);const roof=(Et(i,j).floors+1)*3.2;h.rise216=roof
 const npc=merchants144(2);h.social055={log:[]};h.wallet144={balance:500,bag:{}}
 farm16(h,key,0,'fill')
 for(let m=0;m<9;m++){
  const id=[0,2,7,4,1,3,5,6,9][m]
  if(!purchase144(h,npc,npc.nodes.buy[2].shop[id+3])||!farm16(h,key,m,'plant',id)||!farm16(h,key,m,'water'))throw Error('cultivation')
 }
 for(let k=0;k<4;k++){
  h.grow16=k===0?0:380;refresh16()
  const [u,y,v,U,Y,V]=[[1.75,1.6,1.29,-.4,.23,-.63],[1.69,1.55,1.18,-.34,.26,-.74],[.4,1.3,.51,-.24,.45,-.54],[0,1.5,0,.3,6,-2.8]][k]
  kt.position.set(x+3.1,roof+1.6,z+(k<2?2.55:-2.55));kt.lookAt(x-1,roof+.5,z+(k<2?3.2:-3.2));kt.updateMatrixWorld()
  Ro.render(pi,kt);await new Promise(q=>setTimeout(q,500));Ro.render(pi,kt)
  ctx.drawImage(Ro.domElement,k%2*600,Math.floor(k/2)*340,600,340)
 }
 if(!farm16(h,key,0,'pick')||farm16(h,key,0,'pick'))throw Error('harvest')
 cv.style.cssText='position:fixed;left:0;top:0;z-index:2147483647;display:block;width:1200px;height:680px'
 document.body.appendChild(cv);await new Promise(r=>setTimeout(r,420));return 'OK HK garden'
};
