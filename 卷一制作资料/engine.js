const $=s=>document.getElementById(s),ctx=$('cv').getContext('2d'),paper=$('paper'),ages=[
[-5276, '穹宰', '徽庄最早的猎场'],
[-4992, '乾识', '枝条围猎与林地迁徙'],
[-4028, '喀翼', '石器交换与河谷冲突'],
[-2563, '赫辛', '城邑兴起与三邑同盟'],
[-2198, '伏甘', '细石器与邦国扩张'],
[-494, '祖湖', '九十三国 · 五盟争水'],
[-410, '歼山', '四十七国 · 山道争夺'],
[-322, '奕林', '二十八国 · 平原兼并'],
[-215, '碧湖', '十三国 · 重返祖湖'],
[-104, '洛谷', '十二国 · 东西对峙'],
[1, '爨朝', '东部爨廷与西部七国'],
[120, '昕朝', '七王归一与太阳将起兵'],
[206, '辕朝', '太阳帝国的扩张'],
[272, '霓朝', '霓族政变与佢珂起义'],
[295, '渠朝', '南方经营与废奴之争'],
[372, '隆朝', '耕农新政与三岛战争'],
[396, '隆嫀', '影秦教兴起至碣堡停战'],
[408, '嫀教战争', '碣堡停战、两次西征与西北反攻'],
[431, '三朝', '混、沌、瞿并立与海上嫀廷'],
[443, '天和', '天和立国、瞿朝扩张与西方部族兴起'],
[447, '瞿末', '岭田弑君、割地与西方大战'],
[452, '两教起义', '广阳与竹门起义，两教争夺正统'],
[457, '洪朝北伐', '广阳双帝东征，先沌后混'],
[462, '洪朝统一', '渡禾决战与元阳陷落'],
[463, '三岛南征', '天和覆亡与幼主继位'],
[466, '两印共治', '岗臂辅政与三岛复耕'],
[472, '日月新政', '第二代双帝筹建远征军'],
[475, '东北海战', '三国割地与北汗三分'],
[485, '昆里战争', '昆里迁都与西原和约'],
[495, '盐道西征', '沙彻覆亡与砂阙驻军'],
[504, '洪朝极盛', '四方军费与广阳议征'],
[510, '联邦之役', '两路西进与联邦反击'],
[512, '洪朝西时期', '粮道断绝，双帝守孤城'],
[513, '玉朝东征', '北英铁奴建玉，东征莘达与靳罗'],
[519, '两强攻洪', '玉朝与菲麦合兵，洪军精锐尽失'],
[527, '玉菲争地', '四台税权之争与南北分治'],
[533, '蜀川三分', '陆怀朔兼并蜀川，氐与怀楚归附'],
[538, '洪朝荆楚时期', '兰昭、岗宁即位，军政归于相府'],
[539, '两洪并立', '蜀廷与石滩分奉两对日月双帝'],
[543, '两洪争统', '蜀廷征粮造舟，石滩倚联邦自守'],
[548, '西征菲塞斯', '洪军连破四城，兵止西洪界外'],
[552, '撤军兵变', '玉军南渡，陆怀朔遇刺，诸将争权'],
[555, '联邦入蜀', '栈原失陷，蜀廷屡易日月两主'],
[559, '洪朝江南时期', '双帝东迁，菲麦分封西方贵族'],
[563, '波南结盟', '西南三方互保，广阳再归菲麦'],
[567, '江南分镇', '诸镇共奉双帝，各掌兵船与关税'],
[573, '玉军渡江', '北英骑兵逼江，三岛拒援'],
[575, '江南陷落', '江南月府断绝，岗氏乘舟出湾'],
[576, '洪朝密岛时期', '谢川县分网授田，岛上只奉一帝'],
[584, '西拜分封', '南北两庭分治，密岛洪廷借粮度荒'],
[590, '孤岛岁月', '谢川渔户续皇统，故地零星起事'],
[596, '五洪并立', '五地举兵，三廷拥立冒姓之帝'],
[598, '南北玉分裂', '南征败将自立，草原西境告急'],
[599, '灵山兼并', '江南、蜀川两廷相继降服'],
[601, '洪朝归巢', '岗苇渡海归来，灵山复位礼未成'],
[603, '灵山易代', '萧宝新废洪末帝，建立歙朝'],
[617, '汐诺置郡', '歙朝控制信洋商路'],
[619, '北玉四分', '东赫勒迦止于麦斯，北玉余地分为四国'],
[627, '两军复峡', '雷谷与歙军击退联邦反攻'],
[633, '非岛七国', '北岸与南岸各有一国被兼并'],
[637, '沙彻割印', '昆里失地，波南共荣联邦扩张'],
[644, '歙禅于徽', '澜绍衡迫萧怀瑾禅让，建立徽朝'],
[661, '黑帆立国', '三国海盗在汐诺共立船长议会'],
[674, '灯市借饷', '灵山通宵演戏，禁军却靠借款领饷'],
[689, '密送谢湾', '彧崇护送徽帝出京'],
[695, '十七国并立', '郡县分属诸军，谢湾诏令难行'],
[700, '谢湾建彧', '彧崇迫徽帝禅位，仅有一城四县'],
[701, '远东联邦', '彧、春、唐合符，诸镇分合'],
[702, '南疆迭兴', '夏、宋、齐相继，联军争夺雨山'],
[703, '彧朝西进', '三国合籍，梁陈相继，彧灭陈统一']
],city='穆阳 西津 北渡 葭原 东堰 岑关 北洛 南门 奕林 釜丘 窜于基 弥津'.split(' '),west='穆国 弓国 谷国 葭国 乌池国 岑国 北洛国'.split(' ')
const year=t=>Math.floor(t/100),date=t=>!Number.isInteger(t)?date(Math.floor(t))+' · 进军':(year(t)<0?'前'+(-year(t)):'公元'+year(t))+'年'+(t-year(t)*100?t-year(t)*100+'月':''),time=(y,m=0)=>100*y+m,phase=t=>ages.findLastIndex(([y])=>year(t)>=y)
const parentId=P.map((_,i)=>i),baseCount=P.length,microId=i=>parentId[i]>=59&&parentId[i]<71;const events=[],records={},links={};
// Rasterize orthogonal map paths once. Cell 0 means water, others use district ID + 1.
const worldGrid=new Uint16Array(2700*1800),keGrid=new Uint16Array(840*960)
function raster(p,i){
 const local=microId(i), grid=local?keGrid:worldGrid,w=local?840:2700
 if(local)p[0]=city[i-59]
 const spans=atob(p[4])
 const get=k=>spans.charCodeAt(k)|(spans.charCodeAt(k+1)<<8)
 for(let k=0;k<spans.length;k+=6){
  const row=get(k)*w
  grid.fill(i+1,row+get(k+2),row+get(k+4))
 }
 p[4]=''
}
P.forEach(raster)
// Use the same rotated ellipse for the painted lake, selection and both land rasters.
const lakeCos=Math.cos(.55),lakeSin=Math.sin(.55)
function inBiLake(x,y){
 x-=450.5;y-=218.7
 return ((x*lakeCos+y*lakeSin)/2.45)**2+((y*lakeCos-x*lakeSin)/3.3)**2<=1
}
function cutLake(grid,w,d,ox,oy){
 for(let y=(215-oy)*d;y<(223-oy)*d;y++)for(let x=(447-ox)*d;x<(454-ox)*d;x++){
  if(inBiLake(ox+(x+.5)/d,oy+(y+.5)/d))grid[y*w+x]=0
 }
}
cutLake(worldGrid,2700,3,0,0)
cutLake(keGrid,840,12,430,175)
// Water connected to the map edge is sea. Classify once, independent of the viewport.
const ocean=(()=>{
 const w=2700,n=worldGrid.length,seen=new Uint8Array(n),queue=new Uint32Array(n)
 let head=0,end=0
 function visit(k){if(!worldGrid[k]&&!seen[k]){seen[k]=1;queue[end++]=k}}
 for(let x=0;x<w;x++){visit(x);visit(n-w+x)}
 for(let y=0;y<n;y+=w){visit(y);visit(y+w-1)}
 while(head<end){
  const k=queue[head++]
  if(k%w)visit(k-1)
  if(k%w!==w-1)visit(k+1)
  if(k>=w)visit(k-w)
  if(k<n-w)visit(k+w)
 }
 return seen
})()
function regionAt(x,y){
 if(x<0||x>=900||y<0||y>=600||inBiLake(x,y))return
 let id=worldGrid[Math.floor(y*3)*2700+Math.floor(x*3)]
 if(S[59].n&&(parentId[id-1]===33||parentId[id-1]===34))id=keGrid[Math.floor((y-175)*12)*840+Math.floor((x-430)*12)]
 if(id)return id-1
}
const packed=s=>0xff000000|parseInt(s.slice(5),16)<<16|parseInt(s.slice(3,5),16)<<8|parseInt(s.slice(1,3),16)
let surface,pixels,cells,inlandWater,viewKey='',prevState,prevPaint

