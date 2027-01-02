const fs=require('node:fs'),assert=require('node:assert/strict')
global.window=global.self=global
global.createImageBitmap=async()=>({width:1,height:1,close(){}})
global.document={createElement:()=>({remove(){}}),head:{appendChild:s=>{eval(fs.readFileSync(s.src.split('/').at(-1),'utf8'));s.onload()}}}
eval(fs.readFileSync('people88.js','utf8').replace('window.hk88={','window.Group=it;window.hk88={'))
const src=fs.readFileSync('index.html','utf8')
const f=n=>{const i=src.indexOf('function '+n+'(');return src.slice(i,src.indexOf('\n}',i)+2)}
eval(['rest117','grip176','plant167','feet157','soles121','vendorLook165','pose174'].map(f).join('\n'))
const h={day17:0}
hk88.load().then(()=>{
 const group=new Group(),cases=[...[0,1,2].flatMap(id=>Array.from({length:24},(_,k)=>({id,index:k+1,height:[1.71,1.79,1.27+k%5*.035][id]}))),...Array.from({length:10},(_,i)=>vendorLook165(i))]
 for(const look of cases){
  const o=hk88.create(look);group.add(o)
  for(const support of ['lap',.77,.72,...(look.id===0?[.8525]:[])]){
   group.rotation.y=1.3
   o.step({x:0,z:0,stride:1,phase:1,angle:0},1,1)
   o.step({x:0,z:0,stride:0,angle:0},1,1)
   rest117(o,true,true);soles121(o)
   grip176(o,{support218:support,depth218:support===.8525?.49:.438})
   const pos=b=>group.worldToLocal(b.getWorldPosition(o.position.clone()))
   for(const i of [0,1]){
    const prefix=look.id===2?(i?'Right':'Left'):(i?'R_':'L_')
    const bone=(adult,kid)=>o.bones219[prefix+(look.id===2?kid:adult)]
    const palm=pos(bone('Mid1','HandMiddle1')),thigh=pos(bone('Thigh','UpLeg')).lerp(pos(bone('Calf','Leg')),.65)
    const y=support==='lap'?thigh.y+(look.id===2?.067:.088):support+.017
    const error=Math.abs(palm.y-y)
    assert(error<.023,JSON.stringify({look,support,i,palm,y}))
    if(support==='lap')assert(Math.hypot(palm.x-thigh.x,palm.z-thigh.z)<.025)
    else assert(palm.z>.39)
   }
  }
  group.remove(o);o.dispose88()
 }
 console.log('Hand supports OK',cases.length)
})
