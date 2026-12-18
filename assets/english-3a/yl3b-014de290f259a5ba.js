const checks=[
 [['指着手里的尺子问','What’s ___?','this','these','those','一把尺子在手里，用 this。these 和 those 都表示多个。'],
  ['找出书包里的物品','It’s ___ long ruler.','a','an','two','long 的第一个音是辅音，一把长尺说 a long ruler。'],
  ['把钢笔放进书包','___ the pen in your schoolbag.','Put','What','Long','用动作词 Put 开头发出指令，in 表示放在里面。'],
  ['听辨开头的音','哪个词和 pen 开头的音相同？','pencil','book','rubber','pen 和 pencil 都从双唇送气开始。']],
 [['大家一起扫地','Let’s ___ the floor.','sweep','sweeps','sweeping','Let’s 后接动作原形。'],
  ['窗户开着，外面刮大风','Please ___ the window.','close','sweep','keep','close 表示关上，sweep 表示清扫。'],
  ['擦完桌子后想让它保持干净','Keep the desk ___.','clean','dirty','chair','keep 后面先放物品，再说要保持的状态。'],
  ['寻找藏在词尾的声音','哪个词结尾的音和 keep 开头一样？','look','good','sweep','look 结尾和 keep 开头都是 k 的音。']],
 [['安静阅读区','___ talk here, please.',"Don't","I'm","Let's",'禁止做某事用 Don’t 加动作。'],
  ['上课铃响了才进教室','I’m ___ for class.','late','sit','talk','be late for class 表示上课迟到。'],
  ['图书馆里礼貌拒绝糖果','Would you like a sweet?','No, thanks.','Yes, please.','Me too!','No 表示拒绝，thanks 感谢对方的好意。'],
  ['老师请大家看黑板','Look ___ the blackboard.','at','out of','down','look at 表示看某个东西，look out of 表示朝外看。']],
 [['想知道纸飞机在哪里','___ is my paper plane?','Where','Who','How old','Where 问地点，Who 问人，How old 问年龄。'],
  ['小鸭藏在树后被挡住了','The duck is ___ the tree.','behind','on','in front of','behind 表示在后面，in front of 表示在前面。'],
  ['课后去画画','I draw ___ class.','after','under','behind','after class 说的是时间，表示课后。'],
  ['树旁边有一把椅子','The chair is ___ the tree.','by','over','from','by 在这里表示在旁边。']],
 [['一只苹果和一根香蕉','I have ___ apple and ___ banana.','an / a','a / an','an / an','apple 以元音音素开头，banana 以辅音音素开头。'],
  ['问伙伴喜不喜欢葡萄','___ you like grapes?','Do','Are','Is','like 表示喜欢，问对方的喜好用 Do you like。'],
  ['形容这些芒果','The mangoes are yellow. ___ are sweet.','They','It','He','多个芒果用 they 指代。'],
  ['想问对方呢','I like apples. What ___ you?','about','at','for','用 What about you 让对方也说说自己喜欢什么。']],
 [['指着脚边的小猪们','What ___ these?','are','is','am','these 表示多个，要和 are 做搭档。'],
  ['远处是三只绵羊','Those are three ___.','sheep','sheeps','a sheep','sheep 的单数和复数形式一样。'],
  ['确认这些是胡萝卜','Are these carrots?','Yes, they are.','Yes, it is.','No, they aren’t.','these 指多个，肯定回答用 Yes, they are.'],
  ['请求伙伴帮忙搬东西','Please help ___ move the box.','me','I','my','help 后面接 me，表示帮我。']],
 [['动物园里不要投喂','Don’t feed ___.','them','they','their','动物们是被投喂的对象，用 them。'],
  ['大象的特征','An elephant ___ a long nose.','has','have','are','一头大象是第三人称单数，表达它有用 has。'],
  ['不喜欢老虎','Do you like tigers?','No, I don’t.','No, I’m not.','Yes, I do.','用 Do 提问，否定回答用 don’t。'],
  ['两只聪明的猴子','I can see two ___.','monkeys','monkey','monkeies','monkey 的 y 前面是元音字母 e，直接加 s。']],
 [['想知道气球是什么颜色','What ___ is the balloon?','colour','animal','fruit','询问颜色时连起来说 What colour。'],
  ['挑一个橙色气球','I want ___ orange balloon.','an','a','two','orange 开头是元音音素，用 an。'],
  ['询问颜色时的语调','哪一句的句尾通常向上扬？','Is it blue?','What colour is it?','It’s blue.','可以用 Yes 或 No 回答的问句通常用升调。'],
  ['选择正确的描述顺序','一只黑白相间的熊猫','a black and white panda','a panda black and white','black a white panda','描述颜色的词放在动物名之前，两种颜色用 and 连接。']]
]
const units=[
['文具小铺','School things','整理学习用品',
'school学校 thing物品 pen钢笔 pencil铅笔 ruler直尺 book书 rubber橡皮 schoolbag书包 pencil_case铅笔盒 put放置 that那个 again再一次 guess猜 long长的 need需要 this这个 Good_idea好主意','p:pen钢笔 p:pencil铅笔 b:book书 b:schoolbag书包',
'打开书包。把文具一件件拿出来，指着近处和远处的物品，用英语猜一猜。',
'念 pen 和 book 时都要先闭上嘴唇。念 pen 的开头有气流冲出来，念 book 的开头喉咙会振动。',
["What's this, Ruby?",'露比，这是什么？',"It's my new pencil case.",'这是我的新铅笔盒。','指着手里的东西用 this。回答时可以用 it 代替这个东西。'],
["What's that by the book?",'书旁边那个是什么？',"It's a long ruler.",'那是一把长尺。','指稍远的东西用 that。描述长短时，把 long 放在 ruler 前面。'],
['What do you need for school?','上学你需要什么？','I need a pen and a rubber.','我需要一支钢笔和一块橡皮。','用 I need 说出需要的东西。数一数，两样东西前面都加了 a。'],
['Is that your pencil?','那是你的铅笔吗？',"No, my pencil is in my schoolbag.",'不是，我的铅笔在书包里。','问对方的铅笔用 your，回答自己的铅笔用 my。'],
'Good night!',
['帮露比收文具','把钢笔放进铅笔盒',['Put the pen in the pencil case.','Put the ruler in the schoolbag.','Put the pencil in the book.'],'pen 是钢笔，pencil case 是铅笔盒。']],
['清洁小队','Clean our classroom','分工打扫教室',
'our我们的 classroom教室 blackboard黑板 chair椅子 window窗户 close关上 open打开 put_away收好 sweep打扫 floor地板 desk课桌 dirty脏的 let让 us我们 keep保持 clean干净的 All_right好的 Me_too我也是','k:keep保持 k:look看 g:good好的 g:girl女孩',
'教室里有哪些地方需要清理？试着用英语请伙伴帮忙，完成后记得说谢谢。',
'听 look 结尾和 good 开头。两个音都用舌后部发出，念 good 的开头时，喉咙会振动。',
['Please open the window, Coco.','可可，请把窗户打开。','All right, Ruby.','好的，露比。','请别人做事可以把 please 放在开头，也可以放在结尾。'],
['The floor is dirty.','地板脏了。',"Let's sweep it together.",'我们一起扫地吧。','邀请大家一起做事，用 Let’s 加动作。这里的 it 指前面说的地板。'],
['Can you clean the blackboard?','你能擦黑板吗？','Yes, I can help.','能，我能帮忙。','clean 放在物品前可以表示打扫。说物品很干净，就用 is clean。'],
['My desk is clean now.','我的课桌现在干净了。',"Great! Let's keep it clean.",'太好了！我们让它保持干净吧。','keep it clean 就是让它一直保持干净。用完文具记得收起来。'],
'Happy birthday!',
['打扫结束了','请把书收好',['Put away your books, please.','Clean the floor, please.','Open your books, please.'],'put away 表示收起来。']],
['规则哨站','School rules','遵守校园规则',
'rule规则 library图书馆 run跑 eat吃 talk说话 shout大喊 Mrs夫人 late迟到的 look_out_of向外看 sit_down坐下 on在上面 quiet安静的 fun有趣的 follow遵守 sweet糖果 look_at看 would_you_like你想要吗','t:talk说话 t:best最好的 d:do做 d:desk课桌',
'从教室走到图书馆。观察标牌，告诉伙伴哪里可以说话，哪里要保持安静。',
'念 talk 和 desk 的开头，舌尖先抵住上牙后面的凸起处。念 talk 时轻轻送气，念 desk 时喉咙会振动。',
['Can I run here?','我可以在这里跑吗？',"No, don't run in the library.",'不行，不要在图书馆里跑。','劝别人不要做某件事，用 Don’t 加动作。'],
["Please don't shout, Ruby.",'露比，请不要大喊。',"Sorry. I'll be quiet.",'对不起。我会保持安静。','不小心打扰别人，先道歉，再告诉对方你会怎么做。'],
['Would you like a sweet?','你想吃颗糖吗？',"No, thanks. We can't eat here.",'不用，谢谢。我们不能在这里吃东西。','礼貌拒绝可以说 No, thanks. 接着再解释原因。'],
["I'm sorry I'm late.",'对不起，我迟到了。',"That's all right. Sit down, please.",'没关系。请坐。','别人道歉时，用 That’s all right 表示没关系。注意和 All right 的区别。'],
'Nice to meet you!',
['老师正在讲课','提醒同桌别往窗外看',["Don't look out of the window.","Don't sit down.","Don't look at the teacher."],'look out of 表示朝外看。']],
['课间花园','Have fun after class','描述物品位置',
'have_fun玩得开心 after_class课后 under在下面 behind在后面 by在旁边 tree树 flower花 break_time课间休息 plane飞机 where在哪里 play玩 far远的 very很 find找到 outside在外面 ready准备好的 go出发 over结束 nice美好的 beautiful美丽的 student学生 from来自 of关于 garden花园 Art_Club美术社团 butterfly蝴蝶 duck鸭子','f:fun乐趣 f:find找到 v:very很 v:over结束',
'把纸飞机藏在身边的一个地方，让同伴问一问，再用英语说出它的位置。',
'轻轻用上牙碰下唇，吹出气流，试着念 find。保持嘴形，让喉咙也振动，就能念出 very 的开头。',
["Where's my paper plane?",'我的纸飞机在哪里？',"It's under your chair.",'它在你的椅子下面。','问一个东西在哪里，用 Where’s 开头。under 表示在下面。'],
['Is the duck by the tree?','鸭子在树旁吗？',"No, it's behind the tree.",'不，它在树后面。','by 是在旁边，behind 是在后面。想一想，树会不会把鸭子挡住？'],
['What do you do after class?','你课后做什么？','I draw flowers in the garden.','我在花园里画花。','先说做什么，再说在哪里。in the garden 表示在花园里。'],
['Can you find the butterfly?','你能找到那只蝴蝶吗？',"Yes, it's on a flower.",'能，它在一朵花上。','on 表示在表面上。把花换成书，试试说它在一本书上。'],
'Good morning!',
['下课了','邀请伙伴到外面玩',["Let's play outside.","Let's clean the window.","Let's sit down."],'outside 是在外面，play 是玩。']],
['水果工坊','Fruit','分享喜欢的水果',
'fruit水果 banana香蕉 grape葡萄 orange橙子 mango芒果 apple苹果 share分享 like喜欢 sweet甜的 they它们 an一个 make制作 salad沙拉 together一起 good有益的 What_about_you你呢','m:mango芒果 m:make制作 n:nice美好的 n:many许多',
'做一份想象中的水果沙拉。问问同伴爱吃什么，选好水果，一起分享吧。',
'念 mango 开头时双唇合上，念 nice 开头时张开嘴唇，舌尖靠上。两个音都让气流从鼻子出来。',
['Do you like grapes?','你喜欢葡萄吗？',"Yes, I do. They're sweet.",'我喜欢。它们很甜。','问喜好用 Do you like。说喜欢一类可数的水果，通常用复数。'],
['What fruit do you like?','你喜欢什么水果？','I like apples. What about you?','我喜欢苹果。你呢？','想让伙伴也回答同一个问题，就接着问 What about you?'],
["Let's make a fruit salad.",'我们做一份水果沙拉吧。','Good idea! I have an orange.','好主意！我有一个橙子。','orange 的第一个音是元音，所以一个橙子用 an orange。'],
['Would you like a banana?','你想要一根香蕉吗？',"Yes, please. Let's share it.",'好的，谢谢。我们分着吃吧。','接受好意用 Yes, please. 香蕉只有一根，后面就用 it。'],
'Sit down, please.',
['水果篮里有两种水果','听说伙伴喜欢芒果和葡萄',['I like mangoes and grapes.','I like apples and bananas.','I like oranges and mangoes.'],'芒果和葡萄中间用 and 连接。']],
['快乐农场','On the farm','辨认农场动植物',
'farm农场 cow奶牛 chicken鸡 sheep绵羊 rabbit兔子 pig猪 carrot胡萝卜 welcome_to欢迎来到 home家 help帮助 these这些 those那些 cute可爱的 move移动 big大的 small小的','r:rabbit兔子 r:red红色的 r:carrot胡萝卜 r:run跑',
'站在农场门口，先看看脚边的小动物，再指指远处的菜地。试着分清这些和那些。',
'念 rabbit 的开头，嘴唇稍稍向前，舌尖轻轻抬起，不碰上面。再找一找 carrot 中间相似的声音。',
['What are these, Coco?','可可，这些是什么？',"They're baby pigs.",'它们是小猪。','指身边多个东西用 these。回答它们是什么，用 They’re 加复数。'],
['Are those cows?','那些是奶牛吗？',"No, they're sheep.",'不是，它们是绵羊。','指远处多个用 those。一只绵羊和一群绵羊，英语都用 sheep。'],
['Can you help me move this carrot?','你能帮我搬这根胡萝卜吗？',"Sure! It's very big.",'当然！它真大。','请别人帮忙做事，用 help me 加动作。this 后面是一根胡萝卜。'],
['Welcome to our farm!','欢迎来到我们的农场！','Thank you. These rabbits are cute!','谢谢。这些兔子真可爱！','欢迎别人到某个地方，可以说 Welcome to 再加地点。'],
'Goodbye!',
['农场小导游','指着远处的一群鸡介绍',['Those are chickens.','These are pigs.','That is a chicken.'],'远处用 those，一群鸡用 chickens。']],
['动物乐园','Animals','介绍动物特征',
'animal动物 lion狮子 bear熊 monkey猴子 tiger老虎 panda大熊猫 elephant大象 high_five击掌 fish鱼 lunchtime午饭时间 go去 zoo动物园 feed喂养 see看见 tail尾巴 large巨大的','l:like喜欢 l:lion狮子 l:large巨大的 l:little小小的',
'做一张动物卡。介绍你喜欢的动物，说说它的样子和食物，再提醒大家遵守动物园规则。',
'念 lion 开头时，舌尖抵住上牙后面的凸起处，让气流从舌头两边出来。再试一试 like 和 little。',
['Do you like tigers?','你喜欢老虎吗？',"No, I don't. I like bears.",'我不喜欢。我喜欢熊。','不喜欢时可以说 No, I don’t. 再告诉对方自己喜欢什么。'],
['Why do you like elephants?','你为什么喜欢大象？',"They're big and clever.",'它们又大又聪明。','问原因用 Why。回答时用 and 把两个特点连起来。'],
['What can you see at the zoo?','你在动物园能看到什么？','I can see a monkey with a long tail.','我能看到一只长尾巴的猴子。','说小动物有什么特点，可以用 with 接上特征，比如一条长尾巴。'],
['Can we feed the pandas?','我们可以喂大熊猫吗？',"No, please don't feed them.",'不可以，请不要喂它们。','前面提到好几只熊猫，放在 feed 后面可以用 them 代替。'],
'Good night!',
['动物卡上的线索','我爱吃鱼，也会爬树，冬天常躲进洞里睡大觉。',['I am a bear.','I am a rabbit.','I am an elephant.'],'三种动物里，熊会爬树，有些熊还会冬眠。']],
['彩虹画室','Colours','描述物品的颜色',
'colour颜色 red红色的 yellow黄色的 blue蓝色的 orange橙色的 pink粉色的 green绿色的 brown棕色的 black黑色的 white白色的 buy买 balloon气球 sure当然可以 chameleon变色龙 little小小的 How_come怎么回事','b:blue蓝色的 g:green绿色的 p:pink粉色的 r:red红色的',
'画一座彩色的自然公园。选一种动物或一朵花，问问同伴看到了什么颜色。',
'听 Is it red? 结尾的声音通常往上扬。再听 What colour is it? 结尾通常往下落。模仿时用手画出高低变化。',
['What colour is your balloon?','你的气球是什么颜色的？',"It's pink and white.",'它是粉白相间的。','问一个物品的颜色用 What colour is。两种颜色之间用 and。'],
['Is it red?','它是红色的吗？',"No, it's brown.",'不是，是棕色的。','只要回答是或不是的问题，句尾通常上扬。说出答案时语调落下来。'],
['Can I buy a blue balloon?','我可以买一个蓝色的气球吗？','Sure. Here you are.','当然。给你。','说什么颜色的物品，先说颜色，再说物品。'],
['What colour is it?','它是什么颜色的？',"It's green now!",'它现在是绿色的了！','问具体颜色时，句尾语调通常下降。变色龙换了颜色，加上 now 表示现在。'],
'Goodbye!',
['公园里的变色龙','它在一片绿叶上，身体变成了绿色。',["It's green.","It's orange.","It's yellow."],'green 是绿色，orange 是橙色。']]
].map(([name,title,theme,words,letters,task,phonics,a,b,c,d,distract,special],i)=>{
 const pairs=s=>s.split(' ').map(t=>t.replaceAll('_',' ').match(/^([a-zA-Z :]+)(.+)$/).slice(1))
 return {name,title,theme,checks:checks[i],words:pairs(words),letters:pairs(letters).map(([w,cn])=>[w[0],w.slice(2),cn]),task,phonics,lines:[a,b,c,d],distract,special,mission:'学会'+theme}
})
const fieldNotes=[
 ['书包里的小秘密','手边的单件物品用 this，远处的用 that。What’s 是 What is 的缩写。','pen 指钢笔，pencil 指铅笔。pencil 和 case 放在一起就成了铅笔盒。','请伙伴闭上眼睛摸一件文具，猜对后说说上学还需要什么。'],
 ['值日分工表','扫地说 sweep the floor，擦黑板说 clean the blackboard。','Let’s 是 Let us 的缩写。想邀请别人一起劳动，可以说 Let’s clean our classroom.','和同伴各选一项任务，用 please 分配工作，再交换角色。'],
 ['画一张规则牌','Shh! 是提醒大家安静的“嘘”。在动作前面加 Don’t 就能表示不要做。Run! 是跑起来，Don’t run! 是不要跑。','别人提出请求时，可以回答 All right. 别人道歉时可以回答 That’s all right.','给图书馆和教室各画一张规则牌，用英语解释它们的意思。'],
 ['做个好学生','by 在旁边，behind 在后面，under 在下面，on 在上面。问单件物品的位置可以用 Where is，缩写成 Where’s。','课间休息是 break time。Class is over. 表示下课了，after class 则表示课后。','综合任务一：设计一张校园生活卡，写上需要的文具、值日工作、一条规则和一项课后活动。'],
 ['自选水果沙拉','一个苹果是 an apple，两个苹果是 two apples。芒果的复数可以写成 mangoes。','sweet 在这里表示甜的，a sweet 却是一颗糖。Fruit is good for us. 表示水果对我们有好处。','统计两位朋友各喜欢什么水果，画出你们想一起做的沙拉。'],
 ['近处和远处','指一个用 this 或 that，指多个用 these 或 those。近处一组是 this 和 these，远处一组是 that 和 those。','问一只用 Is this a rabbit? 问一群用 Are these rabbits? 回答时分别用 it 和 they。','把动物卡片分成远近两组，和伙伴拿一张、拿多张，轮流提问。'],
 ['制作动物名片','一个动物用 It is 或 It has，看见多个用 They are 或 They have。形容样子用 is 或 are，说有什么用 has 或 have。','like monkeys 表示喜欢猴子。monkey 变复数直接加 s，两个词的末尾分别读得慢一点。','画上动物的外形，写出它喜欢的食物，用英语给伙伴介绍它。'],
 ['我的自然公园','问物品的颜色用 What colour is it? 猜具体颜色用 Is it green? 一问一猜，留意两次结尾的语调。','orange 可以是水果，也可以是颜色。an orange 是一个橙子，an orange balloon 是一个橙色的气球。','综合任务二：画一座自然公园，标出水果、动物和它们的位置。请伙伴根据你说的颜色找到它们。']
]
;
const volume={"title": "英语春日农场", "grade": "三年级下册", "icon": "🌱", "key": "english-yl3b-1", "titles": ["文具飞行队", "清洁翻翻乐", "规则小邮差", "课间热气球", "水果接力赛", "农场捉迷藏", "动物猜猜看", "彩虹调色师"], "rooms": [0, 3, 3, 0, 1, 1, 1, 0, 2]}
const landmarks=[
[0, 65, [175, 168, "pencil", "铅笔", "Is this your pencil?", "这是你的铅笔吗？"], [265, 160, "book", "书", "I have a red book.", "我有一本红色的书。"], [345, 188, "ruler", "尺子", "Where is my ruler?", "我的尺子在哪里？"], [235, 285, "schoolbag", "书包", "My schoolbag is blue.", "我的书包是蓝色的。"]],
[400, 65, [514, 197, "globe", "地球仪", "Look at the globe.", "看这个地球仪。"], [665, 222, "blackboard", "黑板", "Let's clean the blackboard.", "我们来擦黑板吧。"], [593, 286, "panda", "熊猫", "The panda is busy.", "熊猫正忙着呢。"], [704, 312, "bucket", "水桶", "Bring me the bucket, please.", "请把水桶拿给我。"]],
[817, 65, [1045, 120, "bell", "铃铛", "Listen to the bell.", "听铃声。"], [936, 253, "window", "窗户", "Open the window, please.", "请打开窗户。"], [1055, 274, "rabbit", "兔子", "Don't run, little rabbit!", "小兔子，不要跑！"], [1162, 300, "flower", "花", "Don't pick the flowers.", "不要摘花。"]],
[1212, 65, [1330, 238, "slide", "滑梯", "Let's go down the slide.", "我们来滑滑梯吧。"], [1458, 237, "dog", "狗", "The dog can run.", "小狗会跑。"], [1558, 258, "swing", "秋千", "I like the swing.", "我喜欢秋千。"], [1412, 330, "ball", "球", "Let's play ball.", "我们来玩球吧。"]],
[0, 440, [224, 487, "apple", "苹果", "An apple for you.", "给你一个苹果。"], [127, 630, "banana", "香蕉", "Can I have a banana?", "我能吃根香蕉吗？"], [214, 660, "orange", "橙子", "I'd like an orange.", "我想要一个橙子。"], [321, 619, "watermelon", "西瓜", "What a big watermelon!", "好大的西瓜呀！"]],
[400, 440, [590, 514, "barn", "谷仓", "The barn is red.", "谷仓是红色的。"], [543, 660, "cow", "奶牛", "Is that a cow?", "那是一头奶牛吗？"], [659, 688, "pig", "猪", "The pig is pink.", "小猪是粉色的。"], [746, 695, "duck", "鸭子", "I see a duck.", "我看见一只鸭子。"]],
[817, 440, [955, 523, "giraffe", "长颈鹿", "The giraffe is tall.", "长颈鹿个子高。"], [1138, 511, "monkey", "猴子", "Can the monkey climb?", "猴子会爬吗？"], [994, 651, "elephant", "大象", "The elephant is big.", "大象很大。"], [1176, 641, "lion", "狮子", "Look at the lion!", "看那头狮子！"]],
[1212, 440, [1442, 508, "rainbow", "彩虹", "How many colours can you see?", "你能看见几种颜色？"], [1344, 578, "cloud", "云", "The cloud is white.", "云是白色的。"], [1396, 610, "red", "红色的", "Red and yellow make orange.", "红色和黄色调出橙色。"], [1550, 610, "brush", "画笔", "I can paint with a brush.", "我能用画笔画画。"]]
]
units.forEach((u,i)=>{
 const [x,y,...finds]=landmarks[i]
 u.crop=[x,y,460]
 u.finds=finds
 u.pos=[[13,38,62,87][i%4],i<4?40:81]
})
;
const voices={"School things":"assets/english-3a/voice/62e18a24dbcdc330.mp3","打开书包。把文具一件件拿出来，指着近处和远处的物品，用英语猜一猜。":"assets/english-3a/voice/b25ad3c34386e09a.mp3","念 pen 和 book 时都要先闭上嘴唇。念 pen 的开头有气流冲出来，念 book 的开头喉咙会振动。":"assets/english-3a/voice/74eab9f7cab7cba9.mp3","Good night!":"assets/english-3a/voice/e710fffe5f50c6f1.mp3","@school":"assets/english-3a/voice/6c21af00a18dc98c.mp3","school":"assets/english-3a/voice/cf27ce039a8cb4ed.mp3","@thing":"assets/english-3a/voice/c4ab7f9fd3e2af98.mp3","thing":"assets/english-3a/voice/0b4ac3d6a4835be7.mp3","@pen":"assets/english-3a/voice/2857d5fdd9137f00.mp3","pen":"assets/english-3a/voice/e0bc87edb336a910.mp3","@pencil":"assets/english-3a/voice/8c9347132c8efa84.mp3","pencil":"assets/english-3a/voice/ada2a89b2b1c3cc9.mp3","@ruler":"assets/english-3a/voice/d3502d0938e0ccce.mp3","ruler":"assets/english-3a/voice/33e02187854440db.mp3","@book":"assets/english-3a/voice/2283582af28bb086.mp3","book":"assets/english-3a/voice/336cf593a67f01d6.mp3","@rubber":"assets/english-3a/voice/80ea2b9be29eea41.mp3","rubber":"assets/english-3a/voice/f56ead2ba451e2cb.mp3","@schoolbag":"assets/english-3a/voice/fb2bfe12c62c0d79.mp3","schoolbag":"assets/english-3a/voice/e99bfdd0c47bdae4.mp3","@pencil case":"assets/english-3a/voice/98a2bda22c28699c.mp3","pencil case":"assets/english-3a/voice/50d7b38b9a669e6f.mp3","@put":"assets/english-3a/voice/7f4634b42c688d32.mp3","put":"assets/english-3a/voice/22399dc1d6cde335.mp3","@that":"assets/english-3a/voice/801cd83d853eb586.mp3","that":"assets/english-3a/voice/ed6963a00cd50150.mp3","@again":"assets/english-3a/voice/55cad191baac59cb.mp3","again":"assets/english-3a/voice/8ac7db011a864441.mp3","@guess":"assets/english-3a/voice/1df0b7cee83f1a8e.mp3","guess":"assets/english-3a/voice/66834ae6dfa83d76.mp3","@long":"assets/english-3a/voice/d651cede3fcc06ce.mp3","long":"assets/english-3a/voice/3e0e94de6de36173.mp3","@need":"assets/english-3a/voice/e9ea1651525ce6cf.mp3","need":"assets/english-3a/voice/7b2a70b3431106fd.mp3","@this":"assets/english-3a/voice/b350832ae3aafc73.mp3","this":"assets/english-3a/voice/063640c93905b656.mp3","@Good idea":"assets/english-3a/voice/3672c06b5a6545a3.mp3","Good idea":"assets/english-3a/voice/454afa2ff09a4aae.mp3","P":"assets/english-3a/voice/8da7084fbb38f0ff.mp3","B":"assets/english-3a/voice/c851fdab9bfe8ac0.mp3","What's this, Ruby?":"assets/english-3a/voice/9103f379e015375a.mp3","It's my new pencil case.":"assets/english-3a/voice/00142781c676de3f.mp3","指着手里的东西用 this。回答时可以用 it 代替这个东西。":"assets/english-3a/voice/0ae067fa09074875.mp3","What's that by the book?":"assets/english-3a/voice/b8f9a2d35b18b291.mp3","It's a long ruler.":"assets/english-3a/voice/2423dc7139a52fe5.mp3","指稍远的东西用 that。描述长短时，把 long 放在 ruler 前面。":"assets/english-3a/voice/bbf56a76a010e579.mp3","What do you need for school?":"assets/english-3a/voice/c114cd8e51247feb.mp3","I need a pen and a rubber.":"assets/english-3a/voice/abda866665c57010.mp3","用 I need 说出需要的东西。数一数，两样东西前面都加了 a。":"assets/english-3a/voice/ae5da8a60ad05893.mp3","Is that your pencil?":"assets/english-3a/voice/3ffc6867179936cb.mp3","No, my pencil is in my schoolbag.":"assets/english-3a/voice/2501074c758a5e75.mp3","问对方的铅笔用 your，回答自己的铅笔用 my。":"assets/english-3a/voice/5d8a2eb52a8f92cf.mp3","Clean our classroom":"assets/english-3a/voice/1b721a304bd347a1.mp3","教室里有哪些地方需要清理？试着用英语请伙伴帮忙，完成后记得说谢谢。":"assets/english-3a/voice/e1755389cfcbe393.mp3","听 look 结尾和 good 开头。两个音都用舌后部发出，念 good 的开头时，喉咙会振动。":"assets/english-3a/voice/05107c090e01687f.mp3","Happy birthday!":"assets/english-3a/voice/8362230e59c88d9e.mp3","@our":"assets/english-3a/voice/4450492c29831f43.mp3","our":"assets/english-3a/voice/72ee6fe51a505f78.mp3","@classroom":"assets/english-3a/voice/b1b6e7e6ecb357e5.mp3","classroom":"assets/english-3a/voice/785b0ee1778caed7.mp3","@blackboard":"assets/english-3a/voice/391348436cd22faf.mp3","blackboard":"assets/english-3a/voice/a611e5e7a75ab086.mp3","@chair":"assets/english-3a/voice/629afeda92e335cf.mp3","chair":"assets/english-3a/voice/de2701cbd0626647.mp3","@window":"assets/english-3a/voice/0b18ee52c3b15b89.mp3","window":"assets/english-3a/voice/1f99ffbf768f3a6f.mp3","@close":"assets/english-3a/voice/e8a1d6fe365fc1c3.mp3","close":"assets/english-3a/voice/00f32620e9118adc.mp3","@open":"assets/english-3a/voice/4dafe7b386ede88d.mp3","open":"assets/english-3a/voice/884a44d027b2b051.mp3","@put away":"assets/english-3a/voice/47cc06c2ae0a0d51.mp3","put away":"assets/english-3a/voice/87f0ed76953c13a8.mp3","@sweep":"assets/english-3a/voice/c85fc87bb143e1d1.mp3","sweep":"assets/english-3a/voice/ef8a18edd1ae9b14.mp3","@floor":"assets/english-3a/voice/6ef10bed58ada859.mp3","floor":"assets/english-3a/voice/fa1f183d3ee7bca1.mp3","@desk":"assets/english-3a/voice/edcb25272d68b3bd.mp3","desk":"assets/english-3a/voice/4ed1d5846210e094.mp3","@dirty":"assets/english-3a/voice/f9cf1495f53794bd.mp3","dirty":"assets/english-3a/voice/e01ab24820a3bd47.mp3","@let":"assets/english-3a/voice/c3a6c0f8eaafd483.mp3","let":"assets/english-3a/voice/cdecc2f8e14947ab.mp3","@us":"assets/english-3a/voice/6540d0d987b57bb4.mp3","us":"assets/english-3a/voice/d8f31fa38fdc70a0.mp3","@keep":"assets/english-3a/voice/a771637cf95cffa9.mp3","keep":"assets/english-3a/voice/e37f03e967258c27.mp3","@clean":"assets/english-3a/voice/0c5d27579801e3c8.mp3","clean":"assets/english-3a/voice/ff5aeafa9e24d586.mp3","@All right":"assets/english-3a/voice/4f49f3e8fcecbec8.mp3","All right":"assets/english-3a/voice/5df6ef3dcd6bee37.mp3","@Me too":"assets/english-3a/voice/690ce8925b9750fe.mp3","Me too":"assets/english-3a/voice/fdfcd469b834e0c4.mp3","K":"assets/english-3a/voice/8afb01bffb2c0080.mp3","look":"assets/english-3a/voice/a26f72d7f0eeb14f.mp3","G":"assets/english-3a/voice/051b6b19155dd610.mp3","good":"assets/english-3a/voice/5a41395ac3a731ba.mp3","girl":"assets/english-3a/voice/365f6224b4945cd9.mp3","Please open the window, Coco.":"assets/english-3a/voice/7ebef1a567d63412.mp3","All right, Ruby.":"assets/english-3a/voice/bf5cd2a4da2c18f8.mp3","请别人做事可以把 please 放在开头，也可以放在结尾。":"assets/english-3a/voice/ee2396f3e7481efb.mp3","The floor is dirty.":"assets/english-3a/voice/0eb9d2e188fdba50.mp3","Let's sweep it together.":"assets/english-3a/voice/a51fa9900f2aed02.mp3","邀请大家一起做事，用 Let’s 加动作。这里的 it 指前面说的地板。":"assets/english-3a/voice/b983eb9adaafadf6.mp3","Can you clean the blackboard?":"assets/english-3a/voice/8bc5077f636e5420.mp3","Yes, I can help.":"assets/english-3a/voice/f0b0edf54033a772.mp3","clean 放在物品前可以表示打扫。说物品很干净，就用 is clean。":"assets/english-3a/voice/0ba14f177236899f.mp3","My desk is clean now.":"assets/english-3a/voice/0406b7b9337884cd.mp3","Great! Let's keep it clean.":"assets/english-3a/voice/2aa6fb0861f3dea8.mp3","keep it clean 就是让它一直保持干净。用完文具记得收起来。":"assets/english-3a/voice/999c0563fe593670.mp3","School rules":"assets/english-3a/voice/e0c3dfdf7bafe2f5.mp3","从教室走到图书馆。观察标牌，告诉伙伴哪里可以说话，哪里要保持安静。":"assets/english-3a/voice/7f7d73e68ba38015.mp3","念 talk 和 desk 的开头，舌尖先抵住上牙后面的凸起处。念 talk 时轻轻送气，念 desk 时喉咙会振动。":"assets/english-3a/voice/a66d8e294c22ccfc.mp3","Nice to meet you!":"assets/english-3a/voice/760b835d95911a20.mp3","@rule":"assets/english-3a/voice/f73bc88aa7b88b23.mp3","rule":"assets/english-3a/voice/4c1650a2da39822b.mp3","@library":"assets/english-3a/voice/f9bbfd523408fae3.mp3","library":"assets/english-3a/voice/a72d3dc0c9ee25c5.mp3","@run":"assets/english-3a/voice/6eafa6d4fee393ef.mp3","run":"assets/english-3a/voice/2876782977290137.mp3","@eat":"assets/english-3a/voice/532971c808a235b3.mp3","eat":"assets/english-3a/voice/5c2ea463516870ca.mp3","@talk":"assets/english-3a/voice/cf7ed5328d67749b.mp3","talk":"assets/english-3a/voice/78b06708a127567f.mp3","@shout":"assets/english-3a/voice/94e76424f8da8a59.mp3","shout":"assets/english-3a/voice/b5ea06e9b095a1d6.mp3","@Mrs":"assets/english-3a/voice/4fdf87619dd170bf.mp3","Mrs":"assets/english-3a/voice/c2c64e0ab9964f89.mp3","@late":"assets/english-3a/voice/d7d695b40b4fb8f6.mp3","late":"assets/english-3a/voice/d70dff863e434ce7.mp3","@look out of":"assets/english-3a/voice/94afadf3e43a7a24.mp3","look out of":"assets/english-3a/voice/01b00cdaf6797e6e.mp3","@sit down":"assets/english-3a/voice/22b8307a43e1c2b4.mp3","sit down":"assets/english-3a/voice/8faed0f9331fcf0d.mp3","@on":"assets/english-3a/voice/15b11d7138563247.mp3","on":"assets/english-3a/voice/a94ae67846bfa4d3.mp3","@quiet":"assets/english-3a/voice/fa4b5bf870ccb10f.mp3","quiet":"assets/english-3a/voice/d7e10d19974858f2.mp3","@fun":"assets/english-3a/voice/7ae3b8b7f9a2b9b1.mp3","fun":"assets/english-3a/voice/0a60b57c08fe2cca.mp3","@follow":"assets/english-3a/voice/36dec6830437e8d4.mp3","follow":"assets/english-3a/voice/c4b2079821676907.mp3","@sweet":"assets/english-3a/voice/02fa8e5628a7b17c.mp3","sweet":"assets/english-3a/voice/53bd3a4806bfbdc0.mp3","@look at":"assets/english-3a/voice/9f212e4b1fdcc706.mp3","look at":"assets/english-3a/voice/e3c2f0da5aa80ab3.mp3","@would you like":"assets/english-3a/voice/7cc504cf2355215b.mp3","would you like":"assets/english-3a/voice/070bd8581df0212e.mp3","T":"assets/english-3a/voice/ff66dd6856ef0296.mp3","best":"assets/english-3a/voice/32a390034586ef70.mp3","D":"assets/english-3a/voice/3d1cd28a4dd23b66.mp3","do":"assets/english-3a/voice/6a237f741eff357a.mp3","Can I run here?":"assets/english-3a/voice/6c2b5b93d4446898.mp3","No, don't run in the library.":"assets/english-3a/voice/575653e31bba2113.mp3","劝别人不要做某件事，用 Don’t 加动作。":"assets/english-3a/voice/2e1d44576cccb720.mp3","Please don't shout, Ruby.":"assets/english-3a/voice/fbec19a051522abb.mp3","Sorry. I'll be quiet.":"assets/english-3a/voice/3b860892ef0ff85e.mp3","不小心打扰别人，先道歉，再告诉对方你会怎么做。":"assets/english-3a/voice/c5e9d26b19855e86.mp3","Would you like a sweet?":"assets/english-3a/voice/6e0b3e5a032e339a.mp3","No, thanks. We can't eat here.":"assets/english-3a/voice/3292537bf39f7835.mp3","礼貌拒绝可以说 No, thanks. 接着再解释原因。":"assets/english-3a/voice/3bb7a6f572dec838.mp3","I'm sorry I'm late.":"assets/english-3a/voice/31df100f5a3515f5.mp3","That's all right. Sit down, please.":"assets/english-3a/voice/f0d3afcb10ea9254.mp3","别人道歉时，用 That’s all right 表示没关系。注意和 All right 的区别。":"assets/english-3a/voice/9e1fdaa72f765c3c.mp3","Have fun after class":"assets/english-3a/voice/ee8b478db7ed1b1f.mp3","把纸飞机藏在身边的一个地方，让同伴问一问，再用英语说出它的位置。":"assets/english-3a/voice/3a26f596648a3a9b.mp3","轻轻用上牙碰下唇，吹出气流，试着念 find。保持嘴形，让喉咙也振动，就能念出 very 的开头。":"assets/english-3a/voice/8981c1f11c9abc80.mp3","Good morning!":"assets/english-3a/voice/0bc26f79b0931e9f.mp3","@have fun":"assets/english-3a/voice/a15c3e57cf57d8e4.mp3","have fun":"assets/english-3a/voice/b80cfa25d7402548.mp3","@after class":"assets/english-3a/voice/f9000a843d8449cc.mp3","after class":"assets/english-3a/voice/ca63c842febd931e.mp3","@under":"assets/english-3a/voice/9993c52daca5f98e.mp3","under":"assets/english-3a/voice/c4c3c88ab4e5e9d3.mp3","@behind":"assets/english-3a/voice/9e23bb172f6d9c33.mp3","behind":"assets/english-3a/voice/48998857594a7841.mp3","@by":"assets/english-3a/voice/99ecf0130ccf1214.mp3","by":"assets/english-3a/voice/17adbe918b57c454.mp3","@tree":"assets/english-3a/voice/a677105e0a519fce.mp3","tree":"assets/english-3a/voice/edfa72b766db3394.mp3","@flower":"assets/english-3a/voice/044757d9fa30e8f4.mp3","flower":"assets/english-3a/voice/d689cc1e93bd4cd2.mp3","@break time":"assets/english-3a/voice/4a041877ff889b75.mp3","break time":"assets/english-3a/voice/e29b0bdb66096bb1.mp3","@plane":"assets/english-3a/voice/ba539341730df9c0.mp3","plane":"assets/english-3a/voice/6c2f655a06ffc7af.mp3","@where":"assets/english-3a/voice/5673aec0df6302a0.mp3","where":"assets/english-3a/voice/b300bf25df2e4b66.mp3","@play":"assets/english-3a/voice/0e620e0fa95aa9d9.mp3","play":"assets/english-3a/voice/1b7c8dbe0755a4cc.mp3","@far":"assets/english-3a/voice/cf74109f7ad006b5.mp3","far":"assets/english-3a/voice/0f24474abee7a4c3.mp3","@very":"assets/english-3a/voice/354ce437b3d3da7d.mp3","very":"assets/english-3a/voice/fe6b9edf2f86794c.mp3","@find":"assets/english-3a/voice/89399066f59fd7a3.mp3","find":"assets/english-3a/voice/1246357d2338a2fe.mp3","@outside":"assets/english-3a/voice/b6d6e9dabc003a72.mp3","outside":"assets/english-3a/voice/e93c303976c9c081.mp3","@ready":"assets/english-3a/voice/fc91ad2fd64d584f.mp3","ready":"assets/english-3a/voice/bd2dd62e5c5dc3ee.mp3","@go":"assets/english-3a/voice/6ece73478c26def7.mp3","go":"assets/english-3a/voice/4bad44851dbb7884.mp3","@over":"assets/english-3a/voice/6df31f77187e90aa.mp3","over":"assets/english-3a/voice/77dc07b57310c913.mp3","@nice":"assets/english-3a/voice/604d3939739d10da.mp3","nice":"assets/english-3a/voice/3f7eaa17aee4ac10.mp3","@beautiful":"assets/english-3a/voice/ad095c9d81aacdc0.mp3","beautiful":"assets/english-3a/voice/ce19ed6283f3dba3.mp3","@student":"assets/english-3a/voice/f856501183c40e3a.mp3","student":"assets/english-3a/voice/f60f13b4a0507908.mp3","@from":"assets/english-3a/voice/9905734cae5df2f6.mp3","from":"assets/english-3a/voice/8a64bcf833cd9be2.mp3","@of":"assets/english-3a/voice/73bc7b0be38d62a9.mp3","of":"assets/english-3a/voice/3d8d861bf2d5cc48.mp3","@garden":"assets/english-3a/voice/8cb139f7d9f3ada7.mp3","garden":"assets/english-3a/voice/9ba293ef613d1a78.mp3","@Art Club":"assets/english-3a/voice/54a60676b75f939a.mp3","Art Club":"assets/english-3a/voice/965c03bf29132aca.mp3","@butterfly":"assets/english-3a/voice/9fc71afe6e91bb39.mp3","butterfly":"assets/english-3a/voice/84d2a55776c63138.mp3","@duck":"assets/english-3a/voice/93dbcefec956c58c.mp3","duck":"assets/english-3a/voice/227679302b76de1a.mp3","F":"assets/english-3a/voice/e812355bdeaca745.mp3","V":"assets/english-3a/voice/127a6554fdd530a1.mp3","Where's my paper plane?":"assets/english-3a/voice/f8d6b3d4781fa461.mp3","It's under your chair.":"assets/english-3a/voice/dd0da32a6675b9bc.mp3","问一个东西在哪里，用 Where’s 开头。under 表示在下面。":"assets/english-3a/voice/7296f189aa147dba.mp3","Is the duck by the tree?":"assets/english-3a/voice/97beae6f2feb84b1.mp3","No, it's behind the tree.":"assets/english-3a/voice/296ba8671c55e1e6.mp3","by 是在旁边，behind 是在后面。想一想，树会不会把鸭子挡住？":"assets/english-3a/voice/cb283ce31af11fa0.mp3","What do you do after class?":"assets/english-3a/voice/1ff142cefa74db80.mp3","I draw flowers in the garden.":"assets/english-3a/voice/b07f2e8b8ec1bfdd.mp3","先说做什么，再说在哪里。in the garden 表示在花园里。":"assets/english-3a/voice/a1715f3f7d766ec0.mp3","Can you find the butterfly?":"assets/english-3a/voice/c1262ebeed3113bd.mp3","Yes, it's on a flower.":"assets/english-3a/voice/2f017a1b90a06722.mp3","on 表示在表面上。把花换成书，试试说它在一本书上。":"assets/english-3a/voice/b584d70799d0c915.mp3","Fruit":"assets/english-3a/voice/3a86d4d62fb823ab.mp3","做一份想象中的水果沙拉。问问同伴爱吃什么，选好水果，一起分享吧。":"assets/english-3a/voice/e1a57bd13df89983.mp3","念 mango 开头时双唇合上，念 nice 开头时张开嘴唇，舌尖靠上。两个音都让气流从鼻子出来。":"assets/english-3a/voice/7efb066f2591f539.mp3","Sit down, please.":"assets/english-3a/voice/1e12e0f256eb866c.mp3","@fruit":"assets/english-3a/voice/6c32cd79eb11c56b.mp3","fruit":"assets/english-3a/voice/32d868341eb446c3.mp3","@banana":"assets/english-3a/voice/eb4cd608245352f2.mp3","banana":"assets/english-3a/voice/7a45bdc86fc19c41.mp3","@grape":"assets/english-3a/voice/590824dc33198b18.mp3","grape":"assets/english-3a/voice/542b045e0351088a.mp3","@orange":"assets/english-3a/voice/2cbbf6c9ac683c0b.mp3","orange":"assets/english-3a/voice/7837de4bd98c60da.mp3","@mango":"assets/english-3a/voice/983c12582e94a15e.mp3","mango":"assets/english-3a/voice/220aa8c143781db6.mp3","@apple":"assets/english-3a/voice/7f65d1ad73ca03ed.mp3","apple":"assets/english-3a/voice/bba43833a9c81f03.mp3","@share":"assets/english-3a/voice/b27f67430fa38777.mp3","share":"assets/english-3a/voice/9e63c3f53c2e7756.mp3","@like":"assets/english-3a/voice/fd985fbf79209cb9.mp3","like":"assets/english-3a/voice/7d6fb01b2f956cab.mp3","@they":"assets/english-3a/voice/db7efd21bf371a62.mp3","they":"assets/english-3a/voice/dec961ead145253f.mp3","@an":"assets/english-3a/voice/0cfd9f8a83966a61.mp3","an":"assets/english-3a/voice/b3aece3fdae4bb0d.mp3","@make":"assets/english-3a/voice/a202fa3e72f8f3a7.mp3","make":"assets/english-3a/voice/12afe39047324dff.mp3","@salad":"assets/english-3a/voice/d436aba16b38f88f.mp3","salad":"assets/english-3a/voice/fcc0568cf726fd0e.mp3","@together":"assets/english-3a/voice/be0bae494dbcef6b.mp3","together":"assets/english-3a/voice/5c7448a4b754f3e0.mp3","@good":"assets/english-3a/voice/08a451d850208c72.mp3","@What about you":"assets/english-3a/voice/41bd4960f9965c91.mp3","What about you":"assets/english-3a/voice/7600ba237ced62ac.mp3","M":"assets/english-3a/voice/37580f0a427ed902.mp3","N":"assets/english-3a/voice/5e0bdcbd4af1836d.mp3","many":"assets/english-3a/voice/54f7c870a045ab9e.mp3","Do you like grapes?":"assets/english-3a/voice/8c56ece7c5bc9cb4.mp3","Yes, I do. They're sweet.":"assets/english-3a/voice/1e774628cdd5006d.mp3","问喜好用 Do you like。说喜欢一类可数的水果，通常用复数。":"assets/english-3a/voice/f980809f98c9f571.mp3","What fruit do you like?":"assets/english-3a/voice/2c22b10ebef9fdde.mp3","I like apples. What about you?":"assets/english-3a/voice/53477d96d1c60544.mp3","想让伙伴也回答同一个问题，就接着问 What about you?":"assets/english-3a/voice/88fbcbfc5a5011cd.mp3","Let's make a fruit salad.":"assets/english-3a/voice/05f475f3f6b26753.mp3","Good idea! I have an orange.":"assets/english-3a/voice/89e6d44032e85253.mp3","orange 的第一个音是元音，所以一个橙子用 an orange。":"assets/english-3a/voice/1f353cfdaa0187fc.mp3","Would you like a banana?":"assets/english-3a/voice/be159462a1b9c5c7.mp3","Yes, please. Let's share it.":"assets/english-3a/voice/5052640b7c6b20cb.mp3","接受好意用 Yes, please. 香蕉只有一根，后面就用 it。":"assets/english-3a/voice/ae0a714bd2df55e9.mp3","On the farm":"assets/english-3a/voice/71db97f09b016ca4.mp3","站在农场门口，先看看脚边的小动物，再指指远处的菜地。试着分清这些和那些。":"assets/english-3a/voice/b4e3e24485052d41.mp3","念 rabbit 的开头，嘴唇稍稍向前，舌尖轻轻抬起，不碰上面。再找一找 carrot 中间相似的声音。":"assets/english-3a/voice/14b6f8fa913fa3fc.mp3","Goodbye!":"assets/english-3a/voice/f059f12f4f78b32c.mp3","@farm":"assets/english-3a/voice/99dfd2bbc8ddbb7d.mp3","farm":"assets/english-3a/voice/cb5a13462a794335.mp3","@cow":"assets/english-3a/voice/2e24c24639702dce.mp3","cow":"assets/english-3a/voice/8177749436103196.mp3","@chicken":"assets/english-3a/voice/fd32a19781d5c153.mp3","chicken":"assets/english-3a/voice/4eabebb28dc6cfb2.mp3","@sheep":"assets/english-3a/voice/516fc24b278cada6.mp3","sheep":"assets/english-3a/voice/6d9102411ec726c2.mp3","@rabbit":"assets/english-3a/voice/4555eb4e65be7010.mp3","rabbit":"assets/english-3a/voice/420142e715df3427.mp3","@pig":"assets/english-3a/voice/4074dcc80e0a4e56.mp3","pig":"assets/english-3a/voice/233809f36c369baa.mp3","@carrot":"assets/english-3a/voice/16babd20185fa131.mp3","carrot":"assets/english-3a/voice/a3f28f3788dbc689.mp3","@welcome to":"assets/english-3a/voice/2ae9f65fea8e1f94.mp3","welcome to":"assets/english-3a/voice/35ea7dcf2c6e214d.mp3","@home":"assets/english-3a/voice/fe3f02f8b052cb9a.mp3","home":"assets/english-3a/voice/72ac74c45824e55d.mp3","@help":"assets/english-3a/voice/9eba07f1302ab339.mp3","help":"assets/english-3a/voice/70ebebe44351dd78.mp3","@these":"assets/english-3a/voice/97c8480601266eaf.mp3","these":"assets/english-3a/voice/57c90cd7531baf26.mp3","@those":"assets/english-3a/voice/67f050def53b93e1.mp3","those":"assets/english-3a/voice/89b3675ca1794943.mp3","@cute":"assets/english-3a/voice/94f5e281a8872c18.mp3","cute":"assets/english-3a/voice/322c3287be5c97e9.mp3","@move":"assets/english-3a/voice/7b3b378e41eedb93.mp3","move":"assets/english-3a/voice/5b7076d858ce0f2a.mp3","@big":"assets/english-3a/voice/bfd2298ef735a86f.mp3","big":"assets/english-3a/voice/7a7f303339686a1e.mp3","@small":"assets/english-3a/voice/12f89d4b4bf6c8d8.mp3","small":"assets/english-3a/voice/af3b5a9fcd254e71.mp3","R":"assets/english-3a/voice/db96bb855a36c795.mp3","red":"assets/english-3a/voice/99c7598a5bda4829.mp3","What are these, Coco?":"assets/english-3a/voice/01fcee5fc30d0202.mp3","They're baby pigs.":"assets/english-3a/voice/c168d8b9b87f265f.mp3","指身边多个东西用 these。回答它们是什么，用 They’re 加复数。":"assets/english-3a/voice/cc902f68fb2761e5.mp3","Are those cows?":"assets/english-3a/voice/91d573fad8f265be.mp3","No, they're sheep.":"assets/english-3a/voice/68723ed008606189.mp3","指远处多个用 those。一只绵羊和一群绵羊，英语都用 sheep。":"assets/english-3a/voice/e41bad1257927588.mp3","Can you help me move this carrot?":"assets/english-3a/voice/f53c10cab470cf14.mp3","Sure! It's very big.":"assets/english-3a/voice/0d52864cf220b7d8.mp3","请别人帮忙做事，用 help me 加动作。this 后面是一根胡萝卜。":"assets/english-3a/voice/92fa9c6f55f40cf3.mp3","Welcome to our farm!":"assets/english-3a/voice/ac9fd5fef942c03e.mp3","Thank you. These rabbits are cute!":"assets/english-3a/voice/f87e3751e75bc18f.mp3","欢迎别人到某个地方，可以说 Welcome to 再加地点。":"assets/english-3a/voice/ab8b18541079b5fd.mp3","Animals":"assets/english-3a/voice/3ae8a64fb4715a3b.mp3","做一张动物卡。介绍你喜欢的动物，说说它的样子和食物，再提醒大家遵守动物园规则。":"assets/english-3a/voice/749091178dda0854.mp3","念 lion 开头时，舌尖抵住上牙后面的凸起处，让气流从舌头两边出来。再试一试 like 和 little。":"assets/english-3a/voice/7fe2c3c9bd2251c4.mp3","@animal":"assets/english-3a/voice/fa52f8149118482e.mp3","animal":"assets/english-3a/voice/cec163d07566e23d.mp3","@lion":"assets/english-3a/voice/f6cdeb1bc793596a.mp3","lion":"assets/english-3a/voice/b41ecaae5d223c84.mp3","@bear":"assets/english-3a/voice/88c4858590a47647.mp3","bear":"assets/english-3a/voice/416f053e540c672d.mp3","@monkey":"assets/english-3a/voice/60c18f275c0b23aa.mp3","monkey":"assets/english-3a/voice/7ac5c33b0cdedc63.mp3","@tiger":"assets/english-3a/voice/ff344404124f6056.mp3","tiger":"assets/english-3a/voice/3e4b2fd2565742b9.mp3","@panda":"assets/english-3a/voice/46f8fbf9f80a435e.mp3","panda":"assets/english-3a/voice/3bc296d424c52774.mp3","@elephant":"assets/english-3a/voice/6d73f3e009cd2959.mp3","elephant":"assets/english-3a/voice/a7407cfa47b7bff3.mp3","@high five":"assets/english-3a/voice/711b61d0cdf7a2f4.mp3","high five":"assets/english-3a/voice/38db0414e0214ada.mp3","@fish":"assets/english-3a/voice/e48faf3374dac4c5.mp3","fish":"assets/english-3a/voice/d547f61bed08ce65.mp3","@lunchtime":"assets/english-3a/voice/2255b04f31aa5fee.mp3","lunchtime":"assets/english-3a/voice/de79fa8517a40830.mp3","@zoo":"assets/english-3a/voice/a288a9fa96aac3bf.mp3","zoo":"assets/english-3a/voice/a61ad08831269e90.mp3","@feed":"assets/english-3a/voice/5d2021a4d24a043a.mp3","feed":"assets/english-3a/voice/ab5348703dc4a9a0.mp3","@see":"assets/english-3a/voice/00adc486c9b2c4e9.mp3","see":"assets/english-3a/voice/a583692ccce7399a.mp3","@tail":"assets/english-3a/voice/40f0f38509a1f6cf.mp3","tail":"assets/english-3a/voice/5cdb9c8b347742a3.mp3","@large":"assets/english-3a/voice/184a27ecdcfef234.mp3","large":"assets/english-3a/voice/1e9593bb11368978.mp3","L":"assets/english-3a/voice/32b04040a1766ebc.mp3","little":"assets/english-3a/voice/caf5102a36c02960.mp3","Do you like tigers?":"assets/english-3a/voice/7a08f0f121e287e1.mp3","No, I don't. I like bears.":"assets/english-3a/voice/7d970b7bc9355943.mp3","不喜欢时可以说 No, I don’t. 再告诉对方自己喜欢什么。":"assets/english-3a/voice/833f7625ad11137a.mp3","Why do you like elephants?":"assets/english-3a/voice/60b5e24e45ac9432.mp3","They're big and clever.":"assets/english-3a/voice/a68fa9b35ea2cf82.mp3","问原因用 Why。回答时用 and 把两个特点连起来。":"assets/english-3a/voice/a7f700a51457cf92.mp3","What can you see at the zoo?":"assets/english-3a/voice/e005ff3598be2182.mp3","I can see a monkey with a long tail.":"assets/english-3a/voice/1ee93b95e722103d.mp3","说小动物有什么特点，可以用 with 接上特征，比如一条长尾巴。":"assets/english-3a/voice/4e6f73c1dde84752.mp3","Can we feed the pandas?":"assets/english-3a/voice/24917f5a8d1f5280.mp3","No, please don't feed them.":"assets/english-3a/voice/5fbd89ab7a777ce7.mp3","前面提到好几只熊猫，放在 feed 后面可以用 them 代替。":"assets/english-3a/voice/3dd2cb91bf1d3ef8.mp3","Colours":"assets/english-3a/voice/5f361edf2907027a.mp3","画一座彩色的自然公园。选一种动物或一朵花，问问同伴看到了什么颜色。":"assets/english-3a/voice/ed5a3b3aed948faa.mp3","听 Is it red? 结尾的声音通常往上扬。再听 What colour is it? 结尾通常往下落。模仿时用手画出高低变化。":"assets/english-3a/voice/c14e8371f127557d.mp3","@colour":"assets/english-3a/voice/f1a9ef2aa176d2fd.mp3","colour":"assets/english-3a/voice/a85869f1a169faa8.mp3","@red":"assets/english-3a/voice/9b9931fb6eeb18df.mp3","@yellow":"assets/english-3a/voice/af3807923bd3f370.mp3","yellow":"assets/english-3a/voice/a951c66cf288ed28.mp3","@blue":"assets/english-3a/voice/534f644b15421562.mp3","blue":"assets/english-3a/voice/617d291c84930dc8.mp3","@pink":"assets/english-3a/voice/943021ff82836834.mp3","pink":"assets/english-3a/voice/3094a505a64f964d.mp3","@green":"assets/english-3a/voice/9b1e9932a6fbc9a7.mp3","green":"assets/english-3a/voice/a0dcfcefdca8cb60.mp3","@brown":"assets/english-3a/voice/619f403278989329.mp3","brown":"assets/english-3a/voice/3c1c10e042cc1b7e.mp3","@black":"assets/english-3a/voice/26e66c2602e5aa33.mp3","black":"assets/english-3a/voice/19b227430e8cf750.mp3","@white":"assets/english-3a/voice/7a7420979ae63bcf.mp3","white":"assets/english-3a/voice/cdb869e9c7b318d6.mp3","@buy":"assets/english-3a/voice/1243277d6338b4f5.mp3","buy":"assets/english-3a/voice/df12f3d4ccc3c72d.mp3","@balloon":"assets/english-3a/voice/432a4b8c3d101aef.mp3","balloon":"assets/english-3a/voice/cde5cd80dcd601c4.mp3","@sure":"assets/english-3a/voice/9b4d40dd837ae3e2.mp3","sure":"assets/english-3a/voice/6c111225634670d3.mp3","@chameleon":"assets/english-3a/voice/19825299524d5da6.mp3","chameleon":"assets/english-3a/voice/a541d8b454131bad.mp3","@little":"assets/english-3a/voice/a364c1dce85943eb.mp3","@How come":"assets/english-3a/voice/fde9d49c603676fc.mp3","How come":"assets/english-3a/voice/9c9f38110346bfa1.mp3","What colour is your balloon?":"assets/english-3a/voice/92b3423c5edaef88.mp3","It's pink and white.":"assets/english-3a/voice/d35780354e27bd96.mp3","问一个物品的颜色用 What colour is。两种颜色之间用 and。":"assets/english-3a/voice/26fadfd61bd5d82f.mp3","Is it red?":"assets/english-3a/voice/985d1159340a263d.mp3","No, it's brown.":"assets/english-3a/voice/051459ddbceb9aa8.mp3","只要回答是或不是的问题，句尾通常上扬。说出答案时语调落下来。":"assets/english-3a/voice/cdc82974b022847a.mp3","Can I buy a blue balloon?":"assets/english-3a/voice/cd523a3fc791ab92.mp3","Sure. Here you are.":"assets/english-3a/voice/5d22748a279d8504.mp3","说什么颜色的物品，先说颜色，再说物品。":"assets/english-3a/voice/c7197781a211095f.mp3","What colour is it?":"assets/english-3a/voice/c475551f3f00efed.mp3","It's green now!":"assets/english-3a/voice/e88064837593cfe4.mp3","问具体颜色时，句尾语调通常下降。变色龙换了颜色，加上 now 表示现在。":"assets/english-3a/voice/167900e666d0d61e.mp3","Wow! You did it!":"assets/english-3a/voice/11f9fde4b6a5fa12.mp3","Great job!":"assets/english-3a/voice/a605e47ca7221a49.mp3","Fantastic!":"assets/english-3a/voice/6df37252cced827f.mp3","Well done!":"assets/english-3a/voice/4692d38f61ac6ad1.mp3","Amazing!":"assets/english-3a/voice/af42ee4304ec8749.mp3","Let's play!":"assets/english-3a/voice/4be8213d62ca5984.mp3","You did it!":"assets/english-3a/voice/378c37d5e9ab94e4.mp3","Nice work!":"assets/english-3a/voice/732c6cff0cabb6de.mp3","We did it!":"assets/english-3a/voice/47650f01ed0b1b11.mp3","Good job!":"assets/english-3a/voice/d7ee116cfdf29d62.mp3","Try again!":"assets/english-3a/voice/773157c8bdb41737.mp3","cat":"assets/english-3a/voice/ee4cf60015677051.mp3","dog":"assets/english-3a/voice/91b2ea5e9777abdd.mp3","sun":"assets/english-3a/voice/9aef096a8c1cccbb.mp3","water":"assets/english-3a/voice/beb6787d38b674fd.mp3","purple":"assets/english-3a/voice/146fb1c4bbc486f3.mp3","Is this your pencil?":"assets/english-3a/voice/5d0f8b85517866d9.mp3","I have a red book.":"assets/english-3a/voice/5c33e61db75aa519.mp3","Where is my ruler?":"assets/english-3a/voice/1ce7419cc8866397.mp3","My schoolbag is blue.":"assets/english-3a/voice/7288183ad0d06163.mp3","globe":"assets/english-3a/voice/28de87608178a732.mp3","Look at the globe.":"assets/english-3a/voice/8dd363ae4a11955a.mp3","Let's clean the blackboard.":"assets/english-3a/voice/bd0222c1fb8de594.mp3","The panda is busy.":"assets/english-3a/voice/0d2765fde31d72c8.mp3","bucket":"assets/english-3a/voice/26ac8ccc0d117efe.mp3","Bring me the bucket, please.":"assets/english-3a/voice/8b9267aa1d112c39.mp3","bell":"assets/english-3a/voice/63339cd86e02fda1.mp3","Listen to the bell.":"assets/english-3a/voice/745831575f7704ae.mp3","Open the window, please.":"assets/english-3a/voice/8287b2aba6785b69.mp3","Don't run, little rabbit!":"assets/english-3a/voice/df7ee5638e96ed63.mp3","Don't pick the flowers.":"assets/english-3a/voice/32b90ec77d0686a2.mp3","slide":"assets/english-3a/voice/24bb780acdf32314.mp3","Let's go down the slide.":"assets/english-3a/voice/2fed4b7c63b10cdd.mp3","The dog can run.":"assets/english-3a/voice/b211123f6480522e.mp3","swing":"assets/english-3a/voice/652c2fd8ec59be70.mp3","I like the swing.":"assets/english-3a/voice/2a52c51e438a7762.mp3","ball":"assets/english-3a/voice/ac2810c95f492283.mp3","Let's play ball.":"assets/english-3a/voice/80c07034e27893b7.mp3","An apple for you.":"assets/english-3a/voice/6997cd215b232fa2.mp3","Can I have a banana?":"assets/english-3a/voice/2d2aa37dd153cba5.mp3","I'd like an orange.":"assets/english-3a/voice/db650390d936a000.mp3","watermelon":"assets/english-3a/voice/11fa021977351098.mp3","What a big watermelon!":"assets/english-3a/voice/603f9401f8f0f463.mp3","barn":"assets/english-3a/voice/bf8a3b0aa88d8916.mp3","The barn is red.":"assets/english-3a/voice/dfffbf90ec4a231f.mp3","Is that a cow?":"assets/english-3a/voice/81d952fb3f9a96a6.mp3","The pig is pink.":"assets/english-3a/voice/0197c7191cd34dc6.mp3","I see a duck.":"assets/english-3a/voice/cf7c69b85d20f9ed.mp3","giraffe":"assets/english-3a/voice/d5e0103ef7f8d009.mp3","The giraffe is tall.":"assets/english-3a/voice/53e07d73a176bcdd.mp3","Can the monkey climb?":"assets/english-3a/voice/9fe413594629be4d.mp3","The elephant is big.":"assets/english-3a/voice/eb0089d421166f4c.mp3","Look at the lion!":"assets/english-3a/voice/1f5741e38602a03d.mp3","rainbow":"assets/english-3a/voice/20584472f2fc98f2.mp3","How many colours can you see?":"assets/english-3a/voice/6f4e577d67b78b81.mp3","cloud":"assets/english-3a/voice/ad80f3bbba967190.mp3","The cloud is white.":"assets/english-3a/voice/10861301900868ca.mp3","Red and yellow make orange.":"assets/english-3a/voice/8297bbecfacb0f03.mp3","brush":"assets/english-3a/voice/a236a52f2e1cc28c.mp3","I can paint with a brush.":"assets/english-3a/voice/6af92f66572c966b.mp3"};
const packs=["assets/english-3a/listen-7716f6fed6e5e379.json","assets/english-3a/listen-22b3ac3502992537.json","assets/english-3a/listen-14f38854444b1066.json","assets/english-3a/listen-1a2f26757a366b0f.json","assets/english-3a/listen-1c82202658e550f6.json","assets/english-3a/listen-0eb68513c9c2ce6a.json","assets/english-3a/listen-4a02508faa07461b.json","assets/english-3a/listen-e005f35c78973dde.json"];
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
})({"map":"assets/english-3a/map-3900e0248c37d353.webp","sprites":"assets/english-3a/sprites-b8d6ec4cc37ec237.webp"})