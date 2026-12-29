const $=s=>document.querySelector(s)
const suits={'萬':'wan','筒':'tong','條':'tiao'}
const faces={
 東:'dong',南:'nan',西:'xi',北:'bei',中:'zhong',發:'fa',白:'bai',
 春:'spring',夏:'summer',秋:'autumn',冬:'winter',梅:'plum',蘭:'orchid',竹:'bamboo',菊:'chrysanthemum',牌背:'back'
}
function tile(t){
 const file=faces[t] || suits[t[1]]+'-'+t[0]
 return '<img class="tile" src="assets/mahjong/'+file+'.jpg" alt="'+t+'">'
}
const tiles=a=>a.map(tile).join('')
$('.art').innerHTML=tiles(['5筒','發','中'])
const lessons=[
['基礎班','認識牌型，從摸牌學到胡牌','#daede0',['3萬','4萬'],[
['先認識一副牌','萬、筒、條各有 1 到 9，字牌有東南西北、中發白。每種各 4 張，另有 8 張花牌。摸到花牌就亮出，從牌牆尾端補牌。','3萬 5筒 2條 東 中 春 夏 秋 冬 梅 蘭 竹 菊'],
['輪到你怎麼打？','一般起手 16 張，莊家 17 張先打。之後摸一張、打一張。上家打出 3 萬，你有 1、2 萬可吃。手上有兩張 3 萬，任何一家打出第三張都可碰。吃碰後要打一張。四張相同可依規則開槓，槓後補摸。','1萬 2萬 3萬'],
['五組加一對','順子是同花色連續三張，刻子是三張相同。一般胡牌要五組順子、刻子或槓，再加一對眼。下例最後兩張東就是眼。只差一張就能胡，稱為聽牌。','1萬 2萬 3萬 4萬 5萬 6萬 7萬 8萬 9萬 1筒 2筒 3筒 3條 4條 5條 東 東'],
['台數怎麼看？','常見算法中，自摸 1 台，中、發、白各自成刻或槓也各 1 台。例如碰中後自摸，這兩項合計 2 台。門清自摸等組合可能另計，先確認桌規。','中 中 中']]],
['進階班','比較進張，練習拆搭與多面聽','#f6e5c4',['3筒','5筒'],[
['拆搭先數進張','4、5 萬可接 3 或 6 萬，最多 8 張。1、2 筒只能接 3 筒，最多 4 張。其他條件相同，優先保留兩面搭，再扣掉手中與桌面已見的張數。','4萬 5萬 1筒 2筒'],
['找出第三種聽牌','假設已有四組和一對眼，剩下 2 到 6 條。把 4、5、6 當順子，剩下 2、3 等 1、4。改把 2、3、4 當順子，剩下 5、6 等 4、7。合起來聽 1、4、7 條。','2條 3條 4條 5條 6條'],
['何時做大牌？','手上大多是筒子和字牌時，可考慮混一色。若要拆掉兩組現成順子才做得成，先比較剩餘摸牌次數和進張。對手已多次吃碰時，更要留意速度。','東 東 2筒 3筒 4筒']]],
['防守班','讀懂牌河，辨認高風險牌','#dce7ef',['東','南'],[
['看誰在收哪一門','對家接連碰筒子、吃筒子，牌河都是萬和條，可能在做混一色。中張筒可組多種順子，先別急著打。字牌也可能是他要的對子。','4筒 5筒 6筒'],
['用已見牌排除危險','桌面已有三張北，你手上是最後一張。北不能組順子，別人也沒有北能配對，在一般牌型下可安全打出。數牌即使見三張，仍可能被拿去組順子。','北 北 北 北'],
['別把熟張當保證','對手早巡打過 6 萬，後來可能改聽 6 萬。台麻常見規則下，自己打過的牌仍可能胡。每次有人吃碰或摸打，都要重新評估。','6萬']]],
['逆風求生班','手氣不好時，學會減少放槍','#f3dcd3',['發','中'],[
['先判斷還要幾步','摸牌機會不多，手裡仍有多張孤牌，對手又已亮出四組時，先找能安全打出的牌。即使拆自己的順子，也比硬推對手可能要的牌穩妥。','1萬 5筒 9條 西'],
['留一張退路','前期有兩張用處相近的孤牌，可先處理風險可能升高的牌，保留桌面已見三張的字牌。進入後段，再用它避開危險的一巡。','南 5條'],
['連莊時別追輸','莊家連莊不代表下一局一定會胡。每巡重新看自己的進張、對手速度與可打牌。防守能降低放槍機會，仍無法阻止對手自摸。', '東 東']]]
]
const base='1萬 2萬 3萬 4萬 5萬 6萬 7萬 8萬 9萬 1筒 2筒 3筒 '
const a=base+'4條 5條 東 東', b=base+'1條 2條 白 白'
const games=[
['何切練習','選出能立刻聽牌的打法',[
['打哪張能聽兩面？',a+' 中',null,'中','留下東作眼，4、5 條可等 3、6 條。'],
['打哪張能立刻聽牌？',b+' 南',null,'南','留下白作眼，1、2 條等 3 條。']]],
['聽牌測驗','找出所有能胡的牌',[
['這手牌聽哪些牌？',b,['3條','1條、4條','白'],'3條','四組已完成，白作眼，邊搭只能補 3 條。'],
['哪個選項列出全部聽牌？',a,['東','3條、6條','4條、5條'],'3條、6條','4、5 條可組成 345 或 456。'],
['已有四副明刻，剩下這四張，聽什麼？','東 東 南 南',['東、南','東','南'],'東、南','任一對補成刻子，另一對就當眼。']]],
['防放槍挑戰','觀察三家牌河再出牌',[
['只考慮一般牌型，哪張最安全？','','北 5萬 3條'.split(' '),'北','三張北已在牌河，最後一張北無法幫別人湊眼、刻子或順子。',['北 2萬 1筒','3筒 北 7萬','9條 8萬 北']],
['哪張最能排除放槍可能？','',['4筒','西','6條'],'西','三張西已現身。4 筒即使已見三張，仍能被 3、5 筒夾胡。',['4筒 西 9萬','西 1條 4筒','4筒 西 2萬']]]],
['情境模擬','練習決定進攻或退守',[
['牌牆將盡，你還差兩步才聽牌。下家已吃碰四組筒子，桌上已見三張發。','5筒 發',['打 5 筒拚進張','打發退守'],'打發退守','下家可能已聽筒子。最後一張發在一般牌型下安全。'],
['莊家連莊，你起手已聽兩面，兩種胡牌都還沒出現。該怎麼做？','',['拆聽拚大牌','維持兩面聽'],'維持兩面聽','目前進張充足，不必因前幾局輸牌就犧牲速度。']]]]
// 前幾組為副露，最後一組面子的末張為胡牌。題號固定，僅打亂出題順序。
const points={平胡:2,碰碰胡:4,混一色:4,清一色:8,小三元:4,大三元:8,三暗刻:2,四暗刻:5,門清一摸三:3}
const examples=[
 ['中 123萬 456筒 678條 345萬 88筒',1,'摸','','紅中 自摸'],
 ['發 234筒 789萬 123條 456條 99萬',2,'胡','','發財'],
 ['白 345萬 678萬 234條 567筒 22條',1,'胡','夏','白板 正花夏'],
 ['東 123條 456萬 789筒 234萬 66筒',1,'胡','','圈風東'],
 ['南 456萬 123筒 789萬 345條 88筒',2,'摸','','門風南 自摸'],
 ['北 234條 567筒 123萬 678萬 44筒',1,'胡','蘭','正花蘭'],
 ['西 123萬 456筒 789萬 345條 99筒',0,'胡','','門清'],
 ['中 發 567萬 234條 678筒 11萬',2,'胡','','紅中 發財'],
 ['東 南 456條 123筒 567萬 22條',2,'胡','春','圈風東 門風南'],
 ['白 123萬 456筒 234萬 678條 88筒',1,'摸','夏蘭','白板 自摸 正花夏 正花蘭'],
 ['123萬 456萬 789條 234筒 567條 88筒',2,'胡','','平胡'],
 ['234條 567條 789萬 123萬 456筒 99條',0,'胡','','平胡 門清'],
 ['中 222萬 555筒 888萬 333條 77筒',3,'胡','','碰碰胡 紅中'],
 ['北 111萬 444萬 777筒 999條 22筒',3,'摸','','碰碰胡 自摸'],
 ['發 123筒 456筒 789筒 345筒 99筒',2,'胡','','混一色 發財'],
 ['南 234條 567條 111條 678條 33條',2,'摸','','混一色 門風南 自摸'],
 ['中 456萬 789萬 234筒 123條 88筒',1,'胡','','紅中 獨聽'],
 ['北 123筒 456萬 789筒 123條 55萬',0,'摸','','門清一摸三 獨聽'],
 ['中 123萬 789條 345萬 456筒 99條',0,'摸','夏','門清一摸三 紅中 正花夏'],
 ['西 123萬 789萬 456萬 123萬 88萬',2,'胡','','混一色 獨聽'],
 ['123萬 456萬 789萬 111萬 345萬 88萬',2,'胡','','清一色'],
 ['123筒 456筒 789筒 234筒 567筒 99筒',2,'胡','','清一色 平胡'],
 ['中 發 123萬 789萬 345筒 白白',2,'胡','','小三元'],
 ['發 白 123筒 456筒 678筒 中中',2,'摸','','小三元 混一色 自摸'],
 ['中 發 白 123條 456萬 99筒',3,'胡','','大三元'],
 ['中 發 白 111萬 888萬 33萬',3,'摸','','大三元 混一色 碰碰胡 自摸'],
 ['123萬 333筒 666筒 999條 456萬 22條',1,'胡','','三暗刻'],
 ['111萬 333條 555筒 777萬 456條 99筒',0,'胡','','四暗刻 門清'],
 ['東 中 123條 789萬 456筒 11萬',2,'胡','春','圈風東 門風東 紅中 莊家 連一 拉一 正花春',1],
 ['東 發 123萬 789萬 345萬 66萬',2,'摸','梅','混一色 圈風東 門風東 發財 自摸 莊家 連二 拉二 正花梅',2]
]
function expand(group){
 const suit=group.at(-1)
 if(suits[suit])return [...group.slice(0,-1)].map(n=>n+suit)
 return [...(group.length===1?group.repeat(3):group)]
}
function explainScore(groups,open,flowers,dealer,items,answer){
 const has=name=>items.some(([key])=>key===name)
 const sets=groups.slice(0,5)
 const concealed=sets.slice(open).filter(g=>new Set(g).size===1).map(g=>g[0])
 const suit=groups.flat().find(t=>t.length===2)[1]
 const seat=dealer?'東':'南'
 const flowerPair=dealer?'春、梅':'夏、蘭'
 const last=sets[4]
 const reasons={
  紅中:'三張紅中組成一副刻子。',發財:'三張發財組成一副刻子。',白板:'三張白板組成一副刻子。',
  圈風東:'本局是東風圈，東風刻得 1 台。',
  門風東:'你坐東家，東風刻同時符合門風。',門風南:'你坐南家，南風刻符合門風。',
  自摸:'最後一張 '+last[2]+' 是自己摸進的。',門清:'胡牌前沒有吃、碰或明槓。',
  門清一摸三:'沒有副露，最後一張又是自摸，合計 3 台。',
  平胡:'五組都是順子，無字、無花，兩面聽並由西家放槍。',
  碰碰胡:'除了將眼，五組都是刻子。',混一色:'數牌只有'+suit+'子，另有字牌。',
  清一色:'整手只有'+suit+'子，沒有字牌。',
  獨聽:'只聽 '+last[2]+'。手中的 '+last.slice(0,2).join('、')+' 只能靠這張完成順子。',
  小三元:'三元牌中有兩副刻子，另以兩張「'+groups[5][0]+'」作將眼。',
  大三元:'中、發、白各有一副刻子。',
  莊家:'本局你是莊家，先計莊家 1 台。'
 }
 function reason(name){
  if(name.startsWith('正花'))return seat+'家對應'+flowerPair+'，你拿到「'+name[2]+'」。'
  if(name.endsWith('暗刻'))return concealed.join('、')+' 各有三張，都是自己湊成的刻子。'
  if(name.startsWith('連'))return '莊家連莊 '+dealer+' 次，每次計 1 台。'
  if(name.startsWith('拉'))return '本題桌規每連一次再加 1 台拉莊，共 '+dealer+' 台。'
  return reasons[name]
 }
 const notes=[]
 if(has('大三元')||has('小三元'))notes.push('三元刻已包含在三元台型中，不再逐副加台。')
 if(has('門清一摸三'))notes.push('門清和自摸已合計為 3 台，不再分開加計。')
 if(has('四暗刻'))notes.push('四暗刻已取最高項，不能再加三暗刻。')
 if(has('混一色'))notes.push('牌中還有字牌，所以不能算清一色。')
 if(has('清一色'))notes.push('沒有字牌，只計清一色，不再加混一色。')
 if(has('圈風東')&&dealer)notes.push('東風刻符合圈風和門風，兩項可以累計。')
 if(sets.some(g=>['西','北'].includes(g[0])))notes.push('西、北都不是本局的圈風或門風，成刻也不加風牌台。')
 for(const f of flowers)if(!flowerPair.includes(f))notes.push(seat+'家正花是'+flowerPair+'，「'+f+'」不加台。')
 if(open)notes.push('已有 '+open+' 組副露，不能算門清。')
 else if(has('門清'))notes.push('西家放槍不影響門清，但不能加自摸。')
 if(has('獨聽'))notes.push('只有一種胡牌，未達本題平胡要求的兩面聽。')
 const rows=items.map(([name,n])=>'<tr><th scope="row">'+name+'</th><td>'+n+'</td><td>'+reason(name)+'</td></tr>').join('')
 return '<div class="breakdown"><table><caption>台數解析</caption><thead><tr><th>台型</th><th>台數</th><th>成立原因</th></tr></thead><tbody>'+rows+'</tbody><tfoot><tr><th>合計</th><td colspan="2">'+answer+'</td></tr></tfoot></table><b>容易算錯的地方</b><ul>'+notes.map(note=>'<li>'+note+'</li>').join('')+'</ul></div>'
}
function makeScore([line,open,method,flowers,names,dealer],index){
 const groups=line.split(' ').map(expand)
 const items=names.split(' ').map(name=>[name,points[name]||(['連二','拉二'].includes(name)?2:1)])
 const sum=items.reduce((s,item)=>s+item[1],0)
 const answer=sum+' 台'
 const why=explainScore(groups,open,flowers,dealer,items,answer)
 const row=arr=>'<div class="rack">'+arr.map(g=>'<b>'+tiles(g)+'</b>').join('')+'</div>'
 const win=groups[4].pop()
 const body='<div class="score">東風圈 ・ '+(dealer?'東家，莊家連 '+dealer:'南家，閒家')+' ・ '+(method==='摸'?'自摸':'西家放槍')+
 '<br>花牌　'+(flowers||'無')+'　／　胡牌　'+win+
 '<details><summary>查看本題桌規</summary>門清、自摸、獨聽、每副三元刻、圈風刻、門風刻及每張正花各 1 台。東配春梅，南配夏蘭。圈風與門風可累計。莊家 1 台，連 n 加 2n 台。平胡須全順、無字無花、兩面聽且非自摸。獨聽只看牌型。門清一摸三、大小三元及暗刻只取同類最高項，不另計被包含的項目。'+Object.entries(points).map(([k,v])=>k+v+'台').join('、')+'。其餘特殊台型不計。</details>'+
 (open?'副露'+row(groups.slice(0,open)):'無副露<br>')+'手牌與胡牌（金框）'+
 row([...groups.slice(open),[win]]).replace('<b>'+tile(win)+'</b>','<b class="win">'+tile(win)+'</b>')+'</div>'
 return ['這副牌共幾台？','',[],answer,why,null,body]
}
const scoreIndex=games.length
games.push(['台數計算','看完整牌型，練習逐項算台',examples.map(makeScore)])
function shuffle(a){
 for(let k=a.length-1;k>0;k--){
 const m=Math.floor(Math.random()*(k+1))
 ;[a[k],a[m]]=[a[m],a[k]]
 }
 return a
}
function scoreMenu(){
 show('台數計算','選擇練習難度','<p>每回隨機出題，同一回不重複。作答後可查看各項台數。</p>')
 for(const [i,label] of ['初級','中級','高級','全部混合'].entries()){
 const order=shuffle(examples.map((_,k)=>k).filter(k=>i===3||Math.floor(k/10)===i))
 button(label+' · '+order.length+' 題',()=>quiz(scoreIndex,order[0],order))
 }
}

