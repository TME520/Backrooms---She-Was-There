import sys, bpy, json
sys.path.insert(0,'/tmp')
from groups66 import *
out={}
for name,g,n in [('suit','helper-tights',930),('head','body',525),('hand','body',86),('skirt','helper-skirt',124),('hair','helper-hair',210)]:
 fs=groups[g]
 if name=='head':fs=[f for f in fs if max(v[f,1])>5.78 and max(abs(v[f,0]))<1.12]
 if name=='hand':fs=[f for f in fs if min(v[f,0])>3.8 and max(v[f,2])>1.6]
 if name=='skirt':fs=[f for f in fs if max(v[f,1])>-4]
 if name=='hair':fs=[f for f in fs if max(v[f,1])>5.6]
 ids=np.unique(fs);m=bpy.data.meshes.new(name)
 m.from_pydata(v[ids].tolist(),[],np.searchsorted(ids,fs).tolist());m.update()
 o=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(o)
 mod=o.modifiers.new('budget','DECIMATE');mod.ratio=n/(len(fs)*2);mod.use_collapse_triangulate=True
 geo=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data;geo.calc_loop_triangles()
 out[name]=[[[round(c,4) for c in a.co] for a in geo.vertices],[list(f.vertices) for f in geo.loop_triangles]]
 print(name,len(geo.vertices),len(geo.loop_triangles))
json.dump(out,open('/tmp/raw66.json','w'),separators=(',',':'))
