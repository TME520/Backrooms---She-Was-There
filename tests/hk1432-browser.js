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
 h.rise216=0;h.noGuide31=false
 h.x=384;h.z=-816;restoreRoof31();check(h.z===-813.35);h.x=392;h.z=-808
 const flat='49,-101'
 F1(49,-101)
 const room=Tt.get(flat),tower=Et(49,-101)
 check(room.mesh.children.some(o=>o.name==='enamel31'))
 h.gardens16={'48,-102':{plots:[{id:1}],can:true}}
 refresh16()
 const plot=room.mesh.children.find(o=>o.name==='plot16')
 check(plot.visible&&h.gardens16[flat].plots[0].id===1)
 h.rise216=(tower.floors+1)*3.2
 for(let k=0;k<9;k++){
  const [x,z]=pot31(k)
  const ray={origin:{x:h.x+z,y:h.rise216+1.6,z:h.z-Math.sign(x)*2.25},direction:{x:0,y:-.735,z:-Math.sign(x)*.678}}
  const aim=aimGarden16(ray)
  if(aim?.slot!==k)throw Error('slot '+k+JSON.stringify(aim))
  h.lease145=null;check(!aimGarden16(ray));h.lease145=a
 }
 h.rise216=0;h.x=394.35;h.z=-808.5
 check(work17(h,key,'accept'))
 for(let i=-1;i<=1;i++)for(let j=-2;j<=1;j++)if(!Tt.has((50+i)+','+(-100+j)))F1(50+i,-100+j)
 for(let k=0;k<6;k++){
  const p=pickup1430()
  if(!p.path)throw Error('no path '+k+' '+JSON.stringify(p))
  for(const [x,z] of p.path)for(const room of Tt.values())if(room.solid?.some(([a,b,c,d])=>x>a-.225&&x<b+.225&&z>c-.225&&z<d+.225))throw Error('collision '+[x,z])
  check(journal31().includes('Oncle Ho'))
  homeCompass15();check(!dot.hidden)
  mark1430(ctx,true);mark1430(ctx)
  h.noGuide31=true;homeCompass15();check(dot.hidden&&!pickup1430());h.noGuide31=false
  h.x=p.x;h.z=p.z
 if(k===0||k===5){check(work17(h,key,k===0?'collect':'pay'));continue}
 const i=Math.round(h.x/8),j=Math.round(h.z/8),p32=Et(i,j)
 check(Tt.get(i+','+j).mesh.children.some(o=>o.name==='press32'))
 let dx=1,dz=0
 for(let t=0;t<p32.turn;t++)[dx,dz]=[dz,-dx]
 const aim=dy=>aimBoard17({origin:{x:h.x,y:1.55,z:h.z},direction:{x:dx*.707,y:dy,z:dz*.707}})
 check(aim(0)?.kind==='board17')
 const box=aim(-.707)
 check(box?.kind==='press32')
 ev(box);ev(box);check(!aim(-.707)&&h.jobs17.active.done.length===k)
 
 }
 check(!pickup1430())
 h.jobs17={paid:{}};check(work17(h,key,'hire'));check(pickup1430().label.includes('Livrer'));talk055(merchants144(3),true);const button31=[...document.querySelectorAll('button')].find(b=>b.textContent==='Travail');check(button31);button31.click();check(document.querySelector('.entries055').textContent.includes('30 HK'));re('guide31').click();check(!pickup1430())
 return 'OK four newspaper boxes'
};
