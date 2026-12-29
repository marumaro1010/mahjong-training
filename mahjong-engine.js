// 座位依摸牌方向編號 0–3。手牌不含花牌和已宣告的面子。
const Mahjong = (() => {
 const kinds = [...'萬筒條'].flatMap(s => Array.from({length:9},(_,i)=>i+1+s)).concat([...'東南西北中發白'])
 const flowers = [...'春夏秋冬梅蘭竹菊']
 const deck = (withFlowers=true) => kinds.flatMap(t=>Array(4).fill(t)).concat(withFlowers?flowers:[])
 const count = (a,t) => a.filter(x=>x===t).length
 const valid = a => a.every(t=>kinds.includes(t)&&count(a,t)<=4)
 const same = a => a.every(t=>t===a[0])
 function sequence(a){
  const [x,y,z]=a.slice().sort()
  return a.length===3 && x.length===2 && y===Number(x[0])+1+x[1] && z===Number(x[0])+2+x[1]
 }
 function legalMeld({type,tiles}){
  if(!valid(tiles))return false
  if(type==='chi')return sequence(tiles)
  return same(tiles)&&(type==='pong'?tiles.length===3:
   ['kong','closedKong','addedKong'].includes(type)&&tiles.length===4)
 }
 const physical=(hand,melds)=>hand.concat(melds.flatMap(m=>m.tiles))
 function check(hand,melds=[],drawn=false,seen=[]){
  if(hand.length+3*melds.length!==(drawn?17:16)||!melds.every(legalMeld)||
     !valid(physical(hand,melds).concat(seen)))throw Error('手牌、副露或已見張數不合法')
 }
 function remove(hand,tiles){
  const rest=hand.slice()
  for(const t of tiles){
   const i=rest.indexOf(t)
   if(i<0)throw Error('手中沒有 '+t)
   rest.splice(i,1)
  }
  return rest
 }
 // 每次取最小牌，分別試作眼、刻子、順子，保留所有可行拆法。
 function split(hand,eye=null,sets=[],out=[]){
  if(!hand.length){
   if(eye)out.push({eye,sets})
   return out
  }
  const t=hand[0]
  if(!eye&&hand[1]===t)split(hand.slice(2),t,sets,out)
  if(hand[2]===t)split(hand.slice(3),eye,[...sets,hand.slice(0,3)],out)
  if(t.length===2&&Number(t[0])<=7){
   const run=[t,Number(t[0])+1+t[1],Number(t[0])+2+t[1]]
   if(run.every(v=>hand.includes(v)))split(remove(hand,run),eye,[...sets,run],out)
  }
  return out
 }
 function wins(hand,melds=[]){
  check(hand,melds,true)
  return split(hand.slice().sort())
 }
 function waits(hand,melds=[],seen=[]){
  check(hand,melds,false,seen)
  const own=physical(hand,melds)
  return kinds.filter(t=>count(own,t)<4&&split([...hand,t].sort()).length)
   .map(tile=>({tile,left:4-count(own,tile)-count(seen,tile)}))
 }
 function cuts(hand,melds=[],seen=[]){
  check(hand,melds,true,seen)
  if(wins(hand,melds).length)throw Error('已胡牌，不應出牌')
  return [...new Set(hand)].map(tile=>{
   const targets=waits(remove(hand,[tile]),melds,[...seen,tile])
   return {tile,targets,total:targets.reduce((n,t)=>n+t.left,0)}
  }).sort((a,b)=>b.total-a.total)
 }
 function pass(state={},event,tile){
  const next={win:!!state.win,pongs:[...(state.pongs||[])]}
  if(event==='draw')return {win:false,pongs:[]}
  if(event==='skipWin')next.win=true
  if(event==='skipPong'&&!next.pongs.includes(tile))next.pongs.push(tile)
  if(['chi','pong','kong','addedKong','closedKong'].includes(event))next.win=false
  return next
 }
 // from 為出牌者，補槓時為補槓者。暗槓不開放搶胡。
 function claims({hand,melds=[],seat,state={}},from,tile,source='discard'){
  if(![0,1,2,3].includes(seat)||![0,1,2,3].includes(from)||seat===from||
     !['discard','addedKong','closedKong'].includes(source))return []
  check(hand,melds,false,[tile])
  if(source==='closedKong')return []
  const options=[]
  if(!state.win&&wins([...hand,tile],melds).length)options.push({type:'win'})
  if(source==='addedKong')return options
  const n=count(hand,tile)
  if(n>=3)options.push({type:'kong',take:[tile,tile,tile]})
  if(n>=2&&!state.pongs?.includes(tile))options.push({type:'pong',take:[tile,tile]})
  if((from+1)%4===seat&&tile.length===2){
   for(let start=Number(tile[0])-2;start<=Number(tile[0]);start++){
    if(start<1||start>7)continue
    const take=[start,start+1,start+2].map(i=>i+tile[1]).filter(t=>t!==tile)
    if(!take.every(t=>hand.includes(t)))continue
    const discards=[...new Set(remove(hand,take))].filter(t=>!sequence([...take,t]))
    if(discards.length)options.push({type:'chi',take,discards})
   }
  }
  return options
 }
 // 已吃碰的牌從牌河移入副露，只計一次；回傳打牌後的手牌。
 function callAndDiscard(player,from,tile,take,discard){
  const action=claims(player,from,tile).find(a=>a.take?.length===2&&
   a.take.slice().sort().join()===take.slice().sort().join())
  if(!action||action.type==='chi'&&!action.discards.includes(discard))throw Error('吃碰或換牌不合法')
  const hand=remove(player.hand,[...take,discard])
  const melds=[...(player.melds||[]),{type:action.type,tiles:[...take,tile].sort()}]
  check(hand,melds,false,[discard])
  return {...player,hand,melds,state:pass(player.state,action.type)}
 }
 // 先收齊各家合法宣告再裁決，預設截胡，multiple 可開放一炮多響。
 function resolve(from,requests,multiple=false){
  const priority={win:3,pong:2,kong:2,chi:1}
  const sorted=requests.filter(r=>priority[r.type]&&r.seat!==from&&
   (r.type!=='chi'||r.seat===(from+1)%4)).sort((a,b)=>
    priority[b.type]-priority[a.type]||(a.seat-from+4)%4-(b.seat-from+4)%4)
  return multiple&&sorted[0]?.type==='win'?sorted.filter(r=>r.type==='win'):sorted.slice(0,1)
 }
 function respond(players,from,tile,multiple=false){
  const requests=[]
  if(new Set(players.map(p=>p.seat)).size!==players.length||
     !valid([tile,...players.flatMap(p=>physical(p.hand,p.melds||[]))]))throw Error('玩家或已見牌重複')
  const states=players.map(player=>{
   const available=claims(player,from,tile)
   const choice=player.choice||'pass'
   if(choice!=='pass'){
    if(!available.some(a=>a.type===choice))throw Error('非法宣告')
    requests.push({seat:player.seat,type:choice})
   }
   let state=player.state||{}
   if(choice!=='win'&&available.some(a=>a.type==='win'))state=pass(state,'skipWin')
   if(choice==='pass'&&available.some(a=>a.type==='pong'))state=pass(state,'skipPong',tile)
   return state
  })
  const accepted=resolve(from,requests,multiple)
  return {accepted,players:players.map((p,i)=>{
   const action=accepted.find(a=>a.seat===p.seat)
   return {...p,state:action?pass(states[i],action.type):states[i]}
  })}
 }
 function openKong(player,from,tile){
  if(!claims(player,from,tile).some(a=>a.type==='kong'))throw Error('無法明槓')
  const hand=remove(player.hand,[tile,tile,tile])
  const melds=[...(player.melds||[]),{type:'kong',tiles:Array(4).fill(tile)}]
  check(hand,melds)
  return {...player,hand,melds,state:pass(player.state,'kong'),needsReplacement:true}
 }
 // 補槓先開放搶槓。有人胡牌時原碰組不變，不再補摸。
 function kong(player,tile,type,opponents=[],multiple=false){
  const {hand,melds=[],seat,state}=player
  check(hand,melds,true)
  const index=melds.findIndex(m=>m.type==='pong'&&m.tiles[0]===tile)
  if(type!=='closedKong'&&(type!=='addedKong'||index<0))throw Error('無法宣告此槓')
  const rest=remove(hand,Array(type==='closedKong'?4:1).fill(tile))
  const next=melds.slice()
  const group={type,tiles:Array(4).fill(tile)}
  if(type==='addedKong'){
   if(!valid(physical(hand,melds).concat(opponents.flatMap(p=>physical(p.hand,p.melds||[])))))throw Error('搶槓牌數錯誤')
   const requests=opponents.filter(p=>p.declareWin&&claims(p,seat,tile,type).some(a=>a.type==='win'))
   const winners=resolve(seat,requests.map(p=>({seat:p.seat,type:'win'})),multiple)
   if(winners.length)return {winners,discarder:seat,source:type,tile}
   next[index]=group
  }else next.push(group)
  check(rest,next)
  return {...player,hand:rest,melds:next,state:pass(state,type),needsReplacement:true}
 }
 function draw(player,wall){
  const {hand,melds=[],needsReplacement=false}=player
  check(hand,melds)
  const left=wall.slice(),picked=[...(player.flowers||[])]
  const allFlowers=picked.concat(left.filter(t=>flowers.includes(t)))
  if(new Set(allFlowers).size!==allFlowers.length||!allFlowers.every(t=>flowers.includes(t)))throw Error('花牌不合法')
  check(hand,melds,false,left.filter(t=>!flowers.includes(t)))
  let tile,tail=needsReplacement
  do{
   if(!left.length)throw Error('牌牆已空')
   tile=tail?left.pop():left.shift()
   if(flowers.includes(tile)){picked.push(tile);tail=true}
  }while(flowers.includes(tile))
  check([...hand,tile],melds,true)
  return {...player,hand:[...hand,tile],state:pass({},'draw'),flowers:picked,
   source:needsReplacement?'replacement':'draw',last:left.length===0,wall:left,needsReplacement:false}
 }
 return {kinds,flowers,deck,count,valid,sequence,legalMeld,check,remove,wins,waits,cuts,pass,claims,resolve,respond,callAndDiscard,openKong,kong,draw}
})()
if(typeof module!=='undefined')module.exports=Mahjong
