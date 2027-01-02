const assert=require('node:assert/strict'),fs=require('fs'),source=fs.readFileSync('index.html','utf8')
for(const m of source.matchAll(/<script>([\s\S]*?)<\/script>/g))new Function(m[1])
const studio=fs.readFileSync('electron/studio166.html','utf8')
for(const k of ['grass217','bench217','news217','paper217','draw217','wave217','book217','queue217','chat217','eyes217','rail217'])assert(studio.includes(k))
const document={createElement:()=>({getContext:()=>new Proxy({},{get:(o,k)=>o[k]||(()=>{})}),setAttribute(){}})}
const f=n=>{const i=source.indexOf('function '+n+'(');return source.slice(i,source.indexOf('\n}',i)+2)}
eval(f('finishSketch217')+'\n'+f('picture217')+'\n'+f('stepSound214'))
const sounds=[],Ht=(...v)=>sounds.push(v)
for(let i=0;i<3;i++)stepSound214(i,2)
assert(sounds.every(s=>s[3]>.04))
let save={family111:{}},titles=new Set()
for(let d=0;d<42;d++){
 save.day17=d
 finishSketch217(save);finishSketch217(save)
 save=JSON.parse(JSON.stringify(save))
 assert.equal(save.sketch217.ready,Math.min(40,d+1))
 if(d<40)titles.add(picture217(d).title)
}
assert.equal(titles.size,40);assert.equal(save.sketch217.owned,0)
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({i,j,id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:5+Math.abs(x+z)%5,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
eval(part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+`
for(let day=0;day<5;day++){
 h.day17=day;town109=null;h.family111={key:'0,0'}
 const agenda=residents109('0,0').ling111.agenda
 assert(agenda.some(q=>q.label==='Temps libre'&&q.start===1100&&q.end===1125))
 assert(agenda.some(q=>q.label==='Dessin'&&q.start===1170&&q.end===1185))
}
`)