// 高手題的數牌以「同花色數字＋花色」記錄，字牌逐張記錄。
const expertIndex=games.length
const expert=[]
const categories=['高階何切','複合多面聽','讀牌與防守','攻守判斷','吃碰決策','逆風實戰']
games.push(['高手技術挑戰','30 題隨機實戰，挑戰雀神稱號',expert])
function unpack(s){
 return s.split(' ').flatMap(g=>suits[g.at(-1)]?[...g.slice(0,-1)].map(n=>n+g.at(-1)):[...g])
}
function count(a,x){return a.filter(v=>v===x).length}
function complete(s,pair=true){
 if(!s)return !pair
 const x=Number(s[0])
 return (pair&&s.startsWith(''+x+x)&&complete(s.slice(2),false))||
 (s.startsWith(''+x+x+x)&&complete(s.slice(3),pair))||
 (x<=7&&s.includes(x+1)&&s.includes(x+2)&&complete(s.slice(1).replace(x+1,'').replace(x+2,''),pair))
}
function waits(s){
 return [...'123456789'].filter(x=>count([...s],x)<4&&complete([...s,x].sort().join('')))
}
const wan=s=>[...s].map(n=>n+'萬').join('、')
const fixed='123789筒 456條 '
// 一般胡牌必須有且僅有一門含將眼，字牌不可成順。
function isWinningHand(hand){
 if(hand.length!==17)return false
 let pairs=0
 for(const suit of Object.keys(suits)){
  const digits=hand.filter(t=>t[1]===suit).map(t=>t[0]).sort().join('')
  const pair=digits.length%3===2
  if(!complete(digits,pair))return false
  if(pair)pairs++
 }
 for(const honor of '東南西北中發白'){
  const n=count(hand,honor)
  if(n===1||n===4)return false
  if(n===2)pairs++
 }
 return pairs===1
}
function addExpert(category,title,hand,wall,rivers,meld,options,why,tip){
 const cards=unpack(hand)
 const discards=rivers.split('/').map(unpack)
 const visible=cards.concat(discards.flat(),meld?unpack(meld.slice(3)):[])
 if(cards.length!==([1,4].includes(category)?16:17)||
    visible.some(t=>count(visible,t)>4)||isWinningHand(cards))
  throw new Error('高手題 '+(expert.length+1)+' 已胡牌或張數不合法')
 expert.push({category,title,hand:cards,wall,rivers:discards,
  meld,options,answer:options[0],why,tip})
}
// 另外三組與萬子無交集，僅枚舉萬子的順子、刻子與將眼。
const cuts=[
 ['12234567','14/79/36','打 1萬和打 2萬都是三面聽，但牌河已見 1、4、7萬各一張，打 1萬多出三張機會。'],
 ['22345667','25/89/99','拆一張 6萬後，除了 5、8萬，還能摸 2萬，排成 22、234、567。打 3萬則少了這一種。'],
 ['33445567','36/36/68','連對拆開後有多種兩面聽。六萬已在牌河出現三次。'],
 ['34567789','18/25/48','兩張七萬看似可以作眼，但拆掉一張後可讓將眼隨進張改變。'],
 ['12345678','25/58/28','打 8萬和打 1萬都聽三種。2、5、8萬各有兩張在牌河，打 8萬改聽 1、4、7萬，未見張數從三張提高到九張。'],
 ['23445567','147/147/17','打 5萬雖聽 1、4、7萬，但 4萬和 7萬都已見四張，只剩一張 1萬未見。打 4萬能避開這些已耗盡的牌。']
]
for(const [i,[s,seen,tip]] of cuts.entries()){
 const rows=[...new Set(s)].map(x=>{
  const rest=s.replace(x,'')
  const w=waits(rest)
  const n=w.reduce((v,t)=>v+4-count([...s,...seen],t),0)
  return {x,w,n}
 }).sort((a,b)=>b.n-a.n)
 if(!rows[0].n||rows[0].n===rows[1].n)throw new Error('何切題缺少唯一最佳解 '+s)
 const options=rows.map(r=>r.x+'萬')
 const why=rows.map(r=>'打 '+r.x+'萬　'+(r.w.length?'聽 '+wan(r.w)+'，未見 '+r.n+' 張':'未聽牌')).join('<br>')
 addExpert(0,'打哪張萬子，聽牌後未見的胡牌張數最多？',fixed+s+'萬',64-i*3,
  seen.split('/').map(g=>g+'萬').join('/'),'',options,why,tip+' 計算時打出的牌也要扣除。')
}
const shapes=[
 ['2345678','158','2589','拆成 234、567 可單吊 8；改成 345、678 可單吊 2；中間的 5 也能作眼。'],
 ['1112345','236','1256','保留 111 可用 234 或 345 搭配單吊；改用 11 作眼，剩下 123、45 等 3 或 6。'],
 ['2223456','147','1347','把 22 當眼時，23456 等 1、4、7；把 222 當刻子，3456 還能單吊 3 或 6。'],
 ['3334567','258','2458','33 作眼時，34567 等 2、5、8；333 作刻時，4567 還能單吊 4 或 7。'],
 ['2344456','17','1478','摸 1 可排 123、456、44；摸 7 可排 234、567、44；摸 4 則排 234、456、44。']
]
for(const [i,[s,a,b,tip]] of shapes.entries()){
 const w=waits(s),seen=['19','27','39','16','58'][i]
 const counts=w.map(n=>n+'萬 × '+(4-count([...s,...seen],n)))
 addExpert(1,'哪些牌能胡？選出完整組合。',fixed+s+'萬',44-i*4,
  seen[0]+'萬 北/東 8條/'+seen[1]+'萬 白','',[wan(w),wan(a),wan(b)],tip,'未見張數　'+counts.join('、')+'。別把固定的三組順子拆掉。')
}

