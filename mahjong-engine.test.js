// 執行 node --test mahjong-engine.test.js。獨立枚舉先選將眼，再驗證面子。
const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const M=require('./mahjong-engine')
const Tai=require('./mahjong-scoring')
const ui={setAttribute(){},append(){},addEventListener(){},querySelectorAll(){return []},previousElementSibling:{}}
const context={clearTimeout,Mahjong:M,Tai,document:{querySelector:()=>ui,createElement:()=>({...ui}),addEventListener(){}},
 matchMedia:()=>({matches:true}),localStorage:{getItem:()=>null}}
const {expert,games,examples,unpack,expand,addExpert,fixed}=vm.runInNewContext(
 fs.readFileSync(__dirname+'/app.js','utf8')+'\n;({expert,games,examples,unpack,expand,addExpert,fixed})',context)
test('30 題高手挑戰與 4 道舊題回歸',()=>{

const deck=[...'東南西北中發白',...[...'萬筒條'].flatMap(s=>Array.from({length:9},(_,i)=>i+1+s))]
const drop=(h,...a)=>{h=h.slice();for(let t of a){assert(h.includes(t));h.splice(h.indexOf(t),1)}return h}
function groups(h){
 if(!h.length)return true
 const t=h[0],n=Number(t[0])
 if(h[2]===t&&groups(h.slice(3)))return true
 const u=(n+1)+t[1],v=(n+2)+t[1]
 return n<=7&&h.includes(u)&&h.includes(v)&&groups(drop(h,t,u,v))
}
function hu(h){
 const a=h.slice().sort()
 return a.some((t,i)=>t===a[i+1]&&groups(drop(a,t,t)))
}
const listen=h=>deck.filter(t=>h.filter(x=>x===t).length<4&&hu(h.concat(t)))
assert.equal(expert.length,30)
for(const old of ['11234567','22234567','22345678','12344567']){
 const h=unpack(fixed+old+'萬');assert(hu(h)&&M.wins(h).length)
 assert.throws(()=>addExpert(0,'',fixed+old+'萬',32,'東/西/北','',['a'],'',''),/已胡牌/)
}
for(const [i,q] of expert.entries()){
 const h=q.hand,vis=h.concat(...q.rivers,unpack(q.meld.slice(3)))
 const left=t=>4-vis.filter(v=>t===v).length
 assert(vis.every(t=>deck.includes(t)&&left(t)>=0))
 if(q.meld)for(let g of q.meld.slice(3).split(' '))assert(groups(unpack(g)))
 assert.equal(h.length,[1,4].includes(q.category)?16:17)
 assert(!hu(h));assert(q.options.includes(q.answer)&&q.why&&q.tip)
 if(i<6){
 let vals=q.options.map(v=>{
 let w=listen(drop(h,v)),n=w.reduce((a,t)=>a+left(t),0)
 assert(q.why.includes('打 '+v+'　'+(w.length?'聽 '+w.join('、')+'，未見 '+n+' 張':'未聽牌')))
 return n})
 assert(vals.slice(1).every(n=>n<vals[0]));assert.equal(q.answer,q.options[0])
 }else if(i<11){
 let w=listen(h);assert.equal(w.join('、'),q.answer);for(let t of w)assert(q.tip.includes(t+' × '+left(t)))
 }else if(i<17){
 assert.equal(q.answer,['北','條子','白','仍可能改聽6條','1萬','可能雙碰或兩面'][i-11])
 if(i===11)assert(!left('北'))
 if(i===15)assert(!left('2萬'))
 }else if(i>=22&&i<=25){
 assert(!listen(h).length)
 let offered=q.rivers[[0,1,2,0][i-22]].at(-1)
 assert(!hu(h.concat(offered)))
 const plans=[
 [['12條 北','3條6條',7],['45條 北','3條',3]],
 [['東東 北','5條8條',8],['東東 白','',0]],[],
 [['34筒 白','5筒8筒',7],['67筒 白','2筒5筒',4],['46筒 白','',0]]
 ]
 if(i===24)assert(!h.includes(offered))
 for(let [take,expected,n] of plans[i-22]){
 let a=unpack(take);assert(groups([...a.slice(0,2),offered].sort()))
 let w=listen(drop(h,...a));assert.equal(w.join(''),expected);assert.equal(w.reduce((s,t)=>s+left(t),0),n)
 }
 }else{
 const safe={18:'東',20:'發',26:'南',27:'東',28:'白',29:'北'}[i]
 if(safe)assert(h.includes(safe)&&!left(safe))
 const results={}
 for(const t of new Set(h)){
 let w=listen(drop(h,t));if(w.length)results[t]=[w.join(''),w.reduce((s,t)=>s+left(t),0)]
 }
 assert.deepEqual(results,({
 17:{北:['3條6條',7]},18:{'5筒':['3條6條',7]},19:{'3條':['5條',1],'6條':['白2條5條',4]},
 20:{發:['5條8條',8]},21:{'1條':['3條',0],'4條':['3條',0]},29:{北:['1萬4萬7萬',11]}
 })[i]||{})
 }
}


})
test('120 題基礎練習與 30 題算台',()=>{
 assert.equal(games.flatMap(g=>g[2]).length,180)
 assert.deepEqual(Array.from(games.slice(0,4).flatMap((g,i)=>g[2].slice(0,[2,3,2,2][i])),q=>q[3]),
 ['中','南','3條','3條、6條','東、南','北','西','打發退守','維持兩面聽'])
 const expected=[2,1,2,1,2,1,1,2,2,4,2,3,5,5,5,6,2,4,5,5,8,10,4,9,8,17,2,6,7,14]
 examples.forEach(([line,open,win],i)=>{
  const g=line.split(' ').map(expand)
  assert.equal(g.flat().length,17)
  assert(g.slice(open).flat().includes(win))
  assert.equal(games[4][2][i][3],expected[i]+' 台')
  assert(!games[4][2][i][4].includes('undefined'))
 })
})
const hand=unpack('123456萬 123789筒 456條 東東')
const win={hand,tile:'東',source:'discard',seat:'南',from:'西'}
const names=x=>Tai.score({...win,...x}).items.map(i=>i.name)
const four=t=>Array(4).fill(t)
test('牌組、第五張、相公、暗槓折算及補牌',()=>{
 assert.equal(M.deck().length,144);assert.equal(M.deck(false).length,136)
 assert.throws(()=>M.check(hand))
 assert.throws(()=>M.check(hand,[],true,['東','東','東']))
 assert.throws(()=>M.check(hand,[],true,['10萬']))
 assert.throws(()=>M.cuts(hand))
 const p=M.kong({hand:unpack('1111萬 123789筒 456條 東東 23條')},'1萬','closedKong')
 const d=M.draw(p,['北','4條','春'])
 assert.equal(d.flowers[0],'春')
 assert.equal(d.hand.length,14);assert.equal(d.source,'replacement')
 const items=names({...d,tile:'4條',from:null})
 assert(items.includes('槓上開花')&&items.includes('門清一摸三'))
 assert.throws(()=>M.draw(p,[]))
})
test('過水限制所有胡牌，碰牌過水只限同張；不得搶暗槓',()=>{
 const p={seat:1,hand:unpack('123456萬 123789筒 東東 南南')}
 const skipped=M.respond([p],0,'東').players[0]
 assert(!M.claims(skipped,0,'東').length)
 assert.deepEqual(M.claims(skipped,0,'南').map(a=>a.type),['pong'])
 const state=M.pass(skipped.state,'pong')
 assert.deepEqual(M.claims({...p,state},0,'東').map(a=>a.type),['win'])
 assert.equal(M.claims({...p,state:M.pass(state,'draw')},0,'東').length,2)
 assert.equal(M.claims(p,0,'東','closedKong').length,0)
 assert.throws(()=>Tai.score({...win,state:skipped.state}))
})
test('上家限定，禁止吃後換牌，胡碰槓優先及截胡順位',()=>{
 const p={seat:1,hand:unpack('1234萬 123789筒 東東 南南 白白')}
 const take=unpack('23萬')
 for(const discard of ['1萬','4萬'])assert.throws(()=>M.callAndDiscard(p,0,'1萬',take,discard))
 assert.throws(()=>M.callAndDiscard(p,2,'1萬',take,'白'))
 assert.equal(M.callAndDiscard(p,0,'1萬',take,'白').hand.length,13)
 const requests=[{type:'win',seat:1},{type:'chi',seat:3},{type:'win',seat:0}]
 assert.equal(M.resolve(2,requests)[0].seat,0)
 assert.equal(M.resolve(2,requests,true).length,2)
 for(const type of ['pong','kong'])assert.equal(M.resolve(2,[requests[1],{seat:0,type}])[0].type,type)
})
test('明槓、搶補槓與海底',()=>{
 const p={seat:1,hand:unpack('111萬 123789筒 456條 東東 23條')}
 assert(M.openKong(p,0,'1萬').needsReplacement)
 const actor={seat:0,hand:unpack('1萬 123789筒 456條 東東 23條'),melds:[{type:'pong',tiles:four('1萬').slice(1)}]}
 const other={seat:1,hand:unpack('23萬 123456條 345678筒 白白'),declareWin:true}
 assert.equal(M.kong(actor,'1萬','addedKong',[other]).winners[0].seat,1)
 assert(M.kong(actor,'1萬','addedKong',[]).needsReplacement)
 assert(names({source:'addedKong',hand:other.hand.concat('1萬'),tile:'1萬'}).includes('搶槓胡'))
 assert(names({last:true}).includes('河底撈魚'))
 assert(names({last:true,source:'draw',from:null}).includes('海底撈月'))
})
test('四喜、字一色、莊家放槍及連莊',()=>{
 const all=unpack('東東東 南南南 西西西 北北北 中中中 白白')
 const n=names({hand:all,tile:'白'})
 assert(n.includes('大四喜')&&n.includes('字一色')&&n.includes('五暗刻'))
 assert(!n.some(s=>/圈風|門風|混一色|清一色/.test(s)))
 assert(names({hand:unpack('東東東 南南南 西西西 中中中 白白白 北北'),tile:'北'}).includes('小四喜'))
 assert.equal(Tai.score({...win,from:'東',streak:3}).total-Tai.score(win).total,7)
 assert.equal(Tai.score({...win,seat:'東'}).total-Tai.score(win).total,1)
})
test('三元互斥、對倒明暗刻、單吊、門清一摸三',()=>{
 const h=unpack('中中中 發發發 白白白 123萬 456筒 東東')
 const n=names({hand:h,tile:'中'})
 assert(n.includes('大三元')&&!n.some(t=>['紅中','發財','白板','三暗刻'].includes(t)))
 const self=names({hand:h,tile:'中',source:'draw',from:null})
 assert(self.includes('三暗刻')&&self.includes('門清一摸三')&&!self.includes('自摸'))
 assert(names({hand:h}).includes('獨聽'))
 assert(names({hand:unpack('中中中 發發發 白白 東東東 123萬 456筒'),tile:'白'}).includes('小三元'))
})
test('平胡排除自摸、花、邊張、中洞、單吊，採最高拆法',()=>{
 const h=unpack('123789萬 123789筒 456條 99條')
 const n=x=>names({hand:h,tile:'4條',...x}).includes('平胡')
 assert(n({}))
 for(const x of [{source:'draw',from:null},{flowers:['春']},{tile:'3萬'},{tile:'5條'},{tile:'9條'}])assert(!n(x))
 const many=unpack('111222333萬 123筒 456條 東東')
 assert(M.wins(many).length>1)
 assert(names({hand:many}).includes('三暗刻'))
})
test('禁止非法副露、重複花牌、搶暗槓及過水胡牌',()=>{
 assert.throws(()=>M.check(hand.slice(3),[{type:'chi',tiles:unpack('124條')}],true))
 assert.throws(()=>M.draw({hand:hand.slice(1)},['春','春','1萬']))
 assert.throws(()=>Tai.score({...win,source:'closedKong'}))
 assert.throws(()=>Tai.score({...win,source:'addedKong'}))
 assert.throws(()=>M.respond([{seat:1,hand:hand.slice(1)},{seat:1,hand:hand.slice(1)}],0,'白'))
 assert.throws(()=>Tai.score({...win,source:'discard',state:M.pass({},'skipWin')}))
})
test('搶胡時所有座位皆有機會，截胡先後依實際出牌者',()=>{
 const a={seat:1,hand:unpack('123456萬 123789筒 東東 23條'),choice:'win'}
 const b={seat:2,hand:unpack('123456筒 123789萬 西西 56條'),choice:'win'}
 assert.equal(M.respond([b,a],0,'4條').accepted[0].seat,1)
 assert.equal(M.respond([b,a],0,'4條',true).accepted.length,2)
})
test('一般胡法不接受七對加一刻，未見數為零仍可辨識牌型',()=>{
 assert(!M.wins(unpack('東東 南南 西西 北北 中中 發發 白白 111萬')).length)
 assert.deepEqual(M.waits(hand.slice(0,-1),[],['東','東','東']),[{tile:'東',left:0}])
})

