from pathlib import Path

def apply(s):
    def change(a,b):
        nonlocal s
        assert s.count(a)==1,a
        s=s.replace(a,b)
    change('if(h.deep057)return 8;', 'if(h.deep057)return 9;')
    change('h.deep057?8:7','h.deep057?9:7')
    change('8 · Deeprooms','9 · Deeprooms')
    change('function If(){\n if(!h.quest319)', '''function If(){
 if(h.deep057)for(const k of Object.keys(h.moods||{}))if(h.moods[k]===8)h.moods[k]=9
 if(!h.quest319)''')
    change('<img id=preview215 style="height:61vh;max-width:90vw;', '''<div id=pan065 style="width:94vw;height:61vh;overflow:hidden;display:flex;align-items:center;justify-content:center"><img id=preview215 alt="Polaroid" style="display:block;touch-action:none;user-select:none;max-height:100%;max-width:100%;box-sizing:border-box;width:auto;height:auto;''')
    change('border-bottom-width:20px"><div id=strip215','''border-bottom-width:20px"></div><div id=strip215''')
    change('<button id=left215>','''<span id=zoom065><button id=minus065 aria-label="Dézoomer">−</button> <button id=fit065 title="Recentrer">100 %</button> <button id=plus065 aria-label="Zoomer">+</button> </span><button id=left215>''')
    change('function Zf(n=null){',Path(__file__).with_name('zoom065.js').read_text()+'\nfunction Zf(n=null){')
    change('re("preview215").src=xu[e],','re("preview215").src=xu[e],zoom065.reset(),')
    change('function rewardAction04(kind){', '''function rewardAction04(kind){
 if(kind==='rise065'){Ao();return true}
 if(kind==='bed065'){
  const p=h.deep04
  lie065({under:true,x:2.91,z:-14.8},p.turn*Math.PI/2-Math.PI/2)
  return true
 }''')
    change('var zt=null;function Ao()', '''var zt=null;
function lie065(pose,yaw){
 zt={...pose,yaw:h.yaw,pitch:h.pitch}
 Jt.clear();h.yaw=yaw;h.pitch=.65
 Ws.currentTime=0;Ws.play().catch(()=>St("Lecture du son impossible"))
 return true
}
function Ao()''')
    change('return zt={yaw:h.yaw,pitch:h.pitch,x:i.i*8-1.55,z:i.j*8-.72},Jt.clear(),h.yaw=Math.PI,h.pitch=.65,Ws.currentTime=0,Ws.play().catch(()=>St("Lecture du son impossible")),!0','return lie065({x:i.i*8-1.55,z:i.j*8-.72},Math.PI)')
    change('function deepPose04(p){\n let a=p.x,b=p.z-1.9','function deepPose04(p){\n const pose=zt?.under?zt:p\n let a=pose.x,b=pose.z-1.9')
    change('p.eye-27+1.56','(zt?.under?p.y+.88:p.eye+1.56)-27')
    change(' if(!h.eternal04&&Math.hypot(p.x', ''' if(zt?.under)return 'rise065'
 if(p.y<-4&&Math.hypot(Math.max(0,Math.abs(p.x-3.75)-1.25),Math.max(0,Math.abs(p.z+14.8)-.8))<1.05)return 'bed065'
 if(!h.eternal04&&Math.hypot(p.x''')
    change('speed=dt*(key(', 'speed=(zt?.under?0:dt)*(key(')
    change("if(action)act.textContent='E · Prendre la bougie éternelle'", """if(action)act.textContent=action==='rise065'?'E · Se relever':action==='bed065'?'E · S’allonger':'E · Prendre la bougie éternelle'""")
    change('if(e==="KeyE"&&Xe==="play"){wo();','if(e==="KeyE"&&Xe==="play"){if(!n.repeat)wo();')
    return s
