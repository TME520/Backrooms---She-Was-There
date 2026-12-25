  for(const [field,first,count] of [['poolPhotos068',0,10],['gold068',12,3]]){
   if(!(field in v))continue
   const set=v[field]
   if(!set||typeof set!=='object'||Array.isArray(set))return false
   const values=Object.values(set).sort((a,b)=>a-b)
   if(values.length>count||values.some((value,index)=>value!==first+index))return false
  }
  const ids=v.posters||[]
  return ids.every(i=>Number.isInteger(i)&&i>=0&&i<=16&&i!==5)&&new Set(ids).size===ids.length
