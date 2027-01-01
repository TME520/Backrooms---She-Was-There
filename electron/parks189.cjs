const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const fixture=fs.readFileSync('electron/vendors165.cjs','utf8').split('let count=0')[0]
const HK137={campus103:()=>false}
const run189=()=>{
 const counts={};let speed=0
 for(let day=0;day<30;day++){
  h.day17=day;h.city216={};h.plots172={};h.family111={key:'0,0'}
  for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)h.city216[[x,z]]=[x,z]
  for(const [key,id] of [['-5,0',0],['0,5',1],['-5,-2',4],['0,-5',5]])h.plots172[key]={id,district:'0,0'}
  town109=null
  const town=residents109('0,0'),seen=[]
  for(const p of [...town.list,town.ling111]){
   let last=0
   for(const [j,q] of p.agenda.entries()){
    assert(q.start===last&&q.end>q.start,[day,p.id,q.label,last,q.start,q.end])
    last=q.end
    if(q.kind==='walk'){
     const v=.8*q.length/(q.end-q.start-(q.out136?.64:q.in136?1.52:0))
     if(v>1.801)throw Error([day,p.id,q.label,q.start,q.end,v])
     speed=Math.max(speed,v)
    }
    const site=q.park189||q.site174
    if(!site||site.id>4)continue
    if(!site.offset&&site.mode!=='watch'){
     assert(!seen.some(([s,r])=>s.key===site.key&&s.seat===site.seat&&q.start<r.end&&q.end>r.start),JSON.stringify([day,p.id,site,q.start,q.end]))
     seen.push([site,q])
    }
    const title=site.mode||(p.id===48?'Ling':'play')
    counts[title]=(counts[title]||0)+1
    for(let t=q.start;t<q.end;t+=.25){
     const v=travel109(p,t)
     assert(Number.isFinite(v.x+v.z+v.y+v.angle))
     if(site.id===1)assert(Math.abs(v.x-site.x)>.77||Math.abs(v.z-site.z-.45)>.77)
    }
   }
   assert.equal(last,1440)
  }
 }
 console.log(counts,speed)
 for(const k of ['family','meal','friends','walk','play','Ling','watch'])assert(counts[k],k)
}

eval(fixture+part('const lots172=','let library89')+part('function district172(','function check172(')+part('function roads174(','function properties174(')+part('function park189(','function pose174(')+part('function wallet144(','function purchase144(')+';('+run189.toString()+')()'+'`)' )
