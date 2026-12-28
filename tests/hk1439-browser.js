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
 const check=(v,m)=>{if(!v)throw Error(m)}
 const a=h.lease145={i:49,j:-101,id:'test',number:'2A'}
 const key='50,-100'
 h.jobs17={paid:{}};h.flash=false
 check(!hire39(key),'no flashlight')
 h.flash=true
 check(hire39(key)&&!work17(h,key,'accept')&&!pay39(a),'accept')
 const initial=wallet144(h).balance
 for(let k=0;k<3;k++){
  h.jobs17=JSON.parse(JSON.stringify(h.jobs17))
  const targets=workTargets31()
  check(targets.length===3-k,'targets')
  const [i,j]=targets[0].site39.split(',').map(Number),p=Et(i,j)
  h.x=i*8;h.z=j*8;h.rise216=-15
  updateKit04()
  for(const r of kit04.pair){
   check(r.visible,'visible')
   let x=r.position.x,z=r.position.z+.75
   for(let t=0;t<p.turn;t++)[x,z]=[z,-x]
   h.x=i*8+x;h.z=j*8+z;h.yaw=p.turn*Math.PI/2;h.pitch=-1.1;kt.position.y=-13.45
   h.lit=false;check(!aim39(),'dark')
   h.lit=true;check(aim39()?.rat===r,'aim')
   check(ev(aim39())&&!chase39(r),'once')
  }
  updateKit04();check(!kit04.pair.some(r=>r.visible),'cleared')
 }
 check(!pay39({...a,id:'other'})&&pay39(a)&&!pay39(a),'owner')
 check(wallet144(h).balance===initial+60&&!hire39(key)&&work17(h,key,'accept'),'payment')
 return 'OK rats39'
}
