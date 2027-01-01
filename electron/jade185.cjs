const fs=require('fs'),assert=require('node:assert/strict')
const s=fs.readFileSync('index.html','utf8'),hk=fs.readFileSync('assets/hk137.js','utf8')
const part=(a,b)=>s.slice(s.indexOf('function '+a+'('),s.indexOf('function '+b+'('))
const campus104=null,pattern183=()=>({image:{toDataURL:()=>''}}),mt=()=>{}
const h=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2])).state:{
 lease145:{id:'3,5,1,1',i:3,j:5,floor:1,side:1,number:'1B',art:[{type:'frame'}]},
 city216:{'3,5':[-1,-1]},wallet144:{balance:200}}
const local17=()=>[h.lease145.i+1,h.lease145.j+1].join(',')
eval(part('small183','office94')+part('leases15','select15')+part('wallet144','purchase144')+part('rented15','wallSource146')+part('aim94','contract94')+hk.slice(hk.indexOf('function jade185('),hk.indexOf('function shop144('))+`
const home=h.lease145,key=local17(),[i,j]=key.split(',').map(Number)
const [X,Z]=[8*i,8*j],ray=(x,z)=>aim94({origin:{x,y:1.6,z},direction:{x:0,y:0,z:-1}})
assert(jade185(-2,-2)&&lot144(-2,-2)==null&&!jade185(0,-4))
assert.equal(ray(X-16,Z-16).kind,'jade183')
assert.equal(ray(X-.36,Z-29).kind,'office94')
assert(!ray(X-16,Z-13))
assert(!small183({...home,large94:true}))
assert(!small183({...home,w:2}))
const before=wallet144(h).balance,art=JSON.stringify(home.art)
let buttons={}
const show=k=>store183({replaceChildren(){buttons={}}},k,()=>({style:{}}),(label,fn)=>buttons[label]={style:{},fn})
show('999,999');assert.equal(Object.keys(buttons).length,1)
show(key);const buy=buttons['65 HK$ · Acheter'];assert(!buy.disabled);buy.fn()
assert.equal(wallet144(h).balance,before-65)
assert.equal(JSON.parse(JSON.stringify(home)).decor183.owned.shelf,1)
assert(!buy183(home,'shelf'));assert.equal(JSON.stringify(home.art),art)
console.log('Jade Décor OK',home.number,before,wallet144(h).balance)
`)
