const ferryman055=DATA057, panel055=re('talk055'), ask055=re('ask055')
let voyage057=null
const film057=re('film057'),veil057=re('veil057'),words057=re('words057'),go057=re('go057'),soul057=re('soul057')
function smooth057(a,b,x){
 const u=Math.max(0,Math.min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}
const rahab057=re('rahab057'),title057=re('styxTitle057')
function playRahab057(){
 const v=voyage057
 rahab057.play().catch(err=>{if(err.name!=='AbortError')v.silent=true})
}
function start057(){
 if(voyage057||h.deep057||!h.passeur054||!h.social055.flags.ready)return
 const s=h.passeur054,f=h.styx051
 voyage057={t:0,f,s,start:kt.position.clone(),paused:false}
 rt('crossing')
 re("chapter057").textContent="";film057.hidden=false;go057.textContent='Passer la scène';words057.textContent=''
 veil057.style.opacity=0;title057.style.opacity=0
 rahab057.currentTime=0;rahab057.volume=.50
 playRahab057()
}
function land057(state,f,s){
 const x=s.x+68*f.dx,z=s.z+68*f.dz
 state.styx051={dx:-f.dx,dz:-f.dz,last:-f.last-9,span052:5}
 state.x=x;state.z=z;state.pitch=0;state.yaw=Math.atan2(-f.dx,-f.dz)
 state.crouch=false;state.rise216=0
 state.deep057={entry:state.steps,storyFinished:true,humanity:100}
 delete state.passeur054
 state.social055.flags.ready=false
 state.social055.flags.crossed=true
 state.social055.log.push({name:'Le Styx',text:'J’ai traversé. La barque est repartie. Il me faut trouver une ville.'})
}
function arrive057(){
 const v=voyage057
 if(!v||v.done)return
 v.done=true;stop054();rahab057.pause();title057.style.opacity=0
 vessel054.monk.rotation.y=0;vessel054.monk.position.set(-.14,0,0)
 land057(h,v.f,v.s)
 _i=true
 try{localStorage.setItem($i+"_finished211","1")}catch{}
 Os=0;Bs=0;jump217.lift=0
 Gs='';nn(true)
 kt.position.set(h.x,1.56,h.z);kt.rotation.set(0,h.yaw,0,'YXZ')
 kt.updateMatrixWorld();draw04();mt()
 veil057.style.opacity=.42
 words057.textContent='Les Deeprooms'
 re('chapter057').textContent='FIN DU MODE HISTOIRE'
 go057.textContent='Continuer · Entrée'
 go057.focus()
}
function action057(){
 if(!voyage057)return
 if(!voyage057.done){arrive057();return}
 voyage057=null;film057.hidden=true;rt('play')
 St('Trouve une ville pour préserver ton Humanité.',5200)
}
function pause057(){
 const v=voyage057
 if(!v||v.done)return
 v.paused=!v.paused
 if(v.paused)rahab057.pause()
 else playRahab057()
 go057.textContent=v.paused?'Reprendre · Échap':'Passer la scène'
}
go057.onclick=()=>voyage057?.paused?pause057():action057()
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&voyage057&&!voyage057.paused)pause057()
})
function render057(dt,now){
 const v=voyage057
 if(v.paused||v.done||document.hidden)return
 const prev=v.t
 if(!rahab057.currentTime&&(v.wait=(v.wait||0)+dt)>2)v.silent=true
 if(v.silent)rahab057.pause()
 const t=v.t=v.silent||rahab057.error||rahab057.ended?prev+dt:Math.max(prev,rahab057.currentTime)
 if(t>=55){arrive057();return}
 const {f,s}=v,cam=kt.position
 if(t<16.5){
  veil057.style.opacity=smooth057(0,1.45,t)*(1-smooth057(1.8,3.5,t))+smooth057(8.6,11.4,t)
  title057.style.opacity=smooth057(9.7,11.6,t)*(1-smooth057(14.6,16.35,t))
  if(t>=1.5){
   const pan=smooth057(1.5,11.6,t)
   const bearing=Math.atan2(-f.dx,-f.dz)+.97-1.8*pan
   cam.set(s.x+f.dx*3,3.6+1.7*pan,s.z+f.dz*3)
   kt.rotation.set(-.22+.19*pan,bearing,0,'YXZ')
   kt.updateMatrixWorld();zn.value=now*.001;vista052();Ro.render(pi,kt)
   draw054()
  }
  return
 }
 title057.style.opacity=0
 const progress=smooth057(17,51,t)
 const travel=60.35*progress
 const {deck,monk,hood}=vessel054
 cam.set(s.x+travel*f.dx,1.38,s.z+travel*f.dz)
 vessel054.frame({...s,x:cam.x,z:cam.z,t:134},f,cam,clock054+t)
 // The hull runs along local X, with the lantern on the bow.
 deck.rotation.y+=Math.PI/2
 monk.position.set(.10,0,-.245)
 monk.rotation.y=-Math.PI/2
 hood.rotation.set(.018*Math.sin(t*.7),.07*Math.sin(t*.36),0)
 deck.updateMatrixWorld(true)
 cam.set(-.83,1.735+.012*Math.sin(t*1.24),.315)
 deck.localToWorld(cam)
 const aim=deck.localToWorld(cam.clone().set(9, .89+.32*smooth057(37,50,t),.15))
 kt.lookAt(aim);kt.updateMatrixWorld()
 zn.value=now*.001
 vista052()
 Ro.render(pi,kt)
 const auto=Ro.autoClear
 try{Ro.autoClear=false;Ro.render(vessel054.scene,kt)}finally{Ro.autoClear=auto}
 for(const cue of [17.4,25.8,35.4,49.8])if(prev<cue&&t>=cue)creak054(.47)
 veil057.style.opacity=1-smooth057(16.5,18.9,t)+smooth057(49.8,54.9,t)
 words057.textContent=t>24&&t<29?'« Ne regarde pas en bas. »':t>39&&t<44?'« Garde son nom en mémoire. »':''
}
function humanity057(){
 soul057.hidden=!(h.deep057&&Xe==='play')
 if(soul057.hidden)return
 const d=h.deep057
 d.humanity=Math.max(1,100-Math.floor((h.steps-d.entry)/100))
 const bar=re('pulse057')
 if(bar.value!==d.humanity){
  bar.value=d.humanity
  re('life057').textContent=d.humanity+' %'
 }
}

