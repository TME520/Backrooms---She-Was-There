window.check065=async()=>{
 const check=(v,m)=>{if(!v)throw Error(m)}
 const roof='49,-101',key='50,-100'
 for(const [id,name] of flora16.entries()){
  const item=packet16(id)
  for(const count of [1,3]){
   let s={grow16:1}
   wallet144(s).bag[item]=count
   check(farm16(s,roof,0,'plant',id),'plant')
   check(farm16(s,roof,0,'fill')&&farm16(s,roof,0,'water'),'water')
   check(!farm16(s,roof,0,'pick'),'early')
   s.grow16+=360
   s=JSON.parse(JSON.stringify(s))
   check(farm16(s,roof,0,'pick')&&!farm16(s,roof,0,'pick'),'pick')
   const bag=wallet144(s).bag
   check(bag[name]===1&&(count===1?!(item in bag):bag[item]===count-1),name)
  }
 }
 const s={lease145:{i:49,j:-101},city216:{[roof]:[-1,-1]},grow16:1}
 check(veg34(s,key,'accept'),'order')
 const j=s.jobs17.active;j.crop=5
 const initial=wallet144(s).balance
 check(veg34(s,key,'seeds'),'seeds')
 farm16(s,roof,0,'fill')
 for(let i=0;i<3;i++){
  check(farm16(s,roof,i,'plant',5)&&farm16(s,roof,i,'water'),'plant order')
  s.grow16+=360;check(farm16(s,roof,i,'pick'),'harvest')
  check(!needs34(s,j).missing,'no extra seeds required')
 }
 check(j.done.length===3&&veg34(s,key,'deliver'),'pay')
 check(wallet144(s).balance===initial-9+90&&!wallet144(s).bag[packet16(5)],'balance')
 return 'OK HK42 10 crops + order'
}
