import re
from pathlib import Path
def load(n):return Path(n).read_text('utf-8-sig').strip()
def expand(P,hist):
 byname={p[0]:i for i,p in enumerate(P)}
 def ids(a):
  if a.isdigit():return [i for i,p in enumerate(P) if p[5]==int(a)]
  if '-' in a:
   lo,hi=map(int,a.split('-'));return sum((ids(str(k)) for k in range(lo,hi+1)),[])
  # @ marks one county or seat, resolved after the browser subdivides the map.
  if a.startswith('@'):return [a+'=']
  return [byname[a]]
 zone={}
 for line in hist:
  t,changes,title,body=line.split()
  z=set()
  if changes!='-':
   for op in changes.split(','):
    g=P[int(re.match(r'\d+',op)[0])][5]
    z.update('中' if g>=59 or 29<=g<=42 else '中东' if 43<=g<=48 else '东' if g>=49 and g<=55 else '南' if g>=56 or 22<=g<=28 else '北' if not g or 11<=g<=18 else '西')
  for keys,n in [('珂|徽庄|昕|元阳|祖湖|百足|碧湖|洛谷|歼山|奕林','中'),('西洋|麦斯|拜奥勒基|勒元|菲麦|西岭','西'),('非岛|盐湾|瑟海|提萨尔|瑟迦纳','南'),('寒洋|草原|丁零|北岭|牧道','北'),('信洋|南洋|佑弥|南海','东')]:
   if re.search(keys,title+body):z.add(n)
  if title in ['大瘟疫与西部解盟','元陆大震','玄灰之冬','长夜疫潮']:z.update('中西东南北')
  zone[t]=''.join(sorted(z)) or '中'
 for src in ['central.txt','continents.txt']:
  for line in load(src).splitlines():
   if not line.strip():continue
   t,z,change,title,body=line.split()
   assert t not in zone,t
   zone[t]=z
   out=[]
   if change!='-':
    for op in change.split(','):
     a,b=op.split(':',1) if ':' in op else re.fullmatch(r'([\d+-]+)(.+)',op).groups()
     for piece in a.split('+'):
      for i in ids(piece):out.append(str(i)+b)
   hist.append(' '.join([t,','.join(out) or '-',title,body]))
 return zone,dict((l.split()[0],l.split()[1:]) for l in load('reigns.txt').splitlines())
