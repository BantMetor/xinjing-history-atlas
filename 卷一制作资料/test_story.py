from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(channel='msedge')
 p=b.new_page(viewport={'width':1370,'height':835},offline=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path.cwd().parent/'信竞历史图册·卷一.html').as_uri())
 ev=p.evaluate
 assert ev("""()=>events.every(e=>e.s.every(a=>!a.occ||a.n&&records[a.occ])&&e.zone&&e.body)&&!steps.some(t=>year(t)===0)""")
 assert ev("events.every(e=>e.control.every((a,i)=>key(a)===key(e.s[i])))")
 assert ev("steps.some(t=>new Set(activeFronts(t).map(f=>f.title)).size>=3)&&steps.some(t=>!activeFronts(t).length)")
 assert ev("""fronts.every(f=>{let taken=new Set()
 for(let wave of f.waves){
  if(wave.length<2||wave.some(i=>taken.has(i)))return false
  wave.forEach(i=>taken.add(i))
  if(wave.some(i=>i<baseCount&&counties[i].some(j=>!taken.has(j))))return false
 }
 return f.dates.every((t,j)=>t<f.end&&(!j||t>f.dates[j-1]))
 })""")
 assert ev("(()=>{let names=P.slice(baseCount).map((_,i)=>town(baseCount+i));return names.every(n=>/^[一-龥]{2}县$/.test(n))&&new Set(names).size===names.length})()")
 assert ev("events.every(e=>e.control.every(a=>!a.occ||a.occ!==a.n))")
 assert ev("""events.every(e=>e.ids.every(i=>!selfRule(e,e.s[i])||!e.control[i].occ))""")
 assert ev("""[-24400,-20000,100].every(t=>{let m=mapState(t);return [3,8].every(id=>counties[id].every(i=>!m[i].occ&&m[i].n===(id===3?'拉尼维斯忒':'昂上忒')))})""")
 assert ev("""fronts.filter(f=>f.end===-24400).every(f=>f.dates.every(t=>{let m=mapState(t);return f.waves.flat().every(i=>!m[i].occ)}))""")
 assert ev("mapState(7200)[3].occ==='拜奥勒基'&&mapState(9700)[8].occ==='拜奥勒基'")
 print(ev("[P.length,steps.length,fronts.length,Math.max(...steps.map(t=>new Set(activeFronts(t).map(f=>f.title)).size)),steps.filter(t=>!activeFronts(t).length).length]"))
 print(ev("""()=>{let failures=[];for(let [n,r] of Object.entries(records)){
 let s=dynasty(n)
 if(!s.includes('class="reg"')||s.includes('公元0年')||s.includes('undefined'))failures.push(n)}
 return failures}"""))
 p.click('#jump');p.select_option('#bc','1');p.fill('#num','347');p.click('#dateform button:last-child')
 assert ev("T===34700")
 p.click('button[data-zone="西"]');p.click('[data-t="34704"]')
 assert ev("S[36].occ==='渠朝'&&S[36].fed")
 assert ev("pixels.some(c=>c===0xff000000)&&pixels.every((c,i)=>c!==0xff000000||unionOf(S[cells[i]-1],T))")
 p.click('#next')
 assert ev("T===34705&&counties[36].some(i=>S[i].occ)&&counties[36].some(i=>!S[i].occ)")
 ev("go(34710)")
 assert ev("!S[36].occ&&S[36].fed")
 ev("country('百足国',36)");p.click('[data-n="菲麦联邦"]');assert ev("selected==='菲麦联邦'&&T===34710")
 p.click('#feed');p.click('button[data-zone="北"]')
 ev('go(38408,true)');assert ev('!S[36].fed&&S[36].n==="隆朝"')
 ev('while(T<38500)move(1)');assert ev('T===38500&&zone==="北"')
 ev('go(39506,true)');assert ev('S[36].fed==="菲麦联邦"')
 ev('go(40709,true)');p.click('#prev');p.click('#next');assert ev("T===40709&&S[206].n==='隆朝'&&S[35].occ==='嫀朝'&&S[35].n==='隆朝'")
 p.click('#world');p.click('#home')
 x,y=ev('mapPoint(P[206][1],P[206][2])')
 box=p.locator('#cv').bounding_box()
 p.mouse.click(x+box['x'],y+box['y'])
 assert ev("selected==='隆朝'")
 p.click('#feed');p.click('button[data-zone=""]')
 ev("go(-47400,true)");p.click('[data-t="-47393"]');assert ev("S[63].occ=='青苇盟'&&S[60].occ=='白苇盟'")
 p.click('#ages button:first-child');assert ev('T===-527600')
 p.click('#ages button:last-child');assert ev('T===39607')
 print('passed',errors)
 assert not errors
 b.close()
