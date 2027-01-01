const assert=require('node:assert/strict'),fs=require('fs'),s=fs.readFileSync('index.html','utf8')
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j)}
const fixture=fs.readFileSync('electron/vendors165.cjs','utf8').split('let count=0')[0]
const HK137={campus103:()=>false}
eval(fixture+part('const lots172=','let library89')+part('function district172(','function check172(')+part('function roads174(','function properties174(')+part('function ride174(','function pose174(')+`
let seated=0,counts=[0,0,0]
for(const [cx,cz] of [[0,0],[-27,-35],[74,-63]]){
 const district=[cx,cz].join(),key=[cx+5,cz].join()
 h.family111={key:district};h.city216={};h.plots172={[key]:{id:7,district},[[cx+5,cz+1]]:{id:0,district}}
 for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)h.city216[[x+cx,z+cz]]=[x,z]
 for(let day=0;day<6;day++){
  h.day17=day;town109=null
  const town=residents109(district)
  assert(town.routes174.find(s=>s.key===key).popular)
  const seats=[];for(const p of [...town.list,town.ling111])for(const q of p.agenda)if(q.site174?.id===7&&q.end-q.start>3){
   const pos=travel109(p,(q.start+q.end)/2)
   assert(pos.seated&&Math.abs(Math.abs(pos.x-(cx+5)*8)-1.33)<.001)
   if(p.child||p.merchant165!=null){
    const [,,start,end]=p.child?[0,0,960,1050]:hours165(p.merchant165)
    assert(q.start>=start&&q.end<=end)
    assert(p.agenda[p.agenda.indexOf(q)-1].kind==='walk')
    const back=p.agenda[p.agenda.indexOf(q)+1]
    assert(back.kind==='walk')
    if(!p.child)assert.equal(back.end,end)
    counts[p.id===48?0:p.child?1:2]++
   }
   assert(!seats.some(a=>a.site174.seat===q.site174.seat&&a.start<q.end&&a.end>q.start))
   seats.push(q)
   seated++
  }
 }
}
console.log(counts);assert(counts.every(Boolean));console.log(seated,'seated visits')
`+"`)")