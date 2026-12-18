const units=[
 ['学科城堡','Our school subjects','介绍喜欢的学科',
 'subject学科 Chinese语文 English英语 Maths数学 PE体育 Art美术 Science科学 IT信息科技 Music音乐 best最 also也 mouse老鼠 new新的 timetable课程表 be_good_at擅长 number数字 interesting有趣的 learn_about了解 culture文化 read阅读 story故事 all全部 playground操场',
 's:school学校 s:bus公交车 s:rose玫瑰 s:nose鼻子','跟读 school 和 bus，听轻轻的嘶声。再读 rose 和 nose，摸摸喉咙，感受声音的振动。',
 '打开课程表，用学科名介绍今天的课。谈最喜欢的学科时，把 best 放在 like 的对象后面。',
 ['What subjects do you like?','你喜欢哪些学科？','I like Art and Maths.','我喜欢美术和数学。','问喜欢哪些学科，用复数 subjects。用 and 连起两个学科名。'],
 ['Why do you like English?','你为什么喜欢英语？','I love reading stories.','我爱读故事。','听到 why，想一想喜欢的理由。读故事可以说 read stories。'],
 ['What subject do you like best?','你最喜欢哪门学科？','I like Science best.','我最喜欢科学。','只选一门时用 subject。谈最喜欢的那一门时，别忘了 best。'],
 ['Are you good at Maths?','你擅长数学吗？','Yes, I love numbers.','是的，我喜欢数字。','问对方擅长什么用 Are you good at，介绍自己则用 I am good at。'],
 'I get up at seven.'],
 ['时钟小镇','My day','讲述一天的作息',
 'day一天 get_up起床 wash洗 face脸 have_lessons上课 have吃或喝 dinner晚餐 breakfast早餐 lunch午餐 go_to_bed上床睡觉 o’clock点钟 early早的 thirty三十 first首先 hurry_up快点 twenty二十 class课 eleven十一 sport体育运动 fifteen十五 bed床 Good_night晚安',
 'c:cat猫 c:cup杯子 k:duck鸭子 k:clock钟','听 cat 和 cup 开头的声音，再听 duck 和 clock 结尾的声音。字母组合 c k 在这里一起发一个音。',
 '从起床到睡前，按顺序说出自己的一天。时间先说小时，再说分钟。七点半可以说 seven thirty。',
 ['What time is it?','现在几点？',"It's seven twenty.",'现在七点二十分。','听到 seven twenty，先找七点，再把分针拨到数字四。'],
 ['When do you have dinner?','你什么时候吃晚饭？','I have dinner at six.','我六点吃晚饭。','在具体的时间前加 at。吃晚饭用 have dinner。'],
 ['Is it time for class?','该上课了吗？','No, it is time for breakfast.','不，该吃早饭了。','for 后面跟名词。class 是课，breakfast 是早餐。'],
 ['What do you do first?','你先做什么？','I wash my face first.','我先洗脸。','说自己的脸用 my face。first 放在这里说明动作的先后顺序。'],
 'I like Science.'],
 ['七彩日历','My week','安排一周的活动',
 'week星期 Sunday星期日 Monday星期一 Tuesday星期二 Wednesday星期三 Thursday星期四 Friday星期五 Saturday星期六 so那么 early提早 when什么时候 every每个 at在某时 today今天 cinema电影院 after_school放学后 dancing跳舞 lesson一节课 walk遛 dog狗 tomorrow明天 free空闲的',
 'w:week星期 w:want想要 w:water水 w:wind风','读 week、want 和 water 时，先把双唇收圆，再迅速打开，滑向后面的音。',
 '给一周的计划涂上颜色。星期名称首字母要大写，在星期几用 on，每天直接说 every day。',
 ['What day is it today?','今天星期几？',"It's Thursday.",'今天星期四。','问星期几用 What day。留心星期二和星期四开头的声音不同。'],
 ['What do you do on Fridays?','你每周五做什么？','I walk my dog after school.','放学后我遛狗。','说每周五，可以用 on Fridays。这里的 walk 是带着小狗散步。'],
 ['Are you free tomorrow?','你明天有空吗？','No, I have a dancing lesson.','没空，我有一节舞蹈课。','这里 free 表示有空。说一节舞蹈课，在 dancing lesson 前面用 a。'],
 ['When do you go to the cinema?','你什么时候去电影院？','I go on Saturdays.','我每周六去。','问什么时候用 when。回答中用 on 加星期几。'],
 'I have a doll.'],
 ['活力球场','I like sport','谈论运动和特长',
 'play打球 football足球 ping-pong乒乓球 basketball篮球 great很棒的 well好地 Have_a_go试一试 oops哎哟 try尝试 Well_played好球 sport运动 run跑步 jump跳 swim游泳 skate滑冰 team队 game比赛 again再一次',
 'a:happy开心的 a:cat猫 a:bag包 a:hand手','读 happy、cat 和 bag 时，嘴巴张大一点，嘴角微微向两边拉。听一听中间短促的元音。',
 '向队友介绍爱好，用 like 加动词的 ing 形式。说自己很擅长，可以用 be good at，再接运动名或动词的 ing 形式。',
 ['What sport do you like?','你喜欢什么运动？','I like playing football.','我喜欢踢足球。','说球类运动时，直接把球类名称放在 play 后面。'],
 ['Can you play ping-pong?','你会打乒乓球吗？','Yes, but not very well.','会，但打得不太好。','先用 Yes 回答会不会，再用 but 补充说明水平。'],
 ['Are you good at swimming?','你擅长游泳吗？','Yes, I swim every day.','是的，我每天游泳。','good at 后说游泳用 swimming。注意最后一个字母 m 要双写，再加上 i n g。'],
 ['Shall we play basketball?','我们一起打篮球好吗？','Great! Let me try.','好呀！让我试试。','用 Shall we 邀请同伴。想亲自试试，就说 Let me try.'],
 'It is Monday.'],
 ['玩具工坊','Different toys, same fun','描述玩具的特征',
 'different不同的 same相同的 hair头发 eye眼睛 ear耳朵 nose鼻子 mouth嘴 arm手臂 leg腿 robot机器人 his他的 tall高的 doll玩具娃娃 her她的 small小的 bring带来 lots_of许多 puppet木偶 show演出 toy玩具',
 'a:name名字 a:cake蛋糕 a:game游戏 a:face脸','跟读 name、cake 和 game。词尾的字母 e 不出声，前面的 a 读它的字母名。',
 '设计一个玩具。说它的头发用 hair，说两只眼睛用 eyes。一个鼻子用 is，两条腿用 are。',
 ['What is your favourite toy?','你最喜欢的玩具是什么？','My favourite toy is a robot.','我最喜欢的玩具是机器人。','说最喜欢的一件玩具，用单数 toy。机器人只有一个，前面加 a。'],
 ['What does your doll look like?','你的娃娃长什么样？','Her eyes are big and blue.','她的眼睛又大又蓝。','先说她的眼睛，再用 and 连起大小和颜色两个特征。'],
 ['Is your robot tall?','你的机器人高吗？','No, he is small.','不，他个头很小。','把机器人当作伙伴时，可以用 he 或 she 来介绍。'],
 ['How many arms does he have?','他有几条手臂？','He has four arms.','他有四条手臂。','注意问句里有 does，后面用 have。回答用 He has。'],
 'We have lunch at noon.'],
 ['气象灯塔','Weather','看天气定计划',
 'weather天气 cloudy多云的 sunny晴朗的 cool凉爽的 rainy下雨的 hot炎热的 windy多风的 warm温暖的 money钱 park公园 meet会面 fly_a_kite放风筝 worry担心 umbrella雨伞 there在那里 rain雨 cloud云',
 'e:bed床 e:pen钢笔 e:red红色 e:ten十','读 bed、pen 和 red 时，嘴巴自然微张，发一个短音。再听 ten，试着拍一下手就读完。',
 '天气和冷热可以一起说。先看天空，再感受气温。下雨带伞，刮风时可以和朋友约好去放风筝。',
 ["What's the weather like today?",'今天天气怎么样？',"It's cool and windy.",'今天凉爽又多风。','用 It’s 加描述天气的词。wind 是风，windy 表示多风的。'],
 ['Where can we fly a kite?','我们能在哪里放风筝？','We can go to the park.','我们可以去公园。','听到 where，就找地点。说去公园，记得在 park 前面加 the。'],
 ['Is it sunny now?','现在天气晴朗吗？','No, it is cloudy.','不，现在多云。','猜天气时可以用 Is it 提问。如果猜错，就先说 No 再说正确的天气。'],
 ['What do you need on a rainy day?','下雨天你需要什么？','I need an umbrella.','我需要一把雨伞。','umbrella 的第一个音是元音，所以一把雨伞用 an umbrella。'],
 'I like my red coat.'],
 ['四季花园','Seasons','介绍四季活动',
 'season季节 spring春天 go_boating去划船 winter冬天 go_skating去滑冰 summer夏天 ice_cream冰淇淋 go_swimming去游泳 autumn秋天 go_climbing去爬山 cold寒冷的 bird鸟 back回原处 in在某段时间里 year年 plant种植 pick采摘 snow雪',
 'e:these这些 e:he他 e:she她 e:we我们','听 these、he、she 和 we。微笑着把元音拉长一点，和上一关短促的 bed 比一比。',
 '画一棵四季树，用季节和活动介绍每一幅画。说在某个季节，用 in。说去游泳，用 go swimming。',
 ['Which season do you like best?','你最喜欢哪个季节？','I like autumn best.','我最喜欢秋天。','which 表示从几个选项中挑一个。说最喜欢，把 best 放在句尾。'],
 ['What do you do in spring?','你在春天做什么？','We plant trees in spring.','我们在春天种树。','plant 在这里表示种植。种很多棵树，要把 tree 变成 trees。'],
 ['Is it hot in winter here?','这里冬天热吗？','No, it is cold.','不，天气很冷。','介绍天气用 it。hot 和 cold 表示相反的温度感受。'],
 ['How many seasons are there in a year?','一年有几个季节？','There are four seasons.','有四个季节。','问数量用 How many，后面要用复数 seasons。'],
 'Her shoes are blue.'],
 ['变装舞台','What we wear','介绍衣服和它的主人',
 'holiday假期 clothes衣服 cap鸭舌帽 coat外套 skirt半身裙 trousers长裤 dress连衣裙 shirt衬衫 whose谁的 look看起来 in穿着 sunglasses太阳镜 why为什么 wear穿戴 because因为 bright明亮的 shoes鞋子 socks袜子',
 'h:holiday假期 s:sunglasses太阳镜 t:trousers长裤 b:because因为','跟着单词打节拍。读 holiday 和 trousers 时第一拍重一点，读 because 时第二拍重一点。',
 '为木偶表演选衣服。问衣服是谁的，用 whose。问一顶帽子用 is，问一条长裤用 are。',
 ['Whose coat is this?','这是谁的外套？',"It's Ruby's coat.",'这是露比的外套。','人名后面加撇号和字母 s，表示东西属于谁。开头的 It’s 是 It is 的缩写。'],
 ['Why do you wear sunglasses?','你为什么戴太阳镜？','Because the sun is bright.','因为阳光很强。','问原因用 why，回答时可以用 because 引出原因。'],
 ['Whose trousers are these?','这条长裤是谁的？',"They're Coco's.",'是可可的。','长裤用复数 trousers。提问用 are these，回答用 They are。'],
 ['How do I look in this dress?','我穿这条连衣裙怎么样？','You look lovely!','你看起来很可爱！','in 后面加衣服，表示穿着什么。look 后可以加描述外表的词。'],
 'I play football on Friday.']
].map(([name,title,theme,words,sounds,phonics,task,a,b,c,d,distract])=>{
 const pair=s=>s.replaceAll('_',' ').match(/^([^\u4e00-\u9fff]+)(.+)$/).slice(1)
 const letters=sounds.split(' ').map(s=>[s[0],...pair(s.slice(2))])
 return {name,title,theme,words:words.split(' ').map(pair),letters,phonics,task,lines:[a,b,c,d],distract,mission:'学会'+theme}
})

