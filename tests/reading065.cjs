const s=require('fs').readFileSync(process.argv[2]||'index.html','utf8')
const assert=require('node:assert/strict')
const code=s.slice(s.indexOf('var readingLevels065'),s.indexOf('function rt(n){readingMix065'))+s.slice(s.indexOf('function musicU('),s.indexOf('function retryDust06'))
const test=()=>{
 const h={deep04:{x:2,y:-4.2,z:-14}},document={hidden:false}
 let Xe='play',dustPlayer06=h.deep04,dustFade06=null
 const dustTrack06={volume:.68,paused:false},Mt={volume:.66,paused:false},cn={volume:.2,paused:true},Xn={volume:.8,paused:true}
 for(let pass=0;pass<3;pass++){
  readingMix065('tome065');Xe='tome065'
  musicU(.016);readingMix065('tome065')
  assert.equal(dustTrack06.volume,.68*.2);assert.equal(Mt.volume,.66*.2)
  assert.equal(cn.volume,.2)
  readingMix065('play');Xe='play';assert.equal(dustTrack06.volume,.68);assert.equal(Mt.volume,.66)
 }
 dustTrack06.paused=true;readingMix065('tome065');Xe='tome065';musicU(.016)
 assert.equal(dustTrack06.volume,.68)
}
Function('assert','('+test.toString().replace('=>{',()=>'=> {'+code+'\n')+')()')(assert)
console.log('OK')