const southPact=['赫梅兰缇','卑里萨恩','牟拉维迦','乌迦摩罗']
const inSouthPact=(n,t)=>t>=70100&&southPact.includes(n)
function unionOf(a,t){
 if(inSouthPact(a.n,t))return '防南同盟'
 if(a.fed)return a.fed
 if(/邦联|联邦/.test(a.n)||a.n==='灵秦联盟')return a.n
 if(t>=101&&t<13800&&west.includes(a.n))return '信竞联盟'
 if(t>=-201000&&t< -145700&&['单基邑','弗基邑','任基邑'].includes(a.n))return '三邑联盟'
}
function fillLand(c,d){
 const w=c.canvas.width,h=c.canvas.height,local=S[59].n,ds=scale*d
 const pos=[w,h,ds,X,Y,!!local].join('/')
 if(!surface||surface.width!==w||surface.height!==h){
  surface=c.createImageData(w,h);pixels=new Uint32Array(surface.data.buffer);cells=new Uint16Array(w*h);inlandWater=new Uint8Array(w*h)
 }
 if(viewKey!==pos){
  viewKey=pos
  const xs=new Int32Array(w),fine=new Int32Array(w)
  for(let i=0;i<w;i++){
   const x=X+(i+.5-w/2)/ds
   xs[i]=Math.floor(x*3);fine[i]=Math.floor((x-430)*12)
  }
  for(let j=0,k=0;j<h;j++){
   const y=Y+(j+.5-h/2)/ds,row=Math.floor(y*3)*2700,row2=Math.floor((y-175)*12)*840
   for(let i=0;i<w;i++,k++){
    let id=row<0||row>=worldGrid.length||xs[i]<0||xs[i]>=2700?0:worldGrid[row+xs[i]]
    if(local&&(parentId[id-1]===33||parentId[id-1]===34))id=keGrid[row2+fine[i]]
    cells[k]=id
    inlandWater[k]=!id&&xs[i]>=0&&xs[i]<2700&&row>=0&&row<worldGrid.length&&!ocean[row+xs[i]]
   }
  }
 }
 const keys=new Map(),unions=new Map(),union=new Uint16Array(P.length+1)
 for(let i=0;i<P.length;i++){
  let a=S[i],n=key(a)
  if(n&&!keys.has(n))keys.set(n,keys.size+1)
  const bloc=unionOf(a,T)
  if(bloc&&!unions.has(bloc))unions.set(bloc,unions.size+1)
  union[i+1]=unions.get(bloc)||0
  realm[i+1]=keys.get(n)||0
  active[i+1]=!!selected&&n===selected
  paint[i+1]=packed(colors[code(a)]||'#ebe6d3')
  stripe[i+1]=a.occ?packed(colors[a.n]):0
 }
 const unit=Math.max(1,Math.round(d)),pitch=unit*w,slim=scale>2.1,highlight=packed('#8b402b')
 for(let j=0,k=0;j<h;j++){
  for(let i=0;i<w;i++,k++){
   const a=cells[k]
   if(!a){pixels[k]=0;continue}
   let col=stripe[a]&&(j%(unit*8)<3*unit)?stripe[a]:paint[a]
   const b=i>=unit?cells[k-unit]:a,f=j>=unit?cells[k-pitch]:a
   if(a!==b||a!==f){
    if(parentId[a-1]===parentId[b-1]&&parentId[a-1]===parentId[f-1]&&realm[a]===realm[b]&&realm[a]===realm[f]){
     // Short, faint strokes on internal boundaries only.
     if(scale>4&&((a!==b&&j%(9*unit)<3*unit)||(a!==f&&i%(9*unit)<3*unit))){
      col=0xff000000|((col&0xffffff)-((col&0xf8f8f8)>>>3))
     }
    }
    else if(active[a]||active[b]||active[f])col=highlight
    else if(realm[a]!==realm[b]||realm[a]!==realm[f])col=0xff514b40
    else if(realm[a]&&(slim||a>=60&&a<=71))col=0xff000000|((col&0xfefefe)>>1)+0x30302c
   }
   if(!cells[k+1]||!cells[k+w])col=active[a]?highlight:0xff7c8170
   // Keep a thin lake shore even when the surrounding land belongs to a bloc.
   const u=union[a]
   if(u){
    const r=unit*2
    if(i>=r&&!inlandWater[k-r]&&union[cells[k-r]]!==u||i+r<w&&!inlandWater[k+r]&&union[cells[k+r]]!==u||
       j>=r&&!inlandWater[k-r*w]&&union[cells[k-r*w]]!==u||j+r<h&&!inlandWater[k+r*w]&&union[cells[k+r*w]]!==u)col=0xff000000
   }
   pixels[k]=col
  }
 }
 c.putImageData(surface,0,0)
}
let pending=0
const motion=document.createElement('canvas'),fastCtx=motion.getContext('2d')
let settle
function preview(){
 clearTimeout(settle)
 draw(true)
 settle=setTimeout(()=>draw(),135)
}
function queueDraw(){if(!pending)pending=requestAnimationFrame(()=>{pending=0;preview()})}


let state=P.map(()=>({})),last={}
for(let i=59;i<71;i++)for(let j=0;j<i;j++)if(j>=59||[29,30,14,15,35,32,38].includes(j))adj.push([i,j])
for(let i=59;i<71;i++)for(let j=71;j<P.length;j++)if([29,30,14,15,35,32,38].includes(P[j][5]))adj.push([i,j])
const federation='菲麦联邦',bonan='波南共荣联邦',fedName=a=>a.fed&&a.n+'@'+a.fed
const key=a=>a.occ||a.n,code=a=>a.occ||fedName(a)||a.n&&(a.v?a.n+'@'+a.v:a.n)
const edge=(a,b)=>{if(a&&b&&a!=b){(links[a]??=new Set()).add(b);(links[b]??=new Set()).add(a)}}
// 谢川县是谢湾的离岛。玉廷收取谢湾降册时，岛上仍奉洪朝。
const islandStart=57510,islandReturn=60104,moonEnd=57506
// Retain each original id for its seat. Partition the same raster used by hit tests.
const counties=P.map((_,i)=>[i]),neighbors=[]
// Keep county names unique and stable through changes of government.
const usedNames=new Set(P.map(p=>p[0].replace(/县$/,'')))
const endings='川阳阴原陵津安宁浦林台溪岭泽洛山平关渡泉城野海江河谷岚湾洲湖源岗坡桥塘渚港亭岩岑沙潭雪岳松竹石峰梁池岬'
function countyName(i,id){
 const roots=[...new Set((P[i][0]+'东南西北云青白长清新明永').replace(/[^一-龥]|[市县国]/g,''))]
 for(let j=0;j<endings.length;j++)for(let k=0;k<roots.length;k++){
  let a=roots[k],b=endings[(id*17+j)%endings.length]
  if(a!==b&&!usedNames.has(a+b)){
   usedNames.add(a+b)
   return a+b+'县'
  }
 }
 throw Error('县名不足 '+i)
}
function subdivide(grid,w,d,ox,oy){
 const samples=counties.map(()=>[]),seeds=counties.map(()=>[])
 for(let k=0;k<grid.length;k++)if(grid[k])samples[grid[k]-1].push(k)
 for(let i=0;i<baseCount;i++){
  const cells=samples[i],pts=seeds[i]
  if(!cells.length)continue
  pts.push([(P[i][1]-ox)*d,(P[i][2]-oy)*d,i])
  // Farthest point sampling on a bounded, evenly spaced subset.
  while(pts.length<9){
   let best=16,u,v
   for(let j=0;j<cells.length;j+=Math.ceil(cells.length/512)){
    let k=cells[j],x=k%w+.5,y=Math.floor(k/w)+.5
    let dist=Math.min(...pts.map(([a,b])=>(x-a)**2+(y-b)**2))
    if(dist>best){best=dist;u=x;v=y}
   }
   if(u==null)break
   let id=P.length
   pts.push([u,v,id]);parentId.push(i);counties[i].push(id)
   P.push([countyName(i,id),ox+u/d,oy+v/d,0,'',P[i][5]])
  }
  for(let k of cells){
   let x=k%w+.5,y=Math.floor(k/w)+.5,best=Infinity
   for(let j=0;j<pts.length;j++){
    let q=pts[j],dist=(x-q[0])**2+(y-q[1])**2
    if(dist<best){best=dist;grid[k]=q[2]+1}
   }
  }
 }
 function connect(a,b){
  if(a&&b&&a!==b){
   (neighbors[a-1]??=new Set()).add(b-1)
   ;(neighbors[b-1]??=new Set()).add(a-1)
  }
 }
 for(let k=0;k<grid.length;k++)if(grid[k]){
  if(k%w)connect(grid[k],grid[k-1])
  connect(grid[k],grid[k-w])
 }
}
subdivide(worldGrid,2700,3,0,0)
subdivide(keGrid,840,12,430,175)
const islandId=P.findIndex((p,i)=>p[0]==='谢川县'&&P[parentId[i]][0]==='谢湾')
if(islandId<0)throw Error('谢湾缺少谢川县')
const localIds=new Map(P.map((p,i)=>[p[0],i]))
const countyEdges=neighbors.flatMap((set,i)=>[...set].filter(j=>j>i).map(j=>[i,j]))
for(let line of raw.trim().split(/\r?\n/)){
 let [when,ops,title,body]=line.split(' '),[y,m=0]=when.split('.').map(Number),t=time(y,m),ids=[],people=new Set()
 if(t===-49398)state[33]=state[34]={}
 // From the first local order onward, keep the full settlement ledger.
 if(ops.includes('@')&&state.length===baseCount)state=parentId.map(i=>state[i])
 const local=state.length>baseCount
 if(ops!='-')for(let op of ops.split(',')){
 let [,unit,f,n]=op.match(/^(@[^=]+=|\d+)([~!*^]?)(.+)$/)
 const single=unit.startsWith('@'),id=single?localIds.get(unit.slice(1,-1)):+unit
 if(id==null)throw Error('未知县或治所 '+unit)
 for(const i of local&&!single?counties[id]:[id]){
 ids.push(i);let a=state[i];people.add(a.n);people.add(a.occ);people.add(a.v);people.add(a.fed)
 state[i]=n==='未辟'?{}:f==='^'?{...a,military:n}:f==='*'?{...a,fed:n}:f=='~'?{...a,v:n=='自由'?null:n}:f=='!'?{...a,occ:n===a.n?null:n}:{n}
 }
 if(n!='自由')people.add(n)
 }
 let e={t,title,body,ids,local,zone:zones[when],s:state.slice()};events.push(e)
 let now={}
 if(t>=islandStart&&t<islandReturn){
  e.island={n:'洪朝'}
  now[e.island.n]=[]
 }
 state.forEach((a,i)=>{if(!a.n)return;let r=records[a.n]??={start:t,events:[],places:new Set()};r.places.add(i);(now[a.n]??=[]).push(i);links[code(a)]??=new Set();links[a.n]??=new Set()})
 for(const bloc of new Set(state.map(a=>a.fed).filter(Boolean))){
  const r=records[bloc]??={start:t,events:[],places:new Set()}
  now[bloc]??=[];links[bloc]??=new Set()
  state.forEach((a,i)=>{if(a.fed===bloc){r.places.add(i);now[bloc].push(i)}})
  if(bloc===federation ? /菲麦/.test(body)||t<70100&&body.includes('联邦')&&!body.includes('波南') : (title+body).includes(bloc===bonan?'波南':bloc))people.add(bloc)
 }
 for(let n in last)if(!now[n])records[n].end=t
 for(let n in now)if(!last[n]&&records[n].end){(records[n].gaps??=[]).push([records[n].end,t]);delete records[n].end}
 for(let n in records)if(people.has(n)||(n.length>1||t<69002)&&(body.includes(n)||title.includes(n))||n===federation&&t>=32400&&title.includes('菲麦'))records[n].events.push(e)
 last=now
 for(let [i,j] of local?countyEdges:adj)edge(code(state[i]),code(state[j]))
}
const palette='#dbab77 #89b7ae #ce9083 #a7bb81 #8da9cb #d5bd70 #b19ac5 #93c5d1 #d9a2b7 #b7b991 #91a08a #daa18e #8ebc93 #acb1d3 #dda664 #b48f81 #89bfc0 #e3c899 #b8a477 #aabcb5 #d29861 #a995ac #a2c5ac #bab0a3'.split(' '),colors={}
let rgb=c=>c.match(/\w\w/g).map(x=>parseInt(x,16)),dist=(a,b)=>Math.hypot(...rgb(a).map((x,i)=>x-rgb(b)[i])),tint=(c,k)=>'#'+rgb(c).map(x=>Math.round(x+(255-x)*k).toString(16).padStart(2,'0')).join('')
for(let n of Object.keys(links).sort((a,b)=>links[b].size-links[a].size).sort((a,b)=>+a.includes('@')-+b.includes('@'))){
 let used=[...links[n]].map(x=>colors[x]).filter(Boolean),pool=n.includes('@')?[.42,.68,.28,.55].map(k=>tint(colors[n.split('@')[1]],k)):palette
 let score=c=>Math.min(500,...used.map(v=>dist(c,v)))
 colors[n]=pool.slice().sort((a,b)=>score(b)-score(a))[0]
}
Object.assign(colors,{后梁:'#bf7955',前秦:'#7297ba',玉朝:'#438d85','大洪西帝国@菲麦联邦':'#ad627e',洪朝:'#c66046',拜月教:'#a380b7',戒日教:'#dba248',赫勒迦汗国:'#b15b4a',西赫勒迦汗国:'#cb895b',北赫勒迦汗国:'#769855',东赫勒迦汗国:'#b05e7f',北骇斯特瑞:'#ab8563',南骇斯特瑞:'#559698',菲麦联邦:'#316785',混朝:'#879f6b',沌朝:'#7698bd',瞿朝:'#c78050',天和王国:'#549e93',昆里神圣帝国:'#bf8059',爨朝:'#ca835b',昕朝:'#86aca2',辕朝:'#dfae58',霓朝:'#ae90bf',渠朝:'#a6bf76',隆朝:'#d7936f',嫀朝:'#769fb4',北英铁奴:'#96ae81',东拜奥勒基:'#cb9e6b',西拜奥勒基:'#b68291',天政帝国:'#799f97',天健帝国:'#9681ac',天行帝国:'#c8937c'})
for(let k of Object.keys(links).filter(k=>k.includes('@'))){
 let [name,master]=k.split('@'),used=[...links[k]].map(n=>colors[n]).filter(Boolean)
 let score=v=>Math.min(...used.map(q=>dist(q,v)),500)
 colors[k]=[.35,.65,.49,.22,.72,.58,.41,.28,.53,.77].map(f=>tint(colors[master],f)).sort((a,b)=>score(b)-score(a))[0]
}
const fedHues=['#a0ccda','#6894bd','#84b6b0','#b7cbe4','#6a9c9e','#5884a5','#87b6d7','#bfdee0']
Object.assign(colors,{'混朝@北英铁奴':'#bbc88c','沌朝@菲麦联邦':'#a0b8db','瞿朝@菲麦联邦':'#e6c093','嫀朝@菲麦联邦':'#afcfce'})
for(const [j,n] of ['麦斯','菲麦','菲塞斯','弥塞兰','维勒安','绍国','百足国','雷谷国'].entries())colors[n+'@'+federation]=fedHues[j]
Object.assign(colors,{'瓦伦提亚@菲麦联邦':'#7694c6','奥斯维尔@菲麦联邦':'#72bab6','贝尔蒙特@菲麦联邦':'#acbde6','塔苏弥@波南共荣联邦':'#a7bf76','提萨尔@波南共荣联邦':'#cfac59','瑟迦纳@波南共荣联邦':'#789d67'})
Object.assign(colors,{北玉朝:'#488777',南玉朝:'#75b5c9',灵山洪朝:'#c25b43',江南洪朝:'#d49d45',蜀川洪朝:'#996494',歙朝:'#a4454d',氐地义军:'#92ae64',竹门义军:'#bf8561'})
const times=new Set(events.map(e=>e.t))
function stride(y){return y<-4000?100:y<-2200?50:y<-1000?10:y<-494?5:1}
for(let i=-5276;i<0;i+=stride(i))times.add(time(i))
for(let y=-494;y<0;y++)times.add(y*100)
for(let y=1;y<=year(events.at(-1).t);y++)times.add(time(y))
for(let e of events)times.add(time(year(e.t)))