const fieldNotes=[
 ['我的课程表','I like Art best. 把最喜欢的学科放在 like 和 best 中间。','擅长某一科说 I am good at ...，问同伴用 Are you good at ...?','画出周一课程表，圈出最喜欢的一门，说说理由。'],
 ['时间小管家','整点用 o’clock，有分钟时先说小时再说分钟。','到吃午饭的时间用 time for lunch，到睡觉的时间用 time to go to bed。','画三个时钟，按顺序介绍起床、上课和睡觉的时间。'],
 ['约个好时间','问星期几用 What day。问什么时候做某事用 When。','周五用 on Friday，每周五用 on Fridays。tomorrow 前不加 on。','和朋友各写两项课后活动，再找一个都有空的下午。'],
 ['我的一周计划','like playing football 表示喜欢踢足球，can play football 表示会踢足球。','擅长某项运动可以用 be good at。想鼓励别人试一试，可以说 Have a go!','给一周计划表加上运动时间，说说哪一天、几点做哪种运动。'],
 ['玩具设计师','介绍一个特征用 His nose is ...，介绍两个用 His eyes are ...','男孩的用 his，女孩的用 her。说谁拥有某物时，I 用 have，he 和 she 用 has。','闭上眼听伙伴描述玩具，画出来再对照，看看哪里不一样。'],
 ['小小天气预报员','说天气用 It’s 加描述天气的词。rain 是雨，rainy 是下雨的。','问地点用 where，问时间用 when。把两个信息放在一起，就能约好见面。','画出明天的天气图标，用英语说说该带什么、适合做什么。'],
 ['四季转盘','在某个季节用 in，在具体某一天用 on。','go 后接动词的 ing 形式。skate 去掉 e 加 ing，swim 双写 m 再加 ing。','把纸盘分成四季，转到哪一季就说出那时的天气和喜欢的活动。'],
 ['木偶服装秀','whose 问物品归属，who’s 是 who is 的缩写，用来问人是谁。','一件衬衫用 this shirt，一条长裤用 these trousers。问原因用 why，回答用 because。','给两个木偶交换衣服，让伙伴猜一猜每件衣服原来是谁的。']
]
;[
 [
 ['听线索猜学科','We run and jump in this class.',['PE','IT','Art'],'跑和跳是体育课上的活动。'],
 ['问对方喜欢哪些学科','What ___ do you like?','subjects','a subject','likes','询问多门学科用复数。'],
 ['你很擅长画画','I am good ___ drawing.','at','for','on','be good at 表示擅长。'],
 ['表达最喜欢音乐','I like Music ___.','best','new','number','best 表示最。'],
 ['找出 s 发音不同的一项','对比开头或结尾的 s','rose','bus','school','rose 的 s 发浊音，另两个发清音。']
 ],[
 ['时间小侦探','现在 7:05，再过十分钟是几点？',['seven fifteen','seven fifty','eight fifteen'],'五分钟加十分钟是十五分钟。'],
 ['到上课的时间了',"It's time ___ class.",'for','to','at','class 是名词，用 time for。'],
 ['该睡觉了',"It's time ___ go to bed.",'to','for','in','后面接动作 go，用 time to。'],
 ['六点半起床','I get up ___ six thirty.','at','on','in','具体时刻前用 at。'],
 ['补出正确的字母组合','闹钟发出声音，clo___','ck','kc','ch','clock 末尾的 ck 合起来发一个音。']
 ],[
 ['翻动日历','Today is Wednesday. What day is it tomorrow?',['Thursday','Tuesday','Friday'],'周三的后一天是周四。'],
 ['周一去电影院','I go to the cinema ___ Monday.','on','at','from','具体星期几前用 on。'],
 ['问星期几','What ___ is it today?','day','time','sport','What day 问星期，What time 问几点。'],
 ['每天都遛狗','I walk my dog ___ day.','every','on','at','every day 是每天。'],
 ['听懂日程','I am free after school.','放学后有空','上课时有空','明天全天有空','free 在这里表示有空。']
 ],[
 ['场边小教练','朋友有点害怕，不敢试，你怎么鼓励他？',['Have a go!','Good night!','Hurry up!'],'Have a go! 是鼓励他试一试。'],
 ['说自己会打篮球','I can ___ basketball.','play','playing','plays','can 后面接动词原形。'],
 ['她擅长游泳','She is good at ___.','swimming','swim','swiming','swim 双写 m，再加 ing。'],
 ['形容踢得好','You play football very ___.','well','good','best','修饰动作 play，用 well。'],
 ['找出 a 和 happy 读音一样的词','听一听短元音','hand','cake','name','hand 和 happy 里的 a 都读短音。']
 ],[
 ['找出小机器人的画像','He has a small mouth and long legs.',['小嘴、长腿','大嘴、长腿','小嘴、短腿'],'small 是小的，long 是长的。'],
 ['介绍玩具的两只眼睛','Her eyes ___ blue.','are','is','am','eyes 是复数，用 are。'],
 ['介绍机器人的鼻子','He ___ a red nose.','has','have','is','主语是 he，表示拥有用 has。'],
 ['男孩的头发','___ hair is short.','His','He','She','hair 前面用 his 表示“他的”。'],
 ['哪个 a 和 name 的发音不同？','留意词尾的 e','bag','cake','game','bag 里的 a 发短音。']
 ],[
 ['根据天气选活动',"It's windy. We have a kite.",["Let's fly it!","Let's go skating!","Let's go swimming!"],'有风、有风筝，正好放飞它。'],
 ['问天气',"What's the weather ___?",'like','look','likes','问天气用 What’s the weather like?'],
 ['多雨的一天',"It's a ___ day.",'rainy','rain','rains','修饰 day 用形容词 rainy。'],
 ['外面下雨了','Take ___ umbrella.','an','a','two','umbrella 的开头是元音音素。'],
 ['哪个词和 bed 的 e 发音不同？','注意元音长短','he','pen','red','he 的 e 发长音。']
 ],[
 ['猜一猜是哪个季节','It is cold. We play in the snow.',['winter','summer','spring'],'天气寒冷，孩子们玩雪，最符合冬季。'],
 ['在秋天摘苹果','We pick apples ___ autumn.','in','on','at','在季节前用 in。'],
 ['我们去滑冰','We go ___.','skating','skateing','skate','skate 去掉 e 再加 ing。'],
 ['问一年有几个季节','How many ___ are there in a year?','seasons','season','a season','How many 后接可数名词复数。'],
 ['哪个词和 these 里的第一个 e 同音？','比较长短音','we','ten','red','we 和 these 里都能听到长元音。']
 ],[
 ['失物招领','发现一副太阳镜，怎么问主人？',['Whose sunglasses are these?','Who is this?','Whose coat is this?'],'太阳镜用复数，问归属用 Whose。'],
 ['这是谁的半身裙？','___ skirt is this?','Whose',"Who's",'Who','whose 问谁的。'],
 ['长裤太长了','These trousers ___ too long.','are','is','am','trousers 是复数，用 are。'],
 ['这件衬衫属于可可','This is ___ shirt.',"Coco's",'Coco','Cocos','人名后加撇号和 s 表示所属。'],
 ['找出第二个音节重读的词','拍手读一读','because','holiday','trousers','because 的重音落在第二个音节。']
 ]
].forEach(([special,...checks],i)=>Object.assign(units[i],{special,checks}))

