from pathlib import Path
import base64,json,re
def add_books(s):
    root=Path(__file__).resolve().parents[1]/'books'
    books={}
    for kind,title,f in [('styxBook','Traverser le Styx','comment-traverser-le-styx'),('dangerBook','Les dangers des Deeprooms','les-dangers-des-deeprooms')]:
        pages=[t.strip() for t in re.split(r'(?m)^PAGE I{1,3}$',(root/(f+'.txt')).read_text())[1:]]
        assert len(pages)==3
        books[kind]=dict(title=title,pages=pages)
    js=(root/'reader.js').read_text().replace('BOOKS_DATA',json.dumps(books,ensure_ascii=False))
    sound=base64.b64encode((root/'latch.wav').read_bytes()).decode()
    def edit(a,b):
        nonlocal s
        assert s.count(a)==1,a
        s=s.replace(a,b)
    edit('<section id=reading ',(root/'reader.html').read_text()+'<section id=reading ')
    edit('"gallery","exclusive"])re(e).hidden','"gallery","exclusive","tome065"])re(e).hidden')
    edit('function rewardAction04(kind){',js+"""
function rewardAction04(kind){
 if(kind==='latchBook'){
  click065??=new Audio('data:audio/wav;base64,"""+sound+"""')
  click065.currentTime=0;click065.play().catch(()=>St('Déclic inaudible'))
  return true
 }
 if(kind==='styxBook'||kind==='dangerBook'){
  book065=volumes065[kind];spread065=0;rt('tome065');paintBook065()
  return true
 }""")
    edit("if(p.y<-4&&Math.hypot(Math.max(0,Math.abs(p.x-3.75)-1.25),Math.max(0,Math.abs(p.z+14.8)-.8))<1.05)return 'bed065'","if(p.y<-4)return target065(p)")
    edit("if(action)act.textContent=action==='rise065'","if(action)act.textContent=action.endsWith('Book')?'E · Lire':action==='rise065'")
    edit('onkeydown=n=>{if(voyage057){',"""onkeydown=n=>{
 if(Xe==='tome065'){
  if(['ArrowLeft','ArrowRight','KeyE','Escape','PageUp','PageDown'].includes(n.code)){
   n.preventDefault()
   if(!n.repeat){
    if(n.code==='KeyE'||n.code==='Escape')re('closeBook065').click()
    else turnBook065(Number(n.code==='ArrowRight'||n.code==='PageDown'))
   }
  }
  return
 }
 if(voyage057){""")
    return s
