
import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Book: [rank, title, englishTitle, author, status, words, coverDataUri, synopsis, synLang, sources [[name,url,metric,rankInSource]], in52, inFav, tags[]]
type Src = [string, string, string, number];
type Book = [number, string, string, string, string, number, string, string, string, Src[], number, number, string[]];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const KIND: string = "home";
const TITLE = "Baihe Populer · Novel Baihe Tiongkok Terpopuler";
const SUMMARY = "Katalog metadata 696 novel baihe (GL/yuri) Tiongkok terpopuler, digabung dari Jinjiang, Changpei, Novel Updates, dan Douban tanpa judul dobel.";
const KICKER = "NOVEL BAIHE · GL / YURI · 4 SUMBER";
const SUB = "696 novel populer · Jinjiang + Changpei + Novel Updates + Douban · sampul asli bila ada · daftar 25 Terpopuler";
const NAV: Nav[] = [{"key":"home","title":"Beranda Baihe Populer","sub":"","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/b98be06b-a83d-4e90-96ad-5049544ba291","current":true},{"key":"r01","title":"Rak 1","sub":"","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c4de77c0-5c0f-4d70-800e-1a6f0f3035f1","current":false},{"key":"r02","title":"Rak 2","sub":"","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7af9130e-06e9-4537-8dec-6d48a71815db","current":false},{"key":"r03","title":"Rak 3","sub":"","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f8ae4472-b8ee-4dd0-8ded-8fe33919cd7e","current":false}];
const SHELVES: { title: string; sub: string; url: string; n: number }[] = [{"title":"Rak 1","sub":"Peringkat #1–#232 · 232 novel","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c4de77c0-5c0f-4d70-800e-1a6f0f3035f1","n":232},{"title":"Rak 2","sub":"Peringkat #233–#464 · 232 novel","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7af9130e-06e9-4537-8dec-6d48a71815db","n":232},{"title":"Rak 3","sub":"Peringkat #465–#696 · 232 novel","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f8ae4472-b8ee-4dd0-8ded-8fe33919cd7e","n":232}];
const STATS: { total: number; covers: number; b52: number; bfav: number; merged: number; src: [string, number][] } = {"total":696,"covers":455,"b52":386,"bfav":108,"merged":57,"src":[["Jinjiang",300],["Changpei",200],["Novel Updates",248],["Douban",7]]};
const BOOKS: Book[] = [[1,"她的山，她的海","Her Mountain, Her Sea","扶华","Tamat",227833,"../assets/ed5bc35983bb4f9a9e561da8.webp","“池塘是一池死水，游鱼愿意住进这个池塘吗？”\n“愿意。”\n（游余×池唐，校园文）","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=4472959","Koleksi 572.777",3],["Novel Updates","https://www.novelupdates.com/series/her-mountain-her-sea/","1.754 pembaca",70],["Douban","https://book.douban.com/subject/35553135/","Rating 7.6 (2470 penilaian)",2]],1,0,["花季雨季","情有独钟","边缘恋歌","校园","正剧","游余"]],[2,"我亲爱的法医小姐","My Dear Miss Medical Examiner","酒暖春深","Tamat",882788,"../assets/b3d1ebd608a0949e372ad1e1.webp","新书《金牌归你，你归我》出版名为《流星》将于5.13号晚七点半开启全网预售，感兴趣的宝子们可以去蹲一蹲~\n避雷一定要看！！！\n【避（劝）雷（退）指南】\n【富强文明和谐理性交流，有不同的声音很正常，感谢包容理解】\n【全文架空，私设如山，作者没有相关从业经历，介意的不要进】\n【小学生文笔，脱纲选手，介意的不要进】\n【洁党勿入（声嘶力竭】\n【女一前期人设不讨喜，嘴巴毒，爱装x，介意的不要进】\n【两女主都不温柔不细腻，其中之一还是及肩短发，能打，非常能打，介意的不要进】\n【角色三观请勿上升到作者本人】\n【看到不喜欢的地方请及时止损，弃文不必告知，谢谢您】\n————以上都可以接受再看文案————\n“释放无限光明的是人心，制造无边黑暗的也是人心，\n光明和黑暗交织着，厮杀着，\n这就是我们为之眷恋又万般无奈的人世间。”\n维克多·雨果——《悲惨世界》\n口吐芬芳一点就炸狐狸精法医x前期内敛禁欲后期又奶又狼刑侦队长\n查案，猜心，探情。\n“你知道人生最难的是什么吗？”\n“不是相遇，而是久别重逢。”\n年上，强强，双御姐。\n全文已完结，如有更新就是在捉虫，请全订的小可爱给我评个分吧，么么哒~\n接档文：戳专栏《下一本》可见，点个收藏，新文不迷路。","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=4170491","Koleksi 468.859",4],["Novel Updates","https://www.novelupdates.com/series/my-dear-miss-medical-examiner/","2.059 pembaca",56],["Douban","https://book.douban.com/subject/35425457/","Rating 5.8 (1310 penilaian)",3]],1,0,["强强","天作之合","业界精英","悬疑推理","正剧","御姐"]],[3,"余情可待[重生]","My Feelings Can Wait","闵然","Tamat",538690,"../assets/08a2e41f61383a9ab42b68aa.webp","影后景琇大婚进行时，微博却被国内“新晋影后季侑言买醉逝世”的轰炸性消息刷屏了。随后，头条再次突发——婚礼因故取消了。\n季侑言一觉醒来，惊觉自己回到了三年前。\n那是与景琇分手后的第二年。\n这一次，她发誓绝不会弄丢她了。\n在那些彼此错过的时光里，我们依旧相爱。\n星光璀璨，青云直上，不敌在你身畔，虚度平淡。\n食用指南：  1、现代架空，后期同性可婚\n2、沉稳温柔攻X傲娇深情受（攻受单指性格）\n又名：《论把软妹渣成女王》、《当心上人前女友的日子》、《攻略那个前女友》\n3、同名广播剧已上线，可在 饭角app 与小程序 饭角 上收听\n已完结旧文：\n《余生为期》，温柔女主编X年下小奶狗\n《孤掷温柔》，傲娇弱攻X女王诱受\n温馨提示：\n本文独家发表于晋江文学城，严禁任何转载与改文。\n微博:是你的闵然酱\n喜欢的话，欢迎小可爱收藏作者专栏，关注更新动态","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=2921413","Koleksi 260.318",16],["Novel Updates","https://www.novelupdates.com/series/my-feelings-can-wait/","2.963 pembaca",22]],1,0,["都市","破镜重圆","娱乐圈","重生","正剧","季侑言"]],[4,"放肆[娱乐圈]","Fangsi","玄笺","Tamat",2258488,"../assets/d45f5317b8e2d716878e2171.webp","【大陆简体出版更名为《本色》，实体书已上市，可在各平台购买！】\n同名广播剧已于饭角上线，敬请收听~\n年仅22岁的唐若遥摘下影后桂冠，前途光明。隔天媒体铺天盖地发通稿，盛誉其为“小秦意浓”。\n唐若遥粉丝怒不可遏，秦意浓长了张祸国殃民的脸，在圈内名声极差，传言大半个娱乐圈都是她的情人，她还未婚生女，孩子都几岁了！无良媒体，辱我爱豆！\n秦意浓粉丝也炸了，我家国内外影后拿到手软，唐若遥给秦意浓提鞋都不配，简直登月碰瓷！\n有好事记者分别采访了二人对于彼此的印象。\n秦意浓笑得像狐狸：“不熟。”\n唐若遥公式化口吻，淡淡道：“秦影后是我非常尊重的前辈，希望有机会能合作。”\n不日，爆出可靠消息：秦意浓与唐若遥将联袂出演电影。吃瓜群众本想瞧个热闹，谁知道拍摄结束后二人竟毫无交集。\n两家粉丝打得不可开交，势同水火，秦唐二人更是王不见王。\n后来，秦意浓带着女儿上节目，主持人问：“听说您和唐老师不和是吗？”\n屏幕上随之打出唐若遥的巨幅照片。\n秦意浓微微一笑，刚打算开口。\n她怀中的女儿眼眸晶亮，指着唐若遥的照片，童声清亮，欢快地喊了声：“妈咪！”\n主持人以及全场观众：“！！！”\n娱乐圈……沸腾了。\nCP：纯情罂粟&高岭之花\n双女主同台飙戏，HE\n【各角色均无原型，谢绝代入】\nps：女主均自立自强，凭借自己的努力获得事业和爱情，批判一切违反公序良俗的行为。\n6月28日VIP，晋江独家发表，谢绝以任何方式转载、改文！\n微博@玄笺笺笺笺笺笺","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=4032130","Koleksi 352.127",1],["Novel Updates","https://www.novelupdates.com/series/fangsi/","2.221 pembaca",44]],1,0,["强强","近水楼台","恋爱合约","娱乐圈","正剧","秦意浓"]],[5,"女将军和长公主","Female General And Eldest Princess","请君莫笑","Tamat",585191,"../assets/ddea549262a24a5d1652a553.webp","《女将军和长公主》大陆简体出版上市了！2022年5月28日20:00正式预售，湖南欣欣向爱出版社出版，出版更名为：《女将军与长公主》\n【本文的背景是以汉唐文化为根基的架空所以历史道士勿扰】\n【手机端文案】为了在乱世中活下去，为了给至亲复仇，为了给全村一百一十八口枉死的人讨回公道，林挽月拿了龙凤胎弟弟林飞星的户籍去参军，励志杀尽天下匈奴人。\n宫廷中皇后仙逝，留下了十六岁的长公主和八岁的太子相依为命。\n几位年长于太子的亲王对皇位虎视眈眈，姐弟俩的地位岌岌可危。\n女扮男装的将军和运筹帷幄的长公主，正剧，慢热，传奇，军旅，宫斗，阴谋，复仇，HE\n为了在乱世中活下去，为了给至亲复仇，为了给全村一百一十八口枉死的人讨回公道，林挽月拿了龙凤胎弟弟林飞星的户籍去参军，励志杀尽天下匈奴人。\n宫廷中皇后仙逝，留下了十六岁的长公主和八岁的太子相依为命。\n几位年长于太子的亲王对皇位虎视眈眈，姐弟俩的地位岌岌可危。\n女扮男装的将军和运筹帷幄的长公主，正剧，慢热，传奇，军旅，宫斗，阴谋，复仇，HE>\n完结推荐：《丑侠》，《我的死神室友》\n（请大家根据自身情况加群，不要重复加，进门写下小说名字就行）\n本文于2017年4月22日正式入V，入V当日连更三章\n本文首发于晋江，谢绝转载，盗版，支持正版，缓解文荒，人人有责\n因为涉及到章节防盗如果发现新章节内容不符请耐心等待，替换时间大约为72小时，避免防盗的方法：购买的时候点击【全部订阅】按钮，第一时间可看，望周知\n注：本文涉及到的，主角朗诵的专业性古诗词，涉及历史，人文，军事，包括但不限于，行军布阵的方法，坚守城池的形式，等；出自相关工具书，参考书，百度百科，《孙子兵法》《鬼谷子》《三十六计》等。","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=3147310","Koleksi 183.054",48],["Novel Updates","https://www.novelupdates.com/series/female-general-and-eldest-princess/","7.211 pembaca",1]],1,0,["虐文","宫斗","女扮男装","正剧","林飞星（林挽月）","李娴"]],[6,"她是主角","She is the Protagonist","热到昏厥","Tamat",760345,"../assets/8fb7feca7164e2a2ea0726c9.webp","【同名实体书已上市，各平台有售】\n【同名广播剧已在“饭角App”、“vx饭角小程序”上线啦，可以去听听看哦OvO】\n●本文人物均无原型，请尊重我，谢谢。\n●不接受改文！不接受改文！不接受改文！\n●唐寒秋x俞如冰，1v1，HE\n●轻松沙雕文，一切逻辑为剧情服务，请勿深究哦。\n●围脖：@咕咕今天热到昏厥了吗\n●预警：看文前请先看目录，如果有你的雷点，那就是我们江湖无缘啦\n【本文文案】—————————————————\n● 唐寒秋视角 ●\n商业巨鳄之女唐寒秋上一世被一股无形的力量控制着，被迫当了恶毒女配，不停地追着她心里特别嫌弃的男主跑，不停地给无辜女主使绊子，使尽浑身解数去讨人嫌。\n对此她本人表示：受不了了，放过我谢谢。\n然后她重生了，不仅重生，那股控制着她的力量也消失了——她可以控制自己的身体了！\n——男主？对不起，我不喜欢这么蠢的男人。立马给我滚谢谢。\n——女主？对不起……等等！这女主怎么不一样？\n如今风头正盛的女主——大明星俞如冰就坐在她对面，笑靥如花地看着她。\n“唐总，考虑一下包养我吗？”\n“价格不贵，一颗糖就够。”\n● 俞如冰视角 ●\n俞如冰莫名其妙地穿越成了女主，还莫名其妙地绑了个系统。\n然后她光荣地成为了有史以来最叛逆最爱抬杠的宿主。\n她不仅不肯配合系统做任务让唐寒秋重新变回恶毒女配，还热衷于杠系统，怼系统。\n只要能把系统杠到自闭，那她就是快乐的。\n为了更快乐，她这个女主甚至当起了女配唐寒秋的事业粉，致力于让唐寒秋变得更好更优秀。\n系统真的被气得不轻，又杠不过她，每天都处于自闭状态。\n只不过俞如冰这个事业粉，当着当着，就变质了。\n——她变成了唐寒秋的老婆粉。","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=4254762","Koleksi 105.736",53],["Novel Updates","https://www.novelupdates.com/series/she-is-the-protagonist/","6.431 pembaca",2]],1,0,["穿越时空","娱乐圈","重生","甜文","轻松","唐寒秋"]],[7,"泾渭情殇","Clear and Muddy Loss of Love","请君莫笑","Tamat",1145110,"../assets/16ca5ee5c8d6c48db475e317.webp","改编自晋江文学城《泾渭情殇》，请君莫笑原著，引吭传媒出品，猫耳FM独家播放，广播剧《泾渭无间》敬请收听。2023年5月3日首发预告，5月10日起，每周更新1集正剧，共14集正剧。一起踏入“泾渭无间”之旅！\n接档文：《我的游魂小姐》\n天堑洛水将神州大地一分为二，北泾南渭。\n一位是无忧无虑的草原王子，一位是独拥盛宠的嫡出公主。\n一场战乱让草原王子沦为遗孤，蛰伏十年的她本想成为一代佞臣、搅乱敌国天下，却在琼林宴上被点为驸马。\n且看这份国仇家恨如何讨回。\n阅读指南\n本文又名《王子复仇记》，双洁、慢热、宫斗权谋、心身双虐、架空勿考究。\nHE。\n谢绝一切形式的扒榜\n本文于2019年1月14日正式入V，入V当日掉落三合一大章\n本文首发于晋江，谢绝转载，盗版，支持正版，缓解文荒\n因为涉及到章节防盗如果发现新章节内容不符请耐心等待，替换时间大约为72小时，避免防盗的方法：购买的时候点击【全部订阅】按钮，防盗比率90%，望周知\n推荐完结旧坑：《女将军和长公主》，《丑侠》、《我的死神室友》\n注：本文涉及到的，主角朗诵的专业性古诗词，涉及历史，人文，或者部分科举设定内容，包括但不限于文中猜的灯谜，极少部分专业或者比较晦涩难懂的词语解释，描写等专业内容，来自参考百度百科或相关专业书。","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=3907377","Koleksi 110.029",66],["Novel Updates","https://www.novelupdates.com/series/clear-and-muddy-loss-of-love/","5.900 pembaca",3]],1,0,["宫廷侯爵","虐文","乔装改扮","正剧","权谋","南宫静女（蓁蓁）"]],[8,"交换影后","Jiao Huan Ying Hou","君sola","Tamat",1107716,"../assets/a172e861eb6f1661ae956555.webp","【已全文完结，新增完结番外】\n若喜欢请在上方按钮点一下收藏，谢谢~下一本新文在专栏预收中，欢迎点进我专栏收藏。\n阮夜笙过气了，与她同期的奚墨如今却正当红，俨然国民女神。\n直到发布会一次莫名诡异的恐怖袭击之后。\n阮夜笙醒过来，发现自己的身体成了奚墨的。\n奚墨醒过来，发现自己的身体成了阮夜笙的。\n你那么喜欢一个人，直到有一天，你变成了她。\n——阮夜笙惊吓之后暗自开心了三天。\n你那么讨厌一个人，直到有一天，你变成了她。\n——奚墨只想杀人。\n外【高冷】内【暴躁】女神和外【性感】内【腹黑毒舌】御姐\n两主角都演技一流，分分钟精分。\n还有我另外一篇文里的洛姓师姓两位小金人影后倾情客串出演！！你们造什么叫倾情出演吗！什么造倾情！就是演了君导也没盒饭发给她们啦！只能说声两位小金人影后辛苦惹！【君导被拖走殴打中变成君倒_(:з”∠)_\n备注：此文时间发生在现代篇尚未结束的时间段中，洛师只是现代篇途中角色客串。隶属同一世界观。\n本文的插画，漫画等在我的新浪微博@君sola更新。\n请点下面的“收藏”，将此文加入收藏，谢谢大家=W=","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=2188414","Koleksi 90.365",31],["Novel Updates","https://www.novelupdates.com/series/jiao-huan-ying-hou/","2.138 pembaca",49]],1,0,["灵魂转换","情有独钟","娱乐圈","悬疑推理","正剧","阮夜笙"]],[9,"余生为期","For The Rest of Our Life","闵然","Tamat",776098,"../assets/fb7ac5f381aa26410bf67bea.webp","温馨提示：本文建议成年人阅读\n如果你说年少的爱恋像风一样捉摸不定，那我愿——\n余生以为期，长逝入君怀。\n食用指南：\n1.年龄差（年下已成年）\n2.HE\n同名广播剧已上线，可在 饭角app 与小程序 饭角 上收听。\n本文独家发表于晋江文学城，严禁任何转载与改文。\n微博:是你的闵然酱\n喜欢的话，欢迎小可爱收藏作者专栏，关注更新动态","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=2504000","Koleksi 307.960",14],["Novel Updates","https://www.novelupdates.com/series/for-the-rest-of-our-life/","1.765 pembaca",68]],1,0,["年下","都市","花季雨季","情有独钟","正剧","林羡"]],[10,"白月光Omega总想拥有我","White Moonlight Omega Always Wants To Possess Me","鸽子不会咕咕咕","Tamat",624062,"","【下一本《娶残疾Omega大佬为妻后》，假纨绔大小姐AX真冰山大佬O，文案在下面，感兴趣的宝宝可以收藏一下呀～】\n【同名广播剧已在饭角上线，每周五更新；漫画《白月光女主总想独占我》在快看漫画，已完结；没有实体，不要被骗！】\n文案一：\n季潇发现自己穿进了课上没收的abo小说里，面前这个被自己折磨的奄奄一息的处在发热期的Omega正是同学口中那个落难的白月光女主魏轻语。\n知道自己以后会被魏轻语以牙还牙，生不如死，季潇想哭。\n为了活命，季潇决定将魏轻语当祖宗供着。\n发热期给她递抑制剂，班上同学欺负她替她出气，Alpha父亲想要强占她，不孝女季潇给了他一棒子。\n季潇看着处在发热期的魏轻语，满屋的薄荷味道迷得她睁不开眼。\n可是强大的求生欲让她哪还敢像书里写的那样强行标记她，给她注射了抑制剂就跑了。\n后来，魏轻语成了上流圈风光无限的新贵，第一件事就是将这个当初欺负她欺负的最狠的Alpha捉了回来。\n季潇意识到自己没能感化魏轻语，闭上眼睛准备迎接死神的拥抱，却被熟悉的薄荷味道扑了满怀。\n向来不待见她的魏轻语红着一双眼，勾住了她的裙带，“季潇，标记我。”\n文案二：\n魏轻语分化成Omega的那一年，是她人生噩梦的开端。父母意外去世，遗产被父亲的好友私吞，自己被迫寄人篱下。\n她看着那个将自己踩在脚下的季家大小姐，眼睛里满是仇恨的火焰。\n只是有一天，这个大小姐突然变了性子。她会问自己疼不疼，需不需要药物，殷勤的仿佛是自己的狗腿子。\n魏轻语只当是这个大小姐又想出了什么恶整自己的招数，警惕的与她保持着距离。\n可是后来，魏轻语还是忍不住出手摆平了找季潇麻烦的小混混，帮她补习功课考上了跟自己一样的大学，把她从着火的房子里救了出来……\n魏轻语站在漆黑的房间里看着沉稳睡去的季潇，终于明白季潇恶整自己的是什么。\n——在自己害得她家破人亡的同时，爱上了她。\n高亮：\n1、abo世界私设如山，Alpha没有第二套器官！没有！！（超大声！）\n2、主校园日常，后半部分会进入社会，he！\n3、来去自如，不必在评论区告知。\n4、喜欢间歇性改错别字，可能干着干着就摆烂了orz","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=5896087","Koleksi 210.535",17],["Novel Updates","https://www.novelupdates.com/series/white-moonlight-omega-always-wants-to-possess-me/","1.716 pembaca",74]],0,0,["近水楼台","天作之合","穿书","校园","ABO","轻松"]],[11,"雨眠","","榆罔","Tamat",262467,"../assets/80c35ca9ebaf4ab74c06e0a7.webp","最新消息:雨眠的实体也要在年后和大家见面了，可以关注我的围脖跟进最新资讯哦！\n漫画版在B漫开始连载啦！\n偶然听到五月天的雨眠，于是便有了这个故事。\n“亲爱的亲爱的 你所讲过的话\n哪会到今天 全都无处寻\n人生太无知 爱情是什么\n永远太空虚 无人担当得起”\n为了方便和大家的交流，我开了一个围脖，id是小象奥兰多，如果有什么想讨论的可以在微博找我，有好的脑洞我也会在那里做分享，有兴趣的朋友们可以关注一下。\n谢谢大家对雨眠的支持和喜欢，也希望有更多的人跟着常乐一起长大。","zh",[["Changpei","https://www.gongzicp.com/novel-247108.html","Popularitas 99.873.650",1]],1,0,["剧情","校园"]],[12,"探虚陵现代篇","","君sola","Masih berlanjut",3326181,"","若喜欢请上方按钮点下收藏，谢谢\n师清漪在机缘巧合下打开了一具水晶棺，里面躺着一个美人。\n美人当着她的面，从棺里坐了起来。本着研究古人的好学心态，师清漪将这个美人带回了家中。\n师清漪：“我对你，很有兴趣。”\n洛神：“……”\n师清漪：“我不是那个意思，别误会。我，我其实没那方面的癖好的。”\n洛神冷笑。\n一起冒险解密，又同居一段时间后。\n师清漪醉眼朦胧地问洛神：“你也会哪怕有一点点地……喜欢我吗？”\n她不知道，何止一点点。\n而是入了骨，更难以千年光阴来量。\n两人携手探秘，日常糖多，超甜。\n本文的插画，漫画等在我的新浪微博@君sola更新。\n请点下面的“收藏”，将此文加入收藏，谢谢大家=W=","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=1473506","Koleksi 310.829",2]],0,0,["强强","都市","情有独钟","悬疑推理","正剧","日常"]],[13,"十八堂口","","朽林","Tamat",704093,"../assets/8047584699a8f4ee64cac50a.webp","【废土秩序重建+边缘人物故事+市井文学+强强拉扯】\n　　人前和善人后狠人的堂口一姐×阳奉阴违蓄意谋反的花场小苦瓜。\n　　前任堂主被山姐送进去后，十八堂口迎来了新风口，大鱼小虾都想借此分一杯羹。\n　　花草场的小杂碎也看到了出头的机会。\n　　排雷：\n       主角不是典型好人。\n　　非典型废土文（剧情内容需要虚构的架空世界。）","zh",[["Changpei","https://www.gongzicp.com/novel-1483057.html","Popularitas 70.673.456",2]],1,0,["边缘人","强强","极限拉扯","相爱相杀"]],[14,"鬼见愁","","桑鲤","Tamat",454619,"../assets/689e7d3d7a574d8c6b84fb9e.webp","现代校园灵异百合\n贫困腹黑学霸 X 天才驱鬼少女\n文案：\n方烨，一个普普通通的云高学霸。\n勤工俭学，梦想是凭借自己的努力，赚大钱，买大房。\n没想到因一场学校自杀风波，引发一连串的动荡。\n复学第二天，班级里就来了个插班生，一看就不好惹。\n她本以为两人根本不会有什么交集，没想到竟无意间卷入了对方的神秘世界。\n曾经坚定的唯物主义者彻底被眼前景象颠覆了……\n新文已开，求收藏：《妖言惑众》\n微博：桑鲤\n公众号：鲤馆故事","zh",[["Changpei","https://www.gongzicp.com/novel-294921.html","Popularitas 60.055.920",3]],0,0,["校园","灵异","剧情","欢喜冤家","强强"]],[15,"妖刀姬","Demon Sword Maiden","罗将神","",0,"../assets/2f3ff3e018c6cc62c382fa05.webp","In a thrilling tale of otherworldly dimensions, a young boy finds himself thrust into a dark and mysterious parallel world, inhabiting the body of his senior sister, Lily. On her very first day in this enigmatic realm, Lily encounters the mesmerizing night parade of a hundred ghosts, setting off a chain of events that will test her resilience and survival instincts.\nAmidst the chaos of warriors and their disputes, Lily must navigate the treacherous landscape, seeking not only to survive but to carve out her own destiny. With unwavering determination, she sets out on a quest to forge a cursed sword, an extraordinary weapon that may hold the key to her survival and success in this chaotic world.","en",[["Novel Updates","https://www.novelupdates.com/series/demon-sword-maiden/","5.449 pembaca",4]],0,0,[]],[16,"逃婚之后","","玄笺","Tamat",1058610,"","【下本开《犯上》，欢迎进专栏收藏】\n程湛兮逃婚了。\n到泗城的第一天，她对一个女人一见钟情，画室里挂满了她的画。\n第二次见面，是在酒吧，对方主动邀请她共度良宵。\n程湛兮：“这位小姐，我是个正经人。”\n郁清棠扭头就走。\n程湛兮：“……请等一下！”\n春风一度后，郁清棠不见踪影。\n得知对方是泗城一中的高中数学老师，程湛兮进入一中，成为了一名体育老师。\n“郁老师，晚上陪我看电影吗？”\n“没空。”\n“那我明天那节课给英语老师？”\n“晚上几点？”\n……\n后来，程湛兮去向素未谋面的未婚妻道歉，到了约定的餐厅，餐桌对面却坐着早上在家门口分别的女朋友郁清棠。\n郁清棠望过来的目光似笑非笑。\n“程小姐，好巧。”\n“……”\n？？？我绿我自己？\n#我千辛万苦追到的女朋友竟然是我逃婚的未婚妻#\n当事人程某：现在的感觉就是后悔，非常后悔。\nCP：数学老师&体育老师\n双御姐，闷骚X明骚，HE\n‘潮汐注定为了月亮翻涌，我注定爱上你。’\n【文案已截图上传】\n6月18日VIP，晋江独家发表，谢绝以任何形式转载、改文！\n下一本：《犯上》\n【现代文！现代文！现代文！师徒cp！】\n文案：玄门的人都知道，大名鼎鼎我行我素的若水道长破天荒收了个徒，该徒儿天赋异禀，勤俭持家，面若桃李，冷若冰霜，仙风道骨。\n直到有一天，玄门举办盛会，各派齐聚一堂。\n若水道长演讲时，傅清微在下面看得目不转睛，魂不守舍，时不时和台上的师父深情对视。\n众道长纷纷艳羡，回去敲打自家徒弟，嫌弃：看看别人的徒弟，再看看你们。\n结束以后，众道长去向对方讨教道法，却看到她那个仙风道骨的徒弟，勾着师父的领口，按在墙角吻得难舍难分。\n众道长：……打扰了，告辞！\nCP：衣冠禽兽&仙风道骨\n微博@玄笺笺笺笺笺笺","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=4234351","Koleksi 130.687",5]],1,1,["豪门世家","情有独钟","近水楼台","天作之合","正剧","程湛兮"]],[17,"女主大人，我错了","Mistress, I Was Wrong","雁过吾痕","",0,"../assets/f26852a977e1579eb08862db.webp","Tong Yao woke up and found herself in an unfortunate situation.\nNot only did she transmigrate into a fantasy-romance novel that had been dropped by the author, but she also found herself in the body of a throwaway character that was fighting against the protagonist for a man!\nFor the sake of her survival, Tong Yao immediately reached forward to grab the protagonist’s leg.\n“Mistress, I was wrong!”","en",[["Novel Updates","https://www.novelupdates.com/series/mistress-i-was-wrong/","5.012 pembaca",5]],0,0,[]],[18,"穿越之白手起家","","白酒一杯","Masih berlanjut",3363888,"../assets/4522e6626c7ff629602c717f.webp","古代架空，一穷二白白手起家，痴迷种田农业女大佬×商业女大佬，推广小麦，增产水稻，改善农业基础设施，人称小神农。商业女大佬紧追不舍：阿爹，我要嫁给她！\n公告：本文将于2021年11月18日周四入（倒）V，倒V章节从第88章开始，看过的读者请勿重复购买哦，入V当天将双更。作者君以后也会尽量保持日更。谢谢小伙伴们一直以来的支持和鼓励，往后也请继续支持。(づ｡◕‿‿◕｡)づ","zh",[["Changpei","https://www.gongzicp.com/novel-150604.html","Popularitas 48.870.027",4]],0,0,["穿越","架空","种田","百合"]],[19,"卧底后被港岛大小姐缠上了","","岁寻","Tamat",1194037,"","🩵🎊🎂朝笙生日快乐🎂🎊🩵\n1.\n沈雾第一次见裴薄妍的那晚，正在清洗手上血污。\n满面异样潮红的女人一脑袋扎进她的怀里求救。\n“救我，你要多少钱裴家都会给你。”\n裴薄妍被药性催得眼尾泛红，快要受不了，语调却像在命令。\n沈雾对裴家的钱不感兴趣，但要眼前这个人，要她裴家在港岛滔天的势力。\n那夜之后，裴大小姐总是想起和姓沈的飞女（小混混）接吻的感觉。\n“肯定是药物残留，才会让我一直有跟她接吻的冲动。”\n心理医生微笑，“有没有可能，你就是单纯想和她接吻呢？”\n2.\n裴薄妍是港岛首富家的掌上明珠，众人皆知这位大小姐长得清冷，性子更冷，无论何时都是天之骄女众星捧月，最近却频频出现在一栋唐楼里。\n裴薄妍拿来沈雾的绿好彩，随意地抽了一根，夹在漂亮的指尖。\n沈雾将烟夺了过来，捏着她的下巴说：“别乱碰。”\n裴薄妍曲起长腿，足尖点在沈雾肩头，勾唇嗤笑：\n“你的东西我怎么不能碰？”\n3.\n沈雾曾经觉得自己是替身，裴薄妍用来减压的工具人。\n她也只是利用裴薄妍在港岛的权势来完成卧底任务。\n两人各取所需，一场露水情缘。\n沈雾“死”的第三年，回想在港岛当卧底的那段时光，遗憾深情无据，没名没分。\n后来她才知道，妈妈唯一的纪念物原来没有遗失，这么多年来一直被裴薄妍珍藏着。\n裴薄妍在失去她这三年过得像具行尸走肉，曾跟别人说，死去的一生所爱，姓沈。\n【文案顺序不完全等于文中时间线*我当我替身梗】\n【卧底警察vs港岛大小姐】\n【年下，差5岁，HE】\n【每晚9点更新】\n-\n下一本《余温》，破镜重圆。\n暂定文案：同学聚会上，有人提议玩真心大冒险，许久没回国的岑清挽被抽中，众人纷纷起哄，想八卦一下这位从高中就是众人心里白月光的高岭之花。\n“不然给初恋打电话吧？”有人提议。\n隐在人群里的许栀心头一跳，看到岑清挽指尖熟练地在屏幕上打下一串数字。\n下一秒，许栀的手机响了起来。","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=8382415","Koleksi 197.932",6]],1,1,["年下","豪门世家","边缘恋歌","破镜重圆","正剧","港风"]],[20,"反派需要拯救世界么？","The Villains Need to Save the World?","观书不语真君子","",0,"../assets/611aeafea2b75e97834cb78a.webp","In the legends that were told, ten thousand years ago the twelve demon kings wreaked havoc upon the world, almost completely destroying it. Ten thousand years later, the late arriving Bella discovered that she had been screwed over by her reincarnation, the ranks of the Saviors are already filled and she has to change teams in order to pass the days. Having her gender changed into a beautiful girl… she endured that, not being able to join the righteous side and obtain cheat abilities… she endured, but what she could not endure, was that the world that she had transmigrated to was toxic beyond belief. No one here does their rightful jobs properly, be they heroes, demon kings, or creator gods… in fact, Bella felt as if they all had also started with the wrong faction!","en",[["Novel Updates","https://www.novelupdates.com/series/the-villains-need-to-save-the-world/","4.769 pembaca",6]],0,0,[]],[21,"E408","","江枫愁眠","Tamat",3189959,"","晚上20:00更新。\n当黑暗笼罩大地，最后一抹曙光来自圣女背后的羽翼。\n“共享我的能力、我的生命、我的一切——与你。”\n——\n【本文为多人成长向小说，非龙傲天爽文】\n【雷太多，避不完懒得避了，无雷点的来】\n【文案里的圣女是女主，是女主!别歪曲引战了!】\n【【作者女主控，不和讨厌女主的人做买卖，请勿强买】】\n《女寝皆是修罗场》作者十月妖刀早于2020.08.23告知橙光编辑，但至今晋江都尚未收到任何消息，连张调色盘也无。\n空口鉴抄一律举报，本文一句不改，方便鉴抄者做盘，期待事情有所进展。\n2021.9.17更新\n长达一年都没有任何进展，因此，在年底完结时准备就污蔑我抄袭一事提起诉讼。如果各位发现造谣、污蔑的相关言论，可以微博私信链接给我，感激不尽。","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=4451421","Koleksi 76.527",7]],1,0,["强强","魔幻","情有独钟","成长","正剧","文中念mi"]],[22,"芙蓉娇","","桑鲤","Tamat",422194,"../assets/3db60dae8e947eef513b6edf.webp","百合武侠\n《鬼医煞》姊妹篇(设定时代为百年后)\n文案简介：\n时素欢怎么也想不到，自己会栽在芙蓉娇手上。\n一个风流韵事满城飘的渣女。\n而她这一跟头狠狠栽下去，再也没能起来。\n新文已开，求收藏：《妖言惑众》\n微博：桑鲤\n公众号：鲤馆故事","zh",[["Changpei","https://www.gongzicp.com/novel-193018.html","Popularitas 47.963.616",5]],1,0,["虐恋","武侠","江湖"]],[23,"我徒弟天天想撩我","My Disciple Wants to Tease Me Every Day","姜茹","",0,"../assets/c286efa1f60c9573d95d9671.webp","The number one beauty of the cultivation world is Di Jiufeng. Her enchanting beauty can drive any living thing crazy.\nOne day, Fairy* Jiufeng had a change of heart, becoming aloof and no longer partaking in mortal affairs. No one knew why.\nBut the legendary Fairy Jiufeng did not have a change of heart, she was kidnapped by the fraudulent transmigration system.\nTransmigration System: Main Quest – The ancient witch, Deep Darkness, has reincarnated. Avert the apocalypse or die.\nIn order to survive, Di Jiufeng had no choice but to bring home and raise the ancient witch. She suffered bitter hardships in order to reform the demon. A pity, she didn’t know where things went wrong, but her disciple not only refuse to set revenge aside, but even wants to tease her every day!\nNing Guang (Reincarnated Ancient Witch): Be mine or I’ll destroy the world.","en",[["Novel Updates","https://www.novelupdates.com/series/my-disciple-wants-to-tease-me-every-day/","4.454 pembaca",7]],1,0,[]],[24,"今日离港","","鱼宰","Tamat",627910,"","刑侦专业第一的陆诗邈，公派去香港警校当了一年交换生。\n警校体训成绩不合格，学霸成学渣。\n校外室友欺负她，台风天淋成落汤小狗。\n警司薛桐把她捡回家，给她养伤，陪她训练，\n等到她重回学霸巅峰，薛桐竟把她撩弯后无情地甩了….\n被甩的陆警官跑回内地，进了公安刑侦技术科。\n勘验，取证，抓捕。\n面对枯燥的海量证据，和警队的鸡飞狗跳。\n她却无怨地熬夜追凶犯，加班到天明。\n同科室的法医感叹：【陆姐月薪八千五，但她命比美式苦。】\n无人知晓….陆警官每天累到浑身臭汗，倒头就睡。\n就是为了好好当一只不去想薛桐的鸵鸟。\n2\n薛桐没想到自己多年的清心寡欲，竟被内地小孩撩的春心荡漾。\n小孩不仅头脑聪明，那方面的技术也很好。\n所以她不仅动了真心，还生出一丝别的念头。\n谁知她就是单纯地参加了机密任务，人就跑没影了？\n电话拉黑，地址不详，就连社交软件都注销了。\n忘不掉，放不下。\n薛桐只能不断参加内地教授特聘答辩，努力升职申请公派资格。\n她就想当面问问陆诗邈：她怎么敢说是自己把她给甩了？\n广播剧在饭角收听","zh",[["Jinjiang","https://www.jjwxc.net/onebook.php?novelid=7863746","Koleksi 400.101",8]],0,0,["年下","情有独钟","破镜重圆","现实","港风","救赎"]],[25,"女配，我来宠[快穿]","Villainess, I’ll Pamper You","千觅荷","Tamat",0,"../assets/43214ce671b459354e04b9f2.webp","There is always a villainess who becomes the biggest stumbling block in the relationship between the male and female leads, the one with the most miserable ending.\nAfter being summoned into time and space by a strong force, Ah Xin was determined to appease the broken hearted younger sister, help her live a normal life, and finally, help her get rid of the vicious villainess’ fate!\nLittle sister: “Ah Xin, you have been in love with me, right?”\nAh Xin: “No……..” No, I’m not!\nLittle sister: “You keep telling me that I’m the most beautiful, the best, worthy of everything, always sticking to me, pampering me, the facts show that you’re infatuated with me.”\nLittle sister: “No need to explain, Ah Xin, I won’t let you down.”\nAh Xin: “Actually, everything is a misunderstanding… Huh? Little sister, you’re so beautiful, let’s kiss?”","en",[["Novel Updates","https://www.novelupdates.com/series/villainess-ill-pamper-you/","4.043 pembaca",8]],1,1,[]]];