;
const volume={"title": "英语云端王国", "grade": "四年级上册", "icon": "☁️", "key": "english-yl4a-1", "titles": ["学科飞行队", "魔法拨钟师", "星期大转盘", "运动猜猜看", "玩具翻翻乐", "天气热气球", "四季小邮差", "衣橱捉迷藏"], "rooms": [0, 3, 2, 1, 3, 0, 1, 3, 2]}
const landmarks=[
[0, 40, [142, 184, "globe", "地球仪", "We use a globe in class.", "我们上课用地球仪。"], [251, 143, "music", "音乐", "Do you like music?", "你喜欢音乐吗？"], [301, 231, "art", "美术", "Art is my favourite subject.", "美术是我最喜欢的学科。"], [107, 283, "book", "书", "Open your book, please.", "请打开你的书。"]],
[393, 40, [518, 181, "clock", "钟", "What time is it?", "现在几点了？"], [614, 260, "lamp", "灯", "Turn off the lamp.", "把灯关掉。"], [681, 177, "bear", "熊", "The bear is asleep.", "小熊睡着了。"], [742, 261, "bed", "床", "I go to bed at nine.", "我九点上床睡觉。"]],
[824, 40, [930, 231, "rabbit", "兔子", "The rabbit reads on Sundays.", "兔子每周日读书。"], [1035, 152, "calendar", "日历", "Let's check the calendar.", "我们看看日历吧。"], [1125, 236, "week", "星期", "There are seven days in a week.", "一星期有七天。"], [978, 298, "read", "阅读", "I read after school.", "放学后我读书。"]],
[1212, 40, [1372, 184, "panda", "熊猫", "The panda likes sport.", "熊猫喜欢运动。"], [1506, 150, "goal", "球门", "Kick the ball into the goal.", "把球踢进球门。"], [1419, 278, "football", "足球", "I can play football.", "我会踢足球。"], [1555, 282, "basketball", "篮球", "Let's play basketball.", "我们打篮球吧。"]],
[0, 436, [108, 658, "train", "火车", "My toy train is red.", "我的玩具火车是红色的。"], [181, 580, "teddy bear", "玩具熊", "This teddy bear has a big nose.", "这只玩具熊有个大鼻子。"], [294, 573, "robot", "机器人", "His robot has long arms.", "他的机器人有两条长胳膊。"], [329, 696, "blocks", "积木", "We can build a house with blocks.", "我们可以用积木搭房子。"]],
[393, 436, [525, 533, "sun", "太阳", "The sun is behind a cloud.", "太阳躲在云后面。"], [544, 666, "rain", "雨", "I can hear the rain.", "我能听见雨声。"], [695, 606, "umbrella", "雨伞", "Take your umbrella.", "带上你的雨伞。"], [652, 724, "duck", "鸭子", "The duck likes rainy days.", "鸭子喜欢雨天。"]],
[824, 436, [901, 569, "autumn", "秋天", "The leaves turn red in autumn.", "秋天树叶变红了。"], [1033, 573, "snow", "雪", "There is snow on the tree.", "树上有雪。"], [1092, 667, "snowman", "雪人", "Let's make a snowman in winter.", "我们冬天来堆雪人吧。"], [1168, 571, "spring", "春天", "The flowers come out in spring.", "春天花儿开放。"]],
[1212, 436, [1455, 500, "hat", "帽子", "Whose hat is this?", "这是谁的帽子？"], [1403, 680, "dress", "连衣裙", "She wears a red dress.", "她穿着红色连衣裙。"], [1523, 708, "boots", "靴子", "These boots are brown.", "这双靴子是棕色的。"], [1584, 651, "scarf", "围巾", "I wear a scarf in winter.", "我冬天戴围巾。"]]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[13,38,62,87][i%4],i<4?40:81]
})
;
const voices={"Our school subjects":"assets/english-3a/voice/cd626a578c6c37c2.mp3","打开课程表，用学科名介绍今天的课。谈最喜欢的学科时，把 best 放在 like 的对象后面。":"assets/english-3a/voice/cb64c8d716e2f8af.mp3","I get up at seven.":"assets/english-3a/voice/e8edfafee52ca0d8.mp3","跟读 school 和 bus，听轻轻的嘶声。再读 rose 和 nose，摸摸喉咙，感受声音的振动。":"assets/english-3a/voice/7cbf982cb737f437.mp3","@subject":"assets/english-3a/voice/6870c96b93d4edb9.mp3","subject":"assets/english-3a/voice/1e3761ec7aedfec0.mp3","@Chinese":"assets/english-3a/voice/dc74f8e1dbd541a7.mp3","Chinese":"assets/english-3a/voice/808620fd84011bf5.mp3","@English":"assets/english-3a/voice/9fc5d8818044604c.mp3","English":"assets/english-3a/voice/7775bd6d099fc5b1.mp3","@Maths":"assets/english-3a/voice/0ff2f2e09afc844d.mp3","Maths":"assets/english-3a/voice/654280bf925c9ce7.mp3","@PE":"assets/english-3a/voice/c050c685ccd8b3ff.mp3","PE":"assets/english-3a/voice/f56ca82754d9c2b7.mp3","@Art":"assets/english-3a/voice/4b8dc89e8f229c2c.mp3","Art":"assets/english-3a/voice/739b22a7d88cb54d.mp3","@Science":"assets/english-3a/voice/dfdc7a830b4a2809.mp3","Science":"assets/english-3a/voice/fc74de63cbcc0839.mp3","@IT":"assets/english-3a/voice/58a96b8e6c86a6ee.mp3","IT":"assets/english-3a/voice/6995b131055012f1.mp3","@Music":"assets/english-3a/voice/0cb24aeb55e8ec5a.mp3","Music":"assets/english-3a/voice/ce777eda5e184e9a.mp3","@best":"assets/english-3a/voice/993697299a6793e4.mp3","best":"assets/english-3a/voice/0bca0d6566cad38b.mp3","@also":"assets/english-3a/voice/ac8b20cc2b2c6c6c.mp3","also":"assets/english-3a/voice/ebc1e84a61135ffc.mp3","@mouse":"assets/english-3a/voice/d85add049c6e9ac0.mp3","mouse":"assets/english-3a/voice/0977b19852fb74f9.mp3","@new":"assets/english-3a/voice/6ac77e5f35d7c2c1.mp3","new":"assets/english-3a/voice/1098995f6393a22a.mp3","@timetable":"assets/english-3a/voice/f2344d805bbf846c.mp3","timetable":"assets/english-3a/voice/1fb120c927444946.mp3","@be good at":"assets/english-3a/voice/6b6bedda465689fe.mp3","be good at":"assets/english-3a/voice/0824bac4487b33f2.mp3","@number":"assets/english-3a/voice/380bcf4d4cbae00b.mp3","number":"assets/english-3a/voice/b55b68e051d7afea.mp3","@interesting":"assets/english-3a/voice/c2fede5699b0fddc.mp3","interesting":"assets/english-3a/voice/5c803504d8167f4f.mp3","@learn about":"assets/english-3a/voice/994d2c04320668b2.mp3","learn about":"assets/english-3a/voice/cd2f01ca21a47dcf.mp3","@culture":"assets/english-3a/voice/d079324f9178e9a1.mp3","culture":"assets/english-3a/voice/96a0e85d3ae0f249.mp3","@read":"assets/english-3a/voice/9d27b9711bb660b2.mp3","read":"assets/english-3a/voice/49683512b0a5fe38.mp3","@story":"assets/english-3a/voice/bc3b93d841d011ce.mp3","story":"assets/english-3a/voice/56f8ab7ba37f1658.mp3","@all":"assets/english-3a/voice/a3473e37e575ea4a.mp3","all":"assets/english-3a/voice/339c095f9c8919a9.mp3","@playground":"assets/english-3a/voice/68f3090d51ad1a05.mp3","playground":"assets/english-3a/voice/93ad6f79bdfd8585.mp3","S":"assets/english-3a/voice/ec3ec0e945962254.mp3","school":"assets/english-3a/voice/cf27ce039a8cb4ed.mp3","bus":"assets/english-3a/voice/69fa12098e19a077.mp3","rose":"assets/english-3a/voice/e4df2a71778b344b.mp3","nose":"assets/english-3a/voice/ac283b226ea547a3.mp3","What subjects do you like?":"assets/english-3a/voice/08886240d69f3cd0.mp3","I like Art and Maths.":"assets/english-3a/voice/dfb93d2c6fb83602.mp3","问喜欢哪些学科，用复数 subjects。用 and 连起两个学科名。":"assets/english-3a/voice/8597c384373db17b.mp3","Why do you like English?":"assets/english-3a/voice/87173331d7e497e4.mp3","I love reading stories.":"assets/english-3a/voice/2ee31304901ba163.mp3","听到 why，想一想喜欢的理由。读故事可以说 read stories。":"assets/english-3a/voice/d60d09e6691a6dba.mp3","What subject do you like best?":"assets/english-3a/voice/5a04dbc378a510b7.mp3","I like Science best.":"assets/english-3a/voice/d2d45f7999806357.mp3","只选一门时用 subject。谈最喜欢的那一门时，别忘了 best。":"assets/english-3a/voice/840cb22843950199.mp3","Are you good at Maths?":"assets/english-3a/voice/7b2b6b45eb61dd06.mp3","Yes, I love numbers.":"assets/english-3a/voice/d63a4efd5a743307.mp3","问对方擅长什么用 Are you good at，介绍自己则用 I am good at。":"assets/english-3a/voice/38a3b1a2810d4e5e.mp3","My day":"assets/english-3a/voice/d2d36f44a2a4364d.mp3","从起床到睡前，按顺序说出自己的一天。时间先说小时，再说分钟。七点半可以说 seven thirty。":"assets/english-3a/voice/c06cee7e904de5e9.mp3","I like Science.":"assets/english-3a/voice/63f410c705b97782.mp3","听 cat 和 cup 开头的声音，再听 duck 和 clock 结尾的声音。字母组合 c k 在这里一起发一个音。":"assets/english-3a/voice/c463fdd02849e687.mp3","@day":"assets/english-3a/voice/8ed1bc9549771724.mp3","day":"assets/english-3a/voice/44ba48a2d868bdfb.mp3","@get up":"assets/english-3a/voice/5c360dc20bb35a56.mp3","get up":"assets/english-3a/voice/66414d3fa8f5b976.mp3","@wash":"assets/english-3a/voice/2c6db4ede836e97c.mp3","wash":"assets/english-3a/voice/af8a2040c9f3eb97.mp3","@face":"assets/english-3a/voice/95f7f0f9ded8a11a.mp3","face":"assets/english-3a/voice/23e71b25e6c774c0.mp3","@have lessons":"assets/english-3a/voice/9f9f7a77792146f0.mp3","have lessons":"assets/english-3a/voice/8f953f4317f9a5a5.mp3","@have":"assets/english-3a/voice/1d4fb89ffea3d910.mp3","have":"assets/english-3a/voice/3f631ccb3453f458.mp3","@dinner":"assets/english-3a/voice/104c5877a085cd7c.mp3","dinner":"assets/english-3a/voice/006552b6821206a7.mp3","@breakfast":"assets/english-3a/voice/8047710a11bd82d5.mp3","breakfast":"assets/english-3a/voice/4f5cbd390e84bb56.mp3","@lunch":"assets/english-3a/voice/e172cb55a76e7975.mp3","lunch":"assets/english-3a/voice/02736a74bc12cc6b.mp3","@go to bed":"assets/english-3a/voice/d837979a2cbf4c30.mp3","go to bed":"assets/english-3a/voice/e4d10dffcf3a268a.mp3","@o’clock":"assets/english-3a/voice/fdbdaa3749a511d1.mp3","o’clock":"assets/english-3a/voice/1b5375bef2c4d131.mp3","@early":"assets/english-3a/voice/c04aa886293f1d53.mp3","early":"assets/english-3a/voice/cfa4eb6b8a366ef7.mp3","@thirty":"assets/english-3a/voice/66abc15f517d8c33.mp3","thirty":"assets/english-3a/voice/e18e6310a498c8a7.mp3","@first":"assets/english-3a/voice/95f967b77896dca2.mp3","first":"assets/english-3a/voice/134cd69b0cff8a40.mp3","@hurry up":"assets/english-3a/voice/ae17b4e3829eddb6.mp3","hurry up":"assets/english-3a/voice/49e3172c396e857d.mp3","@twenty":"assets/english-3a/voice/ad015f53a693734e.mp3","twenty":"assets/english-3a/voice/251bac81f474ee8b.mp3","@class":"assets/english-3a/voice/7a827b2ec02c2c59.mp3","class":"assets/english-3a/voice/6c65785c80a91a95.mp3","@eleven":"assets/english-3a/voice/dea86c5a62262dba.mp3","eleven":"assets/english-3a/voice/4bdf2605b8ca4373.mp3","@sport":"assets/english-3a/voice/0d95025d1f38de76.mp3","sport":"assets/english-3a/voice/9e92615ba2017ae1.mp3","@fifteen":"assets/english-3a/voice/fa627f573afef1f8.mp3","fifteen":"assets/english-3a/voice/8d70231e4c0e39bf.mp3","@bed":"assets/english-3a/voice/aedbeb4ee323c4d2.mp3","bed":"assets/english-3a/voice/c1740ad885d38ae3.mp3","@Good night":"assets/english-3a/voice/7f39f4880be3156a.mp3","Good night":"assets/english-3a/voice/57f73c49158aea7e.mp3","C":"assets/english-3a/voice/315da40824f64ed1.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","cup":"assets/english-3a/voice/cb20c31ca0b758c7.mp3","K":"assets/english-3a/voice/8afb01bffb2c0080.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","clock":"assets/english-3a/voice/02a5d712c8b5ebff.mp3","What time is it?":"assets/english-3a/voice/5789d20ab58ada14.mp3","It's seven twenty.":"assets/english-3a/voice/839457c7ac88957d.mp3","听到 seven twenty，先找七点，再把分针拨到数字四。":"assets/english-3a/voice/e12f5a2aeb6d9b01.mp3","When do you have dinner?":"assets/english-3a/voice/009fbff2629292bb.mp3","I have dinner at six.":"assets/english-3a/voice/1ba1f1cdb2a73ec4.mp3","在具体的时间前加 at。吃晚饭用 have dinner。":"assets/english-3a/voice/d099972c1cecf1be.mp3","Is it time for class?":"assets/english-3a/voice/7c7b5b5a7faaa88c.mp3","No, it is time for breakfast.":"assets/english-3a/voice/0f27f8fd7faa3fd2.mp3","for 后面跟名词。class 是课，breakfast 是早餐。":"assets/english-3a/voice/ffb4a1851db0fa49.mp3","What do you do first?":"assets/english-3a/voice/245a34a9da88f55b.mp3","I wash my face first.":"assets/english-3a/voice/5b402e794e1941d7.mp3","说自己的脸用 my face。first 放在这里说明动作的先后顺序。":"assets/english-3a/voice/e5dfa77a037956b2.mp3","My week":"assets/english-3a/voice/dbb4a1d338001f48.mp3","给一周的计划涂上颜色。星期名称首字母要大写，在星期几用 on，每天直接说 every day。":"assets/english-3a/voice/8af0be3547e487ca.mp3","I have a doll.":"assets/english-3a/voice/c784ce758a940751.mp3","读 week、want 和 water 时，先把双唇收圆，再迅速打开，滑向后面的音。":"assets/english-3a/voice/0021ea7400348907.mp3","@week":"assets/english-3a/voice/4905d3f0b621c274.mp3","week":"assets/english-3a/voice/fc52dc4d0b8003a5.mp3","@Sunday":"assets/english-3a/voice/5169c952286e9a18.mp3","Sunday":"assets/english-3a/voice/46adda83c840af65.mp3","@Monday":"assets/english-3a/voice/8ce5e8b2165cb0dd.mp3","Monday":"assets/english-3a/voice/0b64a797089fb863.mp3","@Tuesday":"assets/english-3a/voice/8c7c2159bb8bef01.mp3","Tuesday":"assets/english-3a/voice/6599faf3af69582e.mp3","@Wednesday":"assets/english-3a/voice/4745ea0087b2a5bf.mp3","Wednesday":"assets/english-3a/voice/3f435e78bcc7637e.mp3","@Thursday":"assets/english-3a/voice/ef5238ddaa48f9fd.mp3","Thursday":"assets/english-3a/voice/8a75a75127249510.mp3","@Friday":"assets/english-3a/voice/1f4c5cfe29f227bc.mp3","Friday":"assets/english-3a/voice/24991803fe49ea49.mp3","@Saturday":"assets/english-3a/voice/9f5fa49cbb7f763e.mp3","Saturday":"assets/english-3a/voice/4b13703a9a263abb.mp3","@so":"assets/english-3a/voice/5c0c56743433ab7c.mp3","so":"assets/english-3a/voice/0261040bc5af0f6c.mp3","@when":"assets/english-3a/voice/dfcca4743e449aa4.mp3","when":"assets/english-3a/voice/3dea6eb966d8e9c6.mp3","@every":"assets/english-3a/voice/e3cb75b2d0ec2826.mp3","every":"assets/english-3a/voice/14cd4b8ced5c0ffc.mp3","@at":"assets/english-3a/voice/508077aa335fb486.mp3","at":"assets/english-3a/voice/134f9a7f6bf8a265.mp3","@today":"assets/english-3a/voice/de67bbb842a06875.mp3","today":"assets/english-3a/voice/f79f199574d77a31.mp3","@cinema":"assets/english-3a/voice/1845c58847234bf9.mp3","cinema":"assets/english-3a/voice/0af72e46562f5b80.mp3","@after school":"assets/english-3a/voice/7637c2decce7e754.mp3","after school":"assets/english-3a/voice/013469119b3972dd.mp3","@dancing":"assets/english-3a/voice/e591e6175dd9f70f.mp3","dancing":"assets/english-3a/voice/1f241529fbeb95e7.mp3","@lesson":"assets/english-3a/voice/7e53141ba96ec94c.mp3","lesson":"assets/english-3a/voice/f48e579315767415.mp3","@walk":"assets/english-3a/voice/84a74b81a8b6f7aa.mp3","walk":"assets/english-3a/voice/2252eadc6ecc9f00.mp3","@dog":"assets/english-3a/voice/23a3a31580e71f63.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","@tomorrow":"assets/english-3a/voice/a2c30d69ca7a85eb.mp3","tomorrow":"assets/english-3a/voice/d969182265cfe411.mp3","@free":"assets/english-3a/voice/d9b291f11dc2b0f6.mp3","free":"assets/english-3a/voice/8dc6987ec96dc4b6.mp3","W":"assets/english-3a/voice/70197e34d91501ed.mp3","want":"assets/english-3a/voice/4ae0d7bf3f4a9de0.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","wind":"assets/english-3a/voice/f2bafa2970285e11.mp3","What day is it today?":"assets/english-3a/voice/ea9ebb162cb61a24.mp3","It's Thursday.":"assets/english-3a/voice/3340cb41bea3f19c.mp3","问星期几用 What day。留心星期二和星期四开头的声音不同。":"assets/english-3a/voice/bebeb0e287dd6479.mp3","What do you do on Fridays?":"assets/english-3a/voice/243eb19d286ad44c.mp3","I walk my dog after school.":"assets/english-3a/voice/cf1be447cc7a0177.mp3","说每周五，可以用 on Fridays。这里的 walk 是带着小狗散步。":"assets/english-3a/voice/d91b1ad99af73379.mp3","Are you free tomorrow?":"assets/english-3a/voice/351a25357b66bd30.mp3","No, I have a dancing lesson.":"assets/english-3a/voice/9c8725a67a0e245a.mp3","这里 free 表示有空。说一节舞蹈课，在 dancing lesson 前面用 a。":"assets/english-3a/voice/4683c11449444688.mp3","When do you go to the cinema?":"assets/english-3a/voice/ef225687b0240bc6.mp3","I go on Saturdays.":"assets/english-3a/voice/f640a7e6ebe66c89.mp3","问什么时候用 when。回答中用 on 加星期几。":"assets/english-3a/voice/5c34c6b3e6d579d3.mp3","I like sport":"assets/english-3a/voice/0e1d6a7c79522c73.mp3","向队友介绍爱好，用 like 加动词的 ing 形式。说自己很擅长，可以用 be good at，再接运动名或动词的 ing 形式。":"assets/english-3a/voice/84abfadd471df293.mp3","It is Monday.":"assets/english-3a/voice/e51ac0729706a8c3.mp3","读 happy、cat 和 bag 时，嘴巴张大一点，嘴角微微向两边拉。听一听中间短促的元音。":"assets/english-3a/voice/92e778581b0f3d1f.mp3","@play":"assets/english-3a/voice/07164017364f6119.mp3","play":"assets/english-3a/voice/ac6d2bef1d64a81d.mp3","@football":"assets/english-3a/voice/3bb9f88201158ef3.mp3","football":"assets/english-3a/voice/c9af8301a2c5a127.mp3","@ping-pong":"assets/english-3a/voice/e1b4f764d99a147f.mp3","ping-pong":"assets/english-3a/voice/5de1c0bad2ea1d57.mp3","@basketball":"assets/english-3a/voice/15c776565381ab35.mp3","basketball":"assets/english-3a/voice/0414b3a7d7f28242.mp3","@great":"assets/english-3a/voice/8d2dab5bd73bb7a0.mp3","great":"assets/english-3a/voice/b6ec647b1054ccdb.mp3","@well":"assets/english-3a/voice/a1faa7ced6e0d703.mp3","well":"assets/english-3a/voice/06e56048ec3a9306.mp3","@Have a go":"assets/english-3a/voice/898461dd762f0c05.mp3","Have a go":"assets/english-3a/voice/6647aabd14303539.mp3","@oops":"assets/english-3a/voice/e39a0cbc64d5b093.mp3","oops":"assets/english-3a/voice/dce89566fb394863.mp3","@try":"assets/english-3a/voice/e9a00d0513d97629.mp3","try":"assets/english-3a/voice/977bd43b5cdf7483.mp3","@Well played":"assets/english-3a/voice/70df0eb01d25c407.mp3","Well played":"assets/english-3a/voice/1cdfe3be722f19d3.mp3","@run":"assets/english-3a/voice/bfda9217d008d898.mp3","run":"assets/english-3a/voice/cdb5077b07b76afa.mp3","@jump":"assets/english-3a/voice/8e98bbb019f912dc.mp3","jump":"assets/english-3a/voice/bea274792a37036b.mp3","@swim":"assets/english-3a/voice/41268dbafce4d957.mp3","swim":"assets/english-3a/voice/5d96008e6872fdfc.mp3","@skate":"assets/english-3a/voice/0319d227732c58c9.mp3","skate":"assets/english-3a/voice/7111eb952b6db73a.mp3","@team":"assets/english-3a/voice/9fbccd58c312d121.mp3","team":"assets/english-3a/voice/016b27bbb3fbf54a.mp3","@game":"assets/english-3a/voice/10fee8b3f1471ead.mp3","game":"assets/english-3a/voice/f12239bd24616a06.mp3","@again":"assets/english-3a/voice/2a9606567ba5742b.mp3","again":"assets/english-3a/voice/6965f4f64806f90b.mp3","A":"assets/english-3a/voice/410aa4cf064ef5e9.mp3","happy":"assets/english-3a/voice/17218bc8f06f7874.mp3","bag":"assets/english-3a/voice/f37459a21578d35e.mp3","hand":"assets/english-3a/voice/d84b6a8d75b03145.mp3","What sport do you like?":"assets/english-3a/voice/8d5cdbb2acd3948c.mp3","I like playing football.":"assets/english-3a/voice/8b2e44a6795208aa.mp3","说球类运动时，直接把球类名称放在 play 后面。":"assets/english-3a/voice/8955654733469123.mp3","Can you play ping-pong?":"assets/english-3a/voice/37d2ecd077e48e09.mp3","Yes, but not very well.":"assets/english-3a/voice/ee3a457cb6650a6b.mp3","先用 Yes 回答会不会，再用 but 补充说明水平。":"assets/english-3a/voice/6c1484d008dfb77f.mp3","Are you good at swimming?":"assets/english-3a/voice/e0968bbcfbbdd824.mp3","Yes, I swim every day.":"assets/english-3a/voice/6c808625f442e798.mp3","good at 后说游泳用 swimming。注意最后一个字母 m 要双写，再加上 i n g。":"assets/english-3a/voice/116f1cb34e18349e.mp3","Shall we play basketball?":"assets/english-3a/voice/20076498a2c336f4.mp3","Great! Let me try.":"assets/english-3a/voice/0443d39a61dac67c.mp3","用 Shall we 邀请同伴。想亲自试试，就说 Let me try.":"assets/english-3a/voice/f3b4533389ff6533.mp3","Different toys, same fun":"assets/english-3a/voice/254102e3edb2b0dd.mp3","设计一个玩具。说它的头发用 hair，说两只眼睛用 eyes。一个鼻子用 is，两条腿用 are。":"assets/english-3a/voice/e3bc1aaeff8e3d65.mp3","We have lunch at noon.":"assets/english-3a/voice/2f5e41395bfad2f2.mp3","跟读 name、cake 和 game。词尾的字母 e 不出声，前面的 a 读它的字母名。":"assets/english-3a/voice/adbc2806096eae85.mp3","@different":"assets/english-3a/voice/b12177abc7405d79.mp3","different":"assets/english-3a/voice/c834379e255795b9.mp3","@same":"assets/english-3a/voice/a9d0bbe0a7e2e1fa.mp3","same":"assets/english-3a/voice/8bd28786fcfcc6d3.mp3","@hair":"assets/english-3a/voice/3cdf13cae5587f76.mp3","hair":"assets/english-3a/voice/9be27955c72e0615.mp3","@eye":"assets/english-3a/voice/19b263a98fad6397.mp3","eye":"assets/english-3a/voice/f7c8ac03aac35d06.mp3","@ear":"assets/english-3a/voice/d5e4eee6b5536aa4.mp3","ear":"assets/english-3a/voice/75253457760512cc.mp3","@nose":"assets/english-3a/voice/6095177fa3eed6d6.mp3","@mouth":"assets/english-3a/voice/33151544a1348cd9.mp3","mouth":"assets/english-3a/voice/f045d96c9b77d5ac.mp3","@arm":"assets/english-3a/voice/31f3c6286f6a256a.mp3","arm":"assets/english-3a/voice/e0c9ac2decf79f9d.mp3","@leg":"assets/english-3a/voice/00b1823f3521ea78.mp3","leg":"assets/english-3a/voice/33f29e8720d00b55.mp3","@robot":"assets/english-3a/voice/7ed04f4254700be6.mp3","robot":"assets/english-3a/voice/9a7ca0ee9b5dd036.mp3","@his":"assets/english-3a/voice/908887c3e6b4071b.mp3","his":"assets/english-3a/voice/00820a62dc29ad5a.mp3","@tall":"assets/english-3a/voice/f66423764d59d486.mp3","tall":"assets/english-3a/voice/5a405de03bc16533.mp3","@doll":"assets/english-3a/voice/50ab2895be47210a.mp3","doll":"assets/english-3a/voice/ba9acfce7c6f0409.mp3","@her":"assets/english-3a/voice/14388d703e6897a7.mp3","her":"assets/english-3a/voice/97c7f9861244ef9f.mp3","@small":"assets/english-3a/voice/12f89d4b4bf6c8d8.mp3","small":"assets/english-3a/voice/af3b5a9fcd254e71.mp3","@bring":"assets/english-3a/voice/381bf5097308816e.mp3","bring":"assets/english-3a/voice/97a358cb37a9ee38.mp3","@lots of":"assets/english-3a/voice/9878cc0fa7b0006c.mp3","lots of":"assets/english-3a/voice/627a77e5e956fefd.mp3","@puppet":"assets/english-3a/voice/57510da9ed4eeaf9.mp3","puppet":"assets/english-3a/voice/3ad53a946bee35c1.mp3","@show":"assets/english-3a/voice/a98530f72e8af668.mp3","show":"assets/english-3a/voice/9c293ce02ce7c327.mp3","@toy":"assets/english-3a/voice/737b0835f856b864.mp3","toy":"assets/english-3a/voice/06a9029d5c41a697.mp3","name":"assets/english-3a/voice/3d7916377ff64ba4.mp3","cake":"assets/english-3a/voice/4ba6802566ccae78.mp3","What is your favourite toy?":"assets/english-3a/voice/a24e5bd108862d25.mp3","My favourite toy is a robot.":"assets/english-3a/voice/5da210c1287f9cd1.mp3","说最喜欢的一件玩具，用单数 toy。机器人只有一个，前面加 a。":"assets/english-3a/voice/4c8a17fdfcd221a6.mp3","What does your doll look like?":"assets/english-3a/voice/42936e90e0466963.mp3","Her eyes are big and blue.":"assets/english-3a/voice/137f34c4e660d197.mp3","先说她的眼睛，再用 and 连起大小和颜色两个特征。":"assets/english-3a/voice/ad20377fdd082d60.mp3","Is your robot tall?":"assets/english-3a/voice/a4ba8874ceb5c2ad.mp3","No, he is small.":"assets/english-3a/voice/c916f6ce47aabef8.mp3","把机器人当作伙伴时，可以用 he 或 she 来介绍。":"assets/english-3a/voice/d91d43426d3a5e4d.mp3","How many arms does he have?":"assets/english-3a/voice/fdffec68dab3c939.mp3","He has four arms.":"assets/english-3a/voice/fd38cfde42a2f721.mp3","注意问句里有 does，后面用 have。回答用 He has。":"assets/english-3a/voice/0aef02dff95c6ab7.mp3","Weather":"assets/english-3a/voice/c966dd759c408ee1.mp3","天气和冷热可以一起说。先看天空，再感受气温。下雨带伞，刮风时可以和朋友约好去放风筝。":"assets/english-3a/voice/b86f432f7ffa8907.mp3","I like my red coat.":"assets/english-3a/voice/15e88c78659691a8.mp3","读 bed、pen 和 red 时，嘴巴自然微张，发一个短音。再听 ten，试着拍一下手就读完。":"assets/english-3a/voice/cc85201230055a6c.mp3","@weather":"assets/english-3a/voice/eb29987355e53390.mp3","weather":"assets/english-3a/voice/c966dd759c408ee1.mp3","@cloudy":"assets/english-3a/voice/d360ef4b203df6fe.mp3","cloudy":"assets/english-3a/voice/966b57e89e96d8e8.mp3","@sunny":"assets/english-3a/voice/dcab222c4600cb0f.mp3","sunny":"assets/english-3a/voice/4923429438c62698.mp3","@cool":"assets/english-3a/voice/d995759937ae4642.mp3","cool":"assets/english-3a/voice/97967275181cdd6e.mp3","@rainy":"assets/english-3a/voice/d1b7d59160ad4a30.mp3","rainy":"assets/english-3a/voice/dcf52dd304996dce.mp3","@hot":"assets/english-3a/voice/df4f79d440ca6f97.mp3","hot":"assets/english-3a/voice/7f6917c97bcc0b86.mp3","@windy":"assets/english-3a/voice/7036884d7ee68448.mp3","windy":"assets/english-3a/voice/9e60cb1df650ee94.mp3","@warm":"assets/english-3a/voice/66a6e33e551242b7.mp3","warm":"assets/english-3a/voice/45da9702e9bf4766.mp3","@money":"assets/english-3a/voice/3758041bcfe442e3.mp3","money":"assets/english-3a/voice/c8284910f9a4678c.mp3","@park":"assets/english-3a/voice/db767aaac835e757.mp3","park":"assets/english-3a/voice/bedce5e338a76a3b.mp3","@meet":"assets/english-3a/voice/035115ce0f3684a8.mp3","meet":"assets/english-3a/voice/87e1cab698b824de.mp3","@fly a kite":"assets/english-3a/voice/08e6cb172f34e9a1.mp3","fly a kite":"assets/english-3a/voice/c849266a5481307b.mp3","@worry":"assets/english-3a/voice/91bf9d1b5c935435.mp3","worry":"assets/english-3a/voice/59a8b297a19960de.mp3","@umbrella":"assets/english-3a/voice/71c15a1463578ea9.mp3","umbrella":"assets/english-3a/voice/0649d8033ae2e81d.mp3","@there":"assets/english-3a/voice/32cfeb93f4232a27.mp3","there":"assets/english-3a/voice/6090db5e7b3568c0.mp3","@rain":"assets/english-3a/voice/27d5d6fd64fc3cf3.mp3","rain":"assets/english-3a/voice/e3f9d674612e5017.mp3","@cloud":"assets/english-3a/voice/364d129504fde2e2.mp3","cloud":"assets/english-3a/voice/ad80f3bbba967190.mp3","E":"assets/english-3a/voice/0aa9caf7b7601e4d.mp3","pen":"assets/english-3a/voice/e0bc87edb336a910.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","ten":"assets/english-3a/voice/2e990be65dea0d32.mp3","What's the weather like today?":"assets/english-3a/voice/e78e3daf17ab187d.mp3","It's cool and windy.":"assets/english-3a/voice/5575e4182fb1c15d.mp3","用 It’s 加描述天气的词。wind 是风，windy 表示多风的。":"assets/english-3a/voice/9623b96fded23d6a.mp3","Where can we fly a kite?":"assets/english-3a/voice/64ae8be4dcac3417.mp3","We can go to the park.":"assets/english-3a/voice/30704238d76fbe51.mp3","听到 where，就找地点。说去公园，记得在 park 前面加 the。":"assets/english-3a/voice/b12f401982e7dc53.mp3","Is it sunny now?":"assets/english-3a/voice/ff9115be33e36570.mp3","No, it is cloudy.":"assets/english-3a/voice/8caf9c0aeb5960d9.mp3","猜天气时可以用 Is it 提问。如果猜错，就先说 No 再说正确的天气。":"assets/english-3a/voice/16351078df1a39d1.mp3","What do you need on a rainy day?":"assets/english-3a/voice/37e4f875432c644f.mp3","I need an umbrella.":"assets/english-3a/voice/e42ae225ebd3e2ed.mp3","umbrella 的第一个音是元音，所以一把雨伞用 an umbrella。":"assets/english-3a/voice/20f2ce10f5280d90.mp3","Seasons":"assets/english-3a/voice/e273c68c51881191.mp3","画一棵四季树，用季节和活动介绍每一幅画。说在某个季节，用 in。说去游泳，用 go swimming。":"assets/english-3a/voice/d5c19d5914ebccb5.mp3","Her shoes are blue.":"assets/english-3a/voice/2c5aa9f359a7954e.mp3","听 these、he、she 和 we。微笑着把元音拉长一点，和上一关短促的 bed 比一比。":"assets/english-3a/voice/5c71be58edb4aa53.mp3","@season":"assets/english-3a/voice/e567bd07cb3a1654.mp3","season":"assets/english-3a/voice/899c6b9ee70c6fbc.mp3","@spring":"assets/english-3a/voice/f37db3e903dbe7df.mp3","spring":"assets/english-3a/voice/946554328a12c895.mp3","@go boating":"assets/english-3a/voice/224aa8221f5133ad.mp3","go boating":"assets/english-3a/voice/8ee49bed4f37b969.mp3","@winter":"assets/english-3a/voice/b146f4eeb5edf794.mp3","winter":"assets/english-3a/voice/3664ec42a616b147.mp3","@go skating":"assets/english-3a/voice/7f9928672406325c.mp3","go skating":"assets/english-3a/voice/a428067a7e643693.mp3","@summer":"assets/english-3a/voice/02b6cea21bd6c372.mp3","summer":"assets/english-3a/voice/79c67b8d5bd70769.mp3","@ice cream":"assets/english-3a/voice/847d73ae47c3b944.mp3","ice cream":"assets/english-3a/voice/e31e4da3b95f9906.mp3","@go swimming":"assets/english-3a/voice/80c3b6813adf0739.mp3","go swimming":"assets/english-3a/voice/b75643b26a8f7ed3.mp3","@autumn":"assets/english-3a/voice/ef250eef021638be.mp3","autumn":"assets/english-3a/voice/1e7e6e776d26e70d.mp3","@go climbing":"assets/english-3a/voice/c960e75726f5f514.mp3","go climbing":"assets/english-3a/voice/9b445bee36f81d17.mp3","@cold":"assets/english-3a/voice/0f2637704ba2e58a.mp3","cold":"assets/english-3a/voice/7ba6df3d636bf709.mp3","@bird":"assets/english-3a/voice/f8382ea0d99ffa43.mp3","bird":"assets/english-3a/voice/c2abf8fc836fb4ec.mp3","@back":"assets/english-3a/voice/bc7d8caa37440631.mp3","back":"assets/english-3a/voice/5182d9c381ca51dc.mp3","@in":"assets/english-3a/voice/374fc7d356f215d9.mp3","in":"assets/english-3a/voice/db5218a336354dfa.mp3","@year":"assets/english-3a/voice/229f848d456b30db.mp3","year":"assets/english-3a/voice/eeacdb613cb411b5.mp3","@plant":"assets/english-3a/voice/1d6669ffa81df5f8.mp3","plant":"assets/english-3a/voice/b67d0da7d38a52e7.mp3","@pick":"assets/english-3a/voice/397020b4e9e05f20.mp3","pick":"assets/english-3a/voice/2ddc5b3d9510c416.mp3","@snow":"assets/english-3a/voice/57df46a08231adb3.mp3","snow":"assets/english-3a/voice/44381099dd7f3a93.mp3","these":"assets/english-3a/voice/c9bd43083056de76.mp3","he":"assets/english-3a/voice/5e477bc718a32439.mp3","she":"assets/english-3a/voice/ac50821f8de07853.mp3","we":"assets/english-3a/voice/27175ecb6d6d3f01.mp3","Which season do you like best?":"assets/english-3a/voice/1177092de658073a.mp3","I like autumn best.":"assets/english-3a/voice/bfc696482a4d10f7.mp3","which 表示从几个选项中挑一个。说最喜欢，把 best 放在句尾。":"assets/english-3a/voice/d55290b4ea7e76a4.mp3","What do you do in spring?":"assets/english-3a/voice/3531b51d5bfaacae.mp3","We plant trees in spring.":"assets/english-3a/voice/991a3098895b74a3.mp3","plant 在这里表示种植。种很多棵树，要把 tree 变成 trees。":"assets/english-3a/voice/dd57641037fc477f.mp3","Is it hot in winter here?":"assets/english-3a/voice/9a92b0d1a6411729.mp3","No, it is cold.":"assets/english-3a/voice/3017b635fe50956a.mp3","介绍天气用 it。hot 和 cold 表示相反的温度感受。":"assets/english-3a/voice/b560d7d0cbf7ff8c.mp3","How many seasons are there in a year?":"assets/english-3a/voice/3c802531e6e01f2b.mp3","There are four seasons.":"assets/english-3a/voice/da6303e783cd315a.mp3","问数量用 How many，后面要用复数 seasons。":"assets/english-3a/voice/cfe9db2a341a8ba8.mp3","What we wear":"assets/english-3a/voice/74d584d01e31470a.mp3","为木偶表演选衣服。问衣服是谁的，用 whose。问一顶帽子用 is，问一条长裤用 are。":"assets/english-3a/voice/5025f6acc45dce45.mp3","I play football on Friday.":"assets/english-3a/voice/1a50c39344e18527.mp3","跟着单词打节拍。读 holiday 和 trousers 时第一拍重一点，读 because 时第二拍重一点。":"assets/english-3a/voice/ad5135e1b97eacfa.mp3","@holiday":"assets/english-3a/voice/18b53632ec6b69ca.mp3","holiday":"assets/english-3a/voice/bd8cb537ab7dbe89.mp3","@clothes":"assets/english-3a/voice/7c2232eaf9608d00.mp3","clothes":"assets/english-3a/voice/6929596ee27efed5.mp3","@cap":"assets/english-3a/voice/666943043ddc7dc5.mp3","cap":"assets/english-3a/voice/ce3f7f74ef403de2.mp3","@coat":"assets/english-3a/voice/ee8db37394542e28.mp3","coat":"assets/english-3a/voice/79146712d8b2ee9a.mp3","@skirt":"assets/english-3a/voice/23901bc5f5cd0699.mp3","skirt":"assets/english-3a/voice/b65e132636de3810.mp3","@trousers":"assets/english-3a/voice/7af3c6dcebe5e27a.mp3","trousers":"assets/english-3a/voice/f8ecb049f10f97a1.mp3","@dress":"assets/english-3a/voice/91b4955df59c3b32.mp3","dress":"assets/english-3a/voice/1f7931910a79682a.mp3","@shirt":"assets/english-3a/voice/b9eb19f795e2a484.mp3","shirt":"assets/english-3a/voice/d58c6bca35c36b9d.mp3","@whose":"assets/english-3a/voice/957704ad4b016194.mp3","whose":"assets/english-3a/voice/9bff573eab0a18e9.mp3","@look":"assets/english-3a/voice/152b80cea82cf2b4.mp3","look":"assets/english-3a/voice/a26f72d7f0eeb14f.mp3","@sunglasses":"assets/english-3a/voice/f1faa296a442b5f9.mp3","sunglasses":"assets/english-3a/voice/54574707b286010e.mp3","@why":"assets/english-3a/voice/aaeedfaa79ab3019.mp3","why":"assets/english-3a/voice/ade36190828b04ce.mp3","@wear":"assets/english-3a/voice/8b862b0c8f9a1884.mp3","wear":"assets/english-3a/voice/aba86daf74beb171.mp3","@because":"assets/english-3a/voice/2be089628d1601a1.mp3","because":"assets/english-3a/voice/e6753380e80eefd7.mp3","@bright":"assets/english-3a/voice/1ece209c9c5629b5.mp3","bright":"assets/english-3a/voice/ac4dd9f4a0b5714a.mp3","@shoes":"assets/english-3a/voice/ede5f301d9f9a4f4.mp3","shoes":"assets/english-3a/voice/c8caa39092e3479d.mp3","@socks":"assets/english-3a/voice/51358a88b4308bf5.mp3","socks":"assets/english-3a/voice/ce6b4ba23742bcc0.mp3","H":"assets/english-3a/voice/967d41228d7a2eb7.mp3","T":"assets/english-3a/voice/ff66dd6856ef0296.mp3","B":"assets/english-3a/voice/c851fdab9bfe8ac0.mp3","Whose coat is this?":"assets/english-3a/voice/552b71c1e9a6f6b8.mp3","It's Ruby's coat.":"assets/english-3a/voice/2b449215edb21bcf.mp3","人名后面加撇号和字母 s，表示东西属于谁。开头的 It’s 是 It is 的缩写。":"assets/english-3a/voice/f2d3b33ea05b7193.mp3","Why do you wear sunglasses?":"assets/english-3a/voice/d43c50aeb55f91ac.mp3","Because the sun is bright.":"assets/english-3a/voice/9f1d155a92de1897.mp3","问原因用 why，回答时可以用 because 引出原因。":"assets/english-3a/voice/166f763607c1b138.mp3","Whose trousers are these?":"assets/english-3a/voice/b3f5c339dd9b094c.mp3","They're Coco's.":"assets/english-3a/voice/162baa3181d11808.mp3","长裤用复数 trousers。提问用 are these，回答用 They are。":"assets/english-3a/voice/e7c04c8b3a52e50d.mp3","How do I look in this dress?":"assets/english-3a/voice/110a56dd703f180c.mp3","You look lovely!":"assets/english-3a/voice/ac47503d50409af2.mp3","in 后面加衣服，表示穿着什么。look 后可以加描述外表的词。":"assets/english-3a/voice/93b162345b88f0a9.mp3","@cat":"assets/english-3a/voice/72f734f4aab31f76.mp3","panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","tiger":"assets/english-3a/voice/ff344404124f6056.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","I'm Coco.":"assets/english-3a/voice/b26577420bd73e4c.mp3","I'm Ruby.":"assets/english-3a/voice/c66f0e9bcb6efbcf.mp3","This is my friend Coco.":"assets/english-3a/voice/589232b79935bf33.mp3","This is my friend Ruby.":"assets/english-3a/voice/4c0cf3d5ff3ebabf.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","This is my father.":"assets/english-3a/voice/1988b3dc4cf3148a.mp3","This is my mother.":"assets/english-3a/voice/be6f3dc1819f1adf.mp3","This is my brother.":"assets/english-3a/voice/c1f33ca0af3e90c9.mp3","This is my sister.":"assets/english-3a/voice/020d3ed404236465.mp3","This is my grandpa.":"assets/english-3a/voice/ba6aea90de2646f1.mp3","This is my grandma.":"assets/english-3a/voice/ed693f2b7d527eac.mp3","I can sing.":"assets/english-3a/voice/2be8a2535b399622.mp3","I can dance.":"assets/english-3a/voice/3d1b237ac3a5bdf7.mp3","I can draw.":"assets/english-3a/voice/10a1301ef2af87b6.mp3","I can clean the table.":"assets/english-3a/voice/d2865e9960155f16.mp3","This is my family.":"assets/english-3a/voice/9591a90c015b825b.mp3","I love my family.":"assets/english-3a/voice/d825f577cef51a29.mp3","six thirty":"assets/english-3a/voice/cbba576a204c164c.mp3","seven twenty":"assets/english-3a/voice/bbc8d49d8e05c51a.mp3","eight fifteen":"assets/english-3a/voice/46cc13168546c146.mp3","nine thirty":"assets/english-3a/voice/9097ccf6b49f7d0d.mp3","twelve fifteen":"assets/english-3a/voice/79b4ef634fa5205d.mp3","five twenty":"assets/english-3a/voice/8df407a652612f39.mp3","six fifteen":"assets/english-3a/voice/8be399e80bc43dc8.mp3","seven thirty":"assets/english-3a/voice/965fa1df66db06c2.mp3","eight twenty":"assets/english-3a/voice/ca52ba070032cd35.mp3","globe":"assets/english-3a/voice/28de87608178a732.mp3","We use a globe in class.":"assets/english-3a/voice/6e280b0e46ce11d1.mp3","music":"assets/english-3a/voice/509dc6b0f1a92c34.mp3","Do you like music?":"assets/english-3a/voice/eec69ef102328b18.mp3","art":"assets/english-3a/voice/739b22a7d88cb54d.mp3","Art is my favourite subject.":"assets/english-3a/voice/d9bd4b3b0a93a8a8.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","Open your book, please.":"assets/english-3a/voice/6efe89f75de12d97.mp3","lamp":"assets/english-3a/voice/725dd42ebe3e854b.mp3","Turn off the lamp.":"assets/english-3a/voice/10b0a2998d1b3791.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","The bear is asleep.":"assets/english-3a/voice/52fea562091e9d65.mp3","I go to bed at nine.":"assets/english-3a/voice/4447f3deca55926b.mp3","The rabbit reads on Sundays.":"assets/english-3a/voice/85fb2f998f7f8c20.mp3","calendar":"assets/english-3a/voice/a13dbe0223639c9b.mp3","Let's check the calendar.":"assets/english-3a/voice/dfbe309235dd77c9.mp3","There are seven days in a week.":"assets/english-3a/voice/491e2f822649dacb.mp3","I read after school.":"assets/english-3a/voice/4bfa3b5c2e52a9a0.mp3","The panda likes sport.":"assets/english-3a/voice/0a592aeb76b62250.mp3","goal":"assets/english-3a/voice/f2e7dbd4781278c9.mp3","Kick the ball into the goal.":"assets/english-3a/voice/11ec76450cbc00da.mp3","I can play football.":"assets/english-3a/voice/d43619a4797f8930.mp3","Let's play basketball.":"assets/english-3a/voice/c8a7fdfa87c73c14.mp3","train":"assets/english-3a/voice/91fbe755758b7198.mp3","My toy train is red.":"assets/english-3a/voice/485dcd416e275da4.mp3","teddy bear":"assets/english-3a/voice/0e0c2112ed1f6154.mp3","This teddy bear has a big nose.":"assets/english-3a/voice/e1c8fd9ca288fea7.mp3","His robot has long arms.":"assets/english-3a/voice/44526f0cb46abb2a.mp3","blocks":"assets/english-3a/voice/9a3942a0eb550f7e.mp3","We can build a house with blocks.":"assets/english-3a/voice/1384aee41bbc55d1.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","The sun is behind a cloud.":"assets/english-3a/voice/196c56098ee7cd6d.mp3","I can hear the rain.":"assets/english-3a/voice/fa0348924b8eebbf.mp3","Take your umbrella.":"assets/english-3a/voice/4a98f551b319722c.mp3","The duck likes rainy days.":"assets/english-3a/voice/8f213222f5c0499a.mp3","The leaves turn red in autumn.":"assets/english-3a/voice/f0e635996f06606d.mp3","There is snow on the tree.":"assets/english-3a/voice/0bae53ed0d300dcb.mp3","snowman":"assets/english-3a/voice/bc3b709138c1718d.mp3","Let's make a snowman in winter.":"assets/english-3a/voice/c8d0d625a8bd6d3c.mp3","The flowers come out in spring.":"assets/english-3a/voice/d2f42b47cfb5c16d.mp3","hat":"assets/english-3a/voice/6de6df032679c167.mp3","Whose hat is this?":"assets/english-3a/voice/7580482e93394a09.mp3","She wears a red dress.":"assets/english-3a/voice/9962a94ab6726406.mp3","boots":"assets/english-3a/voice/9b0d2e6ed6ed8360.mp3","These boots are brown.":"assets/english-3a/voice/81aad77966f5e34d.mp3","scarf":"assets/english-3a/voice/b48bb64089773b40.mp3","I wear a scarf in winter.":"assets/english-3a/voice/97bff06404d859d2.mp3"};
const packs=["assets/english-3a/listen-4360a8f87e25599c.json","assets/english-3a/listen-301151c81b0c5f4a.json","assets/english-3a/listen-35a399c497047124.json","assets/english-3a/listen-f6b8f1d9455a02fb.json","assets/english-3a/listen-e30d163adce87290.json","assets/english-3a/listen-7eb2c611bd90690a.json","assets/english-3a/listen-22dda90ea42ca295.json","assets/english-3a/listen-793f9e390767970c.json"];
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
     const context=!bookInfo&&yilin&&unit===2?['你是可可，请肯定回答','你是小狐狸，请纠正对方']:!bookInfo&&yilin?['照片里是爷爷，怎么回答？','照片里是奶奶，怎么回答？']:null
     return choose(context?context[i]:bookInfo?'选出表示“'+cn+'”的回答':'听对话，选出合适的回答',q,q,[t,u.lines[(i+1)%u.lines.length][2],u.distract],qcn+' 可以回答“'+cn+'”')
   })
   const gaps=checks.map(([title,scene,a,b,c,tip])=>choose(title,scene,'',[a,b,c],tip))
   return [...replies,...listen,...gaps,...build]
 }
 const ls=shuffle(u.letters)
 if(bookInfo)return ls.flatMap(([l,w,c])=>[
   choose('听单词，补全缺少的字母',w.replace(l,'＿')+' · '+c,w,[l,...shuffle([...new Set([...ls.map(x=>x[0]),...'bpdtkgfvrlmn'])].filter(x=>x!==l)).slice(0,3)],w+' · '+c),
   spell([w,c])
 ])
 return ls.flatMap(([l,w,c])=>[
   choose('听字母，找出小写','',l.toUpperCase(),[l,...shuffle([...new Set([...ls.map(x=>x[0]),'b','d','p','q'])].filter(x=>x!==l)).slice(0,3)],l.toUpperCase()+' 和 '+l+' 是一对。'),
   choose('找出单词中缺少的字母',w.replace(l,'_')+' · '+c,w,[l,...shuffle([...new Set(w+'aeiou')].filter(x=>x!==l)).slice(0,3)],w+' · '+c)
 ]).concat(ls.map(([,w,c])=>spell([w,c])))
}
;
function post(g){
 const bag=shuffle(units[g.id].words)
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
function floaters(g){
 const bag=shuffle(units[g.id].words)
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
function speakProject(){
 const lines=[...view.querySelectorAll('.work section button.say')]
 function read(i){if(lines[i])say(lines[i].dataset.act.slice(4),lines[i],()=>read(i+1))}
 read(0)
}
;
const springBook=volume.grade==='三年级下册'
const journeyModes=springBook?[flight,memory,post,floaters,orchard,pictures,pictures,rainbow,storm]:[flight,clockGame,weekGame,pictures,memory,floaters,post,pictures,storm]
const picturesByWord={
 cow:'🐄',chicken:'🐓',sheep:'🐑',rabbit:'🐇',pig:'🐖',carrot:'🥕',duck:'🦆',
 elephant:'🐘',panda:'🐼',lion:'🦁',tiger:'🐯',monkey:'🐒',bear:'🐻',fish:'🐟',giraffe:'🦒',
 football:'⚽',basketball:'🏀','ping-pong':'🏓',run:'🏃',swim:'🏊',skate:'⛸️',
 dress:'👗',cap:'🧢',trousers:'👖',shirt:'👔',coat:'🧥',sunglasses:'🕶️',shoes:'👟',socks:'🧦'
}
function pictures(g){
 const hide=g.id===5||g.id===7
 const bag=shuffle(wordBank(units[g.id]).filter(([w])=>picturesByWord[w]))
 g.goal=g.hard?bag.length:6
 function deal(){
  const [w,c]=bag[g.hits]
  const options=shuffle([w,...shuffle(bag.filter(([k])=>k!==w)).slice(0,g.hard?5:3).map(([k])=>k)])
  g.field.innerHTML='<div class="picks">'+options.map(k=>'<button aria-label="'+k+'">'+picturesByWord[k]+'</button>').join('')+'</div>'
  const tiles=[...g.field.firstChild.children]
  function ask(){
   if(hide)tiles.forEach(t=>t.textContent='❔')
   cue(g,w,g.hard&&!state.mute?'听一听，在哪里？':'找到 '+w,hide?'凭记忆点开正确的问号。':'听发音，点中正确的图案。',w+' 是'+c+'。')
   g.help=()=>tiles[options.indexOf(w)].classList.add('beacon')
  }
  if(hide){
   cue(g,'','记住位置！','图案马上要藏起来了。','')
   g.freeze=g.hard?2.5:3
   g.after=ask
  }else ask()
  tiles.forEach((t,i)=>t.onclick=()=>{
   if(g.freeze||g.paused)return
   const k=options[i],ok=k===w
   t.textContent=picturesByWord[k]
   say(k)
   hit(g,ok,t,ok?w+' · '+c:'这是 '+k+'，再找一找。',ok?deal:ask,1)
  })
 }
 deal()
}
function clockGame(g){
 const times=shuffle([[6,30],[7,20],[8,15],[9,30],[12,15],[5,20],[6,15],[7,30],[8,20]])
 g.goal=g.hard?9:6
 function round(){
  const [h,m]=times[g.hits],word=['','','','','','five','six','seven','eight','nine','','','twelve'][h]+' '+({15:'fifteen',20:'twenty',30:'thirty'})[m]
  let hour=(h+11-Math.ceil(Math.random()*(g.hard?8:4)))%12+1,min=0
  g.field.innerHTML='<div class="clockGame"><div class="dial">'+range(12).map(i=>'<b style="left:'+(50+41*Math.sin(i*Math.PI/6))+'%;top:'+(50-41*Math.cos(i*Math.PI/6))+'%">'+(i||12)+'</b>').join('')+'<i></i><i></i></div><div class="knobs"><button>时 +1</button><button>分 +5</button><button>确定 ✓</button></div></div>'
  const [short,long]=g.field.querySelectorAll('i'),[hours,minutes,check]=g.field.querySelectorAll('button')
  function draw(){
   short.style.rotate=(hour*30+min/2)+'deg'
   long.style.rotate=min*6+'deg'
   if(!g.hard)check.textContent=hour+':'+String(min).padStart(2,'0')+' ✓'
  }
  hours.onclick=()=>{if(!g.freeze&&!g.paused){hour=hour%12+1;draw()}}
  minutes.onclick=()=>{if(!g.freeze&&!g.paused){min=(min+5)%60;draw()}}
  check.onclick=()=>{
   const ok=h===hour&&m===min
   hit(g,ok,check,ok?word:hour!==h?'看看短针。':'看看长针，每大格 5 分钟。',ok?round:()=>say(word))
  }
  draw()
  cue(g,word,g.hard&&!state.mute?'听时间拨钟':word,'调好短针和长针，再点 ✓。',h+' 点 '+m+' 分，长针指向 '+m/5+'。')
 }
 round()
}
function weekGame(g){
 const days='Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ')
 const bag=shuffle(range(7))
 g.goal=7
 function turn(){
  const base=bag[g.hits],delta=shuffle(g.hard?[2,3,-2,-3]:[1,-1])[0],target=(base+delta+7)%7
  const clue='今天是 '+days[base]+'，'+Math.abs(delta)+' 天'+(delta>0?'后':'前')+'呢？'
  g.field.innerHTML='<div class="wheel">'+days.map((w,i)=>'<button style="--a:'+i*360/7+'deg">'+w+'</button>').join('')+'<b>📅</b></div>'
  const keys=[...g.field.querySelectorAll('button')]
  keys[base].classList.add('today')
  g.help=()=>keys[target].classList.add('beacon')
  cue(g,days[base],clue,'顺时针往后数，逆时针往前数。',clue+' 是 '+days[target]+'。')
  keys.forEach((k,i)=>k.onclick=()=>{
   if(g.freeze||g.paused)return
   say(days[i])
   const ok=i===target
   if(ok)g.field.querySelector('.wheel b').animate([{rotate:'0deg'},{rotate:delta*360/7+'deg'}],{duration:460})
   hit(g,ok,k,ok?days[i]:'从蓝色的今天开始数。',ok?turn:null,1)
  })
 }
 turn()
}
// Children assemble a voiced scene from the four units in each project.
function projects(mode=0){
 const [title,task]=(springBook?[
  ['A good student','选台词，演一演准备文具、打扫教室、遵守规则和课间活动。'],
  ['My nature park','挑选公园里的水果、农场、动物和颜色，用对话当小导游。']
 ]:[
  ['My weekly plan','选出学科、作息、星期和运动对话，向同桌介绍一周生活。'],
  ['A puppet show','从玩具、天气、季节和服装中选台词，和伙伴轮流扮演角色。']
 ])[mode]
 const group=units.slice(mode*4,mode*4+4)
 const parts=group.map((u,i)=>{
  const n=i+4*mode,p=state.script?.[n]||0,[q,c,a,d]=u.lines[p]
  return '<section><strong>'+u.theme+'</strong><div class="cast">'+u.lines.map((_,j)=>btn('cast '+(10*n+j),'台词 '+(j+1),p===j?'active':'')).join('')+'</div>'+sayBtn(q,'🐰 '+q)+'<small>'+c+'</small>'+sayBtn(a,'🦊 '+a)+'<small>'+d+'</small></section>'
 })
 panel('创作工坊','<div class="work"><nav>'+['Project 1','Project 2'].map((t,i)=>btn('projects '+i,t,i===mode?'active':'')).join('')+'</nav><h3>'+title+'</h3><p>'+task+'</p>'+btn('speech',icon('play')+'听完整表演','cta')+parts.join('')+'</div>')
}
function pick(code){
 const n=Math.floor(code/10),top=view.scrollTop
 state.script=state.script||{}
 state.script[n]=code%10
 save()
 projects(Math.floor(n/4))
 view.scrollTop=top
 say(units[n].lines[code%10][0])
}
const parkActions={projects,cast:pick,speech:speakProject}
;
const bookInfo=typeof volume==='undefined'?null:volume
const yilin=typeof landmarks!=='undefined'
const totalUnits=units.length
const parkName=bookInfo?bookInfo.title:yilin?'英语星光乐园':'英语奇遇岛'
const titles=bookInfo?[...bookInfo.titles,'雷云大作战']:yilin?['问好飞行队','姓名小邮差','双兔捉迷藏','友谊热气球','家庭翻翻乐','亲情魔法树','生日水球炮','才艺节拍秀','雷云大作战']:['泡泡飞行队','家庭翻翻乐','森林大救援','丰收果园','彩虹魔法师','数字水球炮','雷云大作战']
const animals=['cat','dog','panda','lion','rabbit','monkey','elephant','tiger']
const partners=yilin?[8,4,6,9,10,11,5,7]:[8,4,6,9,10,11]
const petNames=['棉花糖','小奶糖','芝麻团','桃桃','蓝莓','小布丁','豆豆','金宝']
const rooms=bookInfo?bookInfo.rooms:yilin?[0,3,1,0,3,1,2,3,2]:[0,3,1,1,3,2,2]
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
  const modes=bookInfo?journeyModes:yilin?[flight,post,twins,floaters,memory,kin,castle,showtime,storm]:[flight,memory,forest,orchard,rainbow,castle,storm]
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
  const bag=shuffle(units[g.id].words)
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
  const words=shuffle(units[g.id].words.filter(([w])=>bookInfo||['mum','dad','sister','brother','grandma','grandpa','baby','uncle','aunt','cousin','family'].includes(w))).slice(0,g.goal)
  const order=shuffle(range(g.goal*2)),cards=order.map(n=>words[n%g.goal])
  g.field.innerHTML=`<div class="deck ${g.hard?'large':''}">${order.map((n,k)=>`<button class="flip open" aria-label="第 ${k+1} 张"><span class="front">${star()}</span><span class="face ${n<g.goal?'eng':''}">${cards[k][+(n>=g.goal)]}</span></button>`).join('')}</div>`
  const els=[...g.field.querySelectorAll('.flip')]
  let first=-1
  function hide(){
    els.forEach(e=>{if(!e.disabled)e.classList.remove('open')})
    first=-1
    cue(g,'','找出好搭档','每次翻两张牌，把英文和中文凑成一对。','点亮的两张牌是一对，记住位置！')
  }
  cue(g,'','快记住卡片！','先看一眼，等卡片翻过去。','')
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
const view=$('view'), key=bookInfo?bookInfo.key:yilin?'english-yilin-3a-1':'english-islands-1'
const stages=['单词寻宝','情景对话',bookInfo?'语音拼读':'字母魔法']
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
  <header><a class="pill catalogLink" href="index.html#english-yilin" aria-label="返回英语选课">${icon('back')}<span><span class="wideLabel">返回</span>选课</span></a><div class="brand"><h1>英语<span>${parkName.slice(2)}</span></h1><b>${yilin?'苏教译林版':'人教 PEP'} · ${bookInfo?.grade||'三年级上册'}</b></div>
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
    contents=`${explain(u.task)}<div class="words">${cards.map(([w,cn])=>sayBtn(w,`<b>${w}</b><small>${cn}</small>`,'word '+('red orange blue green yellow pink white black brown purple'.split(' ').includes(w)?'color '+w:''))).join('')}</div>`
  }else if(s===1){
    contents=`<div class="dialogues">${u.lines.map(([q,qcn,a,acn,t],k)=>`<article>${btn('dialogue '+k,icon('play')+'连听对话','duet')}${sayBtn(q,`<b>${q}</b><small>${qcn}</small>`,'line')}${sayBtn(a,`<b>${a}</b><small>${acn}</small>`,'line reply')}${explain(t)}</article>`).join('')}</div>`
  }else{
    contents=`${u.phonics?explain(u.phonics):'<p class="tip">先听字母，再点单词，留意彩色字母的发音。</p>'}<div class="letters">${u.letters.map(([l,w,cn])=>`<div>${sayBtn(l.toUpperCase(),l.toUpperCase()+l,'letter')}${sayBtn(w,`<b>${w.replace(l,'<em>'+l+'</em>')}</b><small>${cn}</small>`,'word')}</div>`).join('')}</div><p class="tip">${bookInfo?'跟读单词，再试着拼一拼。':'伸出手指，在空中写一写这组字母。'}${!bookInfo&&i===totalUnits-1?'注意 x 在 fox 的末尾。':''}</p>`
  }
  panel(`Unit ${i+1} · ${u.theme}`,`<div class="study">
  <aside><div class="picture" style="${scenery(u)}"></div>
  ${sayBtn(u.title)}<small>课本第 ${startPage}–${startPage+(yilin?7:11)} 页</small><p>${u.mission}</p>
  ${btn('play '+i,icon('play')+'玩'+titles[i],'light')}</aside>
  <div class="chapter"><nav>${stages.map((t,k)=>btn('stage '+k,(earned(i,k)?star():k+1+' ')+t,k===s?'active':'')).join('')}</nav>
  ${typeof fieldNotes==='undefined'?'':`<details class="fieldNotes"><summary>知识要点 · ${fieldNotes[i][0]}</summary>${fieldNotes[i].slice(1).map(t=>'<p>'+t+'</p>').join('')}</details>`}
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
})({"map":"assets/english-3a/map-92bc03e12d58ccc1.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})