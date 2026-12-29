// 教學桌規。手牌含胡牌張，宣告的槓另列。一般五組一對，不採特殊胡法。
const Tai = (function(M){
 const points={平胡:2,碰碰胡:4,混一色:4,清一色:8,字一色:16,小三元:4,大三元:8,
  小四喜:8,大四喜:16,三暗刻:2,四暗刻:5,五暗刻:8,門清一摸三:3}
 const winds=[...'東南西北']
 function score({hand,melds=[],tile,source,seat,round='東',dealer='東',from,streak=0,
                 flowers=[],last=false,state={}}){
  const self=source==='draw'||source==='replacement'
  if(![seat,round,dealer].every(w=>winds.includes(w))||!Number.isInteger(streak)||streak<0||
     !hand.includes(tile)||!flowers.every(f=>M.flowers.includes(f))||new Set(flowers).size!==flowers.length||
     (self?from!=null:(!['discard','addedKong'].includes(source)||!winds.includes(from)||from===seat||state.win))||
     (source==='replacement'&&!melds.some(m=>m.tiles.length===4)))throw Error('胡牌事件不合法')
  if(source==='addedKong'&&M.count(hand.concat(melds.flatMap(m=>m.tiles)),tile)!==1)
   throw Error('補槓者已持有其餘三張')
  const ways=M.wins(hand,melds)
  if(!ways.length)throw Error('未組成五組一對')
  const waiting=M.waits(M.remove(hand,[tile]),melds)
  const closed=melds.every(m=>m.type==='closedKong')
  const cards=hand.concat(melds.flatMap(m=>m.tiles))
  const suits=new Set(cards.filter(t=>t.length===2).map(t=>t[1]))
  const honors=cards.some(t=>t.length===1)
  let best
  for(const {sets,eye} of ways){
   // -1 表示胡在將眼，其他位置為手內面子，不可胡在已宣告的副露。
   for(let i=-1;i<sets.length;i++){
    if(i<0?eye!==tile:!sets[i].includes(tile))continue
    const items=[],notes=[]
    const add=(name,reason,n=points[name])=>{
     if(!Number.isInteger(n)||n<1)throw Error('未定義台數 '+name)
     items.push({name,n,reason})
    }
    const pungs=sets.concat(melds.map(m=>m.tiles)).filter(g=>g[0]===g[1]).map(g=>g[0])
    const hidden=sets.filter((g,j)=>g[0]===g[1]&&(self||i!==j)).map(g=>g[0])
     .concat(melds.filter(m=>m.type==='closedKong').map(m=>m.tiles[0]))
    if(closed&&self){
     add('門清一摸三','門清、自摸和獎勵各 1 台。')
     notes.push('門清和自摸已包含，不再另加。')
    }else{
     if(closed)add('門清','沒有吃、碰或明槓，暗槓不破門清。',1)
     else notes.push('已吃、碰或明槓，不計門清。')
     if(self)add('自摸','自行摸進 '+tile+'。',1)
    }
    if(!self&&i>=0&&sets[i][0]===sets[i][1])notes.push('胡別人打出的 '+tile+' 才完成的刻子不算暗刻。')
    if(hidden.length>=3)add(['三暗刻','四暗刻','五暗刻'][hidden.length-3],hidden.join('、')+' 為暗刻或暗槓，只取最高項。')
    if(pungs.length===5)add('碰碰胡','五組面子都是刻子或槓。')
    const dragons=pungs.filter(t=>'中發白'.includes(t))
    const windSets=pungs.filter(t=>winds.includes(t))
    if(dragons.length===3||dragons.length===2&&'中發白'.includes(eye)){
     add(dragons.length===3?'大三元':'小三元',dragons.join('、')+' 成刻或槓'+(dragons.length===2?'，以'+eye+'作眼。':'。'))
     notes.push('三元刻已包含，不再分別計台。')
    }else for(const t of dragons)add(({中:'紅中',發:'發財',白:'白板'})[t],t+'已成刻或槓。',1)
    if(windSets.length===4||windSets.length===3&&winds.includes(eye)){
     add(windSets.length===4?'大四喜':'小四喜',windSets.join('、')+' 成刻或槓'+(windSets.length===3?'，以'+eye+'作眼。':'。'))
     notes.push('四喜不另加圈風或門風。')
    }else{
     if(windSets.includes(round))add('圈風'+round,round+'風刻或槓符合圈風。',1)
     if(windSets.includes(seat))add('門風'+seat,seat+'風刻或槓符合座位。',1)
     if(windSets.includes(round)&&round===seat)notes.push('同時符合圈風和門風，可分別計台。')
    }
    if(!suits.size)add('字一色','所有牌都是字牌。')
    else if(suits.size===1)add(honors?'混一色':'清一色','只有'+[...suits][0]+'子'+(honors?'和字牌。':'，沒有字牌。'))
    const g=sets[i]
    const twoSided=g&&M.sequence(g)&&((tile===g[0]&&+g[2][0]<9)||(tile===g[2]&&+g[0][0]>1))
    if(waiting.length===1)add('獨聽','整手只聽 '+tile+'。',1)
    if(!self&&!honors&&!flowers.length&&!pungs.length&&twoSided&&waiting.length>1)
     add('平胡','全順、無字無花，兩面聽且由別家打出。')
    else if(!pungs.length)notes.push('平胡須全順、無字無花、兩面聽且非自摸。')
    for(const f of flowers){
     if(M.flowers.indexOf(f)%4===winds.indexOf(seat))add('正花'+f,f+'對應'+seat+'家。',1)
     else notes.push(f+'不是'+seat+'家的正花。')
    }
    if(seat===dealer||from===dealer){
     add('莊家',seat===dealer?'莊家胡牌。':'莊家放槍。',1)
     if(streak)add('連莊','連 '+streak+' 拉 '+streak+'，每連一次加 2 台。',2*streak)
    }
    if(source==='addedKong')add('搶槓胡','胡別家的補槓牌，由補槓者放槍。',1)
    if(source==='replacement')add('槓上開花','槓後從牌尾補牌自摸。',1)
    if(last)add(self?'海底撈月':'河底撈魚',self?'最後一張自摸。':'最後一張捨牌放槍。',1)
    const total=items.reduce((n,item)=>n+item.n,0)
    if(!best||total>best.total)best={total,items,notes,sets,eye,winIndex:i,waiting}
   }
  }
  return best
 }
 return {score,points}
})(typeof module==='undefined'?Mahjong:require('./mahjong-engine.js'))
if(typeof module!=='undefined')module.exports=Tai
