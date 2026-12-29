import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
async function studio(){
const $=id=>document.getElementById(id),area=$('area'),S=new T.Scene(),C=new T.PerspectiveCamera(32,1,.01,80),R=new T.WebGLRenderer({alpha:true,antialias:true})
area.appendChild(R.domElement);R.setPixelRatio(Math.min(1.6,devicePixelRatio))
const ctrl=new OrbitControls(C,R.domElement)
let index=0,d=0,duo=false,mode='full',actors=[],moving=true,rest=false,cycle=.14,wire=false,last=0
const info=$('info'),who=$('who')
for(let i=0;i<16;i++)who.add(new Option((i%2?'Femme ':'Homme ')+('0'+(1+Math.floor(i/2))).slice(-2),i))
await window.walk71.load()
function on(id,v){$(id).classList.toggle('on',v)}
function frame(){
 const p=actors[0].userData.profile74,close=mode==='face',y=close?p.height*.92:.93
 let z=close?1.12:3.82
 if(duo)z=Math.max(4,6.1/C.aspect)
 else z=Math.max(z,(close?.64:1.56)/C.aspect)
 C.position.set(mode==='side'?z:0,y,mode==='side'?0:z);ctrl.target.set(0,y,0);ctrl.update()
 for(let name of ['full','side','face'])on(name,mode===name)
}
function draw(){
 let tris=0
 actors.forEach((o,i)=>{
 const p=o.userData.profile74
 o.step({x:duo?(i-1.5)*.83:0,z:0,angle:0,stride:rest?0:1,phase:(cycle+i*.22)*Math.PI*2},1,+$('lod').value)
 o.traverseVisible(m=>{if(m.isMesh){m.material.wireframe=wire;tris+=m.geometry.index.count/3}})
 })
 let p=actors[0].userData.profile74
 let title=duo?'4 passants':p.age+' ans · '+Math.round(p.height*100)+' cm · '+['maigre','mince','moyenne','forte','obèse'][p.build]+'<br>'+hk74.hair[p.f][p.cut]+' · '+hk74.outfits[p.style][p.f]+'<br>'+hk74.shoes[p.shoe]
 info.innerHTML='<small>HK / '+String(d+1).padStart(2,'0')+'</small><br>'+title+'<br>'+tris.toLocaleString('fr-FR')+' triangles'
 R.render(S,C)
}
function refresh(){
 for(let o of actors){S.remove(o);o.dispose74()}
 actors=[]
 for(let i=0;i<(duo?4:1);i++){
 let o=hk74.create(hk74.profile((index+i)%16,d));actors.push(o);S.add(o)
 }
 who.value=index;on('group',duo);frame();draw()
}
$('prev').onclick=()=>{index=(index+15)%16;refresh()}
$('next').onclick=()=>{index=(index+1)%16;refresh()}
who.onchange=()=>{index=+who.value;refresh()}
$('group').onclick=()=>{duo=!duo;mode='full';refresh()}
$('change').onclick=()=>{d++;refresh()}
$('spin').onclick=()=>{ctrl.autoRotate=!ctrl.autoRotate;on('spin',ctrl.autoRotate)}
$('wire').onclick=()=>{wire=!wire;on('wire',wire);draw()}
$('lod').onchange=draw
for(let v of ['face','side','full'])$(v).onclick=()=>{mode=v;if(duo&&v!=='full'){duo=false;refresh()}else frame()}
function state(){on('rest',rest);$('play').textContent=moving?'Pause':'Marche';draw()}
$('play').onclick=()=>{moving=!moving;rest=false;state()}
$('rest').onclick=()=>{moving=false;rest=true;state()}
$('seek').oninput=()=>{moving=rest=false;cycle=+$('seek').value/1000;state()}
function size(){let w=area.clientWidth,h=area.clientHeight;C.aspect=w/h;C.updateProjectionMatrix();R.setSize(w,h,false);if(actors.length)frame()}
new ResizeObserver(size).observe(area);size();refresh()
R.domElement.ondblclick=frame
ctrl.addEventListener('change',()=>R.render(S,C))
function tick(t){
 if(moving){cycle=(cycle+Math.min(90,t-last)/1120)%1;$('seek').value=cycle*1000;draw()}
 last=t;if(ctrl.autoRotate)ctrl.update();requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
}
studio().catch(e=>{document.getElementById('info').textContent=e.message;console.error(e)})