const INK = "#1f3b3a";
const PAPER = "#fffdfc";
const TEAL = "#0f9d94";
const TEAL_D = "#0b6f6a";
const CORAL = "#ff7a6b";
const CORAL_D = "#e2554a";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans SC', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const BATCH = 30;

const SRC_COLOR: Record<string, string> = { "Jinjiang": "#d9534f", "Changpei": "#0f9d94", "Novel Updates": "#7c6bd6", "Douban": "#2e8b57" };

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function hay(b: Book): string {
  return (b[1] + " " + b[2] + " " + b[3] + " " + b[12].join(" ")).toLowerCase();
}

function Badges({ b }: { b: Book }) {
  if (!b[10] && !b[11]) return null;
  return (
    <div className="bp-badges">
      {b[10] ? <span className="bp-badge s52">Sudah ada di rak 52shuku</span> : null}
      {b[11] ? <span className="bp-badge sfav">Sudah ada di rak Baihe Link</span> : null}
    </div>
  );
}

function CoverImg({ b, big }: { b: Book; big?: boolean }) {
  if (!b[6]) return null;
  return (
    <div className={"bp-cover" + (big ? " big" : "")} style={{ position: "relative" }}>
      <img src={b[6]} alt={"Sampul " + b[1]} loading="lazy" width={120} height={180} className="bp-cimg" />
      <span className="bp-rankno">#{b[0]}</span>
    </div>
  );
}

