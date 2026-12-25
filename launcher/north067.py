def north067(s):
    def edit(a,b):
        nonlocal s
        assert s.count(a)==1,a
        s=s.replace(a,b)
    edit('function vault062(store,key,report){',"""// Coordinates never rotate with the player or the river normal.
const north067='-Z'
function mapFrame067(ctx,scale,cx,cy,x,z){
 ctx.setTransform(scale,0,0,scale,cx-scale*x,cy-scale*z)
}
function vault062(store,key,report){""")
    edit('   return state\n  }catch{locked=true;',"""   if(state)state.mapNorth=north067
   return state
  }catch{locked=true;""")
    edit('   const body=JSON.stringify(v)','   v.mapNorth=north067'+'\n   const body=JSON.stringify(v)')
    edit('t.translate(n/2-qs*Dt,e/2-Zs*Dt),t.scale(Dt,Dt);','mapFrame067(t,Dt,n/2,e/2,qs,Zs);')
    edit('c.save();c.scale(155/30,155/30);c.translate(-h.x,-h.z)','c.save();mapFrame067(c,155/30,160,160,h.x,h.z)')
    edit('t.stroke(),t.fill()}Ui.onwheel=',"""t.stroke(),t.fill()
 t.setTransform(1,0,0,1,0,0)
 t.save();t.translate(n-43,49)
 t.beginPath();t.arc(0,0,30,0,2*Math.PI);t.fillStyle='#fff6dbed';t.fill()
 t.lineWidth=1.5;t.strokeStyle='#503827';t.stroke()
 t.fillStyle='#442c20';t.textAlign='center';t.font='bold 16px Georgia';t.fillText('N',0,-10)
 t.fillStyle='#992d1b';t.beginPath();t.moveTo(0,-6);t.lineTo(8,16);t.lineTo(0,11);t.lineTo(-8,16);t.closePath();t.fill();t.restore()
}Ui.onwheel=""")
    return s
