window.check065=async()=>{
 const a={id:'home',d:3,number:'1A'}
 Object.assign(h,{lease145:a,prints:[0,1],polars:[0,1,2,3],posters:[kIds061[0]],rolls:[0],poolPhotos068:{a:0},cards628:{}})
 decorate146(a,{side:-1,y:1.4,z:0})
 const dialog=document.querySelector('dialog[open]'),tiles=[...dialog.querySelectorAll('canvas')]
 if(tiles.length!==5||dialog.textContent.includes('Polaroid'))throw Error('selection')
 for(const [i,{type,id}] of gallery146(a).entries()){
  const [src,c,r]=wallSource146(type,id),image=new Image()
  image.src=src;await image.decode()
  const t=tiles[i],ratio=image.naturalWidth*r/(image.naturalHeight*c)
  if(getComputedStyle(t).position!=='static'||Math.abs(t.width/t.height-ratio)>.01||getComputedStyle(t).objectFit!=='contain'||t.clientWidth!==98||t.clientHeight!==106)throw Error('ratio '+type+' '+t.width+' '+t.height+' '+ratio+' '+t.clientWidth+' '+t.clientHeight+' '+getComputedStyle(t).cssText+' '+getComputedStyle(t).position)
 }
 return 'OK HK gallery 5 previews, 4 hidden'
};
