
const tag=(n,i=-1)=>'<button class="tag" data-n="'+n+'" data-i="'+i+'"><i class="dot" style="background:'+colors[n]+'"></i>'+n+'</button>',evButton=e=>'<button class="event '+(e.t===T?'sel':'')+'" data-t="'+e.t+'"><em>'+date(e.t)+'</em><b>'+e.title+'　›</b><p>'+e.body+'</p></button>'
Object.assign(bio,{
 洪朝:'457年，兰朵珂与岗臂在广阳共同称帝。两人各有家室，两系分别传位。女帝主政、戒日帝主军，东取岭田后用五年先灭沌、再灭混，收复联邦四处直辖地。465年月主兰朵珂征服天和，伤重去世，侄儿兰弥珂继位。472年日主岗臂病逝，子岗烈继位。双帝北取四港、西抵砂阙，512年困守石滩。538年陆怀朔在蜀拥立兰昭、岗宁，军政归相府，洪朝进入荆楚时期。西征菲塞斯后，陆怀朔在撤军时遇刺。559年双帝东迁，进入江南时期。裴绪据江南、谢湾与江阴渡，三岛各掌水军，金涌岬遥奉正朔。575年兰霁被俘遇害，江南月府绝嗣。岗临率残军渡海至谢川县，皇室与岛民同耕共渔，洪朝进入密岛时期。596年灵山、江南、蜀川各立一帝，三人均冒姓岗。601年岗苇归巢，复位前遇害。萧宝新又立三位同姓异宗者，603年废帝。三廷按称帝先后合计，西洪另列。',
 波南共荣联邦:'563年塔苏弥、瑟迦纳、提萨尔为抵御昆里与菲麦而缔约。港口出船，山地供粮，三方轮流主持军议。608年起联军转入攻势，提萨尔先后取得砂阙、彻泉、赭泽与沙彻。',
 瓦伦提亚:'奥德里克受封蜀川六地，依靠蜀仓与栈道供养联邦东军。',
 奥斯维尔:'梅尔文接管怀楚旧境，辖荆楚和泽关，守卫联邦东部水道。',
 贝尔蒙特:'雷蒙德受封广阳与竹门，以矿税供军，旧日两教起兵地同归一邦。',
 玉朝:'513年乌延钧在赤炉称帝，东灭莘达、靳罗。与菲麦联邦攻洪后，两军为四台税权交兵。532年尽得中原和珂地，北以大汗统部落，南以皇帝治郡县。552年乘洪军西征渡海，先取碣岛与氐，继取闽、南疆和广陵。575年攻下江南，误认岗临溺亡，撤回追兵。598年南征统帅乌延绍兵败自立，玉朝分为南北。',
 大洪西帝国:'539年兰弥珂、岗烈在石滩另立一国，以沃谷为粮源。两帝共用旧印，独立加入菲麦联邦，国祚与蜀地洪朝分计。江南兰氏绝嗣后，西洪兰氏旁支仍与岗氏共治。',
 拜月教:'嫀朝海岛贵族之女兰朵珂流亡广阳，曾为艺妓。她联络商人、文士赈灾，建立民族光复团体拜月教。与戒日教争夺正统失败后获礼遇，双方共建洪朝。',
 戒日教:'矿工之子岗臂为养家打拳。竹门矿难后率矿工起义，主张光复信竞。攻入广阳后与兰朵珂议和，成为洪朝戒日帝。两教都不以宗教立教。',
 赫勒迦汗国:'牧民兀尔浑统一西拜郊外诸部，转攻东拜，继灭阿泽缇，进逼麦斯。征服和治理同样残暴。大汗死后诸子分地，三汗并立。',
 西赫勒迦汗国:'长子阿勒罕守故地，兼领北山军府。东拜旧军复国失败。',
 北赫勒迦汗国:'次子穆赤控制紫金、伊摩尔和坎达尼。476年汗庭瓦解，三部各自建国。',
 东赫勒迦汗国:'幼子塔尔钦领概英及麦斯占区。联邦反攻后，仍在达斯温驻军。',
 北骇斯特瑞:'北方贵族与陆军在般悔拥立皇长子托兰，扼守粮道。',
 南骇斯特瑞:'皇次子维沙得到船主与海军拥护，掌握旧都与南岸航线。',
 混朝:'北英铁奴拥立贺兰朔，以元阳为都。田赋归混廷征收，北庭握有军符，控制北方驿道。',
 沌朝:'陆衡受菲麦联邦扶立，治珂西城。辖中原新地、十二邑与闽港，联邦总督四地另行纳税。',
 瞿朝:'方承安在岭田即位，初掌民政。443年以承认北方和中原的割让换回军权和税关，方怀远吞并陵浦后被菲麦联邦杀害。继位诸帝受制于外使与宫变，末帝方宁开城降洪，历十一帝而亡。',
 灵山洪朝:'玉军军官萧宝新起兵灵山，强令粮吏许沅冒姓称帝。先并江南、再吞蜀川，601年迎回岗苇。三廷君主并入洪朝总世系。',
 江南洪朝:'江南船户拥立陶济，改姓岗。收复闽港与岭田后，与灵山争夺渡口，599年亡。',
 蜀川洪朝:'蜀川背夫奉驿卒杜骁为帝，冒姓岗。驱逐瓦伦提亚，后被萧宝新从氐地迂回击败。',
 北玉朝:'乌延朔留守北廷，遣兵南讨乌延绍。东赫勒迦乘虚东进，北玉失去白毡台和勒回。618年再割洛绒、骆鹄，次年分裂为四国。',
 南玉朝:'乌延绍南征兵败，拒绝回朝受审，在中原称帝。北守元阳，南以碣岛为海上据点。',
 歙朝:'萧宝新以玉朝军官起兵灵山，借洪朝旧号兼并南方各军。601年秘密毒杀归来的密岛皇族，603年废岗简，定都灵山。东取汐诺，西援雷谷，稻米、织造与海贸俱盛。十六帝后，萧怀瑾被迫禅位。',
 徽朝:'澜绍衡早年率歙军征服汐诺，复援雷谷。受命托孤后渐掌兵财，644年迫萧怀瑾禅位，定都灵山，沿用海关旧契。海贸衰退后，田赋与借款一度支撑朝廷，随后各镇截留钱粮。700年澜应初在谢湾禅位。',
 彧朝:'彧崇掌禁军转饷，密送徽帝至谢湾，欲借帝命调兵。诸镇拒诏，700年逼帝禅位。建国时仅有谢湾市区及谢渚、谢塘、谢泉、谢川四县。立新法、编新军，与春唐结远东联邦。703年三国合籍，西进灭陈，流泉、竹港仍为西邻所据。',
 黑帆共和国:'徽、南玉、天程三国海盗合取汐诺，各船队推举船长组成议会，每四年选举一位统领。黑帆是各船公认的通行标志。',
 乌犁斯坦:'北玉西营退入乌犁岭后，赤炉军拥立乌延赫，收编旧骑，以赤炉为都。',
 英泽斯坦:'北英诸寨共立迦木黎，建都英泽，以山林所产换取战马。',
 沃莘斯坦:'参申诸仓推苏勒温为君，建都沃莘，开市通粮，春日贷种。',
 鎏靳斯坦:'北玉东部港镇推举靳海阔，定都靳台，沿海盐船往来诸国。',
 天程王国:'575年三岛旧族拥立天和王室后裔沈望潮，定都天政。三镇各留船队，港税合一。',
 鎏金国:'金涌岬驻军后裔与当地各族通婚共居，575年共推岑阿勒为王，后以同灶之家合编户籍。',
 上西拜:'584年塞维安亲授长子维勒昂北境印玺，辖旧都与牧地，沿用《拜奥法典》。',
 下西拜:'584年次子安瑟尔受封南部港城，治卡姆斯瑞。南北分庭后仍互认债契。',
 天和王国:'天行、天健、天政三岛贵族开港后共推沈清和，废除祭司统军制，独立通商。465年沈清和开城，三岛归洪。',
 昆里神圣帝国:'萨迦兰以均泉军起兵，分庙田、除祭司特权，同时保留皇室庄园和世袭制。历铎、昆里、铎伽由此统一。洪军攻陷匈丽后帝廷迁往西原，一度仅辖四地。519年收复故地，并得沙彻与砂阙。后败于波南，失去砂阙、彻泉、赭泽、沙彻。至644年匈丽、鼎革已不听调遣，650年分裂为十二座城邦。',
 爨朝:'安佩尔凭借四座东城和弥津的互质协定守住珂东。让拉尔在七国进攻中战死，斯姆拉佩提依托弥国维持流亡王廷，最终败于佩拉姆。',
 昕朝:'穆佩拉穆齐把西部联盟改为世袭王朝。六王拒服，直到佩拉姆收兵权、灭爨廷才完成统一。四代承平之后，桑尼尔经祖湖两败、奕林反胜，在洛谷结束昕朝。',
 辕朝:'桑尼尔自号轩辕御垒，首称皇帝。辕军西取徽庄、北定元阳、南破碣族。太阳帝死后，世族先后拥立两名幼帝，霓族与球族合兵夺取珂西城。',
 霓朝:'靠石料商路兴起的霓族借球族之兵灭辕，旋即吞并盟友。丢失元阳后，争位内战耗尽兵力，佢珂起义军攻破王城。二十四年间共历八帝。',
 渠朝:'徐悟性以起义军建立第三王朝，立史官、颁新历，保留庄园奴隶制。南征和朝贡把势力推至南疆。碣岛再起义后，废奴与复奴之争摧毁朝廷，徐闻子向慕容云海交权。',
 隆朝:'慕容云海起于故秦，以耕农制重建赋税。疾灵大疫使南方分裂，历代南征终使三岛、蜀川和西部三城进入隆朝势力范围。姑侄之变后王权衰微，菲麦收复三地，影秦教军攻陷珂都。慕容疑南走碣堡。408年议和后孤堡又守十六年，424年东线舰队断绝海运，隆亡。',
 嫀朝:'阳幽子统合三岛教团和南方农军，凭快船控制沿海，在闽定都。隆境人口向南迁移后，嫀军水陆合击珂都，继取徽庄、故秦和灵山。两次嫀教战争先后折损北军和西军。431年退往三岛，教团加税激起内乱，443年贵族开港，王室覆亡。',
 菲麦联邦:'麦斯、菲麦与菲塞斯以共同信仰和河运法庭为基础组成自治联邦，西达勒元、南抵大宛。拜奥勒基东征时联邦被迫集中西线，丢失绍、百足、雷谷。勒元解围后，联邦重返东方。411年领有四处直辖地，430年扶植沌朝，459年失去四地。532年放弃中原与珂地，539年接纳大洪西帝国。西征军撤退后，议会收复菲塞斯，越栈攻蜀，另立三个成员。',
 北英铁奴:'铁勒温吸纳英弥尔林场和军镇，建立北岭强权。徽庄战败后丢失元阳，向西又受到草原三部牵制。嫀军北上时，北英铁奴重返元阳，兼并洛绒、骆鹄，接受边部贡马，随后扶植混朝。',
 拜奥勒基:'前286年曾短暂击败西洋联军。七港税制使王廷重建舰队，先后兼并南北海岸与山地矿区。东征军攻陷勒元，却因疫病、断粮和港口反叛而败退。海港和山地各立一帝。',
 希牟拉:'凭高地林场控制造船木料，希牟拉先后征服北岸与南岬，统一非岛。大喷发后的征粮引发内战，王室退守米亚泽，最终失去最后的山地据点。',
 骇斯特瑞:'南岸船队经历高地征服和百余年割据。王族借改道盐船征收港税，收复南岸、攻下中央林地，再取般悔，完成非岛第二次统一。',
 塔苏弥:'三座古盐邑多次为盐赋起兵。泉誓祭王以井泉公用和驿道赈济为号召，统一西南。释经权之争令沿岸教团相继自立，帝国最终退回盐湾。'
})
let zone=''
const sections={'':'全球',中:'信竞及周边',西:'西方',东:'东南',南:'西南',北:'北方'}
$('zones').innerHTML=Object.entries(sections).map(([z,n])=>'<button data-zone="'+z+'">'+n+'</button>').join('')
$('zones').onclick=e=>{if(e.target.dataset.zone!=null){zone=e.target.dataset.zone;panel()}}
// 显式世系优先。只续排末位之后的空白，按政权名和登基年固定后继者。
const dynCache={}
const hongCourts={岗沅:'灵山洪朝',岗济:'江南洪朝',岗骁:'蜀川洪朝'}
function extendReigns(n,entries,stop){
 const list=entries.slice()
 if(n==='洪朝'||!list.length)return list
 if(n==='大洪西帝国'){
  return ['兰','岗'].flatMap(family=>extendLine(n,list.filter(([,name])=>name.startsWith(family)),stop,family)).sort((a,b)=>a[0]-b[0])
 }
 return extendLine(n,list,stop)
}
function extendLine(n,list,stop,family=''){
 if(!list.length)return list
 const root=P[[...records[n].places][0]][5]
 const syll=Array.from(root>=56&&root<=58?'赫摩诺兰纳珂塔迦安温珀希泽汀萨姆':root>=11&&root<=18?'迭乌朔牙忽赫黎阿麓温昂祁里瓦罗兀':root<=28?'安瑟勒奥里弥拉迦苏达温萨尔维罗缇':'景承昭元文清远怀廷安定川临谦衡宁')
 const seed=Array.from(n+family).reduce((k,c)=>(k*31+c.charCodeAt(0))>>>0,17)
 const used=new Set(list.map(x=>x[1]))
 let [t,last]=list.at(-1)
 const entriesStart=t
 // 史文明确在任的君主不提前换人。两联邦按各自轮值制度处理。
 let anchor=t
 if(!n.endsWith('联邦'))for(const e of records[n].events)
  if(e.t>t&&e.t<=stop&&e.body.includes(last))anchor=e.t
 for(let j=0;;j++){
  const k=(seed+year(t)*317+j*911)>>>0
  const term=n==='黑帆共和国'?4:n===bonan?3:n===federation?12:19+k%13
  t=time(year(t)+term,t%100)
  if(t<=anchor)t=time(year(anchor)+1,t%100)
  if(t>=stop)break
  let name
  if(n===bonan)name=['纳摩','伊萨','苏提兰'][(j+Math.floor((entriesStart-57202)/300))%3]
  else{
   let v=k
   do{
    name=(family||(root>=29&&root<56?last[0]:syll[v%16]))+syll[(v>>>4)%16]+syll[(v>>>8)%16]
    v+=17
   }while(used.has(name))
  }
  used.add(name);list.push([t,name])
 }
 return list
}
const southPact=['赫梅兰缇','卑里萨恩','牟拉维迦','乌迦摩罗']
function dynasty(n){
 if(dynCache[n])return dynCache[n]
 let r=records[n]
 if(reigns[n]){
  let kings=reigns[n].map(s=>{let [,y,m,name]=s.match(/^(\d+)(?:\.(\d+))?(.+)$/);return [time(+y,+m||0),name]})
  kings=extendReigns(n,kings,r.end||steps.at(-1)+1)
  return '<details open><summary>'+(n.endsWith('联邦')?'历任联席首领':n.endsWith('义军')?'历任首领':'统治者世系')+' · '+kings.length+'</summary>'+kings.map(([t,person],i)=>{
  const office=['洪朝','大洪西帝国'].includes(n)?(person.startsWith('兰')?'月主':'日主'):null
  let end=kings.find(([next,name])=>next>t&&(!office||name[0]===person[0]))?.[0]||r.end||steps.at(-1)
  if(n==='洪朝'&&office==='月主')end=Math.min(end,moonEnd)
  const court=n==='洪朝'&&hongCourts[person]
  if(court)end=records[court].end
  if(n==='洪朝'&&person==='岗苇')end=60106
  if(office){
   const single=n==='洪朝'&&office==='日主'&&(t>=moonEnd||T>=moonEnd&&end>moonEnd)
   person=(court|| (single?'皇帝':office))+' · '+person
  }
  return '<button class="reg" data-court="'+(court||'')+'" data-king="'+Math.max(t,r.start)+'" style="width:100%;text-align:left;gap:8px;color:'+(T>=t&&(T<end||!r.end&&T===steps.at(-1)&&end===T)?'var(--red)':'inherit')+'"><span>'+person+'</span><small>'+date(Math.max(t,r.start))+' — '+date(end)+(end===steps.at(-1)&&!r.end?'（卷末在位）':'')+'</small></button>'}).join('')+'</details>'
 }
 let start=year(r.start),end=r.end?Math.max(start,year(r.end)-(r.end%100?0:1)):703,pre=/队|群|部/.test(n),all=[]
 const pool=Array.from('旻卓黎曜安罗烈渠河仓羽南夷楚昆沙温诺格弥苍舟丘泽桐辰云青穆仲微弘洛仪原陆宁平玄靖司灵伏晏纪弦辛野怀元熙昭丰长朔岩陶景临典初渊铜海谷枢芒柏赤桑井鹿川泉'),seed=Object.keys(records).indexOf(n)+1
 for(let [a,b] of [...(r.gaps||[]),[null,null]]){
 let stop=a?Math.max(start,year(a)-(a%100?0:1)):end;if(start===0)start=1;if(stop===0)stop=-1
 for(let y=start,j=0;y<=stop;){
 let l=Math.min(stop,y+18+(seed*17+j*13)%20);if(stop-l<10)l=stop;if(l===0)l=-1
 let k=seed*113+j*337+(y+5500)*5,person=n=='爨朝'?'安佩尔':n=='青苇盟'&&l==stop?'佚名王':pool[k%pool.length]+pool[Math.floor(k/pool.length)%pool.length]
 let loc=[...r.places][0],root=P[loc][5]
 if(root<=28||root===35||root===44||root>=49&&root<59){
 let syll=(root>=56?'珀 罕 赫 迦 诺 姆 牟 摩 芮 达 洛 希 斐 纳 乌 珂':root>=11&&root<19?'迭 乌 朔 牙 忽 赫 黎 阿 麓 温 昂 祁 里 瓦 罗 兀':root>=19&&root<=28?'阿 瑟 施 里 弥 拉 迦 苏 达 温 萨 尔 罕 麦 罗 缇':'奥 拜 勒 纳 伊 泰 孜 安 菲 维 梅 罗 斯 希 赫 塔').split(' ')
 person=syll[k%16]+syll[(k>>>4)%16]+syll[(k>>>8)%16]+(k%4?'':'恩')
 }
 all.push('<div class="reg"><span>'+person+'</span><small>'+date(time(y))+(l==y?'':' — '+date(time(l)))+'</small></div>')
 y=l+1;if(y===0)y=1;j++
 }
 if(b)start=year(b)
 }
 return dynCache[n]='<details open><summary>'+(pre?'历任首领':n.endsWith('盟')?'历任盟主':'历代统治者')+' · '+all.length+'</summary>'+all.join('')+'</details>'
}
function panel(){
 for(let n of ['feed','country','directory'])$(n).classList.toggle('active',n===tab)
 $('zones').hidden=tab!=='feed'
 for(let b of $('zones').children)b.classList.toggle('active',b.dataset.zone===zone)
 let filtered=zone?events.filter(e=>e.zone.includes(zone)):events
 let html='',p=phase(T),phaseName=ages[p][1],i=indexAt(T),curr=filtered.filter(e=>year(e.t)===year(T))
 if(tab==='feed'){
 const desc=ages[p][2]
 html='<div class="kicker">'+sections[zone]+'　/　'+(p<5?'史前诸时代':p<10?'战国时代':p<12?'酋邦时代':'古典时代')+'</div><h2>'+phaseName+(p<5?'时代':p<10?'之争':p===16?'对峙':'')+'</h2><small>'+desc+'</small>'
 if(curr.length)html+='<h3 style="margin-top:16px;font-size:15px">全年大事 · '+curr.length+' 件</h3>'+curr.map(evButton).join('')
 if(!curr.length)html+='<p class="kicker" style="margin-top:14px">本年无相关大事</p>'
 let near=filtered.filter(e=>!curr.includes(e)).sort((a,b)=>Math.abs(a.t-T)-Math.abs(b.t-T)).slice(0,6).sort((a,b)=>a.t-b.t)
 html+='<div class="kicker" style="margin-top:24px">相邻年代　/　按时间排列</div>'+near.map(evButton).join('')
 }else if(tab==='country'){
 let n=selected,r=records[n]
 if(!r)html='<h2>选择一个政权</h2><p>点选地图上的领土或国名，查看兴亡、统治者与辖区。</p><button class="tag" id="find">浏览国名索引</button>'
 else{
 let ids=areas.filter(i=>S[i].n===n||S[i].occ===n||S[i].fed===n),a=S[place]||{},sub=S.find(x=>x.n==n)?.v
 html='<div class="kicker">'+date(r.start)+' — '+(r.end?date(r.end)+'退出版图':'公元703年 · 卷末')+'</div><h2><i class="dot" style="background:'+colors[n]+'"></i>'+n+'</h2>'
 if(n.endsWith('联邦'))html+='<h3>自治成员</h3><p>'+(n===bonan?'共议防务，分担粮饷，各自保留内政与世系。':'共同外交，各自保有军队、统治者和法律。')+'</p>'+[...new Set(S.filter(x=>x.fed===n).map(x=>x.n))].map(x=>tag(x)).join('')
 if(S.some(x=>x.n===n&&x.fed))html+='<p>自治成员 · '+tag(S.find(x=>x.n===n&&x.fed).fed)+'</p>'
 if(a.occ)html+='<p>'+town(place)+' · 战时占领</p>原属'+tag(a.n,place)+'占领'+tag(a.occ,place)
 if(n===federation&&S.some(x=>x.n===n))html+='<h3>议会直属领地</h3><p>'+areas.filter(i=>i<baseCount&&S[i].n===n).map(town).join('、')+'。总督由议会任命，税入共同军库。</p>'
 if(T>=70100&&southPact.includes(n))html+='<h3>防南同盟</h3><p>共守山口，十日内出援。盟国各自执政。</p>'+southPact.filter(x=>x!==n).map(x=>tag(x)).join('')
 const military=S.find(x=>x.n===n)?.military
 if(military)html+='<p>财贸由'+tag(sub)+'掌管，军务与驻防由'+tag(military)+'掌管。瞿廷自理民政。</p>'
 else if(sub)html+='<p>宗主国 '+tag(sub)+'</p>'
 if(west.includes(n)&&T>=-6300&&T<12001)html+='<p>信竞联盟 · 西部七国</p>'
 html+='<h3>县与治所 · '+ids.length+'</h3>'+ids.map(i=>'<button class="tag" data-loc="'+i+'">'+town(i)+(i===place?' ◎':'')+(S[i].occ?' · 争夺中':'')+'</button>').join('')
 let subjects=[...new Set(S.filter(x=>x.v==n||x.military===n).map(x=>x.n))]
 if(subjects.length)html+='<p>附属政权</p>'+subjects.map(x=>tag(x)).join('')
 let keyEvents=r.events.filter(e=>e.ids.some(i=>r.places.has(i)))
 let lastEvent=keyEvents.at(-1),first=r.events.find(e=>e.t===r.start)||r.events[0]
 html+='<h3>兴亡纪略</h3><p>'+(bio[n]||first.body)+'</p>'+(lastEvent&&lastEvent!==first?'<p style="margin-top:9px">'+date(lastEvent.t)+'，'+lastEvent.body+'</p>':'')+dynasty(n)+'<h3 style="margin-top:20px">国事年表</h3>'+r.events.map(evButton).join('')
 }
 }else{
 html='<h2>国名索引</h2><small>本卷共 '+Object.keys(records).length+' 个政权与联盟 · 点击定位</small><input id="query" placeholder="查国名、城市或统治者" aria-label="检索国名"><div id="results"></div>'
 }
 paper.innerHTML=html;paper.scrollTop=0
 const currentEvent=paper.querySelector('.sel')
 if(tab==='feed'&&currentEvent){
  const top=currentEvent.getBoundingClientRect().top-paper.getBoundingClientRect().top
  const room=Math.max(0,paper.clientHeight-currentEvent.offsetHeight-16)
  paper.scrollTop=Math.max(0,top-Math.min(110,room))
 }
 if(tab=='directory'){
 let list=Object.keys(records).sort((a,b)=>+alive(b,T)-+alive(a,T)||records[a].start-records[b].start)
 let paint=()=>{$('results').innerHTML=list.filter(n=>!$('query').value||[n,n==='洪朝'?'密岛洪朝':'',...[...records[n].places].map(i=>P[i][0]),dynasty(n).replace(/<[^>]*>/g,' '),...[...records[n].places].map(i=>({206:'碣堡',60:'珂西城',66:'佢珂',69:'珂'}[i]||''))].join(' ').includes($('query').value.trim())).map(n=>'<button class="list" data-n="'+n+'"><i class="dot" style="background:'+colors[n]+'"></i>'+n+'<small>'+(alive(n,T)?'在图中':date(records[n].start))+'</small></button>').join('')||'未找到相符记录'}
 $('query').oninput=paint;paint()
 }
 if($('find'))$('find').onclick=()=>$('directory').click()
}
function stop(){clearInterval(timer);timer=null;$('play').textContent='▶'}
function set(t,reset=false){
 let old=!!S?.[59].n,wideShift=(T>=20602)!=(t>=20602)||(T>=43100)!=(t>=43100);T=t;S=mapState(t)
 if(!steps.includes(t)){steps.push(t);steps.sort((a,b)=>a-b)}
 $('slider').max=steps.length-1;$('slider').value=steps.indexOf(t)
 $('stamp').textContent=date(t);$('jump').textContent=date(t)+' ⌄';$('era').textContent=ages[phase(t)][1]+(phase(t)<5?'时代':'')
 $('step').textContent=activeFronts(t).length?'战线推演 · '+activeFronts(t).length+' 路推进':year(t)<-494?'约 '+stride(year(t))+' 年一步 · 逢大事停靠':'逐年推进 · 大事按月'
 $('world').classList.toggle('active',mode==='world')
 if(reset||wideShift&&mode==='home'||old!=!!S[59].n)center();else draw();panel()
}
function go(t,reset=false){stop();selected='';place=-1;tab='feed';set(t,reset)}
function locate(i){if(i<0)return;X=P[i][1];Y=P[i][2];scale=Math.max(scale,Math.min(W,H)/(i===islandId?28:microId(i)?52:128));draw()}
function country(n,i=-1){
 stop();if(!alive(n,T)&&!S.some(a=>a.occ===n)){tab='feed';set(records[n].start,true)}
 selected=n;place=i>=0?i:S.findIndex(x=>x.n==n||x.fed===n);tab='country'
 if(n===federation){mode='world';set(T,true);X=335;Y=262;scale=Math.min(W/310,H/280);draw();return}
 if(i<0){mode=microId(place)||[29,30,31,32,33,34,35,36,37,38,39,40].includes(place)?'home':'world';set(T,true);locate(place)}
 else{draw();panel()}
}
paper.onclick=e=>{
 let b=e.target.closest('button');if(!b)return
 let d=b.dataset
 if(d.king){stop();if(d.court)selected=d.court;set(+d.king,true);place=S.findIndex(a=>a.n===selected||a.fed===selected);if(place>=0){locate(place);panel()}return}
 if(d.t){let E=events.find(z=>z.t==d.t);if(zone&&!E.zone.includes(zone))zone='';go(+d.t);let i=E.ids[0]??({'碣堡对峙':206,'姑侄之变':60,'渠人南航':51,'七港清债':2,'菲麦合祭':20,'五海大疫':30}[E.title])
 if(i!=null){let [x,y]=mapPoint(P[i][1],P[i][2]);if(x<25||y<45||x>W-25||y>H-40||microId(i)&&scale<3){mode=microId(i)?'home':'world';set(T,true);if(microId(i)||scale<.7)locate(i)}}
 }else if(d.n)country(d.n,Number(d.i??-1));else if(d.loc){place=+d.loc;locate(place);panel()}
}
$('world').onclick=()=>{mode='world';set(T,true)}
for(let n of ['country','feed','directory'])$(n).onclick=()=>{stop();tab=n;if(n!='country'){selected='';draw()}panel()}
$('indexBtn').onclick=()=>$('directory').click()
function move(k){let i=steps.indexOf(T)+k;if(i>=0&&i<steps.length){selected='';tab='feed';set(steps[i])}else stop()}
$('prev').onclick=()=>{stop();move(-1)};$('next').onclick=()=>{stop();move(1)};let scrub=0
$('slider').oninput=()=>{stop();if(!scrub)scrub=requestAnimationFrame(()=>{scrub=0;go(steps[$('slider').value])})}
$('slider').onchange=()=>{if(scrub){cancelAnimationFrame(scrub);scrub=0;go(steps[$('slider').value])}}
$('forth').onclick=()=>go(events.find(e=>e.t>T)?.t??events.at(-1).t)
function play(){if(timer)return stop();if(T==steps.at(-1))go(steps[0],true);$('play').textContent='Ⅱ';timer=setInterval(()=>move(1),+$('speed').value)}
$('play').onclick=play;$('speed').onchange=()=>{if(timer){stop();play()}}
$('jump').onclick=()=>{stop();$('num').max=year(T)>0?703:5276;$('num').value=Math.abs(year(T));$('bc').value=year(T)<0?-1:1;$('datebox').showModal()}
$('cancel').onclick=()=>$('datebox').close()
$('dateform').onsubmit=e=>{e.preventDefault();let y=$('bc').value<0?-$('num').value:+$('num').value;go(time(y),true);$('datebox').close()}
$('bc').onchange=()=>{$('num').max=+$('bc').value===1?703:5276;if(+$('bc').value===1&&+$('num').value>703)$('num').value=703}
$('fit').onclick=()=>{mode='home';set(T,true)}
function magnify(k,x=W/2,y=H/2){let s=Math.min(65,Math.max(Math.min(W/900,H/600)*.7,scale*k));X+=(x-W/2)*(1/scale-1/s);Y+=(y-H/2)*(1/scale-1/s);scale=s;queueDraw()}
$('plus').onclick=()=>magnify(1.4);$('minus').onclick=()=>magnify(.72)
const cv=$('cv'),tip=$('tip'),pts=new Map()
function hit(x,y){
 let gx=X+(x-W/2)/scale,gy=Y+(y-H/2)/scale
 let label=labels.find(([[a,b,l,r]])=>x>a&&x<l&&y>b&&y<r)
 let i=regionAt(gx,gy);return i==null?undefined:(label&&scale<4&&key(S[i])===key(S[label[1]])?label[1]:i)
}
let dragged=false,total=0
cv.onwheel=e=>{e.preventDefault();tip.hidden=true;magnify(Math.exp(-e.deltaY*.0013),e.offsetX,e.offsetY)}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);dragged=pts.size>1;total=0;tip.hidden=true}
function gap(){let [a,b]=pts.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
cv.onpointermove=e=>{
 let x=e.offsetX,y=e.offsetY,p=pts.get(e.pointerId)
 if(p){let dist=pts.size==2?gap():0;pts.set(e.pointerId,[x,y]);total+=Math.hypot(x-p[0],y-p[1]);if(total>5)dragged=true
 if(dist)magnify(gap()/dist,x,y);else if(dragged){X-=(x-p[0])/scale;Y-=(y-p[1])/scale;queueDraw()}return}
 let i=hit(x,y);tip.hidden=i==null;cv.style.cursor=i==null?'grab':'pointer'
 if(i!=null){let a=S[i];tip.hidden=!labelFlags.realm&&!labelFlags.place
 tip.textContent=[labelFlags.place&&town(i),labelFlags.realm&&(a.n||'未建政'),labelFlags.realm&&a.fed,labelFlags.realm&&T>=70100&&southPact.includes(a.n)&&"防南同盟",labelFlags.realm&&a.v&&(a.military?'财贸 ':'臣属 ')+a.v,labelFlags.realm&&a.military&&'驻军 '+a.military,labelFlags.realm&&a.occ&&a.occ+'占领'].filter(Boolean).join(' · ');tip.style.left=Math.max(0,Math.min(W-tip.offsetWidth-5,x+12))+'px';tip.style.top=Math.max(4,y-44)+'px'}
}
cv.onpointerleave=()=>tip.hidden=true
cv.onpointercancel=e=>pts.delete(e.pointerId)
cv.onpointerup=e=>{pts.delete(e.pointerId);if(dragged||document.body.classList.contains('pure'))return;let i=hit(e.offsetX,e.offsetY);if(i!=null&&S[i].n)country(key(S[i]),i);tip.hidden=true}
const pureButton=$('pureMap')
function togglePure(){
 const active=document.body.classList.toggle('pure')
 labelMenu.open=false
 tip.hidden=true
 pureButton.setAttribute('aria-pressed',String(active))
 pureButton.title=active?'恢复界面（Esc）':'纯地图'
 pureButton.setAttribute('aria-label',active?'恢复界面':'纯地图')
 layout(true)
}
pureButton.onclick=togglePure
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('pure'))togglePure()
})
relief.onload=draw
set(steps.at(-1),true);layout();new ResizeObserver(layout).observe(cv)

