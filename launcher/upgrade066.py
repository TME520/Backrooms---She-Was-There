from pathlib import Path
def upgrade066(s):
    def change(a,b):
        nonlocal s
        assert s.count(a)==1,a
        s=s.replace(a,b)
    def source(name):
        return Path(__file__).with_name(name+'066.js').read_text()
    change('function allowed(X,Z){',source('secret')+'function allowed(X,Z){')
    change('wall(9,-16,.9,-16)','wall(9,-16,7.35,-16);wall(5.65,-16,.9,-16)')
    change('// Batch static masonry',source('vault')+'// Batch static masonry')
    change(' v(geo,rockU,X,depth+Y,Z).rotation.y=angle',' const mesh=v(geo,rockU,X,depth+Y,Z);mesh.rotation.y=angle;return mesh')
    change('const pieces=f.children.slice(startU)',"""const door066=cragU(6.5,1.4,-16,1.7,2.8,.13,0)
let prior066=0
function doorState066(open,inside){
 const now=performance.now()
 lift066=!open?0:inside?2.84:Math.min(2.84,lift066+Math.min(80,now-prior066)*.00165)
 prior066=now
 door066.position.y=depth+1.4+lift066
}
const pieces=f.children.slice(startU)""")
    change('return{entrance:it,scene:f,walk:zs','return{doorState066,entrance:it,scene:f,walk:zs')
    change(' w.update(zn.value,{x:a',' w.doorState066(h.secret066, d && d.z < -16)\n w.update(zn.value,{x:a')
    change('function zs(S,T,I){','function zs(S,T,I){if(I<0&&T< -15.75)return secretWalk066(S,T,I);')
    change("if(kind==='latchBook'){","if(kind==='latchBook'){\n  h.secret066=true;scheduleSave064()")
    change('+(pos.z-L0[1])**2','+(pos.z-L0[1])**2+(pos.y-depth-1.29-(L0[4]||0))**2')
    change('obj.position.set(X,depth+1.29,Z)','obj.position.set(X,depth+1.29+(lamps[j][4]||0),Z)')
    change(' const eye=(p.eye??p.y)+4.2+1.56',' const eye=(p.eye??p.y)+4.2+1.56\n'+source('chair'))
    change(" if(kind==='bed065'){",""" if(kind==='chair066'){
  zt={under:true,seated:true,x:2.87,z:-19.05,yaw:h.yaw,pitch:h.pitch}
  Jt.clear();h.yaw=(h.deep04.turn+1)*Math.PI/2;h.pitch=-.32
  return true
 }
 if(kind==='bed065'){""")
    change('zt?.under?p.y+.88','zt?.under?p.y+(zt.seated?1.19:.88)')
    change("action==='bed065'?","action==='chair066'?'E · S’asseoir':action==='bed065'?")
    return s.replace('0.6.5','0.6.6')
