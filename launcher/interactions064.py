def patch(s):
    def change(old,new):
        nonlocal s
        assert s.count(old)==1,old[:80]
        s=s.replace(old,new)
    def section(start,end):
        i=s.index(start,s.index('function F1(n,e)'))
        return s[i:s.index(end,i)]
    v=section('function v(I,B,C,G,V,k,Y,Z=0','let M=Et(n,e)')
    xe=section('function xe(I,B,C,G,V,k,Y,Z=70','function Ae(')
    payload=section('if(C){if(u.push([r+I-.68','}function De(')
    content=payload[payload.index('me>=0'):-1]
    change(payload,'')
    change('if(Tt.set(i,Je),Au(Je),','if(Tt.set(i,Je),tt&&updateDrawer064(Je,i,true),Au(Je),')
    helpers="""// Update only the drawer range and its removable contents. Keep the room mesh.
function dirty064(attr,start,end){
 attr.addUpdateRange?.(start*attr.itemSize,(end-start)*attr.itemSize)
 attr.needsUpdate=true
}
function updateDrawer064(room,key,building=false){
 const d=room.drawer, open=Object.hasOwn(h.open,key)&&!h.closed[key]
 const me=room.index=h.open[key]??-1
 if(open!==d.open){
  const pos=room.mesh.geometry.attributes.position
  const delta=open ? .59 : -.59
  for(let j=d.first;j<d.end;j++)pos.setZ(j,pos.getZ(j)+delta)
  dirty064(pos,d.first,d.end)
  d.open=open
 }
 if(d.block&&!open){
  for(const list of [room.solid,ru]){
   const j=list.indexOf(d.block)
   if(j>=0)list.splice(j,1)
  }
  d.block=null
 }else if(open&&!d.block){
  d.block=[d.x-.68,d.x+.68,d.z+.42,d.z+1.01]
  room.solid.push(d.block)
  if(!building)ru.push(d.block)
 }
 if(d.cargo){
  room.mesh.remove(d.cargo)
  d.cargo.geometry.dispose()
  d.cargo=null
 }
 if(!open||me===-1||me===-2)return
 const a=[],l=[],c=[],o=[],se=[],r=0,s=0,I=d.x,G=d.z+1.01
 """+v.replace(",ie&&u.push([I-G/2,I+G/2,C-k/2,C+k/2]);",";")+xe+"""
 if("""+content+"""
 if(!a.length)return
 const geo=new Ot
 for(const [name,values,size] of [['position',a,3],['normal',l,3],['uv',c,2],['tint',o,4]])
  geo.setAttribute(name,new ut(values,size))
 d.cargo=new ot(geo,Zr)
 d.kind=se[0]?.[2]
 room.mesh.add(d.cargo)
 d.cargo.updateMatrixWorld(true)
}
function read064(room,count){
 const tint=room.mesh.geometry.attributes.tint
 for(const [lo,hi,kind] of room.items)if(kind==='read'){
  for(let j=lo;j<hi;j++)tint.setXYZ(j,1,1,1)
  dirty064(tint,lo,hi)
 }
 if(count===1)for(const r of Tt.values())if(r.hint064){
  const [lo,hi]=r.hint064,pos=r.mesh.geometry.attributes.position
  for(let j=lo;j<hi;j++)pos.setXYZ(j,0,0,0)
  dirty064(pos,lo,hi)
 }
}
var noteArt064,pendingSave064
function scheduleSave064(){
 clearTimeout(pendingSave064)
 pendingSave064=setTimeout(mt,350)
}
"""
    change('function F1(n,e){',helpers+'function F1(n,e){')
    change('v(I.x,1.52,I.z,.297,.42,.012,16777215,55)','hint064=[a.length/3];v(I.x,1.52,I.z,.297,.42,.012,16777215,55);hint064.push(a.length/3)')
    change('function F1(n,e){','function F1(n,e){let hint064;')
    change('mesh:Ce,items:se,solid:u,drawer:tt','mesh:Ce,hint064,items:se,solid:u,drawer:tt')
    change('let l=Hn.intersectObject(r.mesh,!1)[0];if(!l)continue;let c=l.face.a,u=s.open&&r.index>=0&&r.mesh.geometry.attributes.tint.getW(c)===10+r.index;',"""let l=Hn.intersectObject(r.mesh,!1)[0]
 const hit=s.cargo&&Hn.intersectObject(s.cargo,!1)[0]
 if(hit&&(!l||hit.distance<l.distance)){
  if(s.kind)return {id:i,r,kind:s.kind,lo:0,hi:s.cargo.geometry.attributes.position.count}
  return {id:i,r,a:s,dx:a,dz:o,take:true}
 }
 if(!l)continue;let c=l.face.a,u=false;""")
    change('h.open[i]>=0?nn(!0):(Hs(i),Gs="",nn()),mt()', 'updateDrawer064(r,i),scheduleSave064()')
    change('h.closed[i]=!0,cf(),Hs(i),Gs="",nn(),mt()', 'h.closed[i]=!0,cf(),updateDrawer064(r,i),scheduleSave064()')
    change('let u=Wf();return nn(!0),Lo(','''let u=Wf()
 if(u&&Tt.has(h.camp))Tt.get(h.camp).refresh319=true
 return updateDrawer064(r,i),Lo(''')
    change('Ht(.09,291,107,.09,.07),nn(!0),mt()', '''Ht(.09,291,107,.09,.07),
 i?.drawer&&["flash","marker","spray"].includes(e)?updateDrawer064(i,t):nn(!0),scheduleSave064()''')
    change('[1,5,8,10,22,26,30,36,vt.length].includes(r+1)?(nn(!0),!er(h.x,h.z)&&r===0&&t==="0,0"&&(h.z=-.85)):(Hs(t),Gs="",nn())','read064(i,r+1)')
    change('document.exitPointerLock(),mt(),dn','document.exitPointerLock(),(n==="reading"||n==="view"?scheduleSave064():mt()),dn')
    change('function mt(){saves062.save','function mt(){clearTimeout(pendingSave064);saves062.save')
    change('let s=document.createElement("span"),a=document.createElement("span"),o=Xr.indexOf(vt[r]);return s.className="noteImage",s.style.backgroundImage="url("+MEMORIES+")",','let s=noteArt064??=document.createElement("span"),a=document.createElement("span"),o=Xr.indexOf(vt[r]);return s.className="noteImage",s.style.backgroundImage||(s.style.backgroundImage="url("+MEMORIES+")"),')
    return s
