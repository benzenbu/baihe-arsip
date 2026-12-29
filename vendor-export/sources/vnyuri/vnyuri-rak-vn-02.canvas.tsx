import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent, type MouseEvent } from "grok/canvas";

type Row = [string, string, string, string, string, number, number, number, number, number, string, string, string, string, string, number, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Visual Novel Yuri Jepang · VNDB · Rak VN 02";
const SUMMARY = "Rak VN 02: judul #132–#262 · 131 visual novel yuri Jepang dari VNDB.";
const HEAD = "Rak Visual Novel Yuri Jepang · VNDB · Rak VN 02";
const SUB = "#132–#262 · 131 judul · 6–1 suara · dari yang terpopuler";
const INFO: { total: number; shelves: number; seasons: number; cols: number; authors: number; rm: string; top: [string, number][] } | null = null;
const LIST: Nav[] = [];
const KIND: string = "shelf";
const NAV: Nav[] = [{"key":"home","title":"← Beranda rak VN yuri","sub":"Beranda · daftar rak & Terpopuler","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6640eb20-cde2-46de-bbac-7c4b538941f4","current":false},{"key":"r01","title":"Rak VN 01","sub":"#1–#131 · 131 judul · 1.816–6 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0425e03d-847f-4e75-9d6c-a9b6118c6c1a","current":false},{"key":"r02","title":"Rak VN 02","sub":"#132–#262 · 131 judul · 6–1 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3d5a40cc-9469-4eb9-8b08-5b0c06df845c","current":true},{"key":"r03","title":"Rak VN 03","sub":"#263–#391 · 129 judul · 1–0 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a3034111-8233-46dc-869a-6ba71de2ec16","current":false}];
const TAGS: string[] = [];
const ROWS: Row[] = [["v31390","Kochira, Hahanaru Hoshi yori","こちら、母なる星より","Daisyworld Corp.","2021-10-28",2021,0,0,62.4,6,"PlayStation 4, Nintendo Switch","Jepang","A virus that is said to have come from space brought unprecedented damage to earth.\n\nA long time has passed since that catastrophe, and now there are only the six of us in Ikebukuro.\n\nThe city has shrunk in size, and its buildings have been toppled and decorated with green grass and blue water.\n\nThe scent of an air conditioner comes from somewhere…\n\n“This is Mother Earth!” And we’re doing good today!\n\n[from Gematsu]","Slice of Life|Female Protagonist|Girl x Girl Romance Only|Survival Focus|Mystery","../assets/f2bd9eaee4a696877337787e.webp",0,132],["v12524","Koi Iro Crescendo ~Princess Diva of Convallaria~","恋色クレシェンド 〜Princess Diva of Convallaria〜","Shoujo Idenshi","2012-04-21",2012,2,450,62,6,"Windows","Jepang","I thought it was love at first sight. When you smiled, my heart pounded and my cheeks turned hot. I won't ever, ever forget that... Today, I got to see you. Today, I got to talk to you. Today, today, today, today... With these little things piling up, I'm getting to know you.\n\nThe princess diva of Convallaria sang of love again today.\n\nI love you, and these feelings won't change, but little by little, bit by bit, something is changing. I thought it was love at first sight. Beautifully and tenderly, longing for my senpai. That's what I thought. As the days have gone by, this feeling has gradually grown, and I've finally begun to notice it...\n\n[Translated from the official website]","School Festival|Girl x Girl Romance Only|Vocaloid|Girl x Girl Romance|All-girls School|Protagonist's Senpai as a Heroine|Female Protagonist|Protagonist's Kouhai as a Heroine","../assets/adabe6e5e2661a0ccd0ef739.webp",0,133],["v8886","Girl 2","ガール２","Juice","1996-10-01",1996,0,0,59.7,6,"Windows, PC-98","Jepang","Reiko is a female tutor of three young girls. Here are three stories of what happened at the lessons.\n\n[From vndbreview]","Lesbian Sex|Tutor Protagonist|Female Protagonist|Lesbian Sex Only|Sexual Content|School|Nukige|Bondage","../assets/bad6f8d204967c446a49547c.webp",1,134],["v9574","Himitsu no Hanazono","秘密の花園","Soft Circle Astarte","2010-01-15",2010,2,152,59.7,6,"Windows","Jepang","Ayako lives with her mother after the accident that took her father's life.\nHer mother and her were in very good terms, and their relationship was more like a that of sisters.\nHowever, one day, Ayako could no longer withhold her thought that she had been kept deep in her heart.\n\nThis is a visual novel on the theme of lesbian bondage.\n\n[From DLsite]","Lesbian Sex|Sexual Slavery|Female Domination|Blood-related Mother/Daughter Incest|BDSM|Lesbian Sex Only|Nukige|Bondage","../assets/f2495bf664566868fdcee52b.webp",1,135],["v9087","Slope","スロープ","Queen Soft","1990-01-19",1990,2,0,59.7,6,"PC-88, PC-98","Jepang","Mai transfers into all girl highschool to break free from ordinary school life and to experience everything that a girl school can give, including lesbian relationships.\n\n[From vndbreview]","All-girls School|Sexual Content|Lesbian Sex|Female Protagonist|Teacher Heroine|Girl x Girl Romance Only|Vibrators|Tribadism","../assets/d06a198873203c846f4dc0ac.webp",0,136],["v6968","charade","","Apple Pie","1995-10-27",1995,0,0,59.7,6,"PC-98","Jepang","Charade describes the daily high-school routine of a girl named Kazumi. The game proceeds from one school day to another, putting Kazumi in the same situations, facing the same choices. Those choices, as well as random events and meetings with other characters, schoolmates and teachers (only female), change Kazumi's viewpoints as well as relationships with the other girls.\n\n[from MobyGames]","High School|Lesbian Sex|Female Protagonist|Protagonist with Glasses|Student Protagonist|Ponytail Heroine|Strap-on Dildos|Sixty-nine","../assets/0946afd90faca11c3c28449a.webp",0,137],["v60306","Tomoe no Tantei Monogatari ~Nozokima na Watashi no Tenshoku~","友恵の探偵物語 ～のぞき魔な私の天職～","WendyBell","2026-02-27",2026,2,0,59.4,6,"Windows","Jepang","","Female Protagonist|Voyeurism|Nukige|Private Detective Protagonist|Sounds of Copulation|Background Moans|Lesbian Sex","../assets/99ad6abbc87a67cd133c288e.webp",1,138],["v9524","ALICE","","PSK","1984-07",1984,0,0,58.9,6,"FM-7, PC-88","Jepang","Alice: Adventures in Wonderland is a rather frivolous adaptation of Lewis Carroll's classic tale. It is a text adventure with graphics; the player can interact with the environment by typing combinations of verbs and objects. Content-wise, the game features a few familiar characters and situations from the book, but many of them are completely new and involve not only story segments (such as a fight with a dragon) but also explicit erotic images such as naked pixies etc.\n\n[From MobyGames]","Sexual Content|Lesbian Sex|Rape|Female Protagonist|Fairy Tale|Completely Avoidable Protagonist Rape","../assets/790b9ba617014627d9fc2cd1.webp",0,139],["v10901","Gakuen Taimaden Reiko","学園退魔伝レイコ","Trush","1994-10-28",1994,2,81,58.9,6,"DOS, PC-98","Jepang, Tionghoa (Tradisional)","An adventure game staring a brown-haired japanese schoolgirl and her various lesbian adventures. It appears to be pretty linear.\n\n[Edited From PC98.ORG]\n\nIn order to investigate an incident happened at a girl's school the heroine transfers there as a student. Upon arrival she feels being watched and the only student she meets runs away from her in fear...\n\n[From kivandopulus' VNDBReview blog]","Sexual Content|Lesbian Sex|Female Protagonist|Tentacle Rape|Bondage|High Sexual Content|Church|Object Insertion","../assets/dca4d61a912435f0fabaab3e.webp",1,140],["v59619","Yumeochi no Melme","夢堕ちのメルメ","nrn","2025-09-29",2025,1,22,58.5,6,"Windows, Web","Jepang, Tionghoa (Sederhana)","A short story about a dreamy girl who is deceived by her free-spirited senior.","Only a Single Heroine|Girl x Girl Romance Only|Female Protagonist","../assets/79d6ce5d5ef8e8db29a4c065.webp",0,141],["v13340","Kunoichi Inpou de Gokuraku Shouten♪ ~Tokihanatareta Eroero Ninjutsu!?~","くノ一淫法で極楽昇天♪ ～解き放たれたエロエロ忍術!?～","softhouse-seal","2013-09-27",2013,0,0,57.7,6,"Windows","Jepang","Karasu was a lawless ninja on the run.\nHyoka and Monika are ninjettes who want to save the village he ruined.\nThe two girls face up to a taboo-breaking ninja and his men corrupted by the dark arts!\n\n[From DLSite English]","Sexual Content|Lesbian Sex|Tentacle Rape|Monster Girl Heroine|Sex With Monsters|Sex in Water|Stuck in Meatwall|Wet and Messy","../assets/c414838fb38cd1741a0f902b.webp",1,142],["v28484","Anata no Shisen","貴女の視線","Good Luck","2020-05-17",2020,1,41,56.4,6,"Windows","Jepang","","Female Protagonist|Lesbian Heroine|Girl x Girl Romance Only|Lesbian Protagonist|Protagonist's Senpai as a Heroine|Adult Protagonist|Modern Day Japan|Adult Heroine","../assets/cedf2854c1654ca282a4c8cf.webp",0,143],["v3776","Joshuu Kangoku ~1 Gou Tou: Aoi Hen~","女囚姦獄～1号棟：葵編～","ZERO","2008-01-25",2008,2,0,56.1,6,"Windows","Jepang","Aoi has been put into a prison for murder. What awaits her there is a variety of sexual insults. Will she be able to reverse a false accusation and find the truth...?\n\n[From ErogeShop]","Prison|Lesbian Sex|Rape|Female Protagonist|Nukige|Lesbian Rape|Scat|Tribadism","../assets/af4016acd62ef54acfe27c21.webp",1,144],["v7832","Gakuen Bakuretsu Tenkousei!","学園爆裂転校生!","ZyX","1995-10-20",1995,2,0,55.7,6,"Windows, FM Towns, PC-98","Jepang","A strong girl transferred to a new girls' school and moved in with a room-mate. That day, she got the school regulation girl upset at her. Next day, her room-mate is missing and she went searching the school for her room-mate. What she finds are a bunch of nasty stuff. If you can get her pass the four bad endings, she can rescue her room-mate, even if a bit late.\n\n[From Li's Fun House]","Sexual Content|Lesbian Sex|Female Protagonist|Ojousama Heroine|Heroine with Glasses|Student Heroine|Lesbian Rape|Ponytail Heroine","../assets/e4bafa8c804011cf1a265dc8.webp",0,145],["v6234","Bitter & Sweet","","Soft Circle Astarte","2006-04-27",2006,0,270,65.6,5,"Windows","Jepang","A collection of three short stories:\n\n1. Main heroine tries to give chocolate to school idol Ayano on Valentine's Day, but ends up receiving chocolate from different people\n2. Student council chairman favors kouhai and confesses to her under the cherry blossoms on the Christmas night.\n3. Main character enters Spring with fresh aspirations and has a special encounter that gives birth to new feeling.\n\n[From vndbreview]","Girl x Girl Romance|Female Protagonist|Heroine with Glasses|Girl x Girl Romance Only|Valentine's Day|High School Student Heroine","../assets/d1d8e2e77af8d636726099bc.webp",0,146],["v5312","Strike Witches: Anata to Dekiru Koto - A Little Peaceful Days","ストライクウィッチーズ あなたとできること A Little Peaceful Days","Russell Co.,Ltd.","2010-05-27",2010,0,0,65.6,5,"PlayStation 2","Jepang","One day, the world is invaded by a monster called \"Neuroi\". One and only hope for the humans is the \"Strike Witches\". The witches are sent to an isolated island for exercises. However, they are attacked by Neuroi on their way to the island! Since the aircraft carrier gets damaged, it leaves them on the island and returns to the base. Therefore, they will need to stay on the island until the support arms join them....\n\n[From HimeyaShop]","Loli Heroine|Military|Girl x Girl Romance|Soldier Heroine|Female Protagonist|Soldier Protagonist|Military Base|Europe","../assets/0739bad5a0dcab5752f4019c.webp",0,147],["v8555","Anniversary ~Natsuyasumi no Omoide~","アニヴァーサリー ～夏休みの想い出～","Chime Corporation","1993-12-03",1993,0,300,63.9,5,"PC-98","Jepang","Anniversary: Memories of Summer Vacation tells the story of a young girl named Ringo. One night, Ringo witnesses an impish girl named Cherry seducing another girl. At first she feels repulsed, but after a while finds out that she is excited... soon she and Cherry become lovers and soulmates, unaware of the fact that Cherry is being hunted by the authorities...\n\n[From Moby Games]","Mind Control|Major Antagonist|Alien Heroine|Lesbian Sex|Miko Heroine|Female Protagonist|Ojousama Heroine|Protagonist's Childhood Friend as a Heroine","../assets/5749303df6c4681cbf1b618d.webp",0,148],["v8185","Guardian Recall ~Shugo Juu Shoukan~","ガーディアンリコール ～守護獣召還～","AGUMIX, Tsuji Jimusho","1996-07-30",1996,3,0,63.9,5,"Windows, PC-98, PlayStation","Jepang","1999: Japan is hit by a sudden earthquake and is left in ruins.\n\n2017: After a period of reconstruction life in Japan nearly returns to normal. However Egubado, the organization behind the earthquake, occupies Tokyo and once again plots to destroy Japan. \n\nTake control of one of two groups of girls who have the ability to control guardian beasts and journey to Tokyo to put an end to Egubado's schemes.","Fighting Protagonist|Future|Low Sexual Content|Dragon|Hotblooded Protagonist|Friendship|Airhead Protagonist|Monsters","../assets/aa725d2076f02f221464f1a9.webp",0,149],["v9019","Princess Danger","ぷりんせすでんじゃあ","Studio Jikkenshitsu","1994-04-21",1994,3,278,63.9,5,"Windows, DOS, macOS, FM Towns, PC-98","Jepang, Tionghoa (Tradisional)","500 years ago the Victorian kingdom built by Victorian I upon defeating the Devil suddenly disappeared after a period of prosperity.\n\nAyumi is the direct descendant and 42th ruler of the Victorian royal family. With the help of her companion Puchi she starts reconstruction of the Victorian kingdom.\n\nIt is said that waking up a great spirit and defeating a new devil is needed for resurrection. God have mercy on any poor souls who stand in Ayumi's way!\n\n[edited from vndbreview]","Female Protagonist|Sexual Content|Lesbian Sex|Comedy|Demons|Ponytail Heroine|Medieval Fantasy|Succubi","../assets/d7bbd55f50770b3422461e0e.webp",0,150],["v13034","BAMBOO GIRLS ~Kendou Shoujo-tachi no Yuri Taiken~","BAMBOO GIRLS～剣道少女達の百合体験～","Loiter Manpuku3D","2010-02-19",2010,1,0,63.1,5,"Windows","Jepang","","Dogs|High Sexual Content|Lesbian Sex Only|Early Sexual Content|Nukige|Cunnilingus|Group Sex of Several Females|Beach","../assets/c898cf69596e07cce0a77fc9.webp",0,151],["v8940","Kurumi-chan Ninja","くるみちゃんにんじゃあ","Studio Jikkenshitsu","1995-07-28",1995,2,0,63.1,5,"PC-98","Jepang","A legendary black ship arrives at Minato shore shipping suspicious black chests. A ninja girl is sent to investigate the contents of the chests.\n\n[From vndbreview]","Lesbian Sex|Bondage|Kunoichi Heroine|Sexual Content|Shinobi|Sword Combat|Female Protagonist|Sword Wielding Protagonist","../assets/d0140327abe1c91be5fb5eb8.webp",1,152],["v6235","Omoi...","想い…","Soft Circle Astarte","2004-05-09",2004,1,90,62.6,5,"Windows","Jepang","Perception of people is individual with everyone.\nNo one can decide what is right and what is wrong.\nSo, what do you think of me ...\n\nAn omnibus visual novel with the theme of \"feelings\".\n\n[Translated from Official site]","Girl x Girl Romance|Female Protagonist|Girl x Girl Romance Only|High School Student Heroine","../assets/31f55e5a9ca514e69b99d79e.webp",0,153],["v32369","Anata ni Ienai Himitsu no Nozomi","あなたに言えないヒミツの望み","Luciolize","2017-12-29",2017,0,48,62.2,5,"Windows, Web","Jepang","","Girl x Girl Romance Only|Female Protagonist","../assets/9a6cd21f32212fed61b8d562.webp",0,154],["v8624","Charm","シャルム","P's PSYTEC Co., Ltd.","1992-10-10",1992,0,0,61.4,5,"PC-98","Jepang","Charm is a visual novel that consists of five very short episodes from the life of a teenage girl named Eriko. The episodes can be accessed separately from the main menu. In the first episode, Eriko describes her ambiguous feelings towards her relative who she sees as her older sister. In the second episode, Eriko has sexual fantasies about her female teacher. In the third episode (without adult content), Eriko participates in a cosplay. The fourth episode tells about her relationship with a female classmate, while the fifth is dedicated to her ambitions and desire to become popular with the boys.\n\n[Modified from Moby Games]","Lesbian Protagonist|Sexual Content|Teacher Heroine|Lesbian Heroine|Girl x Girl Romance Only|High School Student Heroine","../assets/ed6aa11c1e611684358afd98.webp",0,155],["v8330","Let's! Pirates Trouble Vacances","Let’s！パイレーツ　とらぶる・ばかんす","ZyX","1997-02-07",1997,0,0,61.4,5,"Windows, PC-98","Jepang","Two female pirates earned lots of money and are came to a resort. They get interested in rumors of a mad scientist experimenting with monsters creation and look into the matter only to get caught themselves.\n\n[From vndbreview]","Sexual Content|Lesbian Sex|Comedy|Female Protagonist|Vibrators|Object Insertion|Grotesque Nipples|Breast Expansion","../assets/fadd598e77c823aee6f421e0.webp",0,156],["v11317","Tsukiyo ni Otome wa Tegami o Nurasu","月夜に処女は恋文を濡らす","Ray [rei], Omake Novel Seisaku Iinkai","2009-12-29",2009,1,154,61.3,5,"Windows","Jepang","It's just before 9 PM and the classroom is dark.\n\nA month ago, Mayumi started receiving alarming anonymous letters. She teaches at a school for high-class ladies, and suspects the culprit is a student as well — but the contents of the letters are both strange and obscene, detailing dissolute, promiscuous lesbian sex and an unmistakeable, base interest in Mayumi herself entirely unfitting for such ladies. Determined to set the writer straight — or at least get them to leave her alone, as she is quite put upon by the barrage of letters — Mayumi sets out to confront the writer. She has summoned them to the classroom; all that remains is to wait for them to arrive, if they dare.","Suspense|Student Heroine|Girl x Girl Romance|Female Protagonist|Bloody Scenes|Heroine with Glasses|Adult Heroine|Teacher Protagonist","../assets/b7841d2d4638fbbfd2acde21.webp",0,157],["v18664","Anata shika Mienai","あなたしかみえない","Tokai no Abaraya","2015-08-14",2015,2,0,59.8,5,"Windows","Jepang","","Touhou|Lesbian Sex Only|Sister/Sister Incest|Nukige|Sixty-nine|Tribadism","../assets/82a16950e8d6df22bb60915b.webp",0,158],["v9042","Sacchan no Daibouken","サッちゃんの大冒険","AGUMIX","1988-04-04",1988,1,0,59.6,5,"PC-88, PC-98","Jepang","Main hero hears a rumor that Kojima Sachi (Sacchan) loves 500 yen coins. To get close to her he needs to get a rare coin. Then he discovers that Ayako and her lesbian partner have one and the hunt for the coin begins.\n\n[From vndbreview]","Lesbian Sex Only|Female Protagonist|Sexual Content|Lesbian Sex|Comedy|Spontaneous Sex Scenes|High Sexual Content|Student Heroine","../assets/4fc455bc796568baee118ded.webp",1,159],["v13594","K-*N Galge!? -Mio to Ritsu-","けい○んギャルゲー！？-澪と律-","Lesmoe!","2010-10-10",2010,1,0,58.7,5,"Windows","Jepang","","Lesbian Sex|Girl x Girl Romance|Girl x Girl Romance Only|Female Protagonist|Nukige|Student Heroine|Musician Heroine|K-On!","../assets/312ab7a3cac3d7a236389182.webp",1,160],["v12733","Katawaguruma to Yukionna","片輪車と雪女","Katsudou Mangaya","2009-12-30",2009,2,0,58.4,5,"Windows, Linux, macOS","Jepang","","Female Protagonist|Prostitute Protagonist|Lesbian Heroine|Lesbian Sex|Off Screen Sex Only|Bullying|Youkai","../assets/44b64ef2bf149b6c767461ed.webp",0,161],["v9134","Trigger","トリガー","ZyX","1994-06-17",1994,0,0,57.2,5,"FM Towns, PC-98","Jepang","Trigger consists of three unrelated stories, all of which heavily focus on explicit sexual content. The first story depicts violent and monster-related sexual encounters of a young woman. In the second one, a female detective attempts to investigate the murder of her father and gets captured by the criminals. The third story deals with a raid of mechanized pirates on a spaceship controlled by two young girls.\n\n[From Mobygames]","Sexual Content|Lesbian Sex|Science Fiction|Female Protagonist","../assets/9def5c1101caa673eeca42f4.webp",0,162],["v27804","Sono Kubiwa o Hanasanaide ~Ookami o Tabetai Akazukin to Akazukin o Tabetai Ryoushi~","その首輪を離さないで～狼を食べたい赤ずきんと赤ずきんを食べたい猟師～","Holy Gate","2019-08-30",2019,1,102,56,5,"Windows","Jepang","Everything's all messed up!\n\nA yuri comedy ADV taking place in a world of fairy tales starring Red Riding Hood herself!\n\nGuide Little Red Riding Hood around as she gets into\nall sorts of shenanigans on her search for some adult fun...\n\n[From DLsite English]","Lesbian Protagonist|Lesbian Heroine|Werewolf Heroine|Fairy Tale|Heroine Based on a Fictional Person|Protagonist Based on a Fictional Person|Girl x Girl Romance Only|Lesbian Sex Only","../assets/56a05522899050b0f1560a24.webp",0,163],["v61811","Greenbell no Hanakotoba 2","グリーンベルの花言葉2","Nijineko","2025-12-31",2025,0,32,53.6,5,"Windows","Jepang","","Girl x Girl Romance Only","../assets/ee6a7a452529577fe4f3c6ec.webp",0,164],["v22716","Tachibana-kan to Lie Angle ~Watashi Dake no Ojou-sama~","立花館To Lieあんぐる〜わたしだけのおじょうさまっ▼〜","","2016-01-18",2016,1,0,52.8,5,"Windows","Jepang","The game was included with the special edition of Tachibana-kan manga, volume 2.","Comedy|Maid Heroine|Female Protagonist|Cafe|Twin Tail Heroine|Protagonist with Ahoge|Girl x Girl Romance Only|Modern Tsundere Heroine","../assets/3d33a8bace0e14042ddcc096.webp",0,165],["v8631","Christine","クリスチーヌ","PSK","1986-05",1986,2,0,51.9,5,"FM-7, PC-88, PC-98","Jepang","See that girl on the box? You play as her. An evil witch has turned your boyfriend into stone and you want to break the spell and get revenge. How will you get revenge? Kill her!\n\nChristine takes place a strange world populated almost entirely by women. The only male character in the entire game dies in opening. The game itself has a strange sense of humor and is filled to the brim with rape and death.\n\nChristine is also a text adventure and requires text input through the text parser.","Magic|Sexual Content|Magic/ESP Combat|Lesbian Sex|Rape|Female Protagonist|Graphic Violence|Gore","../assets/f7dee556552187f50a69f1de.webp",0,166],["v23259","Abunai Bunkasai Zen'ya","あぶない文化祭前夜","Alice Soft","1991-10-15",1991,1,73,0,4,"PC-98, X68000","Jepang","Bonus game included on Rance III Option set - あぶない 文化祭前夜","Sexual Content|School Life Comedy|School Festival|Lesbian Sex Only","../assets/8837f30201d392fed2216499.webp",0,167],["v15592","Akoi","憧恋","Tabun Osoraku Kitto","2009-10-07",2009,1,94,0,4,"Windows","Jepang","","Only a Single Heroine|Female Protagonist|Student Heroine|Protagonist's Kouhai as a Heroine|Twin Tail Heroine|High School Student Protagonist|Only Loli Heroines|Girl x Girl Romance Only","../assets/e245af249aedbf007ed08f48.webp",0,168],["v12122","Akuryou Gakuen Reiko","悪霊学園レイコ","Trush","1997-09-05",1997,2,0,0,4,"Windows, DVD Player","Jepang, Tionghoa (Tradisional)","Ashura Reiko, a young girl born in an ancient psychic family, challenges a strange case by making use of its special ability. Miserable incidents occur one after another at a prestigious girls' high school which are linked to a horrible mysterious occult circle secret.\n\n[Edited From vndbreview]","Lesbian Sex|Sexual Content|Girl x Girl Romance|Female Protagonist|Heroine with Glasses|Youkai|Medical Doctor Heroine|Tribadism","../assets/62dea83b52d97e18f53ee6c5.webp",0,169],["v10903","Akuryou Gakuen Reiko 2 ~Himejima Tennyo Densetsu~","悪霊学園レイコ・2 ～比目島天女伝説～","Trush","1999-10-01",1999,0,0,0,4,"Windows, macOS, DVD Player","Jepang, Tionghoa (Tradisional)","Reiko Ashura is a girl born from psychic parents. For a long time Reiko has been using those powers to solve supernatural cases. The assignment given to Reiko this time is to infiltrate a private high school in a fishing village where there has been a streak of student disappearances denied by the school administration, but confirmed by the parents. This high school has a depressing atmosphere since it was build to isolate delinquents. Secret group meetings are held there at night...\n\n[From vndbreview]","Strong Female Protagonist|Sexual Content|High School|Lesbian Sex|Girl x Girl Romance|Bullying|Teacher Heroine|Idol Heroine","../assets/c7d5bdc51955961bd4a05cdd.webp",0,170],["v35939","Ambivalence","アンビバレンツ","Kaerinokai2","2011-08",2011,1,75,0,4,"Web","Jepang","Short story about two girls who engaged in lesbian sex in an empty classroom.","Nukige|Loli Protagonist|Only Loli Heroines|Sex at School|Lesbian Lolicon|Lesbian Sex Only|Only a Single Heroine|Lesbian Heroine","../assets/39e96aa662bdd9db50db9236.webp",0,171],["v6236","Anata ga Hoshii...","あなたが欲しい・・・","Soft Circle Astarte","2003-10-25",2003,1,0,0,4,"Windows","Jepang","Yuri Takakura was once said to be a genius violinist, but she gave it up to become a music teacher and protect the orphaned daughter of her high school love, Kanae.\n\nSayaka grew to look so much like her mother.\n\nYuri became afraid that she would hurt Sayaka with her own hands.\nAnd Sayaka had a thought that was similar to Yuri's longing.\n\nSayaka's feelings ... \nAnd Yuri's prayer ... \nwill it come true?\n\nA sweet heartbreaking love story between girls.","Lesbian Sex|Female Protagonist|Only a Single Heroine|Girl x Girl Romance Only|High School Student Heroine","../assets/1444dd10e228292521f6423d.webp",0,172],["v16771","Chocolate Bonbon ~Amakute Horoyoi Koigokoro~","チョコレート・ボンボン ～甘くてほろ酔いこいごころ～","ALiceseven*","2009-11-06",2009,1,0,0,4,"Windows","Jepang, Tionghoa (Sederhana)","","Girl x Girl Romance Only|Lesbian Protagonist|Student Heroine|Lesbian Heroine|Student Protagonist","../assets/672fe0329be1801c9d30a3ab.webp",0,173],["v19100","Cross Ange - Tenshi to Ryuu no Rondo tr.","クロスアンジュ 天使と竜の輪舞tr.","Bandai Namco Entertainment Inc.","2015-05-28",2015,3,0,0,4,"PS Vita","Jepang","An original story of the series with a new protagonist called Naomi and which is divided into 10 chapters. The game follows the beginning of the anime but then drifts into an alternative story. The game consists of two parts: Drama and Action. In Drama, you watch the story and events unfold while pursuing one of the heroines, and in Action, you fight against the DRAGONs and other enemies who come in the way. There is also a mode where you can touch the heroines.","Mecha Combat|Fighting Heroine|Girl x Girl Romance|Oneesan-type Heroine|Female Protagonist|Fighting Protagonist|Alternate Dimensions|Shy Heroine","../assets/ca1ccf003d47505c9883e5c9.webp",0,174],["v16773","Futo Me ga Atte Karamiau Shisen","ふと目があってからみあう視線","ALiceseven*","2011-11-11",2011,1,0,0,4,"Windows","Jepang, Tionghoa (Sederhana)","","Girl x Girl Romance Only|Girl x Girl Romance|Female Protagonist|Lesbian Heroine|Student Protagonist|LGBTQ Issues","../assets/366cc291575b578cb14bdd74.webp",0,175],["v43423","Gakuen Lez Panic! ~Kankin Sareta Onnanoko o Sukuu Ohanashi~","学園レズパニック!～監禁された女の子を救うお話～","Rum Field","2023-01-20",2023,0,160,0,4,"Windows","Jepang","","Lesbian Sex|Female Protagonist|Protagonist's Childhood Friend as a Heroine|Confinement|Lesbian Heroine|Lesbian Rape|Unavoidable Protagonist Rape|Middle School Student Protagonist","../assets/92f46c56390590eb15942feb.webp",1,176],["v8885","Girl","ガール","Juice","1995-06-29",1995,1,0,0,4,"PC-98","Jepang","Three girls stories about sexual experiences.\n\n[From vndbreview]","Lesbian Sex|Lesbian Sex Only|Tutor Protagonist|Female Protagonist|Sexual Devices|Strap-on Dildos|Nukige","../assets/dcde9cf0c414201064adf885.webp",1,177],["v11722","JYB ~Mehame Haruuga wa Himitsu no Jumon~","JYB　～メハメ・ハルーガは秘密の呪文～","Cocktail Soft","1993-04-28",1993,0,0,0,4,"FM Towns, PC-98","Jepang","The game's hero, a young man named Otomegawa, encounter Chururu, a cheerful female magical creature, who accidentally curses him to become a woman. Only the princess of the Magic Land can lift the curse. The princess has been reborn as a human being and is currently living on the Earth. The problem is that as a human, she has no access to her magical powers that would help Otomegawa solve his predicament. Only a moment of true ecstasy (and since this is a hentai game, we all know what it means) will awaken her true potential! Luckily, the princess also happens to be lesbian, which perfectly suits Otomegawa's current condition and the means necessary to achieve the goal...\n\n[Edited from Mobygames]","Lesbian Sex|Gender Bending|BDSM|Threesome|Nun Heroine|Girl x Girl Romance Only","../assets/8258848286a2874cb7bcb073.webp",0,178],["v66098","Kimi o Shitteru, Hazu Datta.","君をしってる、はずだった。","Baamurin","2026-08-30",2026,0,115,0,4,"Windows","Jepang","April, with its pleasant spring breeze.\n\nNow a sophomore in college, you’ve made up your mind to find your first girlfriend.\n\nAmidst this, at a welcome party for new students in your haiku seminar, you meet a girl who tells you, “I know your secret.”\n\n[From Steam]","Girl x Girl Romance Only|University Student Heroine|Female Protagonist|University Student Protagonist","../assets/7eed860969952105c8f9c8fc.webp",0,179],["v5354","Konoha Challenge","このはちゃれんじ","FlyingShine","2001-12-14",2001,0,0,0,4,"Windows","Jepang","Main heroine is homunculus created by Mad Alchemist. She is implanted memory of younger sister. She exists via sexual energy and needs daily masturbation to survive. If she resists this urge, her body gets more and more aroused. Her bright school life begins!\n\n[From vndbreview]","Female Protagonist|Homunculus Protagonist|Sexual Content|Girl x Girl Romance|High School Student Heroine|Lesbian Sex","../assets/6c60df5773672a22b9505e4a.webp",0,180],["v10180","Little Witch Reinette ~Swan no Namida Rhapsody~","リトル・ウィッチ レネット 〜スワンの涙ラプソディ〜","Kuroneko-san Team","1999-09-23",1999,0,0,0,4,"Windows","Jepang, Korea, Tionghoa (Tradisional)","It starts with a magical competition mentioned in original Little Witch Parfait. Now from Reinette point of view.\n\n[From vndbreview]","Female Protagonist|Girl x Girl Romance","../assets/3b4145e37cb19f852dc0a15b.webp",0,181],["v15164","Monzetsu Fighter","悶絶ファイター","Trush","1995-05-12",1995,1,0,0,4,"Windows, DOS, PC-98","Jepang, Tionghoa (Sederhana), Tionghoa (Tradisional)","Long ago, there was an evil king who loved nothing more than to rape and torture beautiful women. He was so evil that it became taboo to even speak his name. He was slain by a woman that killed him through sex, but 300 years later he is reborn. In order to defeat this ancient evil, the greatest female warriors in the world face off to see who is worthy of fighting and defeating this terror.\n\nMonzetsu Fighter is a card battle game where you play as a female warrior fighting other female warriors and occasionally a boss. Battles simulate rape fights and cards represent different ways of sexually attacking an opponent. As health decreases, characters get cuts, bruises, and lose clothes. The fight ends when one of the combatants passes out, of as the title says, faints in anguish.","Lesbian Sex Only|Sexual Content|Fantasy|Rape|Female Protagonist|Fighting Protagonist|Tournament|Lesbian Rape","../assets/5bcbdffd1d55a33456bf7868.webp",0,182],["v5828","Penciller ☆ Kana","ペンシラー☆カナ","Ripe","2000-08-11",2000,0,360,0,4,"Windows","Jepang","Eroge company Ripe is the stage. Main character becomes a new worker here. While working overnight, once a fairy from the other world appears before the hero. He gets transformed into a cute girl. His co-workers accept the change in appearance and give him a new name \"Penciller ☆ Kana\". So begins extraordinary life in the game company.\n\n[From vndbreview]","Female Protagonist|High Sexual Content|Sex Change|Slice of Life|Fairy Support Character|Lesbian Sex|Artist Heroine|Artist Protagonist","../assets/f2c3cfcbd09327620b1281fe.webp",0,183],["v9089","Snow Memory","スノーメモリー","Birdy Soft","1996-01-23",1996,2,374,0,4,"Windows, DOS, macOS, PC-98","Jepang","Four girls pass the casting to work in a Western mansion. You choose one of the girls and watch the forthcoming events from her point of view. \n\n[From vndbreview]","Sexual Content|Lesbian Sex|Female Protagonist|Heroine with Glasses|Under the Same Roof|The Holiday Season|Winter|Late Sexual Content","../assets/88809349a7736a7643c6d9a7.webp",0,184],["v20922","Subete no Koi ni, Hanataba o.","全ての恋に、花束を。","Cosmillica","2017-08-13",2017,2,292,0,4,"Windows","Jepang","Nagisa Seishuu has returned from the city to her hometown in the countryside after two years. Feeling at odds with the boring monotony that her life has become, she thinks that perhaps it would be best to simply become a hermit. But then an unexpected encounter changes things.\n\nShe meets three other girls who are more than what they seem: they're spirits. And, curiously enough, only Nagisa can see or interact with them. None of them, including Nagisa herself, know what love is like. But perhaps they can learn.\n\nIn an unknown town, an unfamiliar miracle has begun to search a corner of the world for a tiny flame of happiness.\n\n[From ANN]","Lesbian Sex|Girl x Girl Romance|Non-human Heroine|Female Protagonist|Ghost Heroine","../assets/18163da5d132cfcf2b481447.webp",0,185],["v10702","Tsuki to Mori to Anata to Watashi","月と森とあなたとわたし","Magic House","2012-06-14",2012,1,0,0,4,"Windows","Jepang","Born into a poor family, Charlotte was sold as a slave.\n\nShe ran away from home into the woods and found a little house.\n\nInside the house there was a girl, Mint, who was raised by wolves.\n\n\"Are you a witch? A demon?\" Mint asked.\n\nThese woods were the battlegrounds for fantasy creatures.\n\nCharlotte must choose her allegiance: animal, witch or demon.\n\nOtome Love Adventure Novel Game. Western fantasy. \n\n[from DLsite English]","Lesbian Sex|Knight Heroine|Low Sexual Content|Androgynous Heroine|Girl x Girl Romance Only|Fantasy|Female Protagonist|LGBTQ Issues","../assets/2bdd9f450268bdc8d298b6ac.webp",0,186],["v43520","Yokka-go ni Shinu!","4日後に死ぬ！","Samezaki","2023-08-03",2023,0,314,0,4,"Windows, Web","Jepang","","Girl x Girl Romance Only","../assets/648ea6fb06ca611f0363fe34.webp",0,187],["v61276","Yozuki no Chururira Sanctum Nox","夜月のチュルリラ Sanctum Nox","Silver Lace","2025-12-23",2025,1,0,0,4,"Windows, macOS","Inggris, Jepang","A short Christmas visual novel set after the events of the manga oneshot Yozuki no Chururira. Step into Reika’s mind as she navigates the strange, tender feelings stirred up by the mysterious church girl, Mashiro.\n\n[From itch.io]","The Holiday Season|Girl x Girl Romance Only","../assets/2f975a1b6d5a54d48bf11ef4.webp",0,188],["v17953","Zoku Nihon Shinwa -Ne no Kami-","続・日本神話-ねのかみ-","Kuro Irodoru Yomiji","2012-12-08",2012,2,0,0,4,"Windows, iOS","Jepang, Tionghoa (Sederhana)","","Sister/Sister Incest|Miko Heroine|Shinto Shrine|Kemonomimi Heroine|Kemonomimi|Fantasy|Girl x Girl Romance|Kitsune Heroine","../assets/db4642d7bbf5c7e17f0acc03.webp",0,189],["v36004","Anata e Ai ni","あなたへ会いに","Nanakamado Chizuru","2021-08-26",2021,2,150,0,3,"Windows, Web","Jepang","Fumi Haku is a quiet, introverted girl self-conscious about the fact that she doesn't fit in with the rest of her class and mostly goes unnoticed by other students. Despite being in her second year of high school, she has only managed to make a single friend, an eccentric girl from a different class with whom she meets in secret during every lunch break.","High School|Female Protagonist|Drama|Modern Day Japan|High School Student Heroine|Horror|Protagonist's Senpai as a Heroine|Descriptions of Violence","../assets/c9ba6dfc811e72ffbc473afd.webp",0,190],["v22142","Borderline Detective","","Voltage in the Practice","2017-08-22",2017,0,0,0,3,"Windows","Jepang","","Sexual Content|Lesbian Sex|Girl x Girl Romance|Female Protagonist|Heroine with Glasses|Protagonist with Psychological Problems|Murder Mystery","../assets/045a580e050cfd28a20c1060.webp",1,191],["v9808","From the Darkness ~Injuu Genmu~","from The Darkness ～淫獣幻夢～","RingerBell","2002-08-23",2002,1,0,0,3,"Windows, DVD Player","Jepang","A collection of four stories featuring five girls:\n\n1. 「一ノ瀬と如月の秘密登場」\n2. 「岡本瞳～図書室にて～」\n3. 「藤沢弥生の体験」\n4. 「小早川里美～契約～」\n\nThey are ordinary girls, but they share one thing in common... their strong sexual desires.\n\nRelationships with boyfriends, fantasies, lust, rape fantasies, and various other sexual desires.\n\nA beast, sensing these mental waves, humiliates the women!\nIs it a demon from the demon world, or a lustful beast from another realm...?\n\nAs they are violated, unimaginable pleasure overwhelms the women.\nThere is no escape...\n\n[Edited from Getchu and vndbreview]","Nukige|Tentacle Rape|School|Lesbian Sex|Female Protagonist","../assets/40a9c685c8cdc1fde19985db.webp",1,192],["v25140","Function:W();","","Meim","2018-12-30",2018,1,0,0,3,"Windows","Jepang","----A white girl in a lonely world.\n\n[From DLsite English]","Female Protagonist|Girl x Girl Romance Only","../assets/a19ef0c72e45d4ec27aad84f.webp",0,193],["v4515","Ikenai Katsumi Sensei ~Kanja-san Oita wa Dame Yon~","いけないかつみ先生 ～患者さんおいたはだめよん～","Alice Soft","1997-04-25",1997,2,0,0,3,"Windows","Jepang","Katsumi-sensei from D.P.S. series is back! Her goal to seduce patients remains intact, but now with a lot of bizarre events happening to her!\n\n[From vndbreview]","Lesbian Heroine|Strong Female Protagonist|Lesbian Sex|Non-human Heroine|Adult Protagonist|Teacher Heroine|Modern Day Japan|Assassin Heroine","../assets/9709aa9ade3fa3b74f6fc372.webp",1,194],["v8264","Joshikousei Kairaku Tokkyuu ~Chikan Junkie~","女子校生快楽特急～痴漢ジャンキー～","Under Lip","2006-01-27",2006,0,0,0,3,"Windows, DVD Player","Jepang","Main heroine is a class chairman, but stress accumulates while dealing with the problem classmates. Masturbation in the toilet becomes her means of stress relief. One day she decides to go home without her panties on. And such trivial mischief leads to her libido bloom...\n\n[Edited from vndbreview]","Female Protagonist|Heroine with Glasses|Only a Single Heroine|Student Heroine|Vibrators|Defloration|Only Virgin Heroines|Masturbation","../assets/e2e1d81a15afd466e1bbec0e.webp",1,195],["v20685","Kaze to Sora to Kimi no iru Sekai","風と空と君のいる世界","Kamibukuro","2013-03-20",2013,1,0,0,3,"Windows","Jepang","An omnibus of three short stories about young women. \nA project started by yuri fans and intended towards other yuri fans. \nPresented as kinetic stories, with a serious tone. \nOver a hundred pages of writing, based on Japanese writing paper (400 characters per page).","Girl x Girl Romance|Girl x Girl Romance Only|Drama","../assets/fa340f4a62d4951f504e9fab.webp",0,196],["v5786","Kibou-iri Pan-gashi","希望入りパン菓子","LOVER-SOUL","2004-08-15",2004,1,0,0,3,"Windows","Jepang","There are three short stories with romantic relations as theme:\n1.『希望入りパン菓子』 \n2.『人生に必要な技術』\n3.『海の底の廃墟』\n\n[From vndbreview]","Female Protagonist|Heroine with Glasses|All-girls School|Lesbian Heroine|Librarian Heroine|Girl x Girl Romance Only|High School Student Heroine|School Nurse Heroine","../assets/e01caeaea0488b5e8d1390d7.webp",0,197],["v8872","Kokuren Uchuugun Shikan Gakkou Saotome Gakuen Nyuugaku Annai","国連宇宙軍士官学校 早乙女学園 入学案内","STUDIO ANGEL","1989-02-28",1989,1,0,0,3,"MSX, PC-88, PC-98, X68000","Jepang","MILITARY ACADEMY OF U.N. SPACE FORCE is a special women-only academy where students are trained to control mecha. The reader can have a look at academy's facilities, participate in the everyday life of the students and have own simulation and perchance even real mecha battles.\n\n[From vndbreview]","Military|Lesbian Sex|Science Fiction|Mecha|Guide Heroine|Girl x Girl Romance Only","../assets/7e8a6910d9c45bfa60759704.webp",0,198],["v32235","Kona x Kaga","KONA×KAGA","Meropuri","2007-11-25",2007,0,25,0,3,"Windows","Jepang","","Nukige|Lucky Star|Lesbian Sex Only|Girl x Girl Romance Only|Comedy|Tribadism|Lesbian Sex","../assets/9deb8c911ab3c2087ada3e06.webp",1,199],["v20085","Magicalite!","まじかりて！","ZipperSoft","2013-04-01",2013,3,794,0,3,"Windows","Jepang","","Girl x Girl Romance|Female Protagonist","../assets/18d1da03b5bf684791f5053f.webp",0,200],["v8802","Manami no Doko made Iku no?","まなみのどこまでイクの？","Wendy Magazine","1990",1990,2,0,0,3,"FM Towns, MSX, PC-98","Jepang","Manami was just about to begin enjoying her summer vacation, when she received a strange letter. The sender implies that Manami has been chosen as a heroine, and her task is to stop a criminal syndicate in her home town. As the girl begins investigating nearby areas, she meets a mysterious masked person known as Black Pack, and delves deeper into conspiracies and bizarre sexual encounters.\n\n[From Moby Games]","Action|Sexual Content|Lesbian Sex|Girl x Girl Romance|Comedy|Female Protagonist|Crime|Espionage","../assets/f53198aa5dfe465412f8369d.webp",0,201],["v16222","Melty kiss","","Shoujo Idenshi","2010-11-16",2010,1,0,0,3,"Windows","Jepang","","Girl x Girl Romance Only|Sexual Content|Girl x Girl Romance|Female Protagonist|Onsen","../assets/1d44317e1d6a3906682360ad.webp",0,202],["v7580","Natsu no Arashi","夏の嵐","Soft Circle Astarte","2003-07-03",2003,1,0,0,3,"Windows","Jepang","A social studies teacher Takakura Saki goes after Aoi Hazuki, one of her students, as Aoi enters in an empty classroom... As soon as she reached the classroom, Hazuki heard a quarrel of a boy and a girl from the classroom...\n\nA visual novel about a futanari girl and a female teacher.\n\n[description from DLsite English]","Nukige|Sexual Content|Lesbian Sex|Girl x Girl Romance|Female Protagonist|Futanari Protagonist","../assets/c72d328576bcf4d501468491.webp",1,203],["v4904","Nightmare Forest ~Injuu no Seiran~","ナイトメア・フォレスト ～淫獣の聖卵～","Rolling Star","2008-05-23",2008,2,0,0,3,"Windows, DVD Player","Jepang","* Deep in the forest unfolds the feast of demons and goblins! From giant hills to Orochi, an eight-headed serpent, and even more mysterious and vile creatures attack our heroine!\n\nAnne and Io, full of the eggs of vile beasts, are invited to the feast of voluptuous tentacles...\n\nGirls impregnated with eggs. A mysterious boy. And a beast called \"Nightmare\".\n\nThe lewd and tragic incident that occurred deep in the forest would lead Anne and Io to a surprising conclusion...\n\n[From DLsite English]","Nukige|Lesbian Sex|Female Protagonist|Lolicon|Tentacle Rape|Forest|Heroine with Shorts|Outdoor Sex","../assets/523ad53942e415d12bbbb3d8.webp",1,204],["v11747","Onmyouji Aya","陰陽師綾","7th Door","2009-08-06",2009,1,0,0,3,"Windows","Jepang","Aya - a Japanese esoteric cosmologist, living in this modern time.\nAn evil hand tries to reach this voluptuous, smart and talented beauty.\n\nAya, her body is twitched and her groin so wet, she tries to resist.\n\nCan she endure this demon's erosion!?\n\n[From DLSite English]","Lesbian Sex|Miko Heroine|Tentacle Rape|Female Protagonist|Futanari Heroine|Tailjob|Heroine with Huge Breasts","../assets/1cb0be3924cf3d4e19f3929b.webp",1,205],["v53490","PaintPain ~Shoujo wa Maid no Te o Totte~","PaintPain ～少女はメイドの手をとって～","solophilia","2024-08-08",2024,2,174,0,3,"Windows, Web","Jepang","","Maid Heroine|Painter Heroine|Girl x Girl Romance Only|Female Protagonist","../assets/d67b4ff0cb492761bf52993c.webp",0,206],["v15954","Princess Holiday","ぷりんせすほりでー","Natsukon","2014-08-17",2014,2,0,0,3,"Windows","Jepang, Tionghoa (Sederhana)","Two women with boring lives that never change\nmeet up one fateful night... and from that meeting create\nan unforgettable memory beyond world, age and gender---\n\n[From DLsite English]","Girl x Girl Romance|Lesbian Sex|Girl x Girl Romance Only|Female Protagonist|Office Lady Heroine","../assets/affb97aa4ae88f9e3b6a481d.webp",0,207],["v32537","Secret Letters","シークレット・レター","Good Luck","2021-10-16",2021,0,480,0,3,"Windows","Jepang","","Mystery|Female Protagonist|High School Student Protagonist|Girl x Girl Romance Only","../assets/e81ccf31471f7202761851c7.webp",0,208],["v12656","Sepia ~Oumagatoki no Monogatari~","Sepia ～逢魔ヶ刻の物語～","Rave","1998-07-17",1998,2,180,0,3,"Windows","Jepang","Mayuna is a student council president and grandchild of the president of a prestigious education academy. An earthquake strikes them with a friend blocking all the aisles with jelly-like wall effectively trapping them. Who stands behind it and what will happen to them?\n\n[From vndbreview]","Sexual Content|Rape|Female Protagonist|Student Council President Protagonist|Natural Disaster|Whipping|Unavoidable Heroine Rape|Sexual Corruption","../assets/d0c6f778dcaf0690ad76a370.webp",0,209],["v64332","Shiki Ora Ora ~Sekai ni Futari Dake~","四季オラオラ ～世界に2人だけ～","uraTTDP","2006-08-13",2006,1,0,0,3,"Windows","Jepang","","Female Protagonist|Girl x Girl Romance Only","../assets/8d1f86f180a208b4a7cf4fe7.webp",0,210],["v25169","Shikimi","樒","Raisin Land","1995",1995,1,0,0,3,"PC-98","Jepang","Two girl classmates stay at school after classes. But they aren't going to study. They are in love with each other and dedicate this time only to themselves.\n\n[From vndbreview]","Lesbian Sex|Bondage|Lesbian Heroine|Girl x Girl Romance Only|Female Protagonist|Strap-on Dildos|Rope Bondage","../assets/12e8dfbf09c78207b9d063de.webp",0,211],["v36497","Yuri Comedy! Kaze no Mukou e","百合コメディ!風の向こうへ","Utou Hiyoko","2022-03-24",2022,1,50,0,3,"Windows","Jepang","","Female Protagonist|Girl x Girl Romance Only","../assets/8ee5a4a9df3145d1eb8d97c0.webp",0,212],["v26421","Yuurei Shoujo Shitsu","幽霊少女室","Meim","2017-12-29",2017,1,0,0,3,"Windows","Jepang","A shy girl Mare Terau comes to the big city to start her university life. However, her new apartment \"Hakusansou\" is rather run down and has certain rumors. \n\nUpon getting in her room, Mare meets a ghost girl Yuika. Yuika says she will get Mare out soon, but it turns out that Mare sees ghosts...\n\n[From DLsite English]","Ghost|Female Protagonist|Ghost Heroine|Comedy|Girl x Girl Romance Only","../assets/782fd4318e5fd0ad2023219f.webp",0,213],["v60764","Alsmic Lizzi","アルスミック・リズィ","No name Lily","2025-07-17",2025,1,0,0,2,"Windows, Web","Jepang","Is there such a thing as \"love\"?\n\n—I want to shatter the bond we called \"sisterhood\".\n\nThe catalyst for this desire was a play I saw back in middle school, performed by the drama club.\nThe lead actress, Anri Shu, captivated the audience with her beauty and acting.\nSince then, my feelings kept growing inside me, until I finally realized it was \"love\".\nBut the closer we were, the harder it became to confess.\nI was too afraid of losing the unique bond we shared as \"sisters\"...\n\n[Translated from Novelgame]","Girl x Girl Romance Only|Female Protagonist","../assets/161e6211087f9cb7eb12d9e9.webp",0,214],["v29039","Ano Ko no Oppai o Momitai","あのこのおっぱいをもみたい","Kingyo Pakupaku","2020-08-16",2020,1,0,0,2,"Windows, Web","Jepang","The story of a girl who wants to rub her big-titted childhood friend's boobs.\n\nWill the boobs full of dreams and hope be massaged?","Female Protagonist|Girl x Girl Romance Only|Heroine with Big Breasts","../assets/d0d177ebd9b305049f1e4998.webp",0,215],["v39363","Ayame Moshirazu","あやめもしらず","NonLinear","2010-12-31",2010,0,715,0,2,"Windows","Jepang","","Girl x Girl Romance Only","../assets/37355d90ba85548ab02271cd.webp",0,216],["v8601","Camisole","キャミソール","Flat","1992-11",1992,0,0,0,2,"PC-98","Jepang","Heroine Tenjin Shima is a manager of the lingerie shop, but on the behind this is a private investigation organization. One day a request is received from the National University to find the professor missing for a week already. All that's known is that professor was interested in excavation of an ancient civilization and searched for a hidden treasure.\n\n[From vndbreview]","Lesbian Sex|Female Protagonist|Yakuza|Private Detective Protagonist|Promiscuous Heroine|Mutual Masturbation","../assets/ad18c13dcef20538bce89516.webp",0,217],["v25872","Chloe","","Bell Kage","2016-11-19",2016,1,20,0,2,"Windows, Web","Jepang","A long time ago, not so long ago, there was a demon king in this world. The demon lord possessed great power, with which he intended to destroy the world.\n\nOf course, the humans living in that world desperately resisted, The battle between humans and the demon king lasted a long, long time with many casualties. But one day, a hero appeared on the side of humanity, and the battle finally came to an end.\n\nAfter a fierce battle, the hero sacrificed himself to defeat the demon king.. Everyone thought that the world would not perish, that peace would come...\n\n--But when he fell down, the Demon King laughed,\n\n\"I have a daughter. My daughter has as much power as me, no, more than that. When my daughter turns sixteen, this time the world will end.\"\n\n--and sixteen years later\n\nTo protect the world, Emma must kill the demon king's daughter who emerges before she turns 16 and destroys the world. The hero's daughter heads to the tower where she was imprisoned.\n\nShe only gets one chance, only when her birthday comes in three days. In order to wait for that, the hero's daughter had to spend three days in the tower with the Demon King's daughter, but--?\n\n[Translated from official website]","Fantasy|Girl x Girl Romance Only|Female Protagonist|Library","../assets/50cc139f05a4979d534f00b6.webp",0,218],["v11468","Choukyou Daikounin Another Story ~Uragiri no Daishou~","調教代行人 Another Story ～裏切りの代償～","Ariel Soft","2007-12-31",2007,2,0,0,2,"Windows","Jepang","Mia has a boyfriend Sail. He comes over for passionate dates, but one day he is caught in bed with sister Sophia. Soon Sail and Sophia start living together in a new place. Mia is furious with Sophia. One day Mia overhears a rumor that there is mansion where women are bought and trained into sex slaves allowing seller to observe the process. Mia sells her sister to the mansion owner, and training begins.\n\n[From vndbreview]","Lesbian Sex|Female Protagonist|Bondage|Nukige|Sexual Slavery (Choukyou Variation)","../assets/be980bd116d72a160e97d9fa.webp",1,219],["v19957","Euphoric Create","","Mugen Hishou","2015-12-23",2015,2,0,0,2,"Windows","Jepang","In the far future, a drug called DesireIn has created a society without communication between people. Because this drug allows people to live out their fantasies constantly, they do not form friendships with each other, and spend their days alone with their thoughts. Instead of marriage and birth, most people are born using advanced technologies, with giving sperm and ova to the state for this purpose being mandatory. Yayoi is a person much like the majority, dependent upon DesireIn and without relations, until she meets the vivacious Chika, who runs a society devoted trying to combat this state of affairs by recruiting people who then try to form relationships with each other. Yayoi falls in love with Chika, but will she be able to overcome her lack of communication abilities?","Drug Use|Dystopia|Group of Friends|Hikikomori Protagonist|Girl x Girl Romance Only|Female Protagonist|Future Earth","../assets/2e02acec084512c3adeadd2e.webp",0,220],["v8888","Gram Cats","グラムキャッツ","Dott Kikaku","1989-01",1989,2,0,0,2,"MSX, PC-88, PC-98","Jepang","High school girl Sayaka is kidnapped by the secret organization Eagle (Earth Defense Force) on the way back home. According to the organization's commander, Sayaka has a special ESP that can help fight against aliens. Sayaka acquires a supernatural ability to transform into a cat and her first mission is to infiltrate Momozakura student Academy which is a base of alien forces.\n\n[From vndbreview]","Lesbian Sex|Female Protagonist|Catgirl Heroine|Girl x Girl Romance Only|ESP","../assets/3386778c59f9576634376ecc.webp",0,221],["v8561","Hontou wa Eroi Douwa: Nyanderella","本当はエロい童話・にゃんデレラ","No Warl","2011-11-01",2011,1,0,0,2,"Windows","Jepang","","Female Protagonist|Lesbian Sex|Nukige|Twin Sisters as Heroines|Royal Hero|Fairy Tale","../assets/8c682862a476c4c89cc0db8a.webp",1,222],["v14509","Kaseifu","奴隷婦～かせいふ～","INTERHEART","1997-06-06",1997,2,0,0,2,"Windows, macOS","Jepang","Our girl is a maid for hire. Since her motto is \"I will do anything\", most of her jobs go a bit out of hand. Which of 6 clients(4 male and 2 female) will she work for? This game is full voice and you see text only during choice selections.\n\n[From Li's Fun House]","Lesbian Sex|Female Protagonist|Naked Heroine with Apron|Maid Protagonist|Group Sex of Several Females","../assets/d46bf351a35f3d9a4eb3025f.webp",0,223],["v16152","Kashimashi ~Girl Meets Girl~ \"Hajimete no Natsu Monogatari.\"","かしまし ～ガール・ミーツ・ガール～ 「初めての夏物語。」","Marvelous Inc., Vridge Inc.","2006-03-30",2006,0,0,0,2,"PlayStation 2","Jepang","Based on the manga and anime series by Satoru Akahori of the same name.\n\nThe game's story begins on the outset of summer vacation. Hazumu's homeroom teacher Namiko Tsuki suggests Hazumu and her friends take a one-week trip to a small mountain village with a hot spring resort. Hazumu's grandparents reside in this town, and are two new characters introduced to the story. Three other female characters are introduced as possible love interests for Hazumu; two are the same age as her, and the third is the older landlady of the resort.\n\nThe goal of the game is to pair Hazumu up with one of the five female cast of characters. The gameplay's main system comes from Hazumu's indecisive personality. If the player shows more interest in a particular character, the other characters get annoyed that Hazumu is ignoring them, which is displayed in a tension meter. The more Hazumu ignores a particular character, the higher the tension between that character becomes. This ensures Hazumu stays good friends with the possible love interests. In order to view the ending of a particular character, a certain amount of tension will have to be between the other characters, but this cannot be too great or the ending will not show.\n\n[Edited from Wikipedia]","Girl x Girl Romance|Female Protagonist|Protagonist's Childhood Friend as a Heroine|Gender Bending|Girl x Girl Romance Only","../assets/9b1ee27425480871eaded94a.webp",0,224],["v24102","Kono Mama","このまま","Uozumi Fuyu","2017-08-03",2017,1,0,0,2,"Windows","Jepang","The story of a strange talkative girl in a hospital.\n\n[Translated from the official site]","Female Protagonist|Only a Single Heroine|Hospital|Girl x Girl Romance Only|High School Student Protagonist|Bloody Scenes","../assets/cb0917368f1ce8f95c0cd359.webp",0,225],["v8791","Mahou Shoujo Rina","魔法少女りな","Family Soft","1992-08-07",1992,0,0,0,2,"PC-98","Jepang","The second Magical Story Series game is not connected to the predecessor story-wise, but has a similar premise. The heroine this time is a little girl named Rina, who has a crush on an older boy, whose name is Tatsuya. One night she sees a falling star and wishes to be a grown-up young woman. Miraculously, her wish is fulfilled; but the falling star is revealed to contain a mischievous imp, who grants Rina an ability to grow up and return to her normal self, as well as assume the appearance of other people...\n\n[From Moby Games]","Short Sexual Scenes|Shapeshifting|Sexual Content|Lesbian Sex|Female Protagonist|Gender Bending|Mahou Shoujo Protagonist","../assets/4107444c89f2bfb282df948c.webp",0,226],["v16258","Mari X Ali Tactics ~Ute! Namida no Tsundere Arisu~","まり×ありたくてぃくす ～撃て!涙のツンデレアリス～","Yaoyorozu-Kobo","2005-12-30",2005,2,0,0,2,"Windows","Jepang","","Lesbian Heroine|Touhou|Girl x Girl Romance Only|Lesbian Protagonist|Magic|Lesbian Sex|Low Sexual Content|Youkai Heroine","../assets/0c1e90f5afdba668deaf86a0.webp",0,227],["v24255","Melting ♥ Ice Cream","めるてぃんぐ♥あいすくりぃむ","Shadow's Silhouette","2016-09-28",2016,1,0,0,2,"Windows, Web","Jepang","","Girl x Girl Romance|Female Protagonist|All-girls School|High School Student Heroine","../assets/384c1c437904a41a7b920fa6.webp",0,228],["v13081","Miko Gakkou Monogatari ~ Sanae Hen","巫女学校物語～沙苗編","Xinoro","2012-10-28",2012,1,0,0,2,"Windows, Android, PS Vita","Inggris, Jepang","","Miko Heroine|Shinto Shrine|Girl x Girl Romance|Female Protagonist|Heroine with Glasses|Fairies","../assets/48bced4d59fd05bd3f93c69b.webp",0,229],["v15433","My Sister Your Sister","My sister Your sister","Lilyan Mode","2006-12-31",2006,0,0,0,2,"Windows","Jepang","Yuri incest story of family of sisters.","Sister/Sister Romance|Female Protagonist|Only Protagonist's Sisters as Heroine(s)|Girl x Girl Romance Only","../assets/34321c0123018918f1ff7e22.webp",0,230],["v8867","Narutomaki Hichou ~Tsuukai Gag Aventure~","鳴門巻秘帖　～痛快ぎゃぐあばんちゅーる～","Zenryuutsuu","1990-04-10",1990,0,0,0,2,"MSX, PC-88, PC-98, X68000","Jepang","Akatsunenosuke is a master swordsman girl in Edo period. She works for detective agency. Once she got a request to deliver a small box with documents to Futura clan castle. A trivial request turns into a big adventure.\n\n[From vndbreview]","Lesbian Sex|Comedy|Female Protagonist","../assets/9c4522c24fb2905c40486491.webp",0,231],["v60751","Nukumori ni Shizumu -The Warmth Meant Just for Me-","ぬくもりに沈む -The Warmth Meant Just for Me-","Luciolize","2025-08-17",2025,0,39,0,2,"Windows","Jepang","","Girl x Girl Romance Only","../assets/da0f2829e7e9459c29ffd06b.webp",0,232],["v46239","Ouka no Ki Inahara Ruka wa Nanafushigi Akazu no Bushitsu Tokiakasu","桜花の季 稲荷原流香は 七不思議 あかずの部室 解き明かす","Setsugetsu Hyakka","2023-07-28",2023,0,0,0,2,"Windows","Jepang","","Mystery|Girl x Girl Romance|Female Protagonist|The Seven School Mysteries","../assets/ea2e6680aaef7764cbd3257c.webp",0,233],["v15661","Ribbon o Kiranaide","リボンを切らないで","Bara-Yuri Productions","2014-07-01",2014,1,0,0,2,"Windows","Jepang","Sometimes girls want to believe in the red string of fate, too.\n\nMy name is Saori Shinonome.\nI'm 18 and a delicate, talented flower in a harsh world.\nYou try being this perky when you struggle like I do!\n\nI got paired up with top idol Misakihime Shiratori!?\nTogether we are... Pinky Lady!\n\nIt wasn't going to be easy. But I'll do my very best ~ ^^\n\n... so I told myself. But things aren't going well...\n\nSo much goes on behind the curtains in the world of show business.\n\nPresenting a love adventure comedy. Curtains up!\n\nBy Manager Noriko \n\n[From DLsite English]","Comedy|Female Protagonist|Girl x Girl Romance|Girl x Girl Romance Only|Idol Heroine|Tsundere Heroine","../assets/ddd9c8e0d6221e3eb4a503c4.webp",0,234],["v59869","Sakura no Kioku","さくらの記憶","PsychoLast","2024-05-29",2024,1,106,0,2,"Windows","Jepang","Returning the forgotten memories— an Omegaverse mother and daughter yuri story.\n\nOne day, when I woke up, I was alone.\nThe happiness I thought would last forever ended far too soon.\nThe phone call that came on an early Autumn day was the first crack.\nLater, it would end up spelling out the loss of everything.\n\n[Translated from DLsite]","Omegaverse|Mother/Daughter Romance|Girl x Girl Romance Only|Sexual Content|Female Protagonist","../assets/7c4b6d12da60f5c771b60408.webp",0,235],["v16772","Sakura no Serenade","桜の哀想曲　－サクラノセレナーデ－","ALiceseven*","2010-03-15",2010,1,0,0,2,"Windows","Jepang","Since we were little, we were always by each other’s side.\n\nIn times of sadness, and in times of joy,\nindeed, in sickness and in health,\nthe two of us have shared the same moments together.\nIn a place much, much closer than friends, even closer than sisters.\n\nFeelings that grow day by day.\nA one-sided love kept warm all along.\n\nThird year of high school. University entrance exams are near.\nThe curtain rises on a hectic third term.\n— The relationship between the two begins to change, little by little.\n\nTranslated from the official website","Lesbian Protagonist|Lesbian Heroine|Student Protagonist|Girl x Girl Romance Only","../assets/7a423d0a597162c02bf33cc0.webp",0,236],["v5819","Sukitte Itte!","好きっていってっ！","CoCodoCo","2009-10-07",2009,1,90,0,2,"Windows","Jepang","A short visual novel about a princess and a maid.","Female Protagonist|Princess Heroine|Maid Protagonist|Girl x Girl Romance Only","../assets/c778e9a246db8d869cbe036c.webp",0,237],["v24895","Telescope Kaleidoscope","テレスコープ・カレイドスコープ","Kamibukuro","2016-04-21",2016,1,0,0,2,"Windows","Jepang","","Girl x Girl Romance|Girl x Girl Romance Only","../assets/d8d9ea7b664935817209ba1f.webp",0,238],["v5464","Toukai Kitou","藤界奇踏","leimonZ","2009-09-25",2009,2,0,0,2,"Windows","Jepang","A romance visual novel.\n\nIn a town where youkai are very frequent, a recently arrived girl with oni blood usually wanders at the time of twilight exterminating mononoke. Also realizing that job are a mysterious man with tengu skills and a very talented miko, classmate of hers.","Youkai Protagonist|Oni Protagonist|Girl x Girl Romance|Female Protagonist|Youkai|Miko Heroine|Fighting Protagonist|Fictional Modern Day Japanese Town","../assets/3cb90d8f9c2a9e250f726695.webp",0,239],["v31766","Utakata no Hana ga Chiru","泡沫の花が散る","Bell Kage","2021-07-21",2021,2,0,0,2,"Windows, Web","Jepang","Karen, head of the Literature Club, accompanied her childhood friend Himawari, from the Photography Club, to attend the drama club's training camp as a photographer.\n\nAt the training camp, twins Asagao and Yuugao asked Himawari to participate with them. After greeting each club member and being shown around the mansion, Karen and the others participate in the rehearsal as photographers.\n\nThe next day, a corpse is found in the mansion's greenhouse.\n\nIs this an accident or an incident?\n\n[Translated from official website]","Female Protagonist|Murder Mystery|Western-style Manor|Drama Club|Detective Work|Loli Heroine|Ojousama Heroine|Deredere Heroine","../assets/476b3f885b0647c3b29fc375.webp",0,240],["v59521","Yuri ni Warikomu Stalker","百合に割り込むストーカー","Gracias","2025-01-04",2025,1,0,0,2,"Windows","Jepang","","Girl x Girl Romance Only","../assets/2fa2e27db57d6c1bef80d854.webp",0,241],["v19057","ATOM GRRRL!! -The O-EDO Uprising!-","","Cosmillica","2016-08-14",2016,0,0,0,1,"Windows","Jepang","","Lesbian Sex|Female Protagonist","../assets/fe216f5d7abfb12e783e14d0.webp",0,242],["v55998","Ai to Otome to Yakisobapan","愛と乙女と焼きそばパン","Hana o Haku Shoujo","2025-04-01",2025,2,175,0,1,"Windows","Jepang","","Girl x Girl Romance Only|All-girls School|Comedy","../assets/4aceba58fa8191692bfcc70f.webp",0,243],["v22391","Akatsuki no Lily Philia","暁のリリーフィリア","Psycho Smiling Show","2017-12-22",2017,0,0,0,1,"Windows","Jepang","Shiroko Uehara lives independently though she is just a student.\nHer daily life is uneventful but peaceful, together with her friend Saki Sonoda.\n\nBut suddenly, sequential violence incidents start happening in her town.\nSince she is living alone, it makes her worry about incoming threat.\n\nOn one day of such disquieting days, a girl rushes into Shiroko's house.\n\nHer name is Chitose. She says that she has been running around \nbecause she was assaulted by somebody.\n\nSince that day Shiroko lives together with Chitose, who tries to have H with Shiroko.\n\nA man whose face is hidden by a hoodie keeps his eyes on them...\n\n[From DLsite English]","Lesbian Sex|Female Protagonist|Girl x Girl Romance Only|Student Heroine","../assets/56d403613a0ba0d3131b964f.webp",0,244],["v56132","Anata ni Ienai Himitsu no Ibasho","あなたに言えないヒミツの居場所","Luciolize","2022-08-13",2022,0,0,0,1,"Windows, Android","Jepang","","Female Protagonist|Girl x Girl Romance Only","../assets/f41893aec3b2afc75e325d0d.webp",0,245],["v42049","Ane ga Tame ni Kane wa Naru ~Kanojo no Hakuchuumu~","姉が為に鐘は鳴る～彼女の白昼夢～","Sapphism","2013-03-06",2013,0,0,0,1,"Windows","Jepang","","Female Protagonist|Heroine with Glasses|Dying Heroine|Girl x Girl Romance Only|Protagonist's Older Sister as a Heroine","../assets/33977f1dc7eb871d32170b20.webp",0,246],["v42640","Aokami Hentai Lez Shimai ga Kouen de Ichaicha Suru Dake","青髪変態レズ姉妹が公園でイチャイチャするだけ","Hardcore001","2021-04-08",2021,0,0,0,1,"Windows","Jepang","","Blood-related Sister/Sister Incest|Twin Sisters as Heroines|Twincest|Outdoor Sex|Girl x Girl Romance Only|Park|Lesbian Sex Only|Nukige","../assets/7bee40107fafceebf18d93ea.webp",0,247],["v55100","Ariel","","d'Arc","2025-03-01",2025,0,0,0,1,"Windows, Linux, macOS","Inggris, Jepang, Tionghoa (Sederhana)","Minami was like every other girl: talkative, attractive and sensitive, also loves the beach---Not until she loses her father, then everything in her life has changed.\n\nThis is not a sad, tragic mermaid story; This is just another corny, cheesy story of an ordinary girl who is a little obsessed with her childhood best friend.\n\n[From itch.io]","Female Protagonist|Girl x Girl Romance Only|Protagonist's Childhood Friend as a Heroine","../assets/ec5427dc25765a9235f86221.webp",0,248],["v26544","Ariel Servant -Bloomer to Sukumizu ga Eroero ProWres Shichau!-","アリエルさーばんと -ブルマとスク水がえろえろプロレスしちゃう!-","Aricor -Aria Corporation-","2012-05-18",2012,0,0,0,1,"Windows","Jepang","","Nukige|Wrestling (Sport)|Female Protagonist|Heroine with Swimsuits|Heroine with Sport Bloomers|Lesbian Sex Only|Vibrators|Enema","../assets/518c124c1afbcdd02412292d.webp",1,249],["v26807","Awayuki no Guignol","泡雪のguignol","Favorite Garden","2012-06-20",2012,1,0,0,1,"Windows","Jepang","","Girl x Girl Romance|Female Protagonist|Only a Single Heroine|Girl x Girl Romance Only","../assets/f0ca098ea9d3a999046a4f23.webp",0,250],["v49231","Azure Blue ~another story~","","A→Z","",0,1,0,0,1,"","","","Lesbian Sex Only|Lesbian Heroine|Heroine with Big Breasts|All-girls School","../assets/5de071a7ff9ea22fd8e7c0d1.webp",0,251],["v40022","Daisuki na Anata no Bra to Pantsu ga Hoshii","だいすきなあなたのブラとパンツがほしい","Ryuu Nona","2020-05-09",2020,1,0,0,1,"Windows, Web","Jepang","","Girl x Girl Romance Only","../assets/212960d8b205b57a886180cb.webp",0,252],["v9399","Datenshi Kyouko Part 1","堕天使ＫＹＯＵＫＯ Ｐａｒｔ１","SYSTEM HOUSE OH!","1988-12",1988,0,0,0,1,"MSX, PC-88, PC-98, X68000","Jepang","A part of \"Sexy voice\" series.\n\nThree esper fallen angels are sent to Kyoko to play with her.\n\n[From vndbreview]","Sexual Content|Female Protagonist|Girl x Girl Romance Only|Lesbian Sex Only","../assets/9aca8454670484b6b917d4eb.webp",0,253],["v21194","Euphoric Create ~Stairs of Affection~","","","2017-04-30",2017,2,0,0,1,"Windows","Jepang","Set in the far, far future--\nDue to the development of a drug that makes one's fantasies materialize called \"DesireIn\", the people of the world live their lives soaked in these fantasies, and the concept of social links between people has been lost.\nPaying attention only to their fantasies, being totally apathetic to others and living a solitary life has become the common sense of the world.\nThe main character, Nadeshiko, is a government worker living in such a world.\nUnlike the government workers of past times, in this world they act as emotionless machines, caring only for the mechanical means of continuing society.\nPeople have no dreams for their lives; and would hardly even notice if they were to die. Nadeshiko lives her life in this world passively, without holding any great dissatisfaction.\nHowever, she did nonetheless hold a certain, if only latent, feeling of gloom every now and then.\nIf only to have a certain sense of \"living\"-- Unconsciously thinking this, she goes through a process of trial and error every day.\nEventually, this feeling, this excitement, she begins to feel to some small degree when the numbers of \"Insane\" people increase rapidly, and they are culled for the good of the state.\nThen on one such day, Nadeshiko meets a girl named Momo.\nMomo lives in a way totally idiosyncratic enough to be wholly contrary to this society; pushing through life with a vivacity and earnestness wholly her own.\nAlmost the moment they meet, she gives Nadeshiko a confession of love. Being in contact with Momo to some extent feels like a bother to her; but she also gains a sense of living that far outshines the culling or anything else she knows.\nHowever, after this she also comes to that Momo holds a certain deep \"darkness\" inside of her -- which causes an even greater attraction towards her.","Female Protagonist|Drug Use|Future Japan|Only a Single Heroine|Heroine with Zettai Ryouiki|Heroine With Kansai Accent|Girl x Girl Romance Only|Sword Wielding Protagonist","../assets/821831b9b5c86cf7a2cf03b6.webp",0,254],["v42050","Fukuzatsu Meikai! Yamijima Yamiko-san!!","複雑明快！　闇島　病み子さん！！","Sapphism","2013-08-18",2013,0,0,0,1,"Windows","Jepang","","Yandere Heroine|Girl x Girl Romance Only","../assets/f1c9e6f001b64887db7ca147.webp",0,255],["v8889","Gram Cats 2","グラムキャッツ２","Dott Kikaku","1993-01-08",1993,2,0,0,1,"MSX, PC-98, X68000","Jepang","Marine and Sayaka arrive to the Scherer Island which is known as a luxury resort with a great hotel and famous nudist beach. Their goal is to investigate island secretly for the traces of an alien base.\n\n[From vndbreview]","Sexual Content|Catgirl Heroine|Girl x Girl Romance Only","../assets/6bfb61c7a732aca08a187f79.webp",0,256],["v60199","Hana-chan","はなちゃん","Gracias","2025-10-03",2025,1,15,0,1,"Windows","Jepang","","Girl x Girl Romance Only","../assets/cd27bd255ce6799787740b7e.webp",0,257],["v68992","Helianthus","","Malignant Apple","2009-10-07",2009,1,0,0,1,"Windows","Jepang","","Girl x Girl Romance Only|Girl x Girl Romance|Princess Protagonist","../assets/89e8d6ffeb525c245373910e.webp",0,258],["v19906","Hifuumatsuri","秘封祭","Shimensoka","2016-08-13",2016,0,0,0,1,"Windows, macOS","Jepang","","Girl x Girl Romance|Touhou|Female Protagonist","../assets/b660670319720b6a8247812b.webp",0,259],["v29047","Hitoribocchi no Tentai Kansoku","ひとりぼっちの天体観測","Dennou Sagi","2020-08-13",2020,2,2940,0,1,"Windows","Jepang","","Student Club Member Protagonist|High School|Student Club|Student Club Member Heroine|Student Heroine|Student Protagonist|Female Protagonist|Girl x Girl Romance Only","../assets/a7b92d0c9d2a7ed96f498262.webp",0,260],["v55888","Hoshi o Matsu Katatsuki","星を待つ片月","Kamibukuro","2021-07-11",2021,1,0,0,1,"Windows, Web","Jepang","","Girl x Girl Romance Only","../assets/66b7d2eff9e61b1ccee4a6fe.webp",0,261],["v37793","Inmitsu no Kashi Souko ~Watashi to Kanojo no Picchiri Haitoku Rubber Days~","淫密の貸倉庫～私と彼女のぴっちり背徳ラバーデイズ～","Yaseuma Lo-Ru","2021-10-22",2021,0,0,0,1,"Windows","Jepang","","Grotesque Body Modification|Heroine with Latex|Erotic Mummification|Lesbian Sex|Girl x Girl Romance|Female Protagonist|Body Fluid Tube|Armbinder","../assets/15a895e7ffaea9c97dbdf7b7.webp",1,262]];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [];
const KICKER = "VISUAL NOVEL · VNDB · YURI / GL · RAK VN 02";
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
