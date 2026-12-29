import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 32";
const SUMMARY = "Rak 32 (Season 4): Manga #4.279–#4.415 · 137 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 32";
const SUB = "Season 4 · Manga #4.279–#4.415 · 137 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s4","title":"← Season 4 · Rak 25–32","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false},{"key":"m25","title":"Rak 25","sub":"#3.313–#3.450 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a93fae27-2e0f-4263-97a2-ed5e14dc561e","current":false},{"key":"m26","title":"Rak 26","sub":"#3.451–#3.588 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4808fafd-78f7-4f78-9ce9-6b4dcdeada97","current":false},{"key":"m27","title":"Rak 27","sub":"#3.589–#3.726 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4b2260b1-8760-492d-b0aa-842ae0c678c7","current":false},{"key":"m28","title":"Rak 28","sub":"#3.727–#3.864 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5296931e-fb3e-4180-b929-cb601dd7e7ed","current":false},{"key":"m29","title":"Rak 29","sub":"#3.865–#4.002 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d7ea7045-b497-4cd1-9004-f82c1f004a14","current":false},{"key":"m30","title":"Rak 30","sub":"#4.003–#4.140 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/87ed2e64-5024-4428-9de1-32283e7e8edd","current":false},{"key":"m31","title":"Rak 31","sub":"#4.141–#4.278 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/12730282-144a-45ce-8a3a-0d01efae7272","current":false},{"key":"m32","title":"Rak 32","sub":"#4.279–#4.415 · 137 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d7f6605-75c5-4ee7-a850-24bb5dd0807c","current":true}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["She and the Shinigam","Kuromasa Shisei",0,1,1,6.8,15,"6.30.22","A shinigami professes her love to another. What will become of these two?","Kanojo to Shinigami; 彼女と死神",2540,0,"../assets/db85de5fa1be1a75e2b3d193.webp","https://www.mangago.me/read-manga/she_and_the_shinigam/",4279],["Non and Su","Watagiri Saya",0,0,5,9.1,40,"0.2.6","","A Day Off for Useless Adults; Drowning in Love; Energy; New Year; ダメな大人たちの休日; 元気; 愛に溺れる",2543,0,"../assets/1406009b119c8b41c36554e1.webp","https://www.mangago.me/read-manga/non_and_su/",4280],["Mahou Shoujo Lyrical Nanoha - Let Me Sleep Near You (Doujinshi)","Shinanoya (pixiv Id 1704246)",1,1,1,9.1,13,"6","A pixiv doujinshi about Fate and Vivio watching their house while Nanoha is away.","Magical Girl Lyrical Nanoha dj - Let Me Sleep Near You; Mahou Shoujo Lyrical Nanoha dj - Let Me Sleep Near You",2544,0,"../assets/f0dd6ed03111cac36cdc72cc.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_let_me_sleep_near_you_doujinshi/",4281],["Look at O or","Softcream Shop",1,1,1,8.6,52,"6.20.5","","",2547,0,"../assets/a48b1957e024f4925296f236.webp","https://www.mangago.me/read-manga/look_at_o_or/",4282],["Yuriyon","Ayano Ayano",0,1,1,8.4,51,"6","4 page yuri comic","百合よん",2549,0,"../assets/7abfd71db28918277844f8b5.webp","https://www.mangago.me/read-manga/yuriyon/",4283],["Lost Girl","TAAMO",0,1,1,7.5,32,"1.3.16.6","\"Two high-school girls have an obvious attraction to each other, but one struggles with returning those feelings due to how others react to the possibility of them being together.\"","Lost Girls",2550,0,"../assets/ee6cfadf9551cd90a558025e.webp","https://www.mangago.me/read-manga/lost_girl/",4284],["Your Fascination, My Fear","Kuzushiro",1,1,2,8.6,155,"1.6.30.2.24.18.3.22","Ageha has always been a timid girl, but ever since she met Kagari—a strange student whom no one else seems to see—things have started to get worse. While her classmates treat her like she’s disturbed for talking to herself, Kagari stays by her side, protecting her and telling her over and over again how much she loves her. However, what Kagari understands as “love” is far from human, and little by little, Ageha begins to lose the ability to distinguish between the people and the strange creatures surrounding her.","Kowaku no Kowai no; こわくのこわいの",2551,0,"../assets/e92b8ece70df0d469ca3be98.webp","https://www.mangago.me/read-manga/your_fascination_my_fear/",4285],["The Flower That Blooms on the Grave","Manjjo (만쪼)",0,1,1,9.1,45,"6.1.2","While the government bans further android research, Maya, an android built by two scientists, is hired as a maid at a mansion sitting on top of a hill, home to the mysterious Miss Elysia...","무덤에 피는 꽃",2553,0,"../assets/b660c0ec7f0319cb1101581d.webp","https://www.mangago.me/read-manga/the_flower_that_blooms_on_the_grave/",4286],["Touhou dj - Pedoria Kakeru","Tidak diketahui",0,0,2,6.0,4,"20.6","Part 1:\nYukari X Remilia\nPart 2: PM/08:00\nFlandre tasks Sakuya to do something mischievous to Remilia..in an attempt to play matchmaker?!\nPart 3: PM/11:30\nFlandre finds a cat and wants to keep it.\nPart 4: AM/--:--\nSakuya gets drunk from Remilia's lips..","",2554,0,"../assets/f089198e2f05a32562562e50.webp","https://www.mangago.me/read-manga/touhou_dj_pedoria_kakeru/",4287],["Limited-time Friend","Fukasaku Emi",1,1,1,8.6,31,"30.6","","",2555,0,"../assets/17d0644b3b560c8af8d5d806.webp","https://www.mangago.me/read-manga/limited_time_friend/",4288],["Father’s Legacy","Kim Jong Geon",0,0,2,9.2,46,"6.8.2.7","","파더스 라스트 레거시",2556,0,"../assets/0d9479cb2cd8dff8948f3d98.webp","https://www.mangago.me/read-manga/father_s_legacy/",4289],["Witches' Sabbath","Douman Seiman",1,1,1,8.0,78,"2.22.6","A lesbian couple visits a love hotel. For what purpose?","Witch of Sabbath",2557,0,"../assets/3bd0aaa36c7ace3ff3eb7000.webp","https://www.mangago.me/read-manga/witches_sabbath/",4290],["Ikenai Hito Christmas","Unknown",0,1,1,8.3,41,"6","","",2558,0,"../assets/cb9d73b8060d64f229695ea9.webp","https://www.mangago.me/read-manga/ikenai_hito_christmas/",4291],["Voice First, Face Second, Hollyhock","Yodokawa",0,0,2,8.8,25,"6.1","Cram school teacher Kataoka Aoi was born with a beautiful face. From an early age, she always garnered the affection of everyone around her, yet the countless dramas it caused made her desire a quiet, modest life instead.\nOne day, she (reluctantly) accepts the principal’s request to act in their school’s commercial. But it quickly goes viral, resulting in her becoming popular inside and outside of the cram school, drawing attention wherever she goes.\nAmidst the attention, the well-known and quirky store clerk, Yamada, approaches her and then…","いちこえ、にふり、タチアオイ • Ichikoi, Nifuri, Tachiaoi",2559,0,"../assets/a4ca6ea29d2c104c59aad7c2.webp","https://www.mangago.me/read-manga/voice_first_face_second_hollyhock/",4292],["Touhou - Oyasumi Komeiji. (Doujinshi)","Kumada",1,1,1,7.4,7,"20.6","","Touhou dj - Oyasumi Komeiji",2560,0,"../assets/eb3e94ba355b4c27ab986d1f.webp","https://www.mangago.me/read-manga/touhou_oyasumi_komeiji_doujinshi/",4293],["Aikatsu! Dj - Lunch Break","Gobou",1,1,1,7.6,45,"6.20","Pairing: Ichigo x Aoi","",2561,0,"../assets/af165656304e4bbec2ec4f85.webp","https://www.mangago.me/read-manga/aikatsu_dj_lunch_break/",4294],["It's OK / Embarrassing!","Uchimura Kaname",0,1,2,8.8,34,"6.30.3","The thought of going on a field trip and taking a bath togther with Ricchan makes Fuuchan a mess.","Hazukashii; 恥かしい!",2562,0,"../assets/1f0703221f10d4279bfefc76.webp","https://www.mangago.me/read-manga/it_s_ok_embarrassing/",4295],["The Idolm@ster Dj - Love Times Four","Ume (aprico*)",1,1,1,8.0,5,"0.6.20","Natsuki x Riina\nRina x Takumi","",2563,0,"../assets/a4df33b62078557e3e6825ec.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_love_times_four/",4296],["Touhou Project Dj - Aromatic","White Jam (p-suke)",1,1,1,7.2,5,"20.6","Pairing: Reimu x Yukari","",2564,0,"../assets/f72c0417fb52a6a343647dda.webp","https://www.mangago.me/read-manga/touhou_project_dj_aromatic/",4297],["Tamamushi Survey","Tamamushi",0,0,6,8.6,28,"6","","anketo yuri manga; アンケート百合漫画",2565,0,"../assets/751ac924279e382ef2064239.webp","https://www.mangago.me/read-manga/tamamushi_survey/",4298],["Senpai ga Nemu Chatta","Fuyuri",0,1,1,6.7,41,"6.30","Lewd Junior.\n[url=https://twitter.com/fuyurisu]Author's Twitter[/url]","先輩が寝ちゃった。",2566,0,"../assets/cf0ff56d6a6e4e8f92f86840.webp","https://www.mangago.me/read-manga/senpai_ga_nemu_chatta/",4299],["YuruYuri - Triangle (Doujinshi)","Upa Goya (Circle), Endori",1,1,1,6.8,8,"0.20.6","","",2568,0,"../assets/2ad9f1b926240e005d5a9de2.webp","https://www.mangago.me/read-manga/yuruyuri_triangle_doujinshi/",4300],["Touhou Project Dj - Drinking From The Heart","Atoki, Pokka",1,1,1,8.3,8,"20.6","Parsee x Yuugi\nReimu x Satori","",2569,0,"../assets/d4188fd50920e4678aa529a9.webp","https://www.mangago.me/read-manga/touhou_project_dj_drinking_from_the_heart/",4301],["Making Progress on Yuri Before the Deadline","Hirasaka Yomi, Suzuki Manatsu",0,1,1,7.6,22,"21.6.19.0.2","For certain reasons, Ayu Shirakawa left the countryside and set off on a trip for Tokyo. There, her cousin Miyako Shirakawa introduced her to the popular author, Hikari Kairou, and it was decided that she would work for her as both her caretaker, and as a warden. This is just the ordinary love story about how a lonely person became not alone.","Shimekiri Mae niwa Yuri ga Hakadoru • 〆切前には百合が捗る",2573,0,"../assets/ef0e30a21dbb928e889c4247.webp","https://www.mangago.me/read-manga/making_progress_on_yuri_before_the_deadline/",4302],["Sonohanabira Yuna X Nanami Pillow Talker","Brueldratia",1,1,1,6.8,15,"30.6","","",2574,0,"../assets/70f606db4192e089b4a3f8e9.webp","https://www.mangago.me/read-manga/sonohanabira_yuna_x_nanami_pillow_talker/",4303],["Shutting a Loudmouthed Friend Up","Mochi Au Lait",1,1,1,7.2,54,"30.3.6","","",2575,0,"../assets/9141ca3c26af0d86388d62af.webp","https://www.mangago.me/read-manga/shutting_a_loudmouthed_friend_up/",4304],["A cool beauty's one sided love with a dense woman","Tsuruse",1,1,1,8.4,82,"6.30.2.5","[url=https://twitter.com/tsuruse852][img]https://i.imgur.com/dQCXZkU.png[/img] Mangaka's Twitter[/url]","かっこいい女が鈍感でテキトーな女に一方的に惚れてるだけの話",2576,0,"../assets/385afe8363155d4d998724f5.webp","https://www.mangago.me/read-manga/a_cool_beauty_s_one_sided_love_with_a_dense_woman/",4305],["Tonight's Kouhai","U-non",0,1,1,5.8,25,"19.30.2.6","A kouhai finally manages to confess to her senpai after a night of drinking. He responds to her feelings.","猪突猛進な後輩ちゃんとサシ呑み",2577,0,"../assets/251857d5b270e612b2dc6a7b.webp","https://www.mangago.me/read-manga/tonight_s_kouhai/",4306],["Story of a Girl Who Likes Fortune Telling","Kosuzume",0,1,1,9.1,96,"6.30.3.5","","占い好きな女の子の話",2578,0,"../assets/10b3f131d967e4859aaf9683.webp","https://www.mangago.me/read-manga/story_of_a_girl_who_likes_fortune_telling/",4307],["Luna Luna (kanarashi Works)","Kanarashi Works (kanarashi)",1,1,1,7.6,24,"30.6","","",2579,0,"../assets/f1d448ef3b502df1768c0717.webp","https://www.mangago.me/read-manga/luna_luna_kanarashi_works/",4308],["K-ON! - Next to You","Gensokigou",1,1,1,7.8,18,"30.2.6.3","","あなたの隣",2580,0,"../assets/1721eb70625ca2c305948d74.webp","https://www.mangago.me/read-manga/k_on_next_to_you/",4309],["Touhou Project dj - Naiteru Marisa o Dashimetai (Doujinshi)","Custom Size, Custom Size Sakurai Makoto",1,1,1,8.0,4,"20.6","Custom Size’s Marisa-bullying continues in this work as well, with some interesting consequences.","Touhou Project dj - I Want to Hug Crying Marisa; 東方Project dj - 泣いてる魔理沙を抱しめたい",2581,0,"../assets/494961f147512acc3f1e2fe0.webp","https://www.mangago.me/read-manga/touhou_project_dj_naiteru_marisa_o_dashimetai_doujinshi/",4310],["Aikatsu! Dj - Tsubasa Ni Jet","Codeyamada, Yamagirl",1,1,1,8.3,6,"20.6","","Aikatsu! dj - Tsubasa ni Jetto",2583,0,"../assets/72bc4bce180292a7ed0605dd.webp","https://www.mangago.me/read-manga/aikatsu_dj_tsubasa_ni_jet/",4311],["Hidamari Sketch - Palette Star (Doujinshi)","StarDust Cradle (Circle)",1,1,1,8.7,9,"20.19.6","","Hidamari Sketch dj - Palette Star",2585,0,"../assets/27e1a35428b3b0a7cff20fa9.webp","https://www.mangago.me/read-manga/hidamari_sketch_palette_star_doujinshi/",4312],["Transparent Lie","Hwan-rak",0,1,1,9.2,59,"10.6.2.1","There’s a long-standing legend about the “Transparent Stone.” People used to believe that if you confessed your feelings while giving jewelry made from that stone, a truthful, unwavering love would come true.","투명한 거짓말",2586,0,"../assets/f714e98d9eb32a32c38d87b2.webp","https://www.mangago.me/read-manga/transparent_lie/",4313],["Morgan Misadventures in Camelot","Xiaobei",0,1,1,9.2,70,"6.20","Pairing: Lion King x Morgan Le Fay","",2588,0,"../assets/1d3ccd787da60bbcaef08c45.webp","https://www.mangago.me/read-manga/morgan_misadventures_in_camelot/",4314],["Kantai Collection Dj - Precious Resort","Unknown",1,1,1,8.3,14,"20.30.6","","",2589,0,"../assets/a6bf06adc287b59178f25f6e.webp","https://www.mangago.me/read-manga/kantai_collection_dj_precious_resort/",4315],["Kantai Collection -KanColle- Everyone under the same sky (Doujinshi)","Koniro No Kidou (Circle)",0,0,4,8.4,5,"20.25.6","'The feeling after reading through these girls' pain is not something that can be healed no matter how long one stays in the dock.'\n'The aircraft carriers are strong, noble, beautiful and lastly, sorrowful.'","Kantai Collection - KanColle dj - Everyone under the same sky",2590,0,"../assets/02c738c6117c41b70147fee3.webp","https://www.mangago.me/read-manga/kantai_collection_kancolle_everyone_under_the_same_sky_doujinshi/",4316],["Tora to Hachidori","Yodokawa, Mb",0,0,2,7.6,14,"21.6.0.1","Sporting an exhausted expression and a T-shirt with a large tiger printed on it, Matsuri Kitou’s taste in fashion is like a school delinquent. Unexpectedly, she soon finds herself working at one of the centers of fashion in Shibuya, a clothing store named omne. Supervised by MB, a fashion blogger who knows the ins-and-outs of the industry, this story all about life working in a clothing store begins!","トラとハチドリ",2591,0,"../assets/c6569a76eb4057db995e84c8.webp","https://www.mangago.me/read-manga/tora_to_hachidori_tiger_hummingbird/",4317],["The Idolm@ster Dj - Shouko To Machiko No Are Na Matome","Chimere/marie (ugetsu)",0,1,1,7.6,5,"20.30.6","Pairing: Syoko x Sachiko","しょうことさちこのアレなまとめ; The Idolm@ster dj - Queer Tales of Syoko and Sachiko; The Idolm@ster dj - Syoko to Machiko no Are na Matome",2595,0,"../assets/55c72012269a5051ee4546ab.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_shouko_to_machiko_no_are_na_matome/",4318],["Oshiegoto - The Doujin Writer Teacher and the Genius Gal","Tomisa",0,1,1,9.3,27,"16.6.1.2.3","A female art teacher who creates doujinshi meets a high school student gyaru who is a talented artist.\n(Source: MangaUpdates)","Oshiegoto - Doujin Kyoushi to Tensai Gal •おしえごと 同人教師と天才ギャル •",2596,0,"../assets/60ed6b5d4fbdff84076159df.webp","https://www.mangago.me/read-manga/oshiegoto_the_doujin_writer_teacher_and_the_genius_gal/",4319],["The Idolm@ster Dj - Circle In Circle","Yoga Dojo (marushin)",1,1,1,8.9,7,"20.6","","",2599,0,"../assets/8ee0822659244b0f49e8c33f.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_circle_in_circle/",4320],["Love Live! Dj - The Story Of Non-tan And Halloween","Izumi Kirifu",1,1,1,9.6,5,"20.6","","",2601,0,"../assets/5acb85e0a6ed7ffbfd6b0fb8.webp","https://www.mangago.me/read-manga/love_live_dj_the_story_of_non_tan_and_halloween/",4321],["Living Together: On the Bed","Makoto Fujisawa",1,1,1,7.3,24,"6.30","Yoshino and Noriko have been going out for 7 years and have lived together for 3 years. One night, Yoshino lays on the bed and wonders why she and Noriko are living together. Noriko is happy to answer.","",2605,0,"../assets/b2d04f4cc72d247e761ea705.webp","https://www.mangago.me/read-manga/living_together_on_the_bed/",4322],["Yuru Yuri - Misokagoto (Doujinshi)","Piyo",0,1,1,7.5,4,"20.3.6","","",2606,0,"../assets/6e284a6b6c80805f91f6f857.webp","https://www.mangago.me/read-manga/yuru_yuri_misokagoto_doujinshi/",4323],["A High School Girl Borrows an Erotic Book By Accident","Noyama",0,1,1,8.1,47,"6.19.3","https://www.pixiv.net/en/artworks/85564332","JK ga Eachigatte Erohon o Kariru Hanashi; JKが間違ってエロ本を借りる話",2607,0,"../assets/3b7c9a63381a66a21d816479.webp","https://www.mangago.me/read-manga/a_high_school_girl_borrows_an_erotic_book_by_accident/",4324],["Aikatsu! - Kanojo to Pancake o Taberu 100 no Houhou (Doujinshi)","Hoshi Bubble Rumi",0,0,2,5.6,14,"20.5.6","A hundred ways to eat pancakes with her tells the story of Aoi preparing for upcoming romantic comedy drama, but she has never tried dating before. In order to put up a good performance, Aoi asked Ran for help. From a simple date as practice turned into something very awkward for the two.","A Hundred Ways to Eat Pancakes With Her",2608,0,"../assets/a2025b68504af40902b4a72c.webp","https://www.mangago.me/read-manga/aikatsu_kanojo_to_pancake_o_taberu_100_no_houhou_doujinshi/",4325],["Touhou Project Dj - Beautifully Scarlet Trick Or Treat!","Millet Soup",1,1,1,8.4,5,"0.20.6","Halloween","",2609,0,"../assets/6daffcf04b6f13cd07322916.webp","https://www.mangago.me/read-manga/touhou_project_dj_beautifully_scarlet_trick_or_treat/",4326],["Arisa is Obsessed With Arisa","Johan",1,1,1,8.5,68,"6","Creator's Pixiv Creator's Twitter","Arisa ni Shūchaku suru Arisa; Arisa terobsesi dengan Arisa; アリサに執着するアリサ",2610,0,"../assets/5f484a12dc5fb913f62e4216.webp","https://www.mangago.me/read-manga/arisa_is_obsessed_with_arisa/",4327],["Cattleya Heights","Ooi Mariko",0,0,2,5.4,10,"0.6","","From Lililicious:; In this Christmas-themed chapter of Cattleya Heights, a 4-panel strip by Ooi Mariko, the characters go skiing.",2611,0,"../assets/227eb5e13fe051b0e9143056.webp","https://www.mangago.me/read-manga/cattleya_heights/",4328],["The Magical Girl Next Door","Hino Arashi",0,1,1,8.4,48,"6.0.30","Oneshot from Yuri Hime 101.","",2612,0,"../assets/e1b465d660dd76d5f1624e11.webp","https://www.mangago.me/read-manga/the_magical_girl_next_door/",4329],["Huaqing Afterglow","Li Lan-sheng",1,1,1,6.3,19,"19.9.6.30","A story about Yan Gui-fei, a beautiful woman from Chinese history.","",2613,0,"../assets/5e560691f39206ccaa07e897.webp","https://www.mangago.me/read-manga/huaqing_afterglow/",4330],["Heart-Pounding Dive!!","Chika (ちか)",1,1,1,7.8,30,"2.6.5","","ときめき・DIVE!!",2614,0,"../assets/906419c85c52ca2dfea26fdc.webp","https://www.mangago.me/read-manga/heart_pounding_dive/",4331],["The Idolm@ster - Cinderella Girls Dj - Ninomiya Asuka Yearns For Shirasaka Koume","Necktie-ya (mizumi)",1,1,1,7.6,10,"20.30.6","Pairing: Asuka x Koume\nAsuka ponders this vast world and the people in it, and where she stands as an outsider. Koume’s just super thirsty for the ironic chuuni girl.","",2616,0,"../assets/13f34cfe89452074c9c1328d.webp","https://www.mangago.me/read-manga/the_idolm_ster_cinderella_girls_dj_ninomiya_asuka_yearns_for_shirasaka_koume/",4332],["The Sweetness of Bread is the Taste of Love","Mogirokku",1,1,1,8.4,65,"3.6.30","No description.","",2617,0,"../assets/ebed9d76c9bb00a1ea3b69a5.webp","https://www.mangago.me/read-manga/the_sweetness_of_bread_is_the_taste_of_love/",4333],["Gap no Arujoshi 2 Nin Ga Yuri","Shanimuni",1,1,1,8.9,165,"2.3.6","The series follows the sweet, lighthearted, and comedic daily life of two young women who are deeply in love and completely open with one another. The story focuses heavily on their mutual affection, humorous misunderstandings, and the charming quirks of their romantic relationship.","A Yuri Story About the Gap Between Two Girlsギャップのある女子2人が百合な話",2618,0,"../assets/c2c809635010346d5fdee9a0.webp","https://www.mangago.me/read-manga/gap_no_arujoshi_2_nin_ga_yuri/",4334],["Story of a Girl Who Was Called a Devil","Kirihara Izumi",0,1,1,8.1,34,"6.30.3","","",2619,0,"../assets/184f7da3f832a22711c73fbd.webp","https://www.mangago.me/read-manga/story_of_a_girl_who_was_called_a_devil/",4335],["Dokidoki! Precure Dj - Love Kiss Rouge","Unknown",1,1,1,8.7,12,"0.20.30.6","","",2622,0,"../assets/4c854f3115ba63be3f3704f6.webp","https://www.mangago.me/read-manga/dokidoki_precure_dj_love_kiss_rouge/",4336],["Touhou - Moko ni Mero Mero (Doujinshi)","Atmosphere",1,1,1,8.2,11,"20.2.6","","Touhou dj - Burning for Moko; Touhou dj - Moko ni Mero Mero",2623,0,"../assets/2d4601c73f46524d35961e2d.webp","https://www.mangago.me/read-manga/touhou_moko_ni_mero_mero_doujinshi/",4337],["Pastry Manager and the Part-timer","Aoaji Saio",1,1,1,8.5,46,"20.6.30","No Description.","",2624,0,"../assets/6d3357aefced906837a16669.webp","https://www.mangago.me/read-manga/pastry_manager_and_the_part_timer/",4338],["Mahou Shoujo Madoka★Magica - Sayaka 120% (Doujinshi)","Yawaragi Bin (Circle), Momoya Chika",1,1,1,6.0,4,"0.20.6","","",2626,0,"../assets/62644597ef080d61cb713956.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_sayaka_120_doujinshi/",4339],["Kawaii Onna no Ko to Tonari ni Natta Yuri","Hachiko",1,1,1,8.5,73,"30.6.3","","",2627,0,"../assets/71846e4f54f607069b084965.webp","https://www.mangago.me/read-manga/kawaii_onna_no_ko_to_tonari_ni_natta_yuri/",4340],["Swallows by the Riverbank","Sisio",1,1,2,8.9,114,"25.1.9.6.30","Amidst the turbulent times of 1920s Shanghai, Shion, a student engrossed in reading the newspaper, is approached by a woman. Her name is Shiulang, the wife of a military commander; she asks the well-educated Shion to write a letter on her behalf.\nThrough exchanged words, the two are drawn to each other despite occasional clashes. Yet, a reality that promises no future together and inevitable changes of the times painfully tears their feelings apart.","Kouhan no En'en; 江畔ノ燕々; Bên Bờ Sông Có Bầy Chim Én",2630,0,"../assets/36c603f43ea1e5d4db49ca1a.webp","https://www.mangago.me/read-manga/swallows_by_the_riverbank/",4341],["Slow Start dj: EnamiTokura","Nattsun",1,1,1,8.7,20,"6.30.20","No Description.","",2631,0,"../assets/b9779e8360f0401f4ac228dc.webp","https://www.mangago.me/read-manga/slow_start_dj_enamitokura/",4342],["Aikatsu! Dj - Maybe We Haven't Had Our First Kiss Yet","Codeyamada",1,1,1,8.6,10,"20.6","Aoi x Ichigo","",2633,0,"../assets/be83d3dece8b55ed43a1f805.webp","https://www.mangago.me/read-manga/aikatsu_dj_maybe_we_haven_t_had_our_first_kiss_yet/",4343],["You Can't Quit the Company in The Heat Cycle","Team Gaji",0,1,1,9.6,79,"6.7.1.2","","[웅!니가좋아 단편선] 히트사이클엔 퇴사가 안 돼요",2635,0,"../assets/126738bd60f1274642319bff.webp","https://www.mangago.me/read-manga/you_can_039_t_quit_the_company_in_the_heat_cycle/",4344],["Dokidoki! Precure Dj - The First Note","Riko Solala",1,1,1,7.8,8,"20.6","Makoto x Mana","",2636,0,"../assets/ff68f08295777fd083341c63.webp","https://www.mangago.me/read-manga/dokidoki_precure_dj_the_first_note/",4345],["Saki - Sketch With A Calligraphy Pen (Doujinshi)","Tokumi Yuiko",1,1,1,8.5,16,"20.6","A short Saki pixiv doujinshi.","Saki dj - Sketch With A Calligraphy Pen",2637,0,"../assets/23cc11230cc50e1ba9ca9bd5.webp","https://www.mangago.me/read-manga/saki_sketch_with_a_calligraphy_pen_doujinshi/",4346],["Goodbye Sleeping Beauty","Yatosaki Haru",1,1,1,8.5,63,"2.6.3","","さよなら眠り姫",2638,0,"../assets/3aa10554b328b17ccbba9a4c.webp","https://www.mangago.me/read-manga/goodbye_sleeping_beauty/",4347],["Lily-Born ♡ Espoir","なおいまい",0,1,1,7.5,17,"14.16.6","My (emotional) lifespan has only one year left!\nBefore it’s over, I’ll create…\nthe ultimate “Yuri Sketchbook”!\nKokoro is set for an arranged marriage after graduating high school.\nTo her, such a marriage feels no different from “death.”\nFor the sake of healing in her afterlife,\nshe indulges in all kinds of yuri fantasies…\nThis is a story about a girl who works hard for the girls she loves ?","Lily-Born ♡ Espoir; ゆりでなる♡えすぽわーる; yuri de naru ♡ esupowaru",2639,0,"../assets/3adc7586a577d6cf9a393b49.webp","https://www.mangago.me/read-manga/lily_born_espoir/",4348],["New Game! Dj - Yagami-san And Tooyama-san","Yunky",1,1,1,7.7,14,"20.6","Pairing: Kou x Rin","",2640,0,"../assets/1c6740689eb92dce9414fff1.webp","https://www.mangago.me/read-manga/new_game_dj_yagami_san_and_tooyama_san/",4349],["Touhou Project Dj - The Warmth In The Middle Of The Night","N/a",0,1,1,8.0,4,"20.6","","",2641,0,"../assets/e20ba23fdb5496d58f393d8b.webp","https://www.mangago.me/read-manga/touhou_project_dj_the_warmth_in_the_middle_of_the_night/",4350],["Tousaku Shoujo Shoukougun Dj - My Eyeballs Told Me To Dedicate Everything I Have To You","Shimazaki",1,0,2,6.3,8,"20.6","","",2642,0,"../assets/7a6ea8c4548891b2146c0fef.webp","https://www.mangago.me/read-manga/tousaku_shoujo_shoukougun_dj_my_eyeballs_told_me_to_dedicate_everything_i_have_to_you/",4351],["It's Not My Fault That I'm Not Popular! dj: I'll Lose My Umbrella","Kosu",1,1,1,8.6,19,"0.20.6.30","Sequel to “Since I’m Not Popular, The rainy Season Will Throw Things Out of Order”. Tomoko lost her umbrella again, and Yuri, Hina, and Emiri fight over who gets to escort her home in the rain again. But now their argument evolves to who would take care of Tomoko if she caught a cold from the rain.\nFeatures a bonus omake with Emiri taking Tomoko home!","",2643,0,"../assets/d712a8d6ff383b9f81f68ed6.webp","https://www.mangago.me/read-manga/it_s_not_my_fault_that_i_m_not_popular_dj_i_ll_lose_my_umbrella/",4352],["Love Live! Sunshine!! dj: You and Chika’s Autumn","Kanbayashi Makoto",1,1,1,8.5,26,"0.20.6.30","","",2644,0,"../assets/dd3d10d8dfabd2948fa7664d.webp","https://www.mangago.me/read-manga/love_live_sunshine_dj_you_and_chika_s_autumn/",4353],["Let's Kiss Once Just For Fun","Hashimoto Kurara",0,1,1,9.1,78,"20.6.3","","",2646,0,"../assets/865c94697d4e569ae3fce7dc.webp","https://www.mangago.me/read-manga/let_s_kiss_once_just_for_fun/",4354],["Ririka and Chihiro's Exciting Life","Momo Otokuni",1,1,1,6.2,10,"0.6","A series of 4-panel manga strips about the humorous things that happen in the lives of two lesbians, Ririka and Chihiro. [B-U M]","",2647,0,"../assets/1d629e3d2b2a5ea379b5efaa.webp","https://www.mangago.me/read-manga/ririka_and_chihiro_s_exciting_life/",4355],["Touhou - Smiling Kokoro Education (doujinshi) [duplicate]","Matsuriuta",0,1,1,8.7,3,"0.20.12.6","duplicate of http://www.mangago.me/read-manga/touhou-smiling-kokoro-education-doujinshi/","微笑みのココロエデュケーション; 미소 짓는 코코로 에듀케이션; Hohoemi no Kokoro Education",2649,0,"../assets/c17969cb7dee4403796b120d.webp","https://www.mangago.me/read-manga/touhou_smiling_kokoro_education_doujinshi_duplicate/",4356],["Starlight Melody","Fuki",1,1,1,8.1,47,"2.6.5","","スターライト メロディ",2650,0,"../assets/70276dc015ab9c6578ca9f4d.webp","https://www.mangago.me/read-manga/starlight_melody/",4357],["Touhou - Maiden Heart, Love Heart -PRESENT- (Doujinshi)","Tail Concerto Temporary (Circle)",1,1,2,5.5,4,"20.6","","Touhou dj - Maiden Heart, Love Heart -PRESENT-",2651,0,"../assets/65337ddd83fca0b6e0e37c7a.webp","https://www.mangago.me/read-manga/touhou_maiden_heart_love_heart_present_doujinshi/",4358],["It's Not My Fault That I'm Not Popular! dj: A YuriMoko Manga Where I Just Wanted Mokocchi to Grope Yuri-chan's Chest","Yatsuo",1,1,1,6.8,18,"20.6.30","Tomoko falls against Yuri and gropes her chest. Ever since, Yuri keeps thinking about it, wondering who Tomoko will grope next.","",2652,0,"../assets/18580d55c9e7e572ed4cc455.webp","https://www.mangago.me/read-manga/it_s_not_my_fault_that_i_m_not_popular_dj_a_yurimoko_manga_where_i_just_wanted_mokocchi_to_grope_yuri_chan_s_chest/",4359],["A Story About a Girl Who Gets a Chocolate From Onee-sama","Anpontan",0,1,1,7.5,47,"6.30","Happy Halloween Onee-sama.\n*slow poke*","Oneesama kara choko o morau on'nanoko no hanashi; お姉さまからチョコをもらう女の子の話",2653,0,"../assets/cd741c5ffb090b4c3c5b8c3e.webp","https://www.mangago.me/read-manga/a_story_about_a_girl_who_gets_a_chocolate_from_onee_sama/",4360],["Batting Range","Kawai Rou",1,1,1,8.1,56,"30.2.0.6","","",2654,0,"../assets/eb708365dc1bfa2b16a74490.webp","https://www.mangago.me/read-manga/batting_range/",4361],["A Story Of Getting Masturbation Support From An Expressionless Older Woman","Suzuki Senpai",1,0,2,9.4,197,"6.8","Masturbation just isn't doing it anymore for Ms Koyanagi, age 21. Lured in by an ad she saw while in the throes of self pleasure, offering \"Masturbation Support\", Koyanagi throws caution to the wind and requests their services. Before long, the expressionless Miss Kusunoki is standing outside her door... And she's exactly her type.\nAfter a rather embarrassing counselling session, the \"Masturbation Support\" service begins in earnest. Therein, Kusunoki sets about teaching Koyanagi all sorts of pleasure she'd never have felt on her own...\nA popular manga artist who is overprotective and worried × a mischievous, broke cosplaying boy...\nTheir secrets deepen as their relationship becomes more chaotic and lovey-dovey!!","Muhyoujou Onee-san ni Onanie Support Shite moratta Hanashi. ,; 無表情お姉さんにオナニーサポートしてもらった話。",2657,0,"../assets/a2be8e94f2043e89734bfc60.webp","https://www.mangago.me/read-manga/muhyoujou_onee_san_ni_onanie_support_shite_moratta_hanashi_2/",4362],["Hoshi and Yozora","Aoi Sora",1,0,2,9.3,55,"3.6","","星と夜空",2658,0,"../assets/86016b2d9fbeca384c0b902f.webp","https://www.mangago.me/read-manga/hoshi_and_yozora/",4363],["Kindred Spirits On The Roof Dj - Recipes For Two","Peg",1,1,1,7.5,16,"20.6","Matsuri x Miyu","",2659,0,"../assets/10debe1d311a58a726f4dbee.webp","https://www.mangago.me/read-manga/kindred_spirits_on_the_roof_dj_recipes_for_two/",4364],["Futari no Kyori no Hakari kata","Mikanuji",0,0,2,9.2,64,"6.1","The only thing a factory worker in the middle of nowhere looks forward to is seeing her tall, stunning junior at work. But she’s shy around people, so she can never bring herself to talk to her…\nJust watching her from afar was enough. She was happy simply being able to admire her.\nBut one day, when she glances back on her way home, there’s her junior, standing right behind her!?\nAnd now her junior’s saying she’s going to spend the night at her place!?\n…Is this actually happening to me?","How To Measure The Distance Between Us",2661,0,"../assets/3102bc533ba69b917f7b120d.webp","https://www.mangago.me/read-manga/futari_no_kyori_no_hakari_kata/",4365],["Drowning in Love","Sayamendo",1,1,1,8.0,55,"30.0.2.6","","愛に溺れる",2663,0,"../assets/1406009b119c8b41c36554e1.webp","https://www.mangago.me/read-manga/drowning_in_love/",4366],["A Yuri Story Between Goddesses","Daruma Kaeru",1,1,1,8.5,55,"6.0.30.22","[url=https://www.pixiv.net/member.php?id=1245749][img]https://i.imgur.com/oiVINmy.png[/img] Author’s Pixiv[/url]\n[url=https://twitter.com/DarumaKaeru][img]https://i.imgur.com/dQCXZkU.png[/img] Author’s Twitter[/url]","hima wo moteamashita kamigami tachi no yuri; 暇をもて余した神々たちの百合",2664,0,"../assets/48c6bce7ed5ce5155fb5d80d.webp","https://www.mangago.me/read-manga/a_yuri_story_between_goddesses/",4367],["The Two of Us Are KonaMilk","Kawashita Rokkaku",0,1,1,9.3,62,"6.0.3","","Futari wa KonaMilk",2665,0,"../assets/aa2ace56d4430c6dd146f41e.webp","https://www.mangago.me/read-manga/the_two_of_us_are_konamilk/",4368],["Angel-chan In Love","U-temo",0,1,1,8.9,48,"6.0.30.22","","",2666,0,"../assets/c622ee14a6130d558af225ad.webp","https://www.mangago.me/read-manga/angel_chan_in_love/",4369],["I Know, Let's Go See a Movie!","Makoto Fujisawa",1,1,1,6.8,16,"6.30","After getting discount tickets, Ayame asks Shouko out to the movies. This is their date night at the movies.\n.","",2668,0,"../assets/0c985bd981aa8215d39a1beb.webp","https://www.mangago.me/read-manga/i_know_let_s_go_see_a_movie/",4370],["Mahou Shoujo Madoka★Magica - I Want To Kiss Miki Sayaka (Doujinshi)","DumP",1,1,1,7.4,7,"20.6","","Mahou Shoujo Madoka Magica dj - I Want To Kiss Miki Sayaka; Miki Sayaka ni Kiss ga Shitai; Puella Magi Madoka Magica dj - I Want To Kiss Miki Sayaka",2670,0,"../assets/b2feacfc7084105bc779005a.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_i_want_to_kiss_miki_sayaka_doujinshi/",4371],["Aikatsu! Dj - Aikatsu Friends Beat Punk","Radio Astronomy (sou)",1,1,1,7.5,8,"20.6","","アイカツフレンドビートパンク",2671,0,"../assets/8f1015f120b213b3ae74aead.webp","https://www.mangago.me/read-manga/aikatsu_dj_aikatsu_friends_beat_punk/",4372],["Can a gender-bent vampire and their cross-dresser thrall still properly transfer mana?","Manhuaren",0,0,6,6.4,17,"1.12.2.22.6.7","Can a gender-bent vampire and their cross-dresser thrall still properly transfer mana?","性转吸血鬼&男娘眷属还能好好补魔吗",2672,0,"../assets/b0d491c03129b0b3f3851b1a.webp","https://www.mangago.me/read-manga/can_a_gender_bent_vampire_and_their_cross_dresser_thrall_still_properly_transfer_mana/",4373],["14 Staging Blueprints","Kawashita Rokkaku",1,1,1,8.3,29,"30.6","","",2673,0,"../assets/899103ae70ea0bb78a727b50.webp","https://www.mangago.me/read-manga/14_manga_staging_blueprints/",4374],["Kamiina Botan, the Drunken Form is a Lily Flower","Hey 塀",0,0,2,8.5,20,"21.6.3","Kamiina Botan is a 20-year-old college student.\nAt the welcome party for the dorm she was assigned to, the dorm leader Ibuki gives her a highball to drink and she becomes tipsy, leading to her involvement with Ibuki from now on…\nA tipsy teasing girl's comedy!","Kamiina Botan, Yoeru Sugata wa Yuri no Hana • 上伊那ぼたん、酔へる姿は百合の花",2674,0,"../assets/f158996a52b570625c2db7e0.webp","https://www.mangago.me/read-manga/kamiina_botan_the_drunken_form_is_a_lily_flower/",4375],["Getsuyoubi no Soratobu Orange.","Afro",1,1,1,7.7,14,"6.3","Watermelons, orange-like alien teachers, and a dog named after fermented beans: these are the characters that show up in this lively and quirky world of Monday Flying Orange. Yoshino, the hyper one, will run till the end of the Earth. Tsuka-pon is the orange (?) professor. Natou is the dog. \"Senpai\" will usually be found sleeping or lost. Manaka loves animals and sports thick eyebrows. And last but not least: Nanami, a.k.a. Na-chan, will be found riding her bike to school. A cute and quirky world awaits for this lively cast!","Monday's Flying Orange.; 月曜日の空飛ぶオレンジ。",2675,0,"../assets/b0c70882921678fa9d9652ce.webp","https://www.mangago.me/read-manga/getsuyoubi_no_soratobu_orange/",4376],["A Day Off for Useless Adults","Sayamendo",1,1,1,8.2,52,"30.0.2.6","","ダメな大人たちの休日",2676,0,"../assets/580d5292262e7f8dfe9c2956.webp","https://www.mangago.me/read-manga/a_day_off_for_useless_adults/",4377],["Sumire-chan's Tears","Takahashi Mako",0,1,1,8.2,19,"6.30.3","Sumire-chan cries each time her heart is broken.","",2677,0,"../assets/72e20afd795d151d169b7aa0.webp","https://www.mangago.me/read-manga/sumire_chan_s_tears/",4378],["THE iDOLM@STER Cinderella Girls - Hannari Rock 'n' Roll (doujinshi)","Hebe",0,1,1,8.0,2,"20.6","THE iDOLM@STER Cinderella Girls doujin.","",2679,0,"../assets/78cb6fa1888f6948964264f6.webp","https://www.mangago.me/read-manga/the_idolmster_cinderella_girls_hannari_rock_n_roll_doujinshi/",4379],["A Story About an Amnesiac Lover and Her Family","Yuki05maguro",0,1,1,7.5,26,"6.30","https://twitter.com/yuki05maguro/status/1292516263088893952/","Kioku Sōshitsu ni Natta Koibito to Sono Kazoku no Hanashi; 記憶喪失になった恋人とその家族の話",2680,0,"../assets/2c73ae38044207b845b114a8.webp","https://www.mangago.me/read-manga/a_story_about_an_amnesiac_lover_and_her_family/",4380],["Fox and Hunter Yuri","Shiuriri",1,1,1,8.5,51,"6.30","[url=https://www.pixiv.net/member.php?id=2425495][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/shiuriri][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Kitsune to Ryoushi no Yuri; Rubah dan Pemburu; 狐と猟師の百合",2681,0,"../assets/169d0e6ecd4419156cba97be.webp","https://www.mangago.me/read-manga/fox_and_hunter_yuri/",4381],["Trade Your Wand For A Baton","Fukasaku Emi",1,1,1,7.0,8,"30.6","","",2682,0,"../assets/7c9506f51d2ded95643e37a7.webp","https://www.mangago.me/read-manga/trade_your_wand_for_a_baton/",4382],["Aikatsu! Dj - Mermaid Dream","Unknown",1,1,1,8.6,10,"20.2.6","","",2683,0,"../assets/937ec4b151c0a537a713a4cc.webp","https://www.mangago.me/read-manga/aikatsu_dj_mermaid_dream/",4383],["Saki - Endless Repeat (Doujinshi)","Kimino Tomonari",1,1,1,9.0,29,"20.6","A short Saki pixiv doujinshi.","Saki dj - Endless Repeat",2684,0,"../assets/51d221d7674b38a9256dbaf4.webp","https://www.mangago.me/read-manga/saki_endless_repeat_doujinshi/",4384],["The battle to win over a straight girl","Kuaikan Comics Team",0,1,1,9.5,44,"6.0.2","[Young Lady] x [Homebody][All-Around Healer] x [Troublesome DPS] A teammate you secretly admire in an online game turns out to be your roommate? Mutual testing, crazy flirting-let's see who figures it out first and who falls for it first!","",2685,0,"../assets/e7c0417bd56d0df9d3235280.webp","https://www.mangago.me/read-manga/the_battle_to_win_over_a_straight_girl/",4385],["My Best Friend Whom I Love Fell Completely in Love With My Vtuber Self","Hikawa Shou",0,0,2,9.4,21,"6.0","Manga artist Oshiga Sukoya is in love with the Vtuber Doujima Taiga and constantly gushes about her to her best friend Hariyama Teruko. Little does Sukoya know that Teruko is a)the person behind Doujima Taiga and b) secretly in love with Sukoya","大好きな親友がVチューバーの自分にガチ恋してた話 • Daisuki na Shinyuu ga Vtuber no Jibun ni Gachikoi shimashita Hanashi",2686,0,"../assets/7699a60f84cb241617cb5b76.webp","https://www.mangago.me/read-manga/my_best_friend_whom_i_love_fell_completely_in_love_with_my_vtuber_self/",4386],["Ouji-chan no Suki na Hito","Ruu1mm",0,1,1,8.8,86,"6.2.5","Himeko is completely devoted to Kitaoji-kun—the charming male lead of her favorite shoujo manga, The Ice Princess—and dreams of the day a boy will finally call her \"princess.\" Meanwhile, her popular classmate Tamako Ichinose (affectionately nicknamed \"Ouji-chan\" or Prince) bears a striking resemblance to that fictional character. A chance collision in a different classroom leads Himeko to unexpectedly discover Ouji-chan's secret, shifting her fantasy crush into a much more intimate, real-world dynamic.","The One The Prince Loves, 王子ちゃんの好きな人",2687,0,"../assets/794738546c67427c894f1eb2.webp","https://www.mangago.me/read-manga/ouji_chan_no_suki_na_hito/",4387],["Kiss Practice","Tono Desu",0,1,1,8.5,35,"6.30","Renchuu = [u]Renshuu + chuu[/u]\n[url=https://jisho.org/search/%E7%B7%B4%E7%BF%92]Renshuu[/url] = Practice and chuu = kiss.\n[url=https://mobile.twitter.com/tono_desu]Author's twitter[/url]","Renchuu; れんちゅう",2689,0,"../assets/a4dfa71af90212d8bffd51e6.webp","https://www.mangago.me/read-manga/kiss_practice/",4388],["Ma Chérie","Sakanaya",0,1,1,8.6,106,"3.5.6","After a heartbreak, a girl say yes to every girl confessing to her.\nOne day, she meets her Chérie at her school's infirmary.","ma cherieMon amourMy SweetheartМоя кохана",2693,0,"../assets/109850de48d42f02f70c1b30.webp","https://www.mangago.me/read-manga/ma_ch_rie/",4389],["For Your Sake","Goto",1,1,1,9.1,35,"3.6.30","Kii-chan has caught her boyfriend cheating on her more than once and she’s finally had enough! She come crying to her friend, Tsuki-chan, and apologizes since she always does Kii-chan’s makeup and makes her cute to cover up her hot-headed nature.\nAfter Kii-chan’s crying, Tsuki-chan redoes her makeup. Then Kii-chan begins to wonder if anyone will ever love her, to which Tsuki-chan gives her an interesting answer...","",2694,0,"../assets/3f4810e8494916d0163abafe.webp","https://www.mangago.me/read-manga/for_your_sake/",4390],["SSSS.Gridman - My Favorite Things","Toramasa",0,1,1,8.5,16,"6.0.20","","",2695,0,"../assets/23426dfa7c141602e8ef52c2.webp","https://www.mangago.me/read-manga/ssss_gridman_my_favorite_things/",4391],["Energy","Sayamendo",1,1,1,8.6,54,"20.30.0.2.6","","元気",2697,0,"../assets/45cdbd2a4fbf63c64f14e7e1.webp","https://www.mangago.me/read-manga/energy/",4392],["Cosmic Yuri","Dowman Sayman",0,1,1,6.7,20,"6.30","Webcomic uploaded by Dowman for Air Comitia","コズミック百合漫画",2698,0,"../assets/664dadb31f825de422e001bb.webp","https://www.mangago.me/read-manga/cosmic_yuri_manga/",4393],["Another Me","Hanamura Eiko",1,1,1,4.5,20,"16.30.2.6.1","On a hill in a wealthy residential neighbourhood, with kind parents and plenty of good friends, the cheerful girl Kahoko, nicknamed \"Kako,\" lives happily. One day, due to the sudden death of her father, that life completely changes. A beautiful girl named Naoko moves into Kako's old house, and Kako's heart is filled with trouble. Naoko lives with a little secret that she doesn't want anybody to know. But Kako stumbles onto Naoko's secret by accident, and afraid that Naoko might steal the heart of Kako's first-love Noboru. So Kako, in front of Noboru... tries to reveal Naoko's secret... This is the story of how a girl grows up, surprised and perplexed, with budding jealousy and envy in a complex struggle of the heart.","",2699,0,"../assets/20a33c74f603827597895430.webp","https://www.mangago.me/read-manga/another_me/",4394],["Those Who Try To Squeeze Their Way Inbetween Yuri","Sayamendo",1,1,1,8.4,56,"30.0.6","","百合の間に挟まりたいやつ",2700,0,"../assets/002725531db18e10fccb1103.webp","https://www.mangago.me/read-manga/those_who_try_to_squeeze_their_way_inbetween_yuri/",4395],["Kiratto Pri☆chan - In a Flash I Tried to Draw the One-way of Love! (Doujinshi)","Pony Terusawa",1,1,1,6.3,6,"20.6","Links:Author's PixivAuthor's Twitter","Sparkling Prism Channel - In a Flash I Tried to Draw the One-way of Love!",2701,0,"../assets/df668588048b12e47481cbd0.webp","https://www.mangago.me/read-manga/kiratto_pri_chan_in_a_flash_i_tried_to_draw_the_one_way_of_love_doujinshi/",4396],["Valentine's Day Doesn't End Until School Does","Tosazu",1,1,1,8.0,13,"3.6.30","Two girls stay behind in school while everyone else goes home. Alone, one of the girls decides to give the other a Valentine’s gift.","Valentine's Day Doesn't End Until School Does; バレンタインは下校まで",2702,0,"../assets/a386222eb019726d74720404.webp","https://www.mangago.me/read-manga/valentine_s_day_doesn_t_end_until_school_does/",4397],["Childhood Friends After 10 years","Ikuta Hana",0,1,1,7.7,39,"6.2.3.5","A short Girls' Love oneshot centering on the evolving relationship between two girls who have been inseparable childhood friends. The story contrasts their current high school relationship with brief flashbacks to their childhood days when they were 7 years old.","10年後の幼馴染; 10-nen gou no Osananajimi",2703,0,"../assets/6defe303bc6a95559907ba75.webp","https://www.mangago.me/read-manga/childhood_friends_after_10_years/",4398],["Senpai 4koma.","Fuyuri",1,1,1,8.2,43,"0.5.6","Yuri 4koma about a senior and her juniors who love her so much.\nIn 2016, Tankoubon version published by KADOKAWA titled ?Senpai Ai?Links: Artist’s Pixiv Artist’s Twitter","せんぱい４コマ。",2705,0,"../assets/756520007afe45810bc38bd9.webp","https://www.mangago.me/read-manga/senpai_4koma/",4399],["Yuri Christmas","Hachikoko_",0,1,1,8.5,40,"6.30","","ゆりすます",2706,0,"../assets/700046a05eb7438e93c0c835.webp","https://www.mangago.me/read-manga/yuri_christmas/",4400],["It's Not My Fault That I'm Not Popular! dj: Since I'm Not Popular, I'll Sleep Well...","Hamutarou Dotno",1,1,1,8.3,14,"0.20.6.30","When Tomoko starts sleeping at night, the eyebags disappear from under her eyes. The girls in her class notice, and they get an unexpected answer when they ask Tomoko about it.","",2707,0,"../assets/022785efe576764726ea178c.webp","https://www.mangago.me/read-manga/it_s_not_my_fault_that_i_m_not_popular_dj_since_i_m_not_popular_i_ll_sleep_well/",4401],["AI Love You","Watagiri Saya",0,1,1,8.5,44,"6.0.30","https://www.pixiv.net/member_illust.php?mode=medium&illust_id=76655965","",2709,0,"../assets/0a9b709350e63ca6c991ed81.webp","https://www.mangago.me/read-manga/ai_love_you/",4402],["Starving Kopeko Lives with Her Meat!","Kaneko Aru",0,1,1,9.3,12,"6.0","A new and exciting law of the jungle comedy about Kopeko, an unknown creature, and Ef, her intended foodstuff.\nKopeko, a creature kept segregated in a mysterious facility, has lived a life of daily feeding. All of a sudden, a girl named Ef is brought before her. Kopeko is bewildered by the sudden change in her environment, but realizing Ef is to be her prey, she pounces...!?","Harapeko Kopeko wa Niku to Sumu! • 腹ぺここぺ子はニクと棲む",2710,0,"../assets/bdf2d16aad71bcaaf2fdc1ed.webp","https://www.mangago.me/read-manga/starving_kopeko_lives_with_her_meat/",4403],["Tokitoki Channel","MIYAZAWA Iori, Tokomichi",0,0,2,7.2,12,"27.5.6","Totoki Sakura, who's started streaming on her \"Tokitoki Channel\", aims to monetise her channel by showcasing the inventions of her mad scientist roommate Tatari Miki. Drinking the universe, raising time as a pet, even strolling through other worlds - all to achieve her goal of 1000 subscribers!\nA new sensational streamer sci-fi by \"Otherside Picnic\"'s Miyazawa Iori, adapted into manga form by the genius Tokomichi!","ときときチャンネル",2711,0,"../assets/22cc5198a71f1eb86d952293.webp","https://www.mangago.me/read-manga/tokitoki_channel/",4404],["Ai wo Sasayaite","Tachibana",1,1,1,9.2,125,"30.6.8","I'm seeing my live-in girlfriend for the first time in a while...\nA steamy love story that begins unexpectedly. The\nlonely girlfriend is relentlessly teased.\nThis work was created for Hokkaido Comitia 23.\n35 pages including cover.","愛をささやいて",2712,0,"../assets/89abf68fb55b756135488cc4.webp","https://www.mangago.me/read-manga/ai_wo_sasayaite/",4405],["Non and Su: New  Year","Watagiri Saya",0,1,1,7.8,24,"6.5","","",2713,0,"../assets/c6f23bd859f9933bfa03afdb.webp","https://www.mangago.me/read-manga/non_and_su_new_year/",4406],["Feelings Vector","Yukino Sakura",1,1,1,7.6,22,"22.6.30","A package arrives for Sumida at work, and inside are a pair of normal-looking glasses. When she puts them on though, she suddenly notices a radiant aura around her co-worker, Urakawa!\nTurns out that the glasses can apparently let you know who is your fated one on sight! Sumida doesn’t know how her fated person could be Urakawa since they’re both women, but just to be sure, she has Urakawa try on the glasses...","",2714,0,"../assets/b70b377cafbe6437169d5af6.webp","https://www.mangago.me/read-manga/feelings_vector/",4407],["It's Not My Fault That I'm Not Popular! dj: Since I'm Not Popular, The Rainy Season Will Throw Things Out of Order","Kosu",1,1,1,7.9,15,"0.20.6.30","When Tomoko forgets her umbrella one rainy day, Yuri offers that they share hers. Hina and Emiri also offer their umbrellas, sparking a ridiculous argument between the three when Tomoko just wants to go home and watch anime.","",2715,0,"../assets/949848f6426f0144e7b0bf93.webp","https://www.mangago.me/read-manga/it_s_not_my_fault_that_i_m_not_popular_dj_since_i_m_not_popular_the_rainy_season_will_throw_things_out_of_order/",4408],["The Last Two","Kasumi Yosuga",1,1,1,8.7,79,"1.12.26.25.6","In a world where humanity is all but wiped out in a war, two survivors, Yuno and Alice, live happily together. They may be the only two people left, but they are very, very happy…","終わりのふたり / Owari no Futari",2716,0,"../assets/9f4c83211f429f9632f7112a.webp","https://www.mangago.me/read-manga/the_last_two/",4409],["Touhou Project Dj - Impersonating Flandoll","Noya (noya Makoto)",1,1,1,5.5,8,"20.6","Pairing: Remilia x Rumia","Touhou Project dj - Impersonating☆FlanDOLL",2718,0,"../assets/b84b36abd81503d6da106f9c.webp","https://www.mangago.me/read-manga/touhou_project_dj_impersonating_flandoll/",4410],["Crimson Yuri Party","霧崎れいな",0,1,1,6.7,9,"6.17.11.12","\"Let's do something cool and guild-like.\" A fluffy, comedic 4-Koma about an adventure guild lead by four useless girls who are wholly unprepared to achieve their goals!","Beniyurikai; Yuri Man; Yuriman; 百合マン; 紅百合会",2719,0,"../assets/a6385a0880d24e596d2d6bee.webp","https://www.mangago.me/read-manga/crimson_yuri_party/",4411],["Kemono Friends dj: Fennec & Arai-san Hand Puppets!","Tanaka Kusao",1,1,1,5.8,9,"20.6.30","No Description.","",2720,0,"../assets/91d9aeef3adcf53b88080696.webp","https://www.mangago.me/read-manga/kemono_friends_dj_fennec_arai_san_hand_puppets/",4412],["Project Sekai dj - Latent","NARUSAWA",0,1,1,7.3,24,"20.18.6","A Mizuki/Ena Doujin","Latent潜在",2721,0,"../assets/2d38bc7f263d533372e6212a.webp","https://www.mangago.me/read-manga/project_sekai_dj_latent/",4413],["Kemono Friends dj: Beaver and Prairie Dog","Happamushi",1,1,1,8.0,4,"20.6.30","","",2722,0,"../assets/0831478b2d5ece513c1012d0.webp","https://www.mangago.me/read-manga/kemono_friends_dj_beaver_and_prairie_dog/",4414],["SeaBed 4-koma","Hide38",1,1,1,4.7,9,"0.23.2.6","A series of 4komas from the yuri/mystery visual novel SeaBed","",2723,0,"../assets/e93ac70714902fadee39919c.webp","https://www.mangago.me/read-manga/seabed_4_koma/",4415]];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [["Tamen De Gushi","Tan Jiu",0,0,273,9.8,418,"0.1.2.3.4.5.6.7","The funny romantic story of how Qiu Tong and Sun Jing met and fell in love.\nAlso contains insert art of the characters by the mangaka.","她们的故事; Begin With Your Name!; Leur Histoire; SQ - Begin with your name!; Their Story",1,1,"../assets/f19b500b83799cca2ceca070.webp","https://www.mangago.me/read-manga/tamen_di_gushi/",1],["Bad Thinking Diary","Park Do-han",1,0,114,9.1,255,"4.2.1.3.7.8","","배드띵킹 다이어리; Bad Thinking Diary",0,2,"../assets/2b0f354b1180906d7be2ec50.webp","https://www.mangago.me/read-manga/bad_thinking_diary/",2],["Moonlight Garden (Kang Unnie)","Kang Unnie, MissPM",1,0,100,9.5,136,"9.6.7.10","The enchanting flower maidens of Moonlight Garden are coveted by all, as they are known to provide sexual pleasures beyond the imagination. But Dohwa, a young flower maiden who has not yet ?bloomed,? concocts potions in the hopes of escaping her destined fate at the brothel. One night, she is caught stealing ingredients for her potions by Lady Hyewon, the new mistress of the Garden. But it turns out Dohwa isn?t the only one with an agenda. Lady Hyewon harbors a few terrible secrets of her ownOriginal WebcomicOfficial English Translation","",2,0,"../assets/a123baca1db459ae2f5af28c.webp","https://www.mangago.me/read-manga/moonlight_garden_kang_unnie/",3],["Mage & Demon Queen","Color-LES",0,0,241,9.6,802,"11.0.12.2.4.7.6","In a world where Humans and Demons are in constant wars. Human adventurers seek to challenge the demon tower, home of the demons, which boast over a hundred floors, thousands of strong demons and generals. and at the top of towers lair the mightiest demon lord.\nAll adventurers seek to take the demon lord’s head to ends the never ending war and restore peace to mandkind. However, a young mage girl wishes to take her hand and propose her.","Mage and Demon Queen",5,3,"../assets/bd4d63597834bb1d85855518.webp","https://www.mangago.me/read-manga/mage_demon_queen/",4],["What Does The Fox Say?","Tim Gaji, Team Gaji",1,0,137,9.4,847,"10.1.6.7","","",3,0,"../assets/13ff8c3fd97fa4ce57df88f2.webp","https://www.mangago.me/read-manga/what_does_the_fox_say/",5],["The Guy She Was Interested in Wasn't a Guy At All","Arai Sumiko",0,0,217,9.8,329,"6.4.3.2.0","","Kinninaru Hito ga Otoko Jyanakatta; 気になってる人が男じゃなかった; Kininatteru Hito ga Otoko Jyanakatta",7,4,"../assets/cf3b40c2958ee1b29c9afae0.webp","https://www.mangago.me/read-manga/the_guy_she_was_interested_in_wasn_t_a_guy_at_all/",6],["Just Right There","Withyou, Pecanpie",1,0,64,9.4,759,"6.1.8.7.2.10","Min Do Yeon is an art teacher and is happily engaged to her boyfriend when suddenly he broke up with her thru text. Desperately cried to her best friend Bo Kyung, she was asked by her if she's free and they went to a bar. Little did she knew it was a \"Girls Only\" bar and there she got drunk and kissed the girl who will change her life.","",4,0,"../assets/51483448e8b69fe93c4da464.webp","https://www.mangago.me/read-manga/just_right_there/",7],["Ring my Bell","Yeongol",1,0,68,9.6,869,"4.2.5.7.6","Hell yeah! A major publisher wants Mai Sohn to write a webcomic on relationships. But she’s struck with heartbreak as her girlfriend abruptly dumps her. It’s hard writing about relationships without being in one, so she needs to find the inspiration for love — and find it fast. And what’s up with her possibly homophobic neighbor? Why is she cool with Mai one minute and then so awkward and weird to her the next?! Can’t a girl catch a break?","Come to My House! / 우리집에 놀러와!",9,5,"../assets/3d1189f517b43617db2f8400.webp","https://www.mangago.me/read-manga/ring_my_bell/",8],["Sora & Haena!","작불",1,0,91,9.6,187,"4.0.2.3.7.6","Sora Yoon can hardly look a person in the eye without becoming a nervous mess. So how she ended up befriending some girls by lying about having a boyfriend is beyond her! Fortunately, she ran into the boisterous and sociable — albeit dense — Haena Woo at just the right time. Together they make a deal: Haena will help Sora land a boyfriend IF she can help her make it into college! Will they stick true to their agreement... or find they want something more?","소라해나!; Sora & Haena Spin-off: Ah-young & Jae-In?",19,6,"../assets/da5978a9e9520185fc69bbd3.webp","https://www.mangago.me/read-manga/sora_haena/",9],["Lilith 2","Sirius, Baram",0,0,100,8.9,477,"7.6.13.2.8","Jaehee comes across as a shy, hard-working high school teacher. But behind closed doors, she gets her kicks by kneeling at the end of a whip, with her childhood friend Huilin holding the handle. However, when Sulhwa joins the school as a student teacher, secrets and feelings long buried start to surface. Now Jaehee's about to learn just how much pleasure she can pull from pain.\nBack with the same writer and a new artist, “Lilith 2” follows on where “Lilith” left off. So strap in and enjoy the rest of the ride….","Lilith 2 (Sirius); 릴리트 2",6,0,"../assets/4cb911841497004ca1b2ac8f.webp","https://www.mangago.me/read-manga/lilith_2/",10],["Lily (PIKAPI)","Pikapi Comic Team",1,0,654,9.6,223,"4.1.3.6.5.7","","Lily",24,7,"../assets/35e96dc18c9c70274481df19.webp","https://www.mangago.me/read-manga/lily_pikapi/",11],["She is Also Cute Today","Yofox, Guo Site",0,0,131,9.7,857,"0.4.2.3.6","As the top second-year student at Brilliant Minds High, Sadie Cang is surrounded by students who admire her brilliance, yet she lacks a single real friend. Fellow student Lex Qi has long since accepted her own hopeless, \"dead last\" title, along with everyone’s aversion to her seemingly contagious tendency to fail. Although they were both prepared to go through high school in these lonely roles, a silly rumor forced them together. Will an imperfect pairing form the perfect bond they never knew they wanted?","今天的她也是如此可爱 She Is Still Cute Today; My Darling is the Cutest",26,8,"../assets/2e7464f0a567adf985381138.webp","https://www.mangago.me/read-manga/she_is_still_cute_today/",12],["Two Birds in Spring","Minguk23",1,0,66,8.9,390,"10.13.8.14.6.7","Sena's built the perfect life for herself. She a has a caring boyfriend, a job she actually enjoys, and all the comforts she could hope for. But behind her happy facade, she hides a past marred by a past relationship with another woman. Jinri isn't thrilled to be working at an office, much less to be running a department her father set up for her. She's spent years living a carefree live and adding to a long list of casual relationships with men and women. When these two meet, they'll have to re-evaluate their lives as well as the men and women they share it with.","2년 4월",8,0,"../assets/523500239fbc3277474cd5a7.webp","https://www.mangago.me/read-manga/two_birds_in_spring/",13],["Ouji-sama Nante Iranai","Harushion",1,0,205,9.7,273,"6.3.4.7","Orginal webcomic","王子さまなんていらない; Lovely Yuri",31,9,"../assets/ff4e638b343eb6e72aebede2.webp","https://www.mangago.me/read-manga/ouji_sama_nante_iranai/",14],["Mom, I'm gay","Boreum",1,0,40,9.6,794,"1.2.5.15.4","A gay son and a lesbian daughter. Or Jin and Rin are best friends since childhood, and they each have a secret - that they are both gay. Jin lives in a familiar household, while Rin has an overprotective mother who even looks at what she reads. However life turns upside down when both of their households find our about their sexual orientation. How will they survive despite their parents knowing?","내 자식의 사생활",0,10,"../assets/bd84770fd652f387a5f48c64.webp","https://www.mangago.me/read-manga/mom_i_m_gay/",15],["Citrus (saburo Uta)","Saburo Uta",1,0,59,9.1,535,"6","Yuzu Aihara, a fashionable, spontaneous and fun-loving city-girl, transfers to a new neighborhood and high-school after the re-marriage of her mother. More preoccupied with boys and shopping than study, Yuzu struggles to fit in at the conservative girls' school and frequently clashes with the student council—specifically Mei Aihara, the hard-working, beautiful but cold student council president. As it turns out, Mei happens to be Yuzu's new step-sister and Yuzu finds herself having to share a bedroom with a girl she absolutely can't stand.","Citrus (Saburouta)",10,0,"../assets/835648c60dab80862ef441fb.webp","https://www.mangago.me/read-manga/citrus_saburo_uta/",16],["Suimitsutou Ha  Shoujo Ni Kajirareru","Amasaki Iroha",0,0,119,8.9,481,"8.1.2.5.6","Momoka who has become an arasa with zero romance experience. Frustrated by this situation, she discovers the existence of \"lesbian sex\" while searching for an online encounter. Momoka decides to use it, but she is attracted to her by having sex with a lesbian sex girl \"Riko\" who appeared at the meeting place, but she has a secret ...?","水蜜桃は少女にかじられる",11,0,"../assets/ac647d4109dacaff0b3b3fc2.webp","https://www.mangago.me/read-manga/suimitsutou_ha_shoujo_ni_kajirareru/",17],["The Love Doctor","Chamsae, Bansook",1,0,86,9.3,256,"0.1.2.3.4.7","From Lezhin:\nJung Erae has no clue about relationships and men to the point where she drives every man away. Desperate, she seeks help and ends up contacting a love doctor, Cha Yoon. Strangely enough, Erae starts developing newfound feelings for this so-called doctor.\nOriginal Webcomic\nOfficial English Translation","이성연애박사; Master of Love",0,11,"../assets/c7fa76ec31e920e4612de0af.webp","https://www.mangago.me/read-manga/the_love_doctor/",18],["Bai Lijin Among Mortals","Viva, Julys",0,0,267,9.6,301,"16.7.0.12.2.4.5.6","Bai Lijin, a fairy who was living in heaven, eating and drinking without a care, broke her Majesty’s colourful, stained-glass plate at her birthday and got banished to the mortal realm. Now she has to begin her adventures in the mortal realm with all of her spiritual powers gone! In order to survive, the former fairy has to deliver take-out....\nAn endearingly silly fairy, a gentle restaurant manager, a reserved top student and a hard to resist two-faced girl, let the story of their beautiful friendship and youthful days begin!","Bai Lijin in the mortal realm; Mortal Bai lijin; Ren jian bai li jin; 人间百里锦",36,12,"../assets/14ff92810a536e009839f765.webp","https://www.mangago.me/read-manga/bai_lijin_among_mortals/",19],["Pulse (ratana Satis)","Ratana Satis",1,0,72,9.6,774,"1.13.2.6.7.10.8","Mel, a renowned heart surgeon, lives a carefree life with sex being a tool for joy rather than a show of affection. Then she meets someone that turns her view of love and life upside down. This story is about two people that meet with minimal expectations but soon become enthralled in a relationship that changes everything about themselves.\nWinner of Lezhin's 2nd World Comic Contest. Webcomic by Thai artist, originally released by Lezhin in English.\nOriginal Webtoon","펄스 Pulse",12,0,"../assets/a0376c0abf77a96c13dc829c.webp","https://www.mangago.me/read-manga/pulse_ratana_satis/",20],["Show Me Your Bust","Team Gaji",0,0,58,9.1,551,"6.4.2.5.1","University student Kang Ji-ho, accidentally saw Seon Woo-hui's breasts at a drinking party, and avoids her because she couldn't resist the desire to see them again.\n\"Just give it to me straight. Why are you avoiding me?\"\n“…If I tell you straight up, won’t you get angry?”\n\"No. If you don't tell me, I'll kill you.\"\nI-I mean...\n“When I look at you… I keep wanting to see your boobs…”\nAt first, she thought it was a joke. But when she realized it wasn’t, Woo-hui decided to pull a mean prank.\n\"Shall I show you my boobs?\"\n“…Do you want to touch it?”","쇼 미 유어 바스트; Sho Mi Yueo Baseuteu; Show Me Your Bust; Dévoile Moi Ton Buste",37,13,"../assets/de0555c4391a65e6dbb881b0.webp","https://www.mangago.me/read-manga/show_me_your_bust/",21],["Miss Angel and Miss Devil","MAEU Malgeum",0,0,367,9.7,277,"0.12.6.7","The story of angels who don't behave like angels and devils who are kinder than them. A new romance begins!Original Webcomic","천사씨와 악마님",13,0,"../assets/14634f8f7cc026ebbebd35f1.webp","https://www.mangago.me/read-manga/miss_angel_and_miss_devil/",22],["On A Leash","Aji",1,0,166,9.5,571,"17.1.6.7","From Lezhin:\nTensions run high on the battlefield as soldiers fight through death. Bombs rain from the sky and bullets pepper the ground. In battle, beasts screech through the sky and tear through the earth. After the smoke clears, the soldiers return to their human forms weary from battle and numbed by death. But amid the explosions and chaos, a spark of passion ignites. Time will tell whether it can survive the horrors of war, or if it will succumb to it.","온 어 리시",14,0,"../assets/fca13777030e2579faf7e40d.webp","https://www.mangago.me/read-manga/on_a_leash/",23],["Getting to Know Grace","Hilde, Mokma",1,0,47,9.6,526,"7.4.1.9.18","Andrew is the only daughter of the famous Grace family. She also has an incurable disease. Due to her family's high status in society, Andrew grew up with no friends save for her maid, Herta, whom she has become intensely infatuated with. Little does she know, her family is responsible for ruining Herta's life. Can Andrew break the hierarchy and be with her? Or will Herta end her suffering first...","Taming Grace; 그레이스 길들이기",0,14,"../assets/a45354ce573387e1ebb77f01.webp","https://www.mangago.me/read-manga/getting_to_know_grace/",24],["HEN","Oku Hiroya",1,0,57,6.4,341,"10.1.19.2.3.4.6","Plot: Despite the title, Hen is NOT Hentai. It does have sex, strong language, yuri, and other elements that might make you think \"Hentai\".\nChizuru Yoshida is not your typical high schooler and she's all too aware of it! She has a talent with getting what she wants from her male lovers and often comes across as cold and manipulative...\nIn truth, despite her experiences with guys, she has never been in love. That's until the fateful arrival of newly-trasferred student, Azumi Yamada, at her school. It was love at first sight for Chizuru--indeed an unexpected turn of events for the story's vixen!\nNot only was she in love but with all things another girl. Chizuru goes through a brief stage of anger and denial and tries to convince herself that she couldn't possibly be attracted to such a simple-looking, shy, and naive girl! To her despair she finds herself constantly thinking of Azumi, so she finally resolves to become friends with her, but it's not too long when she starts to push things along with Azumi...","Hen: Strange Love Strange Love (OKU Hiroya)",41,15,"../assets/9c739b5b81e43af2c8841e78.webp","https://www.mangago.me/read-manga/hen/",25]];
const KICKER = "KATALOG MANGA · MANGAGO · YURI & SHOUJO AI";
const SCAN_TXT = "";

const INK = "#1d3329";
const PAPER = "#fffdf6";
const BLUE = "#1f9d72";
const BLUE_D = "#0d5a40";
const PINK = "#d9a441";
const PINK_D = "#8a6414";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const SITE: string = "https://www.mangago.me/genre/Yuri/?f=1&o=1&sortby=view&e=";
const SITE_LABEL: string = "Mangago · genre Yuri & Shoujo Ai";
const BATCH = 30;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const WARN_ID: { [k: string]: string } = {
  "No Archive Warnings Apply": "Tidak ada peringatan",
  "Creator Chose Not To Use Archive Warnings": "Penulis memilih tidak memakai peringatan",
  "Graphic Depictions Of Violence": "Kekerasan grafis",
  "Major Character Death": "Kematian karakter utama",
  "Rape/Non-Con": "Pemerkosaan/tanpa persetujuan",
  "Underage Sex": "Seks di bawah umur",
  "Underage": "Di bawah umur",
};
const SORTS = ["Paling populer", "Skor tertinggi", "Chapter terbanyak", "Judul A–Z"];

const PALETTE: { bg: string; fg: string; spine: string; accent: string }[] = [
  { bg: "#0d5a40", fg: "#ffffff", spine: "#083d2b", accent: "#f6e7bf" },
  { bg: "#1f9d72", fg: "#ffffff", spine: "#167a58", accent: "#fdf3d8" },
  { bg: "#7fd1b0", fg: "#0d3d2c", spine: "#55b591", accent: "#ffffff" },
  { bg: "#d9a441", fg: "#3d2a00", spine: "#b3832a", accent: "#ffffff" },
  { bg: "#2f7d6b", fg: "#ffffff", spine: "#1f5a4d", accent: "#f6e7bf" },
];

type Book = {
  n: number; ti: string; a: string; done: boolean; one: boolean; ch: number;
  score: number; votes: number; genres: string[]; syn: string; alt: string;
  ry: number; rs: number; cov: string; url: string; pop: number; hay: string;
};

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function mkBook(r: Row, i: number): Book {
  const genres = r[7] ? r[7].split(".").map((x) => TAGS[parseInt(x, 10)] || "").filter(Boolean) : [];
  return {
    n: i + 1, ti: r[0], a: r[1], done: r[2] === 1, one: r[3] === 1, ch: r[4],
    score: r[5], votes: r[6], genres, syn: r[8], alt: r[9],
    ry: r[10], rs: r[11], cov: r[12], url: r[13], pop: r[14],
    hay: (r[0] + " " + r[1] + " " + r[9] + " " + genres.join(" ")).toLowerCase(),
  };
}
const BOOKS: Book[] = ROWS.map(mkBook);
const TOPB: Book[] = TOP_ROWS.map(mkBook);
TOPB.forEach((b, i) => { b.n = 100000 + i; });

function fmtScore(x: number): string {
  return x ? x.toFixed(1).replace(".", ",") : "–";
}

function chLabel(b: Book): string {
  return b.ch + " chapter";
}

// Each cover is its own small WebP embedded as a data: URI (no sprite sheets, no asset lookups).
function Sprite({ b }: { b: Book }) {
  if (!b.cov || !(b.cov.startsWith("data:image/") || b.cov.includes("assets/"))) return <div className="bk-noimg">{b.ti}</div>;
  return <img src={b.cov} alt={"Sampul " + b.ti} loading="lazy" className="bk-cimg" />;
}

function Cover({ b, big }: { b: Book; big?: boolean }) {
  return (
    <div className={"bk-cover" + (big ? " big" : "")}>
      {b.cov ? <Sprite b={b} /> : <div className="bk-noimg">{b.ti}</div>}
      <div className="bk-cg">{b.done ? "Selesai" : "Berlanjut"}</div>
      {b.one ? <div className="bk-co">Oneshot</div> : null}
    </div>
  );
}

function Thumb({ b }: { b: Book }) {
  return <div className="bk-thumb">{b.cov ? <Sprite b={b} /> : null}</div>;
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

function Detail({ b, onClose, dref }: { b: Book; onClose: () => void; dref: (el: HTMLDivElement | null) => void }) {
  useEffect(() => {
    const f = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose]);
  return (
    <div ref={dref} className="bk-detail" role="region" aria-label={"Detail manga " + b.ti}>
      <div className="bk-dhead">
        <span className="bk-dlbl">{"Detail manga · #" + b.pop + " terpopuler"}</span>
        <button type="button" className="bk-close" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
      </div>
      <div className="bk-dtop">
        <div className="bk-dcover"><Cover b={b} big /></div>
        <div className="bk-dinfo">
          <div className="bk-dti">{b.ti}</div>
          <div className="bk-dmeta"><b>Penulis:</b> {b.a}</div>
          {b.alt ? <div className="bk-dmeta"><b>Judul lain:</b> {b.alt}</div> : null}
          <div className="bk-dmeta"><b>Status:</b> {b.done ? "Selesai" : "Berlanjut (belum tamat)"} · <b>Jenis:</b> {b.one ? "Oneshot" : "Series"}</div>
          <div className="bk-dmeta"><b>Chapter:</b> {fmtNum(b.ch)}</div>
          <div className="bk-dmeta"><b>Skor:</b> ★ {fmtScore(b.score)} / 10 · <b>Pemberi nilai:</b> {fmtNum(b.votes)}</div>
          <div className="bk-dmeta"><b>Peringkat popularitas:</b> #{b.pop} di rak ini{b.ry ? " · #" + b.ry + " di genre Yuri" : ""}{b.rs ? " · #" + b.rs + " di genre Shoujo Ai" : ""}</div>
        </div>
      </div>
      {b.syn ? (
        <div className="bk-syn">
          <div className="bk-synhead"><div className="bk-lbl">Sinopsis (bahasa Inggris, asli)</div></div>
          {b.syn.split("\n").map((p, i) => p.trim() ? <p key={i} className="bk-synp">{p}</p> : null)}
        </div>
      ) : <div className="bk-syn"><div className="bk-lbl">Sinopsis</div><p className="bk-synp">Mangago tidak menyediakan deskripsi untuk judul ini.</p></div>}
      {b.genres.length ? (
        <div className="bk-dtags"><div className="bk-lbl">Genre</div>{b.genres.map((t, i) => <span key={i} className={"bk-tag" + (t === "Yuri" || t === "Shoujo Ai" ? " coral" : "")}>{t}</span>)}</div>
      ) : null}
      <a className="bk-open" href={b.url} target="_blank" rel="noopener noreferrer">Buka di Mangago ↗</a>
      <button type="button" className="bk-close bk-close2" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
    </div>
  );
}

function BookTile({ b, onOpen, active }: { b: Book; onOpen: (b: Book) => void; active?: boolean }) {
  return (
    <button type="button" className={"bk-tile" + (active ? " on" : "")} onClick={() => onOpen(b)} aria-expanded={!!active} aria-label={(active ? "Tutup detail " : "Lihat detail ") + b.ti}>
      <Cover b={b} />
      <div className="bk-ti">{b.ti}</div>
      <div className="bk-tz">{b.a}</div>
      <div className="bk-foot"><span>{b.ch} ch</span><span className="bk-like">★ {fmtScore(b.score)}</span></div>
    </button>
  );
}

function Catalog() {
  const [q, setQ] = useState("");
  const [ty, setTy] = useState(-1);
  const [st, setSt] = useState(-1);
  const [sort, setSort] = useState(0);
  const [shown, setShown] = useState(BATCH);
  const [selN, setSelN] = useState<number | null>(null);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(3);

  const list = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const out = BOOKS.filter((b) =>
      (ty < 0 || (ty === 1 ? b.one : !b.one)) &&
      (st < 0 || (st === 1 ? b.done : !b.done)) &&
      words.every((w) => b.hay.includes(w)));
    if (sort === 1) out.sort((a, b) => b.score - a.score || a.pop - b.pop);
    else if (sort === 2) out.sort((a, b) => b.ch - a.ch || a.pop - b.pop);
    else if (sort === 3) out.sort((a, b) => a.ti.localeCompare(b.ti, "en", { sensitivity: "base" }));
    else out.sort((a, b) => a.pop - b.pop);
    return out;
  }, [q, ty, st, sort]);

  useEffect(() => { setShown(BATCH); setSelN(null); }, [q, ty, st, sort]);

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

  const toggle = (b: Book) => setSelN((cur) => (cur === b.n ? null : b.n));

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
  const filtered = q.trim() !== "" || ty >= 0 || st >= 0;
  return (
    <>
      <div className="bk-tools">
        <input className="bk-search" type="search" value={q} placeholder="Cari judul, penulis, atau genre…" aria-label="Cari manga"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
        <div className="bk-filters">
          <select className="bk-select" value={String(sort)} aria-label="Urutkan" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSort(parseInt(e.target.value, 10))}>
            {SORTS.map((s, i) => <option key={i} value={String(i)}>{"Urut: " + s}</option>)}
          </select>
          <select className="bk-select" value={String(st)} aria-label="Filter status" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSt(parseInt(e.target.value, 10))}>
            <option value="-1">Semua status</option>
            <option value="1">Selesai</option>
            <option value="0">Berlanjut</option>
          </select>
          <select className="bk-select" value={String(ty)} aria-label="Filter jenis" onChange={(e: ChangeEvent<HTMLSelectElement>) => setTy(parseInt(e.target.value, 10))}>
            <option value="-1">Semua jenis</option>
            <option value="1">Oneshot</option>
            <option value="0">Series</option>
          </select>
          {filtered || sort !== 0 ? <button type="button" className="bk-reset" onClick={() => { setQ(""); setTy(-1); setSt(-1); setSort(0); }}>Atur ulang</button> : null}
        </div>
        <div className="bk-count">{filtered ? fmtNum(list.length) + " manga cocok dari " + fmtNum(BOOKS.length) + " di rak ini" : fmtNum(BOOKS.length) + " manga di rak ini"} · {SORTS[sort].toLowerCase()} · menampilkan {fmtNum(Math.min(shown, list.length))}</div>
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
      ) : <div className="bk-none">Tidak ada manga yang cocok di rak ini. Coba kata lain, atau cari di rak lain lewat menu rak.</div>}
      {shown < list.length ? (
        <div className="bk-morewrap">
          <button type="button" className="bk-more" onClick={() => setShown((x) => x + BATCH)}>Muat lebih banyak ↓</button>
        </div>
      ) : null}
      <div ref={sentinel} className="bk-sentinel">{shown < list.length ? "Menampilkan " + fmtNum(Math.min(shown, list.length)) + " dari " + fmtNum(list.length) + " manga" : list.length ? "Akhir rak ini · " + fmtNum(list.length) + " manga" : ""}</div>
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
    <section className="bk-pop" aria-label="Terpopuler">
      <div className="bk-sect"><span>🏆 Terpopuler</span><i /></div>
      <div className="bk-popsub">{items.length} manga teratas menurut urutan popularitas (jumlah dilihat) Mangago di genre Yuri &amp; Shoujo Ai · ketuk judul untuk melihat detail</div>
      <div className="bk-poplist">
        {items.map((b, i) => {
          const on = sel === i;
          return (
            <div key={i} className={"bk-popitem" + (on ? " on" : "")}>
              <div className="bk-poprow">
                <span className={"bk-rank" + (i < 3 ? " top" + (i + 1) : "")}>{i + 1}</span>
                <button type="button" className="bk-popthumb" onClick={() => setSel(on ? null : i)} aria-label={"Lihat detail " + b.ti}><Thumb b={b} /></button>
                <button type="button" className="bk-popmain" onClick={() => setSel(on ? null : i)} aria-expanded={on}>
                  <span className="bk-popti">{b.ti}</span>
                  <span className="bk-popa">{b.a}</span>
                  <span className="bk-popmeta"><span className="bk-popk">★ {fmtScore(b.score)}</span><span>{b.ch} chapter</span>{b.one ? <span className="bk-popst">Oneshot</span> : null}<span className={"bk-popst" + (b.done ? "" : " wip")}>{b.done ? "Selesai" : "Berlanjut"}</span></span>
                </button>
                <a className="bk-poplink" href={b.url} target="_blank" rel="noopener noreferrer" aria-label={"Buka " + b.ti + " di Mangago"}>Buka di<br />Mangago ↗</a>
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
  const shelves = NAV.filter((x) => x.key !== "home");
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>manga terpilih</small></div>
        <div className="bk-stat"><b>{INFO.shelves}</b><small>rak</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.complete)}</b><small>selesai</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.wip)}</b><small>berlanjut</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.one)}</b><small>oneshot</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.series)}</b><small>series</small></div>
      </div>
      <div className="bk-range">Skor {INFO.sr} · chapter {INFO.cr}<br />{SCAN_TXT}</div>
      <div className="bk-sect"><span>Genre terbanyak</span><i /></div>
      <div className="bk-toptags">{INFO.top.map(([t, c], i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t} · {fmtNum(c)}</span>)}</div>
      <div className="bk-sect"><span>Rak manga</span><i /></div>
      <div className="bk-toc">
        {shelves.map((x, i) => x.url
          ? <a key={x.key} href={x.url} target="_top"><span className="bk-tocn" style={{ background: i % 2 ? PINK : BLUE }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? PINK : BLUE }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-help">
        <b>Cara pakai:</b> buka salah satu rak, lalu gulir ke bawah. Buku berikutnya muncul sendiri. Ketuk sampul untuk melihat sinopsis dalam bahasa aslinya, genre, penulis, status, jumlah chapter, skor, dan tombol <i>Buka di Mangago ↗</i>. Di tiap rak ada pencarian, filter status (Selesai/Berlanjut), filter jenis (Oneshot/Series), dan pilihan urutan.
      </div>
    </>
  );
}

const CSS = [
  ".bk-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(31,157,114,0.13) 1.4px, transparent 1.6px),radial-gradient(rgba(217,164,65,0.12) 1.2px, transparent 1.5px);background-size:18px 18px,18px 18px;background-position:0 0,9px 9px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:12px}",
  ".bk-banner{position:relative;border-radius:26px;background:linear-gradient(135deg,#e3f5ec 0%,#ffffff 55%,#fbf1d8 100%);border:2px solid #cfe9dc;box-shadow:0 8px 22px rgba(31,157,114,0.14);padding:18px 18px 16px;overflow:hidden}",
  ".bk-banner:before{content:'';position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(217,164,65,0.28) 0 38%,transparent 39%),radial-gradient(rgba(217,164,65,0.55) 2px,transparent 2.5px);background-size:100% 100%,10px 10px;pointer-events:none}",
  ".bk-banner:after{content:'';position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;border:3px dashed rgba(31,157,114,0.35);pointer-events:none}",
  ".bk-kicker{position:relative;display:inline-block;background:" + PINK + ";color:#3d2a00;font-weight:800;font-size:11px;letter-spacing:1.6px;padding:4px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(138,100,20,0.3)}",
  ".bk-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:30px;line-height:1.1;margin-top:10px;color:" + BLUE_D + ";letter-spacing:0.2px;overflow-wrap:anywhere}",
  ".bk-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px;color:#3d554a}",
  ".bk-nav{border:2px solid #cfe9dc;border-radius:18px;background:#ffffff;box-shadow:0 4px 12px rgba(31,157,114,0.10)}",
  ".bk-navbtn{width:100%;display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;border:none;background:transparent;padding:10px 14px;font-size:13.5px;font-weight:800;color:" + BLUE_D + ";text-align:left;font-family:inherit}",
  ".bk-navlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:0 10px 10px}",
  ".bk-navitem{display:flex;flex-direction:column;gap:1px;padding:7px 10px;border:1.5px solid #d6ebdf;border-radius:12px;text-decoration:none;color:" + INK + ";font-size:12.5px;font-weight:800;background:#f1faf5}",
  ".bk-navitem small{font-weight:600;font-size:11px;color:#5c7066}",
  ".bk-navitem.cur{background:" + BLUE + ";color:#ffffff;border-color:" + BLUE + "}",
  ".bk-navitem.cur small{color:#e3f5ec}",
  ".bk-tools{display:flex;flex-direction:column;gap:8px;border:2px solid #cfe9dc;border-radius:18px;background:#ffffff;padding:10px;box-shadow:0 4px 12px rgba(31,157,114,0.10)}",
  ".bk-search{width:100%;box-sizing:border-box;border:2px solid " + BLUE + ";border-radius:12px;padding:10px 12px;font-size:15px;font-family:inherit;color:" + INK + ";background:#f1faf5;outline:none}",
  ".bk-filters{display:flex;gap:8px;flex-wrap:wrap}",
  ".bk-select{flex:1 1 140px;min-width:0;border:2px solid #ecd9a6;border-radius:12px;padding:8px 10px;font-size:13.5px;font-weight:700;font-family:inherit;color:" + INK + ";background:#fdf8ea}",
  ".bk-reset{cursor:pointer;border:2px solid " + PINK + ";border-radius:12px;padding:8px 12px;font-size:13px;font-weight:800;font-family:inherit;color:" + PINK_D + ";background:#ffffff}",
  ".bk-count{font-size:12px;font-weight:700;color:#5c7066}",
  ".bk-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:18px 10px;padding:16px 10px 14px;border:2px dotted " + BLUE + ";border-radius:18px;background:linear-gradient(180deg,#eef8f2 0%,#ffffff 100%);align-items:start}",
  ".bk-tile{position:relative;display:flex;flex-direction:column;gap:3px;border:none;background:transparent;padding:0 0 8px;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0;border-bottom:7px solid #b9905a;border-radius:0 0 3px 3px;box-shadow:0 6px 0 -3px rgba(120,80,40,0.18)}",
  ".bk-cover{position:relative;width:100%;aspect-ratio:2/3;border-radius:5px 11px 11px 5px;overflow:hidden;box-shadow:3px 4px 9px rgba(20,60,45,0.28),inset 0 0 0 1px rgba(255,255,255,0.18);background:#e3f5ec}",
  ".bk-cimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}",
  ".bk-noimg{display:flex;align-items:center;justify-content:center;padding:10px;font-weight:900;font-size:12px;color:" + BLUE_D + ";text-align:center;overflow-wrap:anywhere}",
  ".bk-cg{position:absolute;right:5px;top:5px;font-size:9px;font-weight:800;border-radius:999px;padding:1px 6px;background:rgba(255,253,246,0.92);color:" + BLUE_D + ";box-shadow:0 1px 3px rgba(0,0,0,0.25)}",
  ".bk-co{position:absolute;left:5px;bottom:5px;font-size:9px;font-weight:800;border-radius:999px;padding:1px 6px;background:" + PINK + ";color:#3d2a00;box-shadow:0 1px 3px rgba(0,0,0,0.25)}",
  ".bk-thumb{width:44px;height:62px;border-radius:4px 7px 7px 4px;overflow:hidden;background:#e3f5ec;box-shadow:1px 2px 5px rgba(20,60,45,0.25);position:relative}",
  ".bk-thumb img{width:100%;height:100%;object-fit:cover;display:block}",
  ".bk-popthumb{border:none;background:transparent;padding:0;cursor:pointer;min-width:0}",
  ".bk-ti{font-size:12.5px;font-weight:800;line-height:1.25;margin-top:4px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}",
  ".bk-tz{font-size:11px;color:#5c7066;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-foot{display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:11px;font-weight:800;color:" + BLUE_D + "}",
  ".bk-like{color:" + PINK_D + "}",
  ".bk-sentinel{text-align:center;font-size:12.5px;font-weight:800;color:#5c7066;padding:6px 0 2px;min-height:20px}",
  ".bk-none{border:2px dashed " + PINK + ";border-radius:16px;padding:16px;text-align:center;font-size:13.5px;font-weight:700;background:#fdf8ea}",
  ".bk-tile.on{border-bottom-color:" + PINK + "}",
  ".bk-tile.on .bk-cover{box-shadow:0 0 0 3px " + PINK + ",3px 4px 9px rgba(20,60,45,0.28)}",
  ".bk-detail{grid-column:1 / -1;position:relative;width:100%;background:" + PAPER + ";border-radius:20px;border:3px solid " + BLUE + ";padding:12px 14px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;box-shadow:0 6px 18px rgba(31,157,114,0.18);margin:2px 0 6px;scroll-margin:12px}",
  ".bk-dhead{display:flex;justify-content:space-between;align-items:center;gap:8px}",
  ".bk-dlbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + BLUE_D + "}",
  ".bk-close2{align-self:center}",
  ".bk-morewrap{display:flex;justify-content:center;padding:2px 0}",
  ".bk-more{cursor:pointer;border:2px solid " + BLUE + ";border-radius:999px;padding:10px 22px;font-size:14px;font-weight:900;font-family:inherit;color:#ffffff;background:" + BLUE + ";box-shadow:0 3px 8px rgba(31,157,114,0.3)}",
  ".bk-close{align-self:flex-end;cursor:pointer;border:none;background:" + BLUE + ";color:#ffffff;border-radius:10px;padding:7px 12px;font-size:13px;font-weight:800;font-family:inherit}",
  ".bk-dtop{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:start}",
  ".bk-dcover{min-width:0}",
  ".bk-dinfo{min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".bk-dti{font-family:" + DISPLAY + ";font-weight:900;font-size:19px;line-height:1.2;color:" + BLUE_D + ";overflow-wrap:anywhere;margin-bottom:4px}",
  ".bk-dmeta{font-size:13px;line-height:1.4}",
  ".bk-lbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + PINK_D + ";margin-bottom:3px}",
  ".bk-syn{border:2px solid " + PINK + ";border-radius:16px;background:#fdf8ea;padding:10px 12px;font-size:14px;line-height:1.5}",
  ".bk-synhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}",
  ".bk-synhead .bk-lbl{margin-bottom:0}",
  ".bk-orig{cursor:pointer;border:1.5px solid " + PINK + ";border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:800;font-family:inherit;color:" + PINK_D + ";background:#ffffff;white-space:nowrap}",
  ".bk-synp{margin:0 0 6px;white-space:pre-line;overflow-wrap:anywhere}.bk-synp:last-child{margin-bottom:0}",
  ".bk-dtags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
  ".bk-dtags .bk-lbl{width:100%}",
  ".bk-tag{font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#dff3e9;color:" + BLUE_D + ";border:1.5px solid rgba(31,157,114,0.25)}",
  ".bk-tag.coral{background:#fbefcf;color:" + PINK_D + ";border-color:#ecd9a6}",
  ".bk-open{display:block;text-align:center;padding:12px 14px;border-radius:14px;background:" + PINK + ";color:#3d2a00;font-size:15px;font-weight:900;text-decoration:none;box-shadow:0 3px 8px rgba(138,100,20,0.35)}",
  ".bk-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
  ".bk-stat{border:2px solid #cfe9dc;border-radius:18px;background:#ffffff;box-shadow:0 4px 10px rgba(31,157,114,0.10);text-align:center;padding:9px 4px}",
  ".bk-stat b{display:block;font-family:" + DISPLAY + ";font-weight:900;font-size:22px;color:" + BLUE_D + "}",
  ".bk-stat small{font-size:11px;font-weight:700;color:#3d554a}",
  ".bk-range{text-align:center;font-size:13px;font-weight:800;color:#3d554a;line-height:1.5}",
  ".bk-sect{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".bk-sect span{font-family:" + DISPLAY + ";font-weight:900;font-size:17px;background:#ffffff;color:" + BLUE_D + ";border:2px solid " + BLUE + ";box-shadow:0 3px 8px rgba(31,157,114,0.16);padding:4px 16px;border-radius:999px}",
  ".bk-sect i{flex:1;height:0;border-top:3px dotted " + PINK + "}",
  ".bk-toptags{display:flex;flex-wrap:wrap;gap:6px}",
  ".bk-toc{display:grid;grid-template-columns:1fr;gap:7px}",
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #cfe9dc;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(31,157,114,0.08)}",
  ".bk-toc small{font-weight:600;color:#5c7066;font-size:11.5px;text-align:right}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:nowrap;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-help{border:2px solid #cfe9dc;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;line-height:1.5}",
  ".bk-credit{border:2px solid #cfe9dc;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".bk-credit a{color:" + BLUE_D + "}",
  ".bk-note{font-weight:500;font-size:11.5px;color:#5c7066;margin-top:3px}",
  ".bk-pop{display:flex;flex-direction:column;gap:8px;margin-top:4px}",
  ".bk-popsub{font-size:12.5px;font-weight:700;color:#5c7066;text-align:center}",
  ".bk-poplist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}",
  ".bk-popitem{display:block;border:2px solid #cfe9dc;border-radius:16px;background:#ffffff;box-shadow:0 3px 8px rgba(31,157,114,0.08);overflow:hidden}",
  ".bk-popitem.on{border-color:" + PINK + "}",
  ".bk-poprow{display:grid;grid-template-columns:30px 44px minmax(0,1fr) 62px;gap:8px;align-items:center;padding:8px}",
  ".bk-rank{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9px 12px 12px 9px;font-family:" + DISPLAY + ";font-weight:900;font-size:14px;color:#ffffff;background:" + BLUE + "}",
  ".bk-rank.top1{background:linear-gradient(135deg,#f6c445,#d99a12);color:#3d2a00}",
  ".bk-rank.top2{background:linear-gradient(135deg,#dfe4ee,#a9b2c4);color:#2b3245}",
  ".bk-rank.top3{background:linear-gradient(135deg,#e6a877,#b9743f);color:#3a1d08}",
  ".bk-popmain{display:flex;flex-direction:column;gap:2px;border:none;background:transparent;padding:0;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0}",
  ".bk-popti{font-size:14px;font-weight:900;line-height:1.25;color:" + BLUE_D + ";overflow-wrap:anywhere}",
  ".bk-popa{font-size:12px;font-weight:700;color:#5c7066;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-popmeta{display:flex;flex-wrap:wrap;gap:4px 8px;font-size:11.5px;font-weight:800;color:#3d554a;align-items:center}",
  ".bk-popk{color:" + PINK_D + "}",
  ".bk-popst{border-radius:999px;padding:0 7px;background:#dff3e9;color:" + BLUE_D + "}",
  ".bk-popst.wip{background:#fbefcf;color:" + PINK_D + "}",
  ".bk-poplink{display:block;text-align:center;text-decoration:none;font-size:11px;font-weight:900;line-height:1.2;color:#3d2a00;background:" + PINK + ";border-radius:12px;padding:7px 4px;box-shadow:0 2px 6px rgba(138,100,20,0.3)}",
  ".bk-popitem .bk-detail{margin:0 6px 8px;width:auto}",
  "@media (min-width: 600px){.bk-shelf{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:22px 14px}.bk-detail{max-width:760px;justify-self:center}.bk-dtop{grid-template-columns:160px 1fr}.bk-stats{grid-template-columns:repeat(4,1fr)}}",
  "@media (min-width: 760px){.bk-toc{grid-template-columns:1fr 1fr}.bk-root{padding:16px}.bk-title{font-size:36px}}",
  "@media (max-width: 360px){.bk-shelf{grid-template-columns:repeat(2,1fr)}.bk-dtop{grid-template-columns:100px 1fr}}",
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
        {INFO || NAV.length < 2 ? null : <ShelfNav />}
        {INFO ? <Home /> : <Catalog />}
        <Popular />
        {NAV.length < 2 ? null : <ShelfNav />}
        <footer className="bk-credit">
          <div>Sumber: <a href={SITE} target="_blank" rel="noopener noreferrer">{SITE_LABEL}</a> ↗</div>
          <div className="bk-note">Katalog ini hanya memuat data singkat tiap manga (judul, sampul, penulis, genre, status, jumlah chapter, skor, dan deskripsi). Halaman manganya tidak disalin; untuk membaca, buka judul tersebut di Mangago.</div>
        </footer>
      </div>
    </Page>
  );
}
