from pathlib import Path
def upgrade068(s):
    def edit(a,b):
        nonlocal s
        assert a in s,a
        s=s.replace(a,b,1)
    edit('if(h.moods[s]>=3&&lt(n,e,2160)<.2)', 'if(crossroads068(n,e))')
    if 'if(m>79.5){' in s:edit('if(m>79.5){','if(m>87.5)m=n.y>.5?2.:81.;\nif(m>79.5){')
    if 'if(m<80.5){' in s:edit('if(m<80.5){', """if(m>84.5){
  vec2 face=abs(n.y)>.5?p.xz:(abs(n.x)>.5?p.zy:p.xy);
  if(m>86.5){
   float knots=noise(face*3.);
   c*=.74+.32*noise(face*vec2(5.,105.)+knots*2.)+.06*grain;
  }else if(m>85.5){
   float edge=1.-abs(dot(normalize(cameraPosition-p),n));
   c*=.62+.26*abs(n.y)+.35*edge+.11*grain;
  }else{
  float cloud=noise(face*2.6)*.095+noise(face*13.)*.052;
  float pores=smoothstep(.79,.97,noise(face*92.))*(1.-smoothstep(1.,4.,d));
  float seam=1.-smoothstep(.002,.009,abs(mod(p.y+.65,1.2)-.6));
  c*=.91+cloud+.095*(grain-.5)-.17*pores-.075*seam*(1.-abs(n.y));
  lit=.72+.3*smoothstep(-2.6,0.,p.y);
  }
 }else if(m<80.5){""")
    edit('function plan319(cx,cz){',Path(__file__).with_name('atrium068.js').read_text()+'''
function plan319(cx,cz){
 const aquatic=Vs()===8
 if(aquatic&&h.steps<(h.next068||0))return''')
    edit('if(Vs()!==2||h.steps<(h.nextPool319||0))return','if(!aquatic&&(Vs()!==2||h.steps<(h.nextPool319||0)))return')
    edit('h.pool319??={};h.zones[zone]', '''if(aquatic){
   if(keys.some(k=>styxRow051(...k.split(',').map(Number))>=-width052()-1||h.city216?.[k]||h.hk_mini_town?.[k]||Tt.has(k)))continue
   // The corridors run two metres beyond the footprint; keep the surrounding basement free.
   const ring=[]
   for(let a=x-1;a<=x+2;a++)for(let b=z-1;b<=z+2;b++){
    const id=a+','+b
    if(!keys.includes(id))ring.push([id,Math.floor(a/2)+','+Math.floor(b/2)])
   }
   if(ring.some(([id,k])=>crossroads068(...id.split(",").map(Number))||h.crawlCells068?.[id]||h.pits[k]||h.basins068?.[id]||h.pool319?.[id]||h.city216?.[id]||h.hk_mini_town?.[id]||h.hk137?.[id]||h.zones[k]!=null&&hall217(h.zones[k])))continue
   for(const [,k] of ring){h.zones[k]??=0;h.pits[k]=false}
   h.basins068??={};h.zones[zone]=0;h.pits[zone]=false
   for(const k of keys){h.basins068[k]=keys[0];h.moods[k]=8}
   h.next068=h.steps+320
   return
  }
  h.pool319??={};h.zones[zone]''')
    edit('function K1(){let n=Et', """function K1(){
 if(!h.deep057&&h.styx051&&h.stayed068==null&&h.social055?.people?.emeyr?.seen?.length)h.stayed068=true
 if(!h.deep057&&!h.sanctuary068&&goals217().every(Boolean)){
  for(const key of h.seen){
   const [x,z]=key.split(',').map(Number)
   if(h.zones[Math.floor(x/2)+','+Math.floor(z/2)]>=21&&Et(x,z).type===9)break
  }
 }
 let n=Et""")
    edit('if(h.styx051)return 7;',  'if(h.styx051)return h.stayed068?8:7;')
    edit('clearInterval(timer);finish055=null;p.close();mt();', 'if(current&&h.styx051&&!h.deep057){h.stayed068=true;Gs=""}clearInterval(timer);finish055=null;p.close();mt();')
    edit('h.hk_mini_town,h.pool319,','h.hk_mini_town,h.pool319,h.basins068,')
    edit('const pk=h.pool319?.[n+","+e];if(pk)return poolProfile319(pk);','''const ap=h.basins068?.[n+","+e]
 if(ap){const [bx,bz]=ap.split(',').map(Number);return {type:8,ap,bx,bz,size:2,h:6,wide:true}}
 const pk=h.pool319?.[n+","+e];if(pk)return poolProfile319(pk);''')
    edit('return h.pool319?.[Math.round(x/8)',"const cell=Math.round(x/8)+','+Math.round(z/8);return h.basins068?.[cell]||h.pool319?.[Math.round(x/8)")
    edit('const floor=ground319(...local319(h.x,h.z,key))','const floor=h.basins068?.[key]?0:ground319(...local319(h.x,h.z,key))')
    edit('const y=b?.key===key?b.y:jump217.lift','if(h.basins068?.[key])return can068(b?.key===key?b:null,u,v);const y=b?.key===key?b.y:jump217.lift')
    edit('const floor=ground319(...local319(x,z,b.key))','if(h.basins068?.[b.key])return;const floor=ground319(...local319(x,z,b.key))')
    edit('const floor=ground319(...local319(h.x,h.z,b.key))','if(h.basins068?.[b.key])return tick068(b,dt,input);const floor=ground319(...local319(h.x,h.z,b.key))')
    edit('under=b?.wet&&b.y< -1.64','ap=b&&h.basins068?.[b.key],under=b?.wet&&b.y<(ap?-19.64:-1.64)')
    edit(":'Bassin · 4 m",":ap?(ladderHint068(b,...local319(h.x,h.z,b.key))||'Atrium-piscine · 5 m'):'Bassin · 4 m")
    edit('function wo(n=!1,e=null){','function wo(n=!1,e=null){if(use068())return true;')
    edit('if(n.type!==8)return;','if(n.type!==8||n.ap)return;')
    edit('r.pool1?tickPool319','(r.pool1||r.ap)?tickPool319')
    edit('r.pool1?swim319().y','(r.pool1||r.ap)?swim319().y')
    edit('r.pool1&&swim319().wet','(r.pool1||r.ap)&&swim319().wet')
    edit('u.push([r+ie,r+de,s+Ee,s+ve]),v(0,-18.12,0,8,.24,8,9799254,81)', '''if(!M.ap){u.push([r+ie,r+de,s+Ee,s+ve]);v(0,-18.12,0,8,.24,8,9799254,81)}
 else if(!I&&!B){
  const slab=(x,y,z,w,t,d,col=0xe3cf99,tex=81)=>v(x+4,y,z+4,w,t,d,col,tex)
  corridors068(M.ap,slab,a,leaves068)
  slab(0,-23.18,0,9.64,.2,9.64,0x65a9aa)
  for(const sign of [-1,1]){
   slab(sign*5.32,-20.54,0,1,5.08,9.64)
   slab(0,-20.54,sign*5.32,11.64,5.08,1)
   slab(sign*6.91,-18.12,0,2.18,.24,16)
   slab(0,-18.12,sign*6.91,11.64,.24,2.18)
   slab(-6.87,-8.95,sign*.69,1.34,18.1,.09,0x968974,80)
   slab(-7.24,-8.6,sign*.31,.065,18.8,.065,0xb6c3ca,86)

  }
  slab(-7.55,-8.6,0,.08,18.8,1.3)
  slab(-6.04,-7.44,0,.32,16.48,1.3)
  for(let step=1;step<=60;step++)slab(-7.2,-18+step*.3,0,.055,.05,.62,0xb6c3ca,86)
  slab(0,-.072,4.2,1.22,.144,3.2,0xe5eced,83)
  slab(0,.012,6.51,1.64,.024,1.4,0xc9d4d4,83)
  for(let k=0;k<4;k++)slab(0,.003,2.7+k*.12,1.2,.006,.036,0x336c72,83)
 }
 v(0,6.09,0,8,.18,8,M.size===2?8449751:16772823,82);'''.rstrip())
    edit('82);,v(0,6.09,0,8,.18,8,M.size===2?8449751:16772823,82);','82);')
    edit('Ct=it-Ye,yn=We?221:401;', '''Ct=it-Ye,yn=We?221:401;
 if(M.ap&&We&&yt<0){Ct-=.74;st+=B?.37:-.37}''')
    edit('if(Lt<0&&Cn<.105','if(!(M.ap&&We&&yt<0)&&Lt<0&&Cn<.105')
    edit('let Ce=new ot(je,Zr);','let Ce=new ot(je,Zr);if(M.ap===i){Ce.userData.leaves068=leaves068;build068(Ce,i,r+4,s+4)}')
    edit('t.geometry!==go&&t.geometry.dispose(),','t.geometry!==go&&t.geometry.dispose(),t.userData.owned068&&t.material.dispose(),')
    edit('else if(a>=21&&goals217().every(Boolean))l=9','else if(a>=21&&goals217().every(Boolean)&&(!h.sanctuary068||h.sanctuary068===r))l=9')
    edit('&&!(h.camp&&M(h.camp)))return{wide:!0,type:l','''&&!(h.camp&&M(h.camp))){
 if(l===9){
  if([0,1,2,3].some(k=>{const x=p+k%2,z=v+(k>>1),id=x+","+z;return styxRow051(x,z)>=-width052()||h.hk137?.[id]||h.city216?.[id]||h.hk_mini_town?.[id]||h.clos[id]}))l=0
  else h.sanctuary068??=r
 }
 if(l)return{wide:!0,type:l''')
    edit('l===8?6:13}}}if(h.pits','l===8?6:13}}}}if(h.pits')
    edit('let M=Et(n,e),b=M.h,O=M.type===11','let leaves068={},M=Et(n,e),b=M.h,O=M.type===11')
    edit('let ft=Lt*3;if(Lt!==0)', 'if(M.ap&&Lt<0)continue;let ft=Lt*3;if(Lt!==0)')
    edit('function poolAt319(x,z){','function poolAt319(x,z){const low=below068();if(low)return low.key;')
    edit('h.seen.includes(i)||h.seen.push(i)','h.inCrawl068||h.crawlTransit068||h.seen.includes(i)||h.seen.push(i)')
    edit('function Ls(n,e,t,i={}){','function Ls(n,e,t,i={}){if(crawlAt068(n+","+e))return;')
    edit('cv(t,n,e),t.translate(h.x,h.z)','cv(t,n,e),hatchMarks068(t,i),t.translate(h.x,h.z)')
    edit('c.restore();c.rotate(-h.yaw)','hatchMarks068(c,visited);c.restore();c.rotate(-h.yaw)')
    edit('if(cell)near.push(cell.walls)','if(cell&&!crawlAt068(key))near.push(cell.walls)')
    edit('function cityMove216(x,z){','function cityMove216(x,z){const low=below068();if(low)return walk068(low,x,z);')
    edit('function er(n,e,t=h.crouch){','function er(n,e,t=h.crouch){const low=below068();if(low)return n===h.x&&e===h.z||can068(low,...local319(n,e,low.key));')
    edit('if(!b.wet&&b.ground&&!h.crouch)', 'if(b.stairs||b.climb||below068()&&local319(h.x,h.z,b.key)[1]<-9.5)return true;if(!b.wet&&b.ground&&!h.crouch)')
    edit('let r=Et(Math.round(h.x/8),Math.round(h.z/8));Xe==="play"', 'let r=below068()?{ap:below068().key,type:8,h:6}:Et(Math.round(h.x/8),Math.round(h.z/8));Xe==="play"')
    edit('function mv(n){visit067(n);','function mv(n){if(n.ap)return;visit067(n);')
    edit('we(Kt,ft+1.08,.065,1.02,2.16', '''if(M.ap&&Lt>0){
      we(Kt,ft+1.5,.07,1.24,1.32,.06,5457454,83)
      we(Kt,ft+1.5,.11,1.12,1.2,.03,0xffeabc,84)
      we(Kt,ft+1.5,.14,.06,1.2,.03,5457454,83)
      continue
     }we(Kt,ft+1.08,.065,1.02,2.16''')
    edit('function plan319(cx,cz){',Path(__file__).with_name('spacing068.js').read_text()+'function plan319(cx,cz){')
    edit('function K1(){\n if(!h.deep057','function K1(){\n initAtria068();\n if(!h.deep057')
    edit('if(aquatic){\n   if(keys.some','if(aquatic){\n   if(nearOther068(x,z,2,true))continue\n   if(keys.some')
    edit('if(l===9){\n  if([0,1,2,3]', 'if(l===8&&!allowAtrium068(p,v,g))l=0;\n if(l===9){\n  if([0,1,2,3]')
    import base64,json
    taxi=base64.b64encode((Path(__file__).resolve().parents[1]/'assets'/'traffic810.webp').read_bytes()).decode()
    code=Path(__file__).with_name('corridor068.js').read_text().replace('TAXI_DATA_068','data:image/webp;base64,'+taxi)
    edit('function plan319(cx,cz){',code+'function plan319(cx,cz){')
    edit('Gs=i;plan319(e,t);','Gs=i;plan319(e,t);planCrawl068(e,t);')
    edit('const ap=h.basins068?.[n+","+e]', 'const crawl=crawlAt068(n+","+e);if(crawl)return {crawl,type:24,wide:true,h:3};if(h.crawlBuffer068?.[n+","+e])return {wide:true,h:3};const ap=h.basins068?.[n+","+e]')
    edit('else M.type!==20&&M.type!==18','else if(M.crawl)crawlFloor068(M.crawl,s,v,a,N,leaves068);else M.type!==20&&M.type!==18')
    edit('te=M.hk?null:Ls','te=M.hk||M.crawl?null:Ls')
    edit('let Ce=new ot(je,Zr);','let Ce=new ot(je,Zr);if(M.crawl)crawlDepth068(Ce,M.crawl,s,leaves068.hatch);')
    edit('function cityMove216(x,z){','function cityMove216(x,z){if(h.crawlTransit068||!h.inCrawl068&&!safeCover068(x,z))return;if(h.inCrawl068){if(er(x,z)){h.x=x;h.z=z}return}')
    edit('function er(n,e,t=h.crouch){','function er(n,e,t=h.crouch){if(h.inCrawl068)return crawlMove068(h.crawls068[h.inCrawl068],n,e,t);')
    edit('function startJump217(){','function startJump217(){if(h.inCrawl068||h.crawlTransit068)return;')
    edit('function nv(){if(jump217.speed','function nv(){if(h.crawlTransit068)return;if(jump217.speed')
    edit('Hn.setFromCamera(Qi,kt);if(apartment04', 'Hn.setFromCamera(Qi,kt);const hatch=crawlAction068(Hn.ray);if(hatch)return hatch;if(h.inCrawl068)return null;if(apartment04')
    edit('if(n.kind==="locked04")return locked04();','if(n.kind?.endsWith("Crawl"))return useCrawl068(n);if(n.kind==="locked04")return locked04();')
    edit('n.kind?{camera04:', 'n.kind?{slideCrawl:"Faire glisser la plaque",enterCrawl:"Descendre",exitCrawl:"Remonter",camera04:')
    edit('if(Xe==="play"){let s=p=>+Jt.has(p);','if(Xe==="play"){crawlTick068(e);let s=p=>+Jt.has(p);')
    edit('kt.position.set(h.x,((r.pool1||r.ap)', 'kt.position.set(h.x,crawlHeight068()+((r.pool1||r.ap)')
    edit('function Jr(n=!0){if(!','function Jr(n=!0){if(h.inCrawl068)return;if(!')
    edit('function plan319(cx,cz){',Path(__file__).with_name('canyon068.js').read_text()+'function plan319(cx,cz){')
    edit('plan319(e,t);planCrawl068','planCanyon068(e,t);plan319(e,t);planCrawl068')
    edit('const crawl=crawlAt068(n+","+e);','const canyon=h.canyon068?.[n+","+e];if(canyon)return {type:25,h:20,wide:true,canyon,skyline068};const crawl=crawlAt068(n+","+e);')
    edit('if(crawlAt068(n+","+e))return;', 'if(h.canyon068?.[n+","+e]||crawlAt068(n+","+e))return;')
    edit('te=M.hk||M.crawl?', 'te=M.canyon||M.hk||M.crawl?')
    edit('if(g===28){J(', 'if(M.canyon)canyonFloor068(M.canyon,v,xe,u,r,s,o);else if(g===28){J(')
    edit('if(M.hk||M.type===15&&','if(M.canyon||M.hk||M.type===15&&')
    edit('steady:!!M.hk||','steady:!!M.canyon||!!M.hk||')
    edit('HK137.tick(n,','tickCanyon068(n),HK137.tick(n,')
    edit('ring.some(([id,k])=>crossroads068','ring.some(([id,k])=>h.canyon068?.[id]||crossroads068')
    edit('pi.add(Ce);let Je=', 'finishLines068(Ce,r,s);pi.add(Ce);let Je=')
    if 'const ids=v.posters||[]' in s:edit('  const ids=v.posters||[]\n  return ids.every(i=>Number.isInteger(i)&&i>=0&&i<=13&&i!==5)&&new Set(ids).size===ids.length',Path(__file__).with_name('saveRewards068.js').read_text().rstrip())
    import re
    library=Path(__file__).resolve().parents[1]/'assets'/'rewards068'
    volumes=[]
    for path in sorted(library.glob('*.txt')):
        title,*pages=re.split(r'(?m)^PAGE I{1,3}\s*$',path.read_text())
        assert len(pages)==3
        volumes.append({'title':title.strip(),'pages':[page.strip() for page in pages]})
    assert len(volumes)==10
    edit('function plan319(cx,cz){',Path(__file__).with_name('rewards068.js').read_text().replace('BOOK_DATA068',json.dumps(volumes,ensure_ascii=False))+'function plan319(cx,cz){')
    edit('function build068(root,key,X,Z){','function build068(root,key,X,Z){rewards068(root,key,X,Z);')
    edit('if(b.climb)return true\n const [x,z]=local319(h.x,h.z,b.key),target=', '''if(b.climb)return true
 const prize=pickPool068(b,...local319(h.x,h.z,b.key))
 if(prize){takePool068(b,prize);return true}
 const [x,z]=local319(h.x,h.z,b.key),target=''')
    edit('const msg=b.wet?(under?', '''const prize=ap&&pickPool068(b,...local319(h.x,h.z,b.key))
 const msg=prize?(prize==='read'?'E · Lire':prize==='gold'?'E · Prendre la K7 dorée':'E · Prendre le Polaroid de piscine   ·   Air '+Math.ceil(b.air)+' s'):b.wet?(under?''')
    edit('const floor=b.deck||-18','''const floor=b.deck||-18
 if(floor===-3&&z< -11.25&&x>2.49)return false
 const drop=h.poolPlans068?.[b.key]?.door
 if(drop&&drop.y===floor&&Math.abs(x-drop.x)<.5&&Math.abs(z-drop.z)<.5&&rewardAvailable068(h.gold068,b.key,3))return false''')
    edit('kIds061.forEach((id,i)=>Uf[id]=uf[i]);',"""kIds061.push(14,15,16);uf.push(goldTitles068[0],...goldTitles068.slice(1).map(s=>'Futures That Were – '+s));Pf.push(...goldTitles068);kIds061.forEach((id,i)=>Uf[id]=uf[i]);""")
    edit('const i=kIds061.indexOf(id),music=i>=0;', '''const i=kIds061.indexOf(id),music=i>=0;
 if(i>=12){el.style.backgroundImage='url('+asset068('poster'+(i+1)+'.webp')+')';el.style.backgroundPosition='center';el.style.backgroundSize='100% 100%';el.setAttribute('aria-label',Uf[id]);return}''')
    edit('Tn>=0&&Tn<12','Tn>=0&&Tn<15')
    edit('function _r(){album04();','function _r(){album04();poolAlbum068();const owned=tapeIds068();if(!owned.includes(Ni))Ni=owned[0]??0;')
    edit('re("kTitle").textContent="AUDIO K7 TAPES  ·  "+h.tapes.length+"/12"','re("kTitle").textContent="AUDIO K7 TAPES  ·  "+owned.length+"/15"')
    edit('includes(id)).length+"/12"','includes(id)).length+"/15"')
    edit('h.tapes.length?"Walkman manquant"','owned.length?"Walkman manquant"')
    edit('h.tapes.forEach((e,t)=>{let i=document.createElement("button");','owned.forEach(t=>{let i=document.createElement("button");')
    edit('i.append(pic,(Tn===t','goldLabel068(pic,t);i.append(pic,(Tn===t')
    edit('h.tapes.length?uf[Ni]', 'owned.length?uf[Ni]')
    edit('async function Of(){if(!h.tapes.length)return;', 'async function Of(){const ids=tapeIds068();if(!ids.length)return;if(!ids.includes(Ni))Ni=ids[0];')
    edit('let t=[MUSIC[n]]','let t=[n>=12?asset068((n+1)+".mp3"):MUSIC[n]]')
    edit('Math.floor(Tn/4)*50+"%";','Math.floor(Tn/4)*50+"%";goldLabel068(tape,Tn);')
    edit('h.tapes.length&&["ArrowLeft","ArrowRight"].includes(e)){Ni=(Ni+(e==="ArrowRight"?1:-1)+h.tapes.length)%h.tapes.length,','tapeIds068().length&&["ArrowLeft","ArrowRight"].includes(e)){const ids=tapeIds068();Ni=ids[(ids.indexOf(Ni)+(e==="ArrowRight"?1:-1)+ids.length)%ids.length],')
    edit('function Zf(n=null){if(Di=n,Ki=n===null?', 'function Zf(n=null,pool=false){poolGallery068=pool;if(Di=n,Ki=pool?Object.values(h.poolPhotos068||{}).sort((a,b)=>a-b):n===null?')
    edit('r.style.backgroundImage="url("+xu[t]+")",r.title="F"+String(t+1).padStart(2,"0")','r.style.backgroundImage="url("+(pool?poolPhotos068:xu)[t]+")",r.title=pool?"P"+(t+1):"F"+String(t+1).padStart(2,"0")')
    edit('re("preview215").src=xu[e]','re("preview215").src=(poolGallery068?poolPhotos068:xu)[e]')
    edit('re("title215").textContent=(Di===null?', 're("title215").textContent=poolGallery068?"Polaroids de piscine · P"+(e+1)+" · "+(qn+1)+"/"+Ki.length:(Di===null?')
    edit('let Q=Math.floor(f(919)*12),se=[]','let goldWall=null,Q=Math.floor(f(919)*12),se=[]')
    edit('if(ge>=0){let I=a.length/3;v(f(732)', '''if(f(918)>.75){const extra=[12,13,14].filter(t=>h.posters.includes(kIds061[t]));if(extra.length)Q=extra[Math.floor(f(919)*extra.length)]}
 if(ge>=0){let I=a.length/3;v(f(732)''')
    edit('v(I.x,1.55,I.z,.72,1.08,.012,B<<16,60)','v(I.x,1.55,I.z,.72,1.08,.012,B>=12?0x332211:B<<16,B>=12?83:60),B>=12&&(goldWall=I)')
    edit('finishLines068(Ce,r,s);','''if(goldWall){
     const art=new ot(new Gt(.72,1.08),new Ft({map:prizeMap068(asset068("poster"+(Q+1)+".webp")),side:2}))
     art.userData.owned068=true;art.position.set(r+goldWall.x,1.55,s+goldWall.z+.008);Ce.add(art)
    }
    finishLines068(Ce,r,s);''')
    edit('B+.16,G(I,1,B,1.44,2,.08,4464136,4,!0);for(let k of[-1,1])G(I+.69*k,1,B+.18,.07,2,.42,ze,4,!0);for(let k=0;k<6;k++)G(I,.06+k*.38,B+.18,1.4,.055,.41,ze,4,!0);','noteCase068(G,I,B);')
    edit('for(let k=0;k<7;k++)G(I-.54+k*.089,.995,B+.17,.084,.3,.26,h.readShelves.includes(i)?16777215:[8734008,4873041,13145686][k%3]);','noteRow068(G,I,B,h.readShelves.includes(i)?[16777215]:[8734008,4873041,13145686]);')
    edit('corridors068(M.ap,slab,a,leaves068)',"""corridors068(M.ap,slab,a,leaves068)
  const shelf=(x,y,z,w,height,d,color,tex=0)=>slab(x,y-3,z,w,height,d,color,tex===4?87:tex)
  noteCase068(shelf,3.36,-11.9)
  noteRow068(shelf,3.36,-11.9,[0x225f64,0xbf7138,0x493968,0x297b8d,0x9d533b,0x384c78,0x777338])""")
    edit('uniforms:{clouds:{value:stormMap319}},side:0','uniforms:{clouds:{value:stormMap319},clock:zn},side:0')
    start=s.index('uniform sampler2D clouds;',s.index('function storm319(){'))
    end=s.index('`})',start)
    s=s[:start]+Path(__file__).with_name('poolSky068.glsl').read_text()+s[end:]
    cards=['data:image/webp;base64,'+base64.b64encode(path.read_bytes()).decode() for path in sorted(Path(__file__).with_name('fosses068').glob('F*.webp'))]
    assert len(cards)==25
    edit(',$c=xu.map','.concat('+json.dumps(cards)+'),$c=xu.map')
    edit('new Gt(3,5.333333333333333)','new Gt(3,G>=30?3*724/430:G>=15?3*316/246:5.333333333333333)')
    edit('*.36/.28*9/16','*.36/.28*(G>=30?430/724:G>=15?246/316:9/16)')
    return s.replace('0.6.7','0.6.9')
