const assert=require('node:assert/strict'),fs=require('fs')
const read=p=>fs.readFileSync(__dirname+'/../'+p,'utf8')
const src=read('launcher/mood8.js'),html=read('index.html')
assert(html.includes(src))
const codes='ABCDEFIJ',masks=['000011011','000110110','011011000','110110000','110110110','011011011','111111000','000111111']
for(let i=0;i<8;i++){
 const {reserve613,filler613}=Function('lt',src+';return {reserve613,filler613}')((x,z,k)=>k===6131?(i+.5)/8:0)
 const placed=[]
 reserve613(0,0,65535,(ids,k)=>placed.push([ids,k]))
 assert.equal(placed[0][1],'R8-'+codes[i])
 assert.equal(placed.length,5)
 reserve613(0,0,0,()=>assert.fail())
 const [x,z,w,d]=filler613(codes[i])
 const centers=[-8/3,0,8/3]
 const mask=centers.flatMap(b=>centers.map(a=>+(Math.abs(a-x)<w/2+.225&&Math.abs(b-z)<d/2+.225))).join('')
 assert.equal(mask,masks[i])
}
assert(html.includes('if(M.fill613&&!M.crawl){N.push'))
const floor=Function(read('launcher/corridor068.js')+';return crawlFloor068')()
const blocks=[]
floor({a:-8,b:8,surface613:{0:'A'}},0,(...args)=>blocks.push(args),[],[],{})
for(const [height,material] of [[-.035,97],[-1.3,3],[-2.624,83]])
 assert(blocks.some(b=>b[1]===height&&b[7]===material))

// A legacy clos next to a crawl can have mood 8 without a mesh810 record.
const start=html.indexOf('function Ls(n,e,')
const walls=Function('h','lt','En','Et','crawlAt068','styxRow051','width052','lateDesk319','room810',
 html.slice(start,html.indexOf('function bo()',start))+';return Ls')(
 {moods:{'38,39':8},clos:{'38,39':true}},()=>0,()=>false,()=>({h:3}),()=>null,()=>-100,()=>2,()=>false,()=>null)
const layout={}
walls(38,39,()=>{},layout)
assert.equal(layout.anchor.x,2.57)
