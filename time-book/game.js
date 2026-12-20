const $ = sel => document.querySelector(sel)
const main = $('main'), modal = $('dialog')
const paths = {
  pause:'M8 5v14M16 5v14',
  sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
  mute:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 2.8q-1 .3-1 2.2 M12 17h.01',
  full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  back:'M20 12H4m7-7-7 7 7 7', next:'M9 5l7 7-7 7', close:'M5 5l14 14M5 19 19 5',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  shop:'M4 11v10h16V11M2 9l3-6h14l3 6q-2 5-5 1-2 4-5 0-2 4-5 0-3 4-5-1zM10 21v-6h4v6',
  cards:'M9 5h12v16H9zM5 17 2 4l12-2M15 10l2 3-2 3-2-3z',
  energy:'M14 2 4 14h7l-1 8 10-13h-7z',
  atk:'M5 19 20 4m-1 6 2-7-7 2L6 14l4 4zM3 13l8 8M3 19l2 2',
  def:'M12 2 3 6q0 13 9 16 9-3 9-16z', check:'M4 13l5 5L20 6',
  lock:'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',
  heart:'M12 21S2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3q0 6-10 13z',
}
const icon = k => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
const btn = (act,label,cls='primary',title='') => `<button type="button" data-do="${act}" class="${cls}" ${title?`aria-label="${title}" title="${title}"`:''}>${label}</button>`
const circle = (a,k,t) => btn(a,icon(k),'circle',t)
const art = (id,boss=false) => {
  const n=boss?2:4
  const extra=id>=n*n
  id%=n*n
  return `<span class="art ${boss?'boss':''} ${extra?'extra':''}" style="background-position:${id%n*100/(n-1)}% ${Math.floor(id/n)*100/(n-1)}%"></span>`
}
const roles=['小朋友','大朋友']
let mode, player, sound=true, catalog, era, deck, duel, quiz, toastTimer
const key = ()=>'timebook.v1.'+mode
const shuffle = list => {
  const out=[...list]
  for(let i=out.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[out[i],out[j]]=[out[j],out[i]]
  }
  return out
}
function toast(s){
  clearTimeout(toastTimer)
  $('#notice').textContent=s
  toastTimer=setTimeout(()=>$('#notice').textContent='',2400)
}
function save(){
  try { localStorage.setItem(key(),JSON.stringify(player)) }
  catch { toast('浏览器未允许存档，进度只在本次游玩有效') }
}
function learn(id){
  if(!player.known.includes(id)) player.known.push(id)
}
function enter(m){
  mode=m
  const starter=[16,18,0,2,8]
  player={owned:starter,known:[...starter],energy:20,cleared:[],right:0,deck:[...starter]}
  try { player=JSON.parse(localStorage.getItem(key())) || player } catch {}
  // 旧版拥有的每种卡发一份库存，收集记录和已点亮的旧书页不变。
  player.stock??=Object.fromEntries(player.owned.map(id=>[id,1]))
  player.loot??=[]
  save()
  if(player.loot.length) return loot()
  hub()
}
const narrator=new Audio()
let narration=0, voiceLoading
function loadVoices(){
  if(typeof voiceFiles!=='undefined') return Promise.resolve()
  if(!voiceLoading) voiceLoading=new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src='assets/voice-index.js'
    script.onload=resolve
    script.onerror=()=>{script.remove();voiceLoading=null;reject(new Error('voice index'))}
    document.head.append(script)
  })
  return voiceLoading
}
function stopVoice(){
  narration++
  narrator.onended=null
  narrator.onerror=null
  narrator.pause()
  if(narrator.src.startsWith('blob:')) URL.revokeObjectURL(narrator.src)
  narrator.removeAttribute('src')
  narrator.load()
}
async function read(lines,manual=false){
  if(!lines || (!manual && !sound)) return
  stopVoice()
  const current=narration
  let sources
  // 单文件离线版继续使用内嵌音频，网页版只请求当前要读的片段。
  if(typeof voiceClips!=='undefined'){
    const clips=[].concat(lines).map(line=>voiceClips[line])
    if(clips.includes(undefined)) return toast('暂缺这段配音')
    const bytes=clips.map(clip=>Uint8Array.from(atob(clip),c=>c.charCodeAt(0)))
    sources=[URL.createObjectURL(new Blob(bytes,{type:'audio/mpeg'}))]
  }else{
    try { await loadVoices() }
    catch { if(current===narration) toast('配音加载失败，请点击朗读重试');return }
    if(current!==narration) return
    sources=[].concat(lines).map(line=>voiceFiles[line])
    if(sources.includes(undefined)) return toast('暂缺这段配音')
  }
  let index=0
  function play(){
    narrator.src=sources[index]
    narrator.play().catch(e=>{
      if(current===narration&&e.name!=='AbortError') toast('无法播放配音，请点击朗读重试')
    })
  }
  narrator.onended=()=>{if(current===narration&&++index<sources.length) play()}
  narrator.onerror=()=>{if(current===narration) toast('配音加载失败，请点击朗读重试')}
  play()
}
function tones(notes,duration){
  const Context=window.AudioContext||window.webkitAudioContext
  if(!sound || !Context) return
  const ac=tones.ctx??=new Context()
  ac.resume()
  notes.forEach((f,i)=>{
    const o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime+i*.1
    o.frequency.value=f
    g.gain.setValueAtTime(0,t)
    g.gain.linearRampToValueAtTime(.075,t+.004)
    g.gain.exponentialRampToValueAtTime(.001,t+duration)
    o.connect(g).connect(ac.destination)
    o.start(t);o.stop(t+duration)
  })
}
const chime=(win=true)=>tones(win?[523,659,784]:[392,330],.36)
function header(back){
  $('header').innerHTML=`<div class="tools">${back?circle(back,'back','返回'):''}
    ${player?btn('profile',`<span class="avatar m${mode}"></span>${roles[mode]}`,'profile')+`<span class="energy">${icon('energy')}${player.energy}</span>`:''}</div>
    <div class="tools">${circle('sound',sound?'sound':'mute',sound?'关闭自动朗读和音效':'开启自动朗读和音效')}
    ${document.fullscreenEnabled?circle('full','full','切换全屏'):''}${circle('help','help','玩法说明')}</div>`
}
function closePop(){
  stopVoice()
  modal.close()
}
function popup(title,body){
  closePop()
  modal.innerHTML=circle('close','close','关闭')+`<h2 id="dialogTitle">${title}</h2>`+body
  modal.showModal()
}
let reviewTimer
function page(name,content,back='hub'){
  clearTimeout(reviewTimer)
  document.onvisibilitychange=null
  closePop()
  $('#notice').textContent=''
  document.body.className=name
  header(back)
  main.innerHTML=content
  window.scrollTo(0,0)
}
const replay = btn('read',icon('sound')+' 朗读','soft')
const heading=(title,note='')=>`<h1>${title}</h1>${note?`<p class="note">${note}</p>`:''}`
function start(){
  player=duel=null
  page('start',`<section class="cover">
    <div class="brand"><h1>时光书</h1><span class="seal">华夏</span></div>
    <div class="sub"><i></i>历史奇旅<i></i></div>
    <div class="pair">${roles.map((name,i)=>btn('enter '+i,`
    <span class="portrait"></span>
    <span class="paper"><strong>${name}</strong>
    <span class="go">${i?'进阶挑战':'趣味启蒙'}${icon('next')}</span></span>
    <span class="filigree"></span>`,'role m'+i)).join('')}</div>
    <div class="hint">${icon('book')}选择身份，开启你的历史之旅</div>
    <a class="siteHome" href="../index.html">← 返回学科首页</a>
  </section>`,'')
}
function help(){
  popup('探险指南',`<div class="prose">
    <p>迷雾困住了《时光书》里的故事。答题收集能量，带上卡牌，挑战八位历史人物的迷雾化身，点亮书页！</p>
    <p><b>小朋友</b> · 三选一，自动读题，小怪跑得慢，防线更坚固。<br><b>大朋友</b> · 四选一，辨析史料，挑战更强的守护者。</p>
    <p><b>自由练习</b>　答对得能量，通史试炼奖励翻倍。解锁图鉴后，可在杂货铺兑换出战卡。两种身份在本浏览器分别存档。</p>
    <p><b>守住防线</b>　选一张卡，点攻击或按住连发。左右移动对准怪物后，子弹才会命中，射偏也会消耗弹药。小怪撞线时会扣耐久，随后还会不断攻打防线。</p>
    <p><b>守住三波</b>　每次换波都能答题增强攻击。出战时每张入选卡扣一份库存，撤退也消耗。每张卡都有弹量，用尽后自动换卡。点敌弹可以拦截。首领倒下后记得拾取掉落的宝物。防线失守时有一次答题修复机会。</p>
    <p>讲解页停留 5 秒后可以继续，随时可以点朗读重听。插图为艺术想象，守护者、技能和战斗情节为虚构。</p></div>${btn('close','知道了')}`)
}
const badges=()=>chapters.filter((_,i)=>cards.slice(i*4,i*4+4).every(c=>player.owned.includes(c.id)))
function profile(){
  popup(roles[mode]+'的行囊',`<p>答对 ${player.right} 题 · 收集 ${player.owned.length} / ${cards.length} 张卡</p>
    <p>点亮 ${player.cleared.length} / ${chapters.length} 页 · 能量 ${player.energy}</p>
    <p>${badges().map(c=>'✦ '+c.title).join('　')||'集齐任一篇章的四张卡，就能获得专属称号。'}</p>
    <p class="note">进度自动保存在本机当前浏览器</p>${btn('start','切换身份')}`)
}
const level=i=>route.indexOf(i)
const unlocked=i=>level(i)<=Math.max(-1,...player.cleared.map(level))+1
const stock=id=>player.stock[id]||0
const available=()=>player.owned.filter(id=>stock(id)>0)
function gain(id){
  if(!player.owned.includes(id)) player.owned.push(id)
  player.stock[id]=stock(id)+1
  learn(id)
}
function hub(){
  duel=null
  const n=player.cleared.length
  page('hub',`<section class="lobby">${heading(n===route.length?'时光书已点亮':'朝代之门',`已点亮 ${n} / ${route.length} 页　·　${badges().at(-1)?.title||'时光探险家'}`)}
    <div class="gates">${route.map((i,k)=>{
      const c=chapters[i],lit=player.cleared.includes(i)
      return btn('story '+i,`${art(i,true)}<span class="gateName"><small>第${'一二三四五六七八'[k]}页</small><strong>${c.name}</strong>
      <span>${icon(lit?'check':unlocked(i)?'next':'lock')} ${c.boss}</span></span>`,'gate '+(lit?'lit':unlocked(i)?'current':'locked'))
    }).join('')}</div>
    <nav>${btn('rooms',icon('book')+'时光小书房','primary')}${btn('shop',icon('shop')+'时光杂货铺','orange')}${btn('book',icon('cards')+'卡牌图鉴','soft')}</nav></section>`,'start')
}
function rooms(){
  duel=null
  const choices=[['tang',10,'唐诗填字','补全诗句'],['song',12,'宋词填字','补全词句'],['culture',1,'珍宝阁','看图识物与人物'],['all',6,'通史试炼台','综合挑战 · 双倍能量']]
  page('rooms',`<section class="lobby">${heading('时光小书房','诗韵小阁可选唐诗或宋词，完成整卷还有额外奖励')}
    <div class="gates">${choices.map(([key,id,title,text])=>btn('practice '+key,art(id)+`<span class="gateName"><strong>${title}</strong><span>${text}</span></span>`,'gate')).join('')}</div></section>`)
}
const capacity=c=>c.effect?1:c.kind==='器物'?18:16
const stats=c=>c.effect?'绝招 · 一次':`<span class="atk">${icon('atk')}${c.atk}</span> · ${capacity(c)} 发`
function card(c,action,tag='',cls=''){
  return btn(action,`${art(c.id)}<strong>${c.name}</strong><small>${stats(c)}</small>${tag?`<span class="tag">${tag}</span>`:''}`,'card '+cls)
}
// 高阶补给除了能量，还要求通过前面的关卡。
function requirement(c){
  if(c.id===7) return 5
  return c.price>=60?Math.max(2,level(c.era)-1):c.price>=40?1:0
}
function library(shop){
  catalog=shop?'shop':'book'
  const count=shop?available().length:player.known.length
  page('library',`<section class="sheet">${heading(shop?'时光杂货铺':'卡牌图鉴',`${shop?'有库存':'已发现'} ${count} / ${cards.length}　·　${shop?'角标显示价格，出战时每张卡消耗一份':'库存耗尽后仍可重听故事'}`)}
    ${shop?'<div class="actions">'+btn('supply','补给包 · 30 能量','orange')+btn('rooms','答题赚能量','soft')+'</div>':''}
    <div class="grid">${cards.map(c=>{
      const hidden=!shop&&!player.known.includes(c.id),need=requirement(c)
      const tag=shop?(need>player.cleared.length?'通关 '+need+' 章':icon('energy')+c.price):hidden?'未发现':'库存 '+stock(c.id)
      return card(c,'detail '+c.id,tag,hidden?'locked':'')
    }).join('')}</div>${btn(shop?'book':'shop',shop?'查看图鉴':'前往杂货铺','soft')}</section>`)
}
function detail(id){
  const c=cards[id],need=requirement(c)
  if(catalog==='book'&&!player.known.includes(id)) return toast('答对相关题目、通过本章或兑换卡牌即可发现')
  popup(c.name,`<div class="inspect">${art(id)}<div>${chapters[c.era].name} · ${c.kind}卡<p>${stats(c)}</p>${c.effect||'防护 '+c.def} · 库存 ${stock(id)}</div></div>
    <p class="prose">${c.text}</p><div class="actions">${replay}
    ${player.cleared.length<need?btn('close','通关 '+need+' 章后可兑换','soft'):player.energy>=c.price?btn('buy '+id,icon('energy')+c.price+' 兑换一份'):btn('rooms','去赚能量（差 '+(c.price-player.energy)+'）')}</div>`)
}
function supply(){
  popup('行军补给包','<p>大禹、石斧、秦简各一份，共 50 发。还可以和自己的库存搭配。</p>'+ (player.energy>=30?btn('buy -1','30 能量兑换'):btn('rooms','去赚能量（差 '+(30-player.energy)+'）')))
}
function buy(id){
  const bundle=id===-1,price=bundle?30:cards[id].price
  if(player.energy<price||(!bundle&&player.cleared.length<requirement(cards[id]))) return
  player.energy-=price
  for(const n of bundle?[16,18,6]:[id]) gain(n)
  const y=scrollY
  save();chime()
  library(catalog==='shop')
  scrollTo(0,y)
  toast(bundle?'已补充 3 张卡 · 50 发':'已补充「'+cards[id].name+'」')
}