records['洪朝'].places.add(islandId)
const paint=new Uint32Array(P.length+1),stripe=paint.slice(),realm=new Uint16Array(P.length+1),active=new Uint8Array(P.length+1)
// Advance from all shared borders. For isolated landings choose the closest approach.
function orderFront(ids,army,before){
 let left=new Set(ids),queue=[],sources=[]
 for(let i=0;i<P.length;i++)if(key(before[parentId[i]])===army)sources.push(i)
 function take(i){if(left.delete(i))queue.push(i)}
 for(let i of sources)for(let j of neighbors[i]||[])take(j)
 let head=0
 while(left.size){
  if(head===queue.length){
   let first=left.values().next().value,best=Infinity
   for(let i of left)for(let j of sources){
    let d=(P[i][1]-P[j][1])**2+(P[i][2]-P[j][2])**2
    if(d<best){best=d;first=i}
   }
   take(first)
  }
  for(let j of neighbors[queue[head++]]||[])take(j)
 }
 return queue
}
// Use local history as the lower bound. Unrelated events may share a campaign window.
const fronts=[],lastChange=Array(baseCount).fill(events[0].t)
const monthNumber=t=>(year(t)-(t>0?1:0))*12+Math.max(0,t-year(t)*100-1)
function monthDate(n){
 const y=Math.floor(n/12)
 return time(y+(y>=0?1:0),n-12*y+1)
}
function campaignDates(start,end,count,seed){
 const span=12+seed%37,finish=monthNumber(end),slots=[]
 for(let n=finish-span;n<finish;n++){
  let t=monthDate(n)
  if(t>start&&t<end)slots.push(t)
 }
 // Between closely dated entries, subdivide the last available month.
 if(!slots.length)slots.push(start)
 const dates=[]
 for(let j=0;j<count;j++){
  let pos=j*slots.length/count,base=slots[Math.floor(pos)]
  dates.push(base+(base===start||slots.length<count?(j+1)/(count+1):0))
 }
 return dates
}
function wavesFor(army,ids,before,seed){
 let order=orderFront(ids,army,before),taken=new Set(),waves=[]
 // A landing with no shared border must first secure a foothold outside the seat.
 if(order[0]<baseCount&&counties[order[0]].length>3){
  let seat=order[0],approach=order.filter(i=>parentId[i]===seat&&i!==seat).slice(0,2)
  order=[...approach,...order.filter(i=>!approach.includes(i))]
  seed-=seed%4
 }
 // A seat closes its district in the same wave. Skip the remaining queued counties.
 for(let head=0;head<order.length;){
  let batch=[],limit=2+(seed+waves.length*5)%4
  while(head<order.length&&batch.length<limit){
   let i=order[head++]
   if(taken.has(i))continue
   for(let j of i<baseCount?counties[i]:[i])if(!taken.has(j)){
    taken.add(j);batch.push(j)
   }
  }
  if(batch.length)waves.push(batch)
 }
 if(waves.length>1&&waves.at(-1).length===1)waves.at(-2).push(...waves.pop())
 return waves
}
// Classify each receiving polity separately: a founding and an invasion
// can occur in the same entry. Explicit military occupations stay striped.
function selfRule(e,target){
 if(!target.n||target.occ)return false
 const r=records[target.n]
 return r.start===e.t||r.gaps?.some(([,returnDate])=>returnDate===e.t)||
  /复国|恢复独立|独立建国|三地重归联邦/.test(e.title)
}
function occupy(old,target){
 const army=key(target)
 if(!army||!old.n||army===old.n)return target
 return {...old,occ:army}
}
events[0].control=events[0].s
for(let k=1;k<events.length;k++){
 const e=events[k],prev=events[k-1],groups=new Map(),story=e.title+e.body
 // Local campaigns explicitly date each seizure and settlement.
 if(e.local){e.control=e.s;continue}
 const raid=/(?:直捣|直取|直袭|突袭|奔袭)(?:首都|京师|都城|珂都)/.test(story)
 const reorganization=/^(歼山四十七国|奕林二十八国|碧湖十三国|洛谷十二国|疾灵之灾)$/.test(e.title)
 // Later entries explicitly distinguish conquests from transfers by treaty.
 const transfer=/和约|建立|初建|立国|划界|停战/.test(e.title)
 const campaign=(e.t>44309&&/起义|会战|收复|归附|失守|溃退|再取/.test(e.title))||e.ids.some(i=>e.s[i].occ||prev.s[i].occ)||
  /陷落|并帐|降帐|覆亡|三井归一|总督复署|西征军覆没|伏里河溃退|东军夺矿/.test(e.title)
 const war=e.t>40709?campaign&&!transfer:!reorganization&&(raid||e.ids.some(i=>prev.s[i].occ||e.s[i].occ)||/战|攻|兵|军|陷|围|伐|征服|东征|西征|南征|北征|兼并|入侵|突袭|起义|收复|失守|吞并|击败|攻克|夺取|登陆|占领|进占|北撤|撤退|溃败|平定|覆亡|推翻/.test(story))
 const treaty=/和议|停战|议和|和约|割让|接受三地|接受通行条约|签订协议|签署协议|划界/.test(story)
 const surviving=new Set(e.s.map(a=>a.n)),parties=new Set()
 for(let i of e.ids)for(let a of [prev.control[i],e.s[i]]){parties.add(a.n);parties.add(key(a))}
 e.control=e.s.map((target,i)=>{
  const old=prev.control[i],army=key(target),changed=army!==key(old)
  if(changed&&war&&!raid&&key(old)&&army){
   if(!groups.has(army))groups.set(army,[])
   groups.get(army).push(...counties[i])
  }
  // New timeline records specify the complete legal status at each milestone.
  if(e.t>40709&&e.ids.includes(i))return target
  const agreed=treaty&&((parties.has(old.n)&&parties.has(army))||
   (story.includes(old.n)&&story.includes(army)))
  const restored=selfRule(e,target)
  if(!army||!old.n||army===old.n||agreed||restored||!surviving.has(old.n))return target
  if(changed&&war||!changed&&old.occ&&target.n===army)return occupy(old,target)
  return target
 })
 for(let [army,ids] of groups){
  let seed=k*37+ids[0]*13
  let waves=wavesFor(army,ids,prev.control,seed)
  let start=Math.max(...ids.map(i=>lastChange[parentId[i]]))
  // Do not let a new expedition predate the attacker's most recent restoration.
  for(let gap of records[army]?.gaps||[])if(gap[1]<e.t)start=Math.max(start,gap[1])
  const r=records[army]
  if(r?.start<e.t)start=Math.max(start,r.start)
  else start=Math.max(start,prev.t)
  if(e.t>40709){
   // Keep new wars out of the previous volume and the years of truce.
   start=Math.max(start,40709,monthDate(monthNumber(e.t)-5))
   if(e.t>=42301&&e.t<=42311)start=Math.max(start,42301)
   if(e.t===40906)start=40902
   if(e.t===44303)start=44300
  }
  let dates=campaignDates(start,e.t,waves.length-1,seed)
  if(!dates.length)continue
  let front={army,end:e.t,dates,waves,goal:e.s,event:e,title:e.title}
  fronts.push(front)
  for(let t of dates)times.add(t)
 }
 for(let i=0;i<baseCount;i++)if(e.s[i]!==prev.s[i]||key(e.control[i])!==key(prev.control[i]))lastChange[i]=e.t
}
function activeFronts(t){return fronts.filter(f=>f.dates[0]<=t&&t<f.end)}
function mapState(t){
 const event=events[indexAt(t)],out=event.local?event.control.slice():parentId.map(i=>event.control[i])
 for(let f of activeFronts(t))for(let j=0;j<f.dates.length&&f.dates[j]<=t;j++){
  for(let i of f.waves[j]){
   const target=f.goal[parentId[i]]
   out[i]=selfRule(f.event,target)?target:occupy(out[i],target)
  }
 }
 if(event.island)out[islandId]=event.island
 return out
}
let steps=[...times].sort((a,b)=>a-b),T=-10400,S,mode='home',tab='feed',selected='',place=-1,timer,scale=1,X,Y,W,H,zoom=1,labels=[],areas=[]
const indexAt=t=>events.findLastIndex(e=>e.t<=t),alive=(n,t)=>records[n].start<=t&&(!records[n].end||t<records[n].end)&&!records[n].gaps?.some(([a,b])=>a<=t&&t<b)
function town(i){return i===206&&T>=33600?'碣堡':i===66&&T>=20602?'佢珂':i===60&&T>=20602?'珂西城':i===69&&T>=20602?'珂':P[i][0]}
function layout(preserve=false){
 if(W===$('cv').clientWidth&&H===$('cv').clientHeight&&$('cv').width===Math.floor(W*Math.min(devicePixelRatio,2)))return
 prevPaint='';W=$('cv').clientWidth;H=$('cv').clientHeight;let d=Math.min(2,devicePixelRatio);$('cv').width=W*d;$('cv').height=H*d;preserve===true?draw():center()
}
function center(){
 let local=mode=='home',micro=local&&S[59].n&&T<20602
 X=local?micro?461:T>=43100?500:T>=20602?445:428:446;Y=local?micro?219:T>=43100?340:T>=20602?296:252:286
 scale=Math.min(W/(local?micro?84:T>=43100?340:235:898),H/(local?micro?78:T>=43100?395:T>=20602?265:214:590));draw()
}
function mapPoint(x,y){return [(x-X)*scale+W/2,(y-Y)*scale+H/2]}
const labelFlags={realm:true,land:true,place:true,sea:true}
const labelMenu=$('labelMenu'), labelStorage='xinjing.map.labels'
try{
 const saved=JSON.parse(localStorage.getItem(labelStorage))
 for(const box of labelMenu.querySelectorAll('input'))box.checked=labelFlags[box.value]=saved?.[box.value]!==false
}catch{}
labelMenu.onchange=e=>{
 labelFlags[e.target.value]=e.target.checked
 try{localStorage.setItem(labelStorage,JSON.stringify(labelFlags))}catch{}
 prevPaint='';draw()
}
document.addEventListener('pointerdown',e=>{if(!labelMenu.contains(e.target))labelMenu.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&labelMenu.open){labelMenu.open=false;labelMenu.querySelector('summary').focus()}})
const stoneId=P.findIndex(r=>r[0]==='石滩')
function draw(fast=false){
 if(!W||!S)return
 fast=fast===true
 const sc=scale,step=sc>6?10:50
 const c=fast?fastCtx:ctx
 if(fast){
  const ratio=Math.min(ctx.canvas.width/W,Math.sqrt(310000/(W*H)))
  let w=Math.ceil(W*ratio),h=Math.ceil(H*w/W)
  if(motion.width!==w||motion.height!==h){motion.width=w;motion.height=h}
 }
 const d=c.canvas.width/W
 const id=[fast,W,H,d,scale,X,Y,selected,place,T>=-21500,relief.naturalWidth].join('/')
 if(prevState===S&&prevPaint===id)return
 prevState=S;prevPaint=id
 areas=P.map((_,i)=>i).filter(i=>!microId(i)||S[i].n).filter(i=>!S[59].n||![33,34].includes(parentId[i]))
 fillLand(c,d)
 c.setTransform(d,0,0,d,0,0);c.save();c.translate(W/2,H/2);c.scale(sc,sc);c.translate(-X,-Y)
 c.globalCompositeOperation='source-atop'
 if(relief.naturalWidth){c.globalAlpha=.2;c.drawImage(relief,0,0,900,600);c.globalAlpha=1}
 c.strokeStyle='#568b9e';c.lineWidth=Math.max(.12,1.4/sc)
 for(let path of ['M395 177Q428 201 423 218T412 253Q385 278 417 302T483 330Q507 340 527 321','M339 153 Q300 200 339 239 T346 323L327 379T266 424','M131 116 Q181 184 221 166T282 215','M492 174Q463 195 462 214T477 231Q485 243 501 240','M442 208Q441 215 451 218T464 221','M438 253Q453 232 459 230T463 219','M393 289Q440 270 461 301T510 312'])c.stroke(new Path2D(path))
 // Engraved ridge lines follow the uplands at each scale.
 let seed=613,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let [x,y,len,slope,size] of [[376,164,75,.18,2],[343,228,45,.57,1.8],[403,292,45,.45,1.7],[459,203,16,-.32,.64],[446,231,10,.41,.44],[462,239,12,-.36,.45],[474,209,8,.62,.51],[219,126,57,.55,2],[117,198,48,.38,1.7],[361,352,46,-.41,2],[452,318,60,.16,1.5],[152,440,53,.48,1.8]]){
 for(let j=0;j<len;j+=size*1.32){
 let u=x+j,v=y+j*slope+(rand()-.5)*size*3,r=size*(.55+rand()*.75)
 if(r*sc<1.4||Math.abs(u-X)>W/(2*sc)+6||Math.abs(v-Y)>H/(2*sc)+6)continue
 c.save();c.translate(u,v);c.scale(r,r);c.strokeStyle='#564b39a6';c.lineWidth=.6/(r*sc)
 c.fillStyle='#604a3529';c.fill(new Path2D('M0 -1.4L1.8 1L0 0Z'));c.stroke(new Path2D('M-1.5 1L-.55 0L0 -1.4L.65 -.3L1.6 1M-.5 .6L0 -1.4M.4 .2L.7 .7'));c.restore()
 }}
 c.fillStyle='#8dbcc4' ;c.beginPath();c.ellipse(450.5,218.7,2.45,3.3,.55,0,7);c.fill()
 c.globalCompositeOperation='destination-over'
 c.strokeStyle='#517f841f';c.lineWidth=.7/sc;c.beginPath()
 for(let i=-1000;i<1800;i+=step){c.moveTo(i,-1000);c.lineTo(i,1600);c.moveTo(-1000,i);c.lineTo(1800,i)}c.stroke()
 c.fillStyle='#b4d2d2';c.fillRect(X-W/sc,Y-H/sc,2*W/sc,2*H/sc)
 c.restore()
 if(fast){
  ctx.resetTransform();ctx.drawImage(motion,0,0,ctx.canvas.width,ctx.canvas.height)
 }
 const pen=ctx
 pen.setTransform(ctx.canvas.width/W,0,0,ctx.canvas.width/W,0,0)
 labels=[]
 const boxes=document.body.classList.contains('pure')?[[W-58,H-58,W,H]]:[[W-(innerWidth<=820?90:200),0,W,60],[0,0,Math.min(205,W*.52),62],[0,H-53,Math.min(335,W*.72),H],[W-60,H-185,W,H]]
 function text(str,x,y,size,color='#243531',weight=700,halo='#fff9dfc9'){
 pen.font=weight+' '+size+'px SimSun,serif';let w=pen.measureText(str).width/2+3,h=size*.61
 if(str.endsWith('县')&&Math.abs(x-W/2+(X-450.5)*sc)<w+2.8*sc&&Math.abs(y-H/2+(Y-218.7)*sc)<h+3.2*sc)return false
 if(x-w<1||x+w>W||y-h<1||y+h>H||boxes.some(([a,b,l,r])=>x+w>a&&x-w<l&&y+h>b&&y-h<r))return false
 boxes.push([x-w,y-h,x+w,y+h]);pen.textAlign='center';pen.textBaseline='middle';pen.lineJoin='round';pen.lineWidth=3;pen.strokeStyle=halo;pen.strokeText(str,x,y);pen.fillStyle=color;pen.fillText(str,x,y);return true
 }
 let groups={}
 for(let i of areas)if(S[i].n)(groups[key(S[i])]??=[]).push(i)
 const capitals={徽朝:T>=68905?localIds.get('谢湾'):39,彧朝:localIds.get('谢湾'),闰:39,唐:44,后宁:T>=69609?localIds.get('廪关县'):localIds.get('盐廪'),北凉:localIds.get('泽乡'),广南:48,镇南:localIds.get('泽关'),黑帆共和国:55,赫牙汗国:localIds.get('伊摩尔'),百足国:T>=50605&&T<51210?stoneId:36,天程王国:51,上西拜:2,下西拜:7,北玉朝:13,南玉朝:32,灵山洪朝:39,江南洪朝:43,蜀川洪朝:40,歙朝:39,洪朝:T>=islandReturn?39:T>=islandStart?islandId:T>=57505?222:T>=55907?43:T>=53809?40:T>=51210?stoneId:47,大洪西帝国:stoneId,玉朝:13,拜月教:47,戒日教:227,赫勒迦汗国:82,西赫勒迦汗国:82,北赫勒迦汗国:5,东赫勒迦汗国:6,北骇斯特瑞:56,南骇斯特瑞:58,混朝:29,沌朝:60,瞿朝:225,天和王国:51,昆里神圣帝国:T>=49309?23:27,爨朝:69,昕朝:60,辕朝:60,霓朝:60,渠朝:66,隆朝:69,嫀朝:T>=43103?51:44,北英铁奴:13,西拜奥勒基:2,东拜奥勒基:4,希牟拉:57,骇斯特瑞:58,天政帝国:51,塔苏弥:180}
 for(const [n,arr] of Object.entries(groups)){
  let j=arr.indexOf(capitals[n]);if(j>0)arr.unshift(...arr.splice(j,1))
 }
 const markStone=labelFlags.place&&T>=51106&&T<53906&&sc>=.8
 if(markStone){
  const [x,y]=mapPoint(P[stoneId][1],P[stoneId][2])
  text('石滩',x,y,sc<1.3?12:15,'#702d1b',700,'#fff4d9')
 }
 if(labelFlags.land&&sc<3.5){
  for(const [name,u,v] of [['元 陆',278,261],['非 岛',117,485]]){
   const [x,y]=mapPoint(u,v)
   text(name,x,y,sc<.7?13:19,'#48554b',600,'#faf3dbcc')
  }
 }
 if(labelFlags.realm&&T>=32400&&sc>1.3&&sc<6&&!S.some(a=>a.n===federation))text('菲 麦 联 邦',...mapPoint(324,250),Math.min(sc*6+6,22),'#16445b')
 const priority=n=>n===selected?3:n==='彧朝'||T>=68905&&n==='徽朝'?2:T>=59602&&T<islandReturn&&['洪朝','灵山洪朝','江南洪朝','蜀川洪朝','大洪西帝国'].includes(n)?1:T>=islandStart&&n==='洪朝'?1:0
 let ordered=Object.entries(groups).sort(([a,p],[b,q])=>priority(b)-priority(a)||q.length-p.length)
 if(labelFlags.realm)for(let [n,arr] of ordered){
 let i=arr.find(i=>S[i].n===n)??arr[0],[x,y]=mapPoint(P[i][1],P[i][2])
 let font=Math.max(10,Math.min(microId(i)?22:21,sc*(microId(i)&&T<20602?1.45:4.5)+7))+Math.min(sc<1.6?1:3,arr.length-1)
 if(sc<2&&microId(i)&&arr.length<5&&T<20602)continue
 if((x<0||x>W||y<40||y>H)&&arr.length>1){let j=arr.find(k=>{let [a,b]=mapPoint(P[k][1],P[k][2]);return a>30&&a<W-30&&b>70&&b<H-40});if(j!=null){i=j;[x,y]=mapPoint(P[i][1],P[i][2])}}
 if(x<0||x>W||y< -30||y>H+70)continue
 for(let j of [0,-10,10,-23,23])if(text(n==='洪朝'&&T>=59602&&T<islandReturn?'密岛洪朝':n,x,y-font*.7-5+j,font,n==selected?'#852b19':'#243531')){labels.push([boxes.at(-1),i]);break}
 }
 for(let i of areas){
 let [n,u,v]=P[i],[x,y]=mapPoint(u,v),a=S[i],cap=groups[key(a)]?.[0]==i;n=town(i)
 if(markStone&&i===stoneId)continue
 if(i>=baseCount&&sc<6)continue
 if(microId(i)&&T>=20602&&sc<5&&!cap)continue
 if(x< -30||x>W+30||y< -30||y>H+30||!a.n||sc<(microId(i)?3:cap?.95:1.85))continue
 pen.beginPath();pen.arc(x,y,cap?3.7:2.7,0,7);pen.fillStyle=cap?'#803e2c':'#505446';pen.fill();pen.strokeStyle='#fff3d4';pen.lineWidth=1.3;pen.stroke()
 if(labelFlags.place&&sc>(microId(i)?5:1.95)&&(!labelFlags.realm||n!==a.n))text(n,x,y+13,12,'#433829',500)
 if(selected&&place===i){pen.strokeStyle='#a43420';pen.lineWidth=2;pen.beginPath();pen.arc(x,y,8,0,7);pen.stroke()}
 }
 if(labelFlags.place&&sc<2.6&&S[59].n&&T<20602)text('珂地',...mapPoint(463,223),14)
 
 for(let [str,x,y] of [['寒　洋',475,54],['西　洋',43,259],['信　洋',651,293],['瑟 海',205,390],['南　洋',682,440],['凶　洋',374,520],[T>=-21500?'碧湖':'祖湖',450.5,218.7],['歼 山',471,202],['奕 林',470,218],['洛 谷',465,234],['北 岭',405,170]]){
 if(str.includes('洋')||str==='瑟 海'){if(!labelFlags.sea)continue}
 else if(!labelFlags.place)continue
 if(x>440&&x<480&&sc<6)continue
 text(str,...mapPoint(x,y),sc>5?13:16,'#335e65',400,'#fcf4da80')
 }
}
