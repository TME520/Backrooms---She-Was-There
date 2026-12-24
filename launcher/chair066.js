 if(p.z< -16){
  if(!h.secret066||p.x>4.45||p.x<2.49||dy>=0)return
  // Intersect the seat and backrest in local coordinates.
  let lo=0,hi=2.1
  for(const [origin,dir,min,max] of [[p.x,dx,2.61,3.13],[p.z,dz,-19.32,-18.78],[eye,dy,.36,1]]){
   if(Math.abs(dir)<1e-6){
    if(origin<min||origin>max)return
   }else{
    const a=(min-origin)/dir,b=(max-origin)/dir
    lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))
   }
  }
  if(lo<=hi)return 'chair066'
  return
 }