function can055(){
 const s=h.passeur054,f=h.styx051
 if(Xe!=='play'||Pi||!f||!s||s.spoken<7||s.t<49||h.outside||h.deep04||range054(s)>5)return false
 const x=s.x+2*f.dx-h.x,z=s.z+2*f.dz-h.z
 return (-Math.sin(h.yaw)*x-Math.cos(h.yaw)*z)*Math.cos(h.pitch)>.66*Math.hypot(x,z)
}
function engine055(save,npc){
 const data=save.social055??={people:{},topics:[],flags:{},log:[],coins:0,items:{}}
 const who=data.people[npc.id]??={seen:[],rep:0}
 const ok=(q={})=>
  (!q.seen||who.seen.includes(q.seen))&&(!q.unseen||!who.seen.includes(q.unseen))&&
  (!q.bed||save.bedRead)&&(!q.notes||save.readShelves?.length>=q.notes)&&(q.rep==null||who.rep>=q.rep)&&(!q.topic||data.topics.includes(q.topic))&&(!q.flag||data.flags[q.flag])&&(!q.photos||save.prints.length>=q.photos)
 function visit(id,label){
  const [face,line,opt={}]=npc.nodes[id],fresh=!who.seen.includes(id)
  const text=opt.variants?.find(([q])=>ok(q))?.[1]||line
  if(fresh){
   who.seen.push(id)
   who.rep+=opt.rep||0
   for(const key of opt.learn||[])if(!data.topics.includes(key))data.topics.push(key)
  }
  Object.assign(data.flags,opt.set)
  data.log.push({name:npc.name,label,text})
  if(data.log.length>300)data.log.shift()
  const choices=(opt.end?[]:opt.choices||npc.topics).filter(([,target,q])=>ok(q)&&(!npc.nodes[target][2]?.rep||!who.seen.includes(target)))
  return {face,text,choices,shop:opt.shop,end:opt.end,branch:!!opt.choices}
 }
 function trade(offer){
  const {item,price,sell}=offer,count=data.items[item]||0
  if(!Number.isSafeInteger(price)||price<0||!ok(offer.when)|| (sell?count<1:data.coins<price))return false
  data.coins+=sell?price:-price
  data.items[item]=count+(sell?-1:1)
  data.log.push({name:npc.name,text:(sell?'Vente · ':'Achat · ')+item+' · '+price})
  return true
 }
 return {visit,trade,data,who}
}
let finish055=null
function talk055(npc,journal=false){
 const p=panel055,find=s=>p.querySelector(s),portrait=find('aside'),head=find('header'),line=find('p'),nav=find('nav'),foot=find('footer')
 const {visit,trade,data,who}=engine055(h,npc)
 let current,timer,history=journal,facts=false
 function button(parent,text,action,read=false){
  const b=document.createElement('button');b.textContent=text;b.className=read?'read':''
  b.onclick=()=>{if(!finish055?.())action()};parent.append(b);return b
 }
 function leave(){
  clearInterval(timer);finish055=null;p.close();mt();rt('play')
 }
 function next(key,label){
  current=visit(key,label);mt();render(true)
 }
 function render(animate=false){
  clearInterval(timer);finish055=null
  head.replaceChildren();nav.replaceChildren();foot.replaceChildren();line.replaceChildren()
  const title=document.createElement('strong');title.textContent=history?(facts?'Révélations':'Conversations'):npc.name
  head.append(title,history?'JOURNAL':npc.title.toUpperCase())
  line.hidden=history;line.style.display=history?'none':'block'
  portrait.style.display=history?'none':'block';find('main').style.gridTemplateColumns=history?'1fr':''
  nav.style.display=history?'block':'grid';nav.style.maxHeight=history?'50dvh':'32dvh'
  if(history){
   nav.style.visibility='visible'
   const list=document.createElement('div')
   list.className='entries055';list.tabIndex=0;list.textContent=data.log.map(a=>(a.label?'Vous  ·  '+a.label+'\n':'')+a.name+'  ·  '+a.text).join('\n\n')||'Aucune conversation.'
   const known=who.seen.map(k=>npc.facts?.[k]).filter(Boolean)
   if(facts)list.textContent=known.map(([title,text])=>title.toUpperCase()+'\n'+text).join('\n\n')||'Aucune révélation.'
   nav.append(list);list.scrollTop=facts?0:list.scrollHeight
   if(known.length)button(foot,facts?'Conversations':'Révélations · '+known.length,()=>{facts=!facts;render()})
   if(current)button(foot,'Retour au dialogue',()=>{history=false;render()})
  }else{
   const {face,text,choices,shop,end,branch}=current
   nav.style.visibility='hidden' 
   portrait.style.backgroundImage='url("'+re(npc.art).src+'")'
   portrait.style.backgroundPosition=(face%3*50)+'% '+(face>=3?100:0)+'%'
   let i=0
   finish055=()=>{clearInterval(timer);line.textContent=text;nav.style.visibility="visible";finish055=null;return true}
   line.onclick=()=>finish055?.()
   if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    timer=setInterval(()=>{line.textContent=text.slice(0,++i);if(i>=text.length)finish055?.()},19)
   }else finish055()
   for(const [label,key] of choices)button(nav,label,()=>next(key,label),who.seen.includes(key))
   if(shop){
    head.append(data.coins+' pièces')
    for(const o of shop)button(nav,(o.sell?'Vendre ':'Acheter ')+o.item+' · '+o.price,()=>{
     if(!confirm((o.sell?'Vendre ':'Acheter ')+o.item+' pour '+o.price+' pièces ?'))return;
     if(!trade(o)){line.textContent='Transaction impossible.';return}
     mt();render();line.textContent='Transaction effectuée.'
    })
   }
   if(branch||shop||end)button(nav,'Autres sujets',()=>next(npc.return))
   button(foot,'J · Journal',()=>{history=true;render()})
   if(data.flags.ready&&npc===ferryman055&&current&&!h.deep057)
    button(foot,'Embarquer…',()=>{
     clearInterval(timer);finish055=null
     line.textContent='Tu quitteras définitivement les Backrooms. Sur l’autre rive, ton Humanité déclinera. Es-tu prêt à traverser ?'
     nav.replaceChildren();foot.replaceChildren()
     button(nav,'Rester sur cette rive',()=>render())
     button(nav,'Traverser le Styx sans retour',()=>{p.close();start057()})
     nav.firstChild.focus()
    })
  }
  button(foot,'Échap · '+(current?'Prendre congé':'Fermer'),leave)
  nav.scrollTop=0;p.scrollTop=0;p.focus()
 }
 ask055.hidden=true;rt('dialogue');p.showModal()
 p.oncancel=e=>{e.preventDefault();leave()}
 p.onkeydown=e=>{
  e.stopPropagation()
  const k=e.code,buttons=[...p.querySelectorAll('button')]
  if(k==='Tab'||k==='PageDown'||k==='PageUp')return
  e.preventDefault()
  if(e.repeat&&!k.startsWith('Arrow'))return
  if(k==='Escape'){leave();return}
  if(k==='KeyJ'){if(current){history=!history;render()}else leave();return}
  if(k.startsWith('Arrow')){
   if(finish055?.())return
   const dir=k==='ArrowUp'||k==='ArrowLeft'?-1:1
   const idx=buttons.indexOf(document.activeElement)
   buttons[idx<0?0:(idx+dir+buttons.length)%buttons.length].focus();return
  }
  if(['Enter','Space','KeyE'].includes(k)&&!finish055?.()){
   if(buttons.includes(document.activeElement))document.activeElement.click()
   else buttons[0]?.focus()
  }
 }
 if(history)render();else next(who.seen.length?npc.return:npc.start)
}

