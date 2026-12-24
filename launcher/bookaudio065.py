def adjust(s):
    a="function rt(n){if(n!=="
    b=" const on=Xe==='play'&&!document.hidden\n const inside="
    assert s.count(a)==s.count(b)==1
    s=s.replace(a,"""var readingLevels065
function readingMix065(next){
 if(next==='tome065'&&Xe!=='tome065'){
  readingLevels065=new Map()
  for(const track of [dustTrack06,Mt,Xn,cn]){
   if(!track||track.paused||track.ended)continue
   readingLevels065.set(track,track.volume)
   track.volume*=.2
  }
 }else if(next!=='tome065'&&readingLevels065){
  for(const [track,level] of readingLevels065)track.volume=level
  readingLevels065=null
 }
}
function rt(n){readingMix065(n);if(n!==""")
    return s.replace(b,""" const reading=Xe==='tome065'
 if(reading&&!readingLevels065?.has(dustTrack06))return
 const on=(Xe==='play'||reading)&&!document.hidden
 const inside=""")