function SrcChips({ b }: { b: Book }) {
  return (
    <div className="bp-srcs">
      {b[9].map((s, i) => <span key={i} className="bp-src" style={{ borderColor: SRC_COLOR[s[0]] || TEAL, color: SRC_COLOR[s[0]] || TEAL_D }}>{s[0]}</span>)}
    </div>
  );
}

function Detail({ b, onClose, dref }: { b: Book; onClose: () => void; dref: (el: HTMLDivElement | null) => void }) {
  useEffect(() => {
    const f = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose]);
  const paras = b[7] ? b[7].split("\n").map((s) => s.trim()).filter(Boolean) : [];
  return (
    <div ref={dref} className="bp-detail" role="region" aria-label={"Detail " + b[1]}>
      <div className="bp-dhead">
        <span className="bp-dlbl">Detail · Peringkat #{b[0]}</span>
        <button type="button" className="bp-close" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
      </div>
      <div className={"bp-dtop" + (b[6] ? "" : " noimg")}>
        {b[6] ? <div className="bp-dcover"><CoverImg b={b} big /></div> : null}
        <div className="bp-dinfo">
          <div className="bp-dti">{b[1]}</div>
          {b[2] ? <div className="bp-den">{b[2]}</div> : null}
          {b[3] ? <div className="bp-dmeta"><b>Penulis:</b> {b[3]}</div> : null}
          {b[4] ? <div className="bp-dmeta"><b>Status:</b> {b[4]}</div> : null}
          {b[5] > 0 ? <div className="bp-dmeta"><b>Jumlah kata:</b> {fmtNum(b[5])}</div> : null}
          <Badges b={b} />
        </div>
      </div>
      {paras.length ? (
        <div className="bp-syn">
          <div className="bp-lbl">{b[8] === "en" ? "Sinopsis (teks asli, bahasa Inggris)" : "Sinopsis (teks asli, bahasa Mandarin)"}</div>
          {paras.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      ) : null}
      {b[12].length ? <div className="bp-dtags"><div className="bp-lbl">Tag</div>{b[12].map((t, i) => <span key={i} className="bp-tag">{t}</span>)}</div> : null}
      <div className="bp-links">
        <div className="bp-lbl">Link sumber</div>
        {b[9].map((s, i) => (
          <a key={i} className="bp-link" href={s[1]} target="_blank" rel="noopener noreferrer">
            <span className="bp-lname" style={{ color: SRC_COLOR[s[0]] || TEAL_D }}>{s[0]}</span>
            <span className="bp-lmet">{s[2]} · peringkat #{s[3]} di sumbernya</span>
            <span className="bp-lgo">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function BookTile({ b, onOpen, active }: { b: Book; onOpen: (b: Book) => void; active?: boolean }) {
  return (
    <button type="button" className={"bp-tile" + (active ? " on" : "") + (b[6] ? "" : " noimg")} onClick={() => onOpen(b)} aria-expanded={!!active} aria-label={(active ? "Tutup detail " : "Lihat detail ") + b[1]}>
      {b[6] ? <CoverImg b={b} /> : <div className="bp-noimg-rank">#{b[0]}</div>}
      <div className="bp-ti">{b[1]}</div>
      {b[2] ? <div className="bp-en">{b[2]}</div> : null}
      {b[3] ? <div className="bp-au">{b[3]}</div> : null}
      <SrcChips b={b} />
      <Badges b={b} />
    </button>
  );
}

function Grid({ items, colsRef }: { items: Book[]; colsRef?: boolean }) {
  const [sel, setSel] = useState<number | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(3);
  void colsRef;
  useEffect(() => {
    const measure = () => {
      const el = shelfRef.current;
      if (!el) return;
      try {
        const t = getComputedStyle(el).gridTemplateColumns || "";
        const n = t.split(" ").filter((x) => x && x !== "none").length;
        if (n > 0) setCols(n);
      } catch { /* keep */ }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items.length > 0]);
  useEffect(() => {
    if (sel == null) return;
    const el = detailRef.current;
    if (!el) return;
    try { if (typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" }); } catch { /* ignore */ }
  }, [sel]);
  const toggle = (b: Book) => setSel((c) => (c === b[0] ? null : b[0]));
  return (
    <div ref={shelfRef} className="bp-shelf">
      {items.map((b, i) => {
        const endRow = (i + 1) % cols === 0 || i === items.length - 1;
        const rowStart = i - (i % cols);
        const chosen = endRow ? items.slice(rowStart, i + 1).find((x) => x[0] === sel) : undefined;
        return [
          <BookTile key={"t" + b[0]} b={b} onOpen={toggle} active={b[0] === sel} />,
          chosen ? <Detail key={"d" + chosen[0]} b={chosen} onClose={() => setSel(null)} dref={(el: HTMLDivElement | null) => { detailRef.current = el; }} /> : null,
        ];
      })}
    </div>
  );
}

function TopList() {
  return (
    <section className="bp-top">
      <h2 className="bp-h2">25 Terpopuler</h2>
      <p className="bp-note">Ketuk judul untuk melihat detail, sinopsis asli, dan link sumbernya.</p>
      <Grid items={BOOKS.slice(0, 25)} />
    </section>
  );
}

function NavBar() {
  return (
    <nav className="bp-nav" aria-label="Navigasi rak">
      {NAV.map((x) => x.current
        ? <span key={x.key} className="bp-navitem cur">{x.title}</span>
        : <a key={x.key} className="bp-navitem" href={x.url} target="_top">{x.title}</a>)}
    </nav>
  );
}

function Catalog() {
  const [q, setQ] = useState("");
  const [src, setSrc] = useState("all");
  const [shown, setShown] = useState(BATCH);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const list = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return BOOKS.filter((b) => (src === "all" || b[9].some((s) => s[0] === src)) && words.every((w) => hay(b).includes(w)));
  }, [q, src]);
  useEffect(() => { setShown(BATCH); }, [q, src]);
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = () => { if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 900) setShown((s) => s + BATCH); };
      window.addEventListener("scroll", f);
      return () => window.removeEventListener("scroll", f);
    }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setShown((s) => s + BATCH); }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [list]);
  const vis = list.slice(0, shown);
  const srcs = ["Jinjiang", "Changpei", "Novel Updates", "Douban"].filter((s) => BOOKS.some((b) => b[9].some((x) => x[0] === s)));
  return (
    <>
      <div className="bp-tools">
        <input className="bp-search" type="search" value={q} placeholder="Cari judul, judul Inggris, atau penulis…" aria-label="Cari novel" onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
        <div className="bp-filters">
          <button type="button" className={"bp-fbtn" + (src === "all" ? " on" : "")} onClick={() => setSrc("all")}>Semua sumber</button>
          {srcs.map((s) => <button key={s} type="button" className={"bp-fbtn" + (src === s ? " on" : "")} onClick={() => setSrc(s)}>{s}</button>)}
        </div>
        <div className="bp-count">{fmtNum(list.length)} novel{src !== "all" ? " dari " + src : ""} · dari yang terpopuler · menampilkan {fmtNum(Math.min(shown, list.length))}</div>
      </div>
      {vis.length ? <Grid items={vis} /> : <div className="bp-none">Tidak ada novel yang cocok di rak ini.</div>}
      {shown < list.length ? (
        <div className="bp-morewrap"><button type="button" className="bp-more" onClick={() => setShown((x) => x + BATCH)}>Muat lebih banyak ↓</button></div>
      ) : null}
      <div ref={sentinel} className="bp-sentinel">{shown < list.length ? "Menampilkan " + fmtNum(Math.min(shown, list.length)) + " dari " + fmtNum(list.length) + " novel · gulir untuk memuat lagi" : list.length ? "Akhir daftar · " + fmtNum(list.length) + " novel" : ""}</div>
      <TopList />
    </>
  );
}

function Home() {
  return (
    <>
      <div className="bp-stats">
        <div className="bp-stat"><b>{fmtNum(STATS.total)}</b><span>novel populer</span></div>
        <div className="bp-stat"><b>{fmtNum(STATS.covers)}</b><span>dengan sampul asli</span></div>
        <div className="bp-stat"><b>{fmtNum(STATS.b52)}</b><span>sudah ada di rak 52shuku</span></div>
        <div className="bp-stat"><b>{fmtNum(STATS.bfav)}</b><span>sudah ada di rak Baihe Link</span></div>
      </div>
      <section className="bp-block">
        <h2 className="bp-h2">Sumber data</h2>
        <ul className="bp-srclist">
          {STATS.src.map(([s, n], i) => <li key={i}><span className="bp-src" style={{ borderColor: SRC_COLOR[s] || TEAL, color: SRC_COLOR[s] || TEAL_D }}>{s}</span> {fmtNum(n)} judul populer</li>)}
        </ul>
        <p className="bp-note">{fmtNum(STATS.merged)} judul yang muncul di lebih dari satu sumber digabung menjadi satu entri, jadi tidak ada judul dobel. Peringkat gabungan dihitung dari posisi popularitas di tiap sumber (koleksi Jinjiang, popularitas Changpei, pembaca Novel Updates, penilaian Douban). Katalog ini hanya berisi metadata; sinopsis ditampilkan dalam bahasa aslinya.</p>
      </section>
      <section className="bp-block">
        <h2 className="bp-h2">Rak</h2>
        <div className="bp-shelves">
          {SHELVES.map((s, i) => (
            <a key={i} className="bp-shelfcard" href={s.url} target="_top">
              <span className="bp-shelfno">{i + 1}</span>
              <span className="bp-shelftxt"><b>{s.title}</b><small>{s.sub}</small></span>
              <span className="bp-shelfgo">›</span>
            </a>
          ))}
        </div>
      </section>
      <TopList />
    </>
  );
}

const CSS = [
  ".bp-root{font-family:" + FONT + ";color:" + INK + ";display:flex;flex-direction:column;gap:16px}",
  ".bp-hero{background:linear-gradient(135deg," + TEAL_D + " 0%," + TEAL + " 60%,#5cc8bf 100%);color:#fff;border-radius:22px;padding:20px 18px 18px;box-shadow:0 6px 18px rgba(11,111,106,0.25);position:relative;overflow:hidden}",
  ".bp-hero:after{content:'';position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:rgba(255,122,107,0.35)}",
  ".bp-kicker{font-size:11px;font-weight:900;letter-spacing:1.6px;text-transform:uppercase;color:#ffe1db}",
  ".bp-h1{font-family:" + DISPLAY + ";font-size:26px;line-height:1.15;margin:6px 0 6px;font-weight:900;position:relative}",
  ".bp-sub{font-size:13.5px;line-height:1.45;opacity:.95;position:relative}",
  ".bp-nav{display:flex;flex-wrap:wrap;gap:8px}",
  ".bp-navitem{font-size:13px;font-weight:800;text-decoration:none;border:2px solid " + TEAL + ";color:" + TEAL_D + ";border-radius:999px;padding:6px 12px;background:" + PAPER + "}",
  ".bp-navitem.cur{background:" + CORAL + ";border-color:" + CORAL + ";color:#fff}",
  ".bp-tools{display:flex;flex-direction:column;gap:8px}",
  ".bp-search{width:100%;box-sizing:border-box;border:2px solid " + TEAL + ";border-radius:14px;padding:10px 12px;font-size:15px;font-family:inherit;background:#fff;color:" + INK + "}",
  ".bp-filters{display:flex;flex-wrap:wrap;gap:6px}",
  ".bp-fbtn{cursor:pointer;border:2px solid " + TEAL + ";background:#fff;color:" + TEAL_D + ";border-radius:999px;padding:5px 11px;font-size:12.5px;font-weight:800;font-family:inherit}",
  ".bp-fbtn.on{background:" + TEAL + ";color:#fff}",
  ".bp-count{font-size:12.5px;color:#3b5452;font-weight:700}",
  ".bp-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:18px 10px;align-items:start;padding:14px 10px 16px;border-radius:18px;background:linear-gradient(180deg,#f3fbfa 0%,#e6f6f4 100%);border-bottom:8px solid #bfe6e2;box-shadow:inset 0 -3px 0 rgba(11,111,106,0.12)}",
  ".bp-tile{cursor:pointer;border:none;background:transparent;padding:0;text-align:left;font-family:inherit;color:inherit;display:flex;flex-direction:column;gap:3px;min-width:0}",
  ".bp-tile.noimg{background:#fff;border:2px solid #cfeae7;border-top:5px solid " + CORAL + ";border-radius:12px;padding:8px 8px 9px;box-shadow:0 2px 6px rgba(15,60,58,0.10);min-height:120px}",
  ".bp-tile.on .bp-cover,.bp-tile.on.noimg{box-shadow:0 0 0 3px " + CORAL + ",0 3px 8px rgba(15,60,58,0.2)}",
  ".bp-cover{width:100%;aspect-ratio:2 / 3;border-radius:8px;overflow:hidden;background:#e6f6f4;box-shadow:2px 3px 8px rgba(15,60,58,0.22)}",
  ".bp-cover.big{width:120px;max-width:100%}",
  ".bp-cimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}",
  ".bp-rankno{position:absolute;left:0;top:0;background:rgba(11,63,60,0.82);color:#fff;font-size:11px;font-weight:900;padding:2px 6px;border-radius:8px 0 8px 0}",
  ".bp-noimg-rank{font-family:" + DISPLAY + ";font-weight:900;font-size:15px;color:" + CORAL_D + "}",
  ".bp-ti{font-size:13px;font-weight:800;line-height:1.25;color:" + TEAL_D + ";overflow-wrap:anywhere;margin-top:3px}",
  ".bp-en{font-size:11px;color:#3b5452;line-height:1.25;overflow-wrap:anywhere}",
  ".bp-au{font-size:11.5px;color:#4b6361;overflow-wrap:anywhere}",
  ".bp-srcs{display:flex;flex-wrap:wrap;gap:3px;margin-top:1px}",
  ".bp-src{display:inline-block;font-size:10px;font-weight:800;border:1.5px solid;border-radius:999px;padding:0 5px;background:#fff;line-height:1.5}",
  ".bp-badges{display:flex;flex-direction:column;gap:2px;margin-top:2px;align-items:flex-start}",
  ".bp-badge{font-size:10px;font-weight:800;border-radius:6px;padding:1px 5px;line-height:1.4}",
  ".bp-badge.s52{background:#fff1ee;color:" + CORAL_D + ";border:1px solid " + CORAL + "}",
  ".bp-badge.sfav{background:#e8f7f5;color:" + TEAL_D + ";border:1px solid " + TEAL + "}",
  ".bp-detail{grid-column:1 / -1;position:relative;width:100%;background:" + PAPER + ";border-radius:20px;border:3px solid " + CORAL + ";padding:12px 14px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px}",
  ".bp-dhead{display:flex;justify-content:space-between;align-items:center;gap:8px}",
  ".bp-dlbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + CORAL_D + "}",
  ".bp-close{cursor:pointer;border:none;background:" + TEAL + ";color:#fff;border-radius:10px;padding:7px 12px;font-size:13px;font-weight:800;font-family:inherit}",
  ".bp-dtop{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:start}",
  ".bp-dtop.noimg{grid-template-columns:1fr}",
  ".bp-dcover{min-width:0}",
  ".bp-dinfo{min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".bp-dti{font-family:" + DISPLAY + ";font-weight:900;font-size:19px;line-height:1.2;color:" + TEAL_D + ";overflow-wrap:anywhere}",
  ".bp-den{font-size:13.5px;font-weight:700;color:#3b5452;overflow-wrap:anywhere}",
  ".bp-dmeta{font-size:13px;line-height:1.4}",
  ".bp-lbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + CORAL_D + ";margin-bottom:3px}",
  ".bp-syn{border:2px solid " + TEAL + ";border-radius:16px;background:#f4fcfb;padding:10px 12px;font-size:14px;line-height:1.55;overflow-wrap:anywhere}",
  ".bp-syn p{margin:0 0 7px}",
  ".bp-syn p:last-child{margin-bottom:0}",
  ".bp-dtags{display:flex;flex-wrap:wrap;gap:5px;align-items:center}",
  ".bp-tag{font-size:11.5px;background:#fff1ee;color:" + CORAL_D + ";border-radius:999px;padding:2px 8px;font-weight:700}",
  ".bp-links{display:flex;flex-direction:column;gap:6px}",
  ".bp-link{display:flex;align-items:center;gap:8px;text-decoration:none;border:2px solid #cfeae7;border-radius:12px;padding:8px 10px;background:#fff;color:" + INK + "}",
  ".bp-lname{font-weight:900;font-size:13.5px;min-width:92px}",
  ".bp-lmet{font-size:12px;color:#3b5452;flex:1}",
  ".bp-lgo{color:" + CORAL_D + ";font-weight:900}",
  ".bp-morewrap{display:flex;justify-content:center}",
  ".bp-more{cursor:pointer;border:2px solid " + CORAL + ";border-radius:999px;padding:10px 22px;font-size:14px;font-weight:900;font-family:inherit;color:#fff;background:" + CORAL + "}",
  ".bp-sentinel{text-align:center;font-size:12.5px;color:#4b6361;font-weight:700;padding:4px 0}",
  ".bp-none{padding:18px;text-align:center;color:#4b6361;font-weight:700}",
  ".bp-top{display:flex;flex-direction:column;gap:8px;margin-top:6px}",
  ".bp-h2{font-family:" + DISPLAY + ";font-size:20px;margin:0;color:" + TEAL_D + ";font-weight:900}",
  ".bp-note{font-size:13px;line-height:1.5;color:#3b5452;margin:0}",
  ".bp-block{display:flex;flex-direction:column;gap:8px}",
  ".bp-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}",
  ".bp-stat{background:#fff;border:2px solid #cfeae7;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column}",
  ".bp-stat b{font-family:" + DISPLAY + ";font-size:24px;color:" + CORAL_D + "}",
  ".bp-stat span{font-size:12.5px;font-weight:700;color:#3b5452}",
  ".bp-srclist{margin:0;padding-left:18px;font-size:13.5px;line-height:1.7}",
  ".bp-shelves{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}",
  ".bp-shelfcard{display:flex;align-items:center;gap:12px;text-decoration:none;background:#fff;border:2px solid " + TEAL + ";border-radius:16px;padding:12px;color:" + INK + "}",
  ".bp-shelfno{font-family:" + DISPLAY + ";font-size:22px;color:#fff;background:" + CORAL + ";border-radius:12px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;flex:none}",
  ".bp-shelftxt{display:flex;flex-direction:column;flex:1;min-width:0}",
  ".bp-shelftxt b{color:" + TEAL_D + ";font-size:15px}",
  ".bp-shelftxt small{font-size:12px;color:#3b5452}",
  ".bp-shelfgo{font-size:24px;color:" + CORAL_D + ";font-weight:900}",
].join("\n");

export default function App() {
  return (
    <Page title={TITLE} summary={SUMMARY} width="wide">
      <style>{CSS}</style>
      <div className="bp-root">
        <header className="bp-hero">
          <div className="bp-kicker">{KICKER}</div>
          <div className="bp-h1">{TITLE}</div>
          <div className="bp-sub">{SUB}</div>
        </header>
        <NavBar />
        {KIND === "home" ? <Home /> : <Catalog />}
      </div>
    </Page>
  );
}
