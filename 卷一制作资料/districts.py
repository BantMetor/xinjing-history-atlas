import numpy as np,re,json
from pathlib import Path
from PIL import Image,ImageDraw
from scipy import ndimage as nd
def trace(mask,left,top):
 edges={}
 for dy,dx,ax,ay,bx,by in [(-1,0,0,0,1,0),(0,1,1,0,1,1),(1,0,1,1,0,1),(0,-1,0,1,0,0)]:
  for j,i in zip(*np.where(mask&~np.roll(mask,(-dy,-dx),(0,1)))):
   i,j=int(i)+left,int(j)+top
   edges.setdefault((i+ax,j+ay),[]).append((i+bx,j+by))
 out=''
 while edges:
  start=q=next(iter(edges));points=[]
  while True:
   points.append(q);t=edges[q].pop()
   if not edges[q]:del edges[q]
   q=t
   if q==start:break
  if len(points)>=4:
   pts=[z for k,z in enumerate(points) if points[k-1][0]!=points[(k+1)%len(points)][0] and points[k-1][1]!=points[(k+1)%len(points)][1]]
   out+='M'+' '.join('%d,%d'%z for z in pts)+'Z'
 return out
def districts(P):
 names={int(l.split()[0]):l.split()[1:] for l in Path('cities.txt').read_text('utf-8-sig').splitlines() if l.strip()}
 ids=np.zeros((1800,2700),dtype=int)-1
 rng=np.random.default_rng(271)
 for i in range(59):
  p=P[i]
  polys=[[(int(x),int(y)) for x,y in re.findall(r'(\d+),(\d+)',part)] for part in p[4].split('M')[1:]]
  coords=np.array(sum(polys,[]));left,top=coords.min(0)-3
  w,h=coords.max(0)-[left,top]+4
  mask=Image.new('L',(w,h))
  for pts in polys:
   if len(pts)>2:ImageDraw.Draw(mask).polygon([(x-left,y-top) for x,y in pts],1)
  f=np.array(mask)>0
  dt=nd.distance_transform_edt(f)
  yy,xx=np.where(f)
  # Distribute seats inside each region and relax them toward farmland.
  grid=np.column_stack([xx,yy])
  seats=[np.argmin((xx+left-p[1]*3)**2+(yy+top-p[2]*3)**2)]
  ns=names.get(i,[p[0]])
  for _ in ns[1:]:
   dd=np.min([np.hypot(xx-xx[j],yy-yy[j]) for j in seats],axis=0)
   seats.append(np.argmax(dd*np.minimum(dt[yy,xx]/12,1)))
  u,v=np.indices(f.shape)
  noise=lambda:nd.map_coordinates(rng.normal(size=(h//17+4,w//17+4)),[u/17,v/17],order=3)[yy,xx]*2.6
  dx,dy=noise(),noise()
  for _ in range(5):
   own=np.argmin([(xx+dx-xx[j])**2+(yy+dy-yy[j])**2 for j in seats],axis=0)
   for k in range(len(ns)):
    sel=own==k
    if sel.any():seats[k]=np.argmin(np.where(sel,(xx-xx[sel].mean())**2+(yy-yy[sel].mean())**2,1e10))
  for k,n in enumerate(ns):
   z=np.zeros(f.shape,bool);sel=own==k;z[yy[sel],xx[sel]]=1
   assert sel.any(),n
   y,x=np.unravel_index(nd.distance_transform_edt(z).argmax(),z.shape)
   loc=i if not k else len(P)
   ids[yy[sel]+top,xx[sel]+left]=loc
   row=[n,(x+left)/3,(y+top)/3,'',trace(z,left,top),i]
   if k:P.append(row)
   else:P[i]=row
 adj=set()
 for axis in (0,1):
  other=np.roll(ids,1,axis)
  a=(ids!=other)&(ids>=0)&(other>=0)
  adj.update(tuple(sorted((int(i),int(j)))) for i,j in zip(ids[a],other[a]))
 for i,p in enumerate(P):
  if len(p)==5:p.append(i)
 from collections import defaultdict
 edges=defaultdict(list)
 for axis in (0,1):
  other=np.roll(ids,1,axis)
  for y,x in zip(*np.where((ids!=other)&(ids>=0)&(other>=0))):
   i,j=sorted((int(ids[y,x]),int(other[y,x])))
   edges[i,j].append('M%d %d%s'%(x,y,'v1' if axis else 'h1'))
 return P,[[i,j,''.join(lines)] for (i,j),lines in edges.items()]
