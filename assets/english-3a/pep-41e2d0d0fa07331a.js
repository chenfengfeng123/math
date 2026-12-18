const units = [
  {
    name:'友谊岛',title:'Making friends',theme:'交朋友',mission:'和新朋友打招呼',
    pos:[20.7,42],crop:[63,58,584],
    words:'name名字 nice令人愉快的 ear耳朵 hand手 eye眼睛 mouth嘴巴 arm手臂 can可以 share分享 smile微笑 listen倾听 help帮助 say说 friend朋友 good好的',
    task:'和我做动作吧！听到 hand 就举手，听到 ear 就指指耳朵。朋友说话时，记得认真听。',
    special:['朋友想和你一起玩，选出表示分享的词','两人合用一盒画笔',['share','say','listen'],'share 就是分享。你可以说 We can share.'],
    lines:[
      ["What's your name?",'你叫什么名字？',"I'm Coco.",'我是可可。','想认识新朋友，用 What’s your name? 问名字。回答时，把 Coco 换成你的名字。'],
      ['Nice to meet you!','很高兴认识你！','Nice to meet you too!','我也很高兴认识你！','初次见面可以这样说。回答时加上 too，意思是“也”。']
    ],
    distract:'Goodbye!',letters:'apple苹果 ball球 cat猫 dog狗',
    finds:[
      [396,135,'balloon','气球','I see two balloons.','我看见两个气球。'],
      [290,246,'rabbit','兔子','The rabbit has long ears.','兔子有长耳朵。'],
      [423,285,'fox','狐狸','The fox is my friend.','狐狸是我的朋友。'],
      [216,170,'tree','树','The tree is green.','这棵树是绿色的。']
    ]
  },
  {
    name:'家庭岛',title:'Different families',theme:'不同的家庭',mission:'帮小狐狸介绍家人',
    pos:[49.5,39.5],crop:[566,45,537],
    words:'mum妈妈 dad爸爸 grandma奶奶或外婆 grandpa爷爷或外公 grandfather祖父或外祖父 grandmother祖母或外祖母 mother母亲 father父亲 me我 sister姐妹 family家庭 have有 big大的 cousin堂亲或表亲 brother兄弟 baby宝宝 uncle叔叔或舅舅 aunt阿姨或姑姑 small小的',
    task:'mum 和 mother 都指妈妈。想想家里的人，试着用英语叫一叫他们。',
    special:['帮可可补全家庭树','妈妈的妈妈',['grandma','sister','aunt'],'妈妈的妈妈是外婆，可以叫 grandma。'],
    lines:[
      ["Who's this?",'这是谁？','This is my mum.','这是我妈妈。','介绍身边的人，用 This is my 加上家人的称呼。my 表示“我的”。'],
      ['Is that your brother?','那是你的兄弟吗？','Yes, it is.','是的。','指着远处的人，用 Is that 来问。是就说 Yes, it is. 不是就说 No, it isn’t.']
    ],
    distract:"I'm Coco.",letters:'egg鸡蛋 fish鱼 girl女孩 hat帽子',
    finds:[
      [808,265,'door','门','Open the door, please.','请打开门。'],
      [698,218,'window','窗户','Look out of the window.','看看窗外。'],
      [972,161,'apple','苹果','An apple is on the tree.','树上有一个苹果。'],
      [870,113,'roof','屋顶','The roof is red.','屋顶是红色的。']
    ]
  },
  {
    name:'动物岛',title:'Our animal friends',theme:'我们的动物朋友',mission:'帮小狐狸找动物朋友',
    pos:[80.3,42],crop:[1071,57,600],
    words:'like喜欢 dog狗 pet宠物 cat猫 fish鱼 bird鸟 rabbit兔子 go去 zoo动物园 fox狐狸 Miss女士（称呼） panda熊猫 cute可爱的 monkey猴子 tiger老虎 elephant大象 lion狮子 animal动物 giraffe长颈鹿 tall高的 fast快的 red_panda小熊猫',
    task:'先模仿小猫叫，再说 cat。找找哪些动物可以当宠物，哪些适合在动物园里看。',
    special:['猜猜是哪位动物朋友','脖子很长，个子很高',['giraffe','fox','rabbit'],'长颈鹿 giraffe 的个子很高，可以用 tall 来形容。'],
    lines:[
      ["What's this?",'这是什么？',"It's an elephant.",'这是一头大象。','一个或一只常用 a。elephant 开头是元音，前面用 an。连起来说 an elephant。'],
      ['Do you have a pet?','你有宠物吗？','Yes, I have a dog.','有，我有一只狗。','have 是“有”。如果没有宠物，可以说 No, I don’t. 有小狗就用 I have a dog. 来介绍。']
    ],
    distract:'Good morning!',letters:'ink墨水 juice果汁 kite风筝 leg腿',
    finds:[
      [1322,217,'giraffe','长颈鹿','A giraffe has a long neck.','长颈鹿有长长的脖子。'],
      [1397,304,'elephant','大象','An elephant has big ears.','大象有大耳朵。'],
      [1480,192,'waterfall','瀑布','Look at the waterfall!','看那道瀑布！'],
      [1225,210,'banana','香蕉','I like bananas.','我喜欢香蕉。']
    ]
  },
  {
    name:'植物岛',title:'Plants around us',theme:'身边的植物',mission:'照顾小狐狸的花园',
    pos:[76,80],crop:[994,410,593],
    words:'apple苹果 banana香蕉 farm农场 air空气 orange橙子 grape葡萄 school学校 garden花园 need需要 water水 flower花 grass草 plant植物 new新的 tree树 sun太阳 give给 us我们 them它们',
    task:'找一盆小植物。指一指它需要的水、阳光和空气，用英语说出你认识的词。',
    special:['花盆里的土干了，送什么给小花？','小花园需要你',['water','air','grape'],'土干了要浇水。water 既能指水，也能表示浇水。'],
    lines:[
      ['Do you like apples?','你喜欢苹果吗？','Yes, I do.','是的，我喜欢。','问喜欢哪种水果时，用 Do you like apples? 换成 bananas 就是在问香蕉。'],
      ['What do plants need?','植物需要什么？','Plants need water.','植物需要水。','need 就是“需要”。把 water 换成 air，就能说植物需要空气。']
    ],
    distract:"It's a dog.",letters:'milk牛奶 nose鼻子 orange橙子 pen钢笔',
    finds:[
      [1250,522,'sunflower','向日葵','The sunflower is yellow.','向日葵是黄色的。'],
      [1156,652,'strawberry','草莓','I like strawberries.','我喜欢草莓。'],
      [1461,662,'mushroom','蘑菇','I see a red mushroom.','我看见一个红蘑菇。'],
      [1355,678,'watering can','浇水壶','I water the flowers.','我给花浇水。']
    ]
  },
  {
    name:'彩虹岛',title:'The colourful world',theme:'多彩的世界',mission:'把彩虹的颜色找回来',
    pos:[47.1,78],crop:[518,421,553],
    words:'colour颜色 orange橙色 green绿色 red红色 blue蓝色 make制作 purple紫色 brown棕色 bear熊 yellow黄色 duck鸭子 sea海 some一些 pink粉色 draw画画 white白色 black黑色',
    task:'找找身边的颜色。orange 在水果店里可以指橙子，在调色盘上却表示橙色。',
    special:['两种颜料混在一起，猜猜会变成什么色？','🔴 ＋ 🔵',['purple','green','yellow'],'红色和蓝色的颜料混在一起，可以调出紫色 purple。'],
    lines:[
      ['What colour is it?','它是什么颜色？',"It's blue.",'它是蓝色的。','问一个东西是什么颜色，用 What colour is it? 回答时在 It’s 后面加颜色。'],
      ['What colours do you like?','你喜欢什么颜色？','I like green and pink.','我喜欢绿色和粉色。','说自己喜欢什么用 I like。想一起说两种颜色，就用 and 把它们连起来。']
    ],
    distract:"I'm eight.",letters:'queen女王 red红色 sun太阳 tiger老虎 up向上',
    finds:[
      [782,478,'rainbow','彩虹','Look at the rainbow!','看那道彩虹！'],
      [646,596,'cloud','云','The cloud is white.','这朵云是白色的。'],
      [786,623,'crystal','水晶','I see a pink crystal.','我看见一块粉色水晶。'],
      [726,685,'paint','颜料','Mix red and yellow paint.','把红色和黄色的颜料混在一起。']
    ]
  },
  {
    name:'数字岛',title:'Useful numbers',theme:'有用的数字',mission:'在城堡里为生日会买水果',
    pos:[18.4,81],crop:[15,407,606],
    words:'old岁的 five五 year年 one一 two二 three三 four四 ten十 six六 seven七 eight八 nine九 o’clock点钟 cut切 eat吃 cake蛋糕',
    task:'伸出十根手指，从 one 数到 ten。合起手指，再倒着数一遍吧！',
    special:['数一数，帮可可买水果','🍎 🍎 🍎 🍎 🍎',['five','four','six'],'一共有五个苹果。数字 five 放在 apples 前面。'],
    lines:[
      ['How old are you?','你几岁了？',"I'm eight years old.",'我八岁了。','How old 问年龄。八岁可以说 I’m eight years old. 也可以简单地说 I’m eight.'],
      ['How many bananas?','有几根香蕉？','Six bananas.','六根香蕉。','How many 问数量。数一数，再把数字放在物品前面。一根说 one banana，六根说 six bananas。']
    ],
    distract:'Nice to meet you!',letters:'van厢式车 water水 fox狐狸 yellow黄色 zoo动物园',
    finds:[
      [300,530,'tower','塔','The tower is tall.','这座塔很高。'],
      [336,453,'flag','旗子','I see a yellow flag.','我看见了一面黄旗。'],
      [298,664,'gate','大门','Open the gate!','打开大门！'],
      [157,646,'pine tree','松树','The pine tree is green.','松树是绿色的。']
    ]
  }
]
const splitWords = text => text.split(' ').map(s=>s.replace('_',' ').match(/^([a-zA-Z’ ]+)(.+)$/).slice(1))
units.forEach(u=>{
  u.words=splitWords(u.words)
  u.letters=splitWords(u.letters).map(([w,cn])=>[w==='fox'?'x':w[0],w,cn])
})
;
const moreLessons=[
 ['and和 goodbye再见 toy玩具',
  ['Can I play with you?','我能和你一起玩吗？','Yes, we can share.','可以，我们可以一起分享。','想加入游戏时，用 Can I 礼貌地问。说可以做什么，can 后面直接接动作。'],
  ['What can you do?','你能做什么？','I can listen and help.','我能倾听和帮忙。','听的时候指指耳朵，帮忙时伸出手。用 and 把两个动作连起来。'],
  [['想借玩具，先礼貌地问','___ I play with your toy?','Can','Am','Is','Can I 后接动作，表示请求允许。'],['把两个动作连起来','I can smile ___ share.','and','a','my','and 能连接两个动作。'],['听声音时用什么？','I listen with my ___.','ears','hands','arms','一只耳朵是 ear，两只要加 s。']]],
 ['some一些',
  ['Do you have a sister?','你有姐妹吗？',"No, I don't.",'不，我没有。','对 Do you have 的提问，可以说 Yes, I do. 或 No, I don’t.'],
  ['Who is that?','那是谁？',"That's my uncle.",'那是我叔叔。','介绍近处的人用 this，指远处的人用 that。That’s 是 That is 的缩写。'],
  [['指着远处的爷爷','___ is my grandpa.','That','These','Those','指远处的一个人用 that，these 和 those 都指多个。'],['说自己有个大家庭','I ___ a big family.','have','has','am','I have 表示我有。'],['亲属侦探','My aunt’s son is my ___.','cousin','uncle','grandpa','姑姑或阿姨的儿子是你的表兄弟。']]],
 ['',
  ['What pets do you like?','你喜欢什么宠物？','I like cats.','我喜欢猫。','说喜欢猫这一类动物，用复数 cats。比较一下，一只猫是 a cat。'],
  ['Is it a tiger?','它是老虎吗？',"No, it's a lion.",'不，它是狮子。','猜错了先说 No，再用 It’s 加上正确的动物名称。'],
  [['一头大象','It is ___ elephant.','an','a','two','elephant 以元音音素开头，一个用 an。'],['喜欢这一类动物','I like ___.','dogs','a dogs','dog a','泛指多只小狗，dog 末尾加 s。'],['给长颈鹿选特征','A giraffe has a ___ neck.','long','blue','tiny','长颈鹿有长长的脖子。']]],
 ['',
  ['Do you like grapes?','你喜欢葡萄吗？',"No, I don't. I like oranges.",'我不喜欢葡萄。我喜欢橙子。','先回答喜不喜欢，再说出自己喜欢的水果。orange 变成 oranges，注意结尾的发音。'],
  ['How can we help plants?','我们能怎样帮助植物？','We can water them.','我们可以给它们浇水。','water 既是水，也可以表示浇水。这里的 them 指前面说过的植物。'],
  [['问对方喜不喜欢香蕉','___ you like bananas?','Do','Are','Is','问喜好时用 Do you like。'],['给植物浇水','We can ___ the plants.','water','air','sun','water 放在 can 后面表示浇水。'],['植物和我们的关系','Plants give ___ food.','us','we','our','give us 表示给我们。']]],
 ['',
  ['What do red and yellow make?','红色和黄色调出什么颜色？','They make orange.','它们调出橙色。','混合红色和黄色的颜料可以得到橙色。orange 也可以指橙子。'],
  ['Can you draw a bear?','你会画熊吗？','Yes, I can draw a brown bear.','会，我能画一只棕色的熊。','英语中，颜色词通常放在物品或动物名称前面。先说 brown，再说 bear。'],
  [['描述一只黄色的鸭子','I see ___.','a yellow duck','a duck yellow','yellow a duck','颜色放在名词前。'],['混合蓝色和黄色颜料','Blue and yellow make ___.','green','purple','red','蓝色和黄色的颜料能调出绿色。'],['请找出水果的语境','I eat an ___.','orange','blue','pink','放在 eat an 后面的 orange 是橙子。']]],
 ['piece块或片',
  ['What time is it?','现在几点了？',"It's seven o'clock.",'现在七点整。','问时间用 What time。说整点时，在数字后加 o’clock。'],
  ['How many pieces of cake?','有几块蛋糕？','Three pieces of cake.','三块蛋糕。','一块是 one piece，三块是 three pieces。数蛋糕的块数时，变化的是 piece。'],
  [['问年龄','How ___ are you?','old','many','much','How old 问年龄。'],['数香蕉','How ___ bananas do you see?','many','old','time','How many 后面接可数名词复数。'],['分享蛋糕','Two ___ of cake, please.','pieces','piece','cakes','两块要用复数 pieces。']]]
]
moreLessons.forEach(([words,a,b,checks],i)=>{
 const u=units[i]
 if(words)u.words.push(...splitWords(words))
 u.lines.push(a,b)
 u.checks=checks
})
const fieldNotes=[
 ['交朋友的三步','Hello! → 询问名字 → Nice to meet you! 告别时可以挥手说 Goodbye!','摸一摸耳朵、眼睛和手。说一只用 ear、eye、hand，说两只用 ears、eyes、hands。','找一位同学，用英语互相介绍，再告诉对方你能怎样帮忙。'],
 ['画一棵家庭树','mum 和 mother 都是妈妈，dad 和 father 都是爸爸。grandpa 和 grandma 既能指爷爷奶奶，也能指外公外婆。','brother 不分哥哥弟弟，sister 不分姐姐妹妹。cousin 可以是堂亲，也可以是表亲。','画出你想介绍的家人，轮流指着近处和远处的人，试试 This is … 和 That is …。'],
 ['动物小侦探','a dog 和 an elephant 都表示一只。先听第一个音，元音音素前用 an，辅音音素前用 a。','I have a dog. 表示我有一只狗。I like dogs. 表示我喜欢狗。不喜欢可以说 I don’t like dogs.','模仿一种动物，让同伴猜。再用 tall、fast 或 cute 说出它的一个特点。'],
 ['观察植物的一天','问喜好用 Do you like …? 肯定说 Yes, I do. 否定说 No, I don’t. 说喜欢的水果时，可以说 apples、grapes 或 oranges。','Plants need air, water and sunlight. 植物需要空气、水和阳光。plant 可以表示植物或种植，water 可以表示水或浇水。','观察一盆植物，用英语说出它需要什么。再用 We can … 说说你能为它做什么。'],
 ['颜色小实验','问一个物品的颜色用 What colour is it? 问喜欢哪些颜色用 What colours do you like? 注意第二句的 s。','试试调颜料。red + yellow → orange，blue + yellow → green，red + blue → purple。orange 还可以表示橙子。','画一幅彩色动物画，先说颜色再说动物。试着介绍 a brown bear 和 a yellow duck。'],
 ['生日会采购单','How old 问年龄，How many 问数量，What time 问时间。分别试答 I’m eight. / Six bananas. / It’s seven o’clock.','一个是 one apple，多个是 two apples。以辅音字母加 y 结尾的 strawberry，变成多个时用 strawberries。蛋糕用 piece 来数。','定一个聚会时间，画一张水果采购单，再和同伴一起数数要分几块蛋糕。']
]
;
const voices={"Making friends":"assets/english-3a/voice/d38d9047379d8720.mp3","和我做动作吧！听到 hand 就举手，听到 ear 就指指耳朵。朋友说话时，记得认真听。":"assets/english-3a/voice/ecd679a156b592c1.mp3","name":"assets/english-3a/voice/3d7916377ff64ba4.mp3","@name":"assets/english-3a/voice/0778158690e412a1.mp3","nice":"assets/english-3a/voice/3f7eaa17aee4ac10.mp3","@nice":"assets/english-3a/voice/604d3939739d10da.mp3","ear":"assets/english-3a/voice/75253457760512cc.mp3","@ear":"assets/english-3a/voice/d5e4eee6b5536aa4.mp3","hand":"assets/english-3a/voice/d84b6a8d75b03145.mp3","@hand":"assets/english-3a/voice/f057641a7282c859.mp3","eye":"assets/english-3a/voice/f7c8ac03aac35d06.mp3","@eye":"assets/english-3a/voice/19b263a98fad6397.mp3","mouth":"assets/english-3a/voice/f045d96c9b77d5ac.mp3","@mouth":"assets/english-3a/voice/33151544a1348cd9.mp3","arm":"assets/english-3a/voice/e0c9ac2decf79f9d.mp3","@arm":"assets/english-3a/voice/31f3c6286f6a256a.mp3","can":"assets/english-3a/voice/a6aa58aecdc29e6b.mp3","@can":"assets/english-3a/voice/3d5bde1725d668a2.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","smile":"assets/english-3a/voice/d66e7b1e0aa0ae78.mp3","@smile":"assets/english-3a/voice/0236c06256c26fe9.mp3","listen":"assets/english-3a/voice/16cb2db1f2d98e1c.mp3","@listen":"assets/english-3a/voice/aac6c3eab9d7a818.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","say":"assets/english-3a/voice/2053e86c4b1fc579.mp3","@say":"assets/english-3a/voice/3884882012beef74.mp3","friend":"assets/english-3a/voice/1a1fa5ccecdfe9b5.mp3","@friend":"assets/english-3a/voice/bed45491fb825272.mp3","good":"assets/english-3a/voice/5a41395ac3a731ba.mp3","@good":"assets/english-3a/voice/08a451d850208c72.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","B":"assets/english-3a/voice/c851fdab9bfe8ac0.mp3","ball":"assets/english-3a/voice/ac2810c95f492283.mp3","C":"assets/english-3a/voice/315da40824f64ed1.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","D":"assets/english-3a/voice/3d1cd28a4dd23b66.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","What's your name?":"assets/english-3a/voice/166a6e90f8a6a1bf.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","想认识新朋友，用 What’s your name? 问名字。回答时，把 Coco 换成你的名字。":"assets/english-3a/voice/c218f93f47b7120d.mp3","Nice to meet you!":"assets/english-3a/voice/760b835d95911a20.mp3","Nice to meet you too!":"assets/english-3a/voice/0e15320c116d4b32.mp3","初次见面可以这样说。回答时加上 too，意思是“也”。":"assets/english-3a/voice/12b092b42bc62110.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","I see two balloons.":"assets/english-3a/voice/86066b6a12984701.mp3","rabbit":"assets/english-3a/voice/420142e715df3427.mp3","The rabbit has long ears.":"assets/english-3a/voice/a0350f122c9429dd.mp3","fox":"assets/english-3a/voice/2b23a7fd0bd0e6ac.mp3","The fox is my friend.":"assets/english-3a/voice/710e4717cc8a3250.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","The tree is green.":"assets/english-3a/voice/6e2ef887d7f351ac.mp3","Goodbye!":"assets/english-3a/voice/f059f12f4f78b32c.mp3","Different families":"assets/english-3a/voice/cd9239715190fad2.mp3","mum 和 mother 都指妈妈。想想家里的人，试着用英语叫一叫他们。":"assets/english-3a/voice/b41e4e512226fda8.mp3","mum":"assets/english-3a/voice/9ea1a1b8f4e8448e.mp3","@mum":"assets/english-3a/voice/9fd00cd4c0465de6.mp3","dad":"assets/english-3a/voice/69321b5cdd1307be.mp3","@dad":"assets/english-3a/voice/6f6e9c6a0e43dd69.mp3","grandma":"assets/english-3a/voice/9328f432b83824e5.mp3","@grandma":"assets/english-3a/voice/0557d1b6d5f967b1.mp3","grandpa":"assets/english-3a/voice/88768e2ec58db534.mp3","@grandpa":"assets/english-3a/voice/bd2f2dd2ea3235cc.mp3","grandfather":"assets/english-3a/voice/79752053e331c57f.mp3","@grandfather":"assets/english-3a/voice/aaa5d47a7c360b80.mp3","grandmother":"assets/english-3a/voice/98eb0dc04f3b2eed.mp3","@grandmother":"assets/english-3a/voice/4f5a65dd948f1e01.mp3","mother":"assets/english-3a/voice/b67a3dd94dc60595.mp3","@mother":"assets/english-3a/voice/f4bfd98e9b63ac35.mp3","father":"assets/english-3a/voice/7c05dee7718a1096.mp3","@father":"assets/english-3a/voice/b7b32e76ccf6d813.mp3","me":"assets/english-3a/voice/c5d0d88f31bfa15c.mp3","@me":"assets/english-3a/voice/4079c76f94dd827b.mp3","sister":"assets/english-3a/voice/fcb8465a78137c42.mp3","@sister":"assets/english-3a/voice/ddeb9ab831e99c4f.mp3","family":"assets/english-3a/voice/27e58a31ffb33fcf.mp3","@family":"assets/english-3a/voice/87e240ab0489e788.mp3","have":"assets/english-3a/voice/3f631ccb3453f458.mp3","@have":"assets/english-3a/voice/1d4fb89ffea3d910.mp3","big":"assets/english-3a/voice/7a7f303339686a1e.mp3","@big":"assets/english-3a/voice/bfd2298ef735a86f.mp3","cousin":"assets/english-3a/voice/aa8b8fb734f38e74.mp3","@cousin":"assets/english-3a/voice/28f7b1ca0e525762.mp3","brother":"assets/english-3a/voice/147f75c828930437.mp3","@brother":"assets/english-3a/voice/28d04e8dd898c172.mp3","baby":"assets/english-3a/voice/3a35dff63cbe8228.mp3","@baby":"assets/english-3a/voice/1d00cd6ee906e199.mp3","uncle":"assets/english-3a/voice/906ecec9b408e491.mp3","@uncle":"assets/english-3a/voice/6654dd6a81666171.mp3","aunt":"assets/english-3a/voice/35d2b6d4f4fe020d.mp3","@aunt":"assets/english-3a/voice/d8145bf440f5fc0d.mp3","small":"assets/english-3a/voice/af3b5a9fcd254e71.mp3","@small":"assets/english-3a/voice/12f89d4b4bf6c8d8.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","egg":"assets/english-3a/voice/8100cbaae33b35ad.mp3","F":"assets/english-3a/voice/e812355bdeaca745.mp3","fish":"assets/english-3a/voice/d547f61bed08ce65.mp3","G":"assets/english-3a/voice/051b6b19155dd610.mp3","girl":"assets/english-3a/voice/365f6224b4945cd9.mp3","H":"assets/english-3a/voice/967d41228d7a2eb7.mp3","hat":"assets/english-3a/voice/6de6df032679c167.mp3","Who's this?":"assets/english-3a/voice/9e598ced4f69bf04.mp3","This is my mum.":"assets/english-3a/voice/d281ca53f7c31574.mp3","介绍身边的人，用 This is my 加上家人的称呼。my 表示“我的”。":"assets/english-3a/voice/089f41b1317b7ff3.mp3","Is that your brother?":"assets/english-3a/voice/d0c84328a4646f60.mp3","Yes, it is.":"assets/english-3a/voice/5665e2bcbe6f7088.mp3","指着远处的人，用 Is that 来问。是就说 Yes, it is. 不是就说 No, it isn’t.":"assets/english-3a/voice/8040a10260209345.mp3","door":"assets/english-3a/voice/5869bb8ba997826a.mp3","Open the door, please.":"assets/english-3a/voice/b0fad2ad738c5c88.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","Look out of the window.":"assets/english-3a/voice/e4f81bf19ceb7872.mp3","An apple is on the tree.":"assets/english-3a/voice/b80b96857f69eb37.mp3","roof":"assets/english-3a/voice/647a8ca585fa40f6.mp3","The roof is red.":"assets/english-3a/voice/682b0160540e313e.mp3","Our animal friends":"assets/english-3a/voice/650636858b2ca835.mp3","先模仿小猫叫，再说 cat。找找哪些动物可以当宠物，哪些适合在动物园里看。":"assets/english-3a/voice/61b91927352384c7.mp3","like":"assets/english-3a/voice/7d6fb01b2f956cab.mp3","pet":"assets/english-3a/voice/0ffe47db6faa4222.mp3","bird":"assets/english-3a/voice/c2abf8fc836fb4ec.mp3","go":"assets/english-3a/voice/4bad44851dbb7884.mp3","zoo":"assets/english-3a/voice/a61ad08831269e90.mp3","Miss":"assets/english-3a/voice/a794ce42a8d7e578.mp3","panda":"assets/english-3a/voice/3bc296d424c52774.mp3","cute":"assets/english-3a/voice/322c3287be5c97e9.mp3","monkey":"assets/english-3a/voice/7ac5c33b0cdedc63.mp3","tiger":"assets/english-3a/voice/3e4b2fd2565742b9.mp3","elephant":"assets/english-3a/voice/a7407cfa47b7bff3.mp3","lion":"assets/english-3a/voice/b41ecaae5d223c84.mp3","animal":"assets/english-3a/voice/cec163d07566e23d.mp3","giraffe":"assets/english-3a/voice/d5e0103ef7f8d009.mp3","tall":"assets/english-3a/voice/5a405de03bc16533.mp3","fast":"assets/english-3a/voice/8df9ba8d2d6dade2.mp3","red panda":"assets/english-3a/voice/62905d38fc62562d.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","ink":"assets/english-3a/voice/10cb10b17db7dc2f.mp3","J":"assets/english-3a/voice/d27907d83e502e8c.mp3","juice":"assets/english-3a/voice/dace104941d23feb.mp3","K":"assets/english-3a/voice/8afb01bffb2c0080.mp3","kite":"assets/english-3a/voice/5dc6c0e69d70b7b8.mp3","L":"assets/english-3a/voice/32b04040a1766ebc.mp3","leg":"assets/english-3a/voice/33f29e8720d00b55.mp3","What's this?":"assets/english-3a/voice/611ca1c8435cb588.mp3","It's an elephant.":"assets/english-3a/voice/d224a3d811d00444.mp3","一个或一只常用 a。elephant 开头是元音，前面用 an。连起来说 an elephant。":"assets/english-3a/voice/f07e7d0189764d3f.mp3","Do you have a pet?":"assets/english-3a/voice/b3b4de0859b07de7.mp3","Yes, I have a dog.":"assets/english-3a/voice/cedcda2752285ee6.mp3","have 是“有”。如果没有宠物，可以说 No, I don’t. 有小狗就用 I have a dog. 来介绍。":"assets/english-3a/voice/f7973e2ee29d5925.mp3","A giraffe has a long neck.":"assets/english-3a/voice/39b997662c41cf36.mp3","An elephant has big ears.":"assets/english-3a/voice/23cce20744e469db.mp3","waterfall":"assets/english-3a/voice/140c6d81abe1b3e1.mp3","Look at the waterfall!":"assets/english-3a/voice/973314bcdb41a343.mp3","banana":"assets/english-3a/voice/7a45bdc86fc19c41.mp3","I like bananas.":"assets/english-3a/voice/981dabac572042d6.mp3","Good morning!":"assets/english-3a/voice/0bc26f79b0931e9f.mp3","Plants around us":"assets/english-3a/voice/16539541c3a5af5c.mp3","找一盆小植物。指一指它需要的水、阳光和空气，用英语说出你认识的词。":"assets/english-3a/voice/c72c67cc436764df.mp3","farm":"assets/english-3a/voice/cb5a13462a794335.mp3","air":"assets/english-3a/voice/2f409d9020e112ab.mp3","orange":"assets/english-3a/voice/7837de4bd98c60da.mp3","grape":"assets/english-3a/voice/542b045e0351088a.mp3","school":"assets/english-3a/voice/cf27ce039a8cb4ed.mp3","garden":"assets/english-3a/voice/9ba293ef613d1a78.mp3","need":"assets/english-3a/voice/7b2a70b3431106fd.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","flower":"assets/english-3a/voice/d689cc1e93bd4cd2.mp3","grass":"assets/english-3a/voice/c515fff1612a14b7.mp3","plant":"assets/english-3a/voice/b67d0da7d38a52e7.mp3","new":"assets/english-3a/voice/1098995f6393a22a.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","give":"assets/english-3a/voice/d7205eaab086903a.mp3","us":"assets/english-3a/voice/d8f31fa38fdc70a0.mp3","them":"assets/english-3a/voice/4e10abf04604f0b3.mp3","M":"assets/english-3a/voice/37580f0a427ed902.mp3","milk":"assets/english-3a/voice/85d9148e26e326d5.mp3","N":"assets/english-3a/voice/5e0bdcbd4af1836d.mp3","nose":"assets/english-3a/voice/ac283b226ea547a3.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","P":"assets/english-3a/voice/8da7084fbb38f0ff.mp3","pen":"assets/english-3a/voice/e0bc87edb336a910.mp3","Do you like apples?":"assets/english-3a/voice/51dfc68c8dab155f.mp3","Yes, I do.":"assets/english-3a/voice/9322fc150e2d088a.mp3","问喜欢哪种水果时，用 Do you like apples? 换成 bananas 就是在问香蕉。":"assets/english-3a/voice/8a317a47dd8dd4b7.mp3","What do plants need?":"assets/english-3a/voice/6545aae97bdff9f6.mp3","Plants need water.":"assets/english-3a/voice/0aa4395fc91a6510.mp3","need 就是“需要”。把 water 换成 air，就能说植物需要空气。":"assets/english-3a/voice/8bdb22c1cfbd8816.mp3","sunflower":"assets/english-3a/voice/cb0c450919594dcc.mp3","The sunflower is yellow.":"assets/english-3a/voice/ad25997f489a6372.mp3","strawberry":"assets/english-3a/voice/6a4db83e720ca658.mp3","I like strawberries.":"assets/english-3a/voice/f97aa71e4ba60ad1.mp3","mushroom":"assets/english-3a/voice/c02438ffa7dcee6b.mp3","I see a red mushroom.":"assets/english-3a/voice/c5ca8d96df84cb19.mp3","watering can":"assets/english-3a/voice/78a1244c4303a35d.mp3","I water the flowers.":"assets/english-3a/voice/d2458e036485db8f.mp3","It's a dog.":"assets/english-3a/voice/ec37fe0b3a1a3bd5.mp3","The colourful world":"assets/english-3a/voice/523fd4191bb76468.mp3","找找身边的颜色。orange 在水果店里可以指橙子，在调色盘上却表示橙色。":"assets/english-3a/voice/6f362f79df0b828c.mp3","colour":"assets/english-3a/voice/a85869f1a169faa8.mp3","green":"assets/english-3a/voice/a0dcfcefdca8cb60.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","blue":"assets/english-3a/voice/617d291c84930dc8.mp3","make":"assets/english-3a/voice/12afe39047324dff.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","brown":"assets/english-3a/voice/3c1c10e042cc1b7e.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","yellow":"assets/english-3a/voice/a951c66cf288ed28.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","sea":"assets/english-3a/voice/213970f9200ddfec.mp3","some":"assets/english-3a/voice/842500c19d8c5845.mp3","pink":"assets/english-3a/voice/3094a505a64f964d.mp3","draw":"assets/english-3a/voice/a56b93de2d1ef9b7.mp3","white":"assets/english-3a/voice/cdb869e9c7b318d6.mp3","black":"assets/english-3a/voice/19b227430e8cf750.mp3","Q":"assets/english-3a/voice/ec94571679cb59bf.mp3","queen":"assets/english-3a/voice/a229630c01f1c5c2.mp3","R":"assets/english-3a/voice/db96bb855a36c795.mp3","S":"assets/english-3a/voice/ec3ec0e945962254.mp3","T":"assets/english-3a/voice/ff66dd6856ef0296.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","up":"assets/english-3a/voice/eca867ce1bcac2e2.mp3","What colour is it?":"assets/english-3a/voice/c475551f3f00efed.mp3","It's blue.":"assets/english-3a/voice/117bd989e4ccf018.mp3","问一个东西是什么颜色，用 What colour is it? 回答时在 It’s 后面加颜色。":"assets/english-3a/voice/767679719e56174b.mp3","What colours do you like?":"assets/english-3a/voice/f597ef96f372a9d0.mp3","I like green and pink.":"assets/english-3a/voice/f8603d5f419ae214.mp3","说自己喜欢什么用 I like。想一起说两种颜色，就用 and 把它们连起来。":"assets/english-3a/voice/4c269e7b78dacb51.mp3","rainbow":"assets/english-3a/voice/20584472f2fc98f2.mp3","Look at the rainbow!":"assets/english-3a/voice/12a9b01628837824.mp3","cloud":"assets/english-3a/voice/ad80f3bbba967190.mp3","The cloud is white.":"assets/english-3a/voice/10861301900868ca.mp3","crystal":"assets/english-3a/voice/9b65ca8d285e6ca5.mp3","I see a pink crystal.":"assets/english-3a/voice/84bbd25c90d7c077.mp3","paint":"assets/english-3a/voice/528e83f2d9050a3c.mp3","Mix red and yellow paint.":"assets/english-3a/voice/35af34fce8f8bd6a.mp3","I'm eight.":"assets/english-3a/voice/2c1939e619d3a330.mp3","Useful numbers":"assets/english-3a/voice/248b9165bbbd5a62.mp3","伸出十根手指，从 one 数到 ten。合起手指，再倒着数一遍吧！":"assets/english-3a/voice/859faf1e6fcd1ae5.mp3","old":"assets/english-3a/voice/f852bab81e35aba4.mp3","five":"assets/english-3a/voice/39356d33e39eab65.mp3","year":"assets/english-3a/voice/eeacdb613cb411b5.mp3","one":"assets/english-3a/voice/319292426126dea3.mp3","two":"assets/english-3a/voice/501088ecdc092b0d.mp3","three":"assets/english-3a/voice/e4c2f78265b18f83.mp3","four":"assets/english-3a/voice/913f5c123c270d43.mp3","ten":"assets/english-3a/voice/2e990be65dea0d32.mp3","six":"assets/english-3a/voice/d18f1c024b73226d.mp3","seven":"assets/english-3a/voice/c23c09215c2846ea.mp3","eight":"assets/english-3a/voice/3a4d343b8cfada14.mp3","nine":"assets/english-3a/voice/b517f3f15ba2a6f2.mp3","o’clock":"assets/english-3a/voice/1b5375bef2c4d131.mp3","cut":"assets/english-3a/voice/780570e1b545a16e.mp3","eat":"assets/english-3a/voice/5c2ea463516870ca.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","V":"assets/english-3a/voice/127a6554fdd530a1.mp3","van":"assets/english-3a/voice/47e206efb77c376c.mp3","W":"assets/english-3a/voice/70197e34d91501ed.mp3","X":"assets/english-3a/voice/8574f01aef78b7d5.mp3","Y":"assets/english-3a/voice/c923b74d28cf0c4d.mp3","Z":"assets/english-3a/voice/8fa2b94d400ca5b0.mp3","How old are you?":"assets/english-3a/voice/f7448d414c530388.mp3","I'm eight years old.":"assets/english-3a/voice/f7f9e99e8a7c194f.mp3","How old 问年龄。八岁可以说 I’m eight years old. 也可以简单地说 I’m eight.":"assets/english-3a/voice/39443000320306f2.mp3","How many bananas?":"assets/english-3a/voice/d987b35108f72891.mp3","Six bananas.":"assets/english-3a/voice/8529cc441975a40a.mp3","How many 问数量。数一数，再把数字放在物品前面。一根说 one banana，六根说 six bananas。":"assets/english-3a/voice/7dcf1a1e93c317c2.mp3","tower":"assets/english-3a/voice/e1da5f84f326bcee.mp3","The tower is tall.":"assets/english-3a/voice/49dfddd6f798a444.mp3","flag":"assets/english-3a/voice/c56b0d2b53524c0b.mp3","I see a yellow flag.":"assets/english-3a/voice/c76cd7c0ed214171.mp3","gate":"assets/english-3a/voice/8af2cabdab6e1d05.mp3","Open the gate!":"assets/english-3a/voice/455be1aeadb42b88.mp3","pine tree":"assets/english-3a/voice/ebb6c7de613ce4a2.mp3","The pine tree is green.":"assets/english-3a/voice/dc73a918a4ca0f23.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","@monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","@elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","@tiger":"assets/english-3a/voice/ff344404124f6056.mp3","@apple":"assets/english-3a/voice/7f65d1ad73ca03ed.mp3","@banana":"assets/english-3a/voice/eb4cd608245352f2.mp3","@orange":"assets/english-3a/voice/2cbbf6c9ac683c0b.mp3","@grape":"assets/english-3a/voice/590824dc33198b18.mp3","@sun":"assets/english-3a/voice/c78d29e6c6a1bec4.mp3","@water":"assets/english-3a/voice/c041d0dc9cf8368a.mp3","@red":"assets/english-3a/voice/9b9931fb6eeb18df.mp3","@yellow":"assets/english-3a/voice/af3807923bd3f370.mp3","@green":"assets/english-3a/voice/9b1e9932a6fbc9a7.mp3","@blue":"assets/english-3a/voice/534f644b15421562.mp3","@purple":"assets/english-3a/voice/8b8023e730d33607.mp3","@one":"assets/english-3a/voice/8bd1575338a2bfd6.mp3","@two":"assets/english-3a/voice/97061c09d3582d3a.mp3","@three":"assets/english-3a/voice/d744269f10f9e343.mp3","@four":"assets/english-3a/voice/60eefce29be3b491.mp3","@five":"assets/english-3a/voice/cbc4e3d6cc5d3a66.mp3","@six":"assets/english-3a/voice/6b1aac7cb814a0f4.mp3","@seven":"assets/english-3a/voice/182cc577dbd8de61.mp3","@eight":"assets/english-3a/voice/f5ff568b0b172e33.mp3","@nine":"assets/english-3a/voice/cb3ec8c30dc60660.mp3","@ten":"assets/english-3a/voice/ba437d1df1d91562.mp3","@fox":"assets/english-3a/voice/9881257c4c9f7958.mp3","@fish":"assets/english-3a/voice/e48faf3374dac4c5.mp3","@tree":"assets/english-3a/voice/a677105e0a519fce.mp3","@farm":"assets/english-3a/voice/99dfd2bbc8ddbb7d.mp3","@pink":"assets/english-3a/voice/943021ff82836834.mp3","@black":"assets/english-3a/voice/26e66c2602e5aa33.mp3","@cake":"assets/english-3a/voice/d8090117a236e1d6.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","and":"assets/english-3a/voice/7d0d72673b99ba04.mp3","@and":"assets/english-3a/voice/8c31fa00993d799b.mp3","goodbye":"assets/english-3a/voice/d1af02969b983b50.mp3","@goodbye":"assets/english-3a/voice/25c7eb7d3f32279d.mp3","toy":"assets/english-3a/voice/06a9029d5c41a697.mp3","@toy":"assets/english-3a/voice/737b0835f856b864.mp3","Can I play with you?":"assets/english-3a/voice/d8b5963bdfd03323.mp3","Yes, we can share.":"assets/english-3a/voice/ffa711363d4e9f8f.mp3","想加入游戏时，用 Can I 礼貌地问。说可以做什么，can 后面直接接动作。":"assets/english-3a/voice/219d97930f1b037f.mp3","What can you do?":"assets/english-3a/voice/c3818c6cda8d38a8.mp3","I can listen and help.":"assets/english-3a/voice/ac4474daf06a38da.mp3","听的时候指指耳朵，帮忙时伸出手。用 and 把两个动作连起来。":"assets/english-3a/voice/5e7841745004badd.mp3","@some":"assets/english-3a/voice/c028e7021e5c9141.mp3","Do you have a sister?":"assets/english-3a/voice/b43efb01734cda0c.mp3","No, I don't.":"assets/english-3a/voice/242d859bb589bde3.mp3","对 Do you have 的提问，可以说 Yes, I do. 或 No, I don’t.":"assets/english-3a/voice/82ee5e6aeb9e20d6.mp3","Who is that?":"assets/english-3a/voice/cf3b7cf06c3b7835.mp3","That's my uncle.":"assets/english-3a/voice/417e5013be1e8154.mp3","介绍近处的人用 this，指远处的人用 that。That’s 是 That is 的缩写。":"assets/english-3a/voice/fadbfd785702896f.mp3","@like":"assets/english-3a/voice/fd985fbf79209cb9.mp3","@pet":"assets/english-3a/voice/fa961858974eaa61.mp3","@bird":"assets/english-3a/voice/f8382ea0d99ffa43.mp3","@go":"assets/english-3a/voice/6ece73478c26def7.mp3","@zoo":"assets/english-3a/voice/a288a9fa96aac3bf.mp3","@Miss":"assets/english-3a/voice/51a0e1f6e1b1b6e8.mp3","@cute":"assets/english-3a/voice/94f5e281a8872c18.mp3","@animal":"assets/english-3a/voice/fa52f8149118482e.mp3","@giraffe":"assets/english-3a/voice/9edae5af978eabc2.mp3","@tall":"assets/english-3a/voice/f66423764d59d486.mp3","@fast":"assets/english-3a/voice/4681a6c99e282e1e.mp3","@red panda":"assets/english-3a/voice/6c066d42ac62a9a5.mp3","What pets do you like?":"assets/english-3a/voice/1e055daa2bdf7b65.mp3","I like cats.":"assets/english-3a/voice/e597f9e3bfa9305d.mp3","说喜欢猫这一类动物，用复数 cats。比较一下，一只猫是 a cat。":"assets/english-3a/voice/b7ebf3edbdc8c86d.mp3","Is it a tiger?":"assets/english-3a/voice/7ccd5733e40ba6d1.mp3","No, it's a lion.":"assets/english-3a/voice/3e9d6399297f4889.mp3","猜错了先说 No，再用 It’s 加上正确的动物名称。":"assets/english-3a/voice/cf2a0d82d749e0e4.mp3","@air":"assets/english-3a/voice/6f2146c3ce7e9d0b.mp3","@school":"assets/english-3a/voice/6c21af00a18dc98c.mp3","@garden":"assets/english-3a/voice/8cb139f7d9f3ada7.mp3","@need":"assets/english-3a/voice/e9ea1651525ce6cf.mp3","@flower":"assets/english-3a/voice/044757d9fa30e8f4.mp3","@grass":"assets/english-3a/voice/226ad4b61896780f.mp3","@plant":"assets/english-3a/voice/1d6669ffa81df5f8.mp3","@new":"assets/english-3a/voice/6ac77e5f35d7c2c1.mp3","@give":"assets/english-3a/voice/e90e6c6287f48f45.mp3","@us":"assets/english-3a/voice/6540d0d987b57bb4.mp3","@them":"assets/english-3a/voice/245aed88cc4d49e5.mp3","Do you like grapes?":"assets/english-3a/voice/8c56ece7c5bc9cb4.mp3","No, I don't. I like oranges.":"assets/english-3a/voice/e4fe7475f76bcebb.mp3","先回答喜不喜欢，再说出自己喜欢的水果。orange 变成 oranges，注意结尾的发音。":"assets/english-3a/voice/f372e669fc31e1f2.mp3","How can we help plants?":"assets/english-3a/voice/48e87126fd96ccc1.mp3","We can water them.":"assets/english-3a/voice/843ee5c05b65f32a.mp3","water 既是水，也可以表示浇水。这里的 them 指前面说过的植物。":"assets/english-3a/voice/e46badab8bfeb46d.mp3","@colour":"assets/english-3a/voice/f1a9ef2aa176d2fd.mp3","@make":"assets/english-3a/voice/a202fa3e72f8f3a7.mp3","@brown":"assets/english-3a/voice/619f403278989329.mp3","@bear":"assets/english-3a/voice/88c4858590a47647.mp3","@duck":"assets/english-3a/voice/93dbcefec956c58c.mp3","@sea":"assets/english-3a/voice/841cc6aa6834338e.mp3","@draw":"assets/english-3a/voice/28f6c62b31e12380.mp3","@white":"assets/english-3a/voice/7a7420979ae63bcf.mp3","What do red and yellow make?":"assets/english-3a/voice/f7bbd44fea9f73ca.mp3","They make orange.":"assets/english-3a/voice/f65f2451c15f1545.mp3","混合红色和黄色的颜料可以得到橙色。orange 也可以指橙子。":"assets/english-3a/voice/91af9a8083d04c83.mp3","Can you draw a bear?":"assets/english-3a/voice/3621a547fde640ea.mp3","Yes, I can draw a brown bear.":"assets/english-3a/voice/d9aeb270767053f1.mp3","英语中，颜色词通常放在物品或动物名称前面。先说 brown，再说 bear。":"assets/english-3a/voice/3974fd9883bfe16b.mp3","@old":"assets/english-3a/voice/f4866b8f350869fe.mp3","@year":"assets/english-3a/voice/229f848d456b30db.mp3","@o’clock":"assets/english-3a/voice/fdbdaa3749a511d1.mp3","@cut":"assets/english-3a/voice/ffc1235cc9902774.mp3","@eat":"assets/english-3a/voice/532971c808a235b3.mp3","piece":"assets/english-3a/voice/cd6086a4b8bfcb17.mp3","@piece":"assets/english-3a/voice/6c6ca44cb5e101b1.mp3","What time is it?":"assets/english-3a/voice/5789d20ab58ada14.mp3","It's seven o'clock.":"assets/english-3a/voice/6d17a09979c1c141.mp3","问时间用 What time。说整点时，在数字后加 o’clock。":"assets/english-3a/voice/02e9a7d1218f078d.mp3","How many pieces of cake?":"assets/english-3a/voice/6c7128189d6ad2f6.mp3","Three pieces of cake.":"assets/english-3a/voice/c6791417c2b83f9e.mp3","一块是 one piece，三块是 three pieces。数蛋糕的块数时，变化的是 piece。":"assets/english-3a/voice/75894a6ab65e0f43.mp3"};
const packs=["assets/english-3a/listen-a328a785f9ded78f.json","assets/english-3a/listen-3a3bf8bf947734a5.json","assets/english-3a/listen-a0b0562080d62a32.json","assets/english-3a/listen-2ef0dc5a9935e73a.json","assets/english-3a/listen-04947308cd9f8255.json","assets/english-3a/listen-a85d64435a9c24ad.json"];
// Words shared by the lesson, the illustrated scene and the letter cards.
function wordBank(u){
 const bank=[],seen=new Set()
 const alias={mum:'mother',dad:'father',grandfather:'grandpa',grandmother:'grandma'}
 for(const pair of [...u.words,...u.finds.map(f=>f.slice(2,4)),...u.letters.map(l=>l.slice(1))]){
   const [w,cn]=pair,k=alias[w]||w
   if(!voices[w]||seen.has(k)||seen.has(cn))continue
   seen.add(k);seen.add(cn);bank.push(pair)
 }
 return bank
}
function matchMenu(){
 const best=state.matchBest||{}
 panel('听音消消乐',`<div class="record matchMenu"><div>${sprite(8)}<h3>耳朵准备好了吗？</h3>${sprite(4)}</div>
 <p>每关 15 对，先点左边听发音，再选右边的中文。<br>配对成功就消除，连错一次加 1 个词。</p>
 <div class="records">${units.map((u,i)=>btn('match '+i,`<small>Unit ${i+1}</small>${u.theme}<small>${best[i]==null?'未挑战':best[i]===0?'🏆 全对':'最少加 '+best[i]+' 词'}</small>`,'answer')).join('')}</div>
 ${btn('match '+totalUnits,icon('star')+'全册混合挑战'+(best[totalUnits]===0?' 🏆':''),'cta')}</div>`,'选关',matchMenu)
}
const loadingClips=new Map()
function warmUnit(index,bank){
 if(typeof packs==='undefined'||!bank.some(([w])=>!voices[w].startsWith('data:')&&!loadingClips.has(w)))return
 const request=fetch(packs[index]).then(r=>r.json()).then(data=>Object.assign(voices,data))
   .catch(()=>{}).finally(()=>{
     for(const [w] of bank)if(loadingClips.get(w)===request)loadingClips.delete(w)
   })
 for(const [w] of bank)loadingClips.set(w,request)
}
function match(i){
 const banks=units.map(wordBank)
 const mixed=i===units.length
 const all=banks.flat()
 const seed=mixed?shuffle(banks).flatMap(b=>shuffle(b).slice(0,2)):shuffle(banks[i])
 banks.forEach((bank,j)=>{if(mixed||i===j)warmUnit(j,bank)})
 const deck=[],used=new Set()
 for(const pair of mixed?[...seed,...shuffle(all)]:seed){
   const [w,cn]=pair
   if(used.has(w)||used.has(cn))continue
   used.add(w);used.add(cn);deck.push(pair)
 }
 const pending=shuffle(deck.slice(0,15)),extra=deck.slice(15)
 let solved=0,added=0,streak=0,top=0,chosen=null,busy=false
 panel(mixed?'全册 · 消消乐':'Unit '+(i+1)+' · 消消乐',`<div class="listenGame">
 <div class="matchStats"><b id="leftCount"></b><b id="combo"></b><b id="extraCount"></b></div>
 <progress id="mp"></progress>
 <div class="matchHead"><span>① 点喇叭听音</span><span>② 找中文意思</span></div>
 <div class="matchDeck"><div id="ear"></div><svg id="thread" aria-hidden="true"></svg><div id="meaning"></div></div>
 <div id="matchTip" role="status"></div></div>`)
 const board=view.querySelector('.matchDeck'),left=$('ear'),right=$('meaning'),tip=$('matchTip')
 function update(msg){
   $('leftCount').textContent='剩余 '+(15+added-solved)+' 对'
   $('combo').textContent='连击 × '+streak
   $('extraCount').textContent='加词 +'+added
   $('mp').max=15+added;$('mp').value=solved
   tip.textContent=msg
 }
 function put(pair){
   const [w,cn]=pair
   const sound=document.createElement('button'),meaning=document.createElement('button')
   sound.innerHTML=icon('sound')+'<i></i><i></i><i></i><i></i><i></i>'
   meaning.textContent=cn
   sound.onclick=()=>{
     if(busy)return
     chosen?.classList.remove('listening')
     chosen=sound
     sound.classList.add('listening')
     sound.heard=false
     tip.textContent='正在加载发音…'
     say(w,sound,null,()=>{
       sound.heard=true
       tip.textContent='选右边的中文，也可以再听一次。'
     },()=>{
       sound.heard=false
       tip.textContent='没有听到发音？请检查音量和网络，再点一次。'
     })
   }
   meaning.onclick=()=>{
     if(busy)return
     if(!chosen?.heard){tip.textContent='请先点左边的喇叭，听到发音再选。';return}
     busy=true
     const picked=chosen
     chosen=null
     picked.classList.remove('listening')
     if(picked!==sound){
       streak=0;added++
       if(left.children.length<6)put(extra.shift())
       else pending.push(null)
       update('没配上！加 1 个词，再听一遍吧。')
       for(const el of [picked,meaning])el.classList.add('missed')
       setTimeout(()=>{for(const el of [picked,meaning])el.classList.remove('missed');busy=false},520)
       return
     }
     extra.push(pair)
     solved++;streak++;top=Math.max(top,streak)
     const rect=board.getBoundingClientRect(),a=sound.getBoundingClientRect(),b=meaning.getBoundingClientRect()
     const x=a.right-rect.left,y=a.top+a.height/2-rect.top,z=b.left-rect.left,h=b.top+b.height/2-rect.top
     $('thread').innerHTML=`<path d="M${x} ${y} C${(x+z)/2} ${y},${(x+z)/2} ${h},${z} ${h}" />`
     sound.innerHTML='';sound.textContent=w
     sound.classList.add('joined');meaning.classList.add('joined')
     update('配对成功！ '+w+' · '+cn)
     burst(meaning,10);chime()
     setTimeout(()=>{
       if(!board.isConnected)return
       $('thread').replaceChildren()
       sound.remove();meaning.remove()
       if(pending.length)put(pending.shift()||extra.shift())
       if(!left.children.length)return complete()
       busy=false
     },680)
   }
   left.insertBefore(sound,left.children[Math.floor(Math.random()*(left.children.length+1))]||null)
   right.insertBefore(meaning,right.children[Math.floor(Math.random()*(right.children.length+1))]||null)
   Array.from(left.children).forEach((b,j)=>b.setAttribute('aria-label','播放第 '+(j+1)+' 个发音'))
 }
 function complete(){
   const best=state.matchBest||(state.matchBest={})
   best[i]=Math.min(best[i]??Infinity,added)
   save()
   panel('消消乐 · 闯关成功',`<div class="victory"><h3>${added?'全部消除！':'🏆 一次全对！'}</h3>${fox}
     <p>配对 ${solved} 组 · 加词 ${added} 个 · 最高连击 ${top}</p>
     <div class="buttons">${btn('match '+i,'再玩一次','light')}${btn(mixed?'matchMenu':'match '+(i+1),mixed?'回到选关':i===totalUnits-1?'全册挑战':'下一关','cta')}</div></div>`)
   chime(true);say('Fantastic!')
 }
 for(let n=0;n<5;n++)put(pending.shift())
 update('连对消除，连错加 1 个词。')
}

