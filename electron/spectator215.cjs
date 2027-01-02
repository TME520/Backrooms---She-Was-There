const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm')
const s=fs.readFileSync('index.html','utf8'),js=s.slice(s.indexOf('let spectator215=false'),s.indexOf('function rt(n){'))
assert(s.includes('function rt(n){view215(n);'))
assert(s.includes('<canvas data-world215>'))
let hidden=false,modal=false,press
const env={Xe:'play',document:{body:{classList:{toggle:(n,on)=>hidden=on}},querySelector:()=>modal},addEventListener:(n,f)=>press=f}
vm.runInNewContext(js,env)
const key={code:'F10',preventDefault(){},stopImmediatePropagation(){}}
press(key);assert(hidden)
for(const extra of [{repeat:true},{code:'F11'},{altKey:true}]){press({...key,...extra});assert(hidden)}
modal=true;press(key);assert(hidden);modal=false
for(const m of ['book','dialogue','menu','map']){env.view215(env.Xe=m);assert(!hidden);press(key);env.view215(env.Xe='play');assert(hidden)}
press(key);assert(!hidden);press(key);env.view215('title210');env.view215('play');assert(!hidden)
if(process.argv.includes('--browser')){
 const css=s.match(/<style id="hud215">[^]+?<\/style>/)[0]
 const tmp=fs.mkdtempSync(require('os').tmpdir()+'/hud215-')
 try{
  fs.writeFileSync(tmp+'/test.html',css+`<body><canvas data-world215></canvas><div id="stats">stats</div><canvas id="mini319" hidden></canvas><script>
  let Xe='play'
  ${js}
  const visible=q=>getComputedStyle(document.querySelector(q)).visibility==='visible'
  const toggle=()=>dispatchEvent(new KeyboardEvent('keydown',{code:'F10'}))
  toggle();document.body.append(document.createElement('canvas'))
  if(!visible('[data-world215]')||visible('#stats')||visible('canvas:last-child'))throw Error()
  toggle();if(visible('#stats')&&visible('canvas:last-child')&&document.querySelector('#mini319').hidden)document.body.dataset.result='passed'
  </script>`)
  const html=require('child_process').execFileSync('google-chrome',['--headless','--disable-gpu','--user-data-dir='+tmp+'/user','--dump-dom','file://'+tmp+'/test.html'],{encoding:'utf8',timeout:30000})
  assert(html.includes('data-result="passed"'))
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
}