const loose='13589萬 2489筒 13678條 '
const ready='123789萬 456筒 234條 東東 '
const slow='12479萬 358筒 12489條 '
const defense=[
 ['對家已副露三組。哪張能排除一般牌型放槍？','北北/北 5筒/5筒 5筒','對家','123筒 678筒 789筒','北西 5筒','北 5筒 7條','北已見三張，手上是最後一張，無法再配對或組順。','5筒雖也見三張，仍可能補 4、6筒。7條也可補 5、6條。'],
 ['哪一門最需要提防下家做混一色？','東 2萬/白 5萬/3筒 7萬','下家','234條 666條 南南南','西中發','條子 萬子 筒子','兩副條子加南風刻，下家又打出筒、萬，應優先留意條子。','字牌也能加入混一色。副露只是線索，不能推定已聽牌。'],
 ['上家剛碰第二副三元牌，哪張可能直接補成大三元？','9筒 西/4萬 北/東 9條','上家','中中中 發發發','白南西','白 8筒 西','上家若握兩張白，白板能完成第三副三元刻。','西和 8筒仍可能放槍，但不能直接補出白板刻子。'],
 ['上家早巡打過 6條，現在怎麼判斷？','6條 東/南 白/西 2萬','上家','345條 777筒','北南中','仍可能改聽6條 之前打過就安全 必定單吊6條','本題採打過仍可胡的桌規。新摸到 4、5條就可能改聽 3、6條。','先前捨牌只能說明當時的選擇，無法確認現在的等待。'],
 ['哪張數牌不能被對手用來補順子？','2萬 3萬/2萬 北/2萬 白','上家','','東南西','1萬 9萬 9筒','三張 2萬已打出，第四張在手。1萬只能靠 2、3萬成順。','1萬仍可能被單吊或碰胡。9萬與 9筒都還可能補 7、8。'],
 ['對家已有四組副露，剩四張暗牌。哪種判斷成立？','北 3萬/東 4條/西 8條','對家','123萬 456萬 789筒 白白白','中南發','可能雙碰或兩面 一定只剩單吊 一定還沒聽','四張可為兩對，也可是一對加兩面搭，甚至是一副面子加單張。','副露多代表暗牌少，不能光看副露數就確定聽口。']
]
for(const [i,[title,river,who,meld,tail,opts,why,tip]] of defense.entries()){
 const hand=i===4?'123589萬 2489筒 1367條 ':loose
 addExpert(2,title,hand+tail,[11,28,18,22,14,9][i],river,meld?who+' '+meld:'',opts.split(' '),why,tip)
}
const decisions=[
 [3,'只比速度。哪一手保留最多未見胡牌？',ready+'45條 北',38,'北 1筒/西 8萬/北 2筒','','打北 打4條 打東','打北後四組順子加東風眼，45條等 3、6條。3條手中一張，合計未見 7 張。','拆 4條或東風會留下孤張北，失去聽牌。北只見兩張，進攻仍有風險。'],
 [3,'末巡只求不放槍，該打哪張？',ready+'45條 5筒',4,'東 北/東 8萬/西 2筒','下家 123筒 678筒 999筒','拆東 打5筒追聽 打4條','兩張東在手，另兩張已打出。拆東可排除一般牌型放槍。','打 5筒可保留聽牌，但下家三組都是筒子。4條仍可補順。'],
 [3,'兩種打法都能聽。只看未見張數，要留哪搭？','123789萬 456筒 222條 白白 346條',24,'5條 5條/5條 1條/西 8萬','','打6條 打3條','留 3、4條可等 2、5條，各剩一張未見；另可拆 222 改用 234、22 配白白，還等兩張白，合計未見 4 張。','留 4、6條只能等 5條。別忽略暗刻能拆成眼。'],
 [3,'莊家副露三組，想維持聽牌又排除放槍，打哪張？',ready+'67條 發',13,'發 北/發 西/發 3萬','對家 345筒 777筒 999條','打發 打7條 打東','發已見三張，最後一張可安全打出，留下 6、7條等 5、8條。','拆東或 7條會退聽，且兩者仍有配對或組順的可能。'],
 [3,'只剩一次摸牌機會，哪張能保留仍有未見張的聽口？','123789萬 456筒 999條 東東 124條',6,'3條 3條/3條 3條/南 白','','都沒有 打4條 打1條','打 4條留 12，打 1條留 24，都只能等 3條。四張 3條已全出。','帳面聽牌不等於還有機會胡。此時優先比較捨牌安全度。'],
 [4,'上家打 3條。哪個操作可立刻聽兩面？','123789萬 456筒 東東 1245條 北',32,'西 3條/1筒 8筒/南 白','','吃12打北 吃45打北 不吃就已聽','用 1、2條吃成 123，打北後留 45，等 3、6條，未見 7 張。','用 45 吃只剩 12 邊聽 3條。上家打出的那張已在副露，不重複扣。'],
 [4,'對家打東。以立刻聽牌為目標怎麼做？','123789萬 456筒 東東 白白 67條 北',26,'西 2條/中 東/1筒 3條','','碰東打北 碰東打白 不碰已聽','碰東成第四組，留白作眼、67條等 5、8條，共 8 張未見。','若打白，單白和北無法配成眼。碰牌換速度，也放棄門清。'],
 [4,'下家打 3條，哪個操作合乎規則？','123789萬 456筒 東東 1245條 北',29,'南 4筒/6筒 西/白 3條','','不能吃也不能碰 吃12打北 碰3條','只能吃上家打出的牌。你沒有兩張 3條，也不能碰。','即使吃牌能進聽，也要先確認出牌者。這手還有孤張北，不能直接胡。'],
 [4,'上家打 5筒，想吃完聽最多未見張，選哪組？','123789萬 456條 東東 3467筒 白',22,'南 5筒/2筒 2筒/2筒 北','','吃34打白 吃67打白 吃46打白','吃 34 留 67，等 5、8筒，未見 7 張。吃 67 留 34，等 2、5筒，只剩 4 張未見。','吃 46 留 37，無法一張成組。兩面搭也要比較已見張數。'],
 [5,'莊家連三，手牌零散。哪張能確定安全？',slow+'北 南 西 白',10,'南 白/南 北/南 西','對家 234萬 666筒 789條','南 北 白','南風已見三張，手上的最後一張不能再被配對。','北、白各還有兩張未見。連莊提高失分代價，沒有改變每張牌的組合。'],
 [5,'想保留連續兩巡的安全牌，應留哪一對？',slow+'東東 中中',15,'東 9條/東 1筒/中 北','上家 345筒 789筒','東東 中中','東已打出兩張，加上手中的兩張剛好四張。連打兩張都無人能配對。','中還有一張在外，仍可能被單吊。這裡只比較安全存量。'],
 [5,'手氣差又落後，最後幾巡只求減少放槍，怎麼選？',loose+'中中 白',7,'白 7萬/中 白/白 西','下家 111筒 333筒 678筒','打白 打中 打8筒','白已見三張，打白能安全度過這一巡。','中仍有一張未見，可被單吊。8筒能補下家的筒子順子，不值得為追分硬打。'],
 [5,'莊家已亮四組。哪張可安全打出又保留三面聽？','123789筒 456條 東東 23456萬 北',8,'北 7條/北 發/北 西','對家 123條 555筒 678條 中中中','北 2萬 東','打北後 23456萬可分成 23＋456 或 234＋56，等 1、4、7萬，共 11 張未見。','北已見三張。打 2萬或拆東都會留下孤張北，放棄現成聽牌。']
]
for(const [cat,title,hand,wall,river,meld,opts,why,tip] of decisions)
 addExpert(cat,title,hand,wall,river,meld,opts.split(' '),why,tip)

