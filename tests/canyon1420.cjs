const assert=require('node:assert/strict'),s=require('fs').readFileSync(__dirname+'/../index.html','utf8')
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const h={}, {foot,aim,draw}=Function('h',part('const quayY=','function door623')+part("let mail142=",'function aim142')+part('function aim142','return {kind:\'sit\',seat142')+'}\nreturn {foot:quayFoot,aim:aim142,draw:quayDraw}')(h)
for(let n=4;n<=6;n++){
 const x=n-4,boxes=[]
 draw((...a)=>{if(a[3]===.34&&a[4]===.25)boxes.push(a)},8+x,8)
 assert.equal(boxes.length,n)
 for(let k=0;k<n;k++){
  const y=20.46+k*3
  h.bridge810={x,z:0,y}
  for(let j=0;j<12;j++){
   const origin={x:x+16.42+j%3*.34,y:y+1.12+Math.floor(j/3)*.25,z:10.35}
   assert.equal(aim({origin,direction:{x:0,y:0,z:1}})?.kind==='open142',!k&&j<n)
  }
  const route=[[15.55,10],[17.44,10],[17.44,5.45],[17.44,6.36],[19,6.36],[17.44,6.36],[17.44,7.39],[15.77,7.39],[15.77,5.5]]
  if(k)route.unshift([19,10.65],[17,10.65],[17,11.15],[17,10],[15.55,10])
  for(let i=1;i<route.length;i++)for(let j=0;j<=100;j++){
   const [a,b]=route[i].map((v,l)=>v*j/100+route[i-1][l]*(1-j/100))
   assert.equal(foot(a,b,y,n),y,JSON.stringify([a,b,k]))
  }
 }
}
