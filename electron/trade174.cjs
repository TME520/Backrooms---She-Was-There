const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const fixture=fs.readFileSync('electron/vendors165.cjs','utf8').split('let count=0')[0]
const HK137={campus103:()=>false}
const run174=()=>{
 let drinks=0,clothing=0,games=0,ling=0
 for(let day=0;day<8;day++){
  h.day17=day;h.city216={};h.plots172={};h.family111={key:'0,0'}
  for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)h.city216[[x,z]]=[x,z]
  for(const [key,id] of [['5,0',5],['6,0',6],['-5,0',4],['0,5',5]])h.plots172[key]={id,district:'0,0'}
  town109=null
  const town=residents109('0,0')
  assert.equal(town.routes174.length,4)
  const bookings=[]
  for(const p of [...town.list,town.ling111]){
   for(const [i,q] of p.agenda.entries()){
    const s=q.site174
    if(!s)continue
    const prev=p.agenda[i-1],next=p.agenda[i+1]
    assert.equal(prev.kind,'walk');assert.equal(next.kind,'walk')
    for(const v of [prev.line.at(-1),next.line[0]])assert(Math.hypot(q.x-v.x,q.z-v.z)<.01)
    assert(!bookings.some(a=>a.site174.key===s.key&&a.site174.seat===s.seat&&a.start<q.end&&q.start<a.end))
    bookings.push(q)
    if(s.id===4){
     assert(p.child);games++;if(p.id===48)ling++
     for(let t=q.start;t<q.end;t+=.2){
      const v=travel109(p,t);assert(Number.isFinite(v.x+v.y+v.z))
     }
     continue
    }
    if(!open174(s.id,q.start+1.1))continue
    const lot=h.plots172[s.key],n=lot.units||0
    sale174(lot,p,q,q.start+1.1);sale174(lot,p,q,q.start+1.2)
    assert.equal(lot.units,n+1,JSON.stringify(q))
    assert.equal(lot.gross*7,lot.due*10)
    assert.equal(lot.staff+lot.due,lot.gross)
    if(s.id===5)drinks++;else clothing++
   }
  }
  for(const lot of Object.values(h.plots172)){
   const save=JSON.parse(JSON.stringify(lot)),before=wallet144(h).balance
   collect174(save);collect174(save);assert.equal(wallet144(h).balance,before+(lot.due||0))
  }
 }
 console.log({drinks,clothing,games,ling})
 assert(drinks&&clothing&&games&&ling)
}
eval(fixture+part('const lots172=','let library89')+part('function district172(','function check172(')+part('function roads174(','function properties174(')+part('function ride174(','function pose174(')+part('function wallet144(','function purchase144(')+';('+run174.toString()+')()'+'`)' )

