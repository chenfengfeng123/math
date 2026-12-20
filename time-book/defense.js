// 战场用百分比坐标，换屏幕方向时不改变距离和速度。
const partners=[[0,1],[4,5],[8,10],[12,13],[16,18],[20,22],[24,25],[28,29]]
const ammo=['玉璧','玉璧','剑气','','秦印','秦印','竹简','','唐诗','青花','墨锋','','宋词','青瓷','磁针','','水流','鼎鸣','斧刃','','羽扇','鼓声','弩箭','','船锚','船炮','刀光','','笔锋','彩釉','飞箭','']
const verse={}
for(const [,author,poem] of poems){
  const [name,title]=author.split(' · ')
  const poet=cards.find(c=>c.name===name)
  if(!poet) continue
  const lines=poem.split(/[，。？\s]+/).filter(Boolean)
  ;(verse[poet.id]??=[]).push(...lines.map(line=>({title,line})))
}
const guide='左手左右移动对准 · 右手按住连射 · 点敌弹可拦截'
function releaseControls(){
  if(duel){duel.left=duel.right=duel.holding=false}
}
function stepMovement(direction,dt=.12){
  const d=duel
  if(!d?.road?.isConnected||modal.open) return
  d.x=Math.max(8,Math.min(92,d.x+direction*55*dt))
  move(d.hero,d.x,88)
  d.aim.style.left=d.x+'%'
}
document.addEventListener('keydown',e=>{
  if(!duel?.road?.isConnected||modal.open) return
  const key=e.key.toLowerCase()
  if(['arrowleft','a','arrowright','d',' '].includes(key)) e.preventDefault()
  if(key==='arrowleft'||key==='a') duel.left=true
  if(key==='arrowright'||key==='d') duel.right=true
  if(key===' '&&!e.repeat){duel.holding=true;fire()}
})
document.addEventListener('keyup',e=>{
  if(!duel) return
  const key=e.key.toLowerCase()
  if(key==='arrowleft'||key==='a') duel.left=false
  if(key==='arrowright'||key==='d') duel.right=false
  if(key===' ') duel.holding=false
})
window.addEventListener('blur',releaseControls)
const bossHP=i=>(mode?195:155)+level(i)*(mode?43:37)
const weaponFX=id=>[2,26].includes(id)?'blade':[18,24].includes(id)?'axe':[22,30].includes(id)?'arrow':id===16?'water':[8,10,12,28].includes(id)?'ink':'jade'
const enemyFX=['blade','jade','fire','ink','rock','arrow','fire','jade']
function battleVoice(line){
  if(sound) read(line)
}
function impact(kind,x,y){
  flash('hitRing fx-'+kind,x,y)
  for(let i=0;i<4;i++){
    const spark=element('hitSpark fx-'+kind,x,y)
    spark.style.setProperty('--dx',Math.cos(i*Math.PI/2+.5)*38+'px')
    spark.style.setProperty('--dy',Math.sin(i*Math.PI/2+.5)*38+'px')
    spark.addEventListener('animationend',()=>spark.remove(),{once:true})
  }
}
function begin(){
  const selected=deck.find(id=>!cards[id].effect)
  if(selected===undefined) return toast('请带上至少一张可以连发的普通卡')
  if(deck.some(id=>!stock(id))) return prepare()
  player.deck=[...deck]
  for(const id of deck) player.stock[id]--
  save()
  const max=mode?54:68
  duel={hp:max,max,x:50,left:false,right:false,rank:level(era),rounds:Object.fromEntries(deck.map(id=>[id,capacity(cards[id])])),towers:[],selected,wave:1,bonus:0,invincible:0,
    count:0,shots:[],cooldown:0,questions:[],revived:false,verses:{8:0,12:0}}
  startWave()
  battleVoice('战意已燃，全力出击！')
}
function startWave(){
  const d=duel
  d.total=(mode?6:5)+d.wave+Math.floor(d.rank/3)
  d.spawned=0
  d.delay=0
  d.enemies=[]
  d.bonus=0
  d.clearing=0
  if(d.wave===1) fight()
  else battleQuiz('battle')
}
function power(id){
  return cards[id].atk+duel.bonus+(partners.some(pair=>pair.includes(id)&&pair.every(x=>deck.includes(x)))?3:0)
}
function pauseBattle(){
  releaseControls()
  popup('守关暂停',`<p>左手按住左右键横移，右手按住攻击连射。武器沿角色前方直线飞行，对准后敌人会亮起金框。射偏也会消耗弹药。电脑可用 A / D 或方向键移动，空格攻击。</p>
  <p>每五发修复一次。点击飞来的敌弹即可击碎。卡牌用尽后会消失，宫殿和宝塔也有射击次数。</p>
  <p>${chapters[era].boss} · ${chapters[era].skill}</p>
  <div class="actions">${btn('sound',sound?'关闭声音':'开启声音','soft')}${btn('retreat','撤退','soft')}${btn('close','继续守关')}</div>`)
}
function selectCard(id){
  const d=duel
  if(id!==undefined&&!d.rounds[id]) return
  d.selected=id
  for(const el of document.querySelectorAll('.slot')){
    el.setAttribute('aria-pressed',id===Number(el.value))
  }
  const c=cards[id]
  $('.trigger').disabled=!c
  $('.trigger b').textContent=!c?'空弹':c.effect?'施放':'攻击'
  $('.skill').textContent=c?(c.effect||c.name+' · '+ammo[id]+'　攻击 '+power(id)+'　每五发修复 '+Math.ceil(c.def/5)):'弹药耗尽'
  $('.guide').textContent=c?.effect?c.name+' · 本局一次':guide
}
function spend(id){
  const d=duel
  const slot=$('.slot[value="'+id+'"]')
  if(--d.rounds[id]>0){
    slot.querySelector('i').textContent=d.rounds[id]
    return
  }
  slot.remove()
  const available=deck.filter(n=>d.rounds[n])
  const next=available.find(n=>!cards[n].effect)??available[0]
  if(next===undefined||cards[next].effect||cards[id].effect) d.holding=false
  selectCard(next)
}
function paintLife(){
  const d=duel
  $('.durability i').style.width=100*d.hp/d.max+'%'
  $('.durability strong').textContent=d.hp+' / '+d.max
  $('.barricade').classList.toggle('danger',d.hp<=d.max*.3)
  $('.barricade').classList.toggle('protected',d.invincible>0)
}
function fight(){
  const d=duel
  releaseControls()
  d.shots=[]
  d.bolts=[]
  d.cooldown=0
  page('battle',`<section class="defense">
    <div class="front">
      <div class="hud">
        <div class="wave"><b>${chapters[era].name}</b><span>第 ${d.wave} / 3 波</span></div>
        <div class="wallHP">${icon('def')}<div class="durability"><i></i><strong></strong></div></div>
        ${circle('pauseBattle','pause','暂停守关')}
      </div>
      <div class="road theme${era%4}">
        <div class="portal"></div>
        <div class="barricade"><span></span></div>
        <div class="sprite hero pos${mode}"></div>
        <div class="aimLine" aria-hidden="true"></div>
        <div class="tally"></div>
        <div class="chapterTag">${d.wave===3?chapters[era].boss:'守住防线'}</div>
      </div>
    </div>
    <div class="console">
      <div class="skill"></div>
      <div class="rack">${deck.filter(id=>d.rounds[id]).map(id=>`<button class="slot" value="${id}" data-do="selectCard ${id}" aria-label="${cards[id].name}">
        ${art(id)}<span>${cards[id].name}</span><i>${cards[id].effect?'绝':d.rounds[id]}</i></button>`).join('')}</div>
      <div class="battleControls"><div class="steering" role="group" aria-label="左右移动">
        <button type="button" class="steer" data-steer="-1" aria-label="向左移动">◀</button>
        <button type="button" class="steer" data-steer="1" aria-label="向右移动">▶</button>
      </div><span class="aimHint" role="status">左右移动<br>对准再攻击</span>${btn('fire',icon('atk')+'<b>攻击</b>','trigger')}</div>
      <span class="guide"></span>
    </div>
  </section>`,'')
  d.road=$('.road')
  d.tally=$('.tally')
  d.hero=$('.hero')
  d.aim=$('.aimLine')
  stepMovement(0)
  for(const button of document.querySelectorAll('.steer')){
    const direction=Number(button.dataset.steer),key=direction<0?'left':'right'
    button.onpointerdown=e=>{
      if(e.button!==0) return
      e.preventDefault()
      button.setPointerCapture(e.pointerId)
      d[key]=true
    }
    button.onlostpointercapture=button.onpointerup=button.onpointercancel=()=>{d[key]=false}
    button.oncontextmenu=e=>e.preventDefault()
  }
  d.towers.forEach(building)
  d.enemies.forEach(drawEnemy)
  paintLife()
  selectCard(d.selected)
  const trigger=$('.trigger')
  trigger.onpointerdown=e=>{
    if(e.button!==0) return
    trigger.setPointerCapture(e.pointerId)
    d.holding=true
    tones([587],.1)
    fire()
  }
  trigger.onlostpointercapture=trigger.onpointerup=trigger.onpointercancel=()=>{d.holding=false}
  trigger.oncontextmenu=e=>e.preventDefault()
  let last=performance.now()
  function frame(now){
    if(duel!==d||!d.road.isConnected) return
    const dt=Math.min(.08,(now-last)/1000)
    last=now
    if(!modal.open&&!document.hidden) tick(dt)
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&document.body.classList.contains('battle')&&!modal.open) pauseBattle()
})
function element(cls,x,y,html=''){
  const el=document.createElement('div')
  el.className=cls
  el.innerHTML=html
  move(el,x,y)
  duel.road.append(el)
  return el
}
function move(el,x,y){
  el.style.left=x+'%'
  el.style.top=y+'%'
}
function flash(cls,x,y,text=''){
  const el=element(cls,x,y,text)
  el.addEventListener('animationend',()=>el.remove(),{once:true})
}
function drawEnemy(e){
  e.el=element('foe'+(e.boss?' chief':''),e.x,e.y,
    `<div class="sprite pos${era%4} ${era>=4?'later':''}"></div><div class="enemyLife"><i></i></div>${e.boss?'<b>'+chapters[era].boss+' <span></span></b>':''}`)
  paintEnemy(e)
}
function paintEnemy(e){
  e.el.querySelector('i').style.width=100*e.hp/e.max+'%'
  if(e.boss) e.el.querySelector('b span').textContent=e.hp+'/'+e.max
}
function spawn(){
  const d=duel, index=d.spawned++
  const boss=d.wave===3&&index===d.total-1
  const max=boss?bossHP(era):(mode?20:16)+2*(d.wave-1)+d.rank*2
  const lanes=[28,72,50,15,85,39,61,22,78,47]
  const lane=boss?50:lanes[index%lanes.length]
  const travel=(mode?5.8:7)-d.rank*.25-(d.wave-1)*.4+(boss?.9:0)
  const shootDelay=boss ? .45 : .35+index%3*.2
  const e={x:50,y:boss?21:15,lane,boss,max,hp:max,pace:60/travel,swing:0,shoot:shootDelay,armor:boss&&era===1?3:0}
  d.enemies.push(e)
  drawEnemy(e)
  d.delay=(mode?.88:1.08)-d.rank*.03-d.wave*.055
  if(boss){tones([247,196,165],.42);battleVoice('首领现身，迎战！')}
}
function hurt(e,n){
  if(e.hp<=0) return
  const hit=Math.min(e.hp,Math.max(1,n-e.armor))
  e.hp-=hit
  if(e.hp<=0){
    e.el.remove()
    flash('burst',e.x,e.y)
    tones([740],.12)
  }else{
    paintEnemy(e)
    e.el.animate([{filter:'brightness(2)'},{filter:'none'}],180)
  }
  flash('points',e.x,e.y-4,'−'+hit)
}
function repair(n){
  duel.hp=Math.min(duel.max,duel.hp+n)
  paintLife()
}
function strike(damage,x,fx){
  if(duel.invincible>0) return
  duel.hp=Math.max(0,duel.hp-damage)
  flash('points loss',x,77,'−'+damage)
  impact(fx,x,77)
  if(duel.hp>0&&duel.hp<=duel.max*.3&&!duel.warned){
    duel.warned=true
    battleVoice('防线告急，速速拦截！')
  }
  $('.barricade').animate([{filter:'brightness(2)'},{filter:'none'}],240)
  tones([150,110],.15)
  paintLife()
}
function clash(e){
  e.swing=e.boss?.9:1.15
  strike(e.boss?13+duel.rank:mode?7:5,e.x,e.boss?enemyFX[era]:'fire')
  if(e.boss&&era===3&&duel.invincible<=0){
    e.hp=Math.min(e.max,e.hp+6)
    paintEnemy(e)
  }
}
function shoot(e){
  const d=duel
  const rage=e.boss&&era===7&&e.hp<e.max/2
  e.shoot=e.boss?(rage?.7:1.85-d.rank*.12):mode?1.85:2.25
  const count=e.boss?(d.rank>=6?3:era===5?2:1):1
  const damage=e.boss?Math.ceil((11+d.rank)/count):(mode?4:3)+Math.floor(d.rank/4)
  const fx=e.boss?enemyFX[era]:'fire'
  flash('muzzle enemyMuzzle fx-'+fx,e.x,e.y)
  for(let i=0;i<count;i++){
    const el=element('bolt fx-'+fx+(e.boss?' heavy':''),e.x,e.y)
    el.innerHTML='<span class="weaponCore"></span>'
    const end=e.x+(i-(count-1)/2)*23
    const bolt={el,x:e.x,y:e.y,end,damage,fx,t:0,time:2*Math.max(.48,(77-e.y)/(rage?78:e.boss?52:44))}
    d.bolts.push(bolt)
    el.onpointerdown=()=>{
      if(modal.open) return
      el.remove()
      tones([1046],.12)
      impact(fx,parseFloat(el.style.left),parseFloat(el.style.top))
      flash('burst',parseFloat(el.style.left),parseFloat(el.style.top))
    }
  }
  if(e.boss) tones([196,165],.22)
}
function clearBolts(){
  for(const b of duel.bolts) b.el.remove()
  duel.bolts=[]
}
function fly(dt){
  for(const b of duel.bolts){
    if(!b.el.isConnected) continue
    b.t+=dt/b.time
    if(b.t>=1){
      strike(b.damage,b.end,b.fx)
      b.el.remove()
    }else move(b.el,b.x+(b.end-b.x)*b.t,b.y+(77-b.y)*b.t)
  }
  duel.bolts=duel.bolts.filter(b=>b.el.isConnected)
}
function building(t){
  t.el=element('sprite structure pos'+(t.single?2:3),t.x,85,'<b>'+t.left+'</b>')
}
function cast(id){
  const d=duel
  if(id===7&&!d.enemies.some(e=>e.hp>0)) return
  if(id===7||id===23) clearBolts()
  if(id===7){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      d.road.animate([0,-7,6,-5,4,0].map(y=>({transform:'translateY('+y+'px)'})),{duration:330,iterations:2})
    }
    tones([130,98,73,65],.55)
    flash('quake',50,55)
    flash('spell',50,43,'统一六国')
    d.enemies.forEach(e=>hurt(e,e.max+3))
  }else if(id===3||id===19||id===23){
    if(id===3) d.invincible=5
    if(id===19) repair(18)
    for(const e of d.enemies){
      if(id!==23){e.y=Math.max(15,e.y-24);e.swing=0}
      hurt(e,id===23?90:15)
    }
    flash('spell',50,54,cards[id].name)
    paintLife()
  }else{
    const x=[15,85].find(x=>!d.towers.some(t=>t.x===x))
    if(!x)return toast('两侧都有建筑，请等一个空位')
    if(id===27) clearBolts()
    const tower={id,wait:.35,x,single:id===11||id===31,left:12}
    d.towers.push(tower)
    building(tower)
    if(id===11) repair(20)
    if(id===31){d.invincible=6;paintLife()}
  }
  chime()
  battleVoice('破阵！')
  spend(id)
}
function fire(){
  const d=duel
  if(!d||!d.road.isConnected||modal.open||d.clearing) return
  const id=d.selected
  if(!d.rounds[id]) return
  if(cards[id].effect) return cast(id)
  if(d.cooldown>0) return
  if(!d.enemies.some(e=>e.hp>0)) return
  d.cooldown=.32
  if(++d.count%5===0) repair(Math.ceil(cards[id].def/5))
  const poem=verse[id]
  const text=poem&&poem[d.verses[id]++%poem.length]
  if(text) $('.guide').textContent=cards[id].name+'《'+text.title+'》 · '+text.line
  const cls=poem?'verseShot':id<=1?'jadeShot':'relicShot'
  const fx=weaponFX(id)
  const el=element('missile '+cls+' fx-'+fx,d.x,83,text?.line||(id>1?art(id===4?5:id):''))
  flash('muzzle fx-'+fx,d.x,83)
  d.shots.push({el,x:d.x,y:83,fx,damage:power(id)})
  tones([poem?988:659],.16)
  spend(id)
}
function tick(dt){
  const d=duel
  if(d.clearing){
    d.clearing-=dt
    if(d.clearing<=0){
      if(d.wave===3) victory()
      else { d.wave++;startWave() }
    }
    return
  }
  if(d.spawned<d.total&&(d.delay-=dt)<=0) spawn()
  stepMovement(Number(d.right)-Number(d.left),dt)
  if(d.invincible>0&&(d.invincible-=dt)<=0) paintLife()
  const wind=era===2&&d.enemies.some(e=>e.boss&&e.hp>0)
  for(const e of d.enemies){
    if(e.hp<=0) continue
    const speed=e.boss&&era===0&&e.y>42?1.7:wind&&!e.boss?1.45:1
    const edge=e.boss?69:73
    e.y=Math.min(edge,e.y+e.pace*speed*dt)
    e.x=50+(e.lane-50)*Math.min(1,(e.y-15)/14)
    move(e.el,e.x,e.y)
    if((e.shoot-=dt)<=0) shoot(e)
    if(e.y===edge&&(e.swing-=dt)<=0) clash(e)
  }
  fly(dt)
  if(!d.hp) return defeat()
  let aimed=false
  for(const e of d.enemies){
    const aligned=e.hp>0&&Math.abs(e.x-d.x)<(e.boss?12:7)
    e.el.classList.toggle('inSight',aligned)
    aimed||=aligned
  }
  d.aim.classList.toggle('locked',aimed)
  const aimHint=$('.aimHint'),hint=aimed?'已对准 · 可连射':'左右移动，对准再攻击'
  if(aimHint.textContent!==hint) aimHint.textContent=hint
  d.cooldown-=dt
  if(d.holding) fire()
  for(const shot of d.shots){
    const {el}=shot,nextY=shot.y-115*dt
    const target=d.enemies.filter(e=>e.hp>0&&Math.abs(e.x-shot.x)<(e.boss?12:7)&&e.y+4>=nextY&&e.y-4<=shot.y).sort((a,b)=>b.y-a.y)[0]
    if(target){
      impact(shot.fx,shot.x,target.y)
      hurt(target,shot.damage)
      el.remove()
    }else if(nextY<3) el.remove()
    else {shot.y=nextY;move(el,shot.x,shot.y)}
  }
  d.shots=d.shots.filter(s=>s.el.isConnected)
  for(const t of d.towers){
    if((t.wait-=dt)>0||!d.enemies.some(e=>e.hp>0)) continue
    const palace=t.single
    t.wait=palace ? .82 : 1.25
    t.el.querySelector('b').textContent=--t.left
    if(!t.left) t.el.remove()
    for(const e of d.enemies){
      if(e.hp<=0) continue
      const beam=element('beam',t.x,84)
      beam.animate([{left:e.x+'%',top:e.y+'%'}],230).onfinish=()=>beam.remove()
      hurt(e,(palace?19:10)+(t.id>15?6:0))
      impact('jade',e.x,e.y)
      if(palace) break
    }
  }
  d.towers=d.towers.filter(t=>t.left>0)
  d.enemies=d.enemies.filter(e=>e.hp>0)
  const progress='击退 '+(d.spawned-d.enemies.length)+' / '+d.total
  if(d.tally.textContent!==progress) d.tally.textContent=progress
  if(!d.enemies.length&&d.spawned===d.total){
    clearBolts()
    d.clearing=1.1
    d.holding=false
    flash('spell',50,34,d.wave===3?'迷雾散去':'守住了！')
  }else if(d.selected===undefined&&!d.shots.length&&!d.towers.length){
    defeat()
  }
}
