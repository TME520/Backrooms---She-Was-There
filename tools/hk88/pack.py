import json,struct
import sys
for f in sys.argv[1:]:
 if f not in ['Alina-r82','Wong-20k','Walk-20k']:raise ValueError(f)
 b=open(f+'.glb','rb').read();j=json.loads(b[20:20+struct.unpack_from('I',b,12)[0]])
 import io,base64
 from PIL import Image
 name=f.split('-')[0]
 out=bytearray();views=[];acc=[];images=[];textures=[]
 def put(dat):
  v=len(views);views.append(dict(buffer=0,byteOffset=len(out),byteLength=len(dat)));out.extend(dat);out.extend(bytes(-len(out)%4));return v
 def raw(i):
  v=j['bufferViews'][i];k=28+struct.unpack_from('I',b,12)[0]+v.get('byteOffset',0);return b[k:k+v['byteLength']]
 memo={}
 def use(i):
  if i not in memo:
   a=j['accessors'][i].copy();a['bufferView']=put(raw(a['bufferView']));memo[i]=len(acc);acc.append(a)
  return memo[i]
 for m in j['meshes']:
  m.pop('weights',None);m.pop('extras',None)
  for p in m['primitives']:
   p.pop('targets',None);p['indices']=use(p['indices'])
   p['attributes']={k:use(i) for k,i in p['attributes'].items() if k in ['POSITION','NORMAL','TEXCOORD_0','JOINTS_0','WEIGHTS_0']}
 for node in j['nodes']:node.pop('weights',None)
 for skin in j['skins']:skin['inverseBindMatrices']=use(skin['inverseBindMatrices'])
 if name=='Walk':
  j['animations']=j['animations'][:1]
  for a in j['animations'][0]['samplers']:
   for k in ['input','output']:a[k]=use(a[k])
 else:j.pop('animations',None)
 lookup={}
 for m in j['materials']:
  v=m.pop('extensions',{}).get('KHR_materials_pbrSpecularGlossiness',{});p=m.get('pbrMetallicRoughness',{})
  tex=v.get('diffuseTexture',p.get('baseColorTexture'))
  p={'baseColorFactor':v.get('diffuseFactor',p.get('baseColorFactor',[1]*4)),'metallicFactor':0}
  if tex:
   i=j['textures'][tex['index']]['source']
   if i not in lookup:
    im=Image.open(io.BytesIO(raw(j['images'][i]['bufferView'])));im.thumbnail((1024,1024),Image.Resampling.LANCZOS)
    buf=io.BytesIO();im.save(buf,format='WEBP',quality=88)
    lookup[i]=len(images);textures.append(dict(source=len(images)));images.append(dict(bufferView=put(buf.getvalue()),mimeType='image/webp'))
   p['baseColorTexture']=dict(index=lookup[i])
  for k in ['normalTexture','occlusionTexture','emissiveTexture']:m.pop(k,None)
  m['pbrMetallicRoughness']=p
 j.update(bufferViews=views,accessors=acc,images=images,textures=textures,buffers=[dict(byteLength=len(out))])
 for k in ['extensionsUsed','extensionsRequired','samplers']:j.pop(k,None)
 js=json.dumps(j,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
 glb=struct.pack('<4sIII4s',b'glTF',2,len(js)+len(out)+28,len(js),b'JSON')+js+struct.pack('<I4s',len(out),b'BIN\0')+out
 print(name,len(glb))
 open(name+'88.js','wb').write(b'window.dataHK88="'+base64.b64encode(glb)+b'";')
