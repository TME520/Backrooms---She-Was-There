// Local coordinates. Each flight drops 10/6 m. Select the level by foot height.
let lift066=0
const secretRooms=[[5.65,7.35,-18,-16],[1,8,-20,-18],[1,4.45,-18,-17],[1,4.45,-21.2,-20]]
const floors066=[]
function floor066(l,r,b,t,y){
 floors066.push([l,r,b,t,y])
 block((l+r)/2,y-.12,(b+t)/2,r-l,.24,t-b,stone)
}
for(let j=0;j<=6;j++){
 const k=j%4,x=k===0||k===3?8:13,z=k<2?-20:-25
 floor066(x,x+2,z,z+2,-10*j/6)
 if(j===6)break
 for(let n=0;n<10;n++){
  const u=.3*(k===0||k===3?n:9-n),y=-(10*j+n+1)/6
  if(k%2)floor066(x,x+2,-23+u,-22.7+u,y)
  else floor066(10+u,10.3+u,z,z+2,y)
 }
}
function secretFoot066(x,z,y){
 if(lift066<2.25)return null
 if(secretRooms.some(([l,r,b,t])=>x>=l&&x<=r&&z>=b&&z<=t)){
  if((x<2.49&&z> -19.59&&z< -18.51)||(x>=2.61&&x<3.13&&z> -19.31&&z< -18.79))return null
  return 0
 }
 for(const [l,r,b,t,H] of floors066)
  if(x>=l-1e-6&&x<=r+1e-6&&z>=b-1e-6&&z<=t+1e-6&&Math.abs(H-y)<.48)return H
 return null
}
function secretWalk066(x,z,Y){
 const y=Y-depth
 for(const dx of [-.21,.21])for(const dz of [-.21,.21]){
  const X=x+dx,Z=z+dz
  if(Z>=-16? !allowed(X,Z):secretFoot066(X,Z,y)===null)return null
 }
 const H=z>=-16?0:secretFoot066(x,z,y)
 return H===null?null:depth+H
}
