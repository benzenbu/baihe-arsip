import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 27";
const SUMMARY = "Rak 27 (Season 4): Manga #3.589–#3.726 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 27";
const SUB = "Season 4 · Manga #3.589–#3.726 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s4","title":"← Season 4 · Rak 25–32","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false},{"key":"m25","title":"Rak 25","sub":"#3.313–#3.450 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a93fae27-2e0f-4263-97a2-ed5e14dc561e","current":false},{"key":"m26","title":"Rak 26","sub":"#3.451–#3.588 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4808fafd-78f7-4f78-9ce9-6b4dcdeada97","current":false},{"key":"m27","title":"Rak 27","sub":"#3.589–#3.726 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4b2260b1-8760-492d-b0aa-842ae0c678c7","current":true},{"key":"m28","title":"Rak 28","sub":"#3.727–#3.864 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5296931e-fb3e-4180-b929-cb601dd7e7ed","current":false},{"key":"m29","title":"Rak 29","sub":"#3.865–#4.002 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d7ea7045-b497-4cd1-9004-f82c1f004a14","current":false},{"key":"m30","title":"Rak 30","sub":"#4.003–#4.140 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/87ed2e64-5024-4428-9de1-32283e7e8edd","current":false},{"key":"m31","title":"Rak 31","sub":"#4.141–#4.278 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/12730282-144a-45ce-8a3a-0d01efae7272","current":false},{"key":"m32","title":"Rak 32","sub":"#4.279–#4.415 · 137 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d7f6605-75c5-4ee7-a850-24bb5dd0807c","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["Mahou Shoujo Madoka Magica Dj - Nakushite Mirai, Mitsuke Da Yo.","Bakadomo., Ryuunosuke",0,1,1,8.4,10,"20.4","","魔法少女まどかマギカ dj - なくした未来、みつけたよ。; Mahou Shoujo Madoka Magica dj - We Found Our Lost Future.",0,2123,"../assets/412088e2d15e1dd4fbe1e484.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_nakushite_mirai_mitsuke_da_yo/",3589],["Saki - Lily on a Mountain 2(Doujinshi)","Piaroo",0,1,1,7.0,10,"20.6","","Saki dj - Lily on a Mountain 2",2124,0,"../assets/2f24d858fb7527ccd2bced7e.webp","https://www.mangago.me/read-manga/saki_lily_on_a_mountain_2doujinshi/",3590],["Saki Dj - Watashi Kara Anate E","Hakka-ya  Tokumi Yuiko",1,1,1,6.8,5,"20.3.4","","わたしからあなたへ; Saki dj - From Me to You; Saki dj - Watashi Kara Anata He; Saki dj - Watashi Kara Anate He",0,2124,"../assets/9e7b0270a520b91540caa1eb.webp","https://www.mangago.me/read-manga/saki_dj_watashi_kara_anate_e/",3591],["Yurika to Sayuri ha Koibito Doushi","Yatosaki Haru",0,0,2,8.6,31,"0.4.3.5","","Yurika and Sayuri are a Couple",0,2125,"../assets/d21a53c9b6de577363748f51.webp","https://www.mangago.me/read-manga/yurika_to_sayuri_ha_koibito_doushi/",3592],["Lucky Star Dj - Lucky Point","Kairakuen Baika",1,0,4,7.4,7,"0.2.6.20","","Lucky Star dj - Lucky Point Winter",2126,0,"","https://www.mangago.me/read-manga/lucky_star_dj_lucky_point/",3593],["Mahou Shoujo Madoka Magica Dj - Kitto","Momoya Chika &yawaragi Bin",0,1,1,10.0,1,"17.20.12.3.4","From Yuri Project:\nKyouSaya story that has Sayaka waffling about a love letter.","",0,2126,"","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_kitto/",3594],["A fragments of Her","Aonachi",1,1,1,6.1,110,"30.6.3","Two people have been separated by thin glass.","",2127,0,"../assets/f0d1f368a020ed2fef3f78c7.webp","https://www.mangago.me/read-manga/a_fragments_of_her/",3595],["Mix (junk-lab)","Junk-lab (takemiya Jin)",1,1,1,8.9,16,"0.20.2.4","","",0,2127,"../assets/8f3c0a65df767f263d5350e9.webp","https://www.mangago.me/read-manga/mix_junk_lab/",3596],["Girls & Panzer Dj - Miho To Anzu No Naisho No Himegoto","Kaminari-neko (eitarou)",1,1,1,8.1,18,"20.6","Pairing: Miho x Anzu","ガールズ＆パンツァー dj - みほと杏の内緒の秘め事; Girls und Panzer dj - Miho to Anzu no Naisho no Himegoto",2128,0,"../assets/b3db8c3d1fc49cf1dd69d6ca.webp","https://www.mangago.me/read-manga/girls_panzer_dj_miho_to_anzu_no_naisho_no_himegoto/",3597],["Charli DeBeaux: Dragon Researcher","Grassdinosaur",0,1,1,8.0,11,"4.12","The soul of a researcher has only one wish: to become a dragon. Join the shenanigans of reincarnated PhD holder Dr. Charli DeBeaux and her familiar Sara as they fit in a world filled with magic and adventure.","Charli DeBeaux; Dr DeBeaux; Dragon Researcher",0,2128,"../assets/86ab50a2de11034313dc69b8.webp","https://www.mangago.me/read-manga/charli_debeaux_dragon_researcher/",3598],["Joshikou no Ouji-sama to Osananajimi no Jimiko-chan","Souda Sui",1,1,1,8.8,74,"30.2.4.3","A story about an orthodox Prince(girl) of a girl's only high school and her childhood friend(plain looking). Don't you agree that plain looking girls who are actually strong willed are really moe???\nBy the way, the plain girl's full name isn't featured, but it's Tanaka Mitsuru-chan.\nPS: This work is apart of YuriComi 2021: https://www.pixiv.net/en/tags/%E3%83%A6%E3%83%AA%E3%82%B3%E3%83%9F2021/artworks","The Girl's High School's Prince and the Plain Childhood Friend",0,2129,"../assets/26e3b3172ea45b6f55aff709.webp","https://www.mangago.me/read-manga/joshikou_no_ouji_sama_to_osananajimi_no_jimiko_chan/",3599],["Love Live! Dj - Usagi Na Kanojo.","Perori Meshi (nigiri Meshi)",1,1,1,9.3,33,"20.6","Pairing: Maki x Nico","ラブライブ! dj - ウサギなカノジョ。; Love Live! dj - Rabbit-like Girlfriend.",2129,0,"../assets/20f7ae3360433cbc15af2f5b.webp","https://www.mangago.me/read-manga/love_live_dj_usagi_na_kanojo/",3600],["Love Live! Dj - By Your Side","Kabocha",1,1,1,8.0,18,"20.3.4","Kotori is worried that someone else might take her place at Umi's side.","",0,2130,"../assets/b041d35404a1aaf7622650f9.webp","https://www.mangago.me/read-manga/love_live_dj_by_your_side/",3601],["Motto Takusan Kimi e no Omoi","Kuunerin",1,1,1,7.7,26,"3.6.30","No Description.","",2131,0,"../assets/e75a21993b9775fa837c02f4.webp","https://www.mangago.me/read-manga/motto_takusan_kimi_e_no_omoi/",3602],["Mahou Shoujo Madoka Magica Dj - Homuful","Ayukko, Forest Village",1,1,1,8.5,11,"0.20.3.4","Pairing: Homura x Madoka","",0,2131,"../assets/8ef0ce78af149459625c27b3.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_homuful/",3603],["My PC and iPhone Seemed like They Were Friends With Benefits so I Made a Comic Out of It","Kurukuru",1,1,1,8.4,184,"0.30.6","","うちのパソコンとiPhoneの関係がセフレっぽかったので漫画にしてみました",2132,0,"../assets/6ad10f20107421ebda0cdee1.webp","https://www.mangago.me/read-manga/my_pc_and_iphone_seemed_like_they_were_friends_with_benefits_so_i_made_a_comic_out_of_it/",3604],["Love Live! Dj - You Cannot Escape From The Yazawas!!","Hegurimurayakuba, Yamatodanuki",1,1,1,8.9,11,"0.20.4","Pairing: Maki x Nico","Love Live! dj - You Can’t Escape From The Yazawas!!",0,2132,"../assets/aa4cf60c9a8d978f2b2a30a6.webp","https://www.mangago.me/read-manga/love_live_dj_you_cannot_escape_from_the_yazawas/",3605],["Touhou - ReiMari Squeeze (Doujinshi)","PNP, Aise Izumi",1,0,2,9.7,6,"20.4","Itâ??s Touhou Schoolgirls Setting time again. And in this one Reimu and Marisa are talking about their plans for the future, which escalate very quickly, much to Marisaâ??s embarrassment.","レイマリスクイズ",0,2133,"../assets/c510d8d0a0b877cc733a2c73.webp","https://www.mangago.me/read-manga/touhou_reimari_squeeze_doujinshi/",3606],["Nondescript Friendship Yuri","Pageratta",0,1,1,8.1,118,"6.30","","何の変哲もない友達百合",2134,0,"../assets/71f16c51f893a5b3abeeb9cd.webp","https://www.mangago.me/read-manga/nondescript_friendship_yuri/",3607],["Saki - Heart no Okashi (Doujinshi)","Hakka-ya (Circle)",1,1,1,8.4,5,"20.3.4","","Saki dj - Heart no Okashi; Saki dj - Heart-Shaped Sweets",0,2134,"../assets/0d3f1e1bf725dd62e0f0d72a.webp","https://www.mangago.me/read-manga/saki_heart_no_okashi_doujinshi/",3608],["Love Live! Dj - Okomeshindou","Mizu Asato, Orange Mill",1,1,1,7.5,4,"0.20.30.3.4","","",0,2135,"../assets/e487c6357aab35ec93f6ac24.webp","https://www.mangago.me/read-manga/love_live_dj_okomeshindou/",3609],["Where the Clouds Stop","Net",0,1,1,9.3,111,"7.6","Time is a strange thing. The person she killed the day before yesterday had already begun to rot. But when she came home the next day, they were standing in her house, smiling at her. What is happening? The doctor told her if she took the medicine she would wake up! Where am I? What is this? Who are you?","",2136,0,"../assets/daeb2f462ab34854687898e2.webp","https://www.mangago.me/read-manga/where_the_clouds_stop/",3610],["Reshooting the Afterglow","WAKADORI Nikomi",0,0,8,8.1,23,"2.0.4.1.3","Kurume Amane, a member of her university’s photography club, believes that “girls in love are the cutest,” and is a total slut who makes her female subjects fall for her before sleeping with them and taking their photos. Amane had been struggling to take any decent photos, but one day, a beautiful girl named Mei showed up at the clubroom with a broken camera—","Zankou Saisatsu; 残光再撮",0,2136,"../assets/936e4d3325aa3fa63b0cff86.webp","https://www.mangago.me/read-manga/reshooting_the_afterglow/",3611],["When the villainess meets the crazy heronine","Liu Bei Li (六倍利) Opal Comics (欧泊漫社)",0,0,2,9.3,24,"7.6.1.12.2","Yandere commoner × Villainess noble girl. Miss Hesha is jealous of the commoner girl Qiao Lin. The arrogant young lady Hesha was robbed of her first kiss by coquettish Qiao Lin as she was messing with her. At first everything started as a prank to get revenge on Qiao Lin, but later, Hesha desperately found excuses to attract Qiao Lin's attention... When the villainess met the yandere, she repeatedly suffered and did more unreasonable things in return. The more she suffered, the more obsessed the other girl became.","When the Villainess Meets the Yandere",2137,0,"../assets/dde4e414255845cd499c5cbf.webp","https://www.mangago.me/read-manga/when_the_villainess_meets_the_crazy_heronine/",3612],["Little By Little (kari Sumako)","Unknown",1,1,1,7.0,8,"30.4","","",0,2137,"../assets/dfd5ea2e5d2573e45b07d547.webp","https://www.mangago.me/read-manga/little_by_little_kari_sumako/",3613],["Love Hotel Staff Senpai and Kouhai Having All Kinds of First Experiences","Mrmk Z",0,1,1,9.3,272,"0.6","","Love Hotel Staff Senpai and Kouhai; Rabuho Staff no Senpai to Kouhai; Rabuho Staff no Senpai to Kouhai to Iroiro na Hatsutaiken; ラブホスタッフの先輩と後輩; ラブホスタッフの先輩と後輩と色々な初体験",2138,0,"../assets/a3250c577a2ad89b8983c55a.webp","https://www.mangago.me/read-manga/love_hotel_staff_senpai_and_kouhai_having_all_kinds_of_first_experiences/",3614],["Watashi no Ki ni Kuwanai Kouhai","Noumisozoo; Sekizui Hikinuki No Kei",1,1,1,8.7,71,"30.2.4.5","A super-short oneshot by noumisozoo published in the digital oneshot \"Tanhenshuu\"","My Unsatisfying Kouhai; 私の気に食わない後輩",0,2138,"../assets/8548c8b523553148f417807f.webp","https://www.mangago.me/read-manga/watashi_no_ki_ni_kuwanai_kouhai/",3615],["I Could Just Tell","Garun",0,1,1,9.3,98,"2.3.4.6","","nantonaku wakaru yo; なんとなく分かるよ",2615,2139,"../assets/5b437e07479356314e5f2572.webp","https://www.mangago.me/read-manga/i_could_just_tell/",3616],["The unsociable and the sweetheart","Shiomi Naru",1,0,3,9.2,130,"6.5","","",2139,0,"../assets/f393462b6fc00aa49720c89e.webp","https://www.mangago.me/read-manga/the_unsociable_and_the_sweetheart/",3617],["Ato de Shimai Masu.","Meno",0,1,1,8.6,19,"0.4.5","","あとで姉妹ます。",0,2140,"../assets/19462f386326dab4163db204.webp","https://www.mangago.me/read-manga/ato_de_shimai_masu/",3618],["Mahou Shoujo Lyrical Nanoha - A Warm Place (Doujinshi)","Ameiro (Circle)",1,1,1,8.1,15,"20.6","","Mahou Shoujo Lyrical Nanoha dj - A Warm Place",2140,0,"../assets/f9ef9309daa57afdf592e048.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_a_warm_place_doujinshi/",3619],["We Can't Go Back To Just Being Friends","Suzuki",0,1,1,8.7,56,"6","When the assholish Ucchi comes to her gay friend Acchan with one hell of a request, the two of them come to some very strange realisations about each other. A funny, off-kilter comedy story from yuri up-and-comer Suzuki-senpai, with a sequel to come soon!","",2141,0,"../assets/0bf79a23c17a79e34aaf5091.webp","https://www.mangago.me/read-manga/we_can_t_go_back_to_just_being_friends/",3620],["Touhou Project Dj - Kimi Ni Plus","Unknown",1,1,1,8.7,3,"0.20.30.4.5","Pairing: Arisa x Alice","東方Project dj - キミニプラス; Touhou Project dj - Adding to You",0,2141,"../assets/a651e925905c28cd7273dfb0.webp","https://www.mangago.me/read-manga/touhou_project_dj_kimi_ni_plus/",3621],["Touhou - A Dream Dreamt by an Honest Woman (Doujinshi)","Burnt Croquette, Masaki Fry",1,1,1,8.6,7,"0.20.4","Mokou is visiting Eintei. She is taking refuge to avoid the heat. While Tewi, she is using her luck to call a friend to enjoy some chill.","Touhou dj - A Dream Dreamt by an Honest Woman",0,2142,"../assets/e5c571ab9ef1269d512d1db9.webp","https://www.mangago.me/read-manga/touhou_a_dream_dreamt_by_an_honest_woman_doujinshi/",3622],["Kantai Collection Dj - And Still My Blood Yearns For You","Takewan",1,1,1,7.2,21,"20.6","Musashi x Yamato","",2143,0,"../assets/1db51ee55a1dda689a534f40.webp","https://www.mangago.me/read-manga/kantai_collection_dj_and_still_my_blood_yearns_for_you/",3623],["HeartCatch PreCure! - Petit Fleurs (Doujinshi)","Apricot Plus (Circle)",1,1,1,8.4,5,"20.4.5","","HeartCatch PreCure! dj - Petit Fleurs",0,2143,"../assets/eeed8fc7e672ca55a273b095.webp","https://www.mangago.me/read-manga/heartcatch_precure_petit_fleurs_doujinshi/",3624],["Qyootie Q -Qilin Girl's Courtship-","Shio Butter",0,0,2,9.1,104,"17.2.0.6.3.12","Kuchiba, a good looking girl feared for her fiery personality, decides that she's not going to get into any more fights now that she's a high school student.\nHowever, on her very first day of school, she gets caught up in a scrap with a girl named Qisha, one of the \"werefolk\", who considers her an enemy because of a misunderstanding. Werefolk are a rare type of demihuman, with only 30,000 living in Japan, and Qisha has heard that Kuchiba has been busy bullying them.\nBecause of that, she challenges Kuchiba to a duel, but...","Qyootie Q! -麒麟娘と婚約事情-; Qyootie Q! -Kirin Musume to Konyaku Jijou-",2144,0,"../assets/fc2651359fb12d4e16df6902.webp","https://www.mangago.me/read-manga/qyootie_q_qilin_girl_s_courtship/",3625],["Becoming a Lucky Pervert due to an Uniform Button","Youha",0,1,1,9.0,63,"4.0.30.3","Be careful with uniform buttons.","Seifuku no Botan kara Lucky Sukebe ni Natta Hanashi; 制服のボタンからラッキースケベになった話",0,2144,"../assets/e04a0b29e5d0781b09b63073.webp","https://www.mangago.me/read-manga/becoming_a_lucky_pervert_due_to_an_uniform_button/",3626],["Hajimete Kisu Shita Toki no Onnanoko Futari no Hannou.","Hachiko",0,1,1,8.4,61,"4.30.2.5","[url=https://www.pixiv.net/en/users/1510254][img]https://i.imgur.com/oiVINmy.png[/img] Mangaka’s Pixiv[/url]\n[url=https://twitter.com/hachikoko_][img]https://i.imgur.com/dQCXZkU.png[/img] Mangaka’s Twitter[/url]","Реакция девочек на их первый поцелуй.; 初めてキスしたときの女の子ふたりの反応。",0,2145,"../assets/d7036efbaaac1800c7061144.webp","https://www.mangago.me/read-manga/hajimete_kisu_shita_toki_no_onnanoko_futari_no_hannou/",3627],["A  about the start of an onee-loli relationship","Nanateru",0,1,1,8.1,37,"4.6.30","","",2620,2146,"../assets/dc9d9f34c41e366c8061a62a.webp","https://www.mangago.me/read-manga/a_manga_about_the_start_of_an_onee_loli_relationship/",3628],["Gaze","Ootomo Megane",1,1,1,7.7,48,"3.6","","",2146,0,"../assets/b6793524715c631d2a9a9144.webp","https://www.mangago.me/read-manga/gaze/",3629],["The Gyaru and Rich Girl's Secret Training","Sezaki Umi",1,1,1,8.7,189,"6.30.3","https://www.pixiv.net/en/artworks/85275728","Gyaru to Ojou-sama no Himitsu Tokkun.; ギャルとお嬢様の秘密特訓。",2147,0,"../assets/d390c4509e2acca733373330.webp","https://www.mangago.me/read-manga/the_gyaru_and_rich_girl_s_secret_training/",3630],["Love Live! Dj - Mujikaku Emotion","Perori Meshi (nigirimeshi)",1,1,1,10.0,6,"20.4","Pairing: Maki x Nico","ラブライブ! dj - 無自覚エモーション",0,2147,"../assets/a9a497b19ed91f6c1d99ad86.webp","https://www.mangago.me/read-manga/love_live_dj_mujikaku_emotion/",3631],["Zutto Issho ni Itai","Iro Ayame",0,1,1,8.3,30,"4.6.20","","I Want to Stay Together, Forever.; ずっと一緒にいたい",2621,2148,"../assets/929a33c2b6aa30f7aec86008.webp","https://www.mangago.me/read-manga/zutto_issho_ni_itai/",3632],["Love Loop ∞","Amano Shuninta",1,1,1,9.2,311,"30.6","","",2149,0,"../assets/9c67b75be36e0df465eaa148.webp","https://www.mangago.me/read-manga/love_loop/",3633],["Kiniro Mosaic Dj - Summer Blossom","Ponpon-o, Mountain Pukuichi",1,1,1,7.5,12,"20.3.4","Pairing: Karasuma x Kuzehashi","",0,2149,"../assets/10337698df31653f3d1ff755.webp","https://www.mangago.me/read-manga/kiniro_mosaic_dj_summer_blossom/",3634],["Love Live! - Rely On Me (Doujinshi)","Aracorogasu",1,1,1,9.1,13,"0.20.2.4","A little light Maki/Nico shoujo-ai","(Wonderful Stage! 3rd Live!) rely on me (Love Live!); (ワンダフルステージ!3rd Live!) rely on me (ラブライブ!)",0,2150,"../assets/a853ed908a26d73ed514d3b4.webp","https://www.mangago.me/read-manga/love_live_rely_on_me_doujinshi/",3635],["Summer Fuse","Momono Moto",1,1,1,8.7,69,"20.6.30","","",2151,0,"../assets/14845c737b282ba9743a09a7.webp","https://www.mangago.me/read-manga/summer_fuse/",3636],["Touhou Project Dj - Touhousei Shirogoudou - Yozora Kagaya Hoshi Ni Namusan!!","Atkinson (atoki), Bokugeki Absolute (reio), Do Or Die? (haduki Kasane), Manju Monju (kasai Yousui), Sekai No Tara Inaba (ookami Inu), Sekai No Tara In, Unknown",0,0,5,9.5,4,"20.4","Pairing: Hijiri x Shou","東方Project dj - 東方星白合同「夜空に輝く星に南無三!!」; Touhou Project dj - Worshipping the Brightest Star in the Night Sky!",0,2151,"../assets/759ac05fabe490aeeb4028ac.webp","https://www.mangago.me/read-manga/touhou_project_dj_touhousei_shirogoudou_yozora_kagaya_hoshi_ni_namusan/",3637],["Little Things: Who Is The Killer? - Arknights (Doujinshi)","Deatiose",1,1,1,9.0,23,"19.30.4.20","Lappland and Texas make a pit stop on their journey. However, the village they arrive at aren't the most welcoming. [READ LEFT TO RIGHT.]\nRead Little Things: Who Is The Killer? - Arknights (Doujinshi) on mangago","Little Things: Wer Ist Der Killer?",0,2152,"../assets/d66d79a18aabcf98b06703af.webp","https://www.mangago.me/read-manga/little_things_who_is_the_killer_arknights_doujinshi/",3638],["Red Umbrella White Umbrella","Takahashi Mako",1,1,1,8.1,29,"6.3.30","","",2153,0,"../assets/12b532a97f8fe0768b9e87c2.webp","https://www.mangago.me/read-manga/red_umbrella_white_umbrella/",3639],["Touhou - Sato Kaeshi (Doujinshi)","Personal Color (Circle)",1,1,1,10.0,1,"20.1.12.4","Patchouli starting a research. She wants to visit Makai. Koakuma's Home world","里帰し; Touhou - Going Home; Touhou dj - Going Home; Touhou dj - Sato Kaeshi",0,2153,"../assets/d0009fe2afed4ff3467f2044.webp","https://www.mangago.me/read-manga/touhou_sato_kaeshi_doujinshi/",3640],["Love Left Behind","Mochizawa",0,0,2,7.8,25,"1.22.6","Sunae meets the ghost of her dead twin sister.","",2154,0,"../assets/c20e8b36bfe70c2dde1743d3.webp","https://www.mangago.me/read-manga/love_left_behind/",3641],["Love Live! Dj - Heart Panic Kotori-chan","Kumichou Box (kotori No Musen Lan)",1,1,1,8.8,8,"20.2.4","Pairing: Kotori x Umi","ラブライブ! dj - ハートパニックことりちゃん",0,2154,"../assets/de82b7e529542f14a0b7227c.webp","https://www.mangago.me/read-manga/love_live_dj_heart_panic_kotori_chan/",3642],["My Nightly Bread","Moya",1,1,1,8.2,49,"1.4.6","Links: Artist’s Pixiv","Yoru no Ikitsugi; 夜の息継ぎ",2625,2155,"../assets/4c289b1a635c8b90590f309e.webp","https://www.mangago.me/read-manga/my_nightly_bread/",3643],["Mouretsu Pirates - Koufuku Plumiera (Doujinshi)","ANCHOR (Circle), Mutou Mato",1,1,1,8.8,13,"20.6","","(GirlsLoveFestival8) 幸福プルミエラ (モーレツ宇宙海賊); Bodacious Space Pirates - Plumiera Happiness; Moretsu Uchuu Kaizoku - Koufuku Plumiera",2155,0,"../assets/702d66ec2ec8a469c4aff5aa.webp","https://www.mangago.me/read-manga/mouretsu_pirates_koufuku_plumiera_doujinshi/",3644],["Zombies Becoming Normal Would Just Be Scary","Neji",0,1,1,7.7,61,"4.24.30.3","https://twitter.com/nejirinbooo/status/1321064064978616322","Zombie ga Futsū ni Nattara Kowai Natte Iu Dake no Hanashi; ゾンビが普通になったら怖いなっていうだけの話",0,2156,"../assets/bc0f8e640923b74b03e70fc5.webp","https://www.mangago.me/read-manga/zombies_becoming_normal_would_just_be_scary/",3645],["So hold my hand one more time","Natsushi, Tetsubou Shounen (circle)",0,1,1,6.7,14,"6.20","","",2157,0,"../assets/8deff61283aa24ae0fa332fb.webp","https://www.mangago.me/read-manga/so_hold_my_hand_one_more_time/",3646],["Touhou - Miko Increase (Doujinshi)","Calamity Tribe, Oinari",1,0,2,10.0,1,"20.4","Reimu is shorthanded for the Hakurei Shrine’s New Year’s ceremonies, but she’s quick to enlist Alice and Suika into shrine maiden.","みこまして; Miko Mashite",0,2157,"../assets/08c4517332bd3274c9b0f134.webp","https://www.mangago.me/read-manga/touhou_miko_increase_doujinshi/",3647],["Saki - You ni Tokete Mazaru (Doujinshi)","Sakasana",1,1,1,7.5,30,"20.2.6","","陽に溶けて混ざる; Saki dj - Youni Tokete Mazaru",2158,0,"../assets/c0a23763b2c252fb68540fe2.webp","https://www.mangago.me/read-manga/saki_you_ni_tokete_mazaru_doujinshi/",3648],["Aikatsu! Dj - Top Idol Ni Natte Mo","Cherry Moon, K-zima",1,1,1,8.0,6,"20.4","Pairing: Ichigo x Aoi","アイカツ! dj - トップアイドルになっても; Aikatsu! dj - Even If You Become the Top Idol",0,2158,"../assets/c94f6d1b3aad1385f5c5b30d.webp","https://www.mangago.me/read-manga/aikatsu_dj_top_idol_ni_natte_mo/",3649],["Mahou Shoujo Lyrical Nanoha - An Afternon With Bitter Cake (doujinshi)","Yomoyama, Kannari",0,1,1,8.5,11,"20.4.6","","",2628,2159,"../assets/ccc885081f11df8db88daad1.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_an_afternon_with_bitter_cake_doujinshi/",3650],["Maki Senpai Is Afraid of Harassment!","Oosawa Yayoi",0,0,6,9.4,138,"0.14.5.6","The editor-in-chief, Maki Ishikawa, is kind to co-workers, good at her job, and acts like the ideal boss! But in front of her junior colleague, Nodoka Minami, she shows an entirely different side of herself.\n\"Maki-senpai, I can always count on you!\" Minami always says with a smile.\nMaki just can't take it! She wants to get to know Minami better, but as her Boss she can't help but worry:\n\"Would it be harassment to ask for her phone number?\"\n“Can I ask her out to lunch?\"\n\"Who would want a boss that thinks you're cute!?\"\nIshikawa is going crazy! She definitely doesn't want to abuse her power, but she wishes they could be be friends... or maybe even more?","Harassment ga Kowai Maki-senpai!; ハラスメントが怖いマキ先輩!",2159,0,"../assets/bcaeae93619327ee2b3b8817.webp","https://www.mangago.me/read-manga/maki_senpai_is_afraid_of_harassment/",3651],["Pocket Monsters - A Missed Chance and Malasada (doujinshi)","Chori, Mokki",1,1,1,8.3,12,"20.4.6","","",2629,2160,"../assets/9b58805190a8566773d2675a.webp","https://www.mangago.me/read-manga/pocket_monsters_a_missed_chance_and_malasada_doujinshi/",3652],["Taking a Picture of Yuu","Madoi",1,1,1,8.5,83,"30.4.5","","",0,2161,"../assets/34698f563725533efc009e47.webp","https://www.mangago.me/read-manga/taking_a_picture_of_yuu/",3653],["Senpai no Neko","Takemiya Jin",0,1,1,8.5,62,"6.20","","先輩の猫",2161,0,"../assets/959a6ca07b395df8a9baa24c.webp","https://www.mangago.me/read-manga/senpai_no_neko/",3654],["A About A Gyaru That Loves a Gyaru That's Friendly to Otaku","Mizuhira",1,1,1,8.1,64,"30.0.4.3","An otaku is friend with a gyaru. Someone isn't happy about it.","オタクに優しいギャルのことが好きなギャルの漫画",0,2162,"../assets/19a439709c823946d7055d4e.webp","https://www.mangago.me/read-manga/a_manga_about_a_gyaru_that_loves_a_gyaru_that_s_friendly_to_otaku/",3655],["The Day The Cherryfruit Ripens","Isoya Yuki",1,1,1,8.3,50,"30.6","","",2162,0,"../assets/0d703f46a3a35e10a539e478.webp","https://www.mangago.me/read-manga/the_day_the_cherryfruit_ripens/",3656],["Narcissus Twins","Yatosaki Haru",1,1,1,7.5,105,"20.6.30","","Kembar Narkissos; Narukissosu no Futago; ナルキッソスの双子",2163,0,"../assets/e9a05d273bc9988450306c18.webp","https://www.mangago.me/read-manga/narcissus_twins/",3657],["Touhou - Patchouli & Koakuma (Doujinshi)","Cocco, Sako",1,1,2,7.3,3,"20.12.4","Story about a doujin artist, Patchouli Knowledge and her assistant Koakuma.","パチュリーと小悪魔; Touhou - Patchouli & Koakuma; Touhou - PatchyKoa; Touhou dj - Patchouli & Koakuma; Touhou dj - PatchyKoa",0,2163,"../assets/b68fa170fbe64dc9f50a5a16.webp","https://www.mangago.me/read-manga/touhou_patchouli_koakuma_doujinshi/",3658],["Madowaseru Onnatachi","Kasai Sui, Umenogi Bino, Unoshima Yoh, Ameishi, Takahashi Natsuko, Namo, Matsumoto Suisei, Kurokawa Yumi, Yamada Kanae, Fukushima Satoshi, Kari Sumako, Tomi Akihito, Ohtake Masao, Kuro",1,0,2,4.1,45,"2.0.6.3.25","Her smile makes my heart clench sweetly in my chest. The first love of a high school girl, a mysterious bunny, a sister who blindly loves her brother, and a glamorous librarian... A collection of thirteen \"fascinating women\" stories. Please enjoy the beauty of the gems of the manga magazine HARTA.\n**Contents:**\n1. \"Mugiwara Boushi no Onnanoko\" (????????) by Takahashi Natsuko\n2. \"Harutatsu Ane\" (????) by Kurokawa Yumi\n3. \"Tsukumo Kitan\" (?????) by Ameishi\n4. \"Nee-san, Okite\" (????????) by Umenoki Bino\n5. \"Nare no Hate Waltz\" (????????) by Kari Sumako\n6. \"Itoko no Onee-san\" (????????) by Tomi Akihito\n7. \"90 59 88\" by Ohtake Masao\n8. \"Momonoki Haruko no Aijou\" (????????) by Unoshima Yoh\n9. \"Perapera Marumaru\" (????????) by Yamade Kanae\n10. \"Aoi Yoru\" (???) by namo: Kuroda and Shimamura get trapped in a classroom and everything gets worse when they see two of their teachers are having sex.\n11. \"Miss Hohokabe Toshokan no Maryoku\" (MISS??????????) by Matsumoto Suisei\n12. \"Bucchouzura no Bunny\" (???????) by Kasai Sui\n13. \"Fukasaku Kei\" (???) by Fukushima Satoshi","惑わせる女たち; Madowaseru Onna-tachi; Deceiving Women; Les femmes trompeuses",2164,0,"../assets/69247586c70ff07dcd652001.webp","https://www.mangago.me/read-manga/madowaseru_onnatachi/",3659],["Saki Dj - Kugatsu No Tsuki, Juunigatsu No Hoshi","Hakka-ya  Tokumi Yuiko",1,1,1,6.0,2,"20.1.3.4","","Saki dj - The Moon in September and Stars in December",0,2164,"../assets/49eae4575b791adb7d766b17.webp","https://www.mangago.me/read-manga/saki_dj_kugatsu_no_tsuki_juunigatsu_no_hoshi/",3660],["Knife, Room, Knife","Pobae",0,0,9,9.6,65,"1.7.2.3.4.5.6","A dull, ordinary summer in high school. Then, one day, someone claiming to be from the future suddenly appeared.\n“If this really is when I was 18, and it’s June right now, then soon… someone might kill me.”","칼, 방, 칼",2632,2165,"../assets/4019b853bf40e14c0ac3f368.webp","https://www.mangago.me/read-manga/knife_room_knife/",3661],["Mahou Shoujo Madoka Magica Dj - Kirakira No Yume No Naka De Sono Hi Ga Itsuka Kuru Made","Morinaga Milk  & Myao",1,1,1,7.8,33,"20.6","","魔法少女まどか☆マギカ dj - キラキラの夢の中で その日がいつか来るまで; Mahou Shoujo Madoka Magica dj - Awaiting for That Day in This Sparkling Dream",2165,0,"../assets/e4bd78de2725a10216e95115.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_kirakira_no_yume_no_naka_de_sono_hi_ga_itsuka_kuru_made/",3662],["Hone ni Negai wo, Hoshi ni Noroi wo","IKUTA Hana",0,1,1,9.3,72,"1.2.4.6","Aoi’s twin sister, Akane, was in a picture-perfect relationship with their next-door neighbor and childhood friend, Mashiro.\nAoi had always harbored secret feelings for Mashiro, but after Akane’s sudden death, those feelings become tangled with guilt and a heavy sense of responsibility. One night, while in Akane’s room, Aoi uncovers a hidden stash of articles connected to their parents’ mysterious accident…\nA suspenseful yuri story unraveling the truth behind a tragic death, and the complicated love left behind.","骨に願いを, 星に呪いを",2634,2166,"../assets/5fe8bdd95e9c2b96361dac08.webp","https://www.mangago.me/read-manga/hone_ni_negai_wo_hoshi_ni_noroi_wo/",3663],["Strike Witches Dj - Prankster Angel","Hiro Kazuki",1,1,1,8.5,15,"20.6","Erica x Gertrud","",2166,0,"../assets/482ac17614a3270e42f45e78.webp","https://www.mangago.me/read-manga/strike_witches_dj_prankster_angel/",3664],["Twisted Brutal Couple","Yoshino Haruta",0,1,1,8.3,147,"6.30","[url=https://www.pixiv.net/en/users/33365073][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/3_c4p][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Kojirase Satsubatsu Kappuru; 拗らせ殺伐カップル",2167,0,"../assets/292bfb1b8d0a245eb26877ef.webp","https://www.mangago.me/read-manga/twisted_brutal_couple/",3665],["Love Live! Dj - Y&a","Umenomi Gahou (umekichi)",1,1,1,8.7,15,"20.4","Pairing: Arisa x Yukiho","",0,2167,"../assets/2f99e0d0cfdffca2229237ba.webp","https://www.mangago.me/read-manga/love_live_dj_y_a/",3666],["Sky-Blue Melancholic","Hamano Ringo",1,1,1,8.2,69,"2.6.1.3.5","A spinoff and prequel to Cotton Candy focusing on Bun-chan, and her old love.","空色メランコリック; Sorairo Melancholikku",2168,0,"../assets/1b4a1f3420697cec245f4b03.webp","https://www.mangago.me/read-manga/sky_blue_melancholic/",3667],["Love Live! Dj - Sweets Time!","Colette (chocolate)",1,1,1,8.4,5,"0.20.3.4","Pairing: Kotori x Umi","",0,2168,"../assets/0514b2067810e3ade39941d3.webp","https://www.mangago.me/read-manga/love_live_dj_sweets_time/",3668],["That Time Me and My Friend Tried Raising Our Skirts 10cm Above the Knee","Aweida",1,1,1,8.2,97,"19.30.6.5","","",2169,0,"../assets/14b9d07801dd95dc86d811b7.webp","https://www.mangago.me/read-manga/that_time_me_and_my_friend_tried_raising_our_skirts_10cm_above_the_knee/",3669],["Kantai Collection Dj - Akatsuki No Tsubasa","38-shiki",1,0,2,8.7,6,"20.4","A very cute alternate reality story about these two aircraft carriers.","Wings of Dawn",0,2169,"../assets/3f5f28f1822abd5ca543645d.webp","https://www.mangago.me/read-manga/kantai_collection_dj_akatsuki_no_tsubasa/",3670],["Even a Dog Might Stumble Upon a Princess","KANNO Fumi",0,0,6,9.4,200,"0.2.6","\"I'm Shiori Inumata, a \"loyal dog\" editor who can't say no to writers. Today, I've been dragged to a cabaret club for an interview? As I take my seat, the number one hostess, Miyu, sits down across from me and her sweet, enchanting words and playful touch make my heart race.\nShe's so kind to someone as boring as me. I'm already falling for her? or so I thought. After a few more drinks than I'm used to, I make a catastrophic mistake. Bewilderingly, she asks, \"Would you pay three million yen for a relationship with me? Platonic, romantic, or something else, it doesn't matter to me.\" What kind of arrangement is that?!\"","Even a Dog Might Stumble Upon a Princess犬も歩けば姫に当たる",2170,0,"../assets/9c4e89cb76f5059b641dc86b.webp","https://www.mangago.me/read-manga/inu_mo_arukeba_hime_ni_ataru/",3671],["Love Live! Dj - Kyou Dake Wa Uchi No Nicocchi","Tohonifun (chado)",1,1,1,8.6,7,"0.20.3.4","Pairing: Nico x Nozomi","ラブライブ! dj - 今日だけはウチのにこっち; Love Live! dj - Nicocchi is Mine, Just For Today",0,2170,"../assets/aaf06fd112f8b4964a1c95d7.webp","https://www.mangago.me/read-manga/love_live_dj_kyou_dake_wa_uchi_no_nicocchi/",3672],["Love Live! Dj - Maki-chan Aisare Aiueo!","Curl Up (murata), Labo (komakaro)",1,0,2,9.6,26,"20.6","Pairing: Nico x Maki","ラブライブ! dj - 真姫ちゃん愛されあいうえお！; Love Live! dj - My Kitten; Love Live! dj - Time for Lovers",2171,0,"../assets/9d69a338510d64116fb00ff1.webp","https://www.mangago.me/read-manga/love_live_dj_maki_chan_aisare_aiueo/",3673],["Touhou Project - Kimi ga Suki da to Tsutaetai!! (Doujinshi)","Neko No Sakegoto",1,0,2,9.3,3,"0.20.4","From Gaku Gaku Animal Land:\nYoumu and Marisa get together to discuss their love woes once again. But it seems this time they have decided to be radically frank about their feelings?","Touhou Project dj - I Want to Tell You That I Love You!!; 東方Project dj - 君が好きだと伝えたい!!",0,2171,"../assets/e1faba38855fa613d5f656ad.webp","https://www.mangago.me/read-manga/touhou_project_kimi_ga_suki_da_to_tsutaetai_doujinshi/",3674],["Granblue Fantasy Dj - Anata E Tsuzuku Nihosanpo","Inumichi. (hatamichi Mihiro)",1,0,3,10.0,1,"20.4","Pairing: Djeeta x Zeta","グランブルーファンタジー dj - あなたへつづくにほさんぽ",0,2172,"../assets/a1d589a35787e282c50b9cd5.webp","https://www.mangago.me/read-manga/granblue_fantasy_dj_anata_e_tsuzuku_nihosanpo/",3675],["Summoned Along with a Home Center, I'll Bring About a Dungeon Renovation!","Hoshizaki Kon",0,0,3,8.5,126,"6.0.12","One day, while Saeki Maho visits her favorite hangout spot, her local home center, a sudden Earthquake knocks her unconscious. When she awakens, she discovers she and the entire home center have been transported to another world at the bottom of Melquodia Dungeon, home to the fiercest monsters imaginable. Joined by a misfortunate adventurer named Fiona, Maho needs to find a way out of this dungeon, but luckily, she has everything she could need in one convenient place...","ホームセンターごと呼び出された私の大迷宮リノベーション • Home Center-goto Yobidasareta Watashi no Daimeikyuu Renovation!",2173,0,"../assets/812df41bd23581de1a2bd19a.webp","https://www.mangago.me/read-manga/summoned_along_with_a_home_center_i_ll_bring_about_a_dungeon_renovation/",3676],["Kimi ni Sasageru Negaigoto","Tsuke",0,1,1,8.9,61,"4.30.2.3","[url=https://www.pixiv.net/member.php?id=11771521][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/c_eyphka][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","君に捧げる願い事",0,2173,"../assets/4963e0600bc71ec300565879.webp","https://www.mangago.me/read-manga/kimi_ni_sasageru_negaigoto/",3677],["Touhou - The Miko Comes and Gives a Kiss (Doujinshi)","True Plum Pictorial (Circle)",1,0,2,7.6,10,"0.20.6","","Touhou dj - The Miko Comes and Gives a Kiss",2174,0,"../assets/7fc07bbabb0e5f59d4b47df5.webp","https://www.mangago.me/read-manga/touhou_the_miko_comes_and_gives_a_kiss_doujinshi/",3678],["Touhou - Higashi no Kuni no Nemuranai Utage (Doujinshi)","Pixel Phantom, Idumi Sakurazawa",1,1,1,4.0,1,"20.12.4","contain 2 stories, A very sweet Youmu x Yuyuko. Where Yuyuko is nursing a sick Youmu. Also a bonus story of Youmu x Reisen.","Sleepless Banquet of the Eastern Country; 東の国の眠らない宴",0,2174,"../assets/e6d537822d46c3f8c59860a2.webp","https://www.mangago.me/read-manga/touhou_higashi_no_kuni_no_nemuranai_utage_doujinshi/",3679],["Mahou Shoujo Madoka Magica - Omake Hon","Yamada Ako",1,1,1,8.1,32,"20.6","","",2175,0,"../assets/113298097a41f207e7d7cccf.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_omake_hon/",3680],["Touhou - A Dream Dreamt by a Honest Woman (Doujinshi)","Burnt Croquette, Masaki Fry",1,1,1,7.7,6,"0.20.4","Mokou is visiting Eintei. She is taking refuge to avoid the heat. While Tewi, she is using her luck to call a friend to enjoy some chill.","",0,2175,"../assets/e5c571ab9ef1269d512d1db9.webp","https://www.mangago.me/read-manga/touhou_a_dream_dreamt_by_a_honest_woman_doujinshi/",3681],["I'm Bound by Miho-chan","Mekariruwii",1,1,1,7.2,150,"24.25.6","","美世ちゃんは私を束縛する",2176,0,"../assets/6a7aa4efb6d73c319e6decf6.webp","https://www.mangago.me/read-manga/i_m_bound_by_miho_chan/",3682],["Nukumori Blanket","Kumoko",1,1,1,8.8,77,"30.4.1.5","","",0,2176,"../assets/0d32cbe3855c193292d2d233.webp","https://www.mangago.me/read-manga/nukumori_blanket/",3683],["Odaibako Yuri","Ryo Tsuzura",0,0,3,9.0,39,"0.5.6","","Mother Daughter Yuri (?); MotherDaughter Yuri (?); お題箱百合; ロリおね百合; 母娘百合(?); 猫の香水百合; 社会人百合; 逆襲百合",2177,0,"../assets/2cdc373b7bfe4e369389e5b4.webp","https://www.mangago.me/read-manga/odaibako_yuri/",3684],["Touhou Dj - How To Hold Hands","+legacy, Unknown",1,1,1,9.3,3,"20.2.4","","",0,2177,"../assets/15fd9d0cf5630281842de395.webp","https://www.mangago.me/read-manga/touhou_dj_how_to_hold_hands/",3685],["A Secret to a Rainy Day","Hongbaek",0,0,3,9.1,307,"2.6.7","Lucy’s the school’s queen bee who somehow always has the worst luck when it rains. Her nerdy roommate, Dana, actually likes rainy days. The two have nothing in common, but the endless rain in Forks soon blurs the lines between them.","비 오는 날 비밀 사이",2178,0,"../assets/6edbe7ea935d1602aec8653e.webp","https://www.mangago.me/read-manga/a_secret_to_a_rainy_day/",3686],["Love Live! Dj - Romantic Summer","Prism Pink (karuha)",1,1,1,9.2,15,"20.4","Pairing: Maki x Nico","",0,2178,"../assets/426dc800ee3fdc9867309bcd.webp","https://www.mangago.me/read-manga/love_live_dj_romantic_summer/",3687],["Reversal (IMURA Ei)","IMURA Ei",0,1,1,8.8,47,"1.6","A high school girl tries out being a prostitute. She ends up being surprised as her first client turns out to be a girl.","",2179,0,"../assets/16283ea41b9374e03080d974.webp","https://www.mangago.me/read-manga/reversal_imura_ei/",3688],["YuruYuri - I Want to Stay by Your Side (Doujinshi)","Upa Goya (Circle)",1,1,1,8.7,3,"0.20.4.5","","Anata no soba ni itai no; アナタノソバニイタイノ",0,2179,"../assets/6dc21fd66628f14f932f5372.webp","https://www.mangago.me/read-manga/yuruyuri_i_want_to_stay_by_your_side_doujinshi/",3689],["Can","Teunteun",0,0,3,9.3,200,"1.12.6.2.7.10","Lilith is a rookie succubus who can’t stomach men’s energy. After 25 days without a meal, she has just five days left before she fades away.","서큐버스는 안되나요?",2180,0,"../assets/d40a4f228016d81be70ad597.webp","https://www.mangago.me/read-manga/can_t_i_be_a_succubus/",3690],["Azumi-chan and Kochou-chan","Amane",0,0,8,9.0,38,"2.4.3","Asumi, whose earnest nature makes her a pillar of support for everyone, is dating Kocho, the most beautiful girl in their grade. However, the one thing he realised after getting together with her was that she was actually a \"queen bee\" type who is utterly self-centred and totally agressive. Asumi, who finds herself constantly at Kocho’s mercy, can’t stop her heart from racing at her every word and action! But is it actually Kocho who’s getting all flustered?","Azumi-chan to Kochou-chan; 亜澄ちゃんと胡蝶ちゃん",0,2180,"../assets/15bf35b77fbd6aea11e43615.webp","https://www.mangago.me/read-manga/azumi_chan_and_kochou_chan/",3691],["Yuuki Yuuna Wa Yuusha De Aru Dj - Arrive - The Flower Of Hope Will Bloom One Day","Junk Story (michairu)",1,1,1,8.0,3,"20.4","Pairing: Tougo x Yuuna","Yuuki Yuuna wa Yuusha de Aru dj - ARRIVE",0,2181,"../assets/d1b56d4930cba78d6d1bc870.webp","https://www.mangago.me/read-manga/yuuki_yuuna_wa_yuusha_de_aru_dj_arrive_the_flower_of_hope_will_bloom_one_day/",3692],["The Wolf has Appeared!","Tidak diketahui",0,0,6,9.5,304,"6.8.2.22.1.7","","늑대가 나타났다!",2182,0,"../assets/28d7505ca778deb2ea48ced1.webp","https://www.mangago.me/read-manga/the_wolf_has_appeared/",3693],["Maria-sama ga Miteru - Watashi no Shiroi Bara (Doujinshi)","Usagi Koya (Circle)",1,1,1,0,0,"20.3.4","Cute little doujin about Shimako and Sei-sama.","わたしのしろいばら; Maria-sama ga Miteru dj - My White Rose; Maria-sama ga Miteru dj - Watashi no Shiroi Bara",0,2182,"../assets/74a0633543b07478e3aebcaa.webp","https://www.mangago.me/read-manga/maria_sama_ga_miteru_watashi_no_shiroi_bara_doujinshi/",3694],["Boundary Line","Tamatsuu",1,1,1,7.6,15,"4","Rin approaches Hinata with an unusual request.","",0,2183,"../assets/12fec036aca8f9298fb23002.webp","https://www.mangago.me/read-manga/boundary_line/",3695],["xxx Shitai Kurai Kawaii Kimi ga","Kasuga Sunao",0,1,3,7.8,13,"6.30","Yuri oneshot collection from 2015 by Kasuga Sunao.","×××したいくらい可愛い君が",2183,0,"../assets/fb5a873877e9dd4022ce840b.webp","https://www.mangago.me/read-manga/xxx_shitai_kurai_kawaii_kimi_ga/",3696],["Lucky Star dj: Kona Kaga After Story","Eunos",1,0,5,6.0,6,"0.19.20.6","Konata ponders the beauty of Kagami’s name in the middle of a festival. Embarrassed, Kagami thinks that Konata has a nice name as well until they're both calling out each other's name with the bang of fireworks.","",2184,0,"../assets/979c4f9ac8ea09401ed45518.webp","https://www.mangago.me/read-manga/lucky_star_dj_kona_kaga_after_story/",3697],["Kantai Collection - Blue Sky Blue (doujinshi)","Unknown",1,1,1,10.0,1,"20.4","","",0,2184,"../assets/0a5edc986ecbb0275d6e99ad.webp","https://www.mangago.me/read-manga/kantai_collection_blue_sky_blue_doujinshi/",3698],["Beach♥Girls","Naoko Kodama",1,1,1,7.7,134,"6.30","","",2185,0,"../assets/2278da47f396150cf99150a6.webp","https://www.mangago.me/read-manga/beach_girls/",3699],["Hanayo-chan and the 7 Dwarfs...?","Ikuma Satsuki",0,1,1,7.2,5,"4.0.20","","Hanayo-chan and the 7 Dwarfs; 花陽ちゃんと7人の小人と; 花陽ちゃんと7人の小人と...?",0,2185,"../assets/fdd6d7e5b4a23cfc220c4854.webp","https://www.mangago.me/read-manga/hanayo_chan_and_the_7_dwarfs/",3700],["Senpai no Tokubetsu","Ogata Akane",1,1,1,8.5,53,"30.2.4.3.5","From the 25th Sunday Battle 8, theme: oshi.\nRead Senpai no Tokubetsu on mangago","My Special Senpai",0,2186,"../assets/5b07bc3f58f63cf0cb1872e6.webp","https://www.mangago.me/read-manga/senpai_no_tokubetsu/",3701],["Oshigoto desu yo! Akane-san","Kimura Matsuri",0,0,10,9.3,30,"0.6.5","Crazy office 4-koma starring Akane, a programmer constantly haunted by encroaching deadlines, and Yamagami, a salesperson hunting for Akane's love by bringing her even more jobs!","Great Worker Akane",2186,0,"../assets/ee2788b357c7fbfef7f3bd7e.webp","https://www.mangago.me/read-manga/oshigoto_desu_yo_akane_san/",3702],["The Idolm@ster Cinderella Girls Dj - Vanillalip","82 (yuura)",1,1,1,7.0,2,"20.4","Pairing: Frederica x Kanade","The Idolm@ster Cinderella Girls dj - Vanilla Lip",0,2187,"../assets/8731fd3842879f6d8af373ba.webp","https://www.mangago.me/read-manga/the_idolm_ster_cinderella_girls_dj_vanillalip/",3703],["Kamuko","Inuburo",1,1,1,7.3,19,"30.4","[From Lililicious]:\n\"Kamuko,\" is a funny, weird, short full-color story.","カムコ",0,2188,"../assets/69b3bbcf4eb88351a8d44608.webp","https://www.mangago.me/read-manga/kamuko/",3704],["Vanity Angel","Asano Kaori",1,0,9,5.3,11,"0.6.22","Humorous erotic story about two girls (Non and Melon) who end up in the past as a result of the cataclysms that happen when Non gets off thinking about her love.","ヴァニティ エンジェル",2189,0,"../assets/20337feef762c32521f57552.webp","https://www.mangago.me/read-manga/vanity_angel/",3705],["Mahou Shoujo Lyrical Nanoha - Time of Love (doujinshi)","Ameiro Nanashiki",0,1,1,8.7,3,"20.2.3.4","This is a 20 odd page long story featuring Nanoha and Fate in their high school days with their friends.","",0,2189,"../assets/b0637e4e9f58cf13a0257f27.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_time_of_love_doujinshi/",3706],["Practice Plus","Higenamuchi",0,1,1,8.0,53,"6.19.30","","",2190,0,"../assets/7ca296408525d77f4ad974da.webp","https://www.mangago.me/read-manga/practice_plus/",3707],["Touhou Project dj - Snow Light","AKANAGI Youto",1,1,1,7.3,3,"20.4","Being in the snow with your lover like this immerses you in a special feeling.","",0,2190,"../assets/124a8de3438bbeed2d4d7289.webp","https://www.mangago.me/read-manga/touhou_project_dj_snow_light/",3708],["In Sickness","Shii Hirone",1,1,1,6.7,27,"4","","",0,2191,"../assets/010347d8279132e8d30cdbbc.webp","https://www.mangago.me/read-manga/in_sickness/",3709],["Yama No Susume - AoHina! (Anthology)","Nekopantsu, Ribbon, Ishimari Yuuya, Youta564, Kokekokko Koma",1,0,5,8.7,17,"6","","",2191,0,"../assets/91d6737ede8d9f2cc98a7019.webp","https://www.mangago.me/read-manga/yama_no_susume_aohina_anthology/",3710],["Ojou-sama Matching App","Miyoshi Ito",1,1,1,8.7,27,"26.30.2.4","Two cute and well-kept young ladies cross paths, but the truth is, these girls each harbor a secret from the other...?!\nAs a reward for winning the \"Hakoniwa\" 1-Page Manga Award for the second half of 2022, hosted by Monthly Comic Garden, Ito Miyoshi was granted the privilege to have a one-shot of theirs published.\nRead Ojou-sama Matching App on mangago","Young Ladies' Dating App",0,2192,"../assets/3e7aab4b526f9eed7566ec5e.webp","https://www.mangago.me/read-manga/ojou_sama_matching_app/",3711],["Touhou - Scarlet Dyed in Sunlight (Doujinshi)","Yonurime",1,1,1,8.0,19,"20.6.30","","",2192,0,"../assets/cba39bf6288b05fdf75c13c8.webp","https://www.mangago.me/read-manga/touhou_scarlet_dyed_in_sunlight_doujinshi/",3712],["Touhou Dj - Touhou Alimari Medical","Sazanami Mio",1,1,1,0,0,"20.12.4","What can go so wrong with just one medicine?","",0,2193,"../assets/6e11bc0f9686e2450ff39e8f.webp","https://www.mangago.me/read-manga/touhou_dj_touhou_alimari_medical/",3713],["Strike Witches Dj - Go Hppy!","Izumi Momo   Rpop",1,1,1,7.2,5,"20.4","A short Sanya x Eila story.","Strike Witches dj - Go Happy!",0,2194,"../assets/a0733858b96a838cd5661fb5.webp","https://www.mangago.me/read-manga/strike_witches_dj_go_hppy/",3714],["Eloquent Shirt","Kagero",0,1,1,7.9,42,"4.6.20.30","Misaki and Kokoro go on a small date.\nOriginally posted on: https://twitter.com/tadanoakuta","",2645,2195,"../assets/aceb076914718e2142042e79.webp","https://www.mangago.me/read-manga/eloquent_shirt/",3715],["Harutsugedori wa Shinda Kara","Chirinu Iroha",0,0,2,8.5,203,"10.1.13.2.8.6","Ch.01 - There is a temple deep in the mountains where prying eyes cannot reach, and people are few and far between. Here is where Tokiwa, the head priest's daughter, and Touka, her brother's wife, indulge in each other's company in blissful solitude...\nCh.02 - Tokiwa has devised a way to beat the summer heat, replete with a side of debauchery.","春告鳥は死んだから / And the Spring Bird Sings No More / Since The Spring Herald Bird Died / The Warbler Has Died",2196,0,"../assets/3f572edbef4405ebc7981f9b.webp","https://www.mangago.me/read-manga/haru_tsugedori_wa_shindakara/",3716],["AyaMomi Discommunication","Iroiro Yaru Hito",0,1,10,5.8,8,"21.20.30.12.4.22","A series of oneshots about Aya and Momiji from the work, Touhou Project.","",0,2196,"../assets/fbe70d11b08c0e539c2616a2.webp","https://www.mangago.me/read-manga/ayamomi_discommunication/",3717],["Kuuchuu Sampo","Akiyama Haru",1,1,1,8.7,92,"6","","Aerial Walk",2197,0,"../assets/2ee0309e71010418b8dbc6be.webp","https://www.mangago.me/read-manga/kuuchuu_sampo/",3718],["Haru Ni","Hanaya Fuyou",1,1,1,7.7,14,"30.3.4.5","","春に",0,2197,"../assets/47e83a4fa4138614e07c2f58.webp","https://www.mangago.me/read-manga/haru_ni/",3719],["Koroshiya Yametai","Tonoki Sun",1,0,2,9.3,66,"17.2.6.1","Rose is a hitman allowed residency in exchange for her services, but she is careful to keep it secret from the light of her life, her girlfriend. Benika wishes for a relationship where they can see each other more often, but she must also keep it secret from her wholly devout parent. Father Shirogane is concerned his daughter cannot tell him who she is dating, but he also struggles with the hitman who keeps returning to confess her crimes. Amid all the secrecy, a new conspiracy surrounds the three of them, granting Rose an unexpected chance to leave the hitman life for good. But at what cost?","殺し屋やめたい!; I Wanna to Stop Being Murderer!; Koroshi-ya Yametai!; I Wanna Quit Being a Hitman!",2198,0,"../assets/535afc56e753174ca6f6dddc.webp","https://www.mangago.me/read-manga/koroshiya_yametai/",3720],["Sabotage (Ayumi Kano)","Ayumi Kano",1,1,1,7.2,25,"3.5.4.30","When skipping class leads to unforeseen complications...","",0,2198,"../assets/1c85fa60c52e450dcd2b041d.webp","https://www.mangago.me/read-manga/sabotage_ayumi_kano/",3721],["My Girlfriend is the Cutest Girl in the Whole World","Kosuzume",0,1,1,9.0,189,"6.31.30.5","","私の彼女は世界一カワイイ",2199,0,"../assets/55d44548e34107407bf797bf.webp","https://www.mangago.me/read-manga/my_girlfriend_is_the_cutest_girl_in_the_whole_world/",3722],["Touhou Dj - Hidamari No Yume","Doors",1,1,1,10.0,1,"20.2.4","","",0,2199,"../assets/7153bbce4f84e3af6933b294.webp","https://www.mangago.me/read-manga/touhou_dj_hidamari_no_yume/",3723],["Mahou Shoujo Lyrical Nanoha - Evening Rain (Doujinshi)","Tokoharu",1,1,1,8.8,31,"20.6","","Mahou Shoujo Lyrical Nanoha dj - Evening Rain",2200,0,"../assets/4957a2b11e1cbcbde94e93ee.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_evening_rain_doujinshi/",3724],["Or, My Great Detective","Dr. Pepperco",0,0,6,9.3,14,"0.1.23.2.3.21.4","High schooler Odagiri Momo leaves her home island to attend high school on the mainland. Having grown up on a boring island, Momo dreams of becoming a detective and is always on the lookout for cases. After moving into her first apartment, she meets the mysterious beauty Akaishi Kotone and falls for her at first sight. Declaring she'll make the reluctant Kotone her “assistant” against her will, the two form a buddy team to solve small everyday mysteries together.","或いは、私の名探偵; Aruiwa, Watashi no Meitantei",0,2200,"../assets/a83fbede7174f5880b4b9018.webp","https://www.mangago.me/read-manga/or_my_great_detective/",3725],["Company Girls","Tamamusi",1,0,10,8.9,58,"20.2.6","","たまには社会人百合",2201,0,"../assets/5c48552f3bf2114e79131eba.webp","https://www.mangago.me/read-manga/company_girls/",3726]];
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
