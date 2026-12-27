const fs=require('fs'),assert=require('node:assert/strict')
const page=fs.readFileSync(__dirname+'/../index.html','utf8')
function section(a,b){const i=page.indexOf(a);return page.slice(i,page.indexOf(b,i))}
const h={seed:400,city216:{'0,0':[1,1]},x:0,z:0}
const p={type:21,bx:0,bz:0,floors:9,turn:0}
const {door,sign,owner,wallet,end}=Function('h','Et','HK137',section('function lt(n,e,t=0)','var Ro;')+section('function towerLocal216','function surface216')+section('function wallet144','function purchase144')+section('function flat145','let local145')+section('function apartment04','let lastLatch04')+';return {end:end15,door:apartment04,sign:sign145,owner:owner145,wallet:wallet144}')(h,()=>p,{})
const plans=new Set()
for(let r=0;r<4;r++){
 p.turn=r
 for(let f=1;f<=9;f++)for(const side of [-1,1]){
  h.rise216=f*3.2
  let x=side*2.09,z=2.15,dx=0,dz=-1
  for(let t=0;t<r;t++){[x,z]=[z,-x];[dx,dz]=[dz,-dx]}
  const a=door({origin:{x,z,y:h.rise216+1.5},direction:{x:dx,y:0,z:dz}})
  assert.equal(a.side,side);assert.equal(a.floor,f);plans.add(a.plan)
  assert(a.rent>=75&&a.rent<=220)
  const s={inside145:a}
  assert(sign(s,a));assert(!sign(s,a));assert.equal(s.wallet144.balance,500-a.rent)
  const loaded=JSON.parse(JSON.stringify(s))
  const b={...a,id:'different'}
  loaded.inside145=b;loaded.wallet144.balance=b.rent-1
  assert(!sign(loaded,b));assert.equal(loaded.lease145.id,a.id)
  loaded.wallet144.balance=b.rent;assert(!sign(loaded,b));loaded.inside145=a;assert(end(loaded,a));loaded.inside145=b;assert(sign(loaded,b));assert.equal(loaded.wallet144.balance,0)
  assert.equal(loaded.lease145.id,b.id)
 }
}
assert.equal(plans.size,4)
console.log('72 doors, 4 plans, lease changes OK')