function historyQ(id){
  const [cardId,prompt,options,text]=(mode?senior:junior)[id]
  return {id:cardId,prompt,choices:options.split(' '),text,picture:cardId%4===1||cardId%4===2}
}
function verseQ(index,step){
  const [id,author,poem,pairs,desc]=poems[index]
  const choices=[...pairs.split(' ')[step].split('/')[mode]]
  return {id,author,prompt:poem.replace(choices[0],'□'),choices,text:poem+' '+desc}
}
const roomNames={tang:'诗韵小阁 · 唐诗',song:'诗韵小阁 · 宋词',culture:'珍宝阁',all:'通史试炼台'}
function practice(key){
  const verses=shuffle(poems.flatMap((p,i)=>(p[0]<12)===(key==='tang')?[i]:[]))
  let list
  if(key==='tang'||key==='song'){
    list=verses.flatMap(i=>[verseQ(i,0),verseQ(i,1)])
  }else{
    const pool=cards.filter(c=>key==='all'||!c.effect).map(c=>historyQ(c.id))
    if(key==='all') pool.push(...poems.map((_,i)=>verseQ(i,Math.floor(Math.random()*2))))
    list=shuffle(pool).slice(0,6)
    if(key==='all'&&!list.some(q=>q.author)) list[2]=verseQ(verses[0],0)
  }
  quiz={list,key,index:0,reward:0,score:0}
  showQuestion()
}
function showQuestion(){
  const q=quiz.list[quiz.index]
  q.labels=shuffle(q.choices)
  quiz.feedback=null
  const {key,index,list}=quiz
  const title=duel?(key==='revive'?'时光逆转 · 答对再战':'知识觉醒 · 下波攻击 +4'):roomNames[key]
  const caption=duel?chapters[era].name+' · 第 '+duel.wave+' 波':`第 ${index+1} / ${list.length} 题　·　本次能量 +${quiz.reward}`
  page('quiz',`<section class="sheet compact">${heading(title,caption)}
    <div class="prompt">${q.picture?art(q.id):''}
    <div>${q.author?`<small>${q.author} · 请选择缺字</small>`:''}<h3>${q.prompt}</h3></div></div>
    <div class="options">${q.labels.map((v,i)=>btn('answer '+i,`<b>${'ABCD'[i]}</b>${v}`,'option')).join('')}</div>
    <div class="actions">${replay}${duel&&key!=='revive'?btn('fight','跳过加成','soft'):''}</div>
    </section>`,duel?'retreat':'rooms')
  if(!mode) read(readable())
}
function readable(){
  if(modal.open) return modal.querySelector('.prose')?.innerText
  if(document.body.className==='quiz'){
    const q=quiz.list[quiz.index]
    return quiz.feedback || [q.prompt,...q.labels]
  }
  return main.querySelector('.prose')?.innerText
}
function answer(i){
  if(quiz.feedback) return
  const {list,key,index}=quiz,q=list[index],correct=q.choices[0],ok=q.labels[i]===correct
  const poem=key==='tang'||key==='song'
  const bonus=poem && index%2===1 && quiz.previous && ok
  const egg=ok&&!duel&&!bonus&&q.id<16&&Math.random()<.12
  const amount=ok? (key==='all'?20:10)+(bonus?10:0)+(egg?5:0):0
  quiz.previous=ok
  if(ok){
    quiz.score++
    player.right++
    learn(q.id)
    player.energy+=amount
    quiz.reward+=amount
    save()
  }
  const revive=key==='revive'
  if(duel) duel.bonus=ok&&!revive?4:0
  const verdict=ok?'答对啦！':'答案是“'+correct+'”'
  quiz.feedback=[verdict,q.text]
  const end=index===list.length-1
  const label=duel?(revive?(ok?'修复防线，继续守关':'查看结果'):'迎战下一波'):(end?'查看收获':'下一题')
  const extra=egg?['“璧”下是玉，“壁”下是土。','秦简里的“简”，上面正是竹字头。','李白还被称作青莲居士。','宋词里的“如梦令”是词牌名。'][q.id>>2]:''
  page('quiz',`<section class="sheet compact result">
    ${heading(verdict,ok?`能量 +${amount}${bonus?' · 整卷全对！':''}${duel&&!revive?' · 攻击 +4':''}`:'你选了“'+q.labels[i]+'”'+(duel&&!revive?' · 仍可正常攻击':''))}
    <div class="prompt">${art(q.id)}<p class="prose">${q.text}</p></div>
    ${extra?'<p>✦ 彩蛋 +5　'+extra+'</p>':''}
    <div class="actions">${replay}${btn('next',label+icon('next'))}</div></section>`,duel?'retreat':'rooms')
  waitForReview()
  chime(ok);read(quiz.feedback)
}
// 倒计时只累计讲解页在前台的时间。重听不会重新计时。
function waitForReview(){
  const button=main.querySelector('[data-do="next"]')
  const label=button.innerHTML
  const counter=document.createElement('span')
  button.disabled=true
  button.querySelector('svg').replaceWith(counter)
  quiz.remaining=5000
  let started=null
  function update(){
    clearTimeout(reviewTimer)
    const now=performance.now()
    if(started!==null) quiz.remaining-=now-started
    started=document.hidden?null:now
    if(quiz.remaining<=0){
      button.disabled=false
      button.innerHTML=label
      document.onvisibilitychange=null
    }else{
      counter.textContent=Math.ceil(quiz.remaining/1000)+'秒'
      if(!document.hidden) reviewTimer=setTimeout(update,quiz.remaining%1000||1000)
    }
  }
  document.onvisibilitychange=update
  update()
}
function next(){
  if(quiz.remaining>0) return
  if(duel){
    if(quiz.key==='revive'){
      if(!quiz.previous) return defeat()
      duel.hp=35
      duel.invincible=3
    }
    return fight()
  }
  if(++quiz.index<quiz.list.length) return showQuestion()
  page('result',`<section class="sheet compact">${heading('本次收获',roomNames[quiz.key])}
    <h3>答对 ${quiz.score} / ${quiz.list.length} 题　·　能量 +${quiz.reward}</h3>
    <div class="actions">${btn('practice '+quiz.key,'再来一轮','soft')}${btn('shop','去换卡')}${btn('rooms','回书房','soft')}</div></section>`)
}