test('六類題庫與每回抽樣，保留原始題號',()=>{
 const {sample,practiceExplanation}=vm.runInNewContext('({sample,practiceExplanation})',context)
 for(const [i,[,,bank]] of games.entries()){
  assert.equal(bank.length,30)
  const before=JSON.stringify(bank)
  assert.equal(new Set(bank.map(q=>JSON.stringify(q))).size,30)
  for(let k=0;k<50;k++){
   const ids=sample(i)
   assert.equal(ids.length,i<4?5:10)
   assert.equal(new Set(ids).size,ids.length)
   assert(ids.every(id=>bank[id]))
  }
  assert.equal(JSON.stringify(bank),before)
  if(i>=4)continue
  for(const [j,[title,hand,choices,answer,why,rivers]] of bank.entries()){
   const options=choices||hand.split(' ')
   assert(title&&why&&options.includes(answer))
   if(choices)assert.equal(new Set(options).size,options.length)
   if(i===0){
    const cards=hand.split(' ')
    assert(!M.wins(cards).length)
    assert.deepEqual(M.cuts(cards).filter(r=>r.targets.length).map(r=>r.tile),[answer])
   }
   if(i===2)assert.equal(M.count(rivers.join(' ').split(' '),answer),3)
   for(const pick of options){
    const html=practiceExplanation(i,j,pick,answer,why)
    assert(!/undefined|NaN|0萬|0筒|0條/.test(html),i+'-'+j)
    for(const [,file] of html.matchAll(/src="([^"]+)"/g))assert(fs.existsSync(__dirname+'/'+file),file)
   }
  }
 }
 for(let level=0;level<3;level++){
  assert.deepEqual(Array.from(sample(4,level)).sort((a,b)=>a-b),Array.from({length:10},(_,k)=>level*10+k))
 }
})
