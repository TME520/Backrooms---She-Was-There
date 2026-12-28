window.check065=async()=>{
 const check=(v,m)=>{if(!v)throw Error(m)}
 const j={id:'press',key:'90,90',loaded:true,done:[Object.keys(jobs17.press.stops)[0]]}
 h.jobs17={active:j,paid:{},pending:[]}
 h.lease145={i:90,j:90,id:'90,90,1,1',number:'1B',floor:1,side:1}
 rt('play');mini319(performance.now());compass1430()
 check(radar319.working&&!re('work31').hidden&&!re('gps48').hidden,'active')
 const big=re('mini319').style.width
 rt('book');inventory40(4)
 const click=label=>{
  const b=[...re('jobs40').querySelectorAll('button')].find(b=>b.textContent===label)
  check(b,label);b.click()
 }
 click('Désactiver ce job')
 check(!h.jobs17.active&&h.jobs17.pending[0]===j,'pending')
 check(!radar319.working&&re('mini319').style.width!==big,'mini')
 check(!pickup1430()&&!workTargets31().length&&['gps48','work31','pickup1430'].every(id=>re(id).hidden),'markers')
 check([...entrances60,...cleanDoors57,...fitDoors58].every(o=>!o.visible),'doors')
 h.jobs17=JSON.parse(JSON.stringify(h.jobs17))
 inventory40(4);click('Activer ce job')
 check(h.jobs17.active?.done.length===1&&radar319.working&&!h.jobs17.pending.length,'resume')
 h.jobs17.pending.push({...j,key:'91,91'})
 inventory40(4);click('Désactiver ce job')
 check(!h.jobs17.active&&h.jobs17.pending.length===2,'no automatic switch')
 return 'OK HK68'
}
