import numpy as np
from collections import defaultdict
v=[];groups=defaultdict(list)
for l in open('/tmp/base.obj'):
 if l.startswith('v '):v.append(list(map(float,l.split()[1:4])))
 if l.startswith('g '):g=l.split()[1]
 if l.startswith('f '):groups[g].append([int(x.split('/')[0])-1 for x in l.split()[1:]])
v=np.array(v)
if __name__=='__main__':
 for g in groups:
  if g in ['body','helper-tights','helper-skirt','helper-hair','joint-l-eye','joint-l-knee','joint-l-shoulder','joint-l-elbow','joint-l-wrist','joint-l-upper-leg','joint-l-hand-3']:
   p=v[np.unique(np.array(groups[g]).ravel())];print(g,len(p),p.min(0),p.max(0))
