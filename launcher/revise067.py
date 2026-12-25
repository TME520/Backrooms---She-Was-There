from pathlib import Path
import base64,re
here=Path(__file__).resolve().parent
def revise067(s):
    def edit(a,b):
        nonlocal s
        assert s.count(a)==1,a
        s=s.replace(a,b)
    start=s.index('function mini319(')
    s=s[:start]+(here/'minimap067.js').read_text()+s[s.index('\n}',start)+2:]
    edit('let Je={lighting:M.lighting','let Je={mapHK067:!!M.hk,mapZone067:[12,13].includes(M.type)?[0,1,2,3].map(k=>(M.bx+k%2)+","+(M.bz+(k>>1))):null,lighting:M.lighting')
    if 'const sw_opening=' in s:
        import json
        frame=json.JSONDecoder().raw_decode(s,s.index('const sw_opening=')+len('const sw_opening='))[0]['fig'][24]
        edit(frame.split('base64,')[1].split(')')[0],base64.b64encode((here.parent/'assets/reveil067.webp').read_bytes()).decode())
    else:
        tag='<script src="assets/opening.js"></script>'
        edit(tag,tag+"""<script>sw_opening.fig[24]=sw_opening.fig[24].replace(/url\\([^)]*\\)/,"url('assets/reveil067.webp')")</script>""")
    edit('function pu(n){',(here/'hud067.js').read_text()+'\nfunction pu(n){frame067(n);')
    edit('function mv(n){','function mv(n){visit067(n);')
    edit("const seen=visited.has(key)||cell?.zone?.some(k=>visited.has(k))","""const special=cell?.zone?.[0]??(h.clos?.[key]?key:null)
  const entered=special&&h.entered067?.[special]
  const seen=visited.has(key)""")
    edit("!seen?'#c9cdd0':h.clos?.[key]||cell?.zone?'#a4e6aa':null","entered?'#a4e6aa':!seen?'#c9cdd0':null")
    edit('PLAN · N ↑ ·','PLAN · N ↑ · O ← → E · S ↓ <span id="bank067"></span> ·')
    edit('function openPlan216(){',"""function openPlan216(){
 const bank=h.styx051
 re('bank067').textContent=bank?' · Styx '+(bank.dx===1?'Est':bank.dx===-1?'Ouest':bank.dz===1?'Sud':'Nord'):''
""")
    if "\x22assets/posters061-3.png\x22" in s:return s
    pos=s.find('kSheets061=')
    if pos>=0:
        m=list(re.compile('data:image/png;base64,([A-Za-z0-9+/=]+)').finditer(s,pos))[2]
        s=s[:m.start(1)]+base64.b64encode((here.parent/'assets/posters061-3.png').read_bytes()).decode()+s[m.end(1):]
    return s
