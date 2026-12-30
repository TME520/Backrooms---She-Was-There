"""Build and exercise the portable Windows x64 package on a Windows runner."""
from pathlib import Path
import hashlib, shutil, subprocess, sys
def run(*args,**opts):
    subprocess.run(args,check=True,**opts)
version='v45.8.2'
url='https://github.com/electron/electron/releases/download/'+version+'/'
zipname='electron-'+version+'-win32-x64.zip'
for f in (zipname,'SHASUMS256.txt'):
    run('curl.exe','-fsSL','--retry','3','-o',f,url+f)
digest=hashlib.sha256(Path(zipname).read_bytes()).hexdigest()
if not any(line.split()==[digest,'*'+zipname] or line.split()==[digest,zipname] for line in Path('SHASUMS256.txt').read_text().splitlines()):
    raise ValueError('Electron checksum mismatch')
root=Path('Backrooms-r137')
run('7z','x','-bd','-bso0','-o'+str(root),zipname)
exe=root/'Backrooms.exe'
(root/'electron.exe').rename(exe)
shutil.copy('electron/backrooms.png',root)
dest=root/'resources/app'
shutil.copytree('assets',dest/'assets')
for f in ['package.json','main.js','preload.js','store.js']:
    shutil.copy(Path('electron')/f,dest)
for pattern in ['mei.js','wai.js','walk71.js','sellers72.webp','sellers89.webp','CREDITS-r*.md']:
    for f in Path('.').glob(pattern):shutil.copy(f,dest)
game=dest/'game.html'
run(sys.executable,'electron/build.py','index.html',game)
html=game.read_bytes()
key=b'Ro=new Wa({canvas:On,antialias:!1})'
if html.count(key)!=1:raise ValueError('Renderer missing')
game.write_bytes(html.replace(key,b'Ro=new Wa({canvas:On,antialias:!1,powerPreference:"high-performance"})'))
for f in ['Walk88.js','assets/photos126.js','assets/hk137.js','face121-4.png']:
    if not (dest/f).stat().st_size:raise ValueError(f)
main=dest/'main.js'
original=main.read_bytes()
main.write_bytes(b'{\n'+Path('electron/smoke-win.cjs').read_bytes()+b'\n}\n'+original)
try:
    run(str(exe),'--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader',timeout=150)
    report=dest/'smoke-ok.txt'
    print(report.read_text(encoding='utf8'))
    report.unlink()
finally:
    main.write_bytes(original)
    trace=dest/'smoke-log.txt'
    if trace.exists():
        print(trace.read_text(encoding='utf8',errors='replace')[-3000:].encode('ascii','replace').decode())
        trace.unlink()
out='Backrooms-0.6.14-Electron-r137-Windows-x64.zip'
run('7z','a','-tzip','-mx=3','-bd','-bso0',out,str(root))
run('7z','t','-bd','-bso0',out)
with open(out,'rb') as f: sha=hashlib.file_digest(f,'sha256').hexdigest()
Path(out+'.sha256').write_bytes((sha+'  '+out+'\n').encode())
print(out,Path(out).stat().st_size,sha)
