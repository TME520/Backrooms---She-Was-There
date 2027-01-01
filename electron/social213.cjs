const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('index.html','utf8')
const part=(a,b)=>{const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const fixture=fs.readFileSync('electron/vendors165.cjs','utf8').split('let count=0')[0]
const HK137={campus103:()=>false}
const run189=()=>{
let chats=0,readers=0,bench=0,queued=0,max=0,spots=0,skip=0,clash=0
for(let day=0;day<8;day++){
 h.day17=day;h.city216={};h.plots172={};h.family111={key:'0,0'}
 for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)h.city216[[x,z]]=[x,z]
 if(day%2)for(const [key,id] of [['-5,0',0],['0,5',1],['-5,-2',4],['0,-5',5]])h.plots172[key]={id,district:'0,0'}
 town109=null
 const town=residents109('0,0'),all=[]
 for(const p of [...town.list,town.ling111])for(const q of p.agenda){
  if(q.chat213){
   const t=q.chat213.at+2
   const a=travel109(p,t)
   assert(!a.stride&&a.chat213)
   assert(town.list.some(o=>{if(o===p)return false;const b=travel109(o,t);return b?.chat213&&Math.hypot(a.x-b.x,a.z-b.z)<1.5}))
   chats++
  }
  if(q.queue213){
   const c=q.queue213
   max=Math.max(max,c.ahead.length)
   spots=Math.max(spots,c.spot)
   if(c.ahead.length)queued++
   if(q.end<=c.service)skip++
   for(const [other,prev] of all)if(prev.queue213.key===c.key){
    for(let t=Math.max(q.start,prev.start);t<Math.min(q.end,prev.end);t+=.25)
    if(t+.2<Math.min(q.end,prev.end)){
     const a=travel109(p,t+.2),b=travel109(other,t+.2)
     if(Math.hypot(a.x-b.x,a.z-b.z)<.48){if(clash++<4)console.log(c.key,t,c.spot,prev.queue213.spot)}
    }
   }
   all.push([p,q])
  }
  if(q.kind==='wait'){
   const v=travel109(p,(q.end+q.start)/2)
   if(v?.paper213){readers++;if(v.seated)bench++}
  }
 }
}
assert(chats&&readers&&bench&&queued&&!clash);console.log({chats,readers,bench,queued,max,spots,skip,clash})
}
eval(fixture+part('const lots172=','let library89')+part('function district172(','function check172(')+part('function roads174(','function properties174(')+part('function park189(','function pose174(')+part('function wallet144(','function purchase144(')+';('+run189.toString()+')()'+'`)' )