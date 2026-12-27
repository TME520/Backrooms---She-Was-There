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
 for(let i=-3;i<=2;i++)for(let j=-3;j<=1;j++)F1(50+i,-100+j)
 const p=Et(49,-101)
 const theta=p.turn*Math.PI/2,c=Math.cos(theta),d=Math.sin(theta)
 function world(x,z){return [392+c*x+d*z,-808-d*x+c*z]}
 const a=flat145(49,-101,2,1),b=flat145(49,-101,3,-1),other={...a,i:79,id:'79,-101,2,1'}
 h.city216['79,-101']=[-1,-1]
 h.lease145={...a,art:[]};h.other145=[];h.wallet144={balance:500,items:[]};h.target619={x:321,z:-720}
 h.inside145=b
 if(sign145(h,b)||!owner145(b).nodes.occupied[1])throw Error('district')
 h.inside145=other
 if(!sign145(h,other)||!district1414(49,-101)||!district1414(79,-101)||!rented15(a))throw Error('multi')
 h.inside145=a
 const oldmt=mt;mt=()=>{}
 function click(label){
  finish055?.()
  const btn=[...panel055.querySelectorAll('button')].find(o=>o.textContent.includes(label))
  if(!btn)throw Error(label+' '+panel055.textContent.slice(-190))
  btn.click()
 }
 talk055(owner145(a));click('Résilier mon bail');click('Confirmer la résiliation')
 if(rented15(a)||!rented15(other))throw Error('cancel')
 click('Échap')
 h.inside145=b
 if(!sign145(h,b))throw Error('relet')
 delete h.inside145
 talk055(ferryman055,true);click('Mes logements');click('Guider vers')
 if(h.lease145.id!==other.id)throw Error('select')
 click('Échap')
 Qf();re('homes15').querySelector('button').click()
 if(qs!==632||h.target619.x!==321)throw Error('target')
 select15(h,b.id);homeCompass15();homeSigns15()
 if(!beacons15[0]?.visible||re('homeDot15').hidden)throw Error('guidance')
 re('homes15').querySelector('select').value=b.id;re('homes15').querySelector('button').click()
 await new Promise(q=>setTimeout(q,550))
 mt=oldmt
 return 'OK multi HK'
};
