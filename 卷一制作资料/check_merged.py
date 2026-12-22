from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(channel='msedge')
 p=b.new_page(viewport={'width':1370,'height':835},offline=True)
 errs=[]
 p.on('pageerror',lambda e:errs.append(str(e)))
 p.goto((Path.cwd().parent/'信竞历史图册·卷一.html').as_uri())
 ev=p.evaluate
 print(ev("""()=>({clash:[...new Set(events.flatMap(e=>adj.filter(([i,j])=>code(e.s[i])&&code(e.s[j])&&code(e.s[i])!=code(e.s[j])&&colors[code(e.s[i])]==colors[code(e.s[j])]).map(([i,j])=>code(e.s[i])+' '+code(e.s[j]))))],missing:Object.keys(records).filter(n=>!dynasty(n).includes('class="reg"')),fed:[...new Set(events.flatMap(e=>e.s.filter(a=>a.fed).map(a=>a.n)))],late:events.at(-1).s.map((a,i)=>a.n=='隆朝'?i:null).filter(Boolean),vassal:[...new Set(events.flatMap(e=>e.s.filter(a=>a.v&&!e.s.some(x=>x.n==a.v)).map(a=>a.n+' '+a.v)))],labels:labels.map(l=>key(S[l[1]])),unknown:events.filter(e=>!e.zone).length})"""))
 for width in [1370,821,768,390,320]:
  p.set_viewport_size({'width':width,'height':820})
  p.wait_for_timeout(150)
  print(width,ev("""()=>{let coords=new Set(),over=[];for(let t of [-527600,-47393,101,12001,38312,40709,41110,43106,44309,45402,45702,46210,46508,47208,47609,49406,51106,51210,51302,52611,53201,53809,53906,54210,55108,55907,56302,57210,57506,57510,58405,59510,59605,59803,59911,60007,60104,60310,61609,61704,61903,62702,63309,63703,64410,65004,65304,66106,69002,69502,69609,69908,70010,70101,70107,70112,70202,70210,70301,70308,70310]){
   go(t,true);coords.add(['prev','play','next'].map(n=>{let r=$(n).getBoundingClientRect();return [r.x,r.y]}).join('/'));if($('jump').scrollWidth>$('jump').clientWidth)over.push(t)
  }return [[...coords],over,document.documentElement.scrollWidth]}"""))
 print(ev("""()=>{let v=[];for(let b of $('zones').children){b.click();v.push([b.textContent,T,paper.querySelectorAll('.event').length,events.filter(e=>e.zone.includes(zone)).length])}return v}"""))
 ev("go(38510,true);country('菲麦联邦')")
 print(ev("[selected,paper.querySelectorAll('.tag').length]"))
 ev("go(40709,true);country('隆朝',206)")
 print(ev("[selected,paper.querySelectorAll('.reg').length,document.title]"))
 print('errors',errs)
 b.close()
