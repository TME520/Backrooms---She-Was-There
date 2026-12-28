window.check065=async()=>{
 const check=(v,m)=>{if(!v)throw Error(m)}
 rt('play')
 const w=h.wallet144={balance:100,bag:{}}
 h.bridge810={x:0,z:0,y:20.46}
 for(const [u,item,cost] of [[-2.5,'Eau minérale',2],[0,soup48,5],[2.5,'Bento',12]]){
  kt.position.set(3,22,8+u);kt.lookAt(4.13,21.51,8+u)
  const before=w.balance
  wo(u===0)
  const dialog=re('vend47')
  check(dialog?.open,'vend '+u)
  dialog.querySelector('button').click()
  dialog.querySelector('button').click()
  for(let k=0;k<100&&dialog.isConnected;k++)await new Promise(done=>setTimeout(done,20))
  check(!dialog.isConnected,"dialog close")
  check(w.balance===before-cost&&w.bag[item]===1,item)
 }
 kt.position.set(-5.44,22,9);kt.lookAt(-5.44,21.81,10.85)
 wo()
 const click=t=>{
  finish055?.()
  const b=[...panel055.querySelectorAll('button')].find(el=>el.textContent.startsWith(t))
  check(b,t);b.click()
 }
 click('Acheter des snacks')
 for(const [item,cost] of [['Biscuits aux amandes',8],['Cola',3],['Thé au citron',4]]){
  const before=w.balance
  click(item);click('Acheter · '+item)
  check(w.balance===before-cost&&w.bag[item]===1,item)
 }
 w.balance=0;click('Cola');check(w.bag.Cola===1&&w.balance===0,'balance')
 click('Échap')
 for(const item of Object.keys(w.bag)){
  const row=document.createElement('div')
  consume48(row,item,w.bag);row.querySelector('button').click();check(!w.bag[item],'consume '+item)
 }
 for(const width of [1280,1920]){
  const frame=document.createElement('iframe')
  frame.width=width;frame.height=width*9/16;document.body.append(frame)
  const el=re('work31').cloneNode(false);el.hidden=false
  el.textContent='Sous-sol · 2 ici · 6 rats restants · 31 m\nDescendez au sous-sol · 6 Wing Lok Road'
  frame.contentDocument.body.append(el)
  check(parseFloat(frame.contentWindow.getComputedStyle(el).fontSize)===16.1&&el.scrollWidth<=el.clientWidth&&el.offsetTop+el.offsetHeight<width*.32,'HUD '+width)
  frame.remove()
 }
 return 'OK Canyon64'
}
