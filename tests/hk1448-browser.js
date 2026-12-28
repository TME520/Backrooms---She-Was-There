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
 rt('play');h.rise216=0
 h.frames=[];h.other145=[];h.jobs17={paid:{}};h.lease145=flat145(49,-101,2,1)
 const w=wallet144(h)
 w.bag={Cola:2,'Soupe miso':1,'Magazine':1}
 Uo();inventory40(3)
 const buttons=()=>[...re('items40').querySelectorAll('button')]
 check(buttons().length===2,'food')
 const b=buttons()[0];b.click();b.click();check(w.bag.Cola===1,'one')
 buttons()[1].click();buttons()[0].click()
 check(JSON.stringify(w.bag)==='{"Magazine":1}'&&w.balance===500,'inventory')
 rt('play');h.x=394.35;h.z=-808.5;h.noGuide31=false;h.yaw=0
 const arrow=re('gps48')
 compass1430();check(arrow.hidden,'idle')
 for(const [i,j] of [[0,1],[1,0],[1,1],[0,0]])F1(50+i,-100+j)
 check(work17(h,'50,-100','accept'),'accept')
 compass1430();check(!arrow.hidden&&pickup1430().path?.length,'path')
 const t=arrow.style.transform
 h.yaw=1;compass1430();check(t!==arrow.style.transform,'rotation')
 h.noGuide31=true;compass1430();check(arrow.hidden,'disabled')
 h.noGuide31=false;compass1430();check(!arrow.hidden,'enabled')
 rt('menu');check(arrow.hidden,'menu')
 return 'OK HK48'
}
