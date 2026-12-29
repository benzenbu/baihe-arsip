import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent, type MouseEvent } from "grok/canvas";

type Row = [string, string, string, string, string, number, number, number, number, number, string, string, string, string, string, number, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Visual Novel Yuri Jepang · VNDB · Rak VN 03";
const SUMMARY = "Rak VN 03: judul #263–#391 · 129 visual novel yuri Jepang dari VNDB.";
const HEAD = "Rak Visual Novel Yuri Jepang · VNDB · Rak VN 03";
const SUB = "#263–#391 · 129 judul · 1–0 suara · dari yang terpopuler";
const INFO: { total: number; shelves: number; seasons: number; cols: number; authors: number; rm: string; top: [string, number][] } | null = null;
const LIST: Nav[] = [];
const KIND: string = "shelf";
const NAV: Nav[] = [{"key":"home","title":"← Beranda rak VN yuri","sub":"Beranda · daftar rak & Terpopuler","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6640eb20-cde2-46de-bbac-7c4b538941f4","current":false},{"key":"r01","title":"Rak VN 01","sub":"#1–#131 · 131 judul · 1.816–6 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0425e03d-847f-4e75-9d6c-a9b6118c6c1a","current":false},{"key":"r02","title":"Rak VN 02","sub":"#132–#262 · 131 judul · 6–1 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3d5a40cc-9469-4eb9-8b08-5b0c06df845c","current":false},{"key":"r03","title":"Rak VN 03","sub":"#263–#391 · 129 judul · 1–0 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a3034111-8233-46dc-869a-6ba71de2ec16","current":true}];
const TAGS: string[] = [];
const ROWS: Row[] = [["v8865","Kindan no Paradise","禁断のパラダイス","STUDIO ANGEL","1989-09",1989,0,0,0,1,"PC-88, X68000","Jepang","Saori drifts to the island where the two female tribes confront compete for the selection of a next queen. Saori will search for \"the dew of love of the goddess\" which is a condition for becoming a queen .\n\n[From vndbreview]","Sexual Content|Lesbian Sex|Female Protagonist|Girl x Girl Romance Only|Lesbian Sex Only","../assets/e3936486ec0e49873843d921.webp",1,263],["v59832","Kurumi","くるみ","alalaka","2014-12-27",2014,1,36,0,1,"Windows","Jepang","Kurumi, in short, was the protagonist.\nKurumi was the brightest, most radiant girl in our ordinary world.","The Holiday Season|Girl x Girl Romance Only","../assets/733b7a1630d5555ebb7dbd87.webp",0,264],["v61462","Lez Shoukan e Youkoso!","レズ娼館へようこそ！","Seikadan","2025-12-24",2025,1,0,0,1,"Windows","Jepang","Fantasy × non-human girls × yuri harem eroge!\n\nOrdinary high-school girl Momijō Sakura is suddenly summoned to another world where only women exist.  \nUnable to fall in love with anyone but females, Sakura takes a job at a brothel to survive.  \nBut one day, while working at the establishment called “Rose,” she is abruptly fired.  \nCast out, Sakura resolves to open and run her own brothel—so she can build the ultimate yuri harem in this new world.","Lesbian Sex Only|Girl x Girl Romance Only|Elf Heroine|Succubus Heroine|Mermaid Heroine|Tribadism|Brothel|Female Protagonist","../assets/bc8ada76070cdab768fcbcb1.webp",1,265],["v63800","Majo Kuruibana","魔女狂花","Nashiya Nashigo","2026-04-06",2026,0,0,0,1,"Windows, Web","Jepang","Kuro, the protagonist, had lost her mother to a witch at a young age.\nDriven by a thirst for revenge, Kuro enrolls in the \"Witch Academy\", an institution where that very same witch reigns supreme as Headmistress.\n\nA light-hearted \"Revenge Yuri Visual Novel\" in which you strive to reach the top of the academy alongside a cast of adorable witches.\n\n[Translated from Novelgame]","Revenge|Girl x Girl Romance Only|Magic School|Female Protagonist|Witch Heroine","../assets/8c65ee874e2ac49d3517fb7c.webp",0,266],["v27309","Maria-sama no Okurimono","マリア様の贈り物","PsG System Kenkyuusho","2003-12-30",2003,0,0,0,1,"Windows","Jepang","A collection of four heartful girls love stories with Maria.\n\n[From vndbreview]","Female Protagonist|Girl x Girl Romance Only","../assets/2cc6ab51b676c5cb35169083.webp",0,267],["v63130","Mazoku Reijou To Meido San No 30 Nichi– Demon Lily and the Noir Maid","魔族令嬢とメイドさんの30日 – Demon Lily and the Noir Maid","sanshikisumire","2025-12-19",2025,0,0,0,1,"Windows","Jepang","","Girl x Girl Romance Only|Lesbian Sex Only|Maid Heroine","../assets/50517cf3b51bfef5141e68d4.webp",0,268],["v46155","Mikuri Sacrament","ミクリサクラメント","CHARON","2020-04-01",2020,0,0,0,1,"Windows","Jepang","“At the end of the world, a girl leaves behind her femininity and locks her heart in ice.\"\n\nA story of Mikuri's past and her meeting with Megi and Angelica from her point of view.\n\n[Taken from official website]","Female Protagonist|Girl x Girl Romance Only","../assets/8b5950d59e98e228cbd60dcf.webp",0,269],["v13830","Moe Yuri! -Bishoujo Dake no Himitsu no Fuuki Iin-","もえゆりっ！-美少女だけのヒミツの風紀委員-","Arithmetic Inc.","2013-09-27",2013,0,0,0,1,"iOS, Android","Jepang","","High School|Girl x Girl Romance|Female Protagonist","../assets/3b114ad2106c15e9c7998433.webp",0,270],["v62150","Munou","無能","F.T.W.","2025-12-31",2025,0,70,0,1,"Windows","Jepang","","Girl x Girl Romance Only","../assets/5830feb3b852d394e4c06ea8.webp",0,271],["v27561","MvsM","","Apresto","2000-08-12",2000,0,64,0,1,"Windows","Jepang","Main heroine Minori is the only child of an upstream family. She is bright and positive at school, but becomes a spoiled child at home. Her parents are abroad, and maid Chiyoko does all the house chores. Minori and Chiyoko treat each other as sisters and have concealed feelings towards each other. \n\nOne day Minori gets sexually assaulted by her female sempai from art club. Will Minori succumb to temptation or resist and cherish relations with Chiyoko instead?\n\n[From vndbreview]","Sexual Content|Girl x Girl Romance Only","../assets/fa31451667768ae4cf63232d.webp",0,272],["v14789","Neko wa Eien o Shitteiru no ka.","猫は永遠を知っているのか。","Nix*","2013-12-29",2013,2,0,0,1,"Windows","Jepang","Office lady x schoolgirl short yuri game.\nAn OL who died inside many years ago is changed by an encounter with a goddess, and meets a cursed schoolgirl...\n\n[From DLsite English]","Sexual Content|Office Lady Protagonist|Lesbian Sex Only|Girl x Girl Romance Only","../assets/0148875b5e3a7b1fc77e0bf3.webp",0,273],["v29045","Nijiiro no Ikikata","虹色の生き方","Urata Ichika","2018-08-25",2018,1,0,0,1,"Windows, Web","Jepang","One day after school, I (Iwashimizu Chiho) was confessed to byAkiramura Naoko. I have always liked Akimura-san, and we started dating.\n\nBut my father has a prejudice against homosexuality.\nThere are also prejudices at school.\nAnd some politicians discriminate against homosexuals.\n\nWe decided to tell people with such prejudice about homosexuality in our own way ...","LGBTQ Issues|Female Protagonist|Girl x Girl Romance Only","../assets/e1869c2a9b8e2656425c4a8d.webp",0,274],["v69174","Office Girls' Love, Shigodeki Joushi to no Dousei Seikatsu ~ Igai to Kawaii Kanojo no Sugao ~","オフィスガールズラブ、シゴデキ上司との同棲生活～意外と可愛い彼女の素顔～","Natsukon","2026-12-03",2026,1,0,0,1,"Windows","Jepang","\"How many times are you going to make this exact same mistake? Can't you just do it right?\"\n\nMy boss is giving me a tongue lashing. A well-deserved one too - that was stupid of me. \n\nSo, yeah. It's frustrating, but I really should listen to her. No, really, I should.\n\n\"... I haven't been counting, but... You're right. This has been coming up a lot. I thought I was being careful, but... Sorry.\"\n\n\"That's great. But if you could just do your job, we wouldn't have to be here. You don't want me to keep telling you off for the same things over and over again either, do you?\"\n\nYeah. I keep making basic mistakes, and I'm not exactly a new hire anymore. Obviously she's going to get mad at me. \n\nBesides, they say that if the higher-ups are still bothering to lecture you, you're actually having it good. That they still have expectations of you. And, you know, if our positions were reversed? I'd also be giving her a stern talking-to. No doubt about it.\n\n... It's just.\n\nIt's... just...!! It's. Just.\n\nIt's just that I'm not actually the only one at fault here!!! \n\nOkay... Back talk's usually off the table, but... Just this once. Let me off the hook for a bit. A tiny little bit.\n\n\"... I'm sorry. As you are aware, I couldn't catch any sleep last night and that's obviously been affecting my performance. From now on I'd like us to try going to bed a bit earlier, if it's all the same to you?\"\n\n\"...\"\n\n\"...\"\n\n\" 'It's important to keep work and life separate.' You got that?\"\n\n\"Of course.\"\n\n... Ah. I think I just felt my lips curl the slightest bit upwards.\n\n[Translated from DLsite]","Girl x Girl Romance Only|Office|Under the Same Roof|Protagonist's Boss as a Heroine|Adult Heroine|Sexual Content|Lesbian Sex Only|Adult Protagonist","../assets/ff091afe4f01db58533c7676.webp",0,275],["v71150","Ore no AI no Kuse ni, Namaiki Dazo!","俺のAIのくせに、ナマイキだぞ！","Tototo","2026-09-20",2026,0,0,0,1,"Windows","Inggris, Jepang","“I made an AI that looks just like me! I’ll train it, put it to work, and use it to destroy the world!”\n“But Master, you’re so kind. Why do you even need to destroy the world?”\n“Huh?”\n“Huh?”\n\nThis is a lighthearted yuri visual novel that starts with this kind of banter—and then takes a slightly unexpected turn.\n\n[From Freem]","AI Heroine|Girl x Girl Romance Only","../assets/b2962af9f808123e9fb0e96f.webp",0,276],["v16774","Osananajimi to Tenkousei to Atashi to Natsuzora no Asterism","幼なじみと転校生とあたしと夏空の星群","ALiceseven*","2012-08-27",2012,0,0,0,1,"Windows","Jepang, Tionghoa (Sederhana)","","High School|Female Protagonist|Protagonist's Childhood Friend as a Heroine|Student Heroine|Lesbian Heroine|Student Protagonist|Countryside|Girl x Girl Romance Only","../assets/1dbbe68a06c0b332687017d4.webp",0,277],["v14637","Simoun Ibara Sensou ~Fuuin no Ri Maajon~","シムーン 異薔薇戦争〜封印のリ·マージョン〜","Marvelous Inc.","2007-06-21",2007,0,0,0,1,"PlayStation 2","Jepang","It's a story of a group of girls who pilot mighty airships Simouns to defend their nation against potential usurpers. The attack of Argentum invaders is finally over. But when Simoun is sent to secure the area of ancient ruins, the neighboring principality Simulacrum ships are already guarding the place. Girls get caught up in a war.\n\n[Edited from Psxdatacenter]","Girl x Girl Romance|Fantasy|Female Protagonist|Fictional World","../assets/33cde8502295d050668edc26.webp",0,278],["v6237","Sokubaku","束縛","Soft Circle Astarte","2004-09-07",2004,1,0,0,1,"Windows","Jepang","Main heroine is longing for her elite boss sent over from the head office. She gladly accepts her boss' invitation for a meal. The darkness in her heart is growing...\n\n[From vndbreview]","Nukige|Lesbian Sex|Female Protagonist|Protagonist's Boss as a Heroine|Girl x Girl Romance Only","../assets/2afad7efd4062c156d1d438d.webp",1,279],["v40984","Sotsugyou -suicide trip-","卒業 -suicide trip-","Sinusoidal Wave","2020-03-13",2020,0,0,0,1,"Windows, Web","Jepang","","Suicide Pact|Girl x Girl Romance Only|Graduation|Only a Single Heroine|Female Protagonist","../assets/2cd6742e423b7e7fa56226d9.webp",0,280],["v60765","Te iu ka, Joshi ni Kokuraretan desu kedo!?","ていうか、女子にコクられたんですけどっ!?","No name Lily","2023-08-30",2023,1,0,0,1,"Windows, Web","Jepang","It was mid-July. The first-semester finals were over, and all that remained was to wait for summer vacation.\n\nThe classroom was filled with a languid atmosphere, a pleasant drowsiness where even the noisy cicadas seemed like a lullaby. And then, suddenly, it happened.\nA girl hurried over to me and opened with an outrageous request: \"Sorry to ask, but could you die for me?\"\n\nWith one demand after another being hurled at me, my mind quickly reached a state of total overload.\nAnd then, to top it all off, the girl confessed her love to me...\n\n[Translated from Novelgame]","Girl x Girl Romance Only|Female Protagonist","../assets/3e8db0277678fbdba9a3d235.webp",0,281],["v11113","Tokimeite Yuuwaku","ときめいて誘惑","CandySoft","1997-04-25",1997,0,0,0,1,"Windows, macOS, DVD Player","Jepang","Usagi Chihiro is a female teacher who has just transferred. All the students and teachers at school can't take their eyes of her. But she actually enjoys those look and behaves in provocative manner.\n\n[From vndbreview]","Female Protagonist|Teacher Protagonist|High Sexual Content|Nukige|Lesbian Sex|School Nurse Heroine|Spontaneous Sex Scenes","../assets/12f8fd342c3f09d88d1fa8d1.webp",1,282],["v34701","Toubun Ice Float","糖分アイスフロート","marmarizer","2022-04-01",2022,0,78,0,1,"Windows","Jepang","Usagi Sumie, who advocates philanthropy, spends his time trying to be kind to everyone. The accumulation of small kindness was rumored to be Our Lady even in the school. Even today, I came to the front of the station to go out with my friends Souta and Kafuka after school, but suddenly we developed a romantic relationship ...\n\n[Translated from Freem!]","Yandere Heroine|Love Triangle|Girl x Girl Romance Only","../assets/b420cc078e7e94177d1d66b7.webp",0,283],["v15342","Touhou Hisouroku","東方稗想録","Trutima Dokyuun!","2014-05-23",2014,0,0,0,1,"Windows","Jepang","","Touhou|Girl x Girl Romance Only","../assets/8b07491f19b95ab3b2bd1cfe.webp",0,284],["v9136","Trilogy Kuki Youka Shinden","トリロジー 九鬼妖華真伝","HARD","1989-12-21",1989,1,0,0,1,"MSX, PC-88, PC-98, X68000","Jepang","The fight of the Kuki and Yasha clans continues from the Meiji Restoration. Yasha clan member is weaving threads around the heroine Kuki Kyoha.\n\n[From vndbreview]","Sexual Content|Lesbian Sex|Girl x Girl Romance|Female Protagonist|Ghost|Cunnilingus|Clothing Damage|Gymnastic Heroine","../assets/19491106e93f92a77cae70ae.webp",0,285],["v53537","Watashi wa Loop o Kurikaeshitai","私はループを繰り返したい","Imamoto Tomami","2024-06-27",2024,1,0,0,1,"Windows, Web","Jepang","","Time Loop|Girl x Girl Romance Only","../assets/35504239e1ecbc90fa8fb247.webp",0,286],["v53675","Yakusoku no Sequentia","約束のセクエンティア","Yuukyuu Saihate Shoujo","2024-08-28",2024,1,82,0,1,"Windows, Web","Jepang","","High School Student Protagonist|Girl x Girl Romance Only|High School Student Heroine","../assets/04cc7b0a781cbef70896cbe6.webp",0,287],["v53782","Yuri Royal","百合ロワイヤル","Nijineko","2024-12-01",2024,0,0,0,1,"Windows, Android","Jepang","A story of 30 girls killing each other in a battle royale.\n\n[Translated from DLsite]","Madness|Battle Royale|Girl x Girl Romance|Gore|Life and Death Drama|Lesbian Sex|Suspense|Homicide","../assets/a32364322b7f1b12e4d09693.webp",0,288],["v59424","Yuri ga Saita Umi","百合が咲いた海","Asadara Hidoro","2025-09-04",2025,1,0,0,1,"Windows, Web","Jepang","A coming-of-age story about the summer, sea, and yuri!\n\nA group of girls, including the protagonist, spend their days on an island playing in the sea and getting cozy on the beach.\n\n[From Novel Game Collection]","Girl x Girl Romance Only|Kemonomimi Heroine|Heroine with Ahoge|Beach|Twin Tail Heroine|Female Protagonist|Scientist Heroine|Stranded","../assets/5ffd285a4253b584bbd8e728.webp",0,289],["v26422","Yuurei Shoujo Shitsu -Natsusame-","幽霊少女室-夏雨-","Meim","2019-08-12",2019,0,0,0,1,"Windows","Jepang","The rain is falling...This mysterious visual novel depicts the afterlife of the ghost girl, Yuika.","Ghost|Rain|Female Protagonist|Girl x Girl Romance Only|Summer","../assets/8422751bd07fe116609a8a1b.webp",0,290],["v29175","Zetsubou no Yuri","絶望の百合","Madogiwa Nanami","2019-05-12",2019,2,0,0,1,"Web","Jepang","","Horror|Female Protagonist|Girl x Girl Romance Only","../assets/43567744442142357caca68d.webp",0,291],["v32892","\"Hoshi no Zanzou\" ~Kehaizaka Jogakukan no Kinki~","『星の残像』～化粧坂女学館の禁忌～","TECH GIAN","2004",2004,0,15,0,0,"Windows","Jepang","The Maiden's Academy, Kewaizaka Girls' School.\nSaya Karenuma transferred here to search for her \"big sister,\" Sana Shizuki, who vanished ten years ago.\nSaya slips into the school at night, all the while chasing answers surrounded by classmates tormented by erotic nightmares.\nEveryone—students and teachers alike—sees echoes of Sana in Saya and acts weird around her.\nIt's like everyone's reliving some old scandal; one after another, the girls start to lose it.\nCan Saya uncover the secret behind that disappearance? When morning comes, will she finally grasp the truth?\n\n[Translated from granat.sakura.ne.jp]","Lesbian Sex|Girl x Girl Romance|Girl x Girl Romance Only|Lesbian Sex Only","../assets/d175c736357e9c05c79281f1.webp",0,292],["v70683","Ai no Kuchita Rakuen","愛の朽ちた楽園","Niratama","2027",2027,0,0,0,0,"","","In the lecture hall, where this all began, you girls now gather to bring an end.\n\nEach of you is burdened by a weight - of common secrets, or of Shino's tragic fate. \n\nWhatever else, find the thief who took her life. Show to who it was that the real Shino really gave her heart.\n\n[Adapted from the trailer.]","Girl x Girl Romance Only|Mystery","../assets/d2ba2046076fc51bd73ade83.webp",0,293],["v33870","Aikurashube 1 -Chikan Hen-","アイクラシュベ1 －痴漢編－","PsychoLast","2011-12-20",2011,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only|Lesbian Sex Only","../assets/4680d7e4efbeb237522c137d.webp",0,294],["v23950","Ajisai no Kyoushitsu","あじさいの教室","MANJI SPANKING","2018-08-19",2018,0,0,0,0,"Windows","Jepang","","Erotic Spanking|Nukige|Teacher Heroine|Lesbian Sex Only|Lesbian Domination","../assets/9bc9ae2851d28fe29fd444a9.webp",1,295],["v41098","Akari to Matsuri no xxx Jijou.","あかりと祭のxxx事情。","Y.K.J.","2022-08-16",2022,0,0,0,0,"Windows","Jepang","","Festival|Girl x Girl Romance Only|Lesbian Sex Only","../assets/7062473a9aeb1091f9c211a6.webp",0,296],["v62285","Amai Yume no Shinigami-san","甘い夢のしにがみさん","Chuuto Mikan","2026-02-14",2026,0,0,0,0,"Windows","Jepang","A yuri (girls' love) novel game where there is no such thing as a 100-point perfect happy ending — every ending is a bad ending.\n\nKokomi is a high school senior harboring an unspoken, secret crush on Amami, her best friend from club activities.  \nOne night, Kokomi has a strange dream. In it, she and Amami seem to be lovers...?  \n――Choose. Between the real me, or the me in your dreams.  \nThe deadline given by the Amami in her dream happens to fall on the day of their final club activity.  \nOne week. As she moves back and forth between dream and reality, Kokomi searches for an answer she won't regret.","Girl x Girl Romance Only|High School Student Protagonist|Female Protagonist|Dream","../assets/65ce6abc3e61b4ae62b12019.webp",0,297],["v57186","Anata ni Ienai Himitsu no Akuma","あなたに言えないヒミツの悪魔","Luciolize","2024-08",2024,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","../assets/7985774f64652bb54a05755b.webp",0,298],["v56134","Anata ni Ienai Himitsu no Kinenbi","あなたに言えないヒミツの記念日","Luciolize","2014",2014,0,0,0,0,"Windows, Android","Jepang","","Girl x Girl Romance Only|Female Protagonist","../assets/4dfe18f140b1695e2fed7a27.webp",0,299],["v56135","Anata ni Ienai Himitsu no Omoi","あなたに言えないヒミツの想い","Luciolize","2021-12-31",2021,0,0,0,0,"Windows, Android","Jepang","","Female Protagonist|Girl x Girl Romance Only","../assets/1c4f9a2a5921178553105922.webp",0,300],["v30327","Ane Loop ☆ Kyuuketsuki na Imouto wa Docchi no Onee-chan o Erandara Ii no~!?","姉ループ☆吸血鬼な妹はどっちのお姉ちゃんを選んだらいいの～！？","Release","2018-05-13",2018,2,0,0,0,"Web","Jepang","Riko Riko, a high school student and vampire, lives her life being taken care of by her sister Aru, who is also a vampire. Riko thought that her peaceful life with Aru would last forever, but suddenly a mysterious second sister comes to Riko's house...!","Sister/Sister Romance|Vampire Heroine|Female Protagonist|Loli Protagonist|Vampire Protagonist|Slapstick|Girl x Girl Romance Only|High School Student Protagonist","../assets/2b2543ffe05cc9b3aab69413.webp",0,301],["v52138","Aqua Drive3","","Aquarius Gate","2006-10-01",2006,0,0,0,0,"Windows","Jepang","","Lesbian Sex|Nukige|Heroine with Big Breasts|Female Protagonist|Sexual Content","../assets/a1ca470b2ede0c870afcb242.webp",1,302],["v59584","Atarayo no Kanojo","可惜夜の彼女","Pukari","2026",2026,0,0,0,0,"","","A self-insert \"yuri otome game\". You(♀) have wandered into a strange world and caught the attention of three ever-so-slightly dangerous yōkai women.\n\n[Note: Provisional description until an official one is published.]","Girl x Girl Romance Only|Player as a Character|Youkai Heroine|Yuki-onna Heroine|Female Protagonist","../assets/46e349b0eb919eb0d3fc8d7c.webp",0,303],["v26565","Ayakashi Ninden Kunoichiban","あやかし忍伝 くの一番","Zero System","1997-03-14",1997,0,0,0,0,"Windows, PlayStation, Sega Saturn","Jepang","There is a world where shinobi (ninja and kunoichi) are recognized. The story centers around Kaede, who enters Princess Yuri School (Himeyuri Gakuen) and offers assistance to three girls for one year, who happen to be guardians. The top graduate is given a special privilege to become a freelance Shinobi. After entering, Kaede strives to serve a favorite person for one year.","Girl x Girl Romance Only|Kunoichi Heroine|Female Protagonist|School|Protagonist's Childhood Friend as a Heroine|Ninja Protagonist|Ojousama Heroine|Sexual Innuendo","../assets/021383987af1caee7fddd573.webp",0,304],["v31389","Bamukuhen Dream","バームクーヘンドリーム","PsychoLast","2020-03-04",2020,1,0,0,0,"Windows","Jepang","How many years have passed since then?\nThat was my late-blooming youth.\nJust being next to her made me happy.\nJust feeling her presence gave me a sense of fulfillment.\n\nBut I broke up with her.\n\nOne day, I was regretting breaking up with her.\nSuddenly, my ex-girlfriend has time-traveled to the present day!?\n\n[From DLsite]","Protagonist's Ex as a Heroine|Girl x Girl Romance Only|Sexual Content|Science Fiction|Office","../assets/1601c12807ab2d107ce487b3.webp",0,305],["v41029","Byakuyasou","白夜想","aiGame, Unreality","2017-09-13",2017,0,0,0,0,"Windows, macOS, Web","Jepang","","Girl x Girl Romance Only","../assets/6ab0cdab8e8d9eea8e0fe55e.webp",0,306],["v37470","Chimata de Uwasa no Full Dive Gata 18 Kin Kakuge de Battle Fuck o Shita Hanashi","巷で噂のフルダイブ型18禁格ゲーでバトルファックをした話","Shubarube Works","2021-12-27",2021,0,0,0,0,"Windows","Jepang","","Lesbian Sex Only|Wrestling (Sport)","../assets/c1ceabd2c4a521ae15dc4486.webp",0,307],["v64493","Christmas no Yoru ni","クリスマスの夜に","Shima Sakura","2007-01-02",2007,0,0,0,0,"Windows","Jepang","","The Holiday Season|Girl x Girl Romance Only","",0,308],["v41574","Coco no Voice","ココノボイス","MeyasuBako","2015-12-31",2015,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance|Female Protagonist","../assets/3b59fc0cbc228f8a135cec56.webp",0,309],["v27280","Deatta Toki Kara, Unmei wa Kimatteita.","出会った時から、運命は決まっていた。","Rain Tiara","2019-11-22",2019,1,0,0,0,"Web","Jepang","","Girl x Girl Romance|Only a Single Heroine|Female Protagonist|Modern Day Japan","../assets/05d35adb6c52d59c9fa6ced1.webp",0,310],["v44002","Dou ni ka Natte yo","どーにかなってよ","Defuku","2023-03-24",2023,1,0,0,0,"Windows, Web","Jepang","","Girl x Girl Romance Only","../assets/c054db65b0b1d6a4bf573899.webp",0,311],["v54431","Doubt!","","Namaage, Fuorin","2012-04-17",2012,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","../assets/731803da10c55a712c7f78f8.webp",0,312],["v39799","ESCLAVAGE","","P-chan II","2022-11-17",2022,0,0,0,0,"Windows, Web","Jepang","","Bondage|Only a Single Heroine|Girl x Girl Romance Only","../assets/b8a27cc7ae037f876a35fd55.webp",0,313],["v29044","Euphoric Create ~Liebes geschichte~","","Mugen Hishou","2019-02-10",2019,0,0,0,0,"Windows","Jepang","","Female Protagonist|Girl x Girl Romance Only","../assets/e07a605097602a2bcdf192e9.webp",0,314],["v32205","First Kiss","ファーストキス","Clear Color","2021-07-28",2021,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","../assets/6947aa9128f95a2e53cf34b8.webp",0,315],["v54427","Gyakuten Sœur","逆転姉妹","Loose Words","2007-08-15",2007,2,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only|Parody","../assets/8b1206f0db05135e1588df7d.webp",0,316],["v40466","Hadaka Date","裸でーと","Kamebeya","2007-09-06",2007,0,0,0,0,"Windows","Jepang","","Scat|Girl x Girl Romance Only|Lesbian Sex Only","../assets/b66b009b16725f7fc85c90a7.webp",1,317],["v17233","Harapeko-chan ~15nenmae no Dai Sangeki~","はらぺこちゃん～15年前の大惨劇～","Sapphism","2012-05-26",2012,0,0,0,0,"Windows","Jepang","","Horror|Girl x Girl Romance|Female Protagonist","../assets/30201880da468f5398095b66.webp",0,318],["v66228","Haru ni Saku Kuroi Yuri","春に咲く黒い百合","Kakimi Soft","2019-12-31",2019,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","../assets/759d81e961b00d2179759dc2.webp",0,319],["v66227","Hato ni Natta no de Yuri o Kuttsukete Sekai o Sukuou to Omoimasu!!","ハトになったので百合をくっつけて世界を救おうと思います!!","Kakimi Soft","2025-08-17",2025,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","../assets/f1046310f59c040161f64cd3.webp",0,320],["v29042","Heavenly World","","","2020-03-31",2020,0,0,0,0,"Windows","Jepang","","Yandere Heroine|Girl x Girl Romance Only","../assets/0be5c01db816c4892e631ba5.webp",0,321],["v27562","Hitomi dake wa Mitsumenai","瞳だけはみつめない","Apresto","1999",1999,0,0,0,0,"Windows","Jepang","Two female members of the choir fall in love with each other. On a cold rainy night the finally become united.\n\n[From vndbreview]","Lesbian Sex|Girl x Girl Romance Only","../assets/5a5ff26c4fe9c5ca75efeaa5.webp",0,322],["v60759","Houkago Campus","放課後キャンパス","Manukeya","2005-10-15",2005,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance|Girl x Girl Romance Only","../assets/9aa7a8538adf9cbe7d46d835.webp",0,323],["v47487","Illegal confinement","","Co-dency","2023-09-24",2023,0,0,0,0,"Windows","Jepang","","Female Protagonist|University Student Protagonist|Girl x Girl Romance Only|High School Student Heroine","../assets/44923ca617a40205c0d0b722.webp",0,324],["v5463","Incunabula","インキュナブラ","Hachiokuji","2009-09-07",2009,1,0,0,0,"Windows","Jepang","A yuri-ish visual novel with a gothic atmosphere.\n\n[from http://www42.tok2.com/home/girlsparty/games.htm#%E3%82%A4%E3%83%B3%E3%82%AD%E3%83%A5%E3%83%8A%E3%83%96%E3%83%A9]","Musical Themes|Girl x Girl Romance Only","../assets/83bbd68d78555a1215d1961d.webp",0,325],["v44605","Isekai Kitan - Kairaku ni Ochiru Shoujo Mitsuki","異世界鬼譚 快楽に堕ちる少女澪月","Iolite","2022-09-17",2022,0,0,0,0,"Windows, iOS, Android","Jepang","","Sexual Content|Lesbian Sex|Kunoichi Heroine|Kitsune Heroine|Female Protagonist|Protagonist from a Different World","../assets/0624aaddbfb949c2e0a8cb4e.webp",0,326],["v37601","Joi to Nurse","女医とナース","Soft Circle Seed","2008-05-01",2008,0,0,0,0,"Windows","Jepang","","Nurse Heroine|Lesbian Sex Only|Medical Doctor Heroine","../assets/4e7f578cd77374e9e3f43c56.webp",0,327],["v65593","Kaiketsu! Loli Tantei ~Pantsu Hen~","解決！ロリ探偵 ～パンツ編～","CoCodoCo","2015-01-06",2015,0,0,0,0,"Windows","Jepang","","Loli Protagonist|Girl x Girl Romance Only","../assets/4a8af811db1e0685a9db20dd.webp",0,328],["v67778","Kami no Niwa, Toki wa Tomaru","神の庭、時は止まる","Shinseka","2024-08-05",2024,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","../assets/b08bc220732175b3989d72df.webp",0,329],["v27467","Kanojo no Neiro ni Uta o Nosete","彼女の音色に歌をのせて","Shadow's Silhouette","2013-09-18",2013,0,40,0,0,"Windows","Jepang","","Female Protagonist|Girl x Girl Romance Only","../assets/4fc90a3da0df2f8c8f41bd82.webp",0,330],["v68258","Kanojo wa Shiranai","彼女は知らない","lvl374","TBA",0,0,0,0,0,"","","","High School Student Protagonist|Protagonist's Childhood Friend as a Heroine|Slice of Life|Girl x Girl Romance Only|Past Japan|Protagonist's Girlfriend as a Heroine","../assets/bdae64e8c0c7c8acfe6263ba.webp",0,331],["v34397","Kill me, Kiss you","","Nix*","2012-12-31",2012,0,0,0,0,"Windows","Jepang","","Sexual Content|Girl x Girl Romance|Female Protagonist","../assets/cf0f1b9a53ae1f984dd35a76.webp",0,332],["v14333","Kizuato","傷痕","Wild Strawberry, Dear Girls Project","2010-10-01",2010,0,0,0,0,"Windows","Jepang","","LGBTQ Issues|Lesbian Protagonist|Girl x Girl Romance|Female Protagonist|Middle School Student Protagonist","../assets/60bce748391bd1687f9c9772.webp",0,333],["v42641","Kouhai ni Lez Ochi Saserareta JK","後輩にレズ堕ちさせられたJK","Hardcore001","2021-03-18",2021,0,0,0,0,"Windows","Jepang","","Protagonist's Kouhai as a Heroine|Lesbian Sex Only|Sexual Re-orientation","../assets/e5b6e43ff4da27252057b8b3.webp",1,334],["v18663","Koumakan ni Sennyuu Seyo!!","紅魔館に潜入せよっ!!","Tokai no Abaraya","2012-01-23",2012,1,0,0,0,"Windows","Jepang","","Touhou|Lesbian Sex Only|Nukige","../assets/f4bcc20d2250eed6f42e3b88.webp",1,335],["v40822","Kurenai Doki no Uta","紅刻の唄","Chiharu no Atelier","2003-10-26",2003,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance|Female Protagonist|Autumn","../assets/5ba2883b17f1df76fd8b21e0.webp",0,336],["v45300","Lilith no Sono","リリスの園","Hiyotama-ya","2012-04-09",2012,0,0,0,0,"Windows","Jepang","This all girls school has had a tradition since before the war.\nNew student Lilith Kinomiya is given her initiation tour.\nA romantic girl-meets-girl story!\n\n[From DLsite English]","Lesbian Sex Only|All-girls School|Heroine with Big Breasts","../assets/d78ecf775f8b02f8765c312d.webp",0,337],["v28366","Mahou Shoujo Miracle ☆ Kochiya","魔法少女ミラクル☆こちや","Gekkou Products","2014-05-11",2014,0,0,0,0,"Windows","Jepang","","Touhou|Girl x Girl Romance Only","../assets/1e2121eef54b43849e6fbb25.webp",0,338],["v39881","Mainichi Yurippuru","まいにちゆりっぷる","Hassaku","2012-11-26",2012,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only|Typing Game","../assets/b77180d63b26746a8c62cbc8.webp",0,339],["v39898","Megurine Luka no Jikenbo","巡音ルカの事件簿","Cottonroseword","2013-08-10",2013,0,0,0,0,"Windows, macOS, Web","Jepang, Tionghoa (Sederhana)","Hatsune Miku has risen to become a top idol charts.\nLuka Megurine is developing his talent as a detective.\n\"I only play a detective in a TV series\"\nHis thoughts and feelings intersect.\nA short novel about a diva's love life.\n\"I want you to be everyone's diva forever.\"\n\na translate from vector.co]","Lesbian Protagonist|Girl x Girl Romance Only|Vocaloid","../assets/ffa97977fcdcb46d146dac68.webp",0,340],["v65849","Mikomaizuki","巫女舞月","IMAGECIRCUS Co.,Ltd.","2010-10-16",2010,0,0,0,0,"iOS","Jepang","","Miko Protagonist|Miko Heroine|Girl x Girl Romance Only","../assets/a6b73e58f05ff03218b5e688.webp",0,341],["v48505","Moshimo Toilet no Hanako-san ga Lez Dattara","もしもトイレの花子さんがレズだったら","Seiten no Hekireki","2013-04-21",2013,0,0,0,0,"Windows","Jepang","","Ghost Heroine|Lesbian Heroine|The Seven School Mysteries|Lesbian Sex Only","../assets/5b1f33fa3092965249947b65.webp",0,342],["v15434","My Sister Your Sister 2","","Lilyan Mode","2017-01-31",2017,0,0,0,0,"Windows","Jepang","The second work of the of the Girls Love \"My Sister Your Sister\" stories with improved artwork.","Girl x Girl Romance|Female Protagonist|Girl x Girl Romance Only","../assets/47509daac71167ddbe8ae481.webp",0,343],["v41305","Nenshou Kei Otomeshiki!","燃焼系乙女式！","Tick-Tack^2","2019-03-30",2019,0,0,0,0,"Windows, Web","Jepang","","Girl x Girl Romance Only","../assets/eaa4ab8ab702158994525c42.webp",0,344],["v23949","Oscillatus Zero","Oscillatus 零","Regen Radikaler","2017-08-17",2017,0,0,0,0,"Windows","Jepang","\"Don't you know... About me...?\"\nI have lost all the memories about myself.\n\nMy life restarted in a certain hospital, with an \naccompanying beautiful agent. However,\nthis peaceful days was suddenly broken \nby a supernatural ability user...\n\nSchemed sins, bloody lies and...\nThe love between two passing by each other.\n\nTheir fates will be altered by the complicated conspiracies.\nDespite it, I vow to struggle...\n\nFor regaining the hidden truth, and sending everything back to zero...\n\n[From DLsite English]","Mystery|Girl x Girl Romance|Female Protagonist|Girl x Girl Romance Only","../assets/1d35a1ce5df1e09b7a0eff29.webp",0,345],["v57212","Oshikatsu Fanatic","推し活ファナティック","F.T.W.","2023-12-31",2023,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only|Idol Heroine","../assets/d03c0fe10ecfe49eb00bf196.webp",0,346],["v5487","Otonari-san.","オトナリサン。","Akizuki Yuuto.","2009-10-07",2009,1,0,0,0,"Windows","Jepang","","Female Protagonist|Only a Single Heroine|University Student Protagonist|Girl x Girl Romance Only","../assets/d852afcbd72bb2de1e267149.webp",0,347],["v45102","Paris no Sakura","パリの桜","Ume Softworks","2023-06-21",2023,2,0,0,0,"Windows","Inggris, Jepang","Maeda Sakura, a columnist living in Tokyo, has just been dumped by her girlfriend of two years, Megumi, who claims that Sakura has problems committing. Realising that Megumi might have a point, Sakura meditates on this and concludes that her father abandoning her and her mother when she was a young child may have led to Sakura’s problems committing. A few days later, she helps her mother move from her home to an apartment and discovers a box labelled “Jean-Luc Dupont”. Inside the box she finds a photo of Jean-Luc, Sakura, and her mother from a few years back. Realising that Jean-Luc is her father and seeing that the box has plenty of clues that indicate that Luc moved back to Paris, she goes on a trip of a lifetime to Paris to confront her father. Along the way, she meets some beautiful women in Paris and perhaps she might even fall in love with one of them.\n\n[Edited from Steam]","France|Sexual Content|Girl x Girl Romance Only|Lesbian Protagonist","../assets/c77919bda21d8315e0883d0e.webp",0,348],["v65601","Ponkotsu Reijou no Kuroko wa Taihen Nan Desu!!","ぽんこつ令嬢の黒子は大変なんです！！","Fujigogatsu","2026-01",2026,0,0,0,0,"Web","Jepang","","Girl x Girl Romance Only","../assets/0030ef37d0f4c5893f141230.webp",0,349],["v33868","Psycho Lilac 3 -Pandora no Hako-","サイコリラ3 -パンドラの箱-","PsychoLast","2009-10-16",2009,0,0,0,0,"Windows","Jepang","","Lesbian Sex|Girl x Girl Romance|Girl x Girl Romance Only|Lesbian Sex Only","../assets/e00d351cad87838cc181b013.webp",0,350],["v67374","Rachel no Omoide","レイチェルの思い出","SANDWICH KITCHEN","TBA",0,0,0,0,0,"","","The protagonist is Kaori Kashima, a second-year high school student.\n\nShe and her best friend Rachel are on their way home when suddenly, a person in a black hood appears and fatally stabs Rachel.\n\nSomehow, Kaori acquires a time machine and manages to go back in time.\n\nBut she soon realizes something's different here—it's a parallel world.\n\nRachel is alive and well, but Kaori feels she must return to the original timeline.\n\nWhere and when did this parallel world split off?\n\nSearching her memories for answers, she attempts time travel again at the moment of divergence, but—\n\n[From Steam]","Girl x Girl Romance Only|Alternate Dimensions","../assets/6cd42ffe6893b1047335fdd3.webp",0,351],["v33853","Ringo Extrawelt","林檎エクストラウェルト","PsychoLast","2011-10-19",2011,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","../assets/927c2dda244380526b5cdb45.webp",0,352],["v14258","Ronri der Liebe","論理デアリーベ","PsychoLast","2012-02-18",2012,2,0,0,0,"Windows","Jepang","","Girl x Girl Romance|Girl x Girl Romance Only|Lesbian Sex|Female Protagonist|School Life Comedy|Heroine with Glasses","../assets/267098cbf8ef69e620f5872b.webp",0,353],["v60943","SAMARITAN LAWS","","Miyoshi Shizuka","2021-05-01",2021,2,0,0,0,"Windows, Web","Jepang","This novel follows the journey of drug enforcement officer Kirigakure Machiko, who becomes a drug dealer in the underworld, and high school girl Yuge Tsubaki, who becomes embroiled in a conflict between the police and terrorists.","Female Protagonist|Terrorism|Drug Use|Girl x Girl Romance","../assets/9507dd627907e82d20a173c6.webp",0,354],["v65850","Saiyuu Ibunroku","西遊異聞録","IMAGECIRCUS Co.,Ltd.","2010-07-09",2010,0,0,0,0,"iOS","Jepang","","Girl x Girl Romance Only","../assets/d683fa559c55c27d57c5f5d2.webp",0,355],["v28819","Samenai Akumu de Suki Desu ka?","覚めない悪夢で好きですか?","Eikyuu Ren'ai Ringo Tea","2020-07-14",2020,0,0,0,0,"Windows, Android","Jepang","Born with burn marks covering her body, the reclusive and broken Setsuna Rajou finds solace in only one person—her childhood friend Misuzu Hongou.\n\nAnd Misuzu loves her just as desperately in return.\n\nSetsuna needs her.\nMisuzu wants to save her.\n\n\"Setsuna-chan, in this nightmare we call the world...\nDo you want to keep fighting through hell, screaming 'I want to live'?\nOr would you rather choose... the freedom of 'death'?\"\n\n[Translated from booth]","Female Protagonist|Bloody Scenes|Tribadism|Yandere Protagonist|Girl x Girl Romance Only|Lesbian Sex Only|Horror|Guro","../assets/e6c2996a9f503d9a12f9131b.webp",0,356],["v67783","Sara to Elen no Toaru Yoru","サーラとエレンのとある夜","Shinseka","2024-03-20",2024,0,0,0,0,"Windows","Jepang","","Lesbian Sex Only|Girl x Girl Romance Only","../assets/3598bcd261367b66967ab6f3.webp",0,357],["v68747","Seimei Aru Shoujo-tachi e","生命ある少女たちへ","Shikibu","2009-03-24",2009,0,0,0,0,"Windows","Jepang","","Lesbian Sex Only|Girl x Girl Romance Only","../assets/ddea368018fca80fb7fef350.webp",1,358],["v41117","Seirei Tenka ~Kimi to Koso Haru Kuru Koto mo Mata Shika~","聖霊天華～君とこそ 春来ることも 待たれしか～","Mugen Hishou","2020-04-15",2020,0,0,0,0,"Windows, Web","Jepang","","Goddess Heroine|Girl x Girl Romance Only","../assets/3a7fd2eca1404f1c16bcd631.webp",0,359],["v8400","Shokkan Shikkin Byoutou","触姦 失禁病棟","Varieta","2007-12-21",2007,1,0,0,0,"Windows, DVD Player","Jepang","Girls squirt and orgasm with the dark pleasure that the tentacles bring! Love juice and urine flies everywhere, sexy squeals fill the room, and the girls are shamed as they wet themselves. The girls are ravaged by the squirming tentacles and fall under their control. \n\n[From  DLSite English]","Nukige|Lesbian Sex|Tentacle Rape|Nurse Heroine|Urination Fetish|Group Sex of Several Females|Mother/Daughter Incest|Pissing","../assets/274b3ee3d3fc943da9536b9d.webp",1,360],["v33268","Shoujo Empirical_α","少女エンピリカル_α","PsychoLast","2012-12-23",2012,2,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only|Lesbian Sex Only","../assets/a91115de6d72502ba20f0d20.webp",0,361],["v64223","Shoujo Tsubomi","少女蕾","MOONHERA","TBA",0,0,0,0,0,"","","June—a season when one feels faintly haunted by the spirits of spring.\n\nTo avoid total ruin, you have but one option: you must speak to a ‘Landmine-type Girl’!\n\nAs for why—“Understanding Yami Culture through ‘Landmine-type Girl’” is the title of your thesis.\n\nA year ago, you—a self-proclaimed otaku—came to Japan to study, and now you are set to graduate this summer.\n\nTo graduate successfully, you must complete your master’s thesis.\n\nWith only 62 days remaining, you have never actually interacted with a ‘Landmine-type Girl’, and your progress stands at 【0】!\n\nWith time running out, you’ve come to Shukushin, determined to strike up a conversation with “girls who look like they might be ‘Landmine-type Girl’”.\n\nYou’ll encounter three girls… and this might just be the worst choice you’ve ever made.\n\n[From Steam]","Girl x Girl Romance Only|Female Protagonist","../assets/16218003c06c7f87095e2236.webp",0,362],["v64497","Shuugyoushiki 2 ~Yuki no Furu Machi~","終業式２ ～ゆきのふるまち～","Shima Sakura","2004-07-18",2004,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","",0,363],["v63177","Shuugyoushiki~ Natsuyasumi no Mae ni~","終業式～なつやすみのまえに～","Shima Sakura","2003-09-17",2003,0,0,0,0,"Windows","Jepang","","Graduation|Girl x Girl Romance Only","../assets/d0b3a3f47751692f09e78b88.webp",0,364],["v23225","Succu!!","サキュ!!","WILD COVERS","2006-03-02",2006,0,0,0,0,"Windows","Jepang","Piano is a naturally well endowed girl who is ordered around by her beautiful and highly intelligent elder sister, Seraphine.\nTogether with Miluse, their cat-eared robot who acts as their watchdog, they set off on a trip through medieval Japan!\n\n[From DLsite English]","Lesbian Sex|Female Protagonist|Futanari on Female|Heroine with Big Breasts|Girl x Girl Romance","../assets/70bb86cccbcc998bc21727a4.webp",1,365],["v48804","Succubus Alice","サキュバスアリス","I-Raf-You","2010-07-30",2010,0,0,0,0,"Windows","Jepang","","Macrophilia|Lesbian Sex|Female Protagonist|Succubus Protagonist","../assets/020082f23435586e98553dbc.webp",1,366],["v42826","Toraware Majo no Matsuro ~Shimai ni Semerarete~","囚われ魔女の末路～姉妹に責められて～","Little Powered","2022-11-20",2022,1,0,0,0,"Windows","Jepang","","Female Protagonist|Lesbian Rape|Group Sex of Several Females|Lesbian Sex Only","../assets/5d02d76a4df17d41a28e02b8.webp",1,367],["v7823","Touhou Galge: Sailor Fuku to Touhou + MariPatchu","東方ギャルゲー セーラー服と東方＋魔理パチュ","Lesmoe!","2010-08-13",2010,2,0,0,0,"Windows","Jepang","","Girl x Girl Romance|Girl x Girl Romance Only|Touhou|Lesbian Sex|Female Protagonist|More Than Seven Heroines","../assets/336c646a5f676df1b296ab66.webp",0,368],["v41109","Towa no Shirayuri","永久の白百合","Mugen Hishou","2013-05-23",2013,0,0,0,0,"Windows","Jepang","","Vampire Heroine|Girl x Girl Romance Only|Magic|Action|Heroine with Kimono","../assets/88b7a24dc801baa864fae77c.webp",0,369],["v41111","Towa no Shirayuri ~Eien no Setsuna~","永久の白百合～永遠の刹那～","Mugen Hishou","2013-07-28",2013,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance Only","../assets/05992969409458cf3544f54b.webp",0,370],["v41110","Towa no Shirayuri ~Rasen no Kanata~","永久の白百合～螺旋の彼方～","Mugen Hishou","2013-11-09",2013,0,0,0,0,"Windows","Jepang","","Miko Heroine|Girl x Girl Romance Only","../assets/373ac90b15f8506cb3175990.webp",0,371],["v41115","Towa no Shirayuri ~Senkou no Seimei~","永久の白百合～閃光の生命～","Mugen Hishou","2015-03-07",2015,0,0,0,0,"Windows","Jepang","","Heroine with Children|Girl x Girl Romance Only","../assets/c766eb02cd64879ec871f324.webp",0,372],["v41114","Towa no Shirayuri ~Sousei Ai Kokoro~","永久の白百合～双生の愛心～","Mugen Hishou","2014-08-28",2014,0,0,0,0,"Windows","Jepang","","Heroine with Children|Girl x Girl Romance Only","../assets/c46d69ea003cea4e00a51f99.webp",0,373],["v41113","Towa no Shirayuri ~Yuuen no Hinata~","永久の白百合～悠遠の日向～","Mugen Hishou","2014-04-19",2014,0,0,0,0,"Windows","Jepang","","Vampire Heroine|Heroine with Children|Girl x Girl Romance Only","../assets/d6a29d40abc9d5f1ddabb7d4.webp",0,374],["v24994","True Face","","Matatabi Biyori","2018-12-30",2018,2,0,0,0,"Windows","Jepang","\"A Story of Girls' True Face That They Show only to Their Important Ones\"\n\n[From DLsite English]","School|Girl x Girl Romance|Female Protagonist|Girl x Girl Romance Only","../assets/a76124a6ee47e247bda0a747.webp",0,375],["v35458","Tsubaki","艶葉樹","StudioPOM","2009-09-06",2009,0,0,0,0,"Windows","Jepang","Aya was looking for the next \"merchandise.\"\nShe uses her position of the student committee to make female students slaves of sexual desire. It is the mission given to her by the organization that she belongs.\n\n[From DLsite English]","High School|Modern Day Japan|Loli Protagonist|Conspiracy|High School Student Protagonist|Student Council Member Heroine|Student Council Member Protagonist|Timid Protagonist","../assets/9d694ec9f7e877ba71fe8374.webp",0,376],["v34091","Tsukuru Kakera to Anata no Yume","創るカケラとあなたの夢","Nitto","2013-02-17",2013,0,0,0,0,"Windows","Jepang","","Girl x Girl Romance|Gentle Protagonist|Female Protagonist|Protagonist from a Different World|Horror","../assets/5f32f0ea18dea62ec326f67d.webp",0,377],["v30600","Venus Flytrap","ヴィーナスフライトラップ","","2020-10-04",2020,1,0,0,0,"Windows","Jepang","At school, Mishima meets a mysterious pair of twins. They seem to recognise her, but she doesn't know why.","Girl x Girl Romance|Female Protagonist|Bloody Scenes","../assets/cdeaea3b388f752a87a3f0b3.webp",0,378],["v67964","Wakakusa","若草","ARCHAIC CODE","2006-08",2006,0,0,0,0,"Windows","Jepang","","Lesbian Sex Only|Kissing Scene|Girl x Girl Romance Only","../assets/c3cbf65623764ce888623f56.webp",0,379],["v52146","Watashi-tachi Fake Marriage?","私たちフェイクマリッジ？","Kuro Irodoru Yomiji","2027-01",2027,0,0,0,0,"","","Yata Hime has infiltrated the academy on a mission to root out its secrets.\n\nHoshino Hikari is another spy sent to the school, and in order to cover for her careless comments, Hime starts a fake relationship with her. But due to a charm spell that Hikari cast unintentionally, Hime has fallen in love with her.\n\nAs she tries to accomplish her mission as a spy and looks for a way to break the spell, the feelings between Hikari and Hime begin to change...\n\nThe academy's problem child, Yakumo Nene, secretly uses her \"imaginary angels\" in order to make some of the women there fall in love with each other. And today, she orders one of her angels (you) to bring Hikari and Hime closer together.\n\n[From Steam]","Girl x Girl Romance Only|Spy Protagonist|All-girls School|High School Student Protagonist|High School Student Heroine|Female Protagonist|Player as a Character|Virtual Reality","../assets/3ab8ba4992300d535cbd7116.webp",0,380],["v50835","Weekend in Waimanalo","ウィークエンド・イン・ワイマナロ","Ume Softworks","2024-05-16",2024,2,120,0,0,"Windows","Inggris, Jepang","Rachel and Zoe have just had their second anniversary and things are not going well for them. A lot of the romance and passion has left their relationship and while they have talked about breaking up, they simply cannot imagine a life without one another. So, thanks to a recommendation from a friend, they book a weekend at a luxurious lesbian-only resort in the Hawaii to receive couple’s therapy from the legendary Dr. Mia Arroyo. During their sessions, Dr. Arroyo finds the curious reason why their relationship is not quite working and gives them a surprising recommendation as to how to save their marriage and re-discover themselves and each other!\n\nWeekend in Waimanalo is a romantic comedy yuri visual novel and dating sim. This is a game about love, respect, friendship, self-exploration, and mental health. Explore this hidden side of Oahu, get to know interesting characters, and see how your decisions affect where Rachel ends up and with who!","Female Protagonist|Girl x Girl Romance Only|Protagonist in Relationship|Comedic Sex Scenes","../assets/ca18e6f54e9f83ce896626ae.webp",0,381],["v42235","Yakin Shitetara Cool Kei Bishoujo ga Kite Yuri Couple ga Tanjou Shimashita.","夜勤してたらクール系美少女が来て百合カップルが誕生しました。","Little Powered","2022-11-03",2022,0,0,0,0,"Windows","Jepang","Megu was suddenly asked to work a night shift at her part-time job.\nShe didn't have any other plans, and she figured it would pay more, so she agreed to do it.\n\nWith no customers in sight, she was getting bored to tears...\n...or so she thought, until a hottie with a killer body suddenly appeared!\n\n[Translated from DLsite]","Lesbian Sex|Female Protagonist","../assets/5dba1416dc8c6de6af7fc55e.webp",1,382],["v9579","Yamiyo","闇夜","Soft Circle Astarte","2007-11-20",2007,1,0,0,0,"Windows","Jepang","Main heroine is a new teacher. A beautiful student girl comes to her for love advice, but gets in a trap leading to obscene world.\n\n[From vndbreview]","Lesbian Sex|Female Protagonist|High School Student Heroine","../assets/fbe5a4d762c35ca747dd24ae.webp",0,383],["v16188","Yasashii Sekai no Manabikata","ヤサシイセカイの学び方","PsychoLast","2014-03-02",2014,1,0,0,0,"Windows","Jepang","It was winter, a year after I'd quit club.\n\n\"Have you heard? There's lesbians in the game club.\"\n\"That has to mean they're doing it.\"\n\"You think game club is a girls hookup spot now?\"\n\nI had to see if the gossip was true.\nI chose one girl to see where things go...\n\n[From DLsite English]","Lesbian Sex|Female Protagonist|Girl x Girl Romance Only","../assets/44feb780ffb38779a4c756df.webp",0,384],["v30601","Yotsuba Struck -Spring-","よつばstruck -spring-","Kuusou Toshoten Lily Books","2020-08-17",2020,0,0,0,0,"Windows, macOS","Jepang","The main character joins a female theatre company.","Female Protagonist|Girl x Girl Romance Only|Actor/Actress Protagonist","../assets/fa121ee3fb16ba6c49c69000.webp",0,385],["v30602","Yotsuba Struck -Summer-","よつばstruck -summer-","Kuusou Toshoten Lily Books","2021-01-03",2021,0,0,0,0,"Windows, macOS","Jepang","The main character injures her leg a few weeks before an important theater performance.","Female Protagonist|Girl x Girl Romance Only|Actor/Actress Protagonist","../assets/2b669c0c29d8c5be2814dd82.webp",0,386],["v45436","Youka no Sen: Youka - Ruma VS Minarai Miko","妖花の戦 妖花・瑠魔VS見習い巫女","Soldeia","2023-01-05",2023,0,0,0,0,"Windows","Jepang","","Female Protagonist|Tentacle Rape|Tennis Club|Lesbian Rape|Group Sex of Several Females|Miko Protagonist|Heroine with Tentacles","../assets/d6933ac273a7793fd823d1a7.webp",1,387],["v24907","Youtuber Shoujo Roshutsu no Tabi","ユーチューバー少女露出の旅","Xintai Wah","2018-12-18",2018,0,0,0,0,"Windows","Jepang, Tionghoa (Sederhana), Tionghoa (Tradisional)","The heroine has two sides: a student and a y*utuber. \n\n[From DLsite English]","Sexual Content|Girl x Girl Romance|Female Protagonist","../assets/b9c208fbdbea06244a018af7.webp",0,388],["v42705","Yuri Ai ~Chikubi Shokei~","百合愛～乳首処刑～","Yuu","2018-08-08",2018,1,0,0,0,"Windows, Web","Jepang","","Lesbian Rape|Sexual Blindfold|Mouth Gag|Lesbian Sex Only|Lesbian Protagonist|Lesbian Domination","../assets/bd05708b6305c059ae1ff873.webp",0,389],["v30177","Yuriroid Blue Star","ユリロイド ブルースター","Chivalry","2017-12-31",2017,0,0,0,0,"Windows","Jepang","","Sex Involving Furries|Furry|Sexual Content|Robot Heroine|Girl x Girl Romance Only|Lesbian Sex Only","../assets/7106ab067b9ed4f73535142f.webp",0,390],["v67160","Zangetsu no Revelia","残月のレヴェリア","Tayumanu Ito","2026-07-09",2026,0,0,0,0,"Windows","Jepang","","Lesbian Sex Only|Girl x Girl Romance Only","../assets/f547c2cfb6b6449d799be6a6.webp",1,391]];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [];
const KICKER = "VISUAL NOVEL · VNDB · YURI / GL · RAK VN 03";
const SCAN_TXT = "";
const TOC_HEAD: string = "Season";
const BACK: Nav[] = [];
const HELP_TXT: string = "";
const INK = "#1f3b3a";
const PAPER = "#fbfefd";
const TEAL = "#0f9d94";
const TEAL_D = "#0b6f6a";
const DEEP = "#0b6f6a";
const DEEP_D = "#0a3f3c";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const SITE = "https://www.f15library.com/";
const BATCH = 30;
const COLLS: string[] = [];

const SORTS = ["Peringkat popularitas", "Judul A–Z", "Rating tertinggi", "Rilis terbaru", "Rilis terlama"];
const LENS = ["", "Sangat pendek (< 2 jam)", "Pendek (2–10 jam)", "Sedang (10–30 jam)", "Panjang (30–50 jam)", "Sangat panjang (> 50 jam)"];
const DECADES: [string, number, number][] = [["Sebelum 2000", 0, 1999], ["2000–2009", 2000, 2009], ["2010–2014", 2010, 2014], ["2015–2019", 2015, 2019], ["2020–sekarang", 2020, 9999]];

const PALETTE: { bg: string; fg: string; spine: string; accent: string }[] = [
  { bg: "#0b6f6a", fg: "#ffffff", spine: "#074f4b", accent: "#ffd2ca" },
  { bg: "#0f9d94", fg: "#ffffff", spine: "#0b6f6a", accent: "#ffe9e4" },
  { bg: "#5cc8bf", fg: "#0a3f3c", spine: "#3aa79f", accent: "#ffffff" },
  { bg: "#e2554a", fg: "#ffffff", spine: "#b33d34", accent: "#d9f5f1" },
  { bg: "#ff7a6b", fg: "#ffffff", spine: "#e2554a", accent: "#ffffff" },
  { bg: "#14857e", fg: "#ffffff", spine: "#0b5f5a", accent: "#ffd2ca" },
];

type VN = {
  n: number; rank: number; id: string; ti: string; jp: string; dev: string; date: string; year: number;
  len: number; mins: number; rating: number; votes: number; plat: string; langs: string; en: boolean;
  desc: string[]; tags: string[]; cover: string; nsfw: boolean; url: string; c: number; hay: string;
};

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const MON = ["", "Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
function fdate(s: string): string {
  if (!s || s === "TBA") return s === "TBA" ? "Belum rilis (TBA)" : "Tidak tercantum";
  const p = s.split("-");
  if (p.length === 3) return parseInt(p[2], 10) + " " + MON[parseInt(p[1], 10)] + " " + p[0];
  if (p.length === 2) return MON[parseInt(p[1], 10)] + " " + p[0];
  return s;
}

function fmtLen(len: number, mins: number): string {
  const base = len >= 1 && len <= 5 ? LENS[len] : "";
  const m = mins ? (mins >= 60 ? "sekitar " + (Math.round(mins / 6) / 10).toString().replace(".", ",") + " jam" : "sekitar " + mins + " menit") : "";
  if (base && m) return base + " · " + m;
  return base || m || "Tidak tercantum";
}

// Row: [id, title, jp, developer, released, year, length, lengthMinutes, rating, votecount, platforms, languages, description, tags, cover, nsfw, rank]
function mkVN(r: Row, i: number): VN {
  const h = hash(r[1] + r[3]);
  const langs = r[11];
  return {
    n: i + 1, id: r[0], ti: r[1], jp: r[2], dev: r[3] || "Tidak tercantum", date: r[4], year: r[5],
    len: r[6], mins: r[7], rating: r[8], votes: r[9], plat: r[10], langs, en: /(^|, )Inggris/.test(langs),
    desc: r[12] ? r[12].split("\n").filter((x) => x.trim() !== "") : [], tags: r[13] ? r[13].split("|") : [],
    cover: r[14] || "", nsfw: r[15] === 1, rank: r[16], url: "https://vndb.org/" + r[0], c: h % PALETTE.length,
    hay: (r[1] + " " + r[2] + " " + r[3] + " " + r[13].split("|").join(" ") + " " + r[0]).toLowerCase(),
  };
}
const BOOKS: VN[] = ROWS.map(mkVN);
const TOPB: VN[] = TOP_ROWS.map(mkVN);

function coverFont(t: string): number {
  const n = t.length;
  if (n <= 14) return 17;
  if (n <= 26) return 15;
  if (n <= 42) return 13;
  if (n <= 64) return 11.5;
  return 10.5;
}

function Cover({ b, big }: { b: VN; big?: boolean }) {
  const p = PALETTE[b.c];
  const [rev, setRev] = useState(false);
  const blur = b.nsfw && !rev;
  const reveal = (e: MouseEvent<HTMLSpanElement>) => { e.stopPropagation(); e.preventDefault(); setRev(true); };
  if (b.cover) {
    return (
      <div className={"bk-cover img" + (big ? " big" : "")}>
        <img src={b.cover} alt={"Sampul " + b.ti} loading="lazy" className={"bk-cimg" + (blur ? " blur" : "")} />
        <div className="bk-spine soft" />
        {b.nsfw ? <div className="bk-nsfw">NSFW</div> : null}
        {blur ? <span className="bk-blurmask" onClick={reveal} role="button" aria-label="Tampilkan sampul">🔞<br />Ketuk untuk melihat</span> : null}
        {!big ? <div className="bk-rankno">#{b.rank}</div> : null}
        {b.en && !big ? <div className="bk-en">EN</div> : null}
      </div>
    );
  }
  return (
    <div className={"bk-cover" + (big ? " big" : "")} style={{ background: p.bg, color: p.fg }}>
      <div className="bk-spine" style={{ background: p.spine }} />
      <div className="bk-shine" />
      <div className="bk-ct" style={{ fontSize: big ? coverFont(b.ti) + 5 : coverFont(b.ti) }}>{b.ti}</div>
      <div className="bk-ca" style={{ borderTopColor: p.accent }}>{b.dev}</div>
      {!big ? <div className="bk-rankno">#{b.rank}</div> : null}
    </div>
  );
}

function Thumb({ b }: { b: VN }) {
  const [rev, setRev] = useState(false);
  const blur = b.nsfw && !rev;
  if (!b.cover) return <span className="bk-pthumb"><span style={{ background: PALETTE[b.c].bg }} /></span>;
  return (
    <span className="bk-pthumb">
      <img src={b.cover} alt={"Sampul " + b.ti} loading="lazy" className={blur ? "blur bk-cimg" : "bk-cimg"} />
      {blur ? <span className="bk-blurmask" role="button" aria-label="Tampilkan sampul" onClick={(e: MouseEvent<HTMLSpanElement>) => { e.stopPropagation(); setRev(true); }}>🔞</span> : null}
    </span>
  );
}

function ShelfNav() {
  const [open, setOpen] = useState(false);
  const cur = NAV.find((x) => x.current);
  return (
    <div className="bk-nav">
      <button type="button" className="bk-navbtn" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>📚 {cur ? cur.title : "Rak"} · pindah rak</span><span>{open ? "▲" : "▼"}</span>
      </button>
      {open ? (
        <div className="bk-navlist">
          {NAV.map((x) => x.current
            ? <span key={x.key} className="bk-navitem cur">{x.title}<small>{x.sub}</small></span>
            : x.url
              ? <a key={x.key} className="bk-navitem" href={x.url} target="_top">{x.title}<small>{x.sub}</small></a>
              : <span key={x.key} className="bk-navitem">{x.title}<small>{x.sub}</small></span>)}
        </div>
      ) : null}
    </div>
  );
}

function Detail({ b, onClose, dref }: { b: VN; onClose: () => void; dref: (el: HTMLDivElement | null) => void }) {
  useEffect(() => {
    const f = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose]);
  return (
    <div ref={dref} className="bk-detail" role="region" aria-label={"Detail " + b.ti}>
      <div className="bk-dhead">
        <span className="bk-dlbl">Detail visual novel · #{b.rank}</span>
        <button type="button" className="bk-close" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
      </div>
      <div className="bk-dtop">
        <div className="bk-dcover"><Cover b={b} big /></div>
        <div className="bk-dinfo">
          <div className="bk-dti">{b.ti}{b.nsfw ? <span className="bk-nsfwin">NSFW</span> : null}</div>
          {b.jp && b.jp !== b.ti ? <div className="bk-djp">{b.jp}</div> : null}
          <div className="bk-dmeta"><b>Pengembang:</b> {b.dev}</div>
          <div className="bk-dmeta"><b>Tanggal rilis:</b> {fdate(b.date)}</div>
          <div className="bk-dmeta"><b>Durasi:</b> {fmtLen(b.len, b.mins)}</div>
          <div className="bk-dmeta"><b>Rating VNDB:</b> {b.rating ? (b.rating / 10).toFixed(2).replace(".", ",") + " / 10" : "belum ada"}{b.votes ? " · " + fmtNum(b.votes) + " suara" : ""}</div>
          <div className="bk-dmeta"><b>Platform:</b> {b.plat || "tidak tercantum"}</div>
          <div className="bk-dmeta"><b>Bahasa:</b> {b.langs || "tidak tercantum"}</div>
          <div className="bk-dmeta"><b>Terjemahan Inggris:</b> {b.en ? "Ada" : "Tidak ada"}</div>
        </div>
      </div>
      {b.tags.length ? (
        <div className="bk-dtags"><div className="bk-lbl">Tag</div>{b.tags.map((t, i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t}</span>)}</div>
      ) : null}
      {b.desc.length ? (
        <div className="bk-syn">
          <div className="bk-synhead"><div className="bk-lbl">Deskripsi (asli dari VNDB)</div></div>
          {b.desc.map((p, i) => <p key={i} className="bk-synp">{p}</p>)}
        </div>
      ) : <div className="bk-syn"><div className="bk-lbl">Deskripsi</div><p className="bk-synp">Tidak tersedia di VNDB.</p></div>}
      <a className="bk-open" href={b.url} target="_blank" rel="noopener noreferrer">Buka di VNDB ↗</a>
      <button type="button" className="bk-close bk-close2" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
    </div>
  );
}

function BookTile({ b, onOpen, active }: { b: VN; onOpen: (b: VN) => void; active?: boolean }) {
  return (
    <button type="button" className={"bk-tile" + (active ? " on" : "")} onClick={() => onOpen(b)} aria-expanded={!!active} aria-label={(active ? "Tutup detail " : "Lihat detail ") + b.ti}>
      <Cover b={b} />
      <div className="bk-ti">{b.ti}</div>
      <div className="bk-tz">{b.dev}</div>
      <div className="bk-foot"><span>{b.year ? b.year : ""}</span><span className="bk-like">{b.rating ? "★ " + (b.rating / 10).toFixed(1).replace(".", ",") : ""}</span></div>
    </button>
  );
}

function Catalog() {
  const [q, setQ] = useState("");
  const [en, setEn] = useState("");
  const [len, setLen] = useState("");
  const [dec, setDec] = useState("");
  const [sort, setSort] = useState(0);
  const [shown, setShown] = useState(BATCH);
  const [selN, setSelN] = useState<number | null>(null);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(3);

  const list = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const d = dec === "" ? null : DECADES[parseInt(dec, 10)];
    const out = BOOKS.filter((b) =>
      (en === "" || (en === "y") === b.en) &&
      (len === "" || (len === "0" ? b.len === 0 : b.len === parseInt(len, 10))) &&
      (!d || (b.year > 0 && b.year >= d[1] && b.year <= d[2])) &&
      words.every((w) => b.hay.includes(w)));
    if (sort === 1) out.sort((a, b) => a.ti.localeCompare(b.ti));
    else if (sort === 2) out.sort((a, b) => b.rating - a.rating || b.votes - a.votes);
    else if (sort === 3) out.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    else if (sort === 4) out.sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
    else out.sort((a, b) => a.rank - b.rank);
    return out;
  }, [q, en, len, dec, sort]);

  useEffect(() => { setShown(BATCH); setSelN(null); }, [q, en, len, dec, sort]);

  useEffect(() => {
    const measure = () => {
      const el = shelfRef.current;
      if (!el) return;
      try {
        const t = getComputedStyle(el).gridTemplateColumns || "";
        const n = t.split(" ").filter((x) => x && x !== "none").length;
        if (n > 0) setCols(n);
      } catch { /* keep previous */ }
    };
    measure();
    window.addEventListener("resize", measure);
    let ro: ResizeObserver | null = null;
    try {
      if (typeof ResizeObserver !== "undefined" && shelfRef.current) { ro = new ResizeObserver(measure); ro.observe(shelfRef.current); }
    } catch { ro = null; }
    return () => { window.removeEventListener("resize", measure); if (ro) ro.disconnect(); };
  }, [list.length > 0]);

  useEffect(() => {
    if (selN == null) return;
    const el = detailRef.current;
    if (!el) return;
    try { if (typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" }); } catch { /* ignore */ }
  }, [selN]);

  const toggle = (b: VN) => setSelN((cur) => (cur === b.n ? null : b.n));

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
  const filtered = q.trim() !== "" || en !== "" || len !== "" || dec !== "";
  const reset = () => { setQ(""); setEn(""); setLen(""); setDec(""); setSort(0); };
  return (
    <>
      <div className="bk-tools">
        <input className="bk-search" type="search" value={q} placeholder="Cari judul, judul Jepang, pengembang, atau tag…" aria-label="Cari visual novel"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
        <div className="bk-filters">
          <select className="bk-select" value={en} aria-label="Filter terjemahan Inggris" onChange={(e: ChangeEvent<HTMLSelectElement>) => setEn(e.target.value)}>
            <option value="">Terjemahan Inggris: semua</option>
            <option value="y">Ada terjemahan Inggris</option>
            <option value="n">Tanpa terjemahan Inggris</option>
          </select>
          <select className="bk-select" value={len} aria-label="Filter durasi" onChange={(e: ChangeEvent<HTMLSelectElement>) => setLen(e.target.value)}>
            <option value="">Durasi: semua</option>
            {LENS.map((s, i) => i ? <option key={i} value={String(i)}>{s}</option> : null)}
            <option value="0">Durasi tidak tercantum</option>
          </select>
          <select className="bk-select" value={dec} aria-label="Filter tahun rilis" onChange={(e: ChangeEvent<HTMLSelectElement>) => setDec(e.target.value)}>
            <option value="">Tahun rilis: semua</option>
            {DECADES.map((d, i) => <option key={i} value={String(i)}>{d[0]}</option>)}
          </select>
          <select className="bk-select" value={String(sort)} aria-label="Urutkan" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSort(parseInt(e.target.value, 10))}>
            {SORTS.map((s, i) => <option key={i} value={String(i)}>{"Urut: " + s}</option>)}
          </select>
          {filtered || sort !== 0 ? <button type="button" className="bk-reset" onClick={reset}>Atur ulang</button> : null}
        </div>
        <div className="bk-count">{filtered ? fmtNum(list.length) + " judul cocok dari " + fmtNum(BOOKS.length) + " di rak ini" : fmtNum(BOOKS.length) + " judul di rak ini"} · {SORTS[sort].toLowerCase()} · menampilkan {fmtNum(Math.min(shown, list.length))}</div>
      </div>
      {vis.length ? (
        <div ref={shelfRef} className="bk-shelf">
          {vis.map((b, i) => {
            const endRow = (i + 1) % cols === 0 || i === vis.length - 1;
            const rowStart = i - (i % cols);
            const chosen = endRow ? vis.slice(rowStart, i + 1).find((x) => x.n === selN) : undefined;
            return [
              <BookTile key={"t" + b.n} b={b} onOpen={toggle} active={b.n === selN} />,
              chosen ? <Detail key={"d" + chosen.n} b={chosen} onClose={() => setSelN(null)} dref={(el: HTMLDivElement | null) => { detailRef.current = el; }} /> : null,
            ];
          })}
        </div>
      ) : <div className="bk-none">Tidak ada judul yang cocok di rak ini. Coba kata atau filter lain, atau cari di rak lain lewat menu rak.</div>}
      {shown < list.length ? (
        <div className="bk-morewrap">
          <button type="button" className="bk-more" onClick={() => setShown((x) => x + BATCH)}>Muat lebih banyak ↓</button>
        </div>
      ) : null}
      <div ref={sentinel} className="bk-sentinel">{shown < list.length ? "Menampilkan " + fmtNum(Math.min(shown, list.length)) + " dari " + fmtNum(list.length) + " judul" : list.length ? "Akhir rak ini · " + fmtNum(list.length) + " judul" : ""}</div>
    </>
  );
}

function Popular() {
  const [sel, setSel] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (sel == null) return;
    const el = ref.current;
    if (!el) return;
    try { if (typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" }); } catch { /* ignore */ }
  }, [sel]);
  const items = TOPB.slice(0, TOP_N);
  if (!items.length) return null;
  return (
    <section className="bk-pop" aria-label="Visual novel yuri terpopuler">
      <div className="bk-sect"><span>🏆 Terpopuler</span><i /></div>
      <div className="bk-popsub">{items.length} visual novel yuri Jepang teratas menurut jumlah suara di VNDB · ketuk judul untuk melihat detail</div>
      <div className="bk-poplist">
        {items.map((b, i) => {
          const on = sel === i;
          return (
            <div key={i} className={"bk-popitem" + (on ? " on" : "")}>
              <div className="bk-poprow">
                <span className={"bk-rank" + (i < 3 ? " top" + (i + 1) : "")} style={i < 3 ? undefined : { background: PALETTE[b.c].bg }}>{i + 1}</span>
                <button type="button" className="bk-popmain" onClick={() => setSel(on ? null : i)} aria-expanded={on}>
                  <Thumb b={b} />
                  <span className="bk-ptext">
                    <span className="bk-popti">{b.ti}</span>
                    <span className="bk-popa">{b.dev}{b.jp && b.jp !== b.ti ? " · " + b.jp : ""}</span>
                    <span className="bk-popmeta">{b.year ? <span>{b.year}</span> : null}<span className="bk-popk">{fmtNum(b.votes)} suara</span>{b.rating ? <span>★ {(b.rating / 10).toFixed(2).replace(".", ",")}</span> : null}{b.en ? <span className="bk-popst">EN</span> : null}{b.nsfw ? <span className="bk-popnsfw">NSFW</span> : null}</span>
                  </span>
                </button>
                <a className="bk-poplink" href={b.url} target="_blank" rel="noopener noreferrer" aria-label={"Buka " + b.ti + " di VNDB"}>Buka di<br />VNDB ↗</a>
              </div>
              {on ? <Detail b={b} onClose={() => setSel(null)} dref={(el: HTMLDivElement | null) => { ref.current = el; }} /> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Home() {
  if (!INFO) return null;
  const items = LIST;
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>visual novel yuri</small></div>
        <div className="bk-stat"><b>{INFO.shelves}</b><small>rak</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.cols)}</b><small>punya terjemahan Inggris</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.authors)}</b><small>pengembang</small></div>
      </div>
      {INFO.rm ? <div className="bk-range">{INFO.rm}</div> : null}
      {SCAN_TXT ? <div className="bk-range">{SCAN_TXT}</div> : null}
      {INFO.top.length ? (
        <>
          <div className="bk-sect"><span>Tag terbanyak</span><i /></div>
          <div className="bk-toptags">{INFO.top.map(([t, c], i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t} · {fmtNum(c)}</span>)}</div>
        </>
      ) : null}
      {BACK.length ? <div className="bk-toc">{BACK.map((x) => <a key={x.key} href={x.url} target="_top"><span className="bk-tocn" style={{ background: "#e2554a" }}>{x.title}</span><small>{x.sub}</small></a>)}</div> : null}
      <div className="bk-sect"><span>{TOC_HEAD}</span><i /></div>
      <div className="bk-toc">
        {items.map((x, i) => x.url
          ? <a key={x.key} href={x.url} target="_top"><span className="bk-tocn" style={{ background: i % 2 ? TEAL : DEEP }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? TEAL : DEEP }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-help">{HELP_TXT}</div>
    </>
  );
}

const CSS = [
  ".bk-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(15,157,148,0.13) 1.4px, transparent 1.6px),radial-gradient(rgba(11,111,106,0.10) 1.2px, transparent 1.5px);background-size:18px 18px,18px 18px;background-position:0 0,9px 9px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:12px;overflow-x:hidden}",
  ".bk-banner{position:relative;border-radius:26px;background:linear-gradient(135deg,#d9f5f1 0%,#ffffff 55%,#fff1ee 100%);border:2px solid #bfe9e4;box-shadow:0 8px 22px rgba(15,157,148,0.14);padding:18px 18px 16px;overflow:hidden}",
  ".bk-banner:before{content:'';position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(15,157,148,0.25) 0 38%,transparent 39%),radial-gradient(rgba(15,157,148,0.5) 2px,transparent 2.5px);background-size:100% 100%,10px 10px;pointer-events:none}",
  ".bk-banner:after{content:'';position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;border:3px dashed rgba(11,111,106,0.3);pointer-events:none}",
  ".bk-kicker{position:relative;display:inline-block;background:" + TEAL + ";color:#ffffff;font-weight:800;font-size:11px;letter-spacing:1.6px;padding:4px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(15,157,148,0.3)}",
  ".bk-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:30px;line-height:1.1;margin-top:10px;color:" + DEEP_D + ";letter-spacing:0.2px;overflow-wrap:anywhere}",
  ".bk-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px;color:#3b5452}",
  ".bk-nav{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;box-shadow:0 4px 12px rgba(15,157,148,0.10)}",
  ".bk-navbtn{width:100%;display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;border:none;background:transparent;padding:10px 14px;font-size:13.5px;font-weight:800;color:" + DEEP_D + ";text-align:left;font-family:inherit}",
  ".bk-navlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:0 10px 10px}",
  ".bk-navitem{display:flex;flex-direction:column;gap:1px;padding:7px 10px;border:1.5px solid #bfe9e4;border-radius:12px;text-decoration:none;color:" + INK + ";font-size:12.5px;font-weight:800;background:#f6fdfc}",
  ".bk-navitem small{font-weight:600;font-size:11px;color:#5b7371}",
  ".bk-navitem.cur{background:" + DEEP + ";color:#ffffff;border-color:" + DEEP + "}",
  ".bk-navitem.cur small{color:#d9f5f1}",
  ".bk-tools{display:flex;flex-direction:column;gap:8px;border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px;box-shadow:0 4px 12px rgba(15,157,148,0.10)}",
  ".bk-search{width:100%;box-sizing:border-box;border:2px solid " + TEAL + ";border-radius:12px;padding:10px 12px;font-size:15px;font-family:inherit;color:" + INK + ";background:#f6fdfc;outline:none}",
  ".bk-filters{display:flex;gap:8px;flex-wrap:wrap}",
  ".bk-select{flex:1 1 120px;min-width:0;max-width:100%;border:2px solid #bfe9e4;border-radius:12px;padding:8px 10px;font-size:13.5px;font-weight:700;font-family:inherit;color:" + INK + ";background:#f6fdfc}",
  ".bk-reset{cursor:pointer;border:2px solid " + TEAL + ";border-radius:12px;padding:8px 12px;font-size:13px;font-weight:800;font-family:inherit;color:" + TEAL_D + ";background:#ffffff}",
  ".bk-count{font-size:12px;font-weight:700;color:#5b7371}",
  ".bk-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:18px 10px;padding:16px 10px 14px;border:2px dotted " + TEAL + ";border-radius:18px;background:linear-gradient(180deg,#eaf8f6 0%,#ffffff 100%);align-items:start}",
  ".bk-tile{position:relative;display:flex;flex-direction:column;gap:3px;border:none;background:transparent;padding:0 0 8px;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0;border-bottom:7px solid #b08d57;border-radius:0 0 3px 3px;box-shadow:0 6px 0 -3px rgba(120,80,40,0.18)}",
  ".bk-cover{position:relative;width:100%;aspect-ratio:2/3;border-radius:5px 11px 11px 5px;overflow:hidden;box-shadow:3px 4px 9px rgba(15,60,58,0.28),inset 0 0 0 1px rgba(255,255,255,0.18);display:flex;flex-direction:column;justify-content:center;padding:22px 8px 26px 16px;box-sizing:border-box}",
  ".bk-cover.big{padding:26px 10px 30px 18px}",
  ".bk-cover.img{padding:0;background:#eaf8f6}",
  ".bk-cimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}",
  ".bk-spine{position:absolute;left:0;top:0;bottom:0;width:9px;box-shadow:inset -2px 0 0 rgba(255,255,255,0.22),inset 2px 0 0 rgba(0,0,0,0.12)}",
  ".bk-spine.soft{width:7px;background:linear-gradient(90deg,rgba(0,0,0,0.22),rgba(255,255,255,0.12) 60%,transparent);box-shadow:none}",
  ".bk-shine{position:absolute;right:-30%;top:-20%;width:70%;height:60%;border-radius:50%;background:rgba(255,255,255,0.10);pointer-events:none}",
  ".bk-ct{position:relative;font-family:" + DISPLAY + ";font-weight:900;line-height:1.18;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 1px 1px rgba(0,0,0,0.12)}",
  ".bk-ca{position:absolute;left:16px;right:8px;bottom:7px;font-size:10px;font-weight:700;opacity:0.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-top:1.5px solid;padding-top:3px}",
  ".bk-cg{position:absolute;right:6px;top:6px;font-size:9px;font-weight:800;border-radius:999px;padding:1px 6px;max-width:80%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-cg.st{background:#d9f5f1;color:" + DEEP_D + ";box-shadow:0 1px 3px rgba(0,0,0,0.25)}",
  ".bk-cg.st.wip{background:" + TEAL + ";color:#ffffff}",
  ".bk-nsfw{position:absolute;left:9px;top:6px;font-size:9px;font-weight:900;border-radius:4px;padding:1px 5px;background:#1d1d1d;color:#ffe9e4;letter-spacing:0.5px}",
  ".bk-nsfwin{display:inline-block;margin-left:6px;font-size:10px;font-weight:900;border-radius:4px;padding:0 5px;background:#1d1d1d;color:#ffe9e4}",
  ".bk-ti{font-size:12.5px;font-weight:800;line-height:1.25;margin-top:4px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}",
  ".bk-tz{font-size:11px;color:#5b7371;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-foot{display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:11px;font-weight:800;color:" + DEEP_D + "}",
  ".bk-like{color:" + TEAL_D + "}",
  ".bk-sentinel{text-align:center;font-size:12.5px;font-weight:800;color:#5b7371;padding:6px 0 2px;min-height:20px}",
  ".bk-none{border:2px dashed " + TEAL + ";border-radius:16px;padding:16px;text-align:center;font-size:13.5px;font-weight:700;background:#f6fdfc}",
  ".bk-tile.on{border-bottom-color:" + TEAL + "}",
  ".bk-tile.on .bk-cover{box-shadow:0 0 0 3px " + TEAL + ",3px 4px 9px rgba(15,60,58,0.28)}",
  ".bk-detail{grid-column:1 / -1;position:relative;width:100%;background:" + PAPER + ";border-radius:20px;border:3px solid " + DEEP + ";padding:12px 14px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;box-shadow:0 6px 18px rgba(11,111,106,0.18);margin:2px 0 6px;scroll-margin:12px}",
  ".bk-dhead{display:flex;justify-content:space-between;align-items:center;gap:8px}",
  ".bk-dlbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + DEEP_D + "}",
  ".bk-close2{align-self:center}",
  ".bk-morewrap{display:flex;justify-content:center;padding:2px 0}",
  ".bk-more{cursor:pointer;border:2px solid " + DEEP + ";border-radius:999px;padding:10px 22px;font-size:14px;font-weight:900;font-family:inherit;color:#ffffff;background:" + DEEP + ";box-shadow:0 3px 8px rgba(11,111,106,0.3)}",
  ".bk-close{align-self:flex-end;cursor:pointer;border:none;background:" + DEEP + ";color:#ffffff;border-radius:10px;padding:7px 12px;font-size:13px;font-weight:800;font-family:inherit}",
  ".bk-dtop{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:start}",
  ".bk-dcover{min-width:0}",
  ".bk-dinfo{min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".bk-dti{font-family:" + DISPLAY + ";font-weight:900;font-size:19px;line-height:1.2;color:" + DEEP_D + ";overflow-wrap:anywhere;margin-bottom:2px}",
  ".bk-dalt{font-size:12.5px;font-weight:700;color:#5b7371;margin-bottom:4px;overflow-wrap:anywhere}",
  ".bk-dmeta{font-size:13px;line-height:1.4}",
  ".bk-lbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + TEAL_D + ";margin-bottom:3px}",
  ".bk-syn{border:2px solid " + TEAL + ";border-radius:16px;background:#f6fdfc;padding:10px 12px;font-size:14px;line-height:1.5}",
  ".bk-synhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}",
  ".bk-synhead .bk-lbl{margin-bottom:0}",
  ".bk-orig{cursor:pointer;border:1.5px solid " + TEAL + ";border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:800;font-family:inherit;color:" + TEAL_D + ";background:#ffffff;white-space:nowrap}",
  ".bk-synp{margin:0 0 6px;white-space:pre-line;overflow-wrap:anywhere}.bk-synp:last-child{margin-bottom:0}",
  ".bk-dtags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
  ".bk-dtags .bk-lbl{width:100%}",
  ".bk-tag{font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#d9f5f1;color:" + DEEP_D + ";border:1.5px solid rgba(11,111,106,0.2)}",
  ".bk-tag.coral{background:#eaf8f6;color:" + TEAL_D + ";border-color:#bfe9e4}",
  ".bk-open{display:block;text-align:center;padding:12px 14px;border-radius:14px;background:" + TEAL + ";color:#ffffff;font-size:15px;font-weight:900;text-decoration:none;box-shadow:0 3px 8px rgba(15,157,148,0.35)}",
  ".bk-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
  ".bk-stat{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;box-shadow:0 4px 10px rgba(15,157,148,0.10);text-align:center;padding:9px 4px}",
  ".bk-stat b{display:block;font-family:" + DISPLAY + ";font-weight:900;font-size:22px;color:" + DEEP_D + "}",
  ".bk-stat small{font-size:11px;font-weight:700;color:#3b5452}",
  ".bk-range{text-align:center;font-size:13px;font-weight:800;color:#3b5452;line-height:1.5}",
  ".bk-sect{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".bk-sect span{font-family:" + DISPLAY + ";font-weight:900;font-size:17px;background:#ffffff;color:" + DEEP_D + ";border:2px solid " + TEAL + ";box-shadow:0 3px 8px rgba(15,157,148,0.16);padding:4px 16px;border-radius:999px}",
  ".bk-sect i{flex:1;height:0;border-top:3px dotted " + TEAL + "}",
  ".bk-toptags{display:flex;flex-wrap:wrap;gap:6px}",
  ".bk-toc{display:grid;grid-template-columns:1fr;gap:7px}",
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #bfe9e4;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(15,157,148,0.08)}",
  ".bk-toc small{font-weight:600;color:#5b7371;font-size:11.5px;text-align:right}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:nowrap;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-help{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;line-height:1.5}",
  ".bk-credit{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".bk-credit a{color:" + DEEP_D + "}",
  ".bk-note{font-weight:500;font-size:11.5px;color:#5b7371;margin-top:3px}",
  ".bk-pop{display:flex;flex-direction:column;gap:8px;margin-top:4px}",
  ".bk-popsub{font-size:12.5px;font-weight:700;color:#5b7371;text-align:center}",
  ".bk-poplist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}",
  ".bk-popitem{display:block;border:2px solid #bfe9e4;border-radius:16px;background:#ffffff;box-shadow:0 3px 8px rgba(15,157,148,0.08);overflow:hidden}",
  ".bk-popitem.on{border-color:" + TEAL + "}",
  ".bk-poprow{display:grid;grid-template-columns:34px 1fr 62px;gap:8px;align-items:center;padding:8px}",
  ".bk-rank{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px 14px 14px 10px;font-family:" + DISPLAY + ";font-weight:900;font-size:15px;color:#ffffff;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-rank.top1{background:linear-gradient(135deg,#f6c445,#d99a12);color:#3d2a00}",
  ".bk-rank.top2{background:linear-gradient(135deg,#dfe4ee,#a9b2c4);color:#2b3245}",
  ".bk-rank.top3{background:linear-gradient(135deg,#e6a877,#b9743f);color:#3a1d08}",
  ".bk-popmain{display:grid;grid-template-columns:46px 1fr;gap:8px;align-items:center;border:none;background:transparent;padding:0;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0}",
  ".bk-pthumb{position:relative;display:block;width:46px;aspect-ratio:2/3;border-radius:4px 7px 7px 4px;overflow:hidden;background:#eaf8f6;box-shadow:2px 2px 5px rgba(15,60,58,0.25)}",
  ".bk-pthumb img,.bk-pthumb span{display:block;width:100%;height:100%;object-fit:cover}",
  ".bk-ptext{display:flex;flex-direction:column;gap:2px;min-width:0}",
  ".bk-popti{font-size:14px;font-weight:900;line-height:1.25;color:" + DEEP_D + ";overflow-wrap:anywhere}",
  ".bk-popa{font-size:12px;font-weight:700;color:#5b7371;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-popmeta{display:flex;flex-wrap:wrap;gap:4px 8px;font-size:11.5px;font-weight:800;color:#3b5452;align-items:center}",
  ".bk-popk{color:" + TEAL_D + "}",
  ".bk-popst{border-radius:999px;padding:0 7px;background:#d9f5f1;color:" + DEEP_D + "}",
  ".bk-popst.wip{background:#eaf8f6;color:" + TEAL_D + "}",
  ".bk-popnsfw{border-radius:4px;padding:0 5px;background:#1d1d1d;color:#ffe9e4;font-size:10px}",
  ".bk-poplink{display:block;text-align:center;text-decoration:none;font-size:11px;font-weight:900;line-height:1.2;color:#ffffff;background:" + TEAL + ";border-radius:12px;padding:7px 4px;box-shadow:0 2px 6px rgba(15,157,148,0.3)}",
  ".bk-popitem .bk-detail{margin:0 6px 8px;width:auto}",
  "@media (min-width: 600px){.bk-shelf{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:22px 14px}.bk-detail{max-width:760px;justify-self:center}.bk-dtop{grid-template-columns:160px 1fr}.bk-stats{grid-template-columns:repeat(4,1fr)}}",
  "@media (min-width: 760px){.bk-toc{grid-template-columns:1fr 1fr}.bk-root{padding:16px}.bk-title{font-size:36px}}",
  "@media (max-width: 360px){.bk-shelf{grid-template-columns:repeat(2,1fr)}.bk-dtop{grid-template-columns:100px 1fr}.bk-poprow{grid-template-columns:30px 1fr 56px}}",
  ".bk-cimg.blur{filter:blur(11px);transform:scale(1.08)}",
  ".bk-blurmask{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;text-align:center;font-size:10px;font-weight:900;color:#ffffff;background:rgba(20,20,20,0.28);cursor:pointer;padding:4px;line-height:1.2}",
  ".bk-pthumb .bk-blurmask{font-size:7px}",
  ".bk-rankno{position:absolute;left:0;bottom:0;font-size:10px;font-weight:900;background:rgba(11,63,60,0.82);color:#ffffff;border-radius:0 8px 0 0;padding:1px 7px}",
  ".bk-en{position:absolute;right:6px;bottom:6px;font-size:9px;font-weight:900;border-radius:999px;padding:1px 6px;background:#ff7a6b;color:#ffffff;box-shadow:0 1px 3px rgba(0,0,0,0.25)}",
  ".bk-djp{font-size:13px;font-weight:700;color:#3b5452;margin-bottom:3px;overflow-wrap:anywhere}",
].join("");

export default function App() {
  return (
    <Page title={TITLE} summary={SUMMARY} width="wide">
      <style>{CSS}</style>
      <div className="bk-root">
        <header className="bk-banner">
          <span className="bk-kicker">{KICKER}</span>
          <div className="bk-title">{HEAD}</div>
          <div className="bk-sub">{SUB}</div>
        </header>
        {NAV.length < 2 ? null : <ShelfNav />}
        {INFO ? <Home /> : <Catalog />}
        <Popular />
        {NAV.length < 2 ? null : <ShelfNav />}
        <footer className="bk-credit">
          <div>Sumber: <a href="https://vndb.org/" target="_blank" rel="noopener noreferrer">VNDB</a> ↗</div>
          <div className="bk-note">Data (judul, pengembang, tanggal rilis, durasi, rating, platform, bahasa, tag, dan deskripsi asli) diambil dari VNDB. Deskripsi tidak diterjemahkan. Sampul yang ditandai NSFW oleh VNDB diburamkan; ketuk sampulnya untuk melihat.</div>
        </footer>
      </div>
    </Page>
  );
}