function expertMenu(){
 show('高手技術挑戰','30 題實戰','<p>每回隨機出題，不重複。評級只計首次作答，離開本回後重新開始。錯題會存入我的進度。</p>'+
 categories.map((c,i)=>c+'　'+expert.filter(q=>q.category===i).length+' 題').join('<br>')+
 '<p>採一般五組一對，不計特殊胡法。未見張數是扣除題面已知牌後的上限，包含對手可能握有的牌。</p>')
 button('開始挑戰',()=>expertQuiz(shuffle(expert.map((_,i)=>i)),0,new Map()))
}
function expertResult(marks){
 const n=[...marks.values()].filter(Boolean).length
 const rank=n===30?'👑 雀神':n>=25?'牌桌宗師':n>=19?'麻將高手':n>=11?'牌桌老手':'麻將新秀'
 show('首次答對 '+n+' / 30　正確率 '+Math.round(n/30*100)+'%',rank,
 categories.map((c,i)=>{
 const ids=[...marks.keys()].filter(id=>expert[id].category===i)
 return '<p>'+c+'　'+ids.filter(id=>marks.get(id)).length+' / '+ids.length+'</p>'
 }).join(''))
 button('複習錯題',progress)
 button('再挑戰',expertMenu,'choice')
}
function expertQuiz(order,pos,marks){
 const id=order[pos],q=expert[id]
 const row=a=>'<div class="rack">'+tiles(a)+'</div>'
 const board=q.rivers.map((r,i)=>{
 const seat=['上家','對家','下家'][i]
 const meld=q.meld.startsWith(seat)?q.meld.slice(3).split(' ').map(g=>row(unpack(g))).join(''):'無'
 return '<div class="seat"><b>'+seat+'</b>'+row(r)+'<div>'+meld+'</div></div>'
 }).join('')
 show(categories[q.category]+'　'+(marks?(pos+1)+' / 30':'複習 #'+(id+1)),q.title,
 '<section class="expert"><div>牌牆剩 '+q.wall+' 張　・　你的手牌 '+q.hand.length+' 張</div>'+row(q.hand)+
 '<div class="seat"><b>位置</b><b>近期牌河 →</b><b>副露</b></div>'+board+
 '<small>僅列相關捨牌。未見張數依畫面估算，不等於牌牆餘量。</small></section>')
 const choices=document.createElement('div')
 choices.className='expert-options'
 article.append(choices)
 const out=document.createElement('output')
 function answer(value){
  const correct=value===q.answer
  if(marks&&!marks.has(id))marks.set(id,correct)
  recordAnswer(expertIndex,id,correct)
  choices.querySelectorAll('button').forEach(b=>b.disabled=true)
  out.innerHTML='<div class="result">'+(correct?'':'<b class="wrong">你選了 '+value+'</b>')+
  '<b class="right">'+(correct?'答對了！':'正解 ')+q.answer+'</b></div><div class="breakdown"><h3>答案解析</h3><p>'+q.why+'</p><b>判斷重點</b><p>'+q.tip+'</p></div>'
  button('回到解析',()=>out.scrollIntoView({block:'start'}),'choice',choices)
  const actions=document.createElement('div')
  actions.className='score-actions'
  article.append(actions)
  button('查看題目',()=>dialog.scrollTop=0,'choice',actions)
  if(!correct)button('再試一次',()=>expertQuiz(order,pos,marks),'choice',actions)
  if(!marks)button('我的進度',progress,'primary',actions)
  else if(pos+1<order.length)button('下一題 →',()=>expertQuiz(order,pos+1,marks),'primary',actions)
  else button('看評級',()=>expertResult(marks),'primary',actions)
  out.scrollIntoView({block:'start'})
 }
 for(const v of shuffle([...q.options]))button(v,()=>answer(v),'choice',choices)
 article.append(out)
}

