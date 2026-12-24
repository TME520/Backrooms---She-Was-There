const zoom065=(()=>{
 const img=re('preview215'),frame=re('pan065'),controls=re('zoom065')
 let scale=1,x=0,y=0,drag=null
 const clamp=(v,max)=>Math.max(-max,Math.min(max,v))
 function paint(){
  x=clamp(x,Math.max(0,(img.offsetWidth*scale-frame.clientWidth)/2))
  y=clamp(y,Math.max(0,(img.offsetHeight*scale-frame.clientHeight)/2))
  img.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
  img.style.cursor=scale>1?(drag?'grabbing':'grab'):'zoom-in'
  re('fit065').textContent=Math.round(100*scale)+' %'
  re('minus065').disabled=scale<=1
  re('plus065').disabled=scale>=4
 }
 function zoom(next,dx=0,dy=0){
  if(Di!==null)return
  next=Math.min(4,Math.max(1,next))
  x=dx+(x-dx)*next/scale;y=dy+(y-dy)*next/scale
  scale=next;paint()
 }
 function reset(){
  drag=null;scale=1;x=y=0;controls.hidden=Di!==null;paint()
  if(Di!==null)img.style.cursor='default'
 }
 function at(e,next){
  const b=frame.getBoundingClientRect()
  zoom(next,e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2)
 }
 frame.onwheel=e=>{if(Di===null){e.preventDefault();at(e,scale*(e.deltaY<0?1.25:.8))}}
 img.draggable=false
 img.onpointerdown=e=>{
  if(Di!==null||e.button!==0)return
  drag={px:e.clientX,py:e.clientY,x,y,moved:false}
  img.setPointerCapture(e.pointerId);paint()
 }
 img.onpointermove=e=>{
  if(!drag||scale===1)return
  const dx=e.clientX-drag.px,dy=e.clientY-drag.py
  if(Math.hypot(dx,dy)>3)drag.moved=true
  x=drag.x+dx;y=drag.y+dy;paint()
 }
 img.onpointerup=e=>{
  if(!drag)return
  const click=!drag.moved;drag=null
  if(click)at(e,scale===1?2:1)
  else paint()
 }
 img.onlostpointercapture=()=>{if(drag){drag=null;paint()}}
 re('minus065').onclick=()=>zoom(scale/1.25)
 re('plus065').onclick=()=>zoom(scale*1.25)
 re('fit065').onclick=reset
 img.onload=reset
 addEventListener('resize',()=>{if(Xe==='exclusive')paint()})
 return {reset}
})()
