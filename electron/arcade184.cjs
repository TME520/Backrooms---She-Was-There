const assert=require('node:assert/strict')
require('../assets/midnight184.js')
const {race,board,submit,tick,demo,open}=Midnight184
const save={},keys=new Set(),step=r=>tick(r,.01,keys,()=>{})
assert.deepEqual(board(save)[0],['CAT',12490,'12/04/1990'])
assert.equal(submit(save,'CAT',50000),false)
assert(submit(save,'HKX',13000))
assert.equal(board(JSON.parse(JSON.stringify(save))).length,10)
assert.equal(board(save)[1][0],'CAT')
const r=race()
r.spawn=200
r.items=[{drop:true,x:r.x,y:r.y}]
step(r);assert.equal(Math.floor(r.score),1100)
for(let i=0;i<3;i++){
 r.silver=0;r.items=[{x:r.x,y:r.y}];step(r)
 assert.equal(r.life,2-i)
}
assert(r.done)
const t=race();t.time=.001;step(t);assert(t.done)
let dlg,theme
global.Audio=class {constructor(src){this.src=src;theme=this} play(){this.playing=true;return Promise.resolve()}pause(){this.playing=false}removeAttribute(){}load(){}}
global.document={body:{append(){}},createElement(type){
 const el={style:{},getContext:()=>({fillRect(){},fillText(){},strokeText(){},save(){},restore(){},transform(){},createLinearGradient(){return {addColorStop(){}}},drawImage(){}}),append(){},showModal(){},remove(){},close(){this.onclose()}}
 if(type==='dialog')dlg=el
 return el
}}
global.window={addEventListener(){},removeEventListener(){}}
global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{}
const d=demo(save)
for(let i=1;i<180;i++)d.frame(i*100)
const wallet={balance:1};let commits=0,closed=false
open(save,wallet,()=>commits++,()=>closed=true,()=>{})
for(const key of ['Enter','Escape'])dlg.onkeydown({type:'keydown',key,stopPropagation(){},preventDefault(){}})
assert.equal(commits,1);assert.equal(wallet.balance,0);assert(closed)
console.log('Midnight Courier OK')
function hit(code,repeat=false){
 dlg.onkeydown({code,key:code==='Enter'?'Enter':code.slice(3),repeat,type:'keydown',stopPropagation(){},preventDefault(){}})
}
for(const k of ['title','play','pause','empty']){
 closed=false;commits=0;wallet.balance=k==='empty'?0:2
 open(save,wallet,()=>commits++,()=>closed=true,()=>{})
 assert(theme.playing&&theme.loop);assert.equal(theme.src,'assets/midnight186.mp3')
 hit('KeyE',true);assert(!closed);assert.equal(commits,0)
 if(k!=='title')hit('Enter')
 if(k==='pause')hit('KeyP')
 const paid=k==='play'||k==='pause'
 assert.equal(commits,+paid);assert.equal(theme.playing,!paid)
 hit('KeyE');assert(closed);assert(!theme.playing)
}
