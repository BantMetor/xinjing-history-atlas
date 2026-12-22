from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as w:
 b=w.chromium.launch(channel='msedge')
 p=b.new_page(viewport={'width':1370,'height':835},offline=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((Path.cwd().parent/'信竞历史图册·卷一.html').as_uri())
 ev=p.evaluate
 assert ev("T===70310&&paper.querySelector('.sel').getBoundingClientRect().bottom<=paper.getBoundingClientRect().bottom+1")
 assert ev("""()=>events.every(e=>e.s.every(a=>!a.occ||a.n&&records[a.occ])&&e.zone&&e.body)&&!steps.some(t=>year(t)===0)""")
 assert ev("Object.keys(records).every(n=>!dynasty(n).includes('undefined'))")
 ev("go(62709,true);country('大洪西帝国')")
 assert ev("""()=>[61502,62306,64102,64206].every(t=>{
  const row=paper.querySelector('[data-king="'+t+'"]')
  return row&&/^(日主 · 岗|月主 · 兰)[一-鿿]{2}$/.test(row.firstChild.textContent)
 })""")
 ev("go(64410,true);tab='feed';panel()")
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
 # Anlino belongs to the member state, while its southern neighbor stays independent.
 assert ev("!mapState(33100)[120].fed&&events.filter(e=>e.t>=33200).every(e=>e.s[120].fed===federation&&!e.s[10].fed)")
 assert ev("P.every(([,x,y])=>!inBiLake(x,y))&&regionAt(450.5,218.7)==null")
 assert ev("""()=>{let k=336*3*2700+335*3
 if(worldGrid[k]||ocean[k]||!ocean[0])return false
 X=335;Y=336;scale=14;draw()
 let shore=0,w=ctx.canvas.width
 for(let k=2*w;k<cells.length-2*w;k++){
  if(!cells[k]||!S[cells[k]-1].fed)continue
  if(inlandWater[k-1]||inlandWater[k+1]||inlandWater[k-w]||inlandWater[k+w]){
   shore++;if(pixels[k]===0xff000000)return false
  }
 }
 center();return shore>0}""")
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
 p.click('#world');p.click('#fit')
 x,y=ev('mapPoint(P[206][1],P[206][2])')
 box=p.locator('#cv').bounding_box()
 p.mouse.click(x+box['x'],y+box['y'])
 assert ev("selected==='隆朝'")
 p.click('#feed');p.click('button[data-zone=""]')
 ev("go(-47400,true)");p.click('[data-t="-47393"]');assert ev("S[63].occ=='青苇盟'&&S[60].occ=='白苇盟'")
 ev('go(-527600,true)');assert ev('T===-527600')
 ev('go(39607,true)');assert ev('T===39607')
 ev('go(40803,true)');assert ev('T===40803')
 assert ev("mapState(40803).every(a=>!a.occ)&&mapState(40803)[206].n==='隆朝'")
 # Count the 4 x 4 samples replacing each world pixel in the detailed Ke inset.
 ratio=ev("""()=>{
 let before=mapState(40803),after=mapState(41110),total=0,north=0,west=0
 function add(i,w){
  if(before[i]?.n!=='嫀朝')return
  total+=w
  if(after[i].n==='北英铁奴')north+=w
  else if(after[i].n===federation)west+=w
  else if(after[i].n!=='嫀朝'||after[i].v!==federation||after[i].occ)throw Error(town(i))
 }
 for(let k=0;k<worldGrid.length;k++){
  let i=worldGrid[k]-1
  if(parentId[i]!==33&&parentId[i]!==34){add(i,16);continue}
  let base=(Math.floor(k/2700)-525)*3360+(k%2700-1290)*4
  for(let y=0;y<4;y++)for(let x=0;x<4;x++)add(keGrid[base+840*y+x]-1,1)
 }
 return [(north+west)/total,north/(north+west),north/total,west/total]
 }""")
 print('411',ratio)
 assert abs(ratio[0]-.25)<.01 and abs(ratio[1]-.6)<.02
 assert ev("mapState(42311)[29].occ==='嫀朝'&&mapState(42311)[38].occ==='嫀朝'&&mapState(42311)[206].n==='隆朝'")
 assert ev("records['隆朝'].end===42408&&reigns['隆朝'].length===23&&records['嫀朝'].end===44306&&reigns['嫀朝'].length===11")
 assert ev("mapState(42502)[19].n==='麦斯'&&!mapState(42502)[19].occ&&mapState(42512)[31].fed===federation")
 ev('go(43106,true)');assert ev("T===43106&&S[45].military==='北英铁奴'&&S[45].v===federation")
 ev("country('瞿朝',45)")
 assert '军务与驻防' in p.locator('#paper').inner_text()
 assert ev("areas.every(i=>S[i].n!=='嫀朝'||[49,50,51].includes(P[i][5]))")
 ev('go(44309,true)')
 assert ev("""T===44309&&S.every(a=>!a.occ&&!a.military)&&!S[45].v&&S[45].n==='瞿朝'&&
 [38,199,203,211].every(i=>S[i].n===federation)&&S.filter(a=>a.n===federation).length===36&&
 S.slice(59,71).every(a=>a.n==='沌朝'&&a.v===federation)&&S[44].n==='沌朝'&&S[29].n==='混朝'&&S[29].v==='北英铁奴'&&
 [49,50,51].every(i=>S[i].n==='天和王国')&&[23,27,28].every(i=>S[i].n==='昆里神圣帝国')&&
 S[12].n==='北英铁奴'&&S[18].n==='北英铁奴'&&S[11].v==='北英铁奴'""")
 assert ev("steps.filter(t=>t>40709).every(t=>mapState(t).every(a=>!a.n||colors[code(a)]&&a.occ!==a.n))")
 ev("country(federation)")
 assert '议会直属领地' in p.locator('#paper').inner_text()
 assert not p.locator('#ages,#home,#westView').count()
 assert ev("reigns['瞿朝'].length===11&&records['瞿朝'].end===45708&&records['沌朝'].end===45909&&records['混朝'].end===46210")
 assert ev("mapState(44704)[225].occ===federation&&mapState(44803)[47].n===federation&&mapState(44803)[48].n==='瞿朝'")
 assert ev("mapState(45402)[47].n==='拜月教'&&mapState(45402)[227].n==='戒日教'&&mapState(45608)[47].occ==='戒日教'")
 assert ev("mapState(45912)[30].occ==='洪朝'&&mapState(46007)[30].v==='北英铁奴'&&mapState(46108)[30].occ==='洪朝'")
 p.click('#jump');p.fill('#num','462');p.click('#dateform button:last-child')
 assert ev("T===46200")
 ev("go(46210,true)")
 assert ev("""T===46210&&[29,30,32,35,38,39,43,44,45,47,48,199,203,211,...Array.from({length:12},(_,i)=>59+i)].every(i=>S[i].n==='洪朝'&&!S[i].occ&&!S[i].v)
 &&S[49].n==='天和王国'&&S[12].n==='北英铁奴'&&S[162].occ==='东赫勒迦汗国'&&[159,160,161].every(i=>!S[i].occ&&S[i].fed===federation)
 &&S[56].n==='北骇斯特瑞'&&S[58].n==='南骇斯特瑞'&&records['东拜奥勒基'].end===45008&&records['阿泽缇'].end===45111""")
 ev("country('洪朝',47)")
 assert ev("Array.from(paper.querySelectorAll('.reg')).filter(b=>b.dataset.king==='45702'&&b.style.color==='var(--red)').length===2")
 for t,expected in [(46508,['日主 · 岗臂','月主 · 兰弥珂']),(47208,['月主 · 兰弥珂','日主 · 岗烈']),(51210,['月主 · 兰弥珂','日主 · 岗烈'])]:
  ev(f"go({t},true);country('洪朝',47)")
  assert ev("Array.from(paper.querySelectorAll('.reg')).filter(b=>b.style.color==='var(--red)').map(b=>b.firstChild.textContent)")==expected
 ev('go(51210,true)')
 assert ev("""()=>{const id=n=>P.findIndex(r=>r[0]===n),at=n=>S[id(n)],h=n=>at(n).n==='洪朝'&&!at(n).occ
 return T===51210&&'参申 苇邑 流珀 金涌岬 砂阙 天政 天行 天健 石滩'.split(' ').every(h)
 &&['莘达','靳罗','耶迦','提萨尔','昆里神圣帝国','乌勒罕国','赫牙汗国','斡岚国'].every(n=>S.some(a=>a.n===n))
 &&events.filter(e=>e.t>=46210&&e.t<65004).every(e=>e.s[23].n==='昆里神圣帝国')
 &&S.slice(0,baseCount).filter(a=>a.n==='昆里神圣帝国').length===4
 &&records['北赫勒迦汗国'].end===47609&&records['天和王国'].end===46506
 &&mapState(51106)[id('石滩')].occ==='洪朝'
 &&['西衡','米拉达','百足','鸣峡','沃谷','平畴','雷谷','兹达'].every(n=>at(n).fed===federation&&!at(n).occ)
 &&counties[id('石滩')].every(i=>S[i].n==='洪朝'&&!S[i].fed&&!S[i].occ)}""")
 ev("go(54210,true)")
 assert ev("""()=>{const a=n=>S[P.findIndex(p=>p[0]===n)],west='大洪西帝国'
 return S.slice(0,baseCount).filter(x=>x.n===west).length===2&&['石滩','沃谷'].every(n=>a(n).n===west&&a(n).fed===federation)
 &&['平畴','百足'].every(n=>a(n).n==='百足国')&&['氐','荆楚','泽关'].every(n=>a(n).v==='洪朝')
 &&['金涌岬','蜀','川渝','广阳'].every(n=>a(n).n==='洪朝')
 &&['参申','苇邑','流珀','中原','元阳','弥津','旧台'].every(n=>a(n).n==='玉朝')
 &&['白坳','沙彻','匈丽','鼎革','砂阙'].every(n=>a(n).n==='昆里神圣帝国')
 &&new Set(P.slice(0,baseCount).flatMap((p,i)=>p[5]>=56&&p[5]<=58?[S[i].n]:[])).size===11
 &&records['西赫勒迦汗国'].end===52903&&a('流金角').n==='耶迦'}""")
 for nation,expected in [('洪朝',['月主 · 兰昭','日主 · 岗宁']),('大洪西帝国',['月主 · 兰弥珂','日主 · 岗烈'])]:
  ev(f"country('{nation}')")
  assert ev("Array.from(paper.querySelectorAll('.reg')).filter(b=>b.style.color==='var(--red)').map(b=>b.firstChild.textContent)")==expected
 ev("go(55108,true)")
 assert ev("[21,167,168,170].every(i=>S[i].occ==='洪朝')&&S.every(a=>a.n!=='大洪西帝国'||!a.occ)")
 ev("go(55907,true)")
 assert ev("S[40].occ===federation&&S[43].n==='洪朝'")
 ev("go(57210,true)")
 assert ev("""()=>{let a=S.slice(0,baseCount)
 return a.filter(x=>x.fed===bonan).length===10&&new Set(a.filter(x=>x.fed===bonan).map(x=>x.n)).size===3
 &&[35,42,44,45,48].every(i=>a[i].n==='玉朝')
 &&[43,49,50,51,153].every(i=>a[i].n==='洪朝')
 &&[40,41,46,47].every(i=>a[i].fed===federation)
 &&new Set(a.filter((_,i)=>P[i][5]>=56&&P[i][5]<=58).map(x=>x.n)).size===9}""")
 ev("country('洪朝')")
 assert ev("paper.querySelectorAll('.reg').length===31")
 assert ev("Array.from(paper.querySelectorAll('.reg')).filter(b=>b.style.color==='var(--red)').map(b=>b.firstChild.textContent)")==['日主 · 岗临','月主 · 兰霁']
 for bloc,yes,no in [('波南共荣联邦','塔苏弥','瓦伦提亚'),('菲麦联邦','瓦伦提亚','塔苏弥')]:
  ev(f"country('{bloc}')")
  assert ev(f"""paper.querySelector('[data-n="{yes}"]')!==null&&paper.querySelector('[data-n="{no}"]')===null""")
 # 谢川仅有海岛，江南其他县均归玉。检查每个时间点，含战线中间帧。
 assert ev("""()=>steps.filter(t=>t>=islandStart&&t<=59510).every(t=>{
  const m=mapState(t)
  return alive('洪朝',t)&&m[islandId].n==='洪朝'&&m.filter(x=>x.n==='洪朝').length===1
   &&m.every((x,i)=>i===islandId||P[i][5]!==43||x.n==='玉朝')
 })""")
 ev("go(57510,true);country('洪朝')")
 assert ev("T===57510&&place===islandId&&paper.textContent.includes('谢川县')")
 for t,n,expected in [(57505,'洪朝',['日主 · 岗临','月主 · 兰霁']),(57506,'洪朝',['皇帝 · 岗临']),(57806,'洪朝',['皇帝 · 岗朴']),(59510,'洪朝',['皇帝 · 岗苇']),(59510,'大洪西帝国',['日主 · 岗骏','月主 · 兰芮'])]:
  ev(f"go({t},true);country('{n}')")
  assert ev("Array.from(paper.querySelectorAll('.reg')).filter(b=>b.style.color==='var(--red)').map(b=>b.firstChild.textContent)")==expected
 ev("go(59510,true)")
 assert ev("""()=>{let prev=mapState(58404)
 return [49,50,51].every(i=>S[i].n==='天程王国')&&S[153].n==='鎏金国'
 &&S.every((x,i)=>(prev[i].n==='西拜奥勒基')===['上西拜','下西拜'].includes(x.n))
 &&S[2].n==='上西拜'&&S[7].n==='下西拜'&&labels.some(l=>l[1]===islandId)
 &&events.filter(e=>e.t>57210&&e.t<=59510&&e.title.endsWith('起义')).length===9}""")
 # 归巢前，三个冒姓者与在岛上的岗苇同时在位。
 ev("go(59605,true)")
 assert ev("""['洪朝','大洪西帝国','灵山洪朝','江南洪朝','蜀川洪朝'].every(n=>labels.some(l=>S[l[1]].n===n))""")
 ev("country('洪朝')")
 assert ev("Array.from(paper.querySelectorAll('.reg')).filter(b=>b.style.color==='var(--red)').map(b=>b.firstChild.textContent)")==['皇帝 · 岗苇','灵山洪朝 · 岗沅','江南洪朝 · 岗济','蜀川洪朝 · 岗骁']
 p.click('[data-court="蜀川洪朝"]')
 assert ev("T===59605&&selected==='蜀川洪朝'&&S[place].n===selected")
 assert ev("""()=>steps.filter(t=>t>=59600&&t<islandReturn).every(t=>mapState(t)[islandId].n==='洪朝')
 &&events.every(e=>e.s.every(a=>!a.v||e.s.some(b=>b.n===a.v)))""")
 ev("go(59803,true)")
 assert ev("S[35].n==='南玉朝'&&S[13].n==='北玉朝'&&S.filter(a=>a.v==='北玉朝').length>0")
 ev("go(59911,true)")
 assert ev("['白毡台','勒回'].every(n=>S[P.findIndex(p=>p[0]===n)].n==='东赫勒迦汗国')&&records['江南洪朝'].end===59908")
 ev("go(60007,true)")
 assert ev("S[islandId].n==='洪朝'&&S[222].n==='灵山洪朝'&&records['蜀川洪朝'].end===60007")
 for t,who in [(60104,'岗苇'),(60106,'岗原'),(60203,'岗肃'),(60302,'岗简')]:
  ev(f"go({t},true);country('洪朝')")
  assert ev("Array.from(paper.querySelectorAll('.reg')).filter(b=>b.style.color==='var(--red)').map(b=>b.firstChild.textContent)")==['皇帝 · '+who]
 ev("go(60310,true)")
 assert ev("""records['洪朝'].end===60310&&records['歙朝'].start===60310&&S[islandId].n==='歙朝'
 &&S.every((a,i)=>(a.n==='歙朝')===(P[i][5]>=39&&P[i][5]<=48))
 &&S[35].n==='南玉朝'&&S[51].n==='天程王国'&&S[153].n==='鎏金国'
 &&S.every(a=>!['瓦伦提亚','贝尔蒙特','奥斯维尔','洪朝','玉朝'].includes(a.n))""")
 ev("country('斡岚国')")
 assert ev("paper.querySelectorAll('.reg').length>=5&&paper.querySelector('[data-king=\"50703\"]').innerText.includes('531年7月')")
 assert ev("""()=>Object.keys(reigns).every(n=>{
  const d=document.createElement('div');d.innerHTML=dynasty(n)
  return [...d.querySelectorAll('.reg')].every(b=>{
   const [a,z]=b.lastChild.textContent.match(/[0-9]+(?=年)/g).map(Number)
   return z>=a&&(z-a<40||['安佩尔','轩辕御垒（桑尼尔）','萨迦兰','月主 · 兰弥珂','日主 · 岗烈','乌延朔','月主 · 兰泓'].includes(b.firstChild.textContent))
  })
 })""")
 assert ev("""()=>{let k=[[50703,'兀迭']],v=extendReigns('斡岚国',k,60310)
 const west=extendReigns('大洪西帝国',[[58702,'岗骏'],[59406,'兰芮']],67010)
 return ['兰','岗'].every(f=>west.filter(([,name])=>name.startsWith(f)).length>=3)
 &&v.length>=4&&v.every(([t,n],i)=>n===extendReigns('斡岚国',k,65010)[i][1])
 &&extendReigns(bonan,[[57202,'苏提兰']],60310).length===11}""")
 for width in [1370,390,320]:
  p.set_viewport_size({'width':width,'height':820})
  p.wait_for_timeout(150)
  ev("magnify(1.45);X-=12;draw()")
  view=ev("[X,Y,scale,T,labelFlags]")
  p.click('#pureMap')
  assert ev("""()=>document.body.classList.contains('pure')&&W===innerWidth&&H===innerHeight&&
   [...document.querySelectorAll('aside,header,footer,#map>:not(canvas):not(#pureMap)')].every(n=>!n.getClientRects().length)""")
  assert ev("[X,Y,scale,T,labelFlags]")==view
  if width==390:p.keyboard.press('Escape')
  else:p.click('#pureMap')
  assert ev("[X,Y,scale,T,labelFlags]")==view and p.locator('aside').is_visible()
 assert ev("""()=>{
  const at=n=>S[P.findIndex(p=>p[0]===n)], count=()=>new Set(S.filter((a,i)=>[56,57,58].includes(P[i][5])).map(a=>a.n)).size
  go(61609,true)
  if(count()!==9||at('东汐').occ!=='歙朝')return false
  go(61707,true)
  if(count()!==8||records['汐诺'].end!==61704)return false
  go(61903,true)
  if(!['乌犁斯坦','英泽斯坦','沃莘斯坦','鎏靳斯坦'].every((n,j)=>S.every((a,i)=>P[i][5]!==13+j||a.n===n)))return false
  go(62702,true)
  if(at('鸣峡').occ!=='菲塞斯')return false
  go(62709,true)
  if(at('鸣峡').occ||at('鸣峡').v!=='歙朝'||at('鸣峡').fed)return false
  go(64410,true)
  return count()===7&&at('锡鹿').n==='汀格黎'&&at('麦斯').n==='麦斯'
   &&['砂阙','彻泉','赭泽','沙彻'].every(n=>at(n).fed===bonan&&!at(n).occ)
   &&['西原','匈丽','鼎革'].every(n=>at(n).n==='昆里神圣帝国')
   &&S.every((a,i)=>P[i][5]!==37||a.v==='徽朝'&&!a.fed)
   &&S.every((a,i)=>(a.n==='徽朝')===([39,40,41,42,43,44,45,46,47,48,55].includes(P[i][5])))
   &&reigns['歙朝'].length===16&&records['歙朝'].end===64410&&dynasty('徽朝').includes('澜绍衡')
 }""")
 # County sovereignty must survive non-sequential seeks, including a lost seat.
 assert ev("""()=>{
  const id=n=>P.findIndex(p=>p[0]===n), at=n=>S[id(n)]
  const cities='西原 白坳 罗岑 历原 麦库 匈丽 长蒲 车岭 鼎革 铎原 左戍 卜沙台'.split(' ')
  const lords='大蜀 闰 北蜀 狄 汉 镇南 燕 芜凉 北凉 后宁 南凉 殷 春 后蜀 弗 广南 唐'.split(' ')
  const count=n=>S.filter(a=>a.n===n).length
  go(65004,true)
  if(records['昆里神圣帝国'].end!==65004||!cities.every(n=>at(n).n===n&&!at(n).v&&!at(n).fed))return false
  go(65304,true)
  if(!cities.every(n=>['长蒲','麦库','罗岑'].includes(n)?at(n).fed===federation:at(n).v==='徽朝'))return false
  go(66106,true)
  if(!['鸣礁','东汐','新信'].every(n=>at(n).n==='黑帆共和国'))return false
  go(69502,true)
  if(count('芜凉')!==3||at('梯田').n!=='北凉'||!lords.every(n=>count(n)&&alive(n,T)))return false
  go(69609,true)
  if(at('盐廪').n!=='闰'||count('后宁')!==4||!alive('后宁',T)||records['后宁'].end!==69702)return false
  go(69902,true)
  if(at('邢苑').n!=='北蜀'||at('邢苑').occ||at('邢关县').occ!=='大蜀')return false
  go(70010,true)
  const end=JSON.stringify(S)
  go(64410,true)
  if(!counties[id('谢湾')].every(i=>S[i].n==='徽朝'))return false
  go(70010,true)
  return JSON.stringify(S)===end&&count('彧朝')===5&&reigns['徽朝'].length===15&&records['徽朝'].end===70010
   &&['谢湾','谢渚县','谢塘县','谢泉县','谢川县'].every(n=>at(n).n==='彧朝')
   &&at('谢关县').n==='闰'&&at('谢阴县').n==='春'&&at('谢阳县').n==='春'&&at('谢渡县').n==='唐'
   &&at('山渚县').n==='大蜀'&&at('流山').n==='后蜀'&&at('雨渚县').n==='唐'&&at('雨山').n==='南凉'
   &&lords.filter(n=>count(n)&&alive(n,T)).length===13&&['后宁','弗','北蜀','芜凉'].every(n=>!alive(n,T)&&!count(n))
   &&cities.every(n=>!at(n).v)&&!at('雷谷').fed&&!at('雷谷').v&&at('雷谷').n==='雷谷国'
   &&['卡姆河口','安摩罗'].every(n=>at(n).n==='赫牙汗国')&&at('卡姆斯瑞').n==='下西拜'
   &&new Set(S.filter((_,i)=>[56,57,58].includes(P[i][5])).map(a=>a.n)).size===5
   &&S.slice(0,baseCount).filter(a=>a.n==='纳温赫提亚').length===9
   &&at('达斯温').occ==='东赫勒迦汗国'&&S.every((a,i)=>!a.occ||parentId[i]===id('达斯温'))
   &&events.filter(e=>e.local).every(e=>countyEdges.every(([i,j])=>code(e.s[i])===code(e.s[j])||colors[code(e.s[i])]!==colors[code(e.s[j])]))
 }""")
 assert ev("""()=>{
  let original=mapState(70010),land=original.map((a,i)=>'大蜀 后蜀 狄 闰 北凉 殷 汉 镇南 燕 广南 春 唐 南凉 彧朝'.split(' ').includes(a.n)?i:-1).filter(i=>i>=0)
  const last=mapState(70310)
  for(let i of land){
   const a=last[i]
   if(a.occ||a.v||a.fed||a.n!==({'流泉县':'车岭','竹港县':'鼎革'}[P[i][0]]||'彧朝'))throw Error(P[i][0]+JSON.stringify(a))
  }
  const members=(t,n)=>[...new Set(mapState(t).filter(a=>a.fed===n).map(a=>a.n))].sort().join()
  for(const e of events.filter(e=>e.t>70010)){
   const nations=new Set(e.s.map(a=>a.n))
   if(e.s.some(a=>a.v&&!nations.has(a.v)))throw Error(e.title)
  }
  const west=last.filter((a,i)=>original[i].n==='维勒安')
  if(west.length!==63||!west.every(a=>a.fed==='菲麦联邦')||new Set(west.map(a=>a.n)).size!==2)return false
  for(const n of ['赫梅兰缇','卑里萨恩','牟拉维迦','乌迦摩罗']){
   const i=last.findIndex(a=>a.n===n)
   if(i<0||unionOf(original[i],70010)||unionOf(mapState(70100)[i],70100)!=='防南同盟'||unionOf(last[i],70310)!=='防南同盟'||last[i].fed)return false
  }
  if(unionOf(last.find(a=>a.n==='纳温赫提亚'),70310))return false
  go(70107,true);country('远东联邦')
  if(!paper.textContent.includes('自治成员'))return false
  country('乌迦摩罗')
  if(!paper.textContent.includes('防南同盟'))return false
  go(70310,true);tab='feed';panel()
  return members(70101,'远东联邦')===['春','唐','彧朝'].sort().join()&&!members(70301,'远东联邦')
   &&records['两秦联邦'].end===70109&&records['南渡联邦'].end===70201
   &&['夏朝','宋朝','齐朝','梁朝','陈朝'].every((n,i)=>records[n].end===[70206,70210,70306,70308,70310][i])
 }""")
 ev("go(70308,true)")
 p.select_option('#speed','110')
 p.click('#play')
 p.click('#pureMap')
 p.wait_for_function('T===70310&&!timer',timeout=10000)
 p.click('#pureMap')
 assert ev("""()=>ages.every(([y,name,desc])=>{
  go(y*100,true)
  return !!desc&&paper.textContent.includes(name)&&paper.textContent.includes(desc)&&!paper.textContent.includes('undefined')
 })""")
 print('passed',errors)
 assert not errors
 b.close()
