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
 print(ev("""()=>{let failures=[];for(let [n,r] of Object.entries(records)){
 let s=dynasty(n)
 if(!s.includes('class="reg"')||s.includes('公元0年')||s.includes('undefined'))failures.push(n)}
 return failures}"""))
 p.click('#jump');p.select_option('#bc','1');p.fill('#num','347');p.click('#dateform button:last-child')
 assert ev("T===34700")
 p.click('button[data-zone="西"]');p.click('[data-t="34704"]')
 assert ev("S[36].occ==='渠朝'&&S[36].fed")
 p.click('#next');assert ev("!S[36].occ&&S[36].fed")
 ev("country('百足国',36)");p.click('[data-n="菲麦联邦"]');assert ev("selected==='菲麦联邦'&&T===34710")
 p.click('#feed');p.click('button[data-zone="北"]')
 ev('go(38408,true)');assert ev('!S[36].fed&&S[36].n==="隆朝"')
 p.click('#next');assert ev('T===38500&&zone==="北"')
 ev('go(39506,true)');assert ev('S[36].fed==="菲麦联邦"')
 ev('go(40709,true)');p.click('#prev');p.click('#next');assert ev("T===40709&&S[206].n==='隆朝'&&S[35].n==='嫀朝'")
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
