import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent, type MouseEvent } from "grok/canvas";

type Row = [string, string, string, string, string, number, number, number, number, number, string, string, string, string, string, number, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Visual Novel Yuri Jepang · VNDB";
const SUMMARY = "391 visual novel yuri Jepang dari VNDB, dibagi ke 3 rak, dari yang terpopuler.";
const HEAD = "Rak Visual Novel Yuri Jepang · VNDB";
const SUB = "391 judul · 3 rak · dari yang terpopuler di VNDB";
const INFO: { total: number; shelves: number; seasons: number; cols: number; authors: number; rm: string; top: [string, number][] } | null = {"total":391,"shelves":3,"seasons":0,"cols":73,"authors":266,"rm":"Tahun rilis 1984–2027 · diurutkan dari yang paling banyak mendapat suara di VNDB","top":[["Girl x Girl Romance Only",266],["Female Protagonist",264],["Lesbian Sex",105],["Girl x Girl Romance",97],["Lesbian Sex Only",73],["Sexual Content",57],["Lesbian Heroine",48],["All-girls School",41],["Nukige",38],["Lesbian Protagonist",37],["Student Heroine",36],["High School Student Heroine",34],["Only a Single Heroine",28],["Tribadism",25]]};
const LIST: Nav[] = [{"key":"r01","title":"Rak VN 01","sub":"#1–#131 · 131 judul · 1.816–6 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0425e03d-847f-4e75-9d6c-a9b6118c6c1a","current":false},{"key":"r02","title":"Rak VN 02","sub":"#132–#262 · 131 judul · 6–1 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3d5a40cc-9469-4eb9-8b08-5b0c06df845c","current":false},{"key":"r03","title":"Rak VN 03","sub":"#263–#391 · 129 judul · 1–0 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a3034111-8233-46dc-869a-6ba71de2ec16","current":false}];
const KIND: string = "home";
const NAV: Nav[] = [{"key":"home","title":"Rak Visual Novel Yuri Jepang · VNDB","sub":"Beranda · daftar rak & Terpopuler","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6640eb20-cde2-46de-bbac-7c4b538941f4","current":true},{"key":"r01","title":"Rak VN 01","sub":"#1–#131 · 131 judul · 1.816–6 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0425e03d-847f-4e75-9d6c-a9b6118c6c1a","current":false},{"key":"r02","title":"Rak VN 02","sub":"#132–#262 · 131 judul · 6–1 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3d5a40cc-9469-4eb9-8b08-5b0c06df845c","current":false},{"key":"r03","title":"Rak VN 03","sub":"#263–#391 · 129 judul · 1–0 suara","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a3034111-8233-46dc-869a-6ba71de2ec16","current":false}];
const TAGS: string[] = [];
const ROWS: Row[] = [];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [["v14267","FLOWERS -Le volume sur printemps-","","Innocent Grey","2014-04-18",2014,3,1089,74.1,1816,"Windows, Android, PSP, PlayStation 4, PS Vita, Nintendo Switch","Inggris, Spanyol, Jepang, Korea, Rusia, Tionghoa (Sederhana)","Suou:  \"Is it wrong if I fall in love with a girl?\"\n\nSurrounded by immense walls in the middle of a forest, lies the prestigious all-girls school, Saint Angraecum Academy. It's a school that prides itself on growing bright and cultured young women.\n\nThe school's Amitié program is designed to help foster new friendships that will last a lifetime. This is why Suoh Shirahane, a painfully shy girl with a mysterious past, has enrolled. As her first year of high school begins, she is filled with hopes of a new life.\n\nFollow her as she navigates her new friendships and attempts to unravel the many mysteries at the academy, including occult rituals and the mysterious disappearance of fellow students, all while trying to pass her classes.\n\nAs spring warms into summer, so does Suoh's friendships until they too blossom into a love that is something more. More importantly, who will she choose?\n\n[Taken from official English site]","Boarding School|Girl x Girl Romance Only|All-girls School|Bookworm Protagonist|Lesbian Protagonist|Friendship|Student Heroine|Twins as Support Characters","../assets/b2db8c1473b8dfea94be387c.webp",0,1],["v8508","Okujou no Yurirei-san","屋上の百合霊さん","Liar-soft","2012-03-30",2012,3,1740,79.2,1580,"Windows, Linux, macOS, Android, Nintendo Switch, Web","Inggris, Spanyol, Jepang, Korea, Rusia, Tionghoa (Sederhana)","Kokonotsuboshi Girls' Academy of Commerce, a school built on the site of an old castle, nicknamed \"Shirojo.\" One day, the timid Toomi Yuna, who had been living a quiet life at this school, suddenly met two ghosts on the roof during lunch:\n\nEnoki Sachi, who died in an accident before the war, and Nagatani Megumi, who died of illness 30 years ago. The two \"kindred spirits\" died with unrequited feelings in their hearts, met, and fell in love. They ardently wish to experience their \"first time\" together before their eternal rest.\n\n...But they don't know how.\n\nThe two who are bound to the site of the school enlist Yuna to help them create more \"yuri\" couples at the school so that they can glean some sexual insight from observing them, and to assist the girls struggling with their hidden feelings.\n\n[From MangaGamer]","Student Protagonist|High School Student Protagonist|Lesbian Sex Only|Slice of Life|Girl x Girl Romance Only|Romance|Lesbian Heroine|Softcore","../assets/9069e942cf8b4b72448fcc7b.webp",0,2],["v15395","FLOWERS -Le volume sur été-","","Innocent Grey","2015-04-17",2015,3,975,83.2,1181,"Windows, PSP, PlayStation 4, PS Vita, Nintendo Switch","Inggris, Spanyol, Jepang, Korea, Rusia, Tionghoa (Sederhana)","Erika/Chidori: \"Have you ever thought of wanting to do something for the one you love?\"\n\nThis is the all-age sequel to FLOWERS -Le volume sur printemps-. In the season of first meetings, a girl with a wounded heart, Suou, found a friend and lover who would accept her. However, this friend and lover left the school without telling her the reason at the end of spring. Suou was in denial about her loss, and fellow bookworm Erika was gravely worried and looked for a way to heal Suou’s broken heart.\n\nWith the early arrival of summer, a girl named Chidori transferred into the school. She met Erika by accident when Erika was coming back to the dorm and told Erika that she was a coward for stalking her. It was the worst first meeting for the two who would end up becoming each other's \"Amitié.\"\n\n[From Hau~ Omochikaeri!]","Student Protagonist|Boarding School|Girl x Girl Romance Only|All-girls School|Female Protagonist|Summer|Bookworm Protagonist|Student Heroine","../assets/a308f9721d32a1a43f5cc9ef.webp",0,3],["v19273","SeaBed","","paleontology","2015-11-15",2015,3,1092,81.1,1036,"Windows, Nintendo Switch","Inggris, Spanyol, Jepang, Korea, Rusia, Tionghoa (Sederhana), Tionghoa (Tradisional)","SeaBed is a yuri-themed mystery visual novel told through the perspectives of three separate characters: Mizuno Sachiko, a designer plagued by hallucinations of her past lover; Narasaki Hibiki, Sachiko's friend and a psychiatrist researching the workings of human memories; and Takako, Sachiko's former lover who has been rapidly forgetting her past, including how or why the two women drifted apart despite being together since childhood.\n\nAll three live in different worlds, but seek the same goal. To separate truth from illusion. To make sense of their own lives.\n\n----\n\nI saw a ghost in the living room.\nBut as I was already used to the phenomenon, I did not let it interfere with the preparation of my evening meal.\nThe ghost ate my fried egg and commended its taste.\nAs I listened to her talk, my memories drifted back to the days we were still together.\nBack when we were in school, she asked me what was necessary for the two of us to be together.\nA small workplace that we could make a living from without relying on anyone.\nA silent apartment where we would have the freedom to do what our hearts desired.\nI told her that.\n\nIn the late eighties – during the economic boom – the small design company we founded was doing surprisingly well.\nWe visited all the places we talked about when we were in school – the southern islands, the old European cities, the West Coast. We went wherever we wanted, seeing whatever we sought.\nAlone in that spacious living room, I attempted to figure out why it all ended this way. Why those days when nothing could stand in our way faded into the past.\nI no longer felt like I could do everything.\nThe world had grown complicated. Even simple matters became difficult.\nThe rules we had established in the past no longer seemed to apply, and the castle we built for ourselves crumbled to dust.\n\"What is necessary for us to be together?\" – the ghost asked me.\nWe need a make a new place for ourselves.\nA place no one can destroy.\nLet's make it a place that no one else can reach.\nAnd so, I inconspicuously proceeded with the plan.\nIn a place so deep below the surface that no one else can find it.\n\n[From Fruitbat Factory]","Protagonist with Psychological Problems|Flashback|Slice of Life Drama|Mystery|Female Protagonist|Western-style Manor|Adult Protagonist|Girl x Girl Romance Only","../assets/36c213204800660fad6e1557.webp",0,4],["v19843","Fatal Twelve","","LYCORIS","2018-03-30",2018,3,1412,74.3,912,"Windows, Linux, macOS, Android, PlayStation 4, Nintendo Switch","Inggris, Jepang, Tionghoa (Sederhana), Tionghoa (Tradisional)","Shishimai Rinka was a highschooler who ran a small café named Lion House in place of her grandmother. She lived her life much like any other person her age, but one day, she was caught up in an explosion while returning home on the train alongside her friend, Hitsuji Naomi. In an attempt to save her friend's life, she shields her on instinct the moment the explosion goes off, losing her life in the process. However, before she knew it, she was back at Lion House, happily chatting with her friends as if nothing had happened in the first place.\n\nA few days later, she found herself in a strange world. Here she met Parca, an odd girl claiming to be a goddess. It turns out that she had somehow become a participant in Divine Selection, a ritual carried out over twelve weeks by twelve people, which allowed them to compete in order to undo their deaths. What shocked Rinka most of all, however, was the presence of her friend Mishima Miharu amongst the twelve.\n\nIn order to make it through Divine Selection, one must eliminate others by gathering information regarding their name, cause of death and regret in the real world, then \"electing\" them.\n\nThis turn of events would lead to her learning about the truth behind her death, as well as her own personal regrets. She would also come to face the reality that Miharu was willing to throw her life away for her sake, as well as the extents to which the other participants would go to in order to live through to the end.\n\nFar more experiences than she ever could have imagined awaited her now, but where will her resolve lead her once all is said and done...? \n\n[From Official website]","Battle of Wits|Life and Death Drama|Modern Day Japan|Battle Royale|Mystery|Friendship|Destiny|Female Protagonist","../assets/bb6be354a7c2059aba0206dd.webp",0,5],["v18152","FLOWERS -Le volume sur automne-","","Innocent Grey","2016-05-27",2016,3,975,82.7,867,"Windows, PlayStation 4, PS Vita, Nintendo Switch","Inggris, Jepang, Korea, Rusia, Tionghoa (Sederhana)","Yatsushiro Yuzuriha, president of the school's Council of Nicaea, knows the truth hidden within the school. The silver-haired beauty seeks to prevent Suou from reaching it by giving her what seems like an impossible task—take over the role of president and she'll hand over the key to what she desires.\nHowever, Yuzuriha is harboring her own secret, buried deep within herself...\n\nAs the leaves turn and strange incidents continue to plague the isolated Saint Angraecum Academy, interweaving threads of emotion tangle together in an intricate story of love and truth.\n\nThis is the third game in the Flowers visual novel series from Innocent Grey, renowned for its beautiful artwork, engaging stories, and complex characters. \n\n[Taken from Steam]","Autumn|Lesbian Protagonist|Food Discussions|Girl x Girl Romance Only|All-girls School|Mystery|Girl x Girl Romance|Student Heroine","../assets/e3c18431531098be7a730b13.webp",0,6],["v19545","FLOWERS -Le volume sur hiver-","","Innocent Grey","2017-09-15",2017,3,982,79.8,686,"Windows, PlayStation 4, PS Vita, Nintendo Switch","Inggris, Jepang, Korea, Rusia, Tionghoa (Sederhana)","Suou/Mayuri:  \"Is there someone in your life whom you want to be with, forevermore?\"\n\n\"Tell me the key necessary to arrive at the Goddess of Truth,\"\n\nchallenged Suou after becoming the president of Council of Nicaea and overcoming the trials from Yatsushiro Yuzuriha.  As promised, the name given was \"The Seven Wonders of the Beginning of the End,\" directly linking Kousaka Mayuri, her amity who disappeared in Spring.\n\nA number of even more bizarre events arise in Saint Angraecum Academy during the season of Winter.\n\nWith the help of her friends, Shirahane Suou will stand up against many obstacles, but…  the words she prayed to God, \"Please forget about me,\" still overwhelms her.\n\nThe reemergence of her step-mom's shadow, passing thoughts, unexpected continuations…  Just what will it all bring about to Suou?  \n\nThe final wintry season will melt everything away…\n\n[Translated from Official Site]","All-girls School|Girl x Girl Romance Only|Winter|The Seven School Mysteries|Student Heroine|Lesbian Protagonist|Snow|Mystery","../assets/6b0e2ce6125edacc785e301f.webp",0,7],["v710","Aoishiro","アオイシロ","SUCCESS","2008-05-15",2008,3,2100,77.2,672,"Windows, PlayStation 2, Nintendo Switch","Inggris, Jepang, Tionghoa (Sederhana), Tionghoa (Tradisional)","The Seijou Girls’ Academy Kendo Club is traveling to Shoushinji for a Summer training camp. Near there is an island, Urashima, where legend has it a demon extermination took place long ago.\n\nThey arrive around the time of a festival which honors a god that is worshipped by the people of Urashima; it celebrates the onitaiji and ensure another year of health for the people. Around the time of the festival, the weather around Urashima worsens and storms will come.\n\nA few days into their training, Osanai Shouko finds a girl washed up on the shores near the location of the training camp. She cannot speak and doesn’t seem to know much about herself...\n\n[From Wikipedia]","Female Protagonist|Girl x Girl Romance Only|Girl x Girl Romance|Summer Camp|Fantasy|Heroine with Shorts|Group of Friends|Heroine with Kimono","../assets/5de5155e6f7ca03f7a9fd2c7.webp",0,8],["v5244","Hanahira!","はなひらっ！","Fuguriya, Yurin Yurin","2010-09-25",2010,2,259,53,633,"Windows, iOS, Android, PSP","Inggris, Jepang, Rusia, Tionghoa (Sederhana)","The story revolves around four girls who attend Saint Michael Girls’ School and highlights all their cute dokidoki yuriyuri love for one another during and after school. The story is quite lighthearted and follows the four girls at school, shopping, hanging around and coming together for a pajama party.\n\n[from Micchi's review]","Slice of Life Comedy|All-girls School|Slice of Life|Female Friend|Middle School Student Protagonist|Only a Single Heroine|Middle School|Modern Day Japan","../assets/9107ee1f1c69f488e8d65938.webp",0,9],["v16263","Sono Hanabira ni Kuchizuke o: Deatta Koro no Omoide ni","その花びらにくちづけを　出会った頃の思い出に","Sei Mikaeru Joshi Gakuen","2015-03-13",2015,2,160,64.9,626,"Windows, Linux, macOS, iOS, Android","Inggris, Spanyol, Jepang, Korea, Portugis (Brasil), Tionghoa (Sederhana), Tionghoa (Tradisional)","The story follows the conclusion of Risa and Miya’s storyline from A Kiss For The Petals – Snow White’s Knight.\n\nThe season is fall… as the uniforms transition from summer to winter garments, Risa suddenly has a pang of nostalgia.  It was this very uniform she was wearing on her first day at St. Michael’s… The day she met her future girlfriend Miya.\n\nNow the two of them share a passionate life as a couple living in Risa’s apartment, but there was a time in their relationship when the very sight of one another would be enough to set off an endless bout of arguing.  From Risa’s point of view, it all started with her just trying to get Miya to come to class…  And even now with the two of them going out, the chronically truant girl has failed to mend her ways.\n\nRemembering those days elicits a faint laugh from Risa.\n\nMiya, sitting alongside her, questions Risa’s sudden outburst with a puzzled expression.\n\n“I was just thinking back…  About when we first met.”\n\nIt was a beautiful spring day, with sakura petals dancing in the air.  The day of her unforgettable first encounter with Miya…\n\n[From Petals' Garden]","Genius Heroine|All-girls School|Lesbian Heroine|Flashback|Girl x Girl Romance Only|Lesbian Protagonist|Class President Protagonist|High School","../assets/9d762b2be3d8c98a00aa9ebb.webp",0,10],["v13107","Tsui Yuri ~Okaa-san ni wa Naisho da yo~","つい・ゆり ～おかあさんにはナイショだよ～","eye★phon","2016-03-25",2016,2,390,68.5,619,"Windows, Linux, macOS","Inggris, Spanyol, Jepang, Rusia, Vietnam, Tionghoa (Sederhana)","Ichika and Futaba are so close it even surprises their friends and family at times. Ichika, the diligent, stubborn older twin, and Futaba, the childish, sociable younger twin, are an inseparable pair.\n\nBut there's more to their love for each other than first meets the eye.\n\nGrowing up, the two did everything together. No matter where they went, the twins were never apart. And even now that they've grown up, their personalities diverging and leading them to different hobbies, they're still as close as can be. For Ichika, the responsible big sister, looking out for childish, spoiled Futaba has become an everyday occurance, both at home and at school.\n\nBut one day, worried that the twins are growing too close, their mother chastises them, explaining that there's a difference between being supportive of each other and being codependent. Regardless of how close they are, she says, they can't stay together forever. With that admonition, the twins' relationship begins to change.\n\nLurking beneath Ichika's wish to see Futaba happy is a different feeling, one that torments her. A desire that cannot be fulfilled. And as their relationship changes, Futaba grows restless, seeing her wish to always be by Ichika's side drifting further and further away.\n\nWhat awaits these twins, who harbor feelings stronger than mere sisterly love? What form will their relationship take, and what conclusion will their story reach?\n\n[Summary from MangaGamer]","Sister/Sister Incest|Blood-related Sister/Sister Incest|All-girls School|Girl x Girl Romance Only|Lesbian Sex Only|Female Protagonist|Sister/Sister Romance|Protagonist's Twin as a Heroine","../assets/5984a560246d296a5cfb88f5.webp",0,11],["v10569","Kodoku ni Kiku Yuri","孤独に効く百合","Yoru no Hitsuji","2011-06-19",2011,2,107,68.8,604,"Windows, iOS, Android, PSP, VNDS","Inggris, Spanyol, Jepang, Rusia, Tionghoa (Sederhana)","She gave her love, and tenderness.\nFirst with a kiss...\n\nIt was first year in high school. The budding of summer.\nFusa Konno met a shut-in girl named Seri.\nPersecuted by her yearning eyes, her heart opened... \n\n[From DLsite english]","Hikikomori Heroine|Girl x Girl Romance Only|Only a Single Heroine|Female Protagonist|Romance|Timid Protagonist|High School Student Protagonist|High School Student Heroine","../assets/ede46681ffc74a90bcad520f.webp",0,12],["v16610","Hakuisei Aijou Izonshou","白衣性愛情依存症","Kogado Studio, Inc., Komodo","2015-04-30",2015,3,1145,72.2,590,"Windows, PlayStation 4, PS Vita, Nintendo Switch, Web","Inggris, Jepang, Korea, Tionghoa (Sederhana), Tionghoa (Tradisional)","\"The bitter-sweet love story of the white robe angels.\"\n\nOosachi Asuka was a high school girl who lived life in a carefree, easygoing way while holding the nickname \"Jellyfish Club Leader.\" But as graduation approaches, her classmates started to seriously think about college and their futures, which made Asuka feel uneasy.\n\nThe self you want to become...\nDreams of the future...\n\nUnable to answer those two thoughts, Asuka wandered in her closet for a change of pace and discovered an old picture book. The writing was faded, but enough to make out the meanings behind the words.\n\n\"I will become a nurse.\"\n\nWithout a doubt, those were her letters she herself wrote down inside that favorite picture book of hers growing up.  That wasn't the only source for her resolve as she has her younger sister \"Oosachi Nao\":  Younger by one year, same grade level, adores her older sis, and is the self-proclaimed \"Responsible Imouto\" and \"Onee-chan's Special Medicine.\"  Thanks to Nao who's looked after her and encouraged her to work hard, Asuka didn't have a lot of obstacles in her way. After taking the first steps to becoming a splendid nurse, they both succeeded in entering \"The Imperial Capital Nursing Technical School\" based in the holy site of Yurigahama.\n\n——Spring.\n\nUpon entering, Asuka encounters two classmates: \"Amatou Itsuki\" and \"Takeda Sakuya.\"\n\nBoth are attractive, in-shape, excel in school, and possess many other things... none of which she has.  Asuka, who tries to get along with them, gets treated coldly by Sakuya for really no apparent reason...\n\nAlong with the guidance of their instructor \"Oohara Kaede\", the white robe angel (as Asuka puts it), Asuka and Nao spend their busy days as nursing students.\n\nFrom classroom lectures and nurse basics to on-the-site training.\n\nIn hospitals where the death of people exist close by, Asuka and friends grow together as people, and then as nurses.  They also experience many things not often encountered:\n\nWords of gratitude and words of abuse...\nLives that are saved and lives that are not saved...\nThe meanings behind life and death...\nThe meanings behind the entirety of a person—— the truth of a person.\n\nWhat fate awaits Asuka and everyone else within these three years?\n\nThe answer can only be...\n\n[Translated from Official Site]","Lesbian Heroine|Nurse Heroine|University Student Protagonist|University Student Heroine|Boarding School|Girl x Girl Romance Only|Nurse Protagonist|Female Protagonist","../assets/aa0f6a3b535570ffae709302.webp",0,13],["v10700","Sono Hanabira ni Kuchizuke o: Michael no Otome-tachi","その花びらにくちづけを　ミカエルの乙女たち","Yurin Yurin","2012-11-30",2012,3,862,74,463,"Windows, Linux, macOS, iOS, Android","Inggris, Spanyol, Jepang, Tionghoa (Sederhana), Tionghoa (Tradisional)","Today at Saint Michael Girls' School, the class representative for the first-year “Snow” Class, Azumi Risa, had once again been fighting with the class troublemaker, Ayase Miya. Risa, who is earnest and hard-nosed, and Miya, who hates to cooperate with others, couldn’t have been less right for each other, as they were always on the verge of tearing each other’s throats out.\n\nAt the time, the whole school was in a festive mood with Christmas just around the corner. As couples and spur-of-the-moment couples alike were flirtatiously carrying on, the whole school was abuzz with excitement over the “St. Michael’s Best Couple” poll being conducted by the student volunteers. Risa, who was single, figured it didn’t concern her…\n\nSo then how did she and Miya end up being chosen?!\n\nAlthough Risa naturally denied that they shared that kind of relationship, the classmates who had selected them would just smile with the reasoning of tempered young ladies who had been raised in respectable families and say, “You always look like you’re having so much fun.” Resigning themselves, the two decided to go along with it, “Just for appearance’s sake,” and it seemed they would have to stick it out through the coming holidays of Christmas and Valentine’s Day along with four other couples as the committee members for various events.\n\nWill the big name couples be able to handle the events that follow? And will Risa be able to survive the lovers’ holidays of Christmas and Valentine’s with Miya?\n\n[From MangaGamer]","All-girls School|Lesbian Heroine|Girl x Girl Romance Only|Lesbian Protagonist|Lesbian Sex Only|Cunnilingus|Yamato Nadeshiko Heroine|Genius Heroine","../assets/a180f77d04d2930894ed03a8.webp",0,14],["v4905","Yuukuri Panic Escalation","ゆーくりパニック エスカレーション","Rolling Star","2008-06-07",2008,2,135,56.1,422,"Windows","Inggris, Spanyol, Jepang, Vietnam","Rie Komatsuzaki has just transferred to the prestigious St. Yale Academy, a Catholic school for girls, but it's not her choice. After finding her mother romancing her private home tutor, she is now forced to attend this boarding school to keep the incident secret. Sad and confused, she finds herself alone and without friends. Looking for some peace from all her troubles, she enters the school chapel. Within the holy sanctuary, she encounters Naomi and Midori making love. She's immediately taken aback -- \"What are they doing? Girls aren't supposed to touch each other like that!\" Yet, she can't find the willpower to look away, and a warmth fills her panties as they grow increasingly wet. Before she knows what's happening, she's become the new plaything for the two girls as they teach her about the wonders of sex.\n\n[From JAST USA]","Female Protagonist|Nukige|All-girls School|Lesbian Sex Only|Ojousama Heroine|Student Heroine|Student Protagonist|Girl x Girl Romance Only","../assets/df34a3922f2380b020a9eb52.webp",1,15],["v8","Natsu no Hi no Resonance","夏の日のレザナンス","Saitou Kagura","2002-07-01",2002,1,55,65.2,415,"Windows, Linux, macOS, Android, PSP, VNDS","Jerman, Inggris, Spanyol, Jepang, Rusia, Tamil, Tionghoa (Sederhana)","A delicate tale of coming-of-age, with cell phones, and friends in far-off places, and the first blush of unrequited love ...\n\n[From insani]","Female Protagonist|Coming-of-Age Drama|Summer|High School Student Protagonist|High School Student Heroine|Girl x Girl Romance|Drama|Girl x Girl Romance Only","../assets/0c88936903703fd5ccdb33c3.webp",0,16],["v21321","Kotonoha Amrilato","ことのはアムリラート","SukeraSparo","2017-08-25",2017,3,678,75.4,410,"Windows, Linux, macOS, iOS, Android","Inggris, Jepang, Korea, Tionghoa (Sederhana), Tionghoa (Tradisional)","High schooler Rin was just buying a snack in her hometown’s shopping district一but she gets a shock when her surroundings suddenly transform.\n\n\"...Why is the sky pink...?\"\n\nShe should know this area well, but the unreadable letters on the signs and the strange language the people are speaking have made things unrecognizable.\n\n...Just then, Ruka, a girl so cute she could be an idol, appears and extends a helping hand.\n\nRin, a high schooler who claims to have positivity in spades, and Ruka, a supportive girl who speaks just a smattering of Japanese.\n\nThis is the story, pure and sometimes frustrating, of two girls intertwined by their fumbling efforts to communicate.\n\n[From  MangaGamer]","Girl x Girl Romance|Under the Same Roof|High School Student Protagonist|Educational|Female Protagonist|Fictional World|Alternate Dimensions|Girl x Girl Romance Only","../assets/39de7921475cb6c433bd4207.webp",0,17],["v31212","Tsuyuchiru Letter ~Umi to Shiori ni Amaoto o~","ツユチル・レター～海と栞に雨音を～","Lily spinel","2021-06-30",2021,2,462,71.1,384,"Windows","Inggris, Jepang, Korea, Tionghoa (Sederhana), Tionghoa (Tradisional)","The prestigious private girls' school, Kikyou Academy,\neducates young ladies from elementary age to university.\nWith cell phones forbidden on school grounds,\nletter writing is a pastime for many of the girls.\n\nOne day, Shiori Minato is asked out by an older girl\nshe doesn't know--Mikoto Kurahashi.\n\nShiori: \"She's confessing to me... But why does she look so angry?\"\n\nStill, she says yes, thinking of it as an opportunity\nto build something between them.\n\nOne day, popular student Mikoto Kurahashi receives a blackmail letter,\nthreatening to harm her sister, Yumi Kurahashi,\nunless she asks out a first-year student named Shiori Minato.\nAt first, Mikoto thinks it's a prank--until Yumi gets hurt.\nSo, she asks Shiori out in order to protect her sister.\n\nMikoto: \"Was so she desperate to date me that she'd resort to blackmail?\"\n\nMikoto starts dating Shiori believing her to be the blackmailer.\nAt the same time, Shiori struggles to get Mikoto to engage with her.\n\nIt's June in Kamakura, and the hydrangeas are blooming.\nTwo girls are brought together,\ntheir relationship manipulated by blackmail.\nAnd so begins their bittersweet story...\n\n[From Steam]","Female Protagonist|All-girls School|Girl x Girl Romance Only|High School Student Heroine|Shy Heroine|Blackmail|Siscon Protagonist","../assets/2f079162050ea4b017bfac50.webp",0,18],["v16377","Kimihane: Kanojo to Kanojo no Koi Suru Ikkagetsu","きみはね 彼女と彼女の恋する１ヶ月","BaseSon Light","2015-01-23",2015,2,408,71.7,379,"Windows, Linux, macOS","Inggris, Spanyol, Jepang, Korea, Rusia, Tionghoa (Sederhana)","Hina, Rin and Fumi are new roommates at Seiba Girls’ School. Even though they had different personalities and upbringings, they had one thing in common: they recall seeing an angel when they were small. They each suspected that one of the other girls was actually an angel.\n\n[Edited From Hau~ Omochikaeri!]","Lesbian Sex Only|Girl x Girl Romance Only|Female Protagonist|Student Heroine|Winter|Lesbian Sex|All-girls School|Angels","../assets/9760f1acbd99863ea23323dd.webp",1,19],["v16262","Sono Hanabira ni Kuchizuke o: New Gen!","その花びらにくちづけを　にゅーじぇね！","Sei Mikaeru Joshi Gakuen","2015-06-26",2015,3,422,70.3,326,"Windows, Linux, macOS, Android","Inggris, Spanyol, Jepang, Korea, Vietnam, Tionghoa (Sederhana), Tionghoa (Tradisional)","At the Saint Michael Girls' School... festivities erupted among the girls of the annex. The reason for their celebration is the Best Couples poll being held at the main campus. The students at the annex, who look up to the girls from the main campus, decided, \"Let's have our own Best Couples!\"\n...It was always inevitable.\nAnd so, the fairest and most intimate couples were nominated...\n\nThe first couple is a pair of childhood friends, Misawa Nagisa and Takahata Rina. The second couple is a pair of twin sisters, Kimishima Ai and her younger sister Aya. And finally... The transfer student who saw this whole thing as no concern of hers, Onohara Hazuki, is shocked to hear that she too, was chosen to be among the Best Couples.\n\nMoreover, her partner is the sheltered young debutante, Suoh Manami. Actually, Hazuki has secretly been crushing on the impeccable Manami... But the truth is, they're far from a couple, and while their classmates may cheer them on, it's all in vain.\n\nBut then... Hazuki works up all her courage to ask Manami to become a \"Best Couple\" with her, and...\n\n[From MangaGamer]","Lesbian Heroine|Internet|Girl x Girl Romance Only|Lesbian Protagonist|Twin Sisters as Heroines|Blood-related Sister/Sister Incest|All-girls School|Twincest","../assets/6d591b8388dd1919c9fe4fe6.webp",0,20],["v6341","Kanojo to Kanojo to Watashi no Nanoka -Seven Days With the Ghost-","彼女と彼女と私の七日 -Seven days with the Ghost-","Lilies Project","2011-03-11",2011,2,650,69.2,316,"Windows","Inggris, Jepang","This is the modern era where magic exists alongside science. Ayako Orihara is a student and a member of the Occult Research Club at Keisei Academy.\nDespite the flourishing of magic alongside science, the popularity of the occult is significantly low, and thus Ayako is not only the head of the club but is also its only member.\n\nAyako is told that the Occult Research Club will be closed down if more members don’t join so she does whatever she can to attract interest in order to save her club. To do so, she attempts to explore the legendary “Seven Wonders of the Academy.” However, each wonder she seeks out only results in failure. Finally, she tries the only thing that’s left, the Seventh Wonder: “Get kicked by a horse and die,” which turns out to be more than outrageous–\nShe accidentally digs her own grave out of curiosity, and finds something strange.\nThese are the strange, fun, and— precious seven days of Ayako and her friends.\n\n“Seven days with the Ghost“ is a serious yuri visual novel that’s fake-occult at a fake magical academy created by members of the 2-chan community.\n\n[From The Drastik Measure]","Lesbian Sex|Female Protagonist|All-girls School|Lesbian Heroine|School Dormitory|Girl x Girl Romance|Student Protagonist|Student Heroine","../assets/871eea9887c531cedc86061d.webp",1,21],["v24328","Yumeutsutsu Re:Master","夢現Re:Master","Kogado Studio, Inc.","2019-06-13",2019,3,2100,73.4,268,"Windows, PlayStation 4, PS Vita, Nintendo Switch, Web","Inggris, Jepang, Korea, Tionghoa (Sederhana), Tionghoa (Tradisional)","Dreams and Reality Re:Master is a bubbly-cute girls love adventure game about game developers. Our last two games in the Nurse Love Addiction series focused on professional life with nurses and nursing students at a hospital. This game continues that focus, putting the spotlight on the people in a game development office, creating a story much like the life our team experiences daily.\n\nThe game is set at Yuriica Software, a small game development company tucked away in Koenji, a neighborhood not far from the center of the capital city Tokyo. To this day it remains wrapped in the kindness of its working class residents. Our protagonist Ai is a simple girl from the country who makes the leap alone to see her younger sister Kokoro, currently a game company employee. The sisters had lived apart a long time due to their parents’ separation.\n\nUnused to working as a game developer, Ai finds herself leading a pressured but exciting, game-like daily life surrounded by strange characters even weirder than you’d find in an actual game. Her one worry is the frigid, off-putting attitude that her sister Kokoro gives her. Ai, who moved to Tokyo alone for the sake of her sister, is losing the foundation of her life. And just what is the significance of Nie Witch, the doujin game that Yuriica Software is remaking and Ai suddenly finds herself working on?\n\n[From official English website]","Girl x Girl Romance Only|Lesbian Protagonist|Co-worker Heroine|Lesbian Heroine|Foreigner Heroine|Design Story|Gaming|Artist Heroine","../assets/95c0d3e6a319e7dad3d6fe36.webp",0,22],["v24779","Kudan no Folklore","クダンノフォークロア","SukeraSparo","2019-04-26",2019,3,720,68.7,255,"Windows, iOS, Android, Nintendo Switch","Inggris, Spanyol, Jepang, Tionghoa (Sederhana), Tionghoa (Tradisional)","Gossips around town spoke of a Folklore (urban legend) called 'Kudan'\nIt is said that 'Kudan' takes the form of a woman wearing Western mourning dress. She lacks a right wrist, and her face is hidden behind a black veil.\nIt is predicted that those who lay eyes on 'Kudan', within 7 days calamity will befall them.\n\nThrough strange coincidence, 16 years old Kudan Sakuya meets cooking class instructor Shima Touko. \n---As they come in contact with each other, faint feelings grow between the two.\nHowever, as Touko happened to come across the fearful 'Kudan', her peaceful everyday life came to an end. As each day passed, 'Kudan' kept creeping closer to her. Sakuya tries her best to protect her and attempts to find countermeasures.\n\nAt Kudan Girls High School, there's a club that focused on studying folklore. Together with the Mystery Research Club president, Akinashi Koto, Sakuya will take on the unknown Folklore so as to protect her loved one.","Female Protagonist|Girl x Girl Romance Only|Mystery|Strong Female Protagonist|Adult Heroine|Protagonist's Kouhai as a Heroine|Proactive Protagonist|Urban Legend","../assets/555534e1a754a802bc6086d7.webp",0,23],["v44200","Lip Trip ~Boss wa Watashi no Genetsuzai~","リップ・トリップ～編集長（ボス）はわたしの解熱剤～","SukeraSomero","2024-02-22",2024,0,118,59.8,242,"Windows","Inggris, Jepang, Korea, Tionghoa (Sederhana), Tionghoa (Tradisional)","In the Omegaverse, everyone is born into one of three secondary genders: Alpha (α), Beta (β), or Omega (Ω).\n\nThe majority of the population are Betas, while Alphas sit at the apex of society with their superior looks and abilities.\n\nMeanwhile, Omegas have a special characteristic: they periodically go into heat, at which time they become irresistible to Alphas.\n\nRino is an Omega, and a new recruit working for a digital travel magazine.\n\nChizu is an Alpha, and Rino's boss.\n\n\"Um, Boss! It's my first day, and...\"\n\nThe moment Rino hears her boss's voice, she suddenly goes into an off-cycle heat!\n\nChizu respects the fact that Rino doesn't want to quit her job just because of her natural urges as an Omega and makes a decision to help her.\n\n\"Just bear with it. I'll get it over with soon.\"\n\nEntranced by her cool fingers and sweet scent, Rino gives her body over to Chizu.\n\nFate begins to toy with the two as their feelings dance the fine line between reason and instinct...\n\n[Taken from Official site]","Protagonist's Boss as a Heroine|Lesbian Sex Only|Girl x Girl Romance Only|Omegaverse|Female Protagonist|Adult Protagonist|Office|Office Lady Heroine","../assets/41ef56cb5635f3d13d64f3fb.webp",0,24],["v12097","Sono Hanabira ni Kuchizuke o: Atelier no Koibito-tachi","その花びらにくちづけを　アトリエの恋人たち","Yurin Yurin","2013-03-29",2013,2,151,71.7,224,"Windows","Inggris, Spanyol, Jepang, Tionghoa (Sederhana)","The second visual novel featuring Azumi Risa and Ayase Miya.\n\nThe dust has settled from the boisterous Best Couple's events, the graduation ceremony of the third-year students has passed without incident, and Risa has returned to her laid-back daily lifestyle.\n\nAlthough Miya continues to flaunt her chronic truancy in Risa's face, now that the two are passionate lovers, their days are full of joy.\n\nToday, once again, they find themselves passing the time in the attic of the old school building, in the secret atelier known only to them as has become their habit.\n\nThe overly-serious Risa is feeling a slight twinge of guilt at their appropriation of this room. She asks Miya to tell her the story of how she discovered this place, but in this atelier hides a sweet, sweet romance that Risa couldn't begin to imagine...\n\n[Excerpt from translated synopsis]","Female Protagonist|Girl x Girl Romance Only|Lesbian Sex Only|Lesbian Sex|Girl x Girl Romance|Only Same-Sex Sexual Content|Early Sexual Content|Tribadism","../assets/5c9b295a6d2c6e2cd3bc5e2a.webp",1,25]];
const KICKER = "VISUAL NOVEL · VNDB · YURI / GL · BAHASA ASLI JEPANG";
const SCAN_TXT = "Sumber: VNDB, tag Girl x Girl Romance, Girl x Girl Romance Only, Lesbian Sex, dan Lesbian Sex Only, bahasa asli Jepang. Yang unsur yuri-nya kecil atau hanya muncul sebagai spoiler dibuang, begitu juga yang punya tokoh utama cowok, rute/adegan romansa dengan cowok, atau genre BL/otome. Judul yang tidak jelas jenis kelamin tokoh utamanya juga tidak dimasukkan.";
const TOC_HEAD: string = "Rak";
const BACK: Nav[] = [];
const HELP_TXT: string = "Cara pakai: buka salah satu rak di bawah. Di tiap rak ada pencarian, filter terjemahan Inggris, durasi, dan tahun rilis, serta pilihan urutan. Gulir ke bawah dan judul berikutnya muncul sendiri. Ketuk sampul untuk melihat judul Jepang, pengembang, tanggal rilis, durasi, rating, platform, bahasa, tag, deskripsi asli dari VNDB, dan tombol Buka di VNDB ↗. Sampul bertanda NSFW diburamkan; ketuk sampul itu untuk melihatnya.";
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
