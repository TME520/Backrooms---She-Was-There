window.check065=async()=>{
 override617=5
 h.curtains147={}
 for(const id of [...Tt.keys()])Hs(id)
 const cv=document.createElement('canvas');cv.width=1200;cv.height=680
 const ctx=cv.getContext('2d')
 h.city216={};h.moods={};h.x=392;h.z=-808
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  const key=(50+i)+','+(-100+j)
  h.city216[key]=[i,j];h.moods[key]=5
 }
 const a={i:49,j:-101,id:'home',number:'1A',side:1}
 h.lease145=a;h.jobs17={paid:{}};rt('play')
 const key='50,-100',dot=re('pickup1430')
 function check(v){if(!v)throw Error('pickup test failed')}
 compass1430();check(dot.hidden)
 check(work17(h,key,'accept'))
 h.jobs17=JSON.parse(JSON.stringify(h.jobs17))
 const p=pickup1430()
 check(p.x===400&&p.z===-816&&HK137.lot144(...h.city216['50,-102'])===3)
 homeCompass15();check(!dot.hidden&&dot.style.transform.includes(',-')||(!dot.hidden&&dot.style.transform.includes(', -')))
 for(const mini of [true,false]){
  const scale=mini?155/30:Dt
  mapFrame067(ctx,scale,600,340,h.x,h.z)
  mark1430(ctx,mini)
  const px=ctx.getImageData(600+8*scale,340-8*scale,1,1).data
  check(px[1]>210&&px[2]>240)
 }
 h.x=800;h.z=-816
 mapFrame067(ctx,155/30,160,160,h.x,h.z);mark1430(ctx,true)
 check(ctx.getImageData(21,160,1,1).data[2]>240)
 check(work17(h,key,'collect'))
 homeCompass15();check(dot.hidden&&!pickup1430())
 return 'OK pickup'
};
