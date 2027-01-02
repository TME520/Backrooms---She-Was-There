"""Build a separate, save-free page from production animation code."""
from pathlib import Path
import re,sys
s=Path('index.html').read_text()
def span(a,b):
 i=s.index(a)
 return s[i:s.index(b,i)]
def fn(a):
 return span('function '+a+'(', '\n}')+'\n}\n'
engine=span('(()=>{var td=0,Iu=1','var Ps=new z;')
game=''.join(fn(a) for a in 'picture217 farewell216 item117 paper213 pencil217 blink214 ride174 grip176 pose174 build174 install174 path152 noBag151 route164 flight203 position164 step164 plant167 smile167 rest117 door136 hand136 cacheFade137 fade136 streetStep117 bedtime127 pupil101 sit101 teach122 feet157 night109 soles121 tread121 streets65 sample117 travel109 wash200 pose200 fabric200 pieces200 laundry200 activity117 arrival142 vendorLook165'.split())
game=game.replace('Et(a.i,a.j).turn','0').replace('mat.color.setScalar(.61+.35*sun1414())','mat.color.setScalar(.96)')
game+=span('function wash164(', '\n')+'\n'+span('function drop110(', '\n')+'\n'+span('function bed111(', '\n')+'\n'+span('function pent96(', '\n')+'\n'
game+=span('const look111={','\n')+'\n'
game+='function poseBed(r,q,elapsed,ling,p,a,town,clothes,arrival){\n'+span(' const k=Math.max(0,Math.min(1,(elapsed-q.start)/(q.end-q.start))),u=k*k*(3-2*k)', 'function pause203(')
game+=fn('clear117')+fn('screen168')+fn('veil168')
game=game.replace('id:2,a,look110:look111','id:2,a,look110:look111,pose116:p.pose116')
# Embed only the two real balcony assets, including the plastic chair texture.
import json
seats=json.loads(Path('assets/interiors99.js').read_text().split('window.assets98=',1)[1].splitlines()[0].rstrip(';'))
game+='const cache98=new Map(),Nt=new Rs(),assets98='+json.dumps({k:seats[k] for k in ('plastic','sun')})+';\n'
game+=span('function medium95(', '\n')+'\n'
game+=''.join(fn(k) for k in ('seatAsset135','seat98','balcony195','pause203','balconyLing203','route151'))
game+="""
function buildBed211(scene){
 const walls=[],hits=[],mid=true,ph=false,s=1
 const b=(...args)=>box(scene,...args)
"""+span('function makeBed95(', '\n if(ph){')+'\n makeBed95(0,0,true)\n}\n'
html=Path('electron/studio166.html').read_text()
lib=Path('people88.js').read_text()
names=['Alina','Wong','Walk']
if '--inline' in sys.argv:
 data=','.join(n+':'+Path(n+'88.js').read_text().split('=',1)[1].strip().rstrip(';') for n in names)
 lib=lib[:lib.index('try{await new Promise',lib.index('function Wu()'))]+'window.dataHK88=pool166[e];'+lib[lib.index('let t=atob(window.dataHK88)'):]
 lib='const pool166={'+data+'};'+lib
out=html.replace('/*LIB*/',lib).replace('/*ENGINE*/',engine).replace('/*POSES*/',game)
Path(sys.argv[1]).write_text(out)
