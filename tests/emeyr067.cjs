const fs=require('fs'),assert=require('assert')
const s=fs.readFileSync(process.argv[2]||__dirname+'/../index.html','utf8')
const npc=JSON.parse(s.split('const ferryman055=')[1].split(', panel055=')[0])
const {texts}=require('../launcher/Emeyr-0.6.7.json')
for(const [key,text] of Object.entries(texts)){
 if(key.startsWith('ui.')) assert(s.includes(text))
 else assert.strictEqual(key.split('.').reduce((a,k)=>a[k],npc),text)
}
const engine=Function(s.slice(s.indexOf('function engine055('),s.indexOf('function talk055('))+';return engine055')()
const save={prints:[]}
const targets=id=>engine(save,npc).visit(id).choices.map(t=>t[1])
for(const id of ['accueil','qui','retour','styx','retour']){
 const choices=targets(id)
 assert(!choices.includes('appel')&&!choices.includes('cathy'))
}
assert(targets('jugement').includes('appel'))
assert(targets('retour').includes('appel'))
assert(targets('appel').includes('cathy'))
assert(targets('retour').includes('cathy'))
assert(!targets('retour').includes('appel'))
assert(!targets('jugement').includes('appel'))
console.log('OK')
