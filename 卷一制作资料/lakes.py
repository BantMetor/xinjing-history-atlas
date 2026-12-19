import numpy as np,re
from scipy import ndimage as nd
from PIL import Image,ImageDraw
def clean(P):
 im=Image.new('L',(2700,1800))
 def points(part):return [(int(x),int(y)) for x,y in re.findall(r'(\d+),(\d+)',part)]
 for p in P[:59]:
  for part in p[4].split('M')[1:]:
   pts=points(part)
   if len(pts)>2:ImageDraw.Draw(im).polygon(pts,1)
 z=np.array(im)>0
 q,n=nd.label(z)
 sea=nd.binary_propagation(np.indices(z.shape)[0]==0,mask=~z)
 remove=[]
 ocean=set(np.unique(q[nd.binary_dilation(sea)]))
 for i in range(1,n+1):
  if i not in ocean:
   mask=q==i
   remove.append(i)
   y,x=np.where(mask);print('lake',i,len(x),round(x.mean()/3,2),round(y.mean()/3,2))
 def keep(part,i):
  pts=points(part)
  if not pts:return False
  a=np.array(pts)
  if i>=59:a=np.rint(a/4+[1290,525]).astype(int)
  ids=q[a[:,1],a[:,0]]
  return not np.isin(ids,remove).mean()>.45
 for i,p in enumerate(P):
  p[4]=''.join('M'+part for part in p[4].split('M')[1:] if keep(part,i))
  assert p[4],p[0]
 return P
