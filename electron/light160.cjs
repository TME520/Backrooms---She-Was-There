const fs=require('fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('index.html','utf8')
function slice(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const key='0,0',local17=()=>key,district1414=()=>true,all40=h=>h.jobs17.pending
let p,h={x:0,z:0,rise216:-15,eternal04:true,jobs17:{pending:[],works157:{[key]:[]}}}
let masks,on,sun=-1
const cellar04=()=>p,sun1414=()=>sun,HK137={lights160(x,z,m,l){masks=[...m];on=l}}
eval(slice('function towerLocal216','function surface216')+slice('function wall157','function report157')+slice('const lampMask160','function lantern121')+run.toString()+';run()')
function run(){
 for(const rise of [-15,0]){
  h.rise216=rise
  for(const owned of [true,false])for(const torch of [true,false]){
   h.eternal04=owned;h.flash=true;h.lit=torch;lightState160()
   assert.equal(on,owned&&!torch);assert.equal(h.eternal04,owned)
  }
 }
 h.eternal04=true;sun=1;lightState160();assert(!on)
 h.rise216=-15
 for(let s=0;s<4;s++){
  for(let k=0;k<3;k++){
   h.jobs17.pending=[{id:'lamp157',key,section:s,done:[k]}]
   h.jobs17=JSON.parse(JSON.stringify(h.jobs17))
   const w=wall157(key,s,k);h.x=w.x+w.dx;h.z=w.z+w.dz
   lightState160();assert(!on);assert.equal(masks[s],1<<k)
  }
  h.jobs17.pending=[];h.jobs17.works157[key][s]=2;lightState160();assert.equal(masks[s],7)
  p={turn:s,bx:1,bz:-1}
  let a=-1.7,b=1.12
  for(let t=0;t<s;t++)[a,b]=[b,-a]
  h.x=8+a;h.z=-8+b;recover160()
  assert(b5Clear160(...towerLocal216(p,h.x,h.z)))
 }
 for(let b=.9;b<3.5;b+=.05)assert(b5Clear160(-.8,b))
 assert(!b5Clear160(-1.5,1.2));assert(b5Clear160(-1.5,1.6))
 assert(src.includes('h.eternal04?.9:1'))
 console.log('r160 lantern, saved lamps and B5 exits OK')
}