function story(i){
  duel=null
  if(!unlocked(i)) return toast('先点亮「'+chapters[route[level(i)-1]].name+'」即可开启')
  era=i
  deck=[...new Set([...player.deck,...available()])].filter(id=>stock(id)).slice(0,5)
  const c=chapters[i]
  page('story',`<section class="sheet compact">
    ${heading(c.name,'迷雾化身 · '+c.boss)}
    <div class="prompt">${art(i,true)}<p class="prose">${c.intro}</p></div>
    <p class="note">首领生命 ${bossHP(i)} · ${c.skill}</p>
    <div class="actions">${replay}${btn('prepare','挑选手牌'+icon('next'))}</div></section>`)
  read(c.intro)
}
function prepare(){
  const usable=available()
  const shots=deck.reduce((s,id)=>s+(cards[id].effect?0:capacity(cards[id])),0)
  const suggested=(mode?50:44)+level(era)*4
  page('prepare',`<section class="sheet">${heading('出战 '+deck.length+' / 5　·　'+shots+' 发','开战时每张选中卡扣一份库存，失败或撤退也会消耗。图鉴永久保留。')}
    <div class="grid">${usable.map(i=>card(cards[i],'pick '+i,(deck.includes(i)?icon('check'):'')+' ×'+stock(i),deck.includes(i)?'picked':'')).join('')}</div>
    <p class="${shots<suggested?'warning':'note'}">${!shots?'至少要有一张普通卡':chapters[era].name+'建议带 '+suggested+' 发'+(level(era)>4?'，给首领留一张强卡':'，搭档同队攻击 +3')}</p>
    <div class="actions">${btn('pairs','搭档','soft')}${btn('shop','去补给','soft')}${shots?btn('begin','消耗 '+deck.length+' 张出战'):btn('rooms','答题赚能量')}</div></section>`,'story '+era)
}
function pick(i){
  const y=scrollY
  if(deck.includes(i)) deck=deck.filter(v=>v!==i)
  else if(deck.length===5) return toast('最多五张，先取消一张已选卡')
  else deck.push(i)
  prepare()
  scrollTo(0,y)
}
function battleQuiz(key){
  if(!duel.questions.length) duel.questions=shuffle([0,1,2,3].map(i=>era*4+i))
  quiz={list:[historyQ(duel.questions.pop())],key,index:0,score:0,reward:0}
  showQuestion()
}
function defeat(){
  const spent=duel.selected===undefined&&!duel.towers.length
  page('defeat',`<section class="sheet compact">${heading(spent?'弹药耗尽':'防线失守',duel.revived||spent?'出战卡已消耗，补充装备后再来挑战。':'答对一题，恢复 35 点耐久并获得 3 秒保护')}
    <div class="actions">${btn('rooms','回书房','soft')}${btn('shop','去补给','orange')}${btn('story '+era,'重新选牌','soft')}${duel.revived||spent?'':btn('revive','时光逆转')}</div></section>`)
  battleVoice('防线失守，整军再战！')
}
function victory(){
  const fresh=!player.cleared.includes(era)
  if(fresh){
    player.cleared.push(era)
    player.energy+=30
    for(let i=0;i<4;i++) learn(era*4+i)
  }
  const prizes=[[18,16,2],[2,0,6],[6,4,10],[22,20,23],[10,8,11],[14,12,15],[26,24,27],[30,28,31]]
  player.loot=prizes[level(era)].slice()
  player.rewardEra=era
  player.firstWin=fresh
  save();chime()
  duel=null
  loot()
  battleVoice('胜负已分，凯旋！')
}
function loot(){
  era=player.rewardEra
  page('loot',`<section class="drops"><h1>${chapters[era].boss}已败退</h1>
    <p>胜利奖励 · 只能选一件<br>点击领取后，其余奖励将消失</p>
    <div class="treasures">${player.loot.map(id=>{
      const c=cards[id]
      return btn('take '+id,art(id)+'<b>'+c.name+'</b><span class="rewardStats">'+(c.effect?c.effect:`<span>攻击 <strong>${c.atk}</strong></span><span>弹量 <strong>${capacity(c)}</strong> 发</span><span>每5发修复${Math.ceil(c.def/5)}点</span><span>间隔 0.32 秒</span>`)+`</span><span class="claim">选择这件 ${icon('next')}</span>`,'treasure')
    }).join('')}</div>
    <small>领取 1 份库存 · 下次出战即可使用</small></section>`,'')
}
function take(id){
  if(!player.loot.includes(id)) return
  gain(id)
  player.loot=[]
  save();chime()
  const c=chapters[era],nextId=route[level(era)+1]??route.find(i=>!player.cleared.includes(i))
  page('result',`<section class="sheet compact">
    ${heading(player.cleared.length===route.length?'整本时光书已点亮！':c.name+'篇已点亮',player.firstWin?'首次通关 · 能量 +30 · 战利品已入库':'重温成功 · 战利品已入库')}
    <div class="souvenirs">${[0,1,2,3].map(i=>art(i+era*4)).join('')}</div>
    <p>已领取「${cards[id].name}」× 1</p><p class="prose">${c.recap}</p>
    <div class="actions">${replay}${btn('hub','朝代之门','soft')}${nextId!==undefined?btn('story '+nextId,'下一篇'):btn('book','查看图鉴')}</div></section>`)
  read(c.recap)
}
const actions={
  start,enter,hub,profile,help,rooms,practice,answer,next,story,prepare,pick,begin,selectCard,fire,pauseBattle,fight,buy,detail,supply,take,
  shop:()=>library(true),book:()=>library(false),close:closePop,
  read:()=>read(readable(),true),
  pairs:()=>popup('历史搭档',chapters.map(c=>'<p>'+c.pair+'</p>').join('')+'<p class="note">搭档一起上场，两张卡攻击各加 3。普通卡每发射五次，按防护值修复防线。</p>'+btn('close','返回选牌')),
  retreat:()=>popup('暂时撤退？','<p>已获得的能量和图鉴会保留，本次出战卡已消耗，下次需重新选牌。</p><div class="actions">'+btn('hub','撤退','soft')+btn('close','继续对战')+'</div>'),
  revive:()=>{duel.revived=true;battleQuiz('revive')},
  sound:()=>{
    sound=!sound
    if(!sound) stopVoice()
    else chime()
    header($('header .tools:first-child .circle')?.dataset.do)
    if(modal.open) modal.querySelector('[data-do="sound"]').textContent=sound?'关闭声音':'开启声音'
    toast(sound?'已开启自动朗读和音效':'已关闭自动朗读和音效')
  },
  full:async()=>{
    try { if(document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen() }
    catch { toast('浏览器暂不支持全屏') }
  },
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b || b.disabled) return
  if(b.dataset.steer){if(!e.detail) stepMovement(Number(b.dataset.steer));return}
  const [action,arg]=b.dataset.do.split(' ')
  if(action==='fire' && e.detail) return
  tones([action==='close'||b.classList.contains('circle')?587:880],.11)
  actions[action](arg!==undefined&&!isNaN(arg)?Number(arg):arg)
})
modal.addEventListener('cancel',stopVoice)
$('.petals').innerHTML=Array.from({length:12},(_,i)=>`<i style="left:${(i*37)%105}%;animation-delay:-${i*2.36}s;animation-duration:${11+i%6}s"></i>`).join('')
start()
