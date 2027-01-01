const assert=require('node:assert/strict'),fs=require('fs'),s=fs.readFileSync('index.html','utf8')
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i);return s.slice(i,j)}
const h={reputation115:{emeyr:{score:5,days:{greeting:8}},'//emeyr':{score:2,days:{conversation:8}}}}
eval(part('function merge194','function migrate148')+part('function identity115','function median115')+part('function level97','function hall97')+part('const lots172=','let library89')+part('function district172(','function office94(')+`
for(const save of [h,...process.argv.slice(2).map(f=>JSON.parse(fs.readFileSync(f)).state)]){
 merge194(save);merge194(save)
 const book=save.reputation115
 assert.equal(book.emeyr.score,7)
 assert.equal(book.emeyr.days.greeting,8);assert.equal(book.emeyr.days.conversation,8)
 assert(!book['//emeyr'])
 assert.equal(identity115(save,{id:'emeyr'},null).id,'emeyr')
}
assert(level97(9).includes('Salon'))
for(const [i,j] of [[0,0],[-27,-35],[74,-63]]){
 const lot={district:[i,j].join(),id:7},plot=plotProfile172(i+5,j,lot)
 let solids=0,signs=0
 draw172(plot,(x,y,z,w,H,d)=>assert([x,y,z,w,H,d].every(Number.isFinite)&&w>0&&H>0&&d>0),()=>solids++,null,()=>signs++)
 assert(solids>=12&&signs===1);assert.equal(plot.props173.filter(a=>a[0]==='tree').length,1)
 assert.equal(tables194().length,3)
 assert(!open174(7,419)&&open174(7,420)&&open174(7,1319)&&!open174(7,1320))
 sale174(lot,{id:12},{start:700,end:730},705);sale174(lot,{id:12},{start:700,end:730},709)
 assert.deepEqual([lot.units,lot.gross,lot.due,lot.staff],[1,20,14,6])
}
console.log('Quiet Leaf, level 9 and Emeyr OK')
`)
const fixture=fs.readFileSync('electron/vendors165.cjs','utf8').split('let count=0')[0]
const HK137={campus103:()=>false}
eval(fixture+part('const lots172=','let library89')+part('function district172(','function check172(')+part('function roads174(','function properties174(')+part('function ride174(','function pose174(')+`
let seated=0
for(const [cx,cz] of [[0,0],[-27,-35],[74,-63]]){
 const district=[cx,cz].join(),key=[cx+5,cz].join()
 h.city216={};h.plots172={[key]:{id:7,district},[[cx+5,cz+1]]:{id:0,district}}
 for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)h.city216[[x+cx,z+cz]]=[x,z]
 for(let day=0;day<4;day++){
  h.day17=day;town109=null
  const town=residents109(district)
  assert(town.routes174.find(s=>s.key===key).popular)
  for(const p of town.list)for(const q of p.agenda)if(q.site174?.id===7&&q.end-q.start>3){
   const pos=travel109(p,(q.start+q.end)/2)
   assert(pos.seated&&Math.abs(Math.abs(pos.x-(cx+5)*8)-1.33)<.001)
   seated++
  }
 }
}
assert(seated>0);console.log(seated,'seated visits')
`+"`)")
