for(const rect of secretRooms)slab(...rect)
wall(5.65,-16,5.65,-18);wall(7.35,-18,7.35,-16)
wall(5.65,-18,4.45,-18);wall(4.45,-18,4.45,-17)
wall(4.45,-17,1,-17,[1.8]);wall(1,-17,1,-20)
wall(1,-20,1,-21.2);wall(1,-21.2,4.45,-21.2);wall(4.45,-21.2,4.45,-20);wall(8,-20,4.45,-20,[2.8]);wall(7.35,-18,8,-18)
setU(6.5,-17.78,true,1.7)
setU(4.99,-19,true,2)
// Planked table and chair beside the lantern.
for(const [x,z,w,d,H] of [[1.9,-19.05,1.18,1.08,.79],[2.87,-19.05,.51,.52,.45]]){
 for(let j=0;j<4;j++)block(x,H-.035,z+d*((j+.5)/4-.5),w,.07,d/4-.008,wood)
 for(const a of [-1,1])for(const b of [-1,1]){
  const height=H<.5&&a>0?1:H-.07
  block(x+a*(w/2-.055),height/2,z+b*(d/2-.055),.075,height,.075,timber)
 }
}
for(const Y of [.72,.91])block(3.07,Y,-19.05,.061,.135,.48,wood)
// Shaft and central pier
block(9,1.28,-20.075,2,3.04,.15,h)
block(11.5,2.90,-21.5,7,.2,7,h)
for(const [x,z,w,d] of [[11.5,-21.5,3,3],[11.5,-25.1,7,.2],[15.1,-21.5,.2,7],[11.5,-17.9,7,.2],[7.9,-22.5,.2,5]])
 block(x,-3.8,z,w,13.2,d,h)
// Close only the lower entrance beside the return landing.
block(7.9,-5.27,-19,.2,10.06,2,h)
const concrete066=c(0x9c9990,a)
block(12.87,-8.38,-24,.26,3.24,2,concrete066)
for(const Y of [-9.18,-8.36,-7.54])block(13.003,Y,-24,.007,.013,2,iron)
for(const Y of [-9.62,-8.78,-7.96,-7.14])for(const Z of [-24.76,-23.24])
 block(13.008,Y,Z,.016,.045,.045,iron)
for(const [x,z,Y] of [[9,-19,0],[14,-24,-10/3],[9,-19,-20/3],[14,-24,-10]]){
 const X=x<10?9.67:14.87
 if(x<10)block(X,Y+.48,z,.14,.96,.14,timber)
 else block(14.94,Y+.93,z,.12,.14,.12,iron)
 block(X,Y+1,z,.24,.08,.24,iron)
 v(new Ve(.075,.092,.27,8),new xt({color:0xffbc66}),X,depth+Y+1.17,z)
 block(X,Y+1.34,z,.25,.075,.25,iron)
 lamps.push([X,z,0xffa84e,0,Y])
}
