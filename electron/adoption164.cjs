const source=require('fs').readFileSync('index.html','utf8'),assert=require('node:assert/strict')
const part=(a,b)=>source.slice(source.indexOf('function '+a+'('),source.indexOf(b,source.indexOf('function '+a+'(')))
const h={},leases15=()=>[],all40=()=>[],lt=(x,z,n)=>Math.abs(Math.sin(x+3*z+n))*.999,flat145=(i,j,floor,side)=>({i,j,id:[i,j,floor,side].join(),floor,side,d:2}),cityProfile216=(x,z,[i,j])=>({floors:5+Math.abs(x+z)%5,turn:Math.abs(i)===1?(i<0?1:3):(j<0?0:2),style:0}),look111={},zt=null,scheduleSave064=()=>{},pupil101=(i,key)=>[i,key]
let town109
eval(part('profile154','function homeDoor136(')+part('break151','function indoor151(')+part('schoolTime101','function enroll101(')+part('path152','function cavePath151(')+part('arrival142','function evening127(')+part('walk111','function street111(')+part('residents109','function look109(')+part('streets65','const crowd65=')+part('begin164','function adopt111(')+part('drop110','function sound110(')+part('door136','function hand136(')+test.toString()+';test()')
function test(){
 const room={blocks:[],girl:{position:{x:1,z:-16.65}}}
 const block=(x,z,w,d)=>room.blocks.push([x-w/2-.21,x+w/2+.21,z-d/2-.21,z+d/2+.21])
 for(const s of [-1,1]){
  block(s*2.5,-9.2,.16,1.4);block(s*2.5,-13.45,.16,4.1);block(s*2.5,-17.7,.16,1.6)
  for(const v of [-1,1])block(5*s+1.63*v,-13.5,1.74,.14)
 }
 block(0,-13.5,5,.14);block(5.53,-17.83,.74,.74);block(6.67,-16.74,.94,2.04)
 block(0,-17.35,1.27,1.27)
 const town=residents109('2,3')
 for(const i of [-1,1])for(const k of [-1,1]){
  const tile={bx:2+i,bz:3+k,turn:i<0?1:3}
  h.family111={key:town.key};h.cell110=tile;h.deep04={x:1,z:-14}
  begin164(h.family111,room)
  let j=h.family111.trip164
  assert.equal(advance164(j,1.9),undefined);assert.equal(advance164(j,.11),'ask')
  let dialog
  globalThis.talk055=n=>dialog=n;globalThis.cellar110=room
  ask164();assert.equal(dialog.nodes.room164[1],'Je peux aller dans ma chambre tout de suite ?')
  dialog.choose114('later164');assert.equal(j.mode,'ask')
  dialog.choose114('go164');assert.equal(j.mode,'travel')
  const route=j.list
  assert.deepEqual(route.filter(q=>q.action!=='walk').map(q=>q.action),['miel','base','down','low','low','up','door','appear','lift','fade'])
  const pause=a=>route.find(q=>q.action===a)
  assert.equal(pause('miel').seconds,2.5);assert.equal(pause('base').seconds,2.5)
  assert.equal(pause('lift').seconds,1);assert.deepEqual(pause('door').to,[16,0,24-3.72])
  assert.equal(route.filter(q=>q.to[1]-q.from[1]===1.5).length,18)
  assert.equal(door136(1.9,true).alpha<.001,true)
  let samples=0
  while(j.mode==='travel'&&++samples<12000){
   const q=position164(j)
   assert(Number.isFinite(q.x+q.y+q.z+q.angle))
   if(q.action==='miel')assert(!j.packed)
   if(q.action==='base')assert(j.packed)
   if(q.zone==='cave'&&q.z< -8.85)assert(!room.blocks.some(([l,r,t,b])=>q.x>l&&q.x<r&&q.z>t&&q.z<b))
   if(samples%133===0)j=JSON.parse(JSON.stringify(j))
   advance164(j,1/30)
  }
  assert.equal(j.mode,'sink')
 }
 assert.deepEqual(wash164(true).at(-1),[-1.04,1.26,1.57])
 assert.deepEqual(wash164(false).at(-1),[-3.02,3.41,-1.57])
 console.log('Ling: four exits, waits, 18 flights, lift, reload and both sinks OK')
}
