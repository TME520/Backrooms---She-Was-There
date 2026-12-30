import sys
from pathlib import Path
s=Path(sys.argv[1]).read_bytes().decode()
def replace(a,b,r):
 global s
 i=s.index(a);j=s.index(b,i)
 s=s[:i]+r+s[j:]
start=s.index('const native063=')
s=s[:start]+'const native063=true'+s[s.index('\n',start):]
replace('function disk063(){', ' let revision=rev', '''\
function disk063(){
 const {slots,rev}=window.backrooms.initial()
''')
replace("   const result=await fetch('slot'",'    stopped=true','''   const next=await window.backrooms.save(i,data,revision)
   if(next===null){
''')
replace("   if(!result.ok)throw Error('Échec disque')",'   if(pending.get(i)', '   revision=next\n')
replace("  const response=await fetch(id+'.png'",'\n }\n if(!blob&&localPhotos04',"""  const bytes=await window.backrooms.photo(id,blob?await blob.arrayBuffer():null)
  return blob?true:bytes?new Blob([bytes],{type:'image/png'}):null""")
s=s.replace('setTimeout(mt,350)','setTimeout(mt,350)')
s=s.replace('function scheduleSave064(){','''addEventListener('beforeunload',()=>{if(pendingSave064)mt()})
function scheduleSave064(){''').replace('clearTimeout(pendingSave064);saves062.save(h)','clearTimeout(pendingSave064);pendingSave064=null;saves062.save(h)')
Path(sys.argv[2]).write_bytes(s.encode())
if 'function rewards068(' in s:
 import shutil
 target=Path(sys.argv[2]).parent/'assets'/'rewards068'
 target.mkdir(parents=True,exist_ok=True)
 for src in (Path(__file__).resolve().parents[1]/'assets'/'rewards068').iterdir():
  if src.suffix in {'.mp3','.webp'}:shutil.copyfile(src,target/src.name)
if 'function photo611(' in s:
 import shutil
 shutil.copytree(Path(__file__).resolve().parents[1]/'launcher'/'yt611',
                 Path(sys.argv[2]).parent/'launcher'/'yt611',dirs_exist_ok=True)

if 'title613.flac' in s:
 import shutil
 assets=Path(sys.argv[2]).parent/'assets'
 assets.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(Path(__file__).resolve().parents[1]/'assets'/'title613.flac',assets/'title613.flac')
if 'assets/vending613/' in s:
 import shutil
 shutil.copytree(Path(__file__).resolve().parents[1]/'assets'/'vending613',
                 Path(sys.argv[2]).parent/'assets'/'vending613',dirs_exist_ok=True)
if 'assets/mart613/' in s:
 import shutil
 shutil.copytree(Path(__file__).resolve().parents[1]/'assets'/'mart613',
                 Path(sys.argv[2]).parent/'assets'/'mart613',dirs_exist_ok=True)
if 'emeyr054.js' in s or 'passeur613.png' in s:
 import shutil
 assets=Path(sys.argv[2]).parent/'assets'
 assets.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(Path(__file__).resolve().parents[1]/'assets'/'passeur613.png',assets/'passeur613.png')

if 'window.hk88' in s:
 import shutil
 root=Path(__file__).resolve().parents[1]
 dest=Path(sys.argv[2]).resolve().parent
 if dest!=root:
  for name in ('people88.js','Alina88.js','Wong88.js','portraits119.png','CREDITS-r88.txt','CREDITS-r120.txt',
               'face121-1.png','face121-2.png','face121-3.png','face121-4.png'):
   shutil.copyfile(root/name,dest/name)
  if (root/'Walk88.js').is_file():
   shutil.copyfile(root/'Walk88.js',dest/'Walk88.js')
  else:
   (dest/'Walk88.js').unlink(missing_ok=True)

