from pathlib import Path
import json,base64,re
from districts import districts
from lakes import clean
def read(n):return Path(n).read_text('utf-8-sig').strip()
cache=Path('regions.json')
if not cache.exists() or any(Path(f).stat().st_mtime>cache.stat().st_mtime for f in ['cities.txt','districts.py','lakes.py','geometry.json']):
 P,adj=districts(clean(json.loads(read('geometry.json'))))
 cache.write_text(json.dumps([P,adj],ensure_ascii=False),'utf8')
P,adj=json.loads(read('regions.json'))
print(len(P),len(adj))
def replace(s):
 for l in read('names.txt').splitlines():
  a,b=l.split();s=s.replace(a,b)
 return s
byname={p[0]:i for i,p in enumerate(P)}
hist=[]
for l in (replace(read('chronicle.txt'))+'\n'+read('west.txt')).splitlines():
 if not l.strip():continue
 t,ops,title,body=l.split()
 if ops!='-':
  final=[]
  for op in ops.split(','):
   if ':' in op:
    n,b=op.split(':');final.append(str(byname[n])+b)
   else:
    m=re.match(r'(\d+)(.+)',op)
    final.extend(str(i)+m[2] for i,p in enumerate(P) if p[5]==int(m[1]) and (t!='-5276' or i==30))
  ops=','.join(final)
 hist.append(' '.join([t,ops,title,body]))
hist.extend(['-5240 伏甘台混沦队 徽庄南扩 混沦队控制南部台地，河谷中的定居范围第一次越出徽庄。'.replace('伏甘台混沦队',str(byname['伏甘台'])+'混沦队'),'-5120 河隅混沦队 河隅归附 河口人群与混沦队合并，徽庄控制下游旱季水源，元阳另辟西部迁徙路线。'.replace('河隅混沦队',str(byname['河隅'])+'混沦队')])
from continuation import expand
zones,reigns=expand(P,hist)
hist.sort(key=lambda l:tuple(map(int,l.split()[0].split('.'))))
assert len({l.split()[0] for l in hist})==len(hist)
print(len(hist))
bio=dict(l.split(' ',1) for l in replace(read('polities.txt')).splitlines() if l.strip())
# Precompute the same scanline spans used for painting and hit-testing.
import struct
for i,p in enumerate(P):
 spans=bytearray()
 for poly in p[4].split('M')[1:]:
  pts=[(int(x),int(y)) for x,y in re.findall(r'(\d+),(\d+)',poly)]
  rows={}
  for (x,y),(a,b) in zip(pts,pts[-1:]+pts[:-1]):
   if a==x:
    for j in range(min(y,b),max(y,b)):rows.setdefault(j,[]).append(x)
  for j,row in rows.items():
   row.sort()
   assert len(row)%2==0
   for x,a in zip(row[::2],row[1::2]):spans.extend(struct.pack('<HHH',j,x,a))
 p[4]=base64.b64encode(spans).decode()
html=read('atlas.tpl').replace('@@data',json.dumps(P,ensure_ascii=False,separators=(',',':'))).replace('@@relief',base64.b64encode(Path('relief.jpg').read_bytes()).decode()).replace('@@history','\n'.join(hist)).replace('@@adj',json.dumps([x[:2] for x in adj])).replace('@@app','const zones='+json.dumps(zones,ensure_ascii=False)+',reigns='+json.dumps(reigns,ensure_ascii=False)+',bio='+json.dumps(bio,ensure_ascii=False)+';\n'+read('engine.js')+'\n'+read('atlas.js'))
Path('../信竞历史图册·卷一.html').write_text(html,'utf8')
