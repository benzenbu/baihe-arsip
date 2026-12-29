import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 28";
const SUMMARY = "Rak 28 (Season 4): Manga #3.727–#3.864 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 28";
const SUB = "Season 4 · Manga #3.727–#3.864 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s4","title":"← Season 4 · Rak 25–32","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false},{"key":"m25","title":"Rak 25","sub":"#3.313–#3.450 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a93fae27-2e0f-4263-97a2-ed5e14dc561e","current":false},{"key":"m26","title":"Rak 26","sub":"#3.451–#3.588 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4808fafd-78f7-4f78-9ce9-6b4dcdeada97","current":false},{"key":"m27","title":"Rak 27","sub":"#3.589–#3.726 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4b2260b1-8760-492d-b0aa-842ae0c678c7","current":false},{"key":"m28","title":"Rak 28","sub":"#3.727–#3.864 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5296931e-fb3e-4180-b929-cb601dd7e7ed","current":true},{"key":"m29","title":"Rak 29","sub":"#3.865–#4.002 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d7ea7045-b497-4cd1-9004-f82c1f004a14","current":false},{"key":"m30","title":"Rak 30","sub":"#4.003–#4.140 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/87ed2e64-5024-4428-9de1-32283e7e8edd","current":false},{"key":"m31","title":"Rak 31","sub":"#4.141–#4.278 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/12730282-144a-45ce-8a3a-0d01efae7272","current":false},{"key":"m32","title":"Rak 32","sub":"#4.279–#4.415 · 137 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d7f6605-75c5-4ee7-a850-24bb5dd0807c","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["Touhou - Touhou Wedding (Doujinshi)","Star Jellyfish, Hoshi Kurage",1,0,2,10.0,1,"17.20.4","This time Marisa and Alice are to be the happy couple. But before that they must fight for marriage equality in Gensokyo. Yuri Right.","トウホウウェディング",0,2201,"../assets/0a90cd195a7e98a9ca66ac95.webp","https://www.mangago.me/read-manga/touhou_touhou_wedding_doujinshi/",3727],["Gender Game","YUIKAWA Amane",1,1,2,7.0,63,"14.6","Two women consider their roles in their relationship with each other.","ジェンダーゲーム",2202,0,"../assets/8e9cd8d18af3c814aea0aca9.webp","https://www.mangago.me/read-manga/gender_game/",3728],["Kantai Collection Dj - Sister Ship Skinship","Kurashiki Teruko, Mekimeki Oukoku",1,1,1,7.6,5,"0.20.30.4","","姉妹艦スキンシップ",0,2202,"../assets/063b38bbe9b5218b9d627bb7.webp","https://www.mangago.me/read-manga/kantai_collection_dj_sister_ship_skinship/",3729],["The Bright Girl And The Gloomy Girl","Morimoto Atsushi",1,1,1,9.1,88,"30.4.3.5","","",0,2203,"../assets/573fff0d26b7a5e7b5125b7c.webp","https://www.mangago.me/read-manga/the_bright_girl_and_the_gloomy_girl/",3730],["The Delinquent and the Lady","Tmfly",1,1,1,8.6,153,"20.6.30","No Description.","Yankee to Ojou-sama no Yuri; ヤンキーとおじょうさまの百合",2204,0,"../assets/508aa18edc96957808cd87d9.webp","https://www.mangago.me/read-manga/the_delinquent_and_the_lady/",3731],["Fate Kaleid Liner Prisma Illya Dj - Prisma Miyu","B.b.t.t., Yamamoto Zenzen",1,1,1,8.8,5,"0.20.4","","",0,2204,"../assets/28fe2482c3cf043dbc351b60.webp","https://www.mangago.me/read-manga/fate_kaleid_liner_prisma_illya_dj_prisma_miyu/",3732],["Yuri Brought to You Live By Mob Boys","Sakuragi Akira",1,1,1,8.6,58,"30.4","","",0,2205,"../assets/8ea2044a54bf9da96e9aca59.webp","https://www.mangago.me/read-manga/yuri_brought_to_you_live_by_mob_boys/",3733],["Tongue Kiss","Nagayama",0,1,1,8.4,75,"6.19.30","[url=https://www.pixiv.net/en/users/3618336][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/nagayamavv][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Berochuu; べろちゅー",2206,0,"../assets/d4c2bf1946e690e7062cfe93.webp","https://www.mangago.me/read-manga/tongue_kiss/",3734],["Sighs of a Captive Heart","Oohachi",0,0,10,9.5,63,"4.2.0","Yuzu and Momo have been best friends since high school. Then one day, Yuzu asks a question that changes things between them.\n“…What if we tried dating each other?”\nThe question catches Momo off guard, but she says yes. When their trial period is over, will they be a couple for real?\nA sweet, slow-burn girls’ love rom-com with a touch of heartache!","Sighs of a Captive Heartとりこのため息",0,2206,"../assets/46b0ff2b38a638cee790e21a.webp","https://www.mangago.me/read-manga/toriko_no_tameiki/",3735],["Mahou Shoujo Madoka★Magica - Trouble On The Beach (Doujinshi)","Gechunchi, Gechu",0,1,1,8.0,2,"20.4.6","","Mahou Shoujo Madoka★Magica - Problema En La Playa (Doujinshi)",2648,2207,"../assets/8f566894bfcf059aea342651.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_trouble_on_the_beach_doujinshi/",3736],["Love Live! Dj - The Path Of Gently Falling Snow","Gaton. (moke)",1,1,1,8.9,11,"20.1.4","Kotori x Umi","",0,2208,"../assets/da9c716cfbf019d27e3a88d5.webp","https://www.mangago.me/read-manga/love_live_dj_the_path_of_gently_falling_snow/",3737],["Let's Die Together!","Ponpon-o (mountain Pukuichi)",1,1,1,7.4,24,"4","","Issho ni Shinou!; いっしょにしのう!",0,2209,"../assets/99d8a56b02832a5f2dff68d0.webp","https://www.mangago.me/read-manga/let_s_die_together/",3738],["Mahou Shoujo Madoka Magica Dj - Cherish","Zawameki Junbo",1,1,1,8.3,6,"20.2.4","","",0,2210,"../assets/c26897a46b926880a7c10d98.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_cherish/",3739],["Please give the transferee a pat","Gata",0,1,1,9.2,99,"7.6","","전학생을 쓰다듬어주세요",2211,0,"../assets/8a7a05a35b7902e3b71e29fb.webp","https://www.mangago.me/read-manga/please_give_the_transferee_a_pat/",3740],["Aikatsu! Dj - Heya To Y-san To Watashi","Sarutonari (gusuku)",1,1,1,7.0,6,"20.4","Pairing: Ran x Yurika","アイカツ! dj - 部屋とYさんと私; Aikatsu! dj - The Room, Y, and Me",0,2211,"../assets/5d980c4499140ea8f06e384b.webp","https://www.mangago.me/read-manga/aikatsu_dj_heya_to_y_san_to_watashi/",3741],["The things you like","MONDAY RECOVER, 星期一回收日",1,1,1,9.0,177,"0.6.1.3","","妳喜歡的東西",2212,0,"../assets/dc06c7101b9bfeb998df7263.webp","https://www.mangago.me/read-manga/the_things_you_like/",3742],["Hareta Hi no Dress Code","Ageharu",0,0,4,9.1,49,"2.4.5","If only I could wear my favorite clothes however I want?\nNatsuki Yonei, a first-year high school girl, thought about wear slacks to school, but she ended up going with the \"safe\" option of a skirt instead. But she notices another girl, Miwa Omi, who is wearing pants, even though almost all the other girls are wearing skirts. Intrigued, Natsuki tries to befriend her, and she learns the reason why Miwa doesn't wear skirts...\nUniforms and a first love, in a bright yet slightly bittersweet chapter of high school life.","Dress Code For Fine Days晴れた日のドレスコード",0,2212,"../assets/f634078c9b559ab033b62193.webp","https://www.mangago.me/read-manga/hareta_hi_no_dress_code/",3743],["If Tomorrow Clears Up","Ponekusan, Popoketto (circle)",0,1,1,6.6,20,"6.20.30","Why Afterglow is the best.\n[b]Links:[/b]\n[*][url=https://www.pixiv.net/member.php?id=84450]Author's Pixiv[/url]\n[*][url=https://twitter.com/ponekusan/]Author's Twitter[/url]","Ashita Haretara; あした晴れたら",2213,0,"../assets/18fa105112082f79e58bed70.webp","https://www.mangago.me/read-manga/if_tomorrow_clears_up/",3744],["Mahou Shoujo Madoka Magica Dj - Saigo Ni Homura Ga Madoka O Hadaka De Nagusameru 8p","Kinokonabe Hinanjo (maitake)",1,0,2,9.0,16,"0.20.4","Pairing: Homura x Madoka","最後にほむらがまどかを裸で慰める8P漫画; Puella Magi Madoka Magica dj - In the End Homura Comforts Madoka in the Nude",0,2213,"../assets/1f31728a1c444df9f363c856.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_saigo_ni_homura_ga_madoka_o_hadaka_de_nagusameru_8p_manga/",3745],["Pastel Days","Yui Hinako",0,1,1,7.7,50,"6","","ぱすてるディズ",2214,0,"../assets/f3275b10432da13b830ffbfa.webp","https://www.mangago.me/read-manga/pastel_days/",3746],["Kantai Collection Dj - Kancolle After Story","Mousou Paradox (kimura Yuu)",1,1,1,7.0,2,"20.4","Pairing: Akagi x Kaga","艦これ After Story",0,2214,"../assets/f27d52545ae78392a7680161.webp","https://www.mangago.me/read-manga/kantai_collection_dj_kancolle_after_story/",3747],["Suki Na Hito No Naka","Ponpon-o (mountain Pukuichi)",1,1,1,8.0,45,"30.3.6","","好きな人の中; The Inside of the Person I Love",2215,0,"../assets/05547ed01fbd257ab5b781f4.webp","https://www.mangago.me/read-manga/suki_na_hito_no_naka/",3748],["Cherry Lip","Amano Sakuya",1,1,1,6.4,17,"12.30.4","A short and cute story involving foxgirls.","",0,2215,"../assets/1e7eec33d5276291df706514.webp","https://www.mangago.me/read-manga/cherry_lip/",3749],["Miori to Yamagami-sama","Tokomichi",1,1,1,7.8,51,"21.30.4.24.22","","Miori and the Mountain Deity",0,2216,"../assets/d58fb421585facdaf6e794df.webp","https://www.mangago.me/read-manga/miori_to_yamagami_sama/",3750],["Kemono Friends - Kazoku Keikaku (Doujinshi)","Purimomo (circle); Goyac",1,1,3,8.0,16,"20.30.6","","(Friends Chihoo) Family Planning (Kemono Friends); (フレンズチホー) [ぷり桃 (ごやっち)] かぞくけいかく (けものフレンズ)",2216,0,"../assets/2d89560f64a48d672bce5db4.webp","https://www.mangago.me/read-manga/kemono_friends_kazoku_keikaku_doujinshi/",3751],["Sneaking into School Yuri","Shimi Iriko",1,1,1,9.1,120,"30.2.4.3","","",0,2217,"../assets/fb9ddd8cc5f58fdbd096d5ea.webp","https://www.mangago.me/read-manga/sneaking_into_school_yuri/",3752],["After Life","DOUMAN Seiman",1,1,1,8.9,60,"3.4.22.25","","",0,2218,"../assets/3880612a74b416f2070a29c4.webp","https://www.mangago.me/read-manga/after_life/",3753],["Doki Doki! Precure - Summer Meteor Shower (Doujinshi)","Mittwoch",1,1,2,9.0,4,"20.4","A cute Mana x Rikka doujin from pixiv","Doki Doki! Precure dj - Summer Meteor Shower; Dokidoki! PreCure dj - Summer Meteor Shower; Heart-Pounding! Pretty Cure dj - Summer Meteor Shower",0,2219,"../assets/fec3ddd120c9f70a66655f58.webp","https://www.mangago.me/read-manga/doki_doki_precure_summer_meteor_shower_doujinshi/",3754],["Touhou - Open Lamented Box of Urashima (Doujinshi)","True Plum Pictorial (Circle)",1,0,2,7.0,8,"20.6","Reimu is alone and bored, so what better than an unsolicited visit by a molesting youkai to solve that?","Touhou dj - Open Lamented Box of Urashima",2220,0,"../assets/a8790c45f2219977d499b8d4.webp","https://www.mangago.me/read-manga/touhou_open_lamented_box_of_urashima_doujinshi/",3755],["Touhou - Small Mokottouhou. (doujinshi)","Achiki No Megane",0,0,3,10.0,1,"0.20.12.4","Kaguya and a special drug made by Eirin, what could possibly go wrong?","",0,2220,"../assets/d249dd93cd24902eadd77ce7.webp","https://www.mangago.me/read-manga/touhou_small_mokottouhou_doujinshi/",3756],["Aru Koi ni Tsuite no Oshirase","Tsuke",1,1,1,8.6,40,"30.4.20","Read Aru Koi ni Tsuite no Oshirase on mangago","",0,2221,"../assets/d2b7c2eadf0cee64ddc6f0c4.webp","https://www.mangago.me/read-manga/aru_koi_ni_tsuite_no_oshirase/",3757],["Love Live! Dj - What Are You Doing The Rest Of Your Life?","White Lily (mashiro Mami)",1,1,1,8.9,11,"20.6","Pairing: Honoka x Tsubasa","",2221,0,"../assets/eb418246aa062ae2fbee4f10.webp","https://www.mangago.me/read-manga/love_live_dj_what_are_you_doing_the_rest_of_your_life/",3758],["A White White Dress","SENGOKU Hiroko",1,1,1,7.3,18,"30.4.5","A interesting story about a girl who comes out to her mother to tell her she likes other girls and her mother only regrets that she could never wear her old wedding dress. via Baka Updates","",0,2222,"../assets/fa97a458ce2ac49d1979c647.webp","https://www.mangago.me/read-manga/a_white_white_dress/",3759],["Tomiko no Kimochi","Nekota",0,1,1,8.9,17,"0.5.4","","",0,2223,"../assets/b0063507850c2bbb4e3a7b6a.webp","https://www.mangago.me/read-manga/tomiko_no_kimochi/",3760],["Mahou Shoujo Lyrical Nanoha - Under Current (Doujinshi)","Sagamani. (Circle)",1,1,1,8.2,13,"0.20.19.6","A doujin divided in two parts. The first is a short comedy about Nanoha, Fate and Arf in their combat for the jewel seeds. The second part and main dish takes place after the doujin \"Shoujo wa sore wo gaman dekinai\", and is about Nanoha and Fate having some time together after their first time.","Magical Girl Lyrical Nanoha dj - Under Current; Mahou Shoujo Lyrical Nanoha dj - Under Current",2223,0,"../assets/d52d4bd46bf70f4908c40bb7.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_under_current_doujinshi/",3761],["Touhou - Reimu's Foot Hurts (Doujinshi)","Atkinson",1,1,1,9.1,9,"20.2.4","","Touhou dj - Reimu's Foot Hurts",0,2224,"../assets/342bb4ef9cbf016b6bbb22b3.webp","https://www.mangago.me/read-manga/touhou_reimus_foot_hurts_doujinshi/",3762],["Original Yuri","Garun",0,1,1,8.1,30,"3.4.6","","オリジナル百合漫画",2655,2225,"","https://www.mangago.me/read-manga/original_yuri_manga/",3763],["Voice Of Her Fingertips","Unknown",1,1,1,9.0,47,"30.2.6","","",2225,0,"../assets/9a90eb767b42879e6733bab9.webp","https://www.mangago.me/read-manga/voice_of_her_fingertips/",3764],["Zenryoku Kaihi Flag-chan!","Harada Yasuo, Plott Inc.",0,0,2,8.0,6,"14.19.0.1.29.2.4","The popular Youtube Anime and light novel series 'Zenryoku Kaihi Flag-chan!' has arrived as a manga! \"Flag-chan\" is an apprentice shinigami, training to collect people's lives in the form of death flags! But, she's a big softie and never ends up collecting any souls. Don't give up, Flag-chan!","Grim Reaper Flag-chan!; Grim Reaper Flag-Chan!",0,2226,"../assets/9589695920a7c98f94aa0539.webp","https://www.mangago.me/read-manga/zenryoku_kaihi_flag_chan/",3765],["Love Live! - Chisa na Shiawase wo Yuki no Youni Takusan Anata ni Furi Sosogitai Kara (Doujinshi)","Honnokimochiya (Circle)",1,1,2,7.6,15,"20.3.6","","Love Live! dj - Chisa na Shiawase wo Yuki no Youni Takusan Anata ni Furi Sosogitai Kara; Love Live! dj - Like the Falling Snow, I Want to Rain Many Small Joys Upon You",2227,0,"../assets/eb32c75fb5f19fd29983f718.webp","https://www.mangago.me/read-manga/love_live_chisa_na_shiawase_wo_yuki_no_youni_takusan_anata_ni_furi_sosogitai_kara_doujinshi/",3766],["Shining Mars","Hoshiai Hiro",1,1,1,7.8,9,"1.16.4","Aya loves her childhood friend Yuna, but Yuna is good at everything and Aya worries that she's not good enough for her. The metaphor of Earth and Mars is used to describe their relationship/situation.","",0,2227,"../assets/7a7805058dcceb4e351c785b.webp","https://www.mangago.me/read-manga/shining_mars/",3767],["Watashi ga Motenai no wa Dou Kangaetemo Omaera ga Warui! - You'll Be My Tailwind","[email protected]節約",0,1,1,6.7,22,"20.30.1.4.6.3","A oneshot about Yuri and Kuro.","",2656,2228,"../assets/7220bf9ea0272623bc8b620a.webp","https://www.mangago.me/read-manga/watashi_ga_motenai_no_wa_dou_kangaetemo_omaera_ga_warui_you_ll_be_my_tailwind/",3768],["Courtship Project","Yongnak",0,0,7,9.2,95,"6.8.7","","구애 프로젝트",2229,0,"../assets/d5a4fc8d30b9b4e0bc501d3f.webp","https://www.mangago.me/read-manga/courtship_project/",3769],["Touhou Project Dj - Ou-sama Daare","Beta-carotene, Ikki",1,1,1,6.5,4,"0.20.4","From Gaku Gaku Animal Land:\nMarisa tries to trick Reimu during a game, but is she prepared to get what she was wishing for?","東方Project dj - 王様だぁれ; Touhou Project dj - Who's the King?",0,2229,"../assets/e0144e93fb91880f8409fedc.webp","https://www.mangago.me/read-manga/touhou_project_dj_ou_sama_daare/",3770],["We Are Dating, Right!?","SUZUKAZE Sora",0,0,5,8.8,29,"0.2.4.16","While being led on by a flirty and way-too-casual girl, this serious and uptight girl is sulking again today.\nShino, a secret ‘clingy girl’, spends her days agonising over her best friend Sara’s overly intimate behaviour, which invades her personal space. Desperate to hide the trauma that happened a couple of years ago with another girl, Shino pretends to be a ‘non-clingy girl’, but she’s reaching her limit with Sara’s relentless advances — from pretending to be her girlfriend to Sara trying to kiss her!\nA battle between two emotionally troubled girls begins in this girls’ romantic comedy!!!","Atashitachi tte Tsukiatteru yo ne!?; あたし達って付き合ってるよね！？",0,2230,"../assets/f722b57e155b102a81790ab3.webp","https://www.mangago.me/read-manga/we_are_dating_right/",3771],["Mahou Shoujo Lyrical Nanoha - Chocolate and Triangle (Doujinshi)","Hachikai (Circle)",1,1,1,6.9,7,"0.20.6","A short comedy doujin in 4-koma format, with strips about Nanoha and Fate during Valentine's day, and the very inappropriate gift of the later one.","Mahou Shoujo Lyrical Nanoha dj - Chocolate and Triangle",2230,0,"../assets/3257346d07210a7a66f3f356.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_chocolate_and_triangle_doujinshi/",3772],["Mahou Shoujo Lyrical Nanoha Dj - Owari Hajimeta Sekai No Hate Ni.","Kohabanya. (kohaku.)",1,1,1,7.3,3,"20.4","Pairing: Nanoha x Fate","終わり始めた世界の果てに。",0,2231,"../assets/ef0c9b1addf074e02fa796bf.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_dj_owari_hajimeta_sekai_no_hate_ni/",3773],["Belladonna no Koibito","Ruuwanmm",1,1,1,9.6,197,"4.30.12.22","Cursed to take the life of anything she touches, the only cure to Bella’s ailment is an act of ‘true love’. However, shunned by the town, the ‘Poisonous Witch’ spends her days living alone in the forest. That was until one fateful day when she meets an unsuccessful painter named Anna…\nA oneshot published on Ciao Plus in October 2024.\nCompiled into an anthology with Ouji-chan no Suki na Hito (The One The Prince Loves) and Ningyo Hime in 2025.","Belladonna's Lover, ベラドンナの恋人",0,2232,"../assets/88ddfc7a052c65073ec41905.webp","https://www.mangago.me/read-manga/belladonna_no_koibito/",3774],["Can You Still Love Your Boyfriend When He Becomes a Woman?","Oku Tamamushi",1,1,1,8.4,164,"6.30.2","","彼氏が女になっても愛せますか？",2233,0,"../assets/f2d09a3657858eb447e2f6ae.webp","https://www.mangago.me/read-manga/can_you_still_love_your_boyfriend_when_he_becomes_a_woman/",3775],["Sapphism No Gensou","Koume Keito",1,1,2,8.3,7,"12.30.4","[From Lililicious]:\nSapphism no Gensou is based on the game of the same name.","サフィズムの舷窓",0,2233,"../assets/385c2d66e44b540b88841db1.webp","https://www.mangago.me/read-manga/sapphism_no_gensou/",3776],["Fleurir With You After School","Sakurato Arusu",1,0,2,9.1,64,"5.6","A two-chapter omnibus Yuri story about a coffee shop that have been making quite the rumors and the girls with various feelings that are visiting. Conversations and love blooms in this story!","Houkago, Anata to Fleurir; 放課後、あなたとフルリール",2234,0,"../assets/f8d3c0ba90c0bf9e54d553b8.webp","https://www.mangago.me/read-manga/fleurir_with_you_after_school/",3777],["Saki - Give Me Your Hand (Doujinshi)","Kimino Tomonari",1,1,1,8.5,19,"20.4","A short Saki pixiv doujinshi.","Saki dj - Give Me Your Hand",0,2234,"../assets/0125b7d9da7b27e02715d5b6.webp","https://www.mangago.me/read-manga/saki_give_me_your_hand_doujinshi/",3778],["Purple","Alt.",1,1,1,8.9,162,"30.2.6","","Murasaki; むらさき",2235,0,"../assets/97ac2d565b5d7b12c6e8143d.webp","https://www.mangago.me/read-manga/purple/",3779],["Love Live! Sunshine!! Dj - Zensoku Zenshin Chuu!","Mushiyaki!! (kanbayashi Makoto)",1,1,1,9.0,6,"20.4","Pairing: You x Chika","ラブライブ! サンシャイン!! dj - 全速前進中!; Love Live! Sunshine!! dj - Going Full Speed Ahead!",0,2235,"../assets/d48f54807781f6340e17c72b.webp","https://www.mangago.me/read-manga/love_live_sunshine_dj_zensoku_zenshin_chuu/",3780],["Inari no Ongaeshi","Rita Otohashi",1,1,1,9.1,55,"21.30.2.0.4.12.5","Sorako is getting a bento made by a girl who is good at cooking, Inari. What led to her getting such a delicious-looking lunchbox made for her...?\nRead Inari no Ongaeshi on mangago","The Fox Returns",0,2236,"../assets/2be28b3804484eeb675b3dbd.webp","https://www.mangago.me/read-manga/inari_no_ongaeshi/",3781],["Seinaru Hime no Kakushigoto","AOKI Mutsumi",0,0,2,8.1,196,"17.11.12.2.8.6","Anya, a swordswoman, due to a prophecy foretelling the Demon King?s resurrection, is assigned as Princess Liline's bodyguard in the Princess's quest to become the ?Great Holy Maiden?, so Anya accompanies the Princess in her travel. However, after using healing magic for the first time, Liline suddenly finds herself unable to stop a ?sexual itch,? and she begins begging Anya, ?Please touch me??!?","聖なる姫のかくしごと",2237,0,"../assets/66ee990ed15cc8dd2fa0d2d5.webp","https://www.mangago.me/read-manga/seinaru_hime_no_kakushigoto/",3782],["A Carefree Life","玉崎たま",1,1,1,8.2,51,"4","","无所事事的日子",0,2237,"../assets/708f357e5bb2782a04bf321e.webp","https://www.mangago.me/read-manga/a_carefree_life/",3783],["Confess to Me One More Time","Eyomi",0,0,6,9.3,27,"4.3.7.2.1","After dying unexpectedly, Sinhae is given a second chance at life—but only if she can return to high school and get a confession from her best friend, Han Daran, within 100 days. What seems like an easy mission quickly becomes complicated when Daran’s affection for her suddenly plummets.","Confess to Me Again, 다시한번 고백해줘",0,2238,"../assets/1397a5af3418a22c8134a0c1.webp","https://www.mangago.me/read-manga/confess_to_me_one_more_time/",3784],["Boku wa Ane ni Youbun o Suwaremashita","Kasuga Sunao",0,1,1,6.1,17,"6.0.30.3","","My Big Sister Stole My Nutrients",2238,0,"../assets/9341646cc8249dee1442c9d9.webp","https://www.mangago.me/read-manga/boku_wa_ane_ni_youbun_o_suwaremashita/",3785],["Ganbaru Hito Wo Ooen Suru Hito.","Hirao Auri",1,1,1,7.0,61,"30.6","","がんばるひとを応援するひと。; Gambaru Hito wo Ooen suru Hito.; The Person Who Cheers The People Who Try",2239,0,"../assets/21584969c87e5f98035479cc.webp","https://www.mangago.me/read-manga/ganbaru_hito_wo_ooen_suru_hito/",3786],["Touhou - Yukai ga KogaSana! (Doujinshi)","Omchiken, Kubayashi Takai",1,1,1,9.0,2,"0.20.19.4","Some short stories featuring Kogasa and Sanae.","Touhou - A Sweet KogaSana!; 愉快なこがさな!",0,2239,"../assets/e62fcedc511a2d566d7945f6.webp","https://www.mangago.me/read-manga/touhou_yukai_ga_kogasana_doujinshi/",3787],["Saki - surroundings (Doujinshi)","Hakka-ya (Circle)",0,0,2,3.3,3,"20.3.4.5","","Saki dj - surroundings",0,2240,"../assets/e1e51dd3f97bccd4845c498b.webp","https://www.mangago.me/read-manga/saki_surroundings_doujinshi/",3788],["Sensei Watashi to Tsukiatte!","Wasabi Ruo",1,1,1,8.3,12,"30.2.4.3","","Teacher, Go Out with Me!",0,2241,"../assets/5a413267d5056b7cdd2ffb21.webp","https://www.mangago.me/read-manga/sensei_watashi_to_tsukiatte/",3789],["Touhou - Saying I Love You is... (Doujinshi)","Gokusai Color",1,0,2,6.5,8,"20.2.6","","Touhou dj - Saying I Love You is...",2241,0,"../assets/eedbb2bb26d801581e75633b.webp","https://www.mangago.me/read-manga/touhou_saying_i_love_you_is_doujinshi/",3790],["Two Girls Who Are Roughly the Same Height But Whose Proportions Are Completely Different","Aweida",1,1,1,8.0,103,"30.2.6.3","","",2242,0,"../assets/cb59cd4de83e9e841f91e595.webp","https://www.mangago.me/read-manga/two_girls_who_are_roughly_the_same_height_but_whose_proportions_are_completely_different/",3791],["The Idolm@ster Dj - The Reason She Became A Prince","Takatsuka Hina",1,1,1,6.9,11,"20.4","","",0,2242,"../assets/32fef77133d08fb978c256a7.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_the_reason_she_became_a_prince/",3792],["White, And Pink","Sengoku Hiroko",1,1,1,6.9,21,"4","","Shiro, mata wa Pink; Shiro, matawa Pink; 白、またはピンク",0,2243,"../assets/00ffbc50d51be8f942db1496.webp","https://www.mangago.me/read-manga/white_and_pink/",3793],["Love Live! Dj - Nicomaki Are My Pets","Ooshima Tomo [sweet Pea]",1,1,1,9.6,10,"20.4","Pairing: Nico x Maki","",0,2244,"../assets/6320c2f9c3b98144eb4577ff.webp","https://www.mangago.me/read-manga/love_live_dj_nicomaki_are_my_pets/",3794],["Touhou - Mieteru (Doujinshi)","Chihagura, Hachi",1,1,1,7.5,4,"20.4","Kaguya & Mokou are plying guessing game. Mokou knows everything about Kaguya.","見えてる; I can see it",0,2245,"../assets/75434bb6d8e048d0d2273ccf.webp","https://www.mangago.me/read-manga/touhou_mieteru_doujinshi/",3795],["Bishoujo Senshi Sailor Moon Dj - Yume Kara Samete Mo Soba Ni Ite","Momoirohoppe, Rei",1,1,1,8.0,20,"20.2.6","Pairing: Chibiusa x Hotaru","セーラームーン dj - 夢から覚めても傍にいて; Bishoujo Senshi Sailor Moon dj - Stay By Me When I Wake from This Dream",2246,0,"../assets/32f6d085aa49fa447989c466.webp","https://www.mangago.me/read-manga/bishoujo_senshi_sailor_moon_dj_yume_kara_samete_mo_soba_ni_ite/",3796],["Water Garden","Benjamin",1,1,1,8.4,10,"3.4","","",0,2246,"../assets/2ce076d6f4c48985f59e41eb.webp","https://www.mangago.me/read-manga/water_garden/",3797],["Mahou Shoujo Madoka★Magica - Omake Hon (doujinshi)","Yamada Ako",1,1,1,8.9,36,"20.5.6","","Mahou Shoujo Madoka★Magica - Omake Hon (Doujinshi)",2247,0,"../assets/113298097a41f207e7d7cccf.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_omake_hon_doujinshi/",3798],["Aikatsu Stars! Dj - Idol Wa Renshuu Ga Inochi!","G-scramble (pallas)",1,0,2,6.0,2,"20.4","","アイカツスターズ！ dj - アイドルは練習が命！; Aikatsu Stars! dj - Practice is the Life of an Idol!",0,2247,"../assets/360163d14afbeeb38e7e45a4.webp","https://www.mangago.me/read-manga/aikatsu_stars_dj_idol_wa_renshuu_ga_inochi/",3799],["Touhou - Hidamari no Yume (doujinshi)","DOORS",0,1,1,8.4,5,"20.2.4","","",0,2248,"../assets/99e62d48d761f4a4a739c587.webp","https://www.mangago.me/read-manga/touhou_hidamari_no_yume_doujinshi/",3800],["My childhood friend meows under her skirt","Handa Hotori",0,1,1,8.9,46,"6.0.3","When Maki rushes in to save a mysterious white cat from an oncoming truck, however, she somehow finds herself under the cat's curse.","",2249,0,"../assets/afa8cde89963da38c2106a1b.webp","https://www.mangago.me/read-manga/my_childhood_friend_meows_under_her_skirt/",3801],["Sotsugyou No Hi (akuta Fumie)","Akuta Fumie",1,1,1,7.5,30,"1.30.4","","卒業の日 (芥文絵); Graduation Day",0,2249,"../assets/cde8e7687d31e11dc460b654.webp","https://www.mangago.me/read-manga/sotsugyou_no_hi_akuta_fumie/",3802],["Go! Princess Precure Dj - Go Go Pre","Haresaku (akai Ken)",1,1,1,9.0,4,"0.20.4","Pairings: Haruka x Minami, Kirara x Towa","ゴーゴープリー",0,2250,"../assets/7c854d97baf9c051ad04fc89.webp","https://www.mangago.me/read-manga/go_princess_precure_dj_go_go_pre/",3803],["The Girls Who Aren’t Really Dating","Hachiko",1,1,1,8.9,82,"2.4.6","Artist’s Pixiv Artist’s Twitter","Hontou wa Tsukiatte Nai Onnanoko no Yuri; 本当は付き合ってない女の子の百合",2660,2251,"../assets/fcdabd0a55e01876e5d210ae.webp","https://www.mangago.me/read-manga/the_girls_who_aren_t_really_dating/",3804],["New Year's Holiday with the Office Lady Couple","Mazuwa",1,1,1,7.3,49,"20.6.30","No description.","",2251,0,"../assets/47f30d6f7541a036349f4dc7.webp","https://www.mangago.me/read-manga/new_year_s_holiday_with_the_office_lady_couple/",3805],["Fuu and Mei Have the Same Birthday, Happy Birthday!!","Namori",1,1,1,7.5,21,"4.5.6","Release the Spyce comic special for Fuu and Mei's birthday.","",2662,2252,"../assets/827c36ce5089262256ba1fe8.webp","https://www.mangago.me/read-manga/fuu_and_mei_have_the_same_birthday_happy_birthday/",3806],["The Idolm@ster Dj - Yayoiori No Hon","Aozora Shoujo (shirane Taito)",1,0,2,8.4,11,"20.6","Pairing: Iori x Yayoi","THE iDOLM@STER dj - やよいおりのほん; The Idolm@ster dj - YayoIori Book",2252,0,"../assets/5fc442b888d94ad979507e25.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_yayoiori_no_hon/",3807],["Love Live! Dj - Kirei Na Kimi No Mama De","Pochi (nagisora Riku)",0,1,1,8.3,8,"20.4","Pairing: Honoka x Umi","ラブライブ! dj - きれいなきみのままで; Love Live! dj - Stay As You Are, My Dearest",0,2253,"../assets/cdb7bd29e087e90b1b769d08.webp","https://www.mangago.me/read-manga/love_live_dj_kirei_na_kimi_no_mama_de/",3808],["Saki - Hajimete no Amimono (Doujinshi)","Hakka-ya",1,1,1,9.3,3,"20.4","","はじめてのあみもの; Saki dj - First Knitted Scarf",0,2254,"../assets/60df8fb56dfdf59520559a43.webp","https://www.mangago.me/read-manga/saki_hajimete_no_amimono_doujinshi/",3809],["My Spooky Storyteller Is an Adorable Klutz","ISHIKAWA Ougi, Reiri",0,0,8,9.2,15,"24.23.3.4.5.22","Ao Shiroharu is a high school girl who has had a gift for the supernatural for as long as she can remember. One day, she is approached by the class loner Uta Natsume. Uta has always secretly wanted to become a ghost-storyteller, and yet she is painfully aware of how bad she is at it. When Uta learns of Ao?s gift, she asks her with a beaming smile, ?Will you help me collect material for my ghost stories?? Unenthused, Ao is nevertheless moved by Uta?s passion and agrees to go to a midnight shrine ?just this once?? only to get dragged deeper than she bargained for! The curtain rises on an inseparable high school duo?s midnight adventures!","My Spooky Storyteller Is an Adorable Klutz - Does Ghost Hunting Count as a Date?My Spooky Storyteller Is an Adorable Klutz: Does Ghost Hunting Count as a Date?Watashi no Kaidanshi wa Ponkotsu Kawaii - Kaidan Shuushuu wa Date ni Fukumaremasu ka?私の怪談師はポンコツ可愛い　怪談収集はデートに含まれますか？",0,2255,"../assets/2e08141931d48489c48ad504.webp","https://www.mangago.me/read-manga/watashi_no_kaidanshi_wa_ponkotsu_kawaii_kaidan_shuushuu_wa_date_ni_fukumaremasu_ka/",3810],["Kyou no Jugyou wa Ren'ai desu!","Tsumikitsuki",0,1,1,9.6,77,"21.2.0.6.29.3.5","Several decades have now passed since Japan began pushing aggressively for nationwide romantic reform in a bid to reverse declining birth rates and scale back its aging population demographic. Her efforts have paid off tremendously, with Japan having been transformed into a country where romance is now heralded as its very beating heart, and recent developments have even seen high schools introducing \"Romance Courses\" and curriculums! In a twist of fate, our protagonist, Ukyou Sagari, enrols at the prestigious Yurigarden Girls' School and — what luck! — ends up dating 4 girls simultaneously! Together they strive to rise above the rabble and top the Romance Course!","Today's lesson is love!; Kyou no Jugyo wa Ren'ai desu!",2256,0,"../assets/86d02a82c2f9823895614625.webp","https://www.mangago.me/read-manga/kyou_no_jugyou_wa_ren_ai_desu/",3811],["Valentine's Day Yuri","Suumin",1,1,1,5.8,19,"30.4","","バレンタイン創作百合",0,2256,"../assets/665827eb52ceec2136fc86c8.webp","https://www.mangago.me/read-manga/valentine_s_day_yuri/",3812],["Mahou Shoujo Madoka Magica Dj - Lovers' Umbrella","Lemon, Misu Kasumi, Misu Kasumi",1,1,1,7.6,11,"20.3.4","Pairing: Kyouko x Sayaka; slight Homura x Madoka","",0,2257,"../assets/00139310825fca10b7d0faad.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_lovers_umbrella/",3813],["Water Depth","Imura Ei",1,1,1,8.3,31,"1.30.6","","",2258,0,"../assets/8b5831a679d58cf74ace7966.webp","https://www.mangago.me/read-manga/water_depth/",3814],["Love Story ~Aiwa~","SAWA Nanao",1,1,1,8.3,6,"3.4.5","A girl watches her friend get her first \"boyfriend\".","",0,2258,"../assets/6006e9ce70ed4072b3ae2262.webp","https://www.mangago.me/read-manga/love_story_aiwa/",3815],["Natsu Wo Dakishimete","Tidak diketahui",1,1,1,7.2,15,"12.30.3.4.5.22","On Yumika's 14th summer, a strange encounter gives her a new lease on life..","Embracing the summer",0,2259,"../assets/a7a8a3cef0eb4416e56fb92f.webp","https://www.mangago.me/read-manga/natsu_wo_dakishimete/",3816],["THE iDOLM@STER - SSS (Doujinshi)","Å¤§æ£®æ",1,1,1,8.7,11,"0.20.6","","THE iDOLM@STER dj - SSS; The Idolmaster dj - SSS",2259,0,"../assets/a134cab0ea8394e2311c56ff.webp","https://www.mangago.me/read-manga/the_idolmster_sss_doujinshi/",3817],["A Drug That Switches Thoughts and Words","Kawauchi",1,1,1,9.1,204,"0.6","A college student bakes cookies containing a drug that switches thoughts and words.Links: Artist’s Pixiv Artist’s Twitter","Kotoba to Honshin ga Gyaku ni Naru Kusuri; 言葉と本心が逆になる薬",2260,0,"../assets/94f48dc5877948ffc6803f02.webp","https://www.mangago.me/read-manga/a_drug_that_switches_thoughts_and_words/",3818],["Saki - PV22 (Doujinshi)","Parukusu",1,1,1,8.0,4,"0.2.4.5.22","PV22 is a Saki doujin by the circle Parukusu. This doujin contains parodies of several scenes in the Saki anime and a few original scenes. Almost every popular pairing is featured in this doujin, and it doesn't center around any particular pairing or character.","Saki dj - Pv22",0,2260,"../assets/165e98cbb686f818aa0e36a8.webp","https://www.mangago.me/read-manga/saki_pv22_doujinshi/",3819],["Hug Charge","Usa Nekoo",0,1,1,8.2,53,"4.30","","ハグ充電",0,2261,"../assets/36ce21e3cf828026855c1332.webp","https://www.mangago.me/read-manga/hug_charge/",3820],["Deep Within the Jade Curtains","Luzhu, Su Xin",0,1,1,9.6,62,"1.2.4.6.9.7","To avenge her parents, Shen Tang plans to bring down the imperial family, choosing the Fifth Princess, Qu Ling, as a stepping stone.\nShe thought Qu Ling would hate her.\nBut Qu Ling happens to love her—love her so much that she wants everything about her.","玉账深",2667,2262,"../assets/89a52c441b39a01664e57ca8.webp","https://www.mangago.me/read-manga/deep_within_the_jade_curtains/",3821],["Swear","Muttri Moony",1,1,1,7.7,20,"30.4","[From Lililicious]:\nSwear is a very short one-shot based on the video game Akai Ito (Red Thread).","Akai Ito; Red Thread",0,2263,"../assets/2e7de84b1abe44fe5bc067bd.webp","https://www.mangago.me/read-manga/swear/",3822],["Kiss no Okusuri","Mogu",0,1,1,7.9,16,"6.20.2","A Nozo x Eli lovey-dovey short story.","キスのおくすり",2264,0,"../assets/d52499e91531febe86def2ba.webp","https://www.mangago.me/read-manga/kiss_no_okusuri/",3823],["The Idolm@ster Dj - Samishisa Wa Doko Kara","S.p.a.s (gaku-gaku-)",1,1,1,6.7,3,"20.30.4","Pairing: Kanade x Syuko","さみしさはどこから; The Idolm@ster dj - Where Did This Loneliness Come From",0,2264,"../assets/ab5cb6a4d98bb19485542aa2.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_samishisa_wa_doko_kara/",3824],["Love Live! Dj - Honoka And Rin's Older Sister","Tohonifun (chado)",1,1,1,8.0,7,"20.6","","",2265,0,"../assets/1785aa2beb4ad560b317b365.webp","https://www.mangago.me/read-manga/love_live_dj_honoka_and_rin_s_older_sister/",3825],["Touhou - Are You Human? (Doujinshi)","Atoki",0,1,1,7.0,6,"20.12.4","","",0,2265,"../assets/8204b09810f0b184659668ea.webp","https://www.mangago.me/read-manga/touhou_are_you_human_doujinshi/",3826],["Into Your Dreams","Noro",0,0,4,8.6,40,"1.4.7","“If you miss someone too much, they say you become able to enter that person’s dreams.”\nWho is that girl who appears in Sora’s dream?","Into Your Dream너의 꿈속으로",0,2266,"../assets/3d50b8783b0dbffb6ba6c234.webp","https://www.mangago.me/read-manga/into_your_dreams/",3827],["Koubai No Procyon","Fukasaku Emi",1,1,5,9.3,15,"30.6","","購買のプロキオン; Procyon in the School Store",2267,0,"../assets/c8e83597a4103e50bc4dcc78.webp","https://www.mangago.me/read-manga/koubai_no_procyon/",3828],["Saki Dj - Hajimete No Amimono","Hakka-ya ，tokumi Yuiko",1,1,1,6.0,2,"20.4","","はじめてのあみもの; Saki dj - First Knitted Scarf",0,2267,"../assets/eb5a9ae85de55d0f9919831d.webp","https://www.mangago.me/read-manga/saki_dj_hajimete_no_amimono/",3829],["Six Girls In A Hot Spring","MURATA Shiny HAYAMI Tokisada IFUJI Shinsen SUMITA Kazuasa",1,1,1,5.2,23,"19.6","","",2268,0,"../assets/9e63ca332cc38fae78d63bfa.webp","https://www.mangago.me/read-manga/six_girls_in_a_hot_spring/",3830],["Mahou Shoujo Lyrical Nanoha Dj - Time Of Love","Ameiro Nanashiki",1,1,1,9.3,6,"20.2.3.4","This is a 20 odd page long story featuring Nanoha and Fate in their high school days with their friends.","",0,2268,"../assets/46aae6aa143df8c001fcf328.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_dj_time_of_love/",3831],["Succuba & Siren","Tidak diketahui",0,0,2,9.0,113,"6.22.12.2","","Succube & Siren; 魔女与海妖",2269,0,"","https://www.mangago.me/read-manga/succuba_siren/",3832],["Bunny Cafe","Sengoku Hiroko",1,1,1,8.3,29,"4","A young girl from the countryside visits a rabbit cafe but instead of the usual cheery and family-friendly place that permits their customers to pet, handle and play with live rabbits, she finds herself in a gyp-joint?","",0,2269,"../assets/c2e7706206c4bb5100659ae9.webp","https://www.mangago.me/read-manga/bunny_cafe/",3833],["The Bloodsucking Relationship Between a Gal and a Gloomy Girl","Kakoben",0,0,5,9.2,21,"16.6.2.3.22","Fake gyaru Hadekawa Iyone failed her gyaru debut in high school, but trying to break away from her situation as an outcast, tried talking to her seat neighbor, Chisui Makuru, who turned out to be the vampire rumored about in town! Although, Makuru isn't the typical vampire everyone imagines...","Gyaru to Nekura no Kyuuketsu Kankei; ギャルとネクラの吸血関係; The Bloody Relationship Between Nekura and Gal; A Vampire Relationship Between a Gal and a Shut-in",2270,0,"../assets/f00fda58b68035532c97010a.webp","https://www.mangago.me/read-manga/the_bloodsucking_relationship_between_a_gal_and_a_gloomy_girl/",3834],["Slow Start - A Special Shape","Nuinui",0,1,1,8.9,11,"4.20.3","https://www.pixiv.net/en/artworks/78157227","Tokubetsu no Katachi; 特別の形",0,2270,"../assets/ad447fb63bbe3d5855958af1.webp","https://www.mangago.me/read-manga/slow_start_a_special_shape/",3835],["Nevermore","Tidak diketahui",0,0,2,8.7,22,"22.2.6.4.23.18.7","There is nothing definitive about life after death, except the involuntary enrollment at the mysterious Nevermore Academy. Now Lenore and Annabel Lee must begin their curriculum to recover the memories of their tragic demise. Between the Dean's macabre demeanor and the tell-tale dangers of Final Exams, both girls must learn to rely on one another and their newly acquired ghost forms, or Spectres, to not only graduate from the academy… but to earn a second chance at life.","Kate Flynn, Kit Trace",2669,2271,"../assets/a14d3847a1df9861a226931c.webp","https://www.mangago.me/read-manga/nevermore/",3836],["Triangle of Love","Hidari Ogawa",1,1,1,7.5,34,"0.3.6.30","Ten years ago, Kurisu played dolls with Emi and fell in love with her. Now in the same school once more, she follows her around and wants to rekindle their relationship. Emi’s friend Mai is suspicious of Emi’s mystery stalker and distrusts the doll put into her shoe cubby.\nThen Kurisu appears and reveals her true feelings to Emi, but then Mai retaliates by doing the same! Where will Emi’s heart lead her? Will she even have a choice when the other two bicker so much?","",2271,0,"../assets/e031074c0cda13eaa3a77927.webp","https://www.mangago.me/read-manga/triangle_of_love/",3837],["A Socially Awkward Girl Got Kissed By A Kouhai She Never Talked To Once Before","Mochi Au Lait",1,0,3,7.8,61,"0.6","","コミュ障が一度も話した事がないバイトの後輩からキスされる話",2272,0,"../assets/5b48fb55d3d46bcde54cb74f.webp","https://www.mangago.me/read-manga/a_socially_awkward_girl_got_kissed_by_a_kouhai_she_never_talked_to_once_before/",3838],["Touhou dj - Yume","Asoka",1,1,1,6.0,2,"20.12.4","From the anthology YuyuYomu, which is dedicated to - guess whom - Yuyuko and Youmu. In this story, Youmu's doubt in her own abilities leads to a confrontation between her and Yuyuko...\n-WB","幽夢, Dream Cage",0,2272,"../assets/f093710268336f80e1116950.webp","https://www.mangago.me/read-manga/touhou_dj_yume/",3839],["Love Live! Dj - Rin-pana Sensation!","Fupe, Karoyakastep",1,1,1,8.9,16,"20.2.6","","",2273,0,"../assets/c7b6fdc0df30c4f1da3dc956.webp","https://www.mangago.me/read-manga/love_live_dj_rin_pana_sensation/",3840],["Touhou - Fuyu no Hana - A Story of Certain Winter (Doujinshi)","Hammock, Mokku",1,1,1,8.8,5,"20.4","Winter in Gensokyou. Yuuka meet with these cold loving peoples","フユノハナ",0,2273,"../assets/7b4f66c59b230995320d2a0b.webp","https://www.mangago.me/read-manga/touhou_fuyu_no_hana_a_story_of_certain_winter_doujinshi/",3841],["Tamao's Love","Say Jiang",0,0,2,9.3,424,"6.9.10.2","A story about a young lady in the prime of her romantic life and a seasoned courtesan who flowed in from the West.","Tamao no Koi; 玉緒乃恋",2274,0,"../assets/22da3e01ffb5a0efdabbaa83.webp","https://www.mangago.me/read-manga/tamao_039_s_love/",3842],["Touhou - Kimi ga Kitara. (Doujinshi)","Shnva",1,1,1,7.0,4,"20.4","","Kimi ga Kitara.; Touhou - If You Come. (Doujinshi); 君が来たら。",0,2274,"../assets/8fb821b6c569a4041be1f83c.webp","https://www.mangago.me/read-manga/touhou_if_you_come_doujinshi/",3843],["Her True Wish","Kawai Rou",0,0,2,8.5,44,"2.4","https://www.pixiv.net/member_illust.php?mode=medium&illust_id=76130726\nhttps://www.pixiv.net/member_illust.php?mode=medium&illust_id=76131043","Honto no Negai; ほんとの願い",0,2275,"../assets/c69d654e1e66cda9c3b46d2b.webp","https://www.mangago.me/read-manga/her_true_wish/",3844],["Midnight Juice and Witchpie","Hizrin",0,0,2,8.6,20,"1.12.4","Right after graduating from kindergarten, Ai Truvion, a girl who was born with pink hair, gets a letter of invitation from the Croquansch Witch Academy delivered by a penguin with a pink cape. ‘A witch elementary school? I don’t know how to use magic. Do I have a special ability that I didn’t know I had?’ Ai’s parents hesitantly take her to the academy and there awaits for Ai a huge surprise...","Wichipaiwa Mideunaitjjuseu; 위치파이와 미드나잇주스",0,2276,"../assets/95ad03fcf31caffd2e688816.webp","https://www.mangago.me/read-manga/midnight_juice_and_witchpie/",3845],["Saki - PV25 (doujinshi)","Parukusu",1,1,1,6.8,8,"20.2.6","","Saki dj - PV25",2276,0,"../assets/2e348cd38299b4fdf0ebd6d5.webp","https://www.mangago.me/read-manga/saki_pv25_doujinshi/",3846],["Don't Call Me Your Guardian | Bang Dream!","Nagisora Riku",1,1,1,8.7,64,"6","A Saaya x Kasumi Doujin","保護者だなんて呼ばないで; Hogosha da nante yobanaide",2277,0,"../assets/1a77d286471e580f8050cf7b.webp","https://www.mangago.me/read-manga/don_t_call_me_your_guardian/",3847],["Love Live! - For You, The One Always Giving Your Best (doujinshi)","Nankyoku Himawari",1,1,1,8.4,15,"4","","がんばり屋なキミへ; Ganbariya na Kimi e",0,2277,"../assets/cc5033c9be79859691a87f54.webp","https://www.mangago.me/read-manga/love_live_for_you_the_one_always_giving_your_best_doujinshi/",3848],["Mahou Shoujo Madoka Magica Dj - Anan Sayasaya","Momoya Chika, Yawaragi Bin",0,1,1,8.0,10,"20.2.6","Pairing: Sayaka x Kyouko","Puella Magi Madoka Magica dj - AnAn SayaSaya",2278,0,"../assets/5697a0a8a7fd83df061c2490.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_anan_sayasaya/",3849],["Mahou Shoujo Madoka★Magica - Fun with Kyouko (Doujinshi)","Yawaragi Bin (Circle), Momoya Chika",1,1,1,0,0,"0.20.4","","",0,2278,"../assets/6bb3c0f9cda0dfe4a8fa5f51.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_fun_with_kyouko_doujinshi/",3850],["What About Me?","@shimizumanga",1,1,1,8.8,85,"4.0","But you already have me...","",0,2279,"../assets/832f4e63df3ad4da0fe60fbd.webp","https://www.mangago.me/read-manga/what_about_me/",3851],["Wolf Woebegone","Unknown",1,1,1,8.4,45,"30.6","","",2279,0,"../assets/9c553754fea21bd1f3e218be.webp","https://www.mangago.me/read-manga/wolf_woebegone/",3852],["Touhou - Kirisame Rhapsody (Doujinshi)","Pnp, Aise Izumi",1,0,2,10.0,3,"20.4","Short story about Marisa and Reimu.","Touhou dj - Kirisame Rhapsody",0,2280,"../assets/9e4333897794a571278e9965.webp","https://www.mangago.me/read-manga/touhou_kirisame_rhapsody_doujinshi/",3853],["Joyous XX","Cho Sangduck",0,0,5,9.0,177,"6.8.2.7","","환희로운 XX",2281,0,"../assets/020b9b0775b264d0636c0f0d.webp","https://www.mangago.me/read-manga/joyous_xx/",3854],["Pancake Tuesday","SASAYAMA Aki",0,1,1,8.9,17,"4","","",0,2281,"../assets/a31510cb2b762b54625091cd.webp","https://www.mangago.me/read-manga/pancake_tuesday/",3855],["Mahou Shoujo Madoka Magica Dj - Futaribocchi","Atolier Tougenkyou  Hirase Yuu",1,1,1,7.3,18,"20.6","Kyouko x Sayaka","Mahou Shoujo Madoka Magica dj - Together Alone",2282,0,"../assets/84f87f8a7cdca16e981f5f77.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_futaribocchi/",3856],["Love Live! Dj - Momoiro Romance","Komesoudou (hashimoto), Komesoudou (tama)",1,1,1,8.0,8,"20.4","Pairing: Maki x Nico","ラブライブ! dj - 桃色ロマンス; Love Live! dj - Pink Romance",0,2282,"../assets/2869ad0dab2a5816f0053908.webp","https://www.mangago.me/read-manga/love_live_dj_momoiro_romance/",3857],["Tayutau Hanairo","Dr. Pepperco",0,1,1,9.1,73,"6.9.30.3","A student at a Japanese women's academy in the 1910's, Higashikuze Miyoko is forced to question her picture of the ideal Japanese woman when she meets Fujiwaka Mari, a \"New Woman\" who wants to shrug off the prescribed path and paint her own future.\nA oneshot from Dr. Pepperco, author of Sayonara Rose Garden. Appeared in the September 2020 issue of Yuri Hime.","たゆたう はないろ",2283,0,"../assets/bb49c47f8f5ff1aece4cf091.webp","https://www.mangago.me/read-manga/tayutau_hanairo/",3858],["The End of the World as We Know It","Catman",0,1,1,7.8,20,"4.30.25","","我所知道的世界末日",0,2283,"../assets/cf8a5e93bd8f38e39acfabc1.webp","https://www.mangago.me/read-manga/the_end_of_the_world_as_we_know_it/",3859],["Sweet Collection","Mizuki, Mizumki",0,1,1,8.1,21,"6.20","Light RikaxRen doujin. Originally released at ???2018","スイートコレクション",2284,0,"../assets/cde0843800474606cfb9b3d8.webp","https://www.mangago.me/read-manga/sweet_collection/",3860],["Touhou Dj - Eternity Meal, One Portion","Chihagura",1,1,1,6.0,2,"20.12.4","Mokou just finished a good meal prepared by Kaguya. Now she wants a more \"delicious\" meal.","",0,2284,"../assets/0e617af5a2d64c6b76a30fdb.webp","https://www.mangago.me/read-manga/touhou_dj_eternity_meal_one_portion/",3861],["Memorial","Takeshisu, Burakura Dou",0,1,1,8.4,59,"6.20.30.3.5","A beautifully drawn NozoMizo short story","메모리얼",2285,0,"../assets/56aa5943da858d0882cfd33d.webp","https://www.mangago.me/read-manga/memorial/",3862],["Shoujo Kageki Revue Starlight - Popsicle (Doujinshi)","Ra_men06",0,1,1,8.0,14,"4.20","Maya eats a popsicle as Claudine watches.\n[*][url=https://twitter.com/ra_men06/status/1144948934579646464]Original Twitter Thread[/url]","",0,2285,"../assets/adcf5fc5dafdf87088aaacc8.webp","https://www.mangago.me/read-manga/shoujo_kageki_revue_starlight_popsicle_doujinshi/",3863],["Love Fool","Hosokura Yutaka",0,1,1,6.6,23,"6","","",2286,0,"../assets/c29a719b18a87ab05d2f9c54.webp","https://www.mangago.me/read-manga/love_fool/",3864]];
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
