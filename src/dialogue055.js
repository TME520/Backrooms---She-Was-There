const ferryman055=DATA055, panel055=re('talk055'), ask055=re('ask055')
function can055(){
 const s=h.passeur054,f=h.styx051
 if(Xe!=='play'||Pi||!f||!s||s.spoken<7||s.t<49||h.outside||h.deep04||range054(s)>5)return false
 const x=s.x+2*f.dx-h.x,z=s.z+2*f.dz-h.z
 return (-Math.sin(h.yaw)*x-Math.cos(h.yaw)*z)*Math.cos(h.pitch)>.66*Math.hypot(x,z)
}
function engine055(save,npc){
 const data=save.social055??={people:{},topics:[],flags:{},log:[],coins:0,items:{}}
 const who=data.people[npc.id]??={seen:[],rep:0}
 const ok=(q={})=>(q.rep==null||who.rep>=q.rep)&&(!q.topic||data.topics.includes(q.topic))&&(!q.flag||data.flags[q.flag])&&(!q.photos||save.prints.length>=q.photos)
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
 let current,timer,history=journal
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
  const title=document.createElement('strong');title.textContent=history?'Conversations':npc.name
  head.append(title,history?'JOURNAL':npc.title.toUpperCase())
  line.hidden=history;line.style.display=history?'none':'block'
  portrait.style.display=history?'none':'block';find('main').style.gridTemplateColumns=history?'1fr':''
  nav.style.display=history?'block':'grid';nav.style.maxHeight=history?'50dvh':'32dvh'
  if(history){
   const list=document.createElement('div')
   list.className='entries055';list.tabIndex=0;list.textContent=data.log.map(a=>(a.label?'Vous  ·  '+a.label+'\n':'')+a.name+'  ·  '+a.text).join('\n\n')||'Aucune conversation.'
   nav.append(list);list.scrollTop=list.scrollHeight
   if(current)button(foot,'Retour au dialogue',()=>{history=false;render()})
  }else{
   const {face,text,choices,shop,end,branch}=current
   portrait.style.backgroundImage='url("'+re(npc.art).src+'")'
   portrait.style.backgroundPosition=(face%3*50)+'% '+(face>=3?100:0)+'%'
   let i=0
   finish055=()=>{clearInterval(timer);line.textContent=text;finish055=null;return true}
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
   if(data.flags.ready&&npc===ferryman055)foot.append('Traversée à venir')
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

