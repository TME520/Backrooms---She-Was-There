const volumes065=BOOKS_DATA
let book065=null,spread065=0,click065
function paintBook065(){
 const pages=re('tome065').querySelectorAll('.page')
 pages.forEach((page,i)=>{
  const num=spread065*2+i
  page.replaceChildren()
  if(!num){
   const cover=document.createElement('div')
   cover.className='cover';cover.textContent=book065.title
   page.append(cover);return
  }
  const head=document.createElement('header'),body=document.createElement('div'),foot=document.createElement('footer')
  head.textContent=book065.title;body.className='prose';foot.textContent=['','I','II','III'][num]
  for(const paragraph of book065.pages[num-1].split(/\n\s*\n/)){
   const p=document.createElement('p');p.textContent=paragraph;body.append(p)
  }
  page.append(head,body,foot)
  let size=Math.min(24,Math.max(14,Math.floor(page.clientHeight*.036)))
  body.style.fontSize=size+'px'
  while(size>14&&body.scrollHeight>body.clientHeight)body.style.fontSize=(--size)+'px'
 })
 re('prevBook065').disabled=!spread065
 re('nextBook065').disabled=!!spread065
}
function turnBook065(side){
 if(side===spread065)return
 spread065=side;paintBook065()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 re('tome065').querySelectorAll('.page')[1-side].animate([{transform:'perspective(1200px) rotateY('+(side?60:-60)+'deg)',transformOrigin:side?'right':'left',filter:'brightness(.65)'},{transform:'none',transformOrigin:side?'right':'left',filter:'none'}],{duration:265,easing:'ease-out'})
}
re('prevBook065').onclick=()=>turnBook065(0)
re('nextBook065').onclick=()=>turnBook065(1)
re('closeBook065').onclick=()=>rt('play')
addEventListener('resize',()=>{if(Xe==='tome065')paintBook065()})
// The local ray follows the camera, including the orientation of the building.
function target065(p){
 if(p.y>-4||p.z>-10||p.x>6.2)return
 const yaw=h.yaw-p.turn*Math.PI/2,cp=Math.cos(h.pitch)
 const dx=-Math.sin(yaw)*cp,dz=-Math.cos(yaw)*cp,dy=Math.sin(h.pitch)
 const eye=(p.eye??p.y)+4.2+1.56
 if(dx<-.001){
  const t=(1.51-p.x)/dx,z=p.z+t*dz,y=eye+t*dy
  if(t>=0&&t<=2.4){
   if(y>=1.72&&y<=2.12&&z>=-14.29&&z<=-13.88)return 'styxBook'
   if(y>=.90&&y<=1.31&&z>=-13.54&&z<=-13.20)return 'dangerBook'
   if(y>=.49&&y<=.89&&z>=-15&&z<=-14.57)return 'latchBook'
  }
 }
 if(dy<-.001){
  const t=(.6-eye)/dy,x=p.x+t*dx,z=p.z+t*dz
  if(t>0&&t<=2.3&&x>=2.5&&x<=5&&z>=-15.6&&z<=-14&&Math.hypot(Math.max(0,Math.abs(p.x-3.75)-1.25),Math.max(0,Math.abs(p.z+14.8)-.8))<.72)return 'bed065'
 }
}
