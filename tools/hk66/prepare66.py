import numpy as np,json
from scipy.spatial.transform import Rotation
d=json.load(open('/tmp/raw66.json'))
def rot(u,v):
 u=np.array(u);v=np.array(v)
 return Rotation.align_vectors([v/np.linalg.norm(v)],[u/np.linalg.norm(u)])[0].as_matrix()
s=np.array([1.68,5.25,.15]);e=np.array([3.13,3.49,.13]);w=np.array([4.31,2.45,1.76])
A=np.array([2.21,5.12,.29]);B=np.array([2.33,2.82,.14]);C=np.array([2.39,.61,.49])
R=rot(e-s,B-A);T=rot(w-e,C-B)
def arm(p):
 x,y,z=p
 u=np.clip((4.4-y+(x-3.2)*1.6+z*.9)/2,0,1)
 return ((p-e)@R.T+B)*(1-u)+((p-e)@T.T+B)*u
def prep(p,g):
 x,y,z=p;sign=1 if x>=0 else -1;x=abs(x)
 if g=='hand':return (p-w)@T.T+C
 if g=='suit':
  if y>1 and x>1.53:
   f=np.clip((x-1.53)/.92,0,1);f=f*f*(3-2*f)
   x,y,z=(np.array([x,y,z])*(1-f)+arm(np.array([x,y,z]))*f)
  elif y<.75:
   x=max(.025,x-.125*(.75-y))
   if y< -2:
    x=1.04+(x-1.04)*(1+.32*np.clip((-2-y)/4,0,1))
    if y< -7:z=.05+(z-.05)*1.05
  if 1<y<5 and x<1.6:
   x*=1+.17*np.exp(-((y-2.2)/1.3)**2)
   z=.42+(z-.42)*(1+.28*np.exp(-((y-2.2)/1.1)**2))
   if z>1:z=1+.56*(z-1)
 if g=='skirt':x*=.97;y=max(-4,y)
 if g=='head':
  if z>1.22 and abs(y-7.28)<.15:z=max(z,1.565-.49*x*x)
 return [sign*x,y,z]
for g,(verts,faces) in d.items():
 if g=='hair':continue
 verts=[prep(np.array(p),g) for p in verts]
 d[g][0]=np.round(verts,3).tolist()
 print(g,np.min(verts,0),np.max(verts,0))
json.dump(d,open('/tmp/mesh66.json','w'),separators=(',',':'))