function advanced(choose,u){
 const pool=wordBank(u)
 const spell=([w,c])=>({title:'听发音，按顺序拼写单词',prompt:c,answer:w,build:true,spell:true,hint:'可以重复听，注意字母顺序。'})
 if(stage===0){
   const words=shuffle(pool.slice(0,Math.max(15,u.words.length)))
   const quiz=words.slice(0,-3).map(([w,c],j)=>{
     const side=j%2
     const others=shuffle(words.filter(pair=>pair[0]!==w)).slice(0,3).map(pair=>pair[side])
     return choose(side?'听音辨义，选出正确中文':'看中文，找对应的英语',side?'':c,side?w:'',[side?c:w,...others],w+' · '+c)
   })
   const [title,scene,opts,hint]=u.special
   return [...quiz,{title:'连连看，先点英文，再点中文',pairs:words.slice(-3),hint:'把剩下的三组配完。'},choose(title,scene,'',opts,hint),...words.filter(([w])=>/^[a-z]{3,7}$/.test(w)).slice(0,2).map(spell)]
 }
 if(stage===1){
   const checks=u.checks||[[
     ['下午见到同学','Good ___, Coco!','afternoon','morning','evening','下午用 afternoon。'],
     ['询问对方的名字','What is ___ name?','your','my','I','询问对方用 your。'],
     ['问对方是不是露比','___ you Ruby?','Are','Is','Am','you 要和 are 搭配。'],
     ['介绍一位好朋友','This ___ my friend.','is','are','am','介绍一个人用 This is。'],
     ['介绍你的妈妈','___ is my mother.','She','He','It','指妈妈时用 She。'],
     ['问照片中的男士是不是爷爷','Is ___ your grandpa?','he','she','I','指爷爷时用 he。'],
     ['问年龄，补全问句','How ___ are you?','old','many','much','问年龄用 How old。'],
     ['告诉家人你会唱歌','I can ___ for you.','sing','sings','singing','can 后面用动词原形。']
   ][unit]]
   const pairs=u.lines.flatMap(([q,cn,r,rc])=>[[q,cn],[r,rc]])
   const listen=shuffle(pairs).map(([line,cn])=>choose('听完整句话，选出它的意思','',line,[cn,...shuffle(pairs.filter(p=>p[0]!==line)).slice(0,3).map(p=>p[1])],line+' · '+cn))
   const build=shuffle(pairs.filter(([s])=>s.split(' ').length>=2)).map(([answer,prompt])=>({title:'根据中文，把句子拼完整',answer,prompt,build:true,hint:'先尝试自己拼，再点上方听原句。'}))
   const replies=u.lines.map(([q,qcn,t,cn],i)=>{
     const context=yilin&&unit===2?['你是可可，请肯定回答','你是小狐狸，请纠正对方']:yilin&&unit===5?['照片里是爷爷，怎么回答？','照片里是奶奶，怎么回答？']:null
     return choose(context?context[i]:'听对话，选出合适的回答',q,q,[t,u.lines[i%2?i-1:i+1][2],u.distract],qcn+' 可以回答“'+cn+'”')
   })
   const gaps=checks.map(([title,scene,a,b,c,tip])=>choose(title,scene,'',[a,b,c],tip))
   return [...replies,...listen,...gaps,...build]
 }
 const ls=shuffle(u.letters)
 return ls.flatMap(([l,w,c])=>[
   choose('听字母，找出小写','',l.toUpperCase(),[l,...shuffle([...new Set([...ls.map(x=>x[0]),'b','d','p','q'])].filter(x=>x!==l)).slice(0,3)],l.toUpperCase()+' 和 '+l+' 是一对。'),
   choose('找出单词中缺少的字母',w.replace(l,'_')+' · '+c,w,[l,...shuffle([...new Set(w+'aeiou')].filter(x=>x!==l)).slice(0,3)],w+' · '+c)
 ]).concat(ls.map(([,w,c])=>spell([w,c])))
}
;
const yilin=typeof landmarks!=='undefined'
const totalUnits=units.length
const parkName=yilin?'英语星光乐园':'英语奇遇岛'
const titles=yilin?['问好飞行队','姓名小邮差','双兔捉迷藏','友谊热气球','家庭翻翻乐','亲情魔法树','生日水球炮','才艺节拍秀','雷云大作战']:['泡泡飞行队','家庭翻翻乐','森林大救援','丰收果园','彩虹魔法师','数字水球炮','雷云大作战']
const animals=['cat','dog','panda','lion','rabbit','monkey','elephant','tiger']
const partners=yilin?[8,4,6,9,10,11,5,7]:[8,4,6,9,10,11]
const petNames=['棉花糖','小奶糖','芝麻团','桃桃','蓝莓','小布丁','豆豆','金宝']
const rooms=yilin?[0,3,1,0,3,1,2,3,2]:[0,3,1,1,3,2,2]
const sprite=id=>`<i class="sprite" style="--sx:${id%4*100/3}%;--sy:${Math.floor(id/4)*100/3}%"></i>`
const wins=()=>state.best.filter(Boolean).length
const nextGame=()=>Math.max(0,state.best.findIndex(x=>!x))
const buddyIcon=()=>sprite(state.buddy<0?2:partners[state.buddy])
const petButton=()=>btn('club',`${buddyIcon()}伙伴 ${wins()}/${totalUnits}`,'pill petBtn')
const scene=id=>`background-position:${id%2*100}% ${id>1?100:0}%`
const range=n=>Array.from({length:n},(_,i)=>i)
let run
function halt(){
  if(run)cancelAnimationFrame(run.frame)
  run=null
}
function burst(anchor,n=18){
  const a=anchor.getBoundingClientRect(),v=view.getBoundingClientRect()
  for(let i=0;i<n;i++){
    const dot=document.createElement('i')
    dot.className='spray'
    dot.style.cssText=`left:${a.x-v.x+a.width/2}px;top:${a.y-v.y+a.height/2+view.scrollTop}px;background:${['#ffe83f','#fff','#ff7c44','#7affb4','#ff75c8'][i%5]}`
    view.append(dot)
    const rad=i*2.4,d=(n>25?270:95)*(.45+Math.random())
    const x=Math.cos(rad)*d,y=Math.sin(rad)*d
    dot.animate([{transform:'scale(0)'},{transform:`translate(${x*.7}px,${y*.8-20}px) scale(1.3) rotate(90deg)`,offset:.42},{transform:`translate(${x}px,${y+85}px) rotate(300deg)`,opacity:0}],{duration:550+Math.random()*400}).onfinish=()=>dot.remove()
  }
}
function club(){
  panel('伙伴乐园',`<div class="club landscape" style="${scene(1)}">
    <div class="petInfo">已孵化 ${wins()} / ${totalUnits}　${wins()?'点小伙伴，让它陪你闯关！':'完成冒险，孵出第一只伙伴吧！'}</div>
    <div class="pals">${partners.map((p,i)=>btn(state.best[i]?'equip '+i:'play '+i,`
    ${sprite(state.best[i]?p:2)}<span>${state.best[i]?(i===state.buddy?'♥ ':'')+petNames[i]:titles[i]}</span>
    <small>${state.best[i]?`最高 ${state.best[i]} 分`:'去孵蛋'}</small>`,state.buddy===i?'equipped':'')).join('')}</div>
    ${wins()===totalUnits?btn('play '+totalUnits,'⚡ 雷云大作战','cta'):'<span class="locked">集齐所有伙伴，解锁雷云大作战</span>'}</div>`,'伙伴',club)
}
function equip(i){
  state.buddy=i
  save()
  club()
  burst(view.querySelector('.equipped'))
  say(animals[partners[i]-4])
}
function play(i,hard=false){
  if(i===totalUnits&&wins()<totalUnits)return club()
  unit=i
  panel(`${i===totalUnits?"终局":"第 "+(i+1)+" 关"} · ${titles[i]}`,`
    <div class="arcade landscape game${i}" style="${scene(rooms[i])}">
      <div class="scorebar">
        <div id="score"></div>
        <div id="clue" aria-live="polite"></div>
        ${btn('pause','Ⅱ','pause','aria-label="暂停游戏"')}
      </div>
      <div id="field"></div>
      <div class="dock">${btn('assist',state.buddy<0?fox:buddyIcon(),'helper','aria-label="伙伴提示"')}
      <div id="tip" role="status"></div>${btn('assist','帮帮我','aid')}</div>
      <div id="overlay" hidden></div>
    </div>`)
  view.querySelector('.bar .sound').insertAdjacentHTML('beforebegin',btn('classroom '+i,icon('book')+'讲解','toClass'))
  const g=run={id:i,hard,time:0,score:0,hits:0,streak:0,best:0,goal:6,freeze:0,paused:false,field:$('field'),tip:$('tip')}
  const modes=yilin?[flight,post,twins,floaters,memory,kin,castle,showtime,storm]:[flight,memory,forest,orchard,rainbow,castle,storm]
  modes[i](g)
  drawScore()
  g.field.onpointerdown=e=>{
    if(!g.paused&&!g.freeze&&g.point){
      g.field.setPointerCapture(e.pointerId)
      g.point(coords(e,g.field),true)
    }
  }
  g.field.onpointermove=e=>{
    if(!g.paused&&!g.freeze&&g.point&&g.field.hasPointerCapture(e.pointerId))g.point(coords(e,g.field),false)
  }
  let last=performance.now()
  function tick(now){
    if(g!==run)return
    const dt=Math.max(0,Math.min(.055,(now-last)/1000))
    last=now
    if(!g.paused){
      g.time+=dt
      if(g.freeze>0){
        g.freeze-=dt
        if(g.freeze<=0){
          g.freeze=0
          if(g.hits>=g.goal)return g.id===totalUnits?finale(g):hatch(g)
          g.after?.()
        }
      }else g.tick?.(dt)
    }
    if(g===run)g.frame=requestAnimationFrame(tick)
  }
  g.frame=requestAnimationFrame(tick)
}
function coords(e,field){
  const r=field.getBoundingClientRect()
  return [(e.clientX-r.x)/r.width*100,(e.clientY-r.y)/r.height*100]
}
function drawScore(){
  const g=run
  $('score').innerHTML=`<b>${sprite(3)}${g.score}</b><span>${g.hard?'高手 · ':''}${g.hits}/${g.goal} ${g.streak>1?'🔥'+g.streak+'连击':''}</span>`
}
function cue(g,word,text,tip,hint){
  g.word=word
  g.hint=hint
  g.tip.textContent=tip
  $('clue').innerHTML=word?sayBtn(word,text,'hear'):`<b>${text}</b>`
  if(word)say(word)
}
function assist(){
  if(!run||run.paused||run.freeze)return
  run.tip.textContent=run.hint
  run.help?.()
  if(run.word)say(run.word)
}
function hit(g,correct,anchor,info,after,delay=.68){
  if(g!==run||g.paused||g.freeze)return
  if(correct){
    g.hits++
    g.streak++
    g.best=Math.max(g.best,g.streak)
    g.score+=(10+Math.min(g.streak-1,5)*2)*(g.hard?2:1)
    burst(anchor)
    chime()
  }else{
    g.streak=0
    anchor.animate([{translate:'-6px'},{translate:'6px'},{translate:'0px'}],{duration:180,iterations:2})
  }
  g.tip.textContent=(correct?g.streak>=3?`${g.streak} 连击！`:'太棒了！':'再试试！')+info
  drawScore()
  g.after=after
  g.freeze=delay
}
function pause(){
  if(!run||run.paused)return
  run.fromPause=false
  run.paused=true
  const back=view.querySelector('.back')
  if(!back.dataset.returnLabel)back.dataset.returnLabel=back.innerHTML
  back.innerHTML=icon('back')+'游戏'
  stop()
  const o=$('overlay')
  o.hidden=false
  o.innerHTML=`<div class="break"><h3>休息一下</h3><p>${titles[unit]} · 最高 ${unit===totalUnits?state.champion||0:state.best[unit]} 分</p>
  ${btn('resume',icon('play')+'继续玩','cta')}
  ${btn('restart','重新开始','light')}${btn('switchMode',run.hard?'切到普通模式':'挑战高手模式','light')}
  ${btn('home','回到地图','light')}</div>`
}
function resume(){
  stop()
  const back=view.querySelector('.back')
  back.innerHTML=back.dataset.returnLabel
  $('overlay').hidden=true
  run.paused=false
  if(run.word)say(run.word)
}
function hatch(g){
  const i=g.id,fresh=!state.best[i],record=g.score>state.best[i]
  state.best[i]=Math.max(state.best[i],g.score)
  if(fresh)state.buddy=i
  save()
  panel(titles[i]+' · 闯关成功',`<div class="prize landscape" style="${scene(2)}">
    <h3>${fresh?'星星蛋要孵化啦！':record?'刷新最高分！':'伙伴回来啦！'}</h3>
    <p>${g.hard?'高手模式 · ':''}${g.score} 分　最高 ${g.best} 连击　伙伴 ${wins()} / ${totalUnits}</p>
    ${btn('openEgg '+i,sprite(2)+'<span>点我打开</span>','egg')}
    <div id="reward"></div></div>`)
  chime(true)
  say(['Great job!','Fantastic!','Well done!','Amazing!','Nice work!','You did it!','Great job!','Fantastic!'][i])
}
function openEgg(i){
  const egg=view.querySelector('.egg')
  if(!egg)return
  burst(egg,52)
  egg.outerHTML=`<div class="reveal">${sprite(partners[i])}${sayBtn(animals[partners[i]-4],petNames[i]+' · '+animals[partners[i]-4],'hear')}</div>`
  view.querySelector('.prize h3').textContent=wins()===totalUnits?'所有伙伴大团圆！':'你好，我是'+petNames[i]+'！'
  $('reward').innerHTML=btn('club','伙伴乐园','light')+btn('hard '+i,'高手挑战','light')+btn('play '+(wins()===totalUnits?totalUnits:nextGame()),icon('play')+(wins()===totalUnits?'终局挑战':'下一关'),'cta')
  say(animals[partners[i]-4])
}
document.addEventListener('keydown',e=>{
  if(!run||run.paused||e.altKey||e.ctrlKey)return
  if(e.key.startsWith('Arrow')){
    e.preventDefault()
    if(!run.freeze)run.key?.(e.key.slice(5))
  }
  if(e.key===' '&&document.activeElement===document.body){e.preventDefault();pause()}
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
function laneOrder(items,target,lane){
  // Keep each wave interactive even if the player never moves.
  if(items[lane]===target){
    const swap=(lane+1+Math.floor(Math.random()*2))%3
    items[lane]=items[swap]
    items[swap]=target
  }
  return items
}
function flight(g){
  const bag=shuffle(units[0].words)
  const ys=[17,50,83]
  let lane=1,y=50,x,items,target,speed
  g.field.innerHTML=`<div class="wind">${range(14).map(i=>`<i style="top:${i*7}%;animation-delay:-${i*.59}s"></i>`).join('')}</div>
    <div id="plane">${sprite(0)}</div><div id="bubbles"></div>`
  const plane=$('plane'),bubbles=$('bubbles')
  function wave(){
    const [word,cn]=bag[g.hits]
    items=laneOrder(shuffle([word,...shuffle(bag.filter(w=>w[0]!==word)).slice(0,2).map(w=>w[0])]),word,lane)
    target=items.indexOf(word)
    x=84
    speed=(g.hard?26:14)+g.hits*1.7
    bubbles.style.left=x+'%'
    bubbles.innerHTML=items.map((t,k)=>`<div style="top:${ys[k]}%">${t}</div>`).join('')
    cue(g,word,g.hard&&!state.mute?'听音飞行':'飞向「'+cn+'」','点上、中、下任一航道，或按 ↑ ↓ 让飞机撞破正确的泡泡。',cn+' 是 '+word+'，飞到'+['上','中','下'][target]+'面这条航道。')
  }
  g.help=()=>{bubbles.children[target].classList.add('beacon');speed=9}
  g.point=([,py])=>lane=Math.max(0,Math.min(2,Math.floor(py*.03)))
  g.key=d=>lane=Math.min(2,Math.max(0,lane+(d==='Up'?-1:d==='Down'?1:0)))
  g.tick=dt=>{
    x-=dt*(lane===target&&!g.hard?speed*1.5:speed)
    y+=(ys[lane]-y)*Math.min(1,dt*11)
    plane.style.top=y+'%'
    plane.style.rotate=(ys[lane]-y)*.55+'deg'
    bubbles.style.left=x+'%'
    if(x<=27){
      const at=ys.reduce((a,b,k)=>Math.abs(y-b)<Math.abs(y-ys[a])?k:a,0)
      const b=bubbles.children[at]
      if(at===target)b.classList.add('popped')
      else bubbles.children[target].classList.add('beacon')
      hit(g,at===target,b,bag[g.hits].join(' · '),wave,at===target?.63:1.35)
    }
  }
  wave()
}
function memory(g){
  g.goal=g.hard?6:4
  const words=shuffle(units[g.id].words.filter(([w])=>['mum','dad','sister','brother','grandma','grandpa','baby','uncle','aunt','cousin','family'].includes(w))).slice(0,g.goal)
  const order=shuffle(range(g.goal*2)),cards=order.map(n=>words[n%g.goal])
  g.field.innerHTML=`<div class="deck ${g.hard?'large':''}">${order.map((n,k)=>`<button class="flip open" aria-label="第 ${k+1} 张"><span class="front">${star()}</span><span class="face ${n<g.goal?'eng':''}">${cards[k][+(n>=g.goal)]}</span></button>`).join('')}</div>`
  const els=[...g.field.querySelectorAll('.flip')]
  let first=-1
  function hide(){
    els.forEach(e=>{if(!e.disabled)e.classList.remove('open')})
    first=-1
    cue(g,'','找出一家人','每次翻两张牌，把英文和中文凑成一对。','点亮的两张牌是一对，记住位置！')
  }
  cue(g,'','快记住卡片！','把一家人找回来！先看一眼，等卡片翻过去。','')
  g.freeze=g.hard?2:3.6
  g.after=hide
  g.help=()=>{
    const k=first<0?els.findIndex(e=>!e.disabled):first
    els.forEach((e,j)=>{if(cards[j]===cards[k])e.animate([{scale:1},{scale:1.08,filter:'brightness(1.55)'},{scale:1}],{duration:550,iterations:3})})
  }
  els.forEach((el,i)=>el.onclick=()=>{
    if(g.freeze||g.paused||first===i)return
    el.classList.add('open')
    say(cards[i][0])
    if(first<0){first=i;g.tip.textContent='再翻一张，找找它的搭档。';return}
    const pair=cards[first]===cards[i]
    if(pair)el.disabled=els[first].disabled=true
    hit(g,pair,el,pair?cards[i].join(' · '):'记好位置，下次就能找到！',hide,pair?.83:1.4)
  })
}
function forest(g){
  const cols=7,count=35
  const neighbours=k=>[k-cols,k+cols,k%cols?k-1:-1,k%cols<cols-1?k+1:-1].filter(j=>j>=0&&j<count)
  const walls=new Set([8,10,12,22,24,26,...shuffle([7,13,21,27]).slice(0,g.hard?3:1)])
  let here=0,path=[],elapsed=0
  const cells=shuffle(range(count).filter(i=>i&&!walls.has(i)))
  const pets=new Map(cells.slice(0,8).map((v,i)=>[v,i]))
  const gems=new Set(cells.slice(8,13))
  let target
  g.field.innerHTML=`<div class="forest">${range(count).map(k=>`<button ${walls.has(k)?'disabled class="bush"':'class="grass"'} aria-label="第 ${k+1} 格">${pets.has(k)?sprite(pets.get(k)+4):gems.has(k)?sprite(3):''}</button>`).join('')}<span id="walker">${fox}</span></div>`
  const tiles=[...g.field.querySelectorAll('button')],walker=$('walker')
  gems.forEach(k=>tiles[k].classList.add('gem'))
  function guide(){
    target=shuffle([...pets.keys()])[0]
    const name=animals[pets.get(target)],cn=units[2].words.find(w=>w[0]===name)[1]
    cue(g,name,g.hard&&!state.mute?'听声音找伙伴':'去救 '+name,'点草地带可可绕过灌木，走到小动物身边。沿路捡宝石加分！','去找'+cn+'！会发光的格子就是它。')
    tiles.forEach(t=>t.classList.remove('beacon'))
  }
  function route(end){
    const paths=new Map([[here,[]]])
    for(const [k,p] of paths){
      if(k===end)return p
      for(const n of neighbours(k)){
        if(!paths.has(n)&&!walls.has(n))paths.set(n,[...p,n])
      }
    }
  }
  function walk(end){
    if(g.freeze||g.paused)return
    const steps=route(end)
    if(!steps){g.tip.textContent='前面有伙伴挡路，走旁边的小路试试！';return}
    path=steps
    tiles.forEach((t,k)=>t.classList.toggle('track',path.includes(k)))
  }
  tiles.forEach((t,k)=>t.onclick=()=>walk(k))
  g.help=()=>tiles[target].classList.add('beacon')
  g.key=d=>{
    const k=here+({Left:-1,Right:1,Down:cols,Up:-cols})[d]
    if(neighbours(here).includes(k)&&!walls.has(k))walk(k)
  }
  g.tick=dt=>{
    elapsed+=dt
    if(!path.length||elapsed<.17)return
    elapsed=0
    const k=path.shift(),t=tiles[k]
    t.classList.remove('track')
    if(!path.length&&pets.has(k)&&k!==target){
      const name=animals[pets.get(k)]
      say(name)
      hit(g,false,t,'这里是 '+name+'，再找找 '+g.word+'。',()=>say(g.word),1.25)
      return
    }
    here=k
    walker.style.left=(k%cols+.5)/cols*100+'%'
    walker.style.top=(Math.floor(k/cols)+.5)/5*100+'%'
    if(gems.delete(k)){g.score+=5;t.classList.remove('gem');t.innerHTML='';burst(t,7);chime();drawScore()}
    if(k===target){
      path=[];tiles.forEach(tile=>tile.classList.remove("track"))
      pets.delete(k)
      t.innerHTML=''
      hit(g,true,t,g.word+' 得救了！',guide)
    }
  }
  guide()
}
function orchard(g){
  const fruits=['apple','banana','orange','grape'],order=shuffle([0,1,2,3,...shuffle([0,1,2,3]).slice(0,g.hard?4:2)])
  g.goal=order.length+2
  let lane=1,x=50,y,items,speed,catcher
  const xs=[16,50,84]
  function grow(){
    const word=g.hits?'sun':'water'
    cue(g,word,'小树需要 '+word,'点一下需要的东西，帮小树长大！',g.hits?'点击太阳，给嫩芽一点阳光！':'点击水滴，给小树浇水！')
    g.field.innerHTML=`<div class="seed"><div>${g.hits?'🌱':'🪴'}</div><span>${g.hits?'长出嫩芽了！':'种子好渴呀！'}</span></div>`+
      shuffle(['water','sun']).map((v,k)=>`<button class="supply" style="left:${k?80:20}%" data-item="${v}">${v==='water'?'💧':'☀️'}</button>`).join('')
    g.help=()=>g.field.querySelector(`[data-item="${word}"]`).classList.add('beacon')
    g.field.querySelectorAll('.supply').forEach(el=>el.onclick=()=>{
      if(g.freeze||g.paused)return
      const ok=word===el.dataset.item
      if(ok){
        el.animate([{left:'50%',top:'26%',opacity:0}],{duration:590,fill:'forwards'})
        g.field.querySelector('.seed div').textContent=g.hits?'🌳':'🌱'
      }
      hit(g,ok,el,ok?g.hits?'果树长大了！接住水果吧！':'嫩芽钻出来啦！':g.hint,g.hits&&ok?harvest:grow,1)
    })
  }
  function drop(){
    const f=order[g.hits-2],w=fruits[f]
    items=laneOrder(shuffle([f,...shuffle(range(4).filter(i=>i!==f)).slice(0,2)]),f,lane)
    y=9
    speed=(g.hard?36:21)+(g.hits-2)*2
    $('fall').style.top=y+'%'
    $('fall').innerHTML=items.map((id,i)=>`<span style="left:${xs[i]}%">${sprite(12+id)}</span>`).join('')
    cue(g,w,g.hard&&!state.mute?'听音接水果':'接住 '+w,'点左右两边或中间，移动篮子。也可以用 ← →。',w+' 是'+['苹果','香蕉','橙子','葡萄'][f]+'，接住发光的水果！')
    g.help=()=>{speed=12;$('fall').children[items.indexOf(f)].classList.add('beacon')}
  }
  function harvest(){
    g.field.innerHTML=`<div id="fall"></div><div id="basket">${sprite(1)}</div>`
    catcher=$('basket')
    g.point=([px])=>lane=Math.max(0,Math.min(2,Math.floor(px*.03)))
    g.key=d=>lane=Math.max(0,Math.min(2,lane+(d==='Left'?-1:d==='Right'?1:0)))
    drop()
    g.tick=dt=>{
      y+=speed*dt*(fruits[items[lane]]===g.word&&!g.hard?1.4:1)
      x+=(xs[lane]-x)*Math.min(1,dt*13)
      $('fall').style.top=y+'%'
      catcher.style.left=x+'%'
      if(y>=78){
        const at=Math.round((x-16)/34),id=items[at],el=$('fall').children[at]
        const ok=fruits[id]===g.word
        if(ok)el.classList.add('popped')
        hit(g,ok,catcher,ok?g.word+' 收进篮子了！':'接到的是 '+fruits[id]+'，目标是 '+g.word,drop,ok?.65:1.1)
      }
    }
  }
  grow()
}
function rainbow(g){
  const colors=['red','orange','yellow','green','blue','purple']
  const inks=['#ff4751','#ff9022','#ffdd24','#2ed37d','#2988ff','#a66bff']
  const recipes=[[0],[0,2],[2],[2,4],[4],[0,4]]
  const sequence=g.hard?shuffle(range(6)):[0,2,4,...shuffle([1,3,5])]
  const cn=['红','橙','黄','绿','蓝','紫']
  let chosen=[],target
  g.field.innerHTML=`<div class="skybow"><svg viewBox="0 0 480 253">${range(6).map(i=>`<path d="M${16+i*23} 238 a${224-i*23} ${224-i*23} 0 0 1 ${448-i*46} 0" fill="none" stroke="#ffffff88" stroke-width="22" stroke-linecap="round"/>`).join('')}</svg></div>
    <div class="mix"><div id="paint"></div><div id="recipe"></div></div>
    <div class="paints">${[0,2,4].map(i=>`<button data-ink="${i}" style="--inkColor:${inks[i]}"><span></span>${colors[i]}</button>`).join('')}</div>`
  const arcs=[...g.field.querySelectorAll('path')],pot=$('paint')
  function render(){
    target=sequence[g.hits]
    chosen=[]
    pot.style.background='#fff'
    $('recipe').textContent=recipes[target].length===1?'加 1 滴':'混合 2 滴'
    const formula=recipes[target].map(i=>colors[i]).join(' + ')
    cue(g,colors[target],g.hard&&!state.mute?'听音调色':'调出 '+colors[target],'点颜料瓶加颜料，把彩虹的颜色一条条变回来！',cn[target]+'色需要 '+formula+'。')
  }
  g.field.querySelectorAll('[data-ink]').forEach(el=>el.onclick=()=>{
    if(g.freeze||g.paused)return
    const ink=Number(el.dataset.ink)
    chosen.push(ink)
    const mix=recipes.findIndex(r=>r.join()===Array.from(new Set(chosen)).sort().join())
    pot.style.background=inks[mix]
    pot.animate([{scale:1.2},{scale:1}],{duration:360})
    $('recipe').textContent=chosen.map(i=>colors[i]).join(' + ')
    if(chosen.length<recipes[target].length){g.tip.textContent='再点一瓶，看看会变成什么颜色。';say(colors[ink]);return}
    const ok=mix===target
    if(ok){
      arcs[target].setAttribute('stroke',inks[target])
      arcs[target].animate([{strokeDasharray:'0 800'},{strokeDasharray:'800 800'}],{duration:730,fill:'forwards'})
    }
    say(colors[mix])
    hit(g,ok,pot,ok?'点亮了'+cn[mix]+'色！':'调出了'+cn[mix]+'色。'+g.hint,render,ok?1.05:2)
  })
  render()
}
function castle(g){
  const numbers='one two three four five six seven eight nine ten'.split(' ')
  const bag=shuffle(range(10))
  g.goal=g.hard?10:7
  let balls=[],shot,speed
  g.field.innerHTML=`<div id="sky"></div><div id="cannon"><i></i>${star()}</div><div id="jet" hidden></div>`
  const jet=$('jet'),cannon=$('cannon').firstChild
  function release(){
    const n=bag[g.hits],word=numbers[n]
    speed=g.hard?1.45:.85
    const ids=shuffle([n,...shuffle(bag.filter(i=>i!==n)).slice(0,g.hard?5:3)])
    $('sky').innerHTML=ids.map((id,k)=>`<button class="floatBall" style="--h:${[334,187,43,257,12,135][k]}">${id+1}</button>`).join('')
    balls=ids.map((id,k)=>({id,k,el:$('sky').children[k]}))
    balls.forEach(b=>b.el.onclick=()=>fire(b))
    g.help=()=>{balls.find(b=>b.id===n).el.classList.add('beacon');speed=.45}
    cue(g,word,g.hard&&!state.mute?'听音射击':'击中 '+word,'点移动的数字气球发射水球，给城堡放烟花！',word+' 是 '+(n+1)+'，瞄准发光的气球。')
  }
  function fire(b){
    if(shot||g.freeze||g.paused)return
    shot={b,t:0}
    cannon.style.rotate=Math.atan2((b.x-50)*g.field.clientWidth,(92-b.y)*g.field.clientHeight)+'rad'
    jet.hidden=false
  }
  g.tick=dt=>{
    for(const b of balls){
      const t=g.time*speed+b.k*1.7
      const columns=g.hard?3:2
      b.x=(b.k%columns+.5)*100/columns+Math.sin(t*.91)*(g.hard?4:10)
      b.y=(b.k<columns?20:58)+Math.cos(t)*5
      b.el.style.left=b.x+'%'
      b.el.style.top=b.y+'%'
    }
    if(!shot)return
    const b=shot.b,t=shot.t=Math.min(1,shot.t+dt*2.9)
    jet.style.left=50+(b.x-50)*t+'%'
    jet.style.top=92+(b.y-92)*t-Math.sin(t*Math.PI)*8+'%'
    if(t===1){
      shot=null
      jet.hidden=true
      const ok=numbers[b.id]===g.word
      if(ok){b.el.classList.add('popped');burst(b.el,34)}
      else say(numbers[b.id])
      hit(g,ok,b.el,ok?g.word+'！烟花升空！':'这是 '+numbers[b.id]+'，再找找 '+g.word,release,ok?.73:1.2)
    }
  }
  release()
  g.tick(0)
}
function quickGuide(g){
  if(!g.paused)pause()
  else if(!view.querySelector('.cheats')){
    g.fromPause=true
    view.querySelector('.back').innerHTML=icon('back')+'暂停'
  }
  const u=units[g.id===totalUnits?Math.min(g.hits,totalUnits-1):g.id]
  $('overlay').innerHTML=`<div class="break cheats"><h3>Unit ${units.indexOf(u)+1} · ${u.title}</h3>
    ${explain(u.task)}
    <div class="lex">${u.words.map(([w,c])=>sayBtn(w,w+' '+c)).join('')}</div>
    ${btn('resume',icon('play')+'继续冒险','cta')}</div>`
}
function storm(g){
  const bank=['hand ear eye name smile','dad mum baby uncle aunt','cat dog fox fish lion','sun tree apple water farm','red blue pink green black','one two six ten cake']
  g.goal=totalUnits
  const spells=yilin?units.map(u=>shuffle(u.words.filter(([w])=>/^[a-z]{3,6}$/.test(w)))[0][0]):bank.map(s=>shuffle(s.split(' '))[0])
  let current,progress,letters
  g.field.innerHTML=`<div id="cloud">
    <svg viewBox="0 0 230 145"><defs><linearGradient id="rain" x2="0" y2="1"><stop stop-color="#e2cdff"/><stop offset=".42" stop-color="#9377ed"/><stop offset="1" stop-color="#352776"/></linearGradient></defs>
    <path d="M50 119C1 118 3 52 49 54C54 17 83 18 94 24C110 -6 177 4 176 49C231 43 236 122 180 119Z" fill="url(#rain)" stroke="#fbe8ff" stroke-width="4"/>
    <g fill="#291952" stroke="#291952" stroke-width="6" stroke-linecap="round"><ellipse cx="87" cy="78" rx="5" ry="8"/><ellipse cx="142" cy="78" rx="5" ry="8"/><path d="M70 56L96 65M158 56L134 65M102 98Q115 89 127 98" fill="none"/></g>
    <path fill="#ffcc21" stroke="#fff698" stroke-width="2" d="M48 99L26 124H39L31 143L61 114H48L59 99ZM183 99L171 125H183L180 142L203 114H191L196 99Z"/></svg>
    <div class="armor">${range(totalUnits).map(()=>'<i></i>').join('')}</div></div>
    <div id="spell"></div><div id="runes"></div><div class="team">${partners.map(sprite).join('')}</div>`
  const hero=[...g.field.querySelectorAll('.team i')]
  function paint(){
    $('spell').innerHTML=letters.map((l,k)=>`<span class="${k<progress?'charged':''}">${k<progress||!g.hard?l:'?'}</span>`).join('')
  }
  function prepare(){
    current=spells[g.hits]
    progress=0
    letters=current.split('')
    const cn=units[g.hits].words.find(([w])=>current===w)[1]
    const order=shuffle(letters)
    if(order.join('')===current)order.push(order.shift())
    $('runes').innerHTML=order.map(l=>`<button>${l}</button>`).join('')
    hero[g.hits].classList.add('power')
    paint()
    cue(g,current,'第 '+(g.hits+1)+' 道闪电 · '+cn,'按顺序点字母，帮伙伴发射魔法，赶走雷云！','完整的单词是 '+current+'。')
    g.help=()=>[...$('runes').children].find(b=>!b.disabled&&b.textContent===letters[progress])?.classList.add('beacon')
  }
  $('runes').onclick=e=>{
    if(g.freeze||g.paused||e.target.tagName!=='BUTTON')return
    const b=e.target
    if(b.textContent!==letters[progress]){
      hit(g,false,b,'下一块是 '+letters[progress]+'。',()=>say(current),.55)
      $('cloud').animate([{scale:1},{scale:1.14},{scale:1}],{duration:450})
      return
    }
    g.field.querySelector('.beacon')?.classList.remove('beacon')
    b.disabled=true
    progress++
    paint()
    if(progress<letters.length){burst(b,6);chime();return}
    const k=g.hits,cloud=$('cloud')
    const beam=document.createElement('div')
    beam.className='beam'
    g.field.append(beam)
    const from=hero[k].getBoundingClientRect(),to=cloud.getBoundingClientRect(),field=g.field.getBoundingClientRect()
    beam.animate([{left:from.x+from.width/2-field.x+'px',top:'91%'},{left:to.x+to.width/2-field.x+'px',top:'22%'}],{duration:340,fill:'forwards'}).onfinish=()=>beam.remove()
    cloud.animate([{transform:'rotate(12deg)'},{transform:'rotate(-12deg)'},{transform:'rotate(0)'}],{delay:320,duration:350})
    g.field.querySelectorAll('.armor i')[k].classList.add('spent')
    hero[k].classList.remove('power')
    hero[k].classList.add('sent')
    say(current)
    hit(g,true,cloud,current+'！击破一道闪电！',prepare,1.12)
  }
  prepare()
}
function finale(g){
  state.champion=Math.max(state.champion||0,g.score)
  save()
  panel('终局胜利',`<div class="prize landscape" style="${scene(2)}">
    <h3>${parkName} · 守护星</h3><p>你和所有伙伴一起赶走了雷云！</p>
    <div class="team finalTeam">${partners.map(sprite).join('')}</div>
    <p>${g.score} 分　最佳纪录 ${state.champion} 分</p>
    <div id="reward">${btn('home','回地图','light')}${btn('hard '+totalUnits,'挑战隐藏拼写','cta')}</div></div>`)
  burst(view.querySelector('.finalTeam'),60)
  chime(true)
  say('Wow! You did it!')
}

;
const $=id=>document.getElementById(id)
const view=$('view'), key=yilin?'english-yilin-3a-1':'english-islands-1'
const stages=['单词寻宝','情景对话','字母魔法']
const state={buddy:-1,best:Array(totalUnits).fill(0),stars:units.map(()=>0),found:[],mistakes:{},mute:false}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)))}catch{}
const icon=id=>`<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`
const btn=(act,content,cls='',access='')=>`<button class="${cls}" data-act="${act}" ${access}>${content}</button>`
const soundBtn=()=>btn('sound',icon(state.mute?'mute':'sound'),'round sound',`aria-label="${state.mute?'开启':'关闭'}声音"`)
const sayBtn=(words,label=words,cls='say')=>btn(`say ${words}`,`${icon('sound')}${label}`,cls,`aria-label="听读 ${words}"`)
const star=()=>icon('star')
const fox='<img src="assets/english-3a/fox-2de009c3dfaefdcd.webp" onerror="this.onerror=null;this.src=&quot;data:image/webp;base64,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&quot;" class="fox" alt="小狐狸可可">'
const shuffle=arr=>{
  const a=arr.slice()
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
let unit=0,stage=0,noticeTimer,audioCtx
const player=new Audio()
function notice(s){
  $('notice').textContent=s
  clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>$('notice').textContent='',2500)
}
function save(){
  try{localStorage.setItem(key,JSON.stringify(state))}
  catch{notice('浏览器没有保存进度，本次游戏仍可继续。')}
}
// A separate fox recording is used for game cues, including replay and hints.
let audioTimer
function say(text,button,next,onStart,onFailure){
  if(state.mute && !button)return
  if(state.mute)toggleSound()
  stop()
  const id=run&&!run.paused&&voices['@'+text]?'@'+text:text
  button?.classList.add('playing')
  let speaking=false,started=false
  function ready(){
    if(player.onended!==done||started)return
    clearTimeout(audioTimer)
    started=true
    onStart?.()
  }
  function done(){
    if(player.onended!==done)return
    clearTimeout(audioTimer)
    button?.classList.remove('playing')
    player.onended=player.ontimeupdate=null
    next?.()
  }
  function fail(){
    if(player.onended!==done)return
    onFailure?.()
    done()
  }
  function fallback(){
    if(player.onended!==done||speaking)return
    speaking=true
    player.pause()
    clearTimeout(audioTimer)
    if(!window.speechSynthesis)return fail()
    const speech=new SpeechSynthesisUtterance(text)
    speech.lang=/[一-龥]/.test(text)?'zh-CN':'en-US'
    speech.rate=.8
    speech.onstart=ready
    speech.onend=done
    speech.onerror=fail
    audioTimer=setTimeout(fail,3500)
    speechSynthesis.speak(speech)
  }
  player.onended=done
  player.ontimeupdate=()=>{if(!speaking&&player.currentTime>.06)ready()}
  function playClip(retry){
    const src=voices[id]
    if(!src)return fallback()
    player.src=src
    clearTimeout(audioTimer)
    function slow(){
      if(player.onended!==done||speaking||started||player.src!==url)return
      if(retry&&(voices[id]!==src||player.error))playClip(false)
      else fallback()
    }
    const url=player.src
    audioTimer=setTimeout(slow,3200)
    player.play().catch(()=>{
      const pending=loadingClips.get(id)
      if(retry&&pending)pending.then(slow)
      else slow()
    })
  }
  playClip(true)
}
function dialogue(i){
  const [q,,a]=units[unit].lines[i]
  const [first,second]=view.querySelectorAll('.dialogues article')[i].querySelectorAll('.line')
  say(q,first,()=>say(a,second))
}
function toggleSound(){
  state.mute=!state.mute
  if(state.mute){
    stop()
    const selected=view.querySelector('#ear .listening')
    if(selected){selected.heard=false;$('matchTip').textContent='已静音。再点喇叭可开启声音。'}
  }
  save()
  document.querySelectorAll('.sound').forEach(el=>el.outerHTML=soundBtn())
  const replay=view.querySelector('.quiz .listen')
  if(replay && !queue[step].prompt)replay.innerHTML=icon('sound')+(state.mute?queue[step].sound:'再听一遍')
}
function stop(){
  clearTimeout(audioTimer)
  player.onended=player.ontimeupdate=null
  player.pause()
  document.querySelector('.playing')?.classList.remove('playing')
  window.speechSynthesis?.cancel()
}
function chime(win=false){
  if(state.mute || !window.AudioContext)return
  if(!audioCtx)audioCtx=new AudioContext()
  const ctx=audioCtx
  ;(win?[523,659,784,1047]:[659,880]).forEach((hz,i)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*.105
    osc.frequency.value=hz
    osc.connect(gain).connect(ctx.destination)
    gain.gain.setValueAtTime(.08,t)
    gain.gain.exponentialRampToValueAtTime(.001,t+.38)
    osc.start(t)
    osc.stop(t+.4)
  })
}
const earned=(i,s)=>!!(state.stars[i]&(1<<s))
const starCount=()=>state.stars.reduce((n,m)=>n+stages.filter((_,s)=>m&(1<<s)).length,0)
const firstStage=i=>Math.max(0,stages.findIndex((_,s)=>!earned(i,s)))
const nextUnit=()=>Math.max(0,state.stars.findIndex(m=>m!==7))
function scenery(u){
  const [x,y,w]=u.crop
  return `--size:${1672/w*100}%;--left:${-x/w*100}%;--top:${-y/w*150}%;`
}
// Keep only menus and lessons as return targets. Replaying a round or
// moving to another question must never resurrect a completed game.
const trail=[]
let page
function previous(){
  if(run?.paused){
    if(!run.fromPause)return resume()
    run.paused=false
    return pause()
  }
  const target=trail.pop()
  if(!target)return home()
  page=null
  target.show()
  const notes=view.querySelector('.fieldNotes')
  if(notes)notes.open=target.notes
  view.scrollTop=target.top
}
function home(){
  trail.length=0
  page=null
  halt()
  stop()
  if(view.close)view.close();else view.removeAttribute('open')
  const current=nextGame(),count=wins()
  $('app').innerHTML=`
  <header><a class="pill catalogLink" href="index.html#english-pep" aria-label="返回英语选课">${icon('back')}<span><span class="wideLabel">返回</span>选课</span></a><div class="brand"><h1>英语<span>${yilin?'星光乐园':'奇遇岛'}</span></h1><b>${yilin?'苏教译林版':'人教 PEP'} · 三年级上册</b></div>
  <div class="tools">${petButton()}
  ${btn('record',`${star()}<span><span class="wideLabel">英语</span>课堂</span>`,'pill count','aria-label="英语课堂"')}
  ${btn('book',icon('book')+'<span><span class="wideLabel">我的</span>图鉴</span>','pill','aria-label="我的图鉴"')}${soundBtn()}</div></header>
  <section class="ocean" aria-label="闯关地图">
  <svg class="route" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
  <path d="M524 350Q555 318 611 326M1034 300Q1094 279 1144 302M1528 397Q1645 501 1452 574M1071 682Q1042 643 998 664M567 678Q549 693 514 679"/>
  </svg>
  ${units.map((u,i)=>btn('play '+i,`<span class="tile" style="${scenery(u)}"></span>
    <span class="sign"><strong>${i+1}</strong>${titles[i]}<i class="token">${sprite(state.best[i]?partners[i]:2)}</i></span>`,
    'isle '+(current===i&&count<totalUnits?'current':''),`style="--x:${u.pos[0]}%;--y:${u.pos[1]}%" aria-label="第${i+1}关 ${titles[i]} ${u.title}"`)).join('')}
  ${[[8,20],[59,48],[32,56],[63,88],[93,59],[29,88],[66,15],[6,50]].map(([x,y],i)=>`<i class="spark" style="left:${x}%;top:${y}%;animation-delay:${i*.39}s"></i>`).join('')}
  </section>
  <footer>${yilin?btn('projects',icon('star')+'创作工坊','pill workshop'):''}<div class="guide">${fox}<div class="speech">${count===totalUnits?'所有伙伴到齐啦！<br>一起赶走雷云吧！':count?'还差 '+(totalUnits-count)+' 只伙伴！<br>快去救星星蛋！':'快开飞机来帮我！<br>一起救回星星蛋！'}</div></div>
  ${btn('matchMenu',icon('sound')+'消消乐','pill matchEntry')}
  ${btn(count===totalUnits?'play '+totalUnits:'play '+current,icon('play')+(count===totalUnits?'终局挑战':count?'继续冒险':'开始冒险'),'cta start')}
  ${btn('explore '+Math.max(0,units.findIndex((_,i)=>[0,1,2,3].some(j=>!found(i,j)))),icon('compass')+'自由探索','exploreBtn')}</footer>`
}
function panel(title,body,name,show){
  if(page&&page.name!==name){
    trail.push({...page,top:view.scrollTop,notes:!!view.querySelector('.fieldNotes[open]')})
  }
  if(!page&&name&&trail[trail.length-1]?.name===name)trail.pop()
  page=show?{name,show}:null
  const label=trail.length?trail[trail.length-1].name:'地图'
  halt()
  stop()
  view.innerHTML=`<div class="bar">${btn('previous',icon('back')+label,'back')}<h2>${title}</h2>${soundBtn()}</div>${body}`
  if(view.showModal){if(!view.open)view.showModal()}else view.setAttribute('open','')
  view.scrollTop=0
  view.querySelector('.bar button').focus({preventScroll:true})
}
const explain=t=>btn('explain',icon('sound')+'<span>'+t+'</span>','tip explain')
function lesson(i,s=firstStage(i)){
  unit=i
  stage=s
  const u=units[i]
  warmUnit(i,wordBank(u))
  const startPage=yilin?8+8*i+(i>=4?2:0):2+12*i
  let contents
  if(s===0){
    const cards=[...u.words,...wordBank(u).filter(([w])=>!u.words.some(([t])=>t===w))]
    contents=`${explain(u.task)}<div class="words">${cards.map(([w,cn])=>sayBtn(w,`<b>${w}</b><small>${cn}</small>`,'word '+(i===4&&'red orange blue green yellow pink white black brown purple'.split(' ').includes(w)?'color '+w:''))).join('')}</div>`
  }else if(s===1){
    contents=`<div class="dialogues">${u.lines.map(([q,qcn,a,acn,t],k)=>`<article>${btn('dialogue '+k,icon('play')+'连听对话','duet')}${sayBtn(q,`<b>${q}</b><small>${qcn}</small>`,'line')}${sayBtn(a,`<b>${a}</b><small>${acn}</small>`,'line reply')}${explain(t)}</article>`).join('')}</div>`
  }else{
    contents=`<p class="tip">先点上面的大写和小写字母，再点下面的拼块听一听。留意彩色字母在单词里的发音。</p><div class="letters">${u.letters.map(([l,w,cn])=>`<div>${sayBtn(l.toUpperCase(),l.toUpperCase()+l,'letter')}${sayBtn(w,`<b>${w.replace(l,'<em>'+l+'</em>')}</b><small>${cn}</small>`,'word')}</div>`).join('')}</div><p class="tip">伸出手指，在空中写一写这组字母。${i===totalUnits-1?'注意 x 在 fox 的末尾。':''}</p>`
  }
  panel(`Unit ${i+1} · ${u.theme}`,`<div class="study">
  <aside><div class="picture" style="${scenery(u)}"></div>
  ${sayBtn(u.title)}<small>课本第 ${startPage}–${startPage+(yilin?7:11)} 页</small><p>${u.mission}</p>
  ${btn('play '+i,icon('play')+'玩'+titles[i],'light')}</aside>
  <div class="chapter"><nav>${stages.map((t,k)=>btn('stage '+k,(earned(i,k)?star():k+1+' ')+t,k===s?'active':'')).join('')}</nav>
  ${yilin?'':`<details class="fieldNotes"><summary>知识要点 · ${fieldNotes[i][0]}</summary>${fieldNotes[i].slice(1).map(t=>'<p>'+t+'</p>').join('')}</details>`}
  ${contents}
  <div class="actions">${btn('match '+i,icon('sound')+'消消乐','light')}${btn('quiz',icon('play')+(earned(i,s)?'再练一次':'挑战第'+(s+1)+'颗星'),'cta')}</div></div></div>`,'讲解',()=>lesson(i,s))
}
let queue,step,review,solved,part,selected
function questions(){
  const choose=(title,prompt,sound,opts,hint)=>({title,prompt,sound,opts,hint,answer:opts[0]})
  return advanced(choose,units[unit])
}
function begin(retry=false){
  review=retry
  queue=retry?Object.values(state.mistakes):questions().map(q=>({...q,unit,stage}))
  step=0
  ask()
}
function questionKey(q){return [q.unit,q.stage,q.title,q.prompt,q.sound,q.pairs?.[0][0]].join('/')}
function ask(){
  const q=queue[step]
  solved=false
  part=[]
  selected=null
  let body=''
  if(q.pairs){
    body=`<div class="pairs">${[0,1].map(k=>`<div>${shuffle([0,1,2]).map(j=>btn((k?'right ':'left ')+j,q.pairs[j][k],'answer')).join('')}</div>`).join('')}</div>`
  }else{
    const sound=q.build?q.answer:q.sound
    const listen=!q.prompt
    const opts=q.build?q.answer.split(q.spell?'':' '):q.opts
    let order=shuffle(opts)
    if(q.build && order.join(q.spell?'':' ')===q.answer)order.push(order.shift())
    body=`<div class="prompt">${sound?sayBtn(sound,listen?(state.mute?sound:'再听一遍'):q.prompt,'listen'):q.prompt}</div>
    ${q.build?'<div id="sentence">点下面的拼块</div>':''}
    <div class="choices ${q.build?'build':''}">${order.map(t=>btn('answer',t,'answer')).join('')}</div>`
  }
  panel(review?'错题练习':`第 ${unit+1} 关 · ${stages[stage]}`,`
  <div class="quiz"><div class="meter"><progress value="${step}" max="${queue.length}"></progress>${step+1} / ${queue.length}</div>
  <h3>${q.title}</h3>${body}
  <div class="feedback">${fox}<p id="hint" role="status">${q.build||q.pairs?q.hint:'大胆试试，答错也没关系！'}</p>${btn('hint','看提示','light','id="help"')}</div></div>`)
  if(q.sound)say(q.sound)
}
function respond(action,index,el){
  if(solved)return
  const q=queue[step],hint=$('hint')
  el.classList.remove('wrong')
  let correct
  if(q.pairs){
    if(action==='left'){
      view.querySelector('.picked')?.classList.remove('picked')
      selected=index
      el.classList.add('picked')
      say(q.pairs[index][0])
      hint.textContent='在右边找到它的意思吧！'
      return
    }
    if(selected===null){hint.textContent='先点左边的英文哦。';return}
    correct=index===selected
    if(correct){
      const other=view.querySelector('.picked')
      other.classList.remove('picked')
      other.classList.add('good')
      el.classList.add('good')
      other.disabled=el.disabled=true
      part.push(index)
      selected=null
      if(part.length<3){hint.textContent='配对成功！再来一组。';chime();return}
    }
  }else if(q.build){
    const chunks=q.answer.split(q.spell?'':' ')
    correct=chunks[part.length]===el.textContent
    if(correct){
      part.push(el.textContent)
      el.disabled=true
      $('sentence').textContent=part.join(q.spell?'':' ')
      if(part.length<chunks.length){hint.textContent=q.spell?'下一个字母是什么？':'接下来是哪个词？';return}
    }
  }else correct=el.textContent===q.answer
  const id=questionKey(q)
  if(!correct){
    state.mistakes[id]=q
    save()
    void el.offsetWidth
    el.classList.add('wrong')
    showHint()
    return
  }
  solved=true
  if(review){delete state.mistakes[id];save()}
  el.classList.add('good')
  $('hint').textContent=q.pairs?'三组全配对啦！':q.build?'拼对了！跟着读一遍吧。':'答对啦！'+q.hint
  $('help').outerHTML=btn('next',step+1===queue.length?'完成':'下一题','cta')
  view.querySelector('progress').value=step+1
  view.querySelector('[data-act="next"]').focus({preventScroll:true})
  chime()
  if(voices[q.answer])say(q.answer)
  else if(q.sound)say(q.sound)
}
function showHint(){
  const q=queue[step]
  $('hint').textContent=q.pairs&&selected!==null?q.pairs[selected].join(' 是 '):q.build?'下一块是 '+q.answer.split(q.spell?'':' ')[part.length]:q.hint
  if(q.build)say(q.answer)
}
function finish(){
  if(++step<queue.length)return ask()
  if(review)return book(1)
  state.stars[unit]|=1<<stage
  save()
  const done=state.stars[unit]===7,all=starCount()===totalUnits*3
  const next=done?nextUnit():unit
  panel('闯关奖励',`<div class="victory">
  <div>${stages.map((_,s)=>`<span class="${earned(unit,s)?'lit':'dim'}">${star()}</span>`).join('')}</div>
  <h3>${all?'恭喜你，英语探险家！':done?units[unit].name+'通关啦！':stages[stage]+'挑战成功！'}</h3>
  <p>${all?`全部 ${totalUnits*3} 颗星都集齐了！`:`已点亮 ${starCount()} 颗星，${units[unit].mission}的任务${done?'完成啦！':'还在继续！'}`}</p>
  ${fox}<div class="buttons">${btn('explore '+unit,icon('compass')+'去寻宝','light')}
  ${btn(all?'record':'unit '+next,all?'我的奖状':done?'前往'+units[next].name:'学习'+stages[firstStage(unit)],'cta')}</div></div>`)
  chime(true)
  say(all?'We did it!':'Good job!')
}
const found=(i,j)=>state.found.includes(i*4+j)
function explore(i,j=-1){
  unit=i
  const u=units[i], [x,y,w]=u.crop
  const [, ,word,cn,example,meaning]=u.finds[j]||[]
  const fresh=j>=0&&!found(i,j)
  if(fresh){
    state.found.push(i*4+j)
    save()
  }
  const total=u.finds.filter((_,k)=>found(i,k)).length
  panel('自由探索 · '+u.name,`
  <div class="discover">
  <div class="scene picture" style="${scenery(u)}">
  ${u.finds.map(([a,b,n,c],k)=>btn('find '+k,found(i,k)?'✓':'?',`spot ${found(i,k)?'seen':''} ${j===k?'chosen':''}`,`style="left:${(a-x)/w*100}%;top:${(b-y)/w*150}%" aria-label="${found(i,k)?c:'宝藏 '+(k+1)}"`)).join('')}</div>
  <section>
  <h4>${icon('book')} ${total===4?'本关收集完成！':fresh?'新发现！':'地图寻宝'} ${total} / 4</h4>
  ${j<0?`${fox}<p>点点图中的问号，找出藏在这里的 4 个英语单词吧！</p>`:`${sayBtn(word,word,'listen')}<p>${cn}</p>${sayBtn(example,`<b>${example}</b><small>${meaning}</small>`,'line')}`}
  ${btn('book','打开我的图鉴','light')}</section></div>
  <div class="islandTabs">${units.map((a,k)=>btn('explore '+k,a.name,i===k?'active':'')).join('')}</div>`,'探索',()=>explore(i,j))
  if(j>=0)say(word)
}
function record(){
  const count=starCount()
  panel('英语课堂',`<div class="record"><div>${star()}<h3>${count===totalUnits*3?parkName+' · 小小探险家奖状':'选一关，听讲解、练英语'}</h3>${star()}</div>
  <p>${count===totalUnits*3?'你完成了所有单元的全部挑战！':'课堂星星'}　${count} / ${totalUnits*3}</p>
  <div class="records">${units.map((u,i)=>btn('unit '+i,`${u.name}<span>${stages.map((_,s)=>`<i class="${earned(i,s)?'':'dim'}">${star()}</i>`).join('')}</span>`,'answer')).join('')}</div>
  ${btn('matchMenu',icon('sound')+'听音消消乐','light')}
  ${btn('book',icon('book')+'探索图鉴 '+state.found.length+' / '+(totalUnits*4),'light')}</div>`,'课堂',record)
}
function book(tab=0){
  const mistakes=Object.values(state.mistakes)
  panel('我的图鉴',`<div class="book"><nav>${btn('book','探索收藏 '+state.found.length+' / '+(totalUnits*4),!tab?'active':'')}${btn('book 1','错题练习 '+mistakes.length,tab?'active':'')}</nav>
  ${tab?mistakes.length?`<div class="errors">${mistakes.map(q=>`<p><b>${units[q.unit].name} · ${stages[q.stage]}</b> ${q.title}</p>`).join('')}</div>${btn('review','开始复习','cta')}`:`${fox}<p>没有待复习的题目，继续加油！</p>${btn('home','回到地图','cta')}`:
  `<p>${state.found.length===totalUnits*4?'所有宝藏都找到了！点单词再听一遍吧！':'点击问号去寻宝，点亮单词后就能随时听读。'}</p>
  ${units.map((u,i)=>`<div class="row">${btn('explore '+i,u.name,'rowTitle')}${u.finds.map(([,,w,c],j)=>found(i,j)?sayBtn(w,`<b>${w}</b><small>${c}</small>`,'word'):btn('explore '+i,'?','empty',`aria-label="探索${u.name}"`)).join('')}</div>`).join('')}`}</div>`,'图鉴',()=>book(tab))
}
const actions={
  previous,
  matchMenu,match,...(yilin?parkActions:{}),
  home,record,book,explore,dialogue,sound:toggleSound,
  play,club,equip,assist,pause,resume,openEgg,hard:i=>play(i,true),
  restart:()=>play(unit,run.hard),switchMode:()=>play(unit,!run.hard),classroom:()=>quickGuide(run),
  unit:i=>lesson(i),stage:s=>lesson(unit,s),
  quiz:()=>begin(),review:()=>begin(true),hint:showHint,next:finish,
  find:k=>explore(unit,k)
}
document.addEventListener('click',event=>{
  const el=event.target.closest('[data-act]')
  if(!el)return
  const act=el.dataset.act
  if(act==='explain')return say(el.textContent,el)
  if(act.startsWith('say '))return say(act.slice(4),el)
  const [key,arg]=act.split(' ')
  if(['answer','left','right'].includes(key))return respond(key,+arg,el)
  actions[key](arg===undefined?undefined:+arg)
})
view.addEventListener('cancel',e=>{e.preventDefault();if(run&&!run.paused)pause();else previous()})
view.addEventListener('click',e=>{
  if(e.target===view&&!run){
    const r=view.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)previous()
  }
})
home()

;(function upgradeImages(files){
  for(const [key,src] of Object.entries(files)){
    const img=new Image()
    img.fetchPriority='low'
    img.onload=()=>document.documentElement.style.setProperty('--'+key,'url('+img.src+')')
    img.src=src
  }
})({"map":"assets/english-3a/map-c9a6276756a0def6.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})