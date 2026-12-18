const units=[
['晨光学校','Hello!','礼貌问候','hello你好 hi嗨 Good_morning早上好 I我 am是 a一个 cat猫 Miss小姐 Good_afternoon下午好 class同学们 goodbye再见','apple苹果 ball球 cat猫 dog狗',
'早上见面说 Good morning. 下午见面说 Good afternoon. 分开时，挥手说 Goodbye!',
['Good morning, Coco!','早上好，可可！','Good morning, Ruby!','早上好，露比！','听到早上的问候，也用早上好回应。最后加上对方的名字，显得更亲切。'],
['Goodbye, Ruby!','再见，露比！','Bye, Coco!','再见，可可！','告别时，Goodbye 可以简短地说成 Bye。'],
'Happy birthday!',['下午见到老师，怎么打招呼？','午饭后进教室',['Good afternoon!','Good morning!','Goodbye!'],'afternoon 是下午。']],
['彩虹邮局',"What's your name?",'认识新同学','what什么 is是 your你的 name名字 my我的 too也 boy男孩 and和 girl女孩 Mr先生','egg鸡蛋 fish鱼 girl女孩',
'先说 Hello，再问对方的名字。说自己的名字用 my，问别人的名字用 your。',
["What's your name?",'你叫什么名字？',"My name is Coco.",'我叫可可。','把最后的 Coco 换成你的名字，就能介绍自己啦。'],
['Nice to meet you!','很高兴认识你！','Nice to meet you too!','我也很高兴认识你！','在结尾加上 too，就能说出“我也一样”。'],
'Good night!',['选出“你的名字”','给新朋友写名牌',['your name','my name','my cat'],'your 是你的，my 是我的。']],
['双兔树洞','Are you Su Hai?','确认身份','are是 you你 no不 not不（用于否定） yes对 sorry对不起 twin双胞胎之一 we我们 class班级 in在里面 right正确的 but但是','hand手 ice冰 juice果汁 kite风筝',
'认朋友时，用 Are you 加上猜的名字。如果猜错了，就说 Sorry，再听听对方的介绍。',
['Are you Coco?','你是可可吗？','Yes, I am.','是的，我是。','听到自己的名字，肯定回答用 Yes, I am.'],
['Are you a rabbit?','你是一只兔子吗？',"No, I'm a fox.",'不，我是狐狸。','小狐狸被认错了。先用 No 否定，再说明自己是谁。'],
'Good afternoon!',['可可被叫成露比，该怎么回答？','Are you Ruby?',['No, I am not.','Yes, I am.','Here you are.'],'名字猜错了，用 No, I am not.']],
['气球乐园','This is my friend','介绍好朋友','this这 friend朋友 she她 he他 it它 good好的 Thank_you谢谢你 have有 many许多','lion狮子 milk牛奶 name名字',
'把好朋友介绍给别人，用 This is my friend. 接着可以说出朋友的名字。',
['Who is this?','这是谁？','This is my friend Ruby.','这是我的朋友露比。','介绍身边的人，用 This is 开头，再说他和你的关系。'],
['Is he your friend?','他是你的朋友吗？','Yes, he is.','是的，他是。','说男孩时用 he，说女孩时用 she。注意回答时也要用对应的词。'],
'Good morning!',['介绍身边的好朋友','这是我的朋友。',['This is my friend.','I am a cat.','You are right.'],'用 This is 把朋友介绍给大家。']],
['小鸭之家',"She's my mother",'介绍家人','mother母亲 father父亲 brother兄弟 baby婴儿 sister姐妹 Good_evening晚上好 look看 who谁 great好极了 come来 meet认识 family家庭 say说 mum妈妈 dad爸爸','orange橙子 panda熊猫 queen女王',
'拿出一张全家福，指着妈妈说 mother，指着爸爸说 father。家里也常叫他们 mum 和 dad。',
["Who's she?",'她是谁？',"She's my mother.",'她是我妈妈。','问的是她，回答也用 she。She is 连起来可以说成 She’s。'],
["Who's he?",'他是谁？',"He's my brother.",'他是我哥哥。','brother 可以指哥哥，也可以指弟弟。用 he 来介绍他。'],
'Happy birthday!',['晚饭时见到客人，说什么？','晚上六点',['Good evening!','Good morning!','Good afternoon!'],'evening 是晚上，见面用 Good evening!']],
['亲亲树屋','Is he your grandpa?','亲戚称呼','grandpa祖父或外祖父 uncle叔叔或舅舅 aunt姑姑或阿姨 grandma祖母或外祖母 cousin堂表兄弟姐妹 cool真酷 me我 big大的 happy幸福的 love爱 grandfather祖父或外祖父 grandmother祖母或外祖母','rabbit兔子 sun太阳 tree树',
'爸爸的爸爸和妈妈的爸爸都可以叫 grandpa。堂兄弟姐妹和表兄弟姐妹都可以叫 cousin。',
['Is he your grandpa?','他是你爷爷吗？','Yes, he is.','是的，他是。','用 Is he 来确认身份。回答时，先说 Yes，再说 he is。'],
['Is she your aunt?','她是你阿姨吗？',"No, she's my grandma.",'不，她是我奶奶。','先说 No，再用 she’s 说出正确的称呼。'],
'Goodbye!',['怎么称呼舅舅的女儿？','我的表妹',['cousin','aunt','uncle'],'表兄弟姐妹都可以叫 cousin。']],
['生日派对','Happy Birthday!','庆祝生日','one一 two二 three三 four四 five五 six六 seven七 eight八 nine九 ten十 now现在 want想要 car小汽车 book书','umbrella雨伞 vest背心 water水',
'吹蜡烛前，先从一数到十。问年龄时说 How old are you? 回答时，直接把年龄放在 I’m 后面。',
['How old are you?','你几岁了？',"I'm nine years old.",'我九岁了。','nine 是九。说自己的年龄时，把 nine 换成你的岁数。'],
['Happy birthday!','生日快乐！','Thank you!','谢谢你！','收到祝福或礼物，别忘了说声谢谢。'],
'Good night!',['蛋糕上有八支蜡烛','选出相应的数字',['eight','six','ten'],'eight 是八。']],
['星光剧场','I can do this for you','为家人做事','can能 do做 for为了 clean打扫 table桌子 draw画 sing唱歌 dance跳舞 picture图画 fox狐狸 child小孩 thing事情','fox狐狸 yellow黄色 zoo动物园',
'说自己能做什么，用 I can 加动作。比如 I can sing. 想说为你唱歌，就在后面加上 for you。',
['What can you do?','你会做什么？','I can dance for you.','我能为你跳舞。','can 后面直接接动作。把 dance 换成 sing，试着说一遍。'],
['Can you draw?','你会画画吗？','Yes, I can.','是的，我会。','听到 Can you 提问，会就说 Yes, I can. 不会就说 No, I can’t.'],
'Goodbye!',['吃完饭，帮家人擦桌子','我能擦桌子。',['I can clean the table.','I can dance.','I can draw.'],'clean the table 就是擦桌子。']]
].map(([name,title,theme,words,letters,task,a,b,distract,special],i)=>{
 const pairs=s=>s.split(' ').map(t=>t.replaceAll('_',' ').match(/^([a-zA-Z ]+)(.+)$/).slice(1))
 return {name,title,theme,words:pairs(words),letters:pairs(letters).map(([w,c])=>[w==='fox'?'x':w[0],w,c]),task,lines:[a,b],distract,special,mission:'学会'+theme}
})
;
const landmarks=[
 [0,97,[230,148,'bell','铃铛','I hear a bell.','我听到铃声。'],[104,307,'dog','狗','Good morning, little dog!','早上好，小狗！'],[198,327,'cat','猫','Hello, little cat!','你好，小猫！'],[346,313,'squirrel','松鼠','Goodbye, little squirrel!','再见，小松鼠！']],
 [414,96,[616,154,'postcard','明信片','My name is on the postcard.','明信片上有我的名字。'],[748,301,'postbox','邮筒','The postbox is red.','邮筒是红色的。'],[624,310,'penguin','企鹅','What is your name, little penguin?','小企鹅，你叫什么名字？'],[490,226,'lamp','灯','I see a lamp.','我看见一盏灯。']],
 [828,90,[936,273,'rabbit','兔子','Are you a rabbit?','你是一只兔子吗？'],[1048,285,'door','门','I am at the door.','我在门口。'],[1153,130,'flower','花','The flower is white.','花是白色的。'],[1204,263,'butterfly','蝴蝶','I see a blue butterfly.','我看见一只蓝蝴蝶。']],
 [1216,57,[1448,100,'balloon','气球','Look at the balloon!','看那个气球！'],[1388,233,'fox','狐狸','This is my friend Coco.','这是我的朋友可可。'],[1498,237,'bear','熊','The bear is my friend.','小熊是我的朋友。'],[1440,316,'basket','篮子','We are in the basket.','我们在篮子里。']],
 [0,455,[176,684,'duck','鸭子','She is a mother duck.','她是一只鸭妈妈。'],[302,700,'baby','宝宝','Look at the baby ducks!','看这些小鸭宝宝！'],[239,544,'house','房子','My family lives here.','我的家人住在这里。'],[80,577,'window','窗户','Look at the window.','看那扇窗户。']],
 [405,420,[646,460,'apple','苹果','This apple is for Grandpa.','这个苹果是给爷爷的。'],[655,642,'ladder','梯子','My uncle is on the ladder.','我叔叔在梯子上。'],[486,657,'mushroom','蘑菇','Is this a mushroom?','这是蘑菇吗？'],[760,668,'hedgehog','刺猬','The hedgehog has an apple.','刺猬有一个苹果。']],
 [790,422,[1014,584,'cake','蛋糕','Happy birthday to you!','祝你生日快乐！'],[1006,461,'candle','蜡烛','I see five candles.','我看见五根蜡烛。'],[908,686,'gift','礼物','This gift is for you.','这份礼物送给你。'],[1099,541,'strawberry','草莓','I want a strawberry.','我想要一颗草莓。']],
 [1204,403,[1440,437,'star','星星','I can draw a star.','我会画星星。'],[1451,538,'music','音乐','I can dance to the music.','我会跟着音乐跳舞。'],[1388,637,'piano','钢琴','I can play the piano.','我会弹钢琴。'],[1511,604,'deer','鹿','The little deer can sing.','小鹿会唱歌。']]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,i===7?468:456]
 u.finds=finds
 u.pos=[[13,40],[38,40],[62,40],[87,40],[13,80],[38,80],[62,80],[87,80]][i]
})
;
const voices={"Hello!":"assets/english-3a/voice/6498e1a41e0189eb.mp3","早上见面说 Good morning. 下午见面说 Good afternoon. 分开时，挥手说 Goodbye!":"assets/english-3a/voice/2506b6c78a375aad.mp3","Happy birthday!":"assets/english-3a/voice/8362230e59c88d9e.mp3","@hello":"assets/english-3a/voice/3d9359d9029a941a.mp3","hello":"assets/english-3a/voice/66c5426b8d7b69be.mp3","@hi":"assets/english-3a/voice/fce0205face283c6.mp3","hi":"assets/english-3a/voice/2cc13dc2092689d6.mp3","@Good morning":"assets/english-3a/voice/b1c5c86dcab90668.mp3","Good morning":"assets/english-3a/voice/5fe81dcf7be316c4.mp3","@I":"assets/english-3a/voice/e9ab6d52625fd31c.mp3","I":"assets/english-3a/voice/29467ee615417c84.mp3","@am":"assets/english-3a/voice/bd76d6489c674015.mp3","am":"assets/english-3a/voice/f7b3554ec878eda3.mp3","@a":"assets/english-3a/voice/e5b0572ab8b4015a.mp3","a":"assets/english-3a/voice/459ed6f710b1132c.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","@Miss":"assets/english-3a/voice/51a0e1f6e1b1b6e8.mp3","Miss":"assets/english-3a/voice/a794ce42a8d7e578.mp3","@Good afternoon":"assets/english-3a/voice/07dabce5e722b425.mp3","Good afternoon":"assets/english-3a/voice/52151637cbafd07e.mp3","@class":"assets/english-3a/voice/7a827b2ec02c2c59.mp3","class":"assets/english-3a/voice/6c65785c80a91a95.mp3","@goodbye":"assets/english-3a/voice/25c7eb7d3f32279d.mp3","goodbye":"assets/english-3a/voice/d1af02969b983b50.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","B":"assets/english-3a/voice/c851fdab9bfe8ac0.mp3","ball":"assets/english-3a/voice/ac2810c95f492283.mp3","C":"assets/english-3a/voice/315da40824f64ed1.mp3","D":"assets/english-3a/voice/3d1cd28a4dd23b66.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","Good morning, Coco!":"assets/english-3a/voice/49b83c2062b077dd.mp3","Good morning, Ruby!":"assets/english-3a/voice/16f62bafe139bd4f.mp3","听到早上的问候，也用早上好回应。最后加上对方的名字，显得更亲切。":"assets/english-3a/voice/61cd5f97aa9573df.mp3","Goodbye, Ruby!":"assets/english-3a/voice/bf9fb9f75ccbf420.mp3","Bye, Coco!":"assets/english-3a/voice/d55864278503571f.mp3","告别时，Goodbye 可以简短地说成 Bye。":"assets/english-3a/voice/99c3c4a692e9e8af.mp3","bell":"assets/english-3a/voice/63339cd86e02fda1.mp3","I hear a bell.":"assets/english-3a/voice/27502b39bdc96833.mp3","Good morning, little dog!":"assets/english-3a/voice/1d20f602d8e3a14f.mp3","Hello, little cat!":"assets/english-3a/voice/331ef21555c8d290.mp3","squirrel":"assets/english-3a/voice/6329a2351eab0e2c.mp3","Goodbye, little squirrel!":"assets/english-3a/voice/e71fc9ffc8be3e01.mp3","What's your name?":"assets/english-3a/voice/166a6e90f8a6a1bf.mp3","先说 Hello，再问对方的名字。说自己的名字用 my，问别人的名字用 your。":"assets/english-3a/voice/8150578f62145612.mp3","Good night!":"assets/english-3a/voice/e710fffe5f50c6f1.mp3","@what":"assets/english-3a/voice/a79927d1ddb732c8.mp3","what":"assets/english-3a/voice/ee180a97c5e21d1c.mp3","@is":"assets/english-3a/voice/a5038e5214f38f2f.mp3","is":"assets/english-3a/voice/e24c5bcfeb646fc9.mp3","@your":"assets/english-3a/voice/06a52f00fd5c9825.mp3","your":"assets/english-3a/voice/1c5c73a9b51178a0.mp3","@name":"assets/english-3a/voice/0778158690e412a1.mp3","name":"assets/english-3a/voice/3d7916377ff64ba4.mp3","@my":"assets/english-3a/voice/708ef51273fc18d9.mp3","my":"assets/english-3a/voice/a11b64fd7f7d9215.mp3","@too":"assets/english-3a/voice/6d9fc0883ab47e24.mp3","too":"assets/english-3a/voice/3d3576641a6315b5.mp3","@boy":"assets/english-3a/voice/e49c14566b02d501.mp3","boy":"assets/english-3a/voice/45a2cb8c8b7d5d9f.mp3","@and":"assets/english-3a/voice/8c31fa00993d799b.mp3","and":"assets/english-3a/voice/7d0d72673b99ba04.mp3","@girl":"assets/english-3a/voice/2e972857a7517f4e.mp3","girl":"assets/english-3a/voice/365f6224b4945cd9.mp3","@Mr":"assets/english-3a/voice/1ea6898f6551e67b.mp3","Mr":"assets/english-3a/voice/7e34a7d2d77f31dd.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","egg":"assets/english-3a/voice/8100cbaae33b35ad.mp3","F":"assets/english-3a/voice/e812355bdeaca745.mp3","fish":"assets/english-3a/voice/d547f61bed08ce65.mp3","G":"assets/english-3a/voice/051b6b19155dd610.mp3","@What's your name?":"assets/english-3a/voice/4daa4f3fdcbaaa6a.mp3","My name is Coco.":"assets/english-3a/voice/e61d37e4df7c0317.mp3","把最后的 Coco 换成你的名字，就能介绍自己啦。":"assets/english-3a/voice/0c407b551e732ee0.mp3","Nice to meet you!":"assets/english-3a/voice/76f5de24d13b623f.mp3","Nice to meet you too!":"assets/english-3a/voice/4e1fd1af5fccfbb7.mp3","在结尾加上 too，就能说出“我也一样”。":"assets/english-3a/voice/ef87dafd77e7399f.mp3","postcard":"assets/english-3a/voice/21904b7c002bfa39.mp3","My name is on the postcard.":"assets/english-3a/voice/0bb3652df1a5c41a.mp3","postbox":"assets/english-3a/voice/6c9daac66e74f499.mp3","The postbox is red.":"assets/english-3a/voice/bb4af119c72ec525.mp3","penguin":"assets/english-3a/voice/9a4d4d3450087acb.mp3","What is your name, little penguin?":"assets/english-3a/voice/2079b8cd75717ba4.mp3","lamp":"assets/english-3a/voice/725dd42ebe3e854b.mp3","I see a lamp.":"assets/english-3a/voice/3edcd1e1c4800cda.mp3","Are you Su Hai?":"assets/english-3a/voice/ded932cc7a6795a9.mp3","认朋友时，用 Are you 加上猜的名字。如果猜错了，就说 Sorry，再听听对方的介绍。":"assets/english-3a/voice/8b4b291b8e67d587.mp3","Good afternoon!":"assets/english-3a/voice/7032415e84dafa55.mp3","@are":"assets/english-3a/voice/bf760691745a51cd.mp3","are":"assets/english-3a/voice/caefbb0b9f60044a.mp3","@you":"assets/english-3a/voice/605ec316531e3e28.mp3","you":"assets/english-3a/voice/482747879bd2c162.mp3","@no":"assets/english-3a/voice/53f71352da6396ba.mp3","no":"assets/english-3a/voice/bf9ad3a400a3de06.mp3","@not":"assets/english-3a/voice/ff2466b481f29a64.mp3","not":"assets/english-3a/voice/adceeda8c1801350.mp3","@yes":"assets/english-3a/voice/3fcfb8b4685b401b.mp3","yes":"assets/english-3a/voice/52946c821677de2f.mp3","@sorry":"assets/english-3a/voice/421679866679f28e.mp3","sorry":"assets/english-3a/voice/15301e0745ae7f7f.mp3","@twin":"assets/english-3a/voice/ad7898e9fc49ff84.mp3","twin":"assets/english-3a/voice/013a540ecf97bef9.mp3","@we":"assets/english-3a/voice/8fe21a77f54984f3.mp3","we":"assets/english-3a/voice/27175ecb6d6d3f01.mp3","@in":"assets/english-3a/voice/374fc7d356f215d9.mp3","in":"assets/english-3a/voice/db5218a336354dfa.mp3","@right":"assets/english-3a/voice/0e39c6fe48158320.mp3","right":"assets/english-3a/voice/a9a6ea378bd89df0.mp3","@but":"assets/english-3a/voice/1f24586d3fdd64cf.mp3","but":"assets/english-3a/voice/eac9a375fe527f79.mp3","H":"assets/english-3a/voice/967d41228d7a2eb7.mp3","hand":"assets/english-3a/voice/d84b6a8d75b03145.mp3","ice":"assets/english-3a/voice/6c22d77344426369.mp3","J":"assets/english-3a/voice/d27907d83e502e8c.mp3","juice":"assets/english-3a/voice/dace104941d23feb.mp3","K":"assets/english-3a/voice/8afb01bffb2c0080.mp3","kite":"assets/english-3a/voice/5dc6c0e69d70b7b8.mp3","Are you Coco?":"assets/english-3a/voice/82f027128785950e.mp3","Yes, I am.":"assets/english-3a/voice/3a887bd85a37bc1f.mp3","听到自己的名字，肯定回答用 Yes, I am.":"assets/english-3a/voice/a0ede15481c2a57f.mp3","Are you a rabbit?":"assets/english-3a/voice/7099e61dd7cbc8a4.mp3","No, I'm a fox.":"assets/english-3a/voice/d3c2e72617fd2328.mp3","小狐狸被认错了。先用 No 否定，再说明自己是谁。":"assets/english-3a/voice/67ba7f00be4b74ab.mp3","rabbit":"assets/english-3a/voice/420142e715df3427.mp3","door":"assets/english-3a/voice/5869bb8ba997826a.mp3","I am at the door.":"assets/english-3a/voice/929a30e419e53e24.mp3","flower":"assets/english-3a/voice/d689cc1e93bd4cd2.mp3","The flower is white.":"assets/english-3a/voice/01609da23323dbe1.mp3","butterfly":"assets/english-3a/voice/84d2a55776c63138.mp3","I see a blue butterfly.":"assets/english-3a/voice/25ef0677c9622bd7.mp3","This is my friend":"assets/english-3a/voice/07b6f018d3af2f82.mp3","把好朋友介绍给别人，用 This is my friend. 接着可以说出朋友的名字。":"assets/english-3a/voice/8067fe21753d525a.mp3","Good morning!":"assets/english-3a/voice/0bc26f79b0931e9f.mp3","@this":"assets/english-3a/voice/b350832ae3aafc73.mp3","this":"assets/english-3a/voice/063640c93905b656.mp3","@friend":"assets/english-3a/voice/bed45491fb825272.mp3","friend":"assets/english-3a/voice/1a1fa5ccecdfe9b5.mp3","@she":"assets/english-3a/voice/306d7bed34dbc376.mp3","she":"assets/english-3a/voice/ac50821f8de07853.mp3","@he":"assets/english-3a/voice/3905599181ce0cbe.mp3","he":"assets/english-3a/voice/5e477bc718a32439.mp3","@it":"assets/english-3a/voice/18117c830b0da357.mp3","it":"assets/english-3a/voice/dc5edd5f40b7c2b1.mp3","@good":"assets/english-3a/voice/08a451d850208c72.mp3","good":"assets/english-3a/voice/5a41395ac3a731ba.mp3","@Thank you":"assets/english-3a/voice/755f8c8c6a8b2895.mp3","Thank you":"assets/english-3a/voice/94bf40ee24c56d13.mp3","@have":"assets/english-3a/voice/1d4fb89ffea3d910.mp3","have":"assets/english-3a/voice/3f631ccb3453f458.mp3","@many":"assets/english-3a/voice/4e92ded0b65bead6.mp3","many":"assets/english-3a/voice/54f7c870a045ab9e.mp3","L":"assets/english-3a/voice/32b04040a1766ebc.mp3","lion":"assets/english-3a/voice/b41ecaae5d223c84.mp3","M":"assets/english-3a/voice/37580f0a427ed902.mp3","milk":"assets/english-3a/voice/85d9148e26e326d5.mp3","N":"assets/english-3a/voice/5e0bdcbd4af1836d.mp3","Who is this?":"assets/english-3a/voice/af8586cd1454dd73.mp3","This is my friend Ruby.":"assets/english-3a/voice/e8a16f59654291bc.mp3","介绍身边的人，用 This is 开头，再说他和你的关系。":"assets/english-3a/voice/e5d2477a7059867f.mp3","Is he your friend?":"assets/english-3a/voice/110e4788f0cef240.mp3","Yes, he is.":"assets/english-3a/voice/5794a5aa98ca6360.mp3","说男孩时用 he，说女孩时用 she。注意回答时也要用对应的词。":"assets/english-3a/voice/34eeec801db9ed33.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","Look at the balloon!":"assets/english-3a/voice/51667e7343c9162e.mp3","fox":"assets/english-3a/voice/2b23a7fd0bd0e6ac.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","The bear is my friend.":"assets/english-3a/voice/ce5ab5b10087e2fa.mp3","basket":"assets/english-3a/voice/51877b141e5e4ba1.mp3","We are in the basket.":"assets/english-3a/voice/aa10f676844cfb2e.mp3","She's my mother":"assets/english-3a/voice/556132810a17c984.mp3","拿出一张全家福，指着妈妈说 mother，指着爸爸说 father。家里也常叫他们 mum 和 dad。":"assets/english-3a/voice/9cfaa21e2bd914f7.mp3","@mother":"assets/english-3a/voice/f4bfd98e9b63ac35.mp3","mother":"assets/english-3a/voice/b67a3dd94dc60595.mp3","@father":"assets/english-3a/voice/b7b32e76ccf6d813.mp3","father":"assets/english-3a/voice/7c05dee7718a1096.mp3","@brother":"assets/english-3a/voice/28d04e8dd898c172.mp3","brother":"assets/english-3a/voice/147f75c828930437.mp3","@baby":"assets/english-3a/voice/1d00cd6ee906e199.mp3","baby":"assets/english-3a/voice/3a35dff63cbe8228.mp3","@sister":"assets/english-3a/voice/ddeb9ab831e99c4f.mp3","sister":"assets/english-3a/voice/fcb8465a78137c42.mp3","@Good evening":"assets/english-3a/voice/a9cea0aa9eb3bc36.mp3","Good evening":"assets/english-3a/voice/870fa017d6d55b03.mp3","@look":"assets/english-3a/voice/152b80cea82cf2b4.mp3","look":"assets/english-3a/voice/a26f72d7f0eeb14f.mp3","@who":"assets/english-3a/voice/a679330efc71892a.mp3","who":"assets/english-3a/voice/19c5006893d9bc3c.mp3","@great":"assets/english-3a/voice/8d2dab5bd73bb7a0.mp3","great":"assets/english-3a/voice/b6ec647b1054ccdb.mp3","@come":"assets/english-3a/voice/f4ec6ea82fca640f.mp3","come":"assets/english-3a/voice/565c23869e1ba6bc.mp3","@meet":"assets/english-3a/voice/035115ce0f3684a8.mp3","meet":"assets/english-3a/voice/87e1cab698b824de.mp3","@family":"assets/english-3a/voice/87e240ab0489e788.mp3","family":"assets/english-3a/voice/27e58a31ffb33fcf.mp3","@say":"assets/english-3a/voice/3884882012beef74.mp3","say":"assets/english-3a/voice/2053e86c4b1fc579.mp3","@mum":"assets/english-3a/voice/9fd00cd4c0465de6.mp3","mum":"assets/english-3a/voice/9ea1a1b8f4e8448e.mp3","@dad":"assets/english-3a/voice/6f6e9c6a0e43dd69.mp3","dad":"assets/english-3a/voice/69321b5cdd1307be.mp3","O":"assets/english-3a/voice/503b9ef1f51c80fd.mp3","orange":"assets/english-3a/voice/7837de4bd98c60da.mp3","P":"assets/english-3a/voice/8da7084fbb38f0ff.mp3","panda":"assets/english-3a/voice/3bc296d424c52774.mp3","Q":"assets/english-3a/voice/ec94571679cb59bf.mp3","queen":"assets/english-3a/voice/a229630c01f1c5c2.mp3","Who's she?":"assets/english-3a/voice/38cb9a8357a2aeb4.mp3","She's my mother.":"assets/english-3a/voice/1d0991e835f39f9f.mp3","问的是她，回答也用 she。She is 连起来可以说成 She’s。":"assets/english-3a/voice/1b96d526b0d1aaea.mp3","Who's he?":"assets/english-3a/voice/9d671a731f06b2ff.mp3","He's my brother.":"assets/english-3a/voice/d711be3c0938c50d.mp3","brother 可以指哥哥，也可以指弟弟。用 he 来介绍他。":"assets/english-3a/voice/1d8952d8e0745f46.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","She is a mother duck.":"assets/english-3a/voice/10001b9287f82d19.mp3","Look at the baby ducks!":"assets/english-3a/voice/66a30a54dbe021be.mp3","house":"assets/english-3a/voice/b5ce913a08495d2b.mp3","My family lives here.":"assets/english-3a/voice/63623077955a75f8.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","Look at the window.":"assets/english-3a/voice/7bedf1821ed37ca1.mp3","Is he your grandpa?":"assets/english-3a/voice/ec11388b88eaca98.mp3","爸爸的爸爸和妈妈的爸爸都可以叫 grandpa。堂兄弟姐妹和表兄弟姐妹都可以叫 cousin。":"assets/english-3a/voice/6fd6edeb5184571f.mp3","Goodbye!":"assets/english-3a/voice/f059f12f4f78b32c.mp3","@grandpa":"assets/english-3a/voice/bd2f2dd2ea3235cc.mp3","grandpa":"assets/english-3a/voice/88768e2ec58db534.mp3","@uncle":"assets/english-3a/voice/6654dd6a81666171.mp3","uncle":"assets/english-3a/voice/906ecec9b408e491.mp3","@aunt":"assets/english-3a/voice/d8145bf440f5fc0d.mp3","aunt":"assets/english-3a/voice/35d2b6d4f4fe020d.mp3","@grandma":"assets/english-3a/voice/0557d1b6d5f967b1.mp3","grandma":"assets/english-3a/voice/9328f432b83824e5.mp3","@cousin":"assets/english-3a/voice/28f7b1ca0e525762.mp3","cousin":"assets/english-3a/voice/aa8b8fb734f38e74.mp3","@cool":"assets/english-3a/voice/d995759937ae4642.mp3","cool":"assets/english-3a/voice/97967275181cdd6e.mp3","@me":"assets/english-3a/voice/4079c76f94dd827b.mp3","me":"assets/english-3a/voice/c5d0d88f31bfa15c.mp3","@big":"assets/english-3a/voice/bfd2298ef735a86f.mp3","big":"assets/english-3a/voice/7a7f303339686a1e.mp3","@happy":"assets/english-3a/voice/5926adbb69035462.mp3","happy":"assets/english-3a/voice/17218bc8f06f7874.mp3","@love":"assets/english-3a/voice/33e9bd99bdd1e233.mp3","love":"assets/english-3a/voice/b4f3a68c5ec8f6ca.mp3","@grandfather":"assets/english-3a/voice/aaa5d47a7c360b80.mp3","grandfather":"assets/english-3a/voice/79752053e331c57f.mp3","@grandmother":"assets/english-3a/voice/4f5a65dd948f1e01.mp3","grandmother":"assets/english-3a/voice/98eb0dc04f3b2eed.mp3","R":"assets/english-3a/voice/db96bb855a36c795.mp3","S":"assets/english-3a/voice/ec3ec0e945962254.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","T":"assets/english-3a/voice/ff66dd6856ef0296.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","@Is he your grandpa?":"assets/english-3a/voice/01d27c5afb3c499c.mp3","用 Is he 来确认身份。回答时，先说 Yes，再说 he is。":"assets/english-3a/voice/3f45e6421829b41e.mp3","Is she your aunt?":"assets/english-3a/voice/37c1bae30448ff66.mp3","No, she's my grandma.":"assets/english-3a/voice/e204c38241b58ce7.mp3","先说 No，再用 she’s 说出正确的称呼。":"assets/english-3a/voice/6ce56ea64eece886.mp3","This apple is for Grandpa.":"assets/english-3a/voice/dfff3b07f8ca8914.mp3","ladder":"assets/english-3a/voice/9218a66290929481.mp3","My uncle is on the ladder.":"assets/english-3a/voice/8b9836c869a9711b.mp3","mushroom":"assets/english-3a/voice/c02438ffa7dcee6b.mp3","Is this a mushroom?":"assets/english-3a/voice/4d745c0ed51294e3.mp3","hedgehog":"assets/english-3a/voice/a41ae10756a465ed.mp3","The hedgehog has an apple.":"assets/english-3a/voice/93028618c195ecb6.mp3","Happy Birthday!":"assets/english-3a/voice/e8045e2642df2097.mp3","吹蜡烛前，先从一数到十。问年龄时说 How old are you? 回答时，直接把年龄放在 I’m 后面。":"assets/english-3a/voice/631536e1a371d9e3.mp3","@one":"assets/english-3a/voice/8bd1575338a2bfd6.mp3","one":"assets/english-3a/voice/319292426126dea3.mp3","@two":"assets/english-3a/voice/97061c09d3582d3a.mp3","two":"assets/english-3a/voice/501088ecdc092b0d.mp3","@three":"assets/english-3a/voice/d744269f10f9e343.mp3","three":"assets/english-3a/voice/e4c2f78265b18f83.mp3","@four":"assets/english-3a/voice/60eefce29be3b491.mp3","four":"assets/english-3a/voice/913f5c123c270d43.mp3","@five":"assets/english-3a/voice/cbc4e3d6cc5d3a66.mp3","five":"assets/english-3a/voice/39356d33e39eab65.mp3","@six":"assets/english-3a/voice/6b1aac7cb814a0f4.mp3","six":"assets/english-3a/voice/d18f1c024b73226d.mp3","@seven":"assets/english-3a/voice/182cc577dbd8de61.mp3","seven":"assets/english-3a/voice/c23c09215c2846ea.mp3","@eight":"assets/english-3a/voice/f5ff568b0b172e33.mp3","eight":"assets/english-3a/voice/3a4d343b8cfada14.mp3","@nine":"assets/english-3a/voice/cb3ec8c30dc60660.mp3","nine":"assets/english-3a/voice/b517f3f15ba2a6f2.mp3","@ten":"assets/english-3a/voice/ba437d1df1d91562.mp3","ten":"assets/english-3a/voice/2e990be65dea0d32.mp3","@now":"assets/english-3a/voice/44d47b12e8ea1773.mp3","now":"assets/english-3a/voice/a1df59083ff0ed39.mp3","@want":"assets/english-3a/voice/96713ee29f26a0a5.mp3","want":"assets/english-3a/voice/4ae0d7bf3f4a9de0.mp3","@car":"assets/english-3a/voice/e71683f051cc92aa.mp3","car":"assets/english-3a/voice/559912dc5278ebd1.mp3","@book":"assets/english-3a/voice/2283582af28bb086.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","U":"assets/english-3a/voice/642234a0745fb400.mp3","umbrella":"assets/english-3a/voice/0649d8033ae2e81d.mp3","V":"assets/english-3a/voice/127a6554fdd530a1.mp3","vest":"assets/english-3a/voice/f927896bd150ec31.mp3","W":"assets/english-3a/voice/70197e34d91501ed.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","How old are you?":"assets/english-3a/voice/f7448d414c530388.mp3","I'm nine years old.":"assets/english-3a/voice/1ef15bd9468ea92c.mp3","nine 是九。说自己的年龄时，把 nine 换成你的岁数。":"assets/english-3a/voice/478b1b347d1c1627.mp3","@Happy birthday!":"assets/english-3a/voice/a9830aea70fd4a86.mp3","Thank you!":"assets/english-3a/voice/9d71211cb3ed4519.mp3","收到祝福或礼物，别忘了说声谢谢。":"assets/english-3a/voice/1ccc00b2c20bef9e.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","Happy birthday to you!":"assets/english-3a/voice/7175839229df4303.mp3","candle":"assets/english-3a/voice/19eeb38c6eaf0447.mp3","I see five candles.":"assets/english-3a/voice/18bae94224acbef4.mp3","gift":"assets/english-3a/voice/bce4be9437abcdc6.mp3","This gift is for you.":"assets/english-3a/voice/92005b4aece2d1f8.mp3","strawberry":"assets/english-3a/voice/6a4db83e720ca658.mp3","I want a strawberry.":"assets/english-3a/voice/0067b8b90a49aa8c.mp3","I can do this for you":"assets/english-3a/voice/0799a464cddc4071.mp3","说自己能做什么，用 I can 加动作。比如 I can sing. 想说为你唱歌，就在后面加上 for you。":"assets/english-3a/voice/87823eb6d12aa3ff.mp3","@can":"assets/english-3a/voice/3d5bde1725d668a2.mp3","can":"assets/english-3a/voice/a6aa58aecdc29e6b.mp3","@do":"assets/english-3a/voice/b35be67dd4c01ca8.mp3","do":"assets/english-3a/voice/6a237f741eff357a.mp3","@for":"assets/english-3a/voice/d0439baa8d70fb82.mp3","for":"assets/english-3a/voice/7cb7d48bb532f6e8.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","@table":"assets/english-3a/voice/1b462b74b126078f.mp3","table":"assets/english-3a/voice/bdb068c96f2b86a4.mp3","@draw":"assets/english-3a/voice/28f6c62b31e12380.mp3","draw":"assets/english-3a/voice/a56b93de2d1ef9b7.mp3","@sing":"assets/english-3a/voice/1bb2879e6e1f756d.mp3","sing":"assets/english-3a/voice/c6158362540b608e.mp3","@dance":"assets/english-3a/voice/7e9cbbb3163ba6b1.mp3","dance":"assets/english-3a/voice/fe515c33e5dc8129.mp3","@picture":"assets/english-3a/voice/566344dd65faeccb.mp3","picture":"assets/english-3a/voice/ab219683619b1964.mp3","@fox":"assets/english-3a/voice/9881257c4c9f7958.mp3","@child":"assets/english-3a/voice/fc49878af8db0033.mp3","child":"assets/english-3a/voice/e1bdcb2663565009.mp3","@thing":"assets/english-3a/voice/c4ab7f9fd3e2af98.mp3","thing":"assets/english-3a/voice/0b4ac3d6a4835be7.mp3","X":"assets/english-3a/voice/8574f01aef78b7d5.mp3","Y":"assets/english-3a/voice/c923b74d28cf0c4d.mp3","yellow":"assets/english-3a/voice/a951c66cf288ed28.mp3","Z":"assets/english-3a/voice/8fa2b94d400ca5b0.mp3","zoo":"assets/english-3a/voice/a61ad08831269e90.mp3","What can you do?":"assets/english-3a/voice/c3818c6cda8d38a8.mp3","I can dance for you.":"assets/english-3a/voice/2a070680ea504a56.mp3","can 后面直接接动作。把 dance 换成 sing，试着说一遍。":"assets/english-3a/voice/c5314f08d01d475f.mp3","Can you draw?":"assets/english-3a/voice/732ca1425469a4c5.mp3","Yes, I can.":"assets/english-3a/voice/299515bd70a34fce.mp3","听到 Can you 提问，会就说 Yes, I can. 不会就说 No, I can’t.":"assets/english-3a/voice/59746bbdbba2e88e.mp3","star":"assets/english-3a/voice/b12d89eaebdb5e80.mp3","I can draw a star.":"assets/english-3a/voice/a0e13acac683c2e1.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","I can dance to the music.":"assets/english-3a/voice/0fe3c66eb4f3ec7e.mp3","piano":"assets/english-3a/voice/c0e6a456a8e3f75f.mp3","I can play the piano.":"assets/english-3a/voice/1e3ab4bb834900c1.mp3","deer":"assets/english-3a/voice/bec7b27ac621ed37.mp3","The little deer can sing.":"assets/english-3a/voice/97f64a394968672c.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","@This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","Are you Ruby?":"assets/english-3a/voice/36b3be69fcc46c90.mp3","Are you Lily?":"assets/english-3a/voice/286864a821dff134.mp3","Are you Max?":"assets/english-3a/voice/80b7e1e98f84c2fa.mp3","Are you Ben?":"assets/english-3a/voice/86b59846fa19b1ea.mp3","Are you Mia?":"assets/english-3a/voice/58c0cff39e588b3f.mp3","No, I'm not.":"assets/english-3a/voice/62643d236efb98c4.mp3"};
const packs=["assets/english-3a/listen-fb04d143768a6bab.json","assets/english-3a/listen-6c309e91fc8abd2c.json","assets/english-3a/listen-8607693e6566649a.json","assets/english-3a/listen-b2cfd6a0e4c00aaf.json","assets/english-3a/listen-1aae38cd2b6363e4.json","assets/english-3a/listen-3e12a228d8068b51.json","assets/english-3a/listen-80b38bb9cc691344.json","assets/english-3a/listen-497c6185f71a2ee7.json"];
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
// Mail goes to the matching box. Finger drag and a single tap both work.
function post(g){
 const bag=shuffle(units[1].words)
 g.goal=g.hard?9:6
 function deal(){
  const [word,cn]=bag[g.hits]
  const choices=shuffle([cn,...shuffle(bag.map(x=>x[1]).filter(x=>x!==cn)).slice(0,2)])
  g.field.innerHTML='<div class="postbox">'+choices.map(t=>'<button><span>📮</span>'+t+'</button>').join('')+'</div><button class="envelope">💌 '+(g.hard&&!state.mute?'听一听':word)+'</button>'
  const mail=g.field.lastChild,boxes=[...g.field.firstChild.children]
  function deliver(box){
   if(g.freeze||g.paused)return
   const ok=choices[boxes.indexOf(box)]===cn
   if(ok){
    const a=mail.getBoundingClientRect(),b=box.getBoundingClientRect()
    mail.animate([{transform:'none'},{transform:'translate('+(b.x+b.width/2-a.x-a.width/2)+'px,'+(b.y-a.y)+'px) scale(.2) rotate(15deg)'}],{duration:390,fill:'forwards'})
   }
   hit(g,ok,box,ok?word+' · '+cn:'这不是收件人，再投一次。',ok?deal:()=>say(word),.7)
  }
  boxes.forEach(b=>b.onclick=()=>deliver(b))
  g.help=()=>boxes[choices.indexOf(cn)].classList.add('beacon')
  mail.onpointerdown=e=>{
   if(g.freeze||g.paused)return
   mail.setPointerCapture(e.pointerId)
   const x=e.clientX,y=e.clientY
   mail.onpointermove=p=>mail.style.transform='translate('+(p.clientX-x)+'px,'+(p.clientY-y)+'px)'
   mail.onpointercancel=mail.onpointerup=p=>{
    mail.onpointermove=null
    mail.style.transform=''
    const box=document.elementFromPoint(p.clientX,p.clientY)?.closest('.postbox button')
    if(box)deliver(box)
    else say(word)
   }
  }
  cue(g,word,'把信送到家','把信拖到对应的信箱，或直接点信箱。',word+' 的意思是“'+cn+'”。')
 }
 deal()
}
function twins(g){
 const names=['Coco','Ruby','Lily','Max','Ben','Mia']
 g.goal=g.hard?8:5
 function round(){
  const group=shuffle(names).slice(0,g.hard?4:3)
  const target=group[0],order=shuffle(group)
  g.field.innerHTML='<div class="hideout">'+order.map(n=>'<button>'+sprite(8)+'<b>'+n+'</b></button>').join('')+'</div>'
  const cards=[...g.field.firstChild.children]
  cue(g,'','记住兔子的名字','看清名牌，兔子要躲起来啦！','')
  g.freeze=g.hard?1.65:2.8
  g.after=()=>{
   cards.forEach(c=>c.lastChild.textContent='?')
   cue(g,'Are you '+target+'?','Are you '+target+'?','点出 '+target+' 藏身的地方。','从左往右数，第 '+(order.indexOf(target)+1)+' 只兔子。')
   g.help=()=>cards[order.indexOf(target)].classList.add('beacon')
  }
  cards.forEach((c,i)=>c.onclick=()=>{
   if(g.freeze||g.paused)return
   const ok=order[i]===target
   c.lastChild.textContent=order[i]
   say(ok?'Yes, I am.':"No, I'm not.")
   hit(g,ok,c,ok?'Yes, I am! 找到啦！':"No, I'm "+order[i]+'. 再试试！',ok?round:()=>c.lastChild.textContent='?',1)
  })
 }
 round()
}
function floaters(g){
 const bag=shuffle(units[3].words)
 g.goal=g.hard?9:6
 function launch(){
  const [word,cn]=bag[g.hits]
  const order=shuffle([word,...shuffle(bag.map(x=>x[0]).filter(w=>w!==word)).slice(0,2)])
  g.field.innerHTML=order.map((w,i)=>'<button class="skyride" style="left:'+(17+i*33)+'%"><span>🎈</span><b>'+w+'</b></button>').join('')
  const cards=[...g.field.children]
  g.tick=()=>cards.forEach((c,i)=>c.style.top=(50+27*Math.sin(g.time*(g.hard?2:1.15)+i*2))+'%')
  g.help=()=>cards[order.indexOf(word)].classList.add('beacon')
  cue(g,word,g.hard&&!state.mute?'听音找气球':'寻找「'+cn+'」','戳破正确的气球，让朋友平安降落。',cn+' 用英语说 '+word+'。')
  cards.forEach((c,i)=>c.onclick=()=>{
   if(g.freeze||g.paused)return
   const ok=order[i]===word
   if(ok)c.firstChild.animate([{scale:1},{scale:1.4,opacity:0}],{duration:280,fill:'forwards'})
   hit(g,ok,c,ok?word+' · '+cn:'听一听，再找一次！',ok?launch:()=>say(word))
  })
 }
 launch()
}
function kin(g){
 const bag=shuffle([['爸爸的爸爸','grandpa'],['妈妈的妈妈','grandma'],['爸爸的妹妹','aunt'],['妈妈的哥哥','uncle'],['舅舅的儿子','cousin'],['妈妈的爸爸','grandpa'],['爸爸的妈妈','grandma'],['姑姑的女儿','cousin']])
 g.goal=g.hard?8:6
 function grow(){
  const [clue,w]=bag[g.hits],order=shuffle(['grandpa','grandma','aunt','uncle','cousin'])
  g.field.innerHTML='<div class="kin"><b>🌳 '+clue+'，用英语怎么叫？</b><div>'+order.map(t=>'<button>🍎 '+t+'</button>').join('')+'</div></div>'
  const apples=[...g.field.querySelectorAll('button')]
  g.help=()=>apples[order.indexOf(w)].classList.add('beacon')
  cue(g,g.hard?'':w,'亲情魔法树','读一读亲属关系，摘下对的苹果。',clue+' 可以叫 '+w+'。')
  apples.forEach((el,i)=>el.onclick=()=>{
   if(g.freeze||g.paused)return
   const ok=order[i]===w
   say(order[i])
   if(ok)el.animate([{translate:'0'},{translate:'0 90px',opacity:0}],{duration:510,fill:'forwards'})
   hit(g,ok,el,ok?clue+' · '+w:'再想一想亲属关系。',ok?grow:null,.95)
  })
 }
 grow()
}
function showtime(g){
 const moves=[['sing','唱歌','🎤'],['dance','跳舞','🩰'],['draw','画画','🎨'],['clean','打扫','🧹']]
 g.goal=g.hard?6:5
 function round(){
  let step=0
  const seq=range(Math.min(4,1+Math.floor(g.hits/2)+Number(g.hard))).map(()=>Math.floor(Math.random()*4))
  g.field.innerHTML='<div class="studio"><div class="notes"></div><div class="keys">'+moves.map(([w,,icon])=>'<button><span>'+icon+'</span>'+w+'</button>').join('')+'</div></div>'
  const notes=g.field.querySelector('.notes'),keys=[...g.field.querySelectorAll('button')]
  function tell(){
   const [word,cn]=moves[seq[step]]
   notes.innerHTML=seq.map((id,i)=>'<b class="'+(i===step?'now':'')+'">'+(i<step?'✓':i===step&&(!g.hard||state.mute)?moves[id][1]:'♪')+'</b>').join('')
   cue(g,word,'第 '+(step+1)+' 拍 / '+seq.length,'听动作，点舞台上的乐器或道具。',word+' 是“'+cn+'”。')
   g.help=()=>keys[seq[step]].classList.add('beacon')
  }
  keys.forEach((k,i)=>k.onclick=()=>{
   if(g.paused||g.freeze)return
   if(i!==seq[step])return hit(g,false,k,'再听一次这一拍。',tell)
   k.classList.remove('beacon')
   if(++step<seq.length){chime();burst(k,9);tell();return}
   notes.lastChild.textContent='✓'
   const line=['I can sing.','I can dance.','I can draw.','I can clean the table.'][i]
   say(line)
   hit(g,true,k,line,round,1.85)
  })
  tell()
 }
 round()
}
const cast=[['Coco','🦊'],['Ruby','🐰'],['father','👨'],['mother','👩'],['brother','👦'],['sister','👧'],['grandpa','👴'],['grandma','👵']]
function projects(mode=0){
 const ids=mode?(state.family||[]):[state.pal||0]
 const lines=mode?['This is my family.',...ids.map(i=>'This is my '+cast[i][0]+'.'),'I love my family.']:['hello',"I'm "+cast[1-ids[0]][0]+'.','This is my friend '+cast[ids[0]][0]+'.']
 panel('创作工坊','<div class="work"><nav>'+['交朋友','家庭海报'].map((t,i)=>btn('projects '+i,'Project '+(i+1)+' · '+t,i===mode?'active':'')).join('')+'</nav><p>'+(mode?'选出家人，点一下加入，再点一次移除。':'选一位朋友，扮演另一位，读出你的介绍。')+'</p><div class="cast">'+cast.map(([n,face],i)=>(i>=2)===!!mode?btn('cast '+i,face+' '+n,ids.includes(i)?'active':''):'').join('')+'</div><section><h3>'+(mode?'My family':'Making friends')+'</h3><div>'+(ids.map(i=>cast[i][1]).join(' ')||'🏡')+'</div>'+lines.map(t=>sayBtn(t)).join('')+'</section>'+btn('speech',icon('play')+'听完整介绍','cta')+'</div>')
}
function pick(i){
 if(i<2)state.pal=i
 else{
  const a=state.family||[]
  state.family=a.includes(i)?a.filter(j=>j!==i):[...a,i]
 }
 save()
 projects(+(i>=2))
 say(cast[i][0]==='Ruby'?"I'm Ruby.":i===0?"I'm Coco.":cast[i][0])
}
function speakProject(){
 const lines=[...view.querySelectorAll('.work section button')]
 function read(i){if(lines[i])say(lines[i].dataset.act.slice(4),lines[i],()=>read(i+1))}
 read(0)
}
const parkActions={projects,cast:pick,speech:speakProject}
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
  <header><a class="pill catalogLink" href="index.html#english-yilin" aria-label="返回英语选课">${icon('back')}<span><span class="wideLabel">返回</span>选课</span></a><div class="brand"><h1>英语<span>${yilin?'星光乐园':'奇遇岛'}</span></h1><b>${yilin?'苏教译林版':'人教 PEP'} · 三年级上册</b></div>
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
})({"map":"assets/english-3a/map-e47b586914399b6d.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})