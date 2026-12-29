import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 25";
const SUMMARY = "Rak 25 (Season 4): Manga #3.313–#3.450 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 25";
const SUB = "Season 4 · Manga #3.313–#3.450 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s4","title":"← Season 4 · Rak 25–32","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false},{"key":"m25","title":"Rak 25","sub":"#3.313–#3.450 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a93fae27-2e0f-4263-97a2-ed5e14dc561e","current":true},{"key":"m26","title":"Rak 26","sub":"#3.451–#3.588 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4808fafd-78f7-4f78-9ce9-6b4dcdeada97","current":false},{"key":"m27","title":"Rak 27","sub":"#3.589–#3.726 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4b2260b1-8760-492d-b0aa-842ae0c678c7","current":false},{"key":"m28","title":"Rak 28","sub":"#3.727–#3.864 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5296931e-fb3e-4180-b929-cb601dd7e7ed","current":false},{"key":"m29","title":"Rak 29","sub":"#3.865–#4.002 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d7ea7045-b497-4cd1-9004-f82c1f004a14","current":false},{"key":"m30","title":"Rak 30","sub":"#4.003–#4.140 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/87ed2e64-5024-4428-9de1-32283e7e8edd","current":false},{"key":"m31","title":"Rak 31","sub":"#4.141–#4.278 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/12730282-144a-45ce-8a3a-0d01efae7272","current":false},{"key":"m32","title":"Rak 32","sub":"#4.279–#4.415 · 137 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d7f6605-75c5-4ee7-a850-24bb5dd0807c","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["Girl @ Girl","Mani",0,1,1,7.7,21,"16.4.6.3","","",2522,1957,"../assets/0c74c72f982a9230c21ca44e.webp","https://www.mangago.me/read-manga/girl_girl/",3313],["Walk With Me (ugawa Hiroki)","Ugawa Hiroki",1,1,2,7.5,43,"30.6","","Walk Wit Me",1958,0,"../assets/ebe2464f556865198a1f2f32.webp","https://www.mangago.me/read-manga/walk_with_me_ugawa_hiroki/",3314],["Cigarette Liar","Yamamoto Mamo",1,1,1,8.7,43,"30.4","","",0,1958,"../assets/86bce5a547c09db65f2d1732.webp","https://www.mangago.me/read-manga/cigarette_liar/",3315],["Lunchtime","Uno Zinnia",1,1,1,7.8,34,"20.4.6","","",2525,1959,"../assets/bd5f7a06a3a6b8b431f013ea.webp","https://www.mangago.me/read-manga/lunchtime/",3316],["She's a Cancer","@toyo_saka",1,1,1,9.3,229,"4.2.3","Translated by Red String","",0,1960,"../assets/84d0d96855a6d46021f5cd3b.webp","https://www.mangago.me/read-manga/she_s_a_cancer/",3317],["K-ON! - Aruku Youna Hayasa de (Doujinshi)","Super Sentou (Circle)",1,0,2,8.6,18,"20.6","","K-ON! dj - Aruku Youna Hayasa de",1960,0,"../assets/fb2c462e766e254f5cf109b7.webp","https://www.mangago.me/read-manga/k_on_aruku_youna_hayasa_de_doujinshi/",3318],["Aikatsu! Dj - Sweet Bitter Kiss","C.o.2 (kaosu Nigou)",0,0,2,9.0,2,"20.1.4","Pairing: Ran x Yurika","",0,1961,"../assets/98878d4354b3a7802f548d46.webp","https://www.mangago.me/read-manga/aikatsu_dj_sweet_bitter_kiss/",3319],["Touhou - Yuusuzumi (Doujinshi)","Tamagoyaki (Circle)",1,0,2,6.4,14,"0.20.19.6","","夕涼み; Touhou dj - Cooling Off in the Evening; Touhou dj - Yuusuzumi",1962,0,"../assets/fd464fb7d8576aaba6cbe35f.webp","https://www.mangago.me/read-manga/touhou_yuusuzumi_doujinshi/",3320],["Hana No Yurina Gumi","Koume Keito",1,1,2,7.8,10,"0.30.3.4","","",0,1962,"../assets/b0ff56265d2a0f78d084d125.webp","https://www.mangago.me/read-manga/hana_no_yurina_gumi/",3321],["Kantai Collection Dj - Hello & Hello","Youkanchi (cosmic)",0,0,2,10.0,1,"20.1.4","Pairing: Mutsu x Nagato","",0,1963,"../assets/76d39f9c505f53a10c9b6acb.webp","https://www.mangago.me/read-manga/kantai_collection_dj_hello_hello/",3322],["Unripe Fruit","Tamamusi",1,1,1,8.2,77,"6","Yuri love...","青い果実",1964,0,"../assets/e06253069dd9a86a6e364bdb.webp","https://www.mangago.me/read-manga/unripe_fruit/",3323],["Dokidoki! PreCure - Sore wa, Ai dayo (Doujinshi)","Shiratamako (Circle)",1,1,2,9.0,6,"20.4","","Doki Doki! PreCure dj - Sore wa, Ai dayo; Doki Doki! Pretty Cure dj - That is Love; Dokidoki! PreCure dj - Sore wa, Ai dayo; Heart-Pounding! Pretty Cure dj - That is Love",0,1964,"../assets/27fc0c41deff8475ff51d171.webp","https://www.mangago.me/read-manga/dokidoki_precure_sore_wa_ai_dayo_doujinshi/",3324],["Watashi no Iinchou","Kurotsuki Natsuki",1,1,1,8.3,46,"2.6","Toono has been having her class rep supervise her swimming practice. The two have never been together much before and have nothing in common. What could Toono's real reason for asking her class rep this favor be?","Mi representante de clase; My Class Rep",1965,0,"../assets/d5442caad84c69a04898f670.webp","https://www.mangago.me/read-manga/watashi_no_iinchou/",3325],["Another Wonderful Day","Harushion",0,0,5,8.7,35,"2.4","\"My favourite idol is getting married... to me.\"\nHagoromo Mashiro is the centre of the popular idol group \"Full Colorful\".\nHer favourite idol is Okuma Akari, a new recruit who recently joined the group.\nOne day, the two are summoned by the president of their agency and told they are to form a unit based on the concept of \"marriage\"!","Another Wonderful Day今日も佳き日",0,1965,"../assets/e85997eb42de810f0abd894d.webp","https://www.mangago.me/read-manga/kyou_mo_yoki_hi/",3326],["Saki - eat my heart (Doujinshi)","Hakka-Ya (Circle)",1,1,1,7.6,9,"20.3.4.5","","Saki dj - eat my heart",0,1966,"../assets/44e96ee68c824ebb0697ea02.webp","https://www.mangago.me/read-manga/saki_eat_my_heart_doujinshi/",3327],["The Flower Thief and the White Rose Prince","Shimizu Hikarino",1,1,1,8.5,144,"6.30.2","","花棒と白薔薇王子",1967,0,"../assets/5574a5cde5d728fb792129f4.webp","https://www.mangago.me/read-manga/the_flower_thief_and_the_white_rose_prince/",3328],["Sumika","Sagami",1,1,1,8.0,24,"30.4","","スミカ",0,1967,"../assets/1cdc323bc1f28f47490afb5b.webp","https://www.mangago.me/read-manga/sumika/",3329],["Touch You, Touch me","Renjou Hani",1,1,1,8.0,137,"6.3","","触りたいし、触られたい",1968,0,"../assets/93a9ebad8e78464d9823dfe5.webp","https://www.mangago.me/read-manga/touch_you_touch_me/",3330],["Rinne No Lagrange Dj - Kamogawa Love","M&m★, Madoka Hoshino",1,1,1,9.3,8,"20.4","","",0,1968,"../assets/961593007cc8fcfe5daa0873.webp","https://www.mangago.me/read-manga/rinne_no_lagrange_dj_kamogawa_love/",3331],["Pripara Dj - First Night","Jagabata (oimo)",1,1,1,7.5,27,"20.6","Pairing: Hibiki x Fuwari","",1969,0,"../assets/193b15e7c639c8b5818151d8.webp","https://www.mangago.me/read-manga/pripara_dj_first_night/",3332],["Mahou Shoujo Madoka Magica Dj - Arukano","Kinokonabe Hinanjo (maitake)",0,1,1,9.6,16,"0.20.4","Pairing: Homura x Madoka","魔法少女まどかマギカ dj - アルカノ; Puella Magi Madoka Magica dj - Ultikano",0,1969,"","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_arukano/",3333],["The Red Demon Who Cried \"moe!\"","Ruri Hozuki, Sakura Shio",1,1,1,7.3,36,"0.12.30.6","A Yurimm Fairy Tale.","",1970,0,"../assets/f260ba91a4080a8cdc7abed8.webp","https://www.mangago.me/read-manga/the_red_demon_who_cried_moe/",3334],["Touhou - Tsuki to Chou to Kuro Maid (Doujinshi)","Sapuri, Kiseki Mizuse",1,1,1,7.3,3,"20.4","A day in scarlet devil mansion. Sakuya planning a picnic for Remilia. Remi x Sakuya","The Moon, Butterfly, and Black Maid; 月と蝶と黒メイド",0,1970,"../assets/57641ce0d17bf1777e3ff645.webp","https://www.mangago.me/read-manga/touhou_tsuki_to_chou_to_kuro_maid_doujinshi/",3335],["Distortion","Mimoto",0,1,1,8.6,63,"10.2.4.1","","",0,1971,"../assets/9b7af53c499c5df9514ed884.webp","https://www.mangago.me/read-manga/distortion/",3336],["Laura","Mesaasa",0,1,1,7.5,25,"7.6.9.2.4","A Korean Author, at a verge of death suddenly remembers what she had done to her favourite character, \"Laura\" which she made the life of Laura miserable. She apologized for her wrongdoing before dying. After she finally says goodbye, she suddenly got reincarnated to the body of Laura!? And more, Laura is the villainess?!? And not the miserable Supporting character she wrote? What Would she do?","",2528,1972,"../assets/63acb43b9e81c805b6a97d77.webp","https://www.mangago.me/read-manga/laura/",3337],["Daga Kotowaru","Suzuki Senpai",0,1,1,8.9,131,"0.3.6","Links:Author's PixivAuthor's Twitter","Girl Who Can't Say No",1972,0,"../assets/34b549419e9a1e2465a99a0b.webp","https://www.mangago.me/read-manga/daga_kotowaru/",3338],["Mahou Shoujo Lyrical Nanoha - the storm of a first love (Doujinshi)","Rocket Nenryou*21 (Circle)",1,1,1,9.1,7,"20.4","A doujin about young Fate going through the troubles of falling in love for the first time with Nanoha, and not knowing what to do.","Magical Girl Lyrical Nanoha dj - the storm of a first love; Mahou Shoujo Lyrical Nanoha dj - the storm of a first love",0,1973,"../assets/4b1d8da2a45875725b3699cd.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_the_storm_of_a_first_love_doujinshi/",3339],["Alien From Yuri","Manishi Mari",1,1,1,8.1,24,"30.2.3.4.22","Sae is in love with her senpai, Hitomi. When the time came to actually confess to her, however, she instead blurted out a ridiculous lie about being an alien. How will Sae correct her mistake, and what future is in store for the two?","",0,1974,"../assets/7070005d2db047bac066eed1.webp","https://www.mangago.me/read-manga/alien_from_yuri/",3340],["Mahou Shoujo Lyrical Nanoha - Pieta (Doujinshi)","Hachikai (Circle)",1,1,1,7.6,15,"20.5.6","A short doujinshi about Fate having a nightmare about her infancy, and Nanoha comforting her. There is also a small extra story at the end.","Magical Girl Lyrical dj - Pieta; Mahou Shoujo Lyrical Nanoha dj - Pieta",1974,0,"../assets/b0ea4105f11e741b394caa87.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_pieta_doujinshi/",3341],["Shoujo Kageki Revue Starlight - You Are Mine","Tada",0,1,1,8.3,26,"20.14.16.6.2.3.4","Tendou Maya and Saijou Claudine have finally entered into a relationship after three years of maintaining a friendly rivalry at Seisho Academy. As they're about to cross the line into more intimate territory, Maya is startled by Claudine's sudden tears and worries that she might have overstepped.\n[ Yuri MayaKuro (Maya x Claudine) One-Shot Doujinshi ]\nSource Anime: Shoujo Kageki Revue Starlight\nPairing: Tendou Maya and Saijou Claudine","",2530,1975,"../assets/496dc1488d2b227bb7014eeb.webp","https://www.mangago.me/read-manga/shoujo_kageki_revue_starlight_you_are_mine_doujinshi/",3342],["Otome Game: I, The Heroine Will Be Your Savior! (GL)","Zerin_Lee, Sage_Auger, Myka",0,0,2,9.2,93,"11.6.3.12.7","A streamer who had thousands of fans in Japan, who loved otome games, reviews them posting online and making a living out of streaming.\nOne day one of her fans sent her a very horrible rated otome game but since she was curious and it was her passion to rate every otome game that ever existed, she downloaded it and played it for the whole day. \"What the heck?! All the love interests are horrible on this game?!\"\nThe production company who made the game, [Love Lily Blossom Otome Game]. Such a long name by the way, made all the love interest have some sort of distorted personality and even if the heroine does end up with one of them, she'll be either locked in the love interest's mansion, exiled, or will be the love interest's slave?!\nOnly the villainess was the only sensible one but even she got the worst ending too for being engaged with the crown prince- and dying at every route she's on.\n\"The author of this game is... psychotic. Why invest a Millions of Yen in a game like this? I wish I could save the Villainess myself.\"\nOne day, she suddenly dies and realizes she's not in her own body anymore. She was being pinned down by the Villainess in the wall proceeding to threaten her. \"If you don't leave the crown prince alone. I'll have no choice but to use other ways to shut you up.\" she says coldly, glaring at the cowering girl.\nWell that was the Villainess thought but the former streamer was just so confused and excited she couldn't help but shout- \"I-I'm the Heroine of Love Lily Bloom?!\"\nThe Villainess looked at her weirdly once the Heroine was eyed leveled with her gaze. Those pupils dilated and seemed to have formed heart shapes irises. \"You-! I'm going to save you!\"\nI, The Heroine Will Be Your Savior!","",1975,0,"../assets/caaf7cb47384e469a56caf07.webp","https://www.mangago.me/read-manga/otome_game_i_the_heroine_will_be_your_savior_gl/",3343],["Autumn Sleepiness","Arata Toshihira",1,1,1,7.1,22,"1.30.3.4","The 9th oneshot in Yuri Tengoku Anthology;\nIn \"Autumn Sleepiness,\" two girls are stuck coming into school on a Sunday to do work for the Student Council. But why is one of them so sleepy? (from Lililicious)","",0,1976,"../assets/c359f8905f7b96695b4d39e8.webp","https://www.mangago.me/read-manga/autumn_sleepiness/",3344],["Mamakko Circle","Mizuiro Megane, Pink-noise (circle)",1,1,1,6.9,35,"6","Five tales of mother-daughter yuri shenanigans each told from two perspectives.","Mother-Daughter Circle; ママっ娘サークル",1977,0,"../assets/0ae9228ebd44d13ab6059105.webp","https://www.mangago.me/read-manga/mamakko_circle/",3345],["Hon no Tomodachi","SASADA Asuka",1,1,1,8.2,23,"4","","",0,1977,"../assets/da04362ad33c294c3512f7b9.webp","https://www.mangago.me/read-manga/hon_no_tomodachi/",3346],["Watashi ga Motenai no wa Dou Kangaetemo Omaera ga Warui! - Since I'm Not Popular, I'll Crackship","Kajino",0,1,1,7.0,44,"6.8.20.30.3","https://www.pixiv.net/en/artworks/65745912","Motenai shi Katte ni Kuttsukeru; モテないし勝手にくっつける",1978,0,"../assets/041232f510c48c0536772945.webp","https://www.mangago.me/read-manga/watashi_ga_motenai_no_wa_dou_kangaetemo_omaera_ga_warui_since_i_m_not_popular_i_ll_crackship/",3347],["Love Live! Dj - Nicomaki Nyamazing","Harapeko Monster, Oronamin-day",1,1,1,8.0,2,"0.20.3.4","","",0,1978,"../assets/e85e4991a7941b84d1c24ac1.webp","https://www.mangago.me/read-manga/love_live_dj_nicomaki_nyamazing/",3348],["A Bud in Secret","Shirakabe Takumi",0,1,1,8.9,45,"4.30.5","A young woman meets an old friend she once kept a secret for.","Himitsu no Tsubomi; ひみつの蕾",0,1979,"../assets/23f6c1d811fdf6987beed3ad.webp","https://www.mangago.me/read-manga/a_bud_in_secret/",3349],["Mio Post (Nishi Uko)","Nishi Uko",1,1,1,8.5,81,"6","A woman wants to find out more about a woman she sees on the train.","",1980,0,"../assets/84428a6e1d594b26dd36c50b.webp","https://www.mangago.me/read-manga/mio_post_nishi_uko/",3350],["Anne Happy♪Anthology Comic Kichi","Homura Subaru, Various",0,1,1,7.8,26,"4.0.3","","Anne Happy Anthology Comic: Good Luck; あんハピ♪アンソロジーコミック 吉",0,1980,"../assets/26def0ebc1e65919cdf77e27.webp","https://www.mangago.me/read-manga/anne_happy_anthology_comic_kichi/",3351],["Oyu de Hokorobu Yukime Senpai","Misu Shinya",0,0,3,9.4,122,"0.6.1.5","Nukumi Meguri is a clumsy new OL at a soap company. Her supervisor Yukime-senpai is beautiful and smart, always working efficiently. Nukumi admires Yukime-senpai greatly and wants to get along with her, but it's difficult when Yukime is so cold and intimidating at work. Until one day, She ran into Yukime at a bath house. As they sat together in the hot-spring bath, Yukime's expression finally seemed to relax and lighten up.","Yukime-senpai Unwinds in the Bath; お湯でほころぶ雪芽先輩; 在浴池裡綻放的雪芽前輩",1981,0,"../assets/d52393bbf7193197c421eb15.webp","https://www.mangago.me/read-manga/oyu_de_hokorobu_yukime_senpai/",3352],["Angel Drop","Komoda",1,1,1,7.3,39,"4","A short story about 2 sisters.","エンジェル・ドロップ",0,1981,"../assets/16d31159ad30c529fb4a14d1.webp","https://www.mangago.me/read-manga/angel_drop/",3353],["VOCALOID - Fluffy (Doujinshi)","Utaori",0,1,1,8.4,14,"0.20.4","Miku x Luka","VOCALOID dj - Fluffy",0,1982,"../assets/5bbf8fe0d8ae1148e700fa39.webp","https://www.mangago.me/read-manga/vocaloid_fluffy_doujinshi/",3354],["Three companies in business","Kao Shitou, Qi Sansan",0,0,2,9.5,324,"6.1","","",1983,0,"../assets/2591d484ea348bd5fda78789.webp","https://www.mangago.me/read-manga/three_companies_in_business/",3355],["Toshishita Oogataken Onna×Toshiue Seikaku Otokomae Onna Series","Hattori Suzume",0,0,6,9.2,109,"4.2.5","","Toshishita Oogataken Onna×Toshiue Seikaku Otokomae Onna Series, 年下大型犬女×年上性格男前女シリーズ; さざめとりお, Sazame And Rio, Sazame to Rio",0,1983,"../assets/9178a2d6cee06199e9fcbe2d.webp","https://www.mangago.me/read-manga/younger_large_dog_type_woman_older_manly_woman_series/",3356],["Mata Ashita, Ano Seki de.","Yudepan",1,1,1,8.9,239,"6.5","","また明日、あの席で。; See you tomorrow, at the usual place",1984,0,"../assets/b7f1aa9d29f083c0172eeda2.webp","https://www.mangago.me/read-manga/mata_ashita_ano_seki_de/",3357],["Touhou - DEEP RED (Doujinshi)","Banpai Akira",1,0,2,7.1,7,"0.20.1.4","Two short stories about the Scarlet Devil Mansion, one by Minakata Sunao and one by Banpai Akira.","Touhou dj - Deep Red",0,1984,"../assets/f9d3011af369ac1bb566d7a2.webp","https://www.mangago.me/read-manga/touhou_deep_red_doujinshi/",3358],["Sandals","Takahashi Mako",1,1,1,6.8,31,"3.6.30","","",1985,0,"../assets/02f6804683fc1217afc1382e.webp","https://www.mangago.me/read-manga/sandals/",3359],["Touhou - Insignia (Doujinshi)","Faintly Citrus, Honokan",1,1,2,7.3,3,"20.1.12.4","Alice receives an invitation to the Scarlet Devil Mansion, for what will be a quite surprising reason.","インシグニア; Touhou - Insignia; Touhou dj - Insignia",0,1985,"../assets/7e0e48eeb0f6f2ac1f65544e.webp","https://www.mangago.me/read-manga/touhou_insignia_doujinshi/",3360],["Love Live! Dj - Nikuya No Nico-chan","Fugace",1,1,1,9.4,17,"20.4.5","Alternate story featuring Nico as the daughter of a family that owns a butcher shop and Maki as one of their regular customers.","Love Live! dj - Nico-chan of Butcher",0,1986,"../assets/cc079a44e7672e3abab56542.webp","https://www.mangago.me/read-manga/love_live_dj_nikuya_no_nico_chan/",3361],["All of This World is a Cat's Dream","Hakamada Mera",1,1,1,8.0,52,"6.4.2.5.20.1","","",2534,1987,"../assets/ea3f9ae52877ac565dd0413d.webp","https://www.mangago.me/read-manga/all_of_this_world_is_a_cat_s_dream/",3362],["Perversion is Just a Part of Love","Mani",1,1,2,7.1,35,"6","","",1987,0,"../assets/eb1c31f9a6ffa35a5252b125.webp","https://www.mangago.me/read-manga/perversion_is_just_a_part_of_love/",3363],["Yappari Idol","Araki Kanao",1,1,1,6.4,10,"0.30.4","Young idol is a lesbian, so gropes and kisses another idol.","やっぱりアイドル",0,1988,"../assets/558c319e1b4156c8eecfd8ec.webp","https://www.mangago.me/read-manga/yappari_idol/",3364],["Touhou - Yuuka and Alice's Pink-colored Sunflower Field (Doujinshi)","Shako, Cha-Rin",1,1,1,4.0,1,"20.4","Yuuka x Alice anthology.","幽香とアリスの桃色空間向日葵畑",0,1989,"../assets/f5da49b11c435965cf3eb136.webp","https://www.mangago.me/read-manga/touhou_yuuka_and_alices_pink_colored_sunflower_field_doujinshi/",3365],["That's Puberty For You ❤","Morino",0,1,1,9.1,224,"6.30.3","","思春期だからね❤",1990,0,"../assets/5a8851160c6d5324bae0b180.webp","https://www.mangago.me/read-manga/that_s_puberty_for_you/",3366],["Because you are a Red Rose","Mokuzuko",0,1,1,9.0,47,"4.1.30.2.5","Miss Hanakoi is a beautiful woman who only has eyes for the color red and her beloved roses. A male companion and frequent guest of her garden parties finds this all very unsettling, and begins to realize there might be more to his fellow guests than he originally imagined.","あなたが赤い薔薇だから",0,1990,"../assets/a688414ea7123f6ff64bac1a.webp","https://www.mangago.me/read-manga/because_you_are_a_red_rose/",3367],["Efude to Kurokinu","Shibaura Harumi",0,1,1,7.9,96,"14.6.1","One day, an application to be a model for a beauty portrait arrives. A shocking truth is revealed when old friends reunite for the first time in many years.","絵筆と黒絹; Paintbrushes and Black Silk",1991,0,"../assets/12dead40ac4f13542c4e73f3.webp","https://www.mangago.me/read-manga/efude_to_kurokinu/",3368],["Mahou Shoujo Madoka★Magica - Nakanaori no Housoku (Doujinshi)","Gumichoco",1,1,1,8.0,7,"0.20.4.5","Pairing: Kyouko x Sayaka","魔法少女まどかマギカ dj - 仲直りの法則; Mahou Shoujo Madoka Magica dj - The Rules of Making Up",0,1991,"../assets/92e5f3c27c6cdc7408551d9e.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_nakanaori_no_housoku_doujinshi/",3369],["A Girl Falls In Love With a Boy","Vitaone, Wakui Souta",0,0,3,8.9,52,"0.4.6","","男の子に恋する女の子の話",2535,1992,"../assets/12541fb298672e64c472e738.webp","https://www.mangago.me/read-manga/a_girl_falls_in_love_with_a_boy/",3370],["A Gyaru With Zero Self-Restraint","Sezaki Umi",1,1,1,8.6,109,"4.6","More gyaru yuri from Sezaki UmiLinks: Artist’s Pixiv Artist’s Twitter","Enryo Zero no Gyaru.; 遠慮ゼロのギャル。",2536,1993,"../assets/a2c514ec150015be06655ec5.webp","https://www.mangago.me/read-manga/a_gyaru_with_zero_self_restraint/",3371],["Natsu Koi","Shino Hirofumi",1,1,1,9.5,182,"2.6","Yuri hime oneshot","natsukoi; Summer Love; ナツコイ",1993,0,"../assets/fb6325aaad5a87be2d64f3d6.webp","https://www.mangago.me/read-manga/natsu_koi/",3372],["Pripara Dj - Devil & En Chu","Soramimi (mytyl)",1,1,1,7.9,22,"20.6","Pairing: Mikan x Aroma","デビ&エンchu; Pripara dj - Devi & En Chu",1994,0,"../assets/07dc3e3ad6f673c9ec0e1a05.webp","https://www.mangago.me/read-manga/pripara_dj_devil_en_chu/",3373],["Tropical Ririon","Imura Ei",1,1,2,8.1,17,"30.4","From Hot Cakes:\nA tale of two girls torn between following the laws of their tribe or their hearts…","",0,1994,"../assets/97e19b13a176246360d229f8.webp","https://www.mangago.me/read-manga/tropical_ririon/",3374],["Love My Poem","Araki Kanao",1,1,1,7.9,18,"30.4","","ポエムに恋して; Poem ni Koi Shite; Poem ni Koishite",0,1995,"../assets/16aed71bd617ce19eb517246.webp","https://www.mangago.me/read-manga/love_my_poem/",3375],["August 31","Alt.",1,1,1,8.2,86,"2.4.6","The summer you really love is about to end.Links: Artist’s Pixiv Artist’s Twitter Artist’s Fanbox","31 Agustus; 8月31日",2541,1996,"../assets/44285497fa8fd182c604d2ed.webp","https://www.mangago.me/read-manga/august_31/",3376],["BanG Dream! - Yukina, I Love You (Doujinshi)","Shiba Yuka",0,0,4,8.3,32,"6.20","","",1996,0,"../assets/2be4afcfb3765aa3b0387a5f.webp","https://www.mangago.me/read-manga/bang_dream_yukina_i_love_you_doujinshi/",3377],["Kantai Collection Dj - Kashiyuri - Kashima, Yuri Ni Satoru Samemashita","Doyagaobyo (bokkun)",0,0,2,8.8,5,"20.19.4","Pairing: Admiral x Kashima","艦隊これくしょん dj - かしゆり~鹿島、百合に覚醒めました~; Kantai Collection dj - KashiYuri - Kashima Awakened to Yuri",0,1997,"../assets/f0846a456a8571b2a0bbcea1.webp","https://www.mangago.me/read-manga/kantai_collection_dj_kashiyuri_kashima_yuri_ni_satoru_samemashita/",3378],["A Bride who Fled from her own Wedding, and a Female Bartender a Few Blocks Away from the Wedding Venue","Mrmk Z",0,1,1,9.0,308,"6.0.30.2","[url=https://twitter.com/mrmk_z][img]https://i.imgur.com/dQCXZkU.png[/img] Author’s Twitter[/url]","自分の結婚式場から脱出した花嫁と結婚式場から数区画はなれた所の女性バーテンダー",1998,0,"../assets/a5e42f0a9305b7af5c51f729.webp","https://www.mangago.me/read-manga/a_bride_who_fled_from_her_own_wedding_and_a_female_bartender_a_few_blocks_away_from_the_wedding_venue/",3379],["The Senpai of the Art Club","Inui / Byte.",0,0,2,9.2,76,"2.4.3.5","","美術部の先輩",0,1998,"../assets/5943b5361d38033b94977b24.webp","https://www.mangago.me/read-manga/the_senpai_of_the_art_club/",3380],["Gokumon Nadeshiko Koko ni Ari","Fushimi Nanao",0,0,11,9.4,65,"6.17.18.22","The Gokumon House, a bloodline originating from hell. Within the mystery-filled ancient city of Kyoto stands their citadel; they are feared not only by the seedy underworld of sorcery, but by monsters too.\nGokumon Nadeshiko, a descendant of this cursed family, is fated to devour monsters. A most beautiful girl, born from the flames of cremation; her very being brings about bad omens.\nHowever... \"Nadeshiko. I see. You are as lovely as your name.\" Ichijiku Amana, a most peculiar, mysterious, yet gorgeous woman. Their encounter changed Nadeshiko as Amana faced her with a fearless smile.\nA creature lurks in the painted ceiling. Boxes packed with human sacrifice. A twisted curse upon a school. A beast who deceives humans. Haunted by a formless ghost. As the two are faced with one mystery after another, they are ultimately confronted by what they tried to leave behind.\n\"If it weren't for you, I would've remained an Oni.\"\nAn Oni with the heart of a human, and a human burdened with a corrupt soul. The bond they form will cut the seal on this blood-soaked tale.","Here Stands Gokumon Nadeshiko; 獄門撫子此処ニ在リ",1999,0,"../assets/da252e204ba468044fdc539f.webp","https://www.mangago.me/read-manga/gokumon_nadeshiko_koko_ni_ari/",3381],["Nekonome Yuuka wa Kataru Bekarazu","AYASATO Keishi, Ise Ebi Boyle",0,0,7,9.0,33,"1.24.23.18.3.22.4","Seirin Academy -- a famous academy with a long history, and one of the leading places of education for young ladies far and wide. It is also place where Tsujiura Mio just transferred to, and somewhat... strange. Seirin Academy has a number of taboos, one of which is getting involved with the upperclassman Nekonome Yuuka -- someone Mio can't help but be drawn towards. And when Mio does start interacting with Yuuka, she begins getting caught up in all sorts of inexplicable occurrences -- after all, Nekonome Yuuka is not alive.\nSo, who, or what, is Nekonome Yuuka? And what secrets are hidden away in the hallways the dainty young ladies of the Academy walk down every day?","猫ノ目ゆうかは語るべからず, Nekonome Yuuka Should Not Be Spoken To",0,1999,"../assets/841445cbff74bf80792da74a.webp","https://www.mangago.me/read-manga/nekonome_yuuka_wa_kataru_bekarazu/",3382],["The Rage of Justice Meets The Girl","Segawa Noboru",0,1,1,8.2,48,"6.19.33","","",2000,0,"../assets/cb5dd886acc25fbf6aa485bd.webp","https://www.mangago.me/read-manga/the_rage_of_justice_meets_the_girl/",3383],["Miyabi-chan Down from the Moon","Hirao Auri",1,1,1,7.4,35,"4","","",0,2000,"../assets/294579476d98e9ab56819c88.webp","https://www.mangago.me/read-manga/miyabi_chan_down_from_the_moon/",3384],["Object Dignity","Nekota",1,1,1,7.5,26,"0.4.6","","",2542,2001,"../assets/dcc766303921a4173c04425d.webp","https://www.mangago.me/read-manga/object_dignity/",3385],["Gochuumon wa Usagi desu ka? dj: Usamimi Happening!! Returns","Tousaki Shiina",1,1,1,7.5,22,"0.20.6.30","Chino wakes up one morning to discover that she has grown rabbit ears.","",2001,0,"../assets/a7399ee6135a5a7a753c5369.webp","https://www.mangago.me/read-manga/gochuumon_wa_usagi_desu_ka_dj_usamimi_happening_returns/",3386],["God and the Rainbringer","Chiyu Yoshida",1,1,1,8.5,66,"3.6.30","About a person that believes she can produce rain, a \"Rain Woman\".","",2002,0,"../assets/ea097a6400dd8294486556ea.webp","https://www.mangago.me/read-manga/god_and_the_rainbringer/",3387],["Dream-Beholding Schizanthus","Yurihara Aki",1,1,1,7.9,32,"4.5","Minami has been seeing our protagonist regularly for the past two months. How will their relationship progress?","",0,2002,"../assets/b8fb5e514f8b51eb74ef0d1f.webp","https://www.mangago.me/read-manga/dream_beholding_schizanthus/",3388],["Saki Dj - Minna No Kuro-chan!","True Plum Pictorial (umekichi)",1,1,1,6.5,4,"20.4","","咲 -Saki- dj - みんなのクロちゃん!; Saki dj - Everyone's Kuro-chan!",0,2003,"../assets/c4e714dc3dc49d51e8ec5c73.webp","https://www.mangago.me/read-manga/saki_dj_minna_no_kuro_chan/",3389],["The Girl Who Aren’t Really Dating","Hachiko",0,1,1,9.0,110,"4.6.30.2.3","[url=https://www.pixiv.net/member.php?id=1510254][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/hachikoko_][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Hontou wa Tsukiatte Nai Onnanoko no Yuri; 本当は付き合ってない女の子の百合",2545,2004,"../assets/305b4b9782c96e47c9847ff2.webp","https://www.mangago.me/read-manga/the_girl_who_aren_t_really_dating/",3390],["Suwajiku Princess Story","Tomato Sand, Fumi",0,1,1,7.3,34,"12.31.22.6","That day, I died at the train station...","スワジク姫物語; The Swazik futuer",2004,0,"../assets/c933702b22610d00a2c61b0e.webp","https://www.mangago.me/read-manga/suwajiku_princess_story/",3391],["A Kiss Is A Kiss","Unknown",1,1,1,9.0,47,"30.2.6","","",2005,0,"../assets/2640e7c0cc74668532223f53.webp","https://www.mangago.me/read-manga/a_kiss_is_a_kiss/",3392],["Mahou Tsukai Precure! Dj - Dokkin! Yuri Riko","Oronamin D (ripo Day)",1,0,4,9.0,2,"0.20.4","Pairing: Mirai x Riko","魔法つかいプリキュア！ dj - どっきん!YURIリコ; Maho Girls PreCure! dj - Dokkin! Yuri Riko",0,2005,"../assets/ce47456c4254a92b222b5322.webp","https://www.mangago.me/read-manga/mahou_tsukai_precure_dj_dokkin_yuri_riko/",3393],["The Prince who was attacked by the Princess","Yogentei",1,1,1,8.4,82,"30.2.4.3","","Hime ni semarareru Ouji; 姫に迫られる王子",0,2006,"../assets/064f8e04491c440a8308725c.webp","https://www.mangago.me/read-manga/the_prince_who_was_attacked_by_the_princess/",3394],["Assault Lily: Last Bullet - Secret Garden ~ Dreamy Memoria ~","Sakuragi Ren, Chiune",0,0,3,8.9,71,"6","A slice-of-life anthology about what-if scenarios between the girls in a peaceful world.","アサルトリリィ Last Bullet しーくれっとがーでん ～Dreamy Memoria～; Assault Lily: Last Bullet - Secret Garden ~ Sweet Memoria ~",2006,0,"../assets/a270c73a58ab801b81820aa1.webp","https://www.mangago.me/read-manga/assault_lily_last_bullet_secret_garden_dreamy_memoria/",3395],["The Princess Is My Reserve Food","Wuyuesan",0,0,16,9.3,40,"1.12.2.9.4.6","After sleeping for a thousand years, Lin Qingqing thought she would regain her freedom when she woke up again, but she was inexplicably forced into a contract by the troubled princess Lu Qiao – she could not do anything until she completed her revenge for Lu Qiao.","Gongzhu Shi Wo De Chubei Liang, 公主是我的储备粮",2546,2007,"../assets/340923174bf63193279bf906.webp","https://www.mangago.me/read-manga/the_princess_is_my_reserve_food/",3396],["A Worrisome High School Debut","Kumoko",0,1,1,8.5,184,"6.30","","Debut JK wa Ki ga Ki ja Nai, デビューJKは気が気じゃない",2007,0,"../assets/2e8fcb058755f0efbc56195b.webp","https://www.mangago.me/read-manga/a_worrisome_high_school_debut/",3397],["The Devil and Me and Ichikawa-san","Yatosaki Haru",1,1,1,8.5,97,"6.4.2.5.3.20","","",2548,2008,"../assets/e6bde1dc03f3b4227ab329d0.webp","https://www.mangago.me/read-manga/the_devil_and_me_and_ichikawa_san/",3398],["Watashi ga Motenai no wa Dou Kangaetemo Omaera ga Warui! - MokoMote","Sakayama Shinta",0,1,1,8.2,34,"26.6.0.20","","",2008,0,"../assets/13c5823a458deb1936462e97.webp","https://www.mangago.me/read-manga/watashi_ga_motenai_no_wa_dou_kangaetemo_omaera_ga_warui_mokomote/",3399],["Love Live! Dj - Maki-chan No Otaku Tanbou","Air Box, Yu-ta",1,1,1,8.4,9,"0.20.4","","ラブライブ! dj - 真姫ちゃんのお宅探訪",0,2009,"../assets/5d118c1235750f985d58a701.webp","https://www.mangago.me/read-manga/love_live_dj_maki_chan_no_otaku_tanbou/",3400],["When I woke up, next to me was...","Sakuragi Akira",1,1,1,8.7,54,"30.4","","",0,2010,"../assets/f2fe2da543fa60dad6aa32e0.webp","https://www.mangago.me/read-manga/when_i_woke_up_next_to_me_was/",3401],["Ho-kago Comes Again","Okeya",0,0,2,8.4,14,"5.6","Mio x Ritsu. Anthology.","",2010,0,"../assets/66ef0e626828eca38cf0043a.webp","https://www.mangago.me/read-manga/ho_kago_comes_again/",3402],["Dokidoki! PreCure - Tamani wa Ofutari-sama de. (Doujinshi)","Rkaffy (Circle)",1,0,2,5.9,15,"20.6","","Dokidoki! PreCure dj - Tama ni wa Ofutari-sama de.",2011,0,"../assets/86190c6ac990c5e4bc3f0305.webp","https://www.mangago.me/read-manga/dokidoki_precure_tamani_wa_ofutari_sama_de_doujinshi/",3403],["Mahou Shoujo Lyrical Nanoha Dj - Fun Fun Fair","Mekimeki Mekimeki, Oukoku",1,1,1,8.7,6,"0.20.2.4","Pairing: Nanoha x Fate","魔法少女リリカルなのは dj - Fun Fun fair; Mahou Shoujo Lyrical Nanoha dj - FunFunFair",0,2011,"../assets/2fee74abd2b11e01ebf8e1e3.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_dj_fun_fun_fair/",3404],["Mutually Unrequited Love Between Sex Friends","Kisaragi Sonami",0,1,1,9.2,208,"19.2.6.5","","",2012,0,"../assets/a14cffb372b258f7739a885c.webp","https://www.mangago.me/read-manga/mutually_unrequited_love_between_sex_friends/",3405],["Miyuri's Shiro-chan","Takeshima Eku",1,1,1,9.3,73,"4.0.2","EN Scans: Xolovekid\nSupport the author","みゆりのしろちゃん",0,2012,"../assets/6bebce2ae17f10953f165dc1.webp","https://www.mangago.me/read-manga/miyuri_s_shiro_chan_oneshot/",3406],["Watashi ga Motenai no wa Dou Kangaetemo Omaera ga Warui! - Since I'm Not Popular, We'll Do Free Time","Miki",0,1,1,8.1,27,"4.0.20.3.5","https://www.pixiv.net/en/artworks/78296386","Motenaishi Free Time suru; キモいしフリータイムする",0,2013,"../assets/f7cb77cefe7389d2f440aee9.webp","https://www.mangago.me/read-manga/watashi_ga_motenai_no_wa_dou_kangaetemo_omaera_ga_warui_since_i_m_not_popular_we_ll_do_free_time/",3407],["Touhou Project Dj - Kagi Aikkosuru","Lemon-cha-ya. (chahashiraozen Terry)",1,0,2,7.5,4,"0.20.4","Pairing: Kaguya x Mokou","東方Project dj - 嗅ぎ合いっこする漫画; Touhou Project dj - The Mutual Smelling Match Manga",0,2014,"../assets/720c89d6df72db190afe6a74.webp","https://www.mangago.me/read-manga/touhou_project_dj_kagi_aikkosuru_manga/",3408],["Drinking at home with a simpleton of a senpai.","Susucawa",0,1,1,8.5,65,"4.30.2.5","[url=https://twitter.com/sscw4][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]\n[url=https://www.pixiv.net/en/users/45431744][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]","アホな先輩と宅飲みをする漫画",0,2015,"../assets/c7f8445fe4c5e792fb39e34e.webp","https://www.mangago.me/read-manga/drinking_at_home_with_a_simpleton_of_a_senpai/",3409],["The guy who hit on a girl that had a girlfriend","Minori Chigusa, @minori_chigusa",1,1,1,8.7,202,"6.0.2","","",2016,0,"../assets/c60a09e827fba7b8d59d017c.webp","https://www.mangago.me/read-manga/the_guy_who_hit_on_a_girl_that_had_a_girlfriend/",3410],["THE iDOLM@STER - Going My Ue He (Doujinshi)","Kuroge Yagyu",1,1,1,6.0,2,"0.20.27.4","","THE iDOLM@STER dj - Going My Ue He; The Idolmaster dj - Going My Ue He",0,2016,"../assets/5f36f0a9c0ad5607949bc586.webp","https://www.mangago.me/read-manga/the_idolmster_going_my_ue_he_doujinshi/",3411],["Hello & Hello","Cosmic",0,0,2,8.4,34,"6.20.1.2.25","Battleship Nagato must move forward despite her grief for her recently sunken sister ship, Mutsu. But in her attempts to do so, urged to action by the admiral, she encounters a civilian who looks exactly like the Mutsu she recently lost? With a construction of a new Mutsu in part two (a little Theseus' ship scenario) and explorations on the sociopolitical implications of 'ship girls' in a post-war society, this three-part series may be more than the common yuri oneshot.\nSource Link:\nhttps://www.pixiv.net/artworks/74991379","Hello and Hello; Hello&Hello",2017,0,"../assets/729c48c0b4bf1b297ada986b.webp","https://www.mangago.me/read-manga/hello_hello/",3412],["Mahou Shoujo Lyrical Nanoha Dj - Lyrical Lily","Jaga Bataa, Oimo",1,1,1,7.1,7,"20.30.2.3.4.5","","",0,2017,"../assets/8267f375d7c9a02c16d3319d.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_dj_lyrical_lily/",3413],["Akarusugiru Madobe","Mozukuzu",1,1,1,8.1,25,"4.30","One shot from yuri hime","It's Too Bright by the Window; 明るすぎる窓辺",0,2018,"../assets/221335011cae1e1fa8fe3312.webp","https://www.mangago.me/read-manga/akarusugiru_madobe/",3414],["Saki & Final Fantasy XIV","Kiyoshi Saya",0,0,19,9.6,15,"21.0.32.6.1.12.22","As the title indicates, it's a collaboration project with the FFXIV game. Main story seems to be Saki, Nodoka and Tacos travel to the world of FFXIV (as their game avatars) to play mahjong.","Saki to Final Fantasy XIV; 咲とファイナルファンタジーXIV",2018,0,"../assets/fd28a5e043047f369958dc90.webp","https://www.mangago.me/read-manga/saki_final_fantasy_xiv/",3415],["Hot Search is Flooding! I Just Want to Lie Flat, Instead I Get a Black Red Night","Beihe Wenhua",0,0,16,9.3,33,"6.1.12.4.2.7","Forced to restrict the popularity system, will you die if you don’t become popular? Gu Xiangyi originally wanted to be an obedient puppy and follow the heroine to achieve the goal of ascending to heaven, but what happened was a screen full of dark and hot pursuits. Everyone thought Gu Xiangyi was a vampire, she complained sadly, but in return someone bit her neck hard. Her beautiful golden thighs now held his waist, and she whispered in his ear:\n“Don’t talk nonsense.”\n“Of course I want to suck your blood.”","Re Sou Shua Ping! Ben Yu Tang Ping De Wo Yi Ye Hei Hong; Rè Sōu Shuā Píng! Běn Yù Tǎng Píng De Wǒ Yī Yè Hēi Hóng; 热搜刷屏！本欲躺平的我一夜黑红",2552,2019,"../assets/d4b5e3b6d9d54ddfd0ff8f88.webp","https://www.mangago.me/read-manga/hot_search_is_flooding_i_just_want_to_lie_flat_instead_i_get_a_black_red_night/",3416],["Girlfriends For 3 Seconds","Susie_1871",0,0,2,9.5,183,"6","","30秒間の恋人; Girlfriends For 30 Seconds; どろしぃ▼仕事募集中",2020,0,"../assets/b3b4c7b57f4ccb1a8e730c1c.webp","https://www.mangago.me/read-manga/girlfriends_for_3_seconds/",3417],["Yuri for Studying Japanese","Garun",0,0,2,9.2,51,"0.2.3.4","A Story about a thailand student learning japanese with her japanese teacher\n100% Smoooooth guarantee\nArtist Twitter : https://twitter.com/garunstudio","Nihongo o Benkyou Suru Yuri Manga; 日本語を勉強する百合漫画",0,2020,"../assets/8bcaabe9c05c65a6e7798527.webp","https://www.mangago.me/read-manga/yuri_manga_for_studying_japanese/",3418],["Yabai Hito ni Hitomebore Suru Hanashi","Kawai Rou",1,1,1,8.2,94,"24.4","","A story of love at first sight with a crazy person; Story about a shady person escorting girl in a first sight; やばい人に一目惚れする話; 一目惚れした相手がヤバい人だった話",0,2021,"../assets/6256a23ce2df8b9760cbf5d9.webp","https://www.mangago.me/read-manga/yabai_hito_ni_hitomebore_suru_hanashi/",3419],["Lucky Star Dj - Peach Violet","Kazuya, Toraago",1,1,1,8.1,14,"20.6","","",2021,0,"../assets/8bb31d39a84574e22d06c214.webp","https://www.mangago.me/read-manga/lucky_star_dj_peach_violet/",3420],["Algae","Fuji Tamaki",1,1,1,6.5,17,"30.3.4","Childhood friends share a bittersweet farewell at graduation.","",0,2022,"../assets/48123c63133dba272f2491c2.webp","https://www.mangago.me/read-manga/algae/",3421],["Touhou - MariAri ga Kosodate wo Suru Hanashi (Doujinshi)","Chata Maru",0,0,3,9.4,7,"0.20.4","","Touhou dj - MariAri ga Kosodate wo Suru Hanashi",0,2023,"../assets/4e0d5ebed90f9a56424ea340.webp","https://www.mangago.me/read-manga/touhou_mariari_ga_kosodate_wo_suru_hanashi_doujinshi/",3422],["Yuyushiki Dj - Shakaijin Yuyushiki","Tatunokosso",1,0,3,6.8,5,"20.6","Yui x Yukari x Yuzuko","",2023,0,"../assets/596ddcaa23c5b9e340c12cff.webp","https://www.mangago.me/read-manga/yuyushiki_dj_shakaijin_yuyushiki/",3423],["Love Magnet","Nishi Uko",1,1,1,7.9,128,"30.2.6","","Koi-Onna",2024,0,"../assets/94b8a8bec1ba3b90a5d970b3.webp","https://www.mangago.me/read-manga/love_magnet/",3424],["Touhou - No Hiding (Doujinshi)","Shnva",1,1,1,7.6,11,"20.4","","かくしなし",0,2024,"../assets/65667cb8546149011f49b928.webp","https://www.mangago.me/read-manga/touhou_no_hiding_doujinshi/",3425],["Dokusha Sanka-gata Ansorojii Shisutaa Konpurekkusu","Yuama",0,1,1,8.8,125,"6.0","","読者参加型アンソロジー シスター・コンプレックス",2025,0,"../assets/6e9f2011f6bb3f28a96da96e.webp","https://www.mangago.me/read-manga/dokusha_sanka_gata_ansorojii_shisutaa_konpurekkusu/",3426],["THE iDOLM@STER - Hitokuchi dake ne. (Doujinshi)","ChirariChoCho (circle)",1,1,1,7.3,3,"20.4","","THE iDOLM@STER dj - Hitokuchi dake ne.; THE iDOLM@STER dj - Just a Bite.; The Idolmaster dj - Hitokuchi dake ne.; The Idolmaster dj - Just a Bite.",0,2025,"../assets/aae33ba8e603ed17afad994d.webp","https://www.mangago.me/read-manga/the_idolmster_hitokuchi_dake_ne_doujinshi/",3427],["Kimi Dake no Kisu","Kanarashi Works",1,1,1,7.8,30,"3.4","Short 'n sweet shoujo-ai...","",0,2026,"../assets/eaa49463abe08fa75f30641e.webp","https://www.mangago.me/read-manga/kimi_dake_no_kisu/",3428],["The Story of Reunion with a Childhood Friend Years Later","Onizawa Mayo",1,1,1,8.3,198,"30.6","","osananajimi to suunen buri ni saikai shita hanashi; Reuni dengan teman masa kecil beberapa tahun kemudian; 幼なじみと数年ぶりに再会した話",2027,0,"../assets/e81869e3942eea82561c345e.webp","https://www.mangago.me/read-manga/the_story_of_reunion_with_a_childhood_friend_years_later/",3429],["Yuri about a pair of sisters who kissed and didn't feel awkward","Yogentei",1,1,1,8.2,69,"30.2.4","https://www.pixiv.net/member_illust.php?mode=medium&illust_id=68663918","Kisu shite kimazukunakatta Shimai Yuri Manga; キスして気まずくなかった姉妹百合漫画",0,2027,"../assets/0012bee86aa6551266780d8a.webp","https://www.mangago.me/read-manga/yuri_manga_about_a_pair_of_sisters_who_kissed_and_didn_t_feel_awkward/",3430],["Girls x Vampire","Chigusa Minori",0,0,10,9.0,170,"6.0.22","Serialized version of Girls x Vampire. No current REAL summary and your beautiful uploader is too lazy to make one herself (hahaahaha whoops..)","ガールズ×ヴァンパイア",2028,0,"../assets/f5e5c52a70b6e7df0f7123e2.webp","https://www.mangago.me/read-manga/girls_x_vampire_serialization/",3431],["Beyond The Sky","Yamamoto Takuhito",1,1,1,4.9,14,"1.30.3.4","Description\nThe 10th oneshot in Yuri Tengoku Anthology\nThe setting of \"Beyond This Sky\" is a religious private school for orphans. A girl consoles a new student who has just come to the school. (from Lililicious)","",0,2028,"../assets/1e4358302c9db180f438eec2.webp","https://www.mangago.me/read-manga/beyond_the_sky/",3432],["Otonari No Senpai","Sasada Asuka",1,1,1,8.2,25,"0.30.3.4","","",0,2029,"../assets/f86d794b8452c0cae995d853.webp","https://www.mangago.me/read-manga/otonari_no_senpai/",3433],["Female Boss And Female Employee Working Overtime","Fukurou Mori",0,1,1,8.7,73,"30.2.4.5","","",0,2030,"../assets/41fb974af1ea6888c83e27a4.webp","https://www.mangago.me/read-manga/female_boss_and_female_employee_working_overtime/",3434],["Anime-Tamae","Rebis",0,0,2,8.7,18,"19.22.6","","",2030,0,"../assets/27ef60924f9c129cfe8adda4.webp","https://www.mangago.me/read-manga/anime_tamae/",3435],["Undead Girl Dreams of an Angel","Sheimin",0,0,3,8.9,27,"0.4.5.22","Having lost all will to live, Haimura Shiru decides to commit suicide... only to discover that she's apparently immortal. It is then that she comes across a wealthy girl named Shiroganemori Iori, who makes her a deal.\nRead Undead Girl Dreams of an Angel on mangago.me","",0,2031,"../assets/519257e9e7fba2b0374e19aa.webp","https://www.mangago.me/read-manga/undead_girl_dreams_of_an_angel/",3436],["Love Live! dj: Nicotori on the Way Home from Honoka's Wedding","Kuratsuki",1,1,1,7.7,77,"20.6.7.30","","",2032,0,"../assets/5441b8862f1f71483145b155.webp","https://www.mangago.me/read-manga/love_live_dj_nicotori_on_the_way_home_from_honoka_s_wedding/",3437],["Saki - Dakara Ima wa, Sono Atataka na Te wo...","Ashita Ha Docchida, Mikage Takashi",0,1,1,6.7,6,"20.1.2.4.5","","Saki dj - Dakara Ima wa; Sono Atataka na Te wo...",0,2032,"../assets/6efa199c9cc34715afd9cd0f.webp","https://www.mangago.me/read-manga/saki_dakara_ima_wa_sono_atataka_na_te_wo/",3438],["Just The Two of Them in The Nurse's Office","Rococo",0,0,10,8.4,25,"21.6.2.3","A collection of interconnected yuri stories in the nurse's office.","Hokenshitsu wa Futarikiri • 保健室はふたりきり",2033,0,"../assets/e9abf64142d802c606f82483.webp","https://www.mangago.me/read-manga/just_the_two_of_them_in_the_nurse_s_office/",3439],["Delinquent Girl and Class Rep","Ishigami Akira",0,0,9,8.1,14,"4","","Furyou Shoujo to Iinchou; 不良少女と委員長",0,2033,"../assets/e1bda5e6055556a50d54d534.webp","https://www.mangago.me/read-manga/delinquent_girl_and_class_rep/",3440],["Kantai Collection -KanColle- You Are Not Alone (Doujinshi)","Aikawa Ruru",1,1,1,8.6,22,"20.1.6","A Kantai Collection doujin featuring Taigei and Shigure","Kantai Collection -KanColle- dj - You Are Not Alone",2034,0,"../assets/296296fc31fea64e9f340576.webp","https://www.mangago.me/read-manga/kantai_collection_kancolle_you_are_not_alone_doujinshi/",3441],["Touhou Project Dj - Kasane","Atkinson, Atoki, Reitaisai 8",1,1,1,8.8,8,"0.20.4.5","","Touhou Project dj - Layers",0,2034,"../assets/dcf64ee66f435a0bdb302b85.webp","https://www.mangago.me/read-manga/touhou_project_dj_kasane/",3442],["An Older Sister Supporting Herself Through her Gill-Breathing Little Sister","Azusa-kun",0,1,1,7.9,32,"4.30.18","[url=https://www.pixiv.net/en/users/4979088][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/ANZ_KNK][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","エラ呼吸の妹を心の支えにしている姉のお話",0,2035,"../assets/c23e3d580689affc739f89de.webp","https://www.mangago.me/read-manga/an_older_sister_supporting_herself_through_her_gill_breathing_little_sister/",3443],["Within a Dream","Miyahara Miyako",1,1,1,8.4,76,"30.4.12","","",0,2036,"../assets/05c701301fd59cb3e13280f0.webp","https://www.mangago.me/read-manga/within_a_dream/",3444],["An OL at Her Limit and a College Girl","OBATA Rui",1,0,15,7.3,71,"2.4.5","Segawa-san is the star of the office who everyone depends on. But she's stretched thin, and the state of her apartment has gotten dire. After a fateful encounter, the college student next door offers to lend a helping hand!","Genkai OL to Joshidaisei ga 〇〇 suru Hanashi/限界OLと女子大生が〇〇する話",0,2037,"../assets/659dffa964931482ebac9343.webp","https://www.mangago.me/read-manga/an_ol_at_her_limit_and_a_college_girl/",3445],["Love Live! - 5saiji na Non-chan to Issho! (doujinshi)","Eromame",0,1,1,5.9,14,"20.6","","",2037,0,"../assets/565df6fce04688783bb2d111.webp","https://www.mangago.me/read-manga/love_live_5saiji_na_non_chan_to_issho_doujinshi/",3446],["Love Live! Sunshine!! - Koibito Gokko (Doujinshi)","Anzuya (circle), Yamaguchi Kyo",1,1,1,8.1,39,"20.30.6","","(Bokura no Love Live! 15) 恋人ごっこ (ラブライブ! サンシャイン!!); Love Live! Sunshine!! - Pretend Lovers",2038,0,"../assets/0084218cca7bd23260ecee7b.webp","https://www.mangago.me/read-manga/love_live_sunshine_koibito_gokko_doujinshi/",3447],["Touhou Project Dj - You Only Live Twice","S+y",1,1,1,6.0,2,"20.4","The story of Sakuya’s fight inside the vampire castle continues, and starts taking some really weird turns.","",0,2038,"../assets/5bd5f4d93870ada6d4ee9f45.webp","https://www.mangago.me/read-manga/touhou_project_dj_you_only_live_twice/",3448],["Mayu's Song","Shikushiku",0,0,4,9.1,47,"1.24.4.18","“I'll be your mother.”\nAfter losing her biological mother, Mayu Kanda was abused by her guardian uncle every day, and could barely eat properly, but she just laughed it off. Until she met a mysterious beauty, Kamakura Komachi, who suddenly appeared.\nIs she, who acts like a mother, a ray of hope for Mayu? Or...?","Mayu no Uta, Mayunouta, マユノウタ",0,2039,"../assets/21b36928cc9fadf6fdc59fb8.webp","https://www.mangago.me/read-manga/mayu_s_song/",3449],["Sorako No Tabi","Otaku Beam (ootsuka Mahiro)",1,1,1,8.7,30,"20.30.6","","子の旅; Kanata's Journey",2039,0,"../assets/6fbefd4b78b794301a5376f2.webp","https://www.mangago.me/read-manga/sorako_no_tabi/",3450]];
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
