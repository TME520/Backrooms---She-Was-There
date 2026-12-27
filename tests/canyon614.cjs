const html=require('node:fs').readFileSync(__dirname+'/../index.html','utf8')
function section(a,b){
 const i=html.indexOf(a),j=html.indexOf(b,i)
 if(i<0||j<i)throw Error(a)
 return html.slice(i,j)
}
Function(section('const quayY=','function quayDraw')+section("let mail142=","const lids624=")+section("function ev(n){",'if(n.kind==="open624"')+'}\n'+`
const p={x:2,z:0},h={bridge810:p},St=()=>{},Jt=new Set()
let zt=null
for(let k=0;k<6;k++){
 p.y=quayY+3*k
 const a=room142(k)
 function ray(x,y,z,i,j,l){
 if(quayFoot(x,z,p.y,6)==null)throw Error('blocked '+k)
 const length=Math.hypot(i-x,j-y,l-z)
 return aim142({origin:{x:p.x+x,y:p.y+y,z},direction:{x:(i-x)/length,y:(j-y)/length,z:(l-z)/length}})
 }
 for(let i=0;i<12;i++){
 const m=()=>ray(16.85,1.56,10.42,16.42+i%3*.34,.82+Math.floor(i/3)*.25,11.525)
 if(!ev(m())||!mail142||!ev(m())||mail142)throw Error('box')
 }
 if(!ev(ray(15.85,1.56,a.z>6?6.98:5.62,a.x,.5,a.z))||!zt)throw Error('sit')
 zt=null
}
console.log('OK 72 boxes, 6 seats')
`)()