function recordAnswer(i,j,correct){
 const id=i+'-'+j
 state.total++
 if(correct)state.right++
 state.miss=state.miss.filter(x=>x!==id)
 if(!correct)state.miss.push(id)
 save()
}
let state={done:[],total:0,right:0,miss:[]},temporary=false
try{Object.assign(state,JSON.parse(localStorage.getItem('mj16-v1')))}catch{temporary=true}
function save(){
 try{localStorage.setItem('mj16-v1',JSON.stringify(state))}catch{temporary=true}
 render()
}
function render(){
 $('#count').textContent='已完成 '+state.done.length+' / 4 班'
 for(const [selector,data,open] of [['#classes',lessons,study],['#games',games,quiz]]){
 const box=$(selector)
 box.innerHTML=''
 data.forEach(([name,desc,color,faces],i)=>{
 const el=document.createElement('button')
 el.className='card'
 el.innerHTML=(faces?'<div class="decor" style="--bg:'+color+'">'+tiles(faces)+'</div>':'')+'<small>'+(faces?(state.done.includes(i)?'✓ 已完成':'LESSON 0'+(i+1)):color.length+' 題')+'</small><h3>'+name+'<u>↗</u></h3><p>'+desc+'</p>'
 el.onclick=()=>data===games&&i===expertIndex?expertMenu():data===games&&i===scoreIndex?scoreMenu():open(i)
 box.append(el)
 })
 }
}
const article=$('article'),dialog=$('dialog')
function show(label,title,body){
 article.innerHTML='<small>'+label+'</small><h2>'+title+'</h2>'+body
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function button(name,action,style='primary',parent=article){
 const el=document.createElement('button')
 el.className=style
 el.innerHTML=name
 el.onclick=action
 parent.append(el)
}
const rack=s=>s?'<div class="rack">'+tiles(s.split(' '))+'</div>':''
function study(i,j=0){
 const [name,,,,pages]=lessons[i], [title,desc,hand]=pages[j]
 show(name+'　'+(j+1)+' / '+pages.length,title,rack(hand)+'<p>'+desc+'</p>')
 if(j)button('上一頁',()=>study(i,j-1),'choice')
 if(j+1<pages.length)button('下一頁 →',()=>study(i,j+1))
 else button('完成課程，開始練習',()=>{
 if(!state.done.includes(i))state.done.push(i)
 save()
 quiz([1,0,2,3][i])
 })
}
function practiceExplanation(i,j,value,answer,why){
 let example,tip
 if(i===0){
 const eye=j?'白':'東'
 example=j?'1條 2條 3條 白 白':'3條 4條 5條 東 東|4條 5條 6條 東 東'
 tip=value===eye?'打掉一張'+eye+'會拆掉唯一的對子，還留下孤張'+answer+'。':
 value.endsWith('條')?'打掉'+value+'會拆掉唯一還差一張的條子搭，留下的條子和'+answer+'無法搭在一起。':
 value===answer?'先找出四組已完成的順子和一對眼，再比較剩下三張能否互相搭配。':
 '打掉'+value+'後，原有的四組順子無法全部保留，孤張'+answer+'也還需要處理。'
 }else if(i===1){
 example=['1條 2條 3條 白 白','3條 4條 5條 東 東|4條 5條 6條 東 東','東 東 東 南 南|南 南 南 東 東'][j]
 tip=['再摸白雖能成刻，1、2 條卻不能當眼。摸 1 條或 4 條也湊不出完整順子。',
 '摸東後剩下的 4、5 條不能當眼。摸 4 或 5 條只會讓其中一張成對，另一張仍落單。',
 '兩對都能換角色。'+(answer===value?'只列一種會漏掉另一種。':'你還漏了'+(value==='東'?'南':'東')+'，它也能補成刻子。')][j]
 }else if(i===2){
 const risk=value===answer?(j?'4筒':'5萬'):value
 const n=Number(risk[0]),s=risk[1]
 example=[n-1,n,n+1].map(k=>k+s).join(' ')
 tip='例如對手有 '+(n-1)+s+' 和 '+(n+1)+s+'，就可能等 '+risk+' 補順子。即使同一張數牌已出現三次，也不能排除這種聽法。'
 }else{
 example=j?'3條 4條 5條|4條 5條 6條':'4筒 5筒 6筒'
 tip=j?'例如留下 4、5 條可等 3 或 6 條。拆聽後得重新湊搭，連莊本身不會增加你做成大牌的機會。':
 '下家可能用 4、6 筒等 5 筒。你還差兩步才聽牌，剩餘摸牌機會少，先打最後一張發，下一巡再評估。'
 }
 const label=['完成後的搭子與將眼','胡牌後的局部牌型','對手可能組成的順子','牌型示例'][i]
 return '<div class="breakdown"><h3>答案解析</h3><p>'+why+'</p><b>'+label+'</b>'+
 '<div class="examples">'+example.split('|').map(row=>rack(row)).join('')+'</div><b>'+
 (value===answer?'判斷重點':'為什麼這樣選容易出錯？')+'</b><p>'+tip+'</p></div>'
}
function quiz(i,j=0,order){
 const [name,,list]=games[i], [title,hand,choices,answer,why,rivers,body]=list[j]
 const pos=order?order.indexOf(j):j
 const start=Math.max(0,parseInt(answer)-Math.floor(Math.random()*4))
 const options=body?Array.from({length:4},(_,k)=>(start+k)+' 台'):choices
 const level=body?['初級','中級','高級'][Math.floor(j/10)]+'　':''
 show(name+'　'+level+(pos+1)+' / '+(order||list).length,title,body?body:rivers?rivers.map((s,k)=>['上家','對家','下家'][k]+rack(s)).join(''):options?rack(hand):'<p>點選要打出的牌</p><div class="rack"></div>')
 const out=document.createElement('output')
 if(!body)article.querySelector('h2').classList.add('practice-title')
 function choose(value){
 const correct=value===answer
 article.querySelectorAll('button').forEach(el=>el.disabled=true)
 recordAnswer(i,j,correct)
 const mistake=correct?'':'<b class="wrong">你選了 '+value+'</b>'
 out.innerHTML='<div class="result">'+mistake+'<b class="right">'+(correct?'答對了！':'正解 ')+answer+'</b></div>'+(body?why:practiceExplanation(i,j,value,answer,why))
 const actions=document.createElement('div')
 actions.className='score-actions'
 article.append(actions)
 const score=article.querySelector('.score')
 button(body?'查看牌面':'查看題目',()=>{
 if(!body){dialog.scrollTop=0;return}
 score.querySelector('details').open=false
 score.scrollIntoView({block:'start'})
 },'choice',actions)
 button('回到解析',()=>out.scrollIntoView({block:'start'}),'choice',score||article)
 if(!body)article.insertBefore(article.lastElementChild,out)
 if(!correct)button('再試一次',()=>quiz(i,j,order),'choice',actions)
 if(!body && j+1<list.length)button('下一題 →',()=>quiz(i,j+1),'primary',actions)
 else if(order && pos+1<order.length)button('下一題 →',()=>quiz(i,order[pos+1],order),'primary',actions)
 else button('查看進度',progress,'primary',actions)
 if(body)button('重選難度',scoreMenu,'choice',out)
 out.scrollIntoView({block:'start'})

 }
 for(const v of options||hand.split(' '))button(options?v:tile(v),()=>choose(v),options?'choice':'',$('article .rack')&&!options?$('article .rack'):article)
 article.append(out)
}
function progress(){
 show('我的進度','已完成 '+state.done.length+' / 4 班','<p>累計答對 '+state.right+' / '+state.total+' 題　'+(state.total?'正確率 '+Math.round(state.right/state.total*100)+'%':'')+'</p><p>'+(temporary?'瀏覽器無法儲存，進度僅保留至重新整理。':'進度儲存在此瀏覽器，重答也計入正確率。')+'</p><h3>待複習錯題（'+state.miss.length+'）</h3>')
 for(const id of state.miss){
 const [i,j]=id.split('-').map(Number)
 button(games[i][0]+' 第 '+(j+1)+' 題',()=>i===expertIndex?expertQuiz([j],0,null):quiz(i,j),'choice')
 }
 button('繼續學習 →',resume)
}
function resume(){study(lessons.findIndex((_,i)=>!state.done.includes(i))===-1?0:lessons.findIndex((_,i)=>!state.done.includes(i)))}
$('#record').onclick=progress
$('#start').onclick=resume
render()

function setupBanner(){
 const hero=$('.hero'),slides=$('.slides'),pause=$('.pause')
 const dots=hero.querySelectorAll('.dot')
 const move=step=>select((current+step+dots.length)%dots.length)
 let current=0,timer,hover=false,touch=null
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 function schedule(){
  clearTimeout(timer)
  if(!paused&&!hover&&!document.hidden&&!dialog.open&&touch===null&&!$('.intro').contains(document.activeElement))
   timer=setTimeout(()=>move(1),5000)
 }
 function select(index){
  current=index
  slides.style.transform='translateX(-'+index*100+'%)'
  dots.forEach((dot,i)=>{
   dot.setAttribute('aria-current',String(i===index))
   slides.children[i].inert=i!==index
  })
  schedule()
 }
 function updatePause(){
  pause.textContent=paused?'▶':'Ⅱ'
  pause.setAttribute('aria-label',paused?'播放輪播':'暫停輪播')
  schedule()
 }
 pause.onclick=()=>{paused=!paused;updatePause()}
 $('.controls button:first-child').onclick=()=>move(-1)
 pause.previousElementSibling.onclick=()=>move(1)
 dots.forEach((dot,i)=>dot.onclick=()=>select(i))
 hero.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;schedule()}}
 hero.onpointerleave=()=>{hover=false;schedule()}
 hero.onfocusin=schedule
 hero.onfocusout=()=>queueMicrotask(schedule)
 hero.onpointerdown=e=>{
  if(e.pointerType==='mouse'||!e.isPrimary)return
  touch=e
  schedule()
 }
 hero.onpointercancel=()=>{touch=null;schedule()}
 hero.onpointerup=e=>{
  if(!touch||e.pointerId!==touch.pointerId)return
  const dx=e.clientX-touch.clientX,dy=e.clientY-touch.clientY
  touch=null
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1)
  else schedule()
 }
 document.addEventListener('visibilitychange',schedule)
 dialog.addEventListener('close',schedule)
 updatePause()
}
setupBanner()
