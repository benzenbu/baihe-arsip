import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 31";
const SUMMARY = "Rak 31 (Season 4): Manga #4.141–#4.278 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 31";
const SUB = "Season 4 · Manga #4.141–#4.278 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s4","title":"← Season 4 · Rak 25–32","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false},{"key":"m25","title":"Rak 25","sub":"#3.313–#3.450 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a93fae27-2e0f-4263-97a2-ed5e14dc561e","current":false},{"key":"m26","title":"Rak 26","sub":"#3.451–#3.588 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4808fafd-78f7-4f78-9ce9-6b4dcdeada97","current":false},{"key":"m27","title":"Rak 27","sub":"#3.589–#3.726 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4b2260b1-8760-492d-b0aa-842ae0c678c7","current":false},{"key":"m28","title":"Rak 28","sub":"#3.727–#3.864 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5296931e-fb3e-4180-b929-cb601dd7e7ed","current":false},{"key":"m29","title":"Rak 29","sub":"#3.865–#4.002 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d7ea7045-b497-4cd1-9004-f82c1f004a14","current":false},{"key":"m30","title":"Rak 30","sub":"#4.003–#4.140 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/87ed2e64-5024-4428-9de1-32283e7e8edd","current":false},{"key":"m31","title":"Rak 31","sub":"#4.141–#4.278 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/12730282-144a-45ce-8a3a-0d01efae7272","current":true},{"key":"m32","title":"Rak 32","sub":"#4.279–#4.415 · 137 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d7f6605-75c5-4ee7-a850-24bb5dd0807c","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["Little Things Piling Up","Caramel Crunch",1,1,1,7.0,24,"3.4","Light 'n fluffy shoujo ai","",0,2441,"../assets/0bdcdf81b91c59444c94f0c1.webp","https://www.mangago.me/read-manga/little_things_piling_up/",4141],["Touhou Project Dj - Watch Me","Unknown",1,1,1,7.1,11,"20.30.6","","",2441,0,"../assets/d60309f07cde1ac3abdbd3f1.webp","https://www.mangago.me/read-manga/touhou_project_dj_watch_me/",4142],["The Skirt Sings at the Landing","Utatane Yuu",0,0,3,9.0,31,"16.6.1.2","Haruma Kiki always dreamed of doing ballroom dance as the feminine \"follower\" role, but as she aged she only grew taller and taller, eventually causing her to give up ever looking good in a dress or anything ladylike. Now, as a second year in high school, she specializes in the masculine \"leader\" role—until one day, her partner suddenly leaves her. When Toribami Michiru, a short and pretty first year, shows up wanting to join the ballroom dance club, Kiki asks her to be her new partner, but Michiru reveals that she only plays the leader role—and she wants none other than Kiki as her partner.\nBimonthly serialisation in Yuri Hime.","Odoriba ni Skirt ga naru • 踊り場にスカートが鳴る",2442,0,"../assets/40f7dce0c1528dcb781b1cd5.webp","https://www.mangago.me/read-manga/the_skirt_sings_at_the_landing/",4143],["Touhou Project Dj - Far East Sense","Sumeragi Designs (sumeragi Seisuke)",1,1,1,2.0,1,"0.20.19.4","","",0,2442,"../assets/a7c5d1043d5f906adb56edc9.webp","https://www.mangago.me/read-manga/touhou_project_dj_far_east_sense/",4144],["Pancake","39en",1,1,1,7.8,18,"30.4.3","","",0,2443,"../assets/b91d2cf24c75579dccf932a9.webp","https://www.mangago.me/read-manga/pancake/",4145],["Watashi no Te ga Suki na Hito","2c=galore",0,1,1,8.5,60,"6.2.3","Oneshot","Someone Who Likes My Hand; わたしの手が好きなひと",2444,0,"../assets/708da3a9cda9c0ceda384124.webp","https://www.mangago.me/read-manga/watashi_no_te_ga_suki_na_hito/",4146],["The Antidote","G00D1A",1,1,1,8.7,51,"4","I met my annoying ex-girlfriend again during the zombie apocalypse?!","解药",0,2444,"../assets/abeed1f8605ae30b0cfbc7f8.webp","https://www.mangago.me/read-manga/the_antidote/",4147],["Touhou - Meguriame (Doujinshi)","Clash House, HIRASAKA Makoto",1,0,2,7.1,7,"5.6","Kosuzu feels a little depressed, but cheers up when seeing a old friend.","Touhou dj - Meguriame",2445,0,"../assets/54d9c7e4c0c7c77223869e5f.webp","https://www.mangago.me/read-manga/touhou_meguriame_doujinshi/",4148],["Touhou - Yume (Doujinshi)","Pachypodium, Asoka",1,1,1,8.0,2,"17.20.12.4","C73 Yuyuyomu - Touhou Anthology.In this story, Youmu's doubt in her own abilities leads to a confrontation between her and Yuyuko.","ゆゅよむ",0,2445,"../assets/5232d7628ca4561efd17ef1b.webp","https://www.mangago.me/read-manga/touhou_yume_doujinshi/",4149],["Touhou Project Dj - One Kiss For You, The Maid With Nightly Colors","Kirororo (kirero)",1,1,1,9.0,2,"20.4","Pairing: Sakuya x Remilia","東方Project dj - 夜色の君に口づけを。; Touhou Project dj - Yashoku no Kimi ni Kuchidzuke o.",0,2446,"../assets/500014b6d0dab21298ca8d06.webp","https://www.mangago.me/read-manga/touhou_project_dj_one_kiss_for_you_the_maid_with_nightly_colors/",4150],["The Idolm@ster Dj - Quattro Peace","Nocohica (yuika)",1,1,1,9.3,3,"0.20.4.5","","クワトロピース",0,2447,"../assets/1b4225a7211c83d255ecfcc1.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_quattro_peace/",4151],["Hidamari Sketch - Palette Star","Stardust Cradle (circle) & Nagayama Yuunon",1,1,1,7.2,13,"20.19.30.6","","",2448,0,"../assets/4b3190aea2f1e6fc7cd96693.webp","https://www.mangago.me/read-manga/hidamari_sketch_palette_star/",4152],["Saki Dj - A Saturday Afternoon","Kaisen Teikoku",0,1,1,8.0,2,"20.3.4","","",0,2448,"../assets/a043ce11ca9c582bf2d33359.webp","https://www.mangago.me/read-manga/saki_dj_a_saturday_afternoon/",4153],["The Idolm@ster Dj - Natsusuki","Aprico* (ume)",1,1,1,9.1,11,"0.6.20","Natsuki x Riina","",2449,0,"../assets/d8901c46323fbf7a933d82ed.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_natsusuki/",4154],["Princess Academy","Oshida J-o",1,1,1,5.0,6,"0.4","The 13th and final oneshot from Yuri Tengoku Anthology.\n\"Princess Academy\" is about girls who are training to be \"illusionists.\" (from Lililicious)","",0,2449,"../assets/a4e62257840da3f2ba825068.webp","https://www.mangago.me/read-manga/princess_academy/",4155],["Majo to Watashi","ISHIDA Yuu",1,1,1,8.6,74,"1.5.3.4","","The Witch and I魔女とわたし",0,2450,"../assets/e9763bd598cdacd62530d11c.webp","https://www.mangago.me/read-manga/majo_to_watashi/",4156],["Shirobako Dj - The Long Wait Is Over","Kiryuu Suruga",1,1,1,9.1,20,"0.20.6","Pairing: Aoi x Erika","",2451,0,"../assets/6590d64a2909247ad0ffbaab.webp","https://www.mangago.me/read-manga/shirobako_dj_the_long_wait_is_over/",4157],["Touhou Project dj- Kawaii Reimu to Kekkon Shitai.","LEMLAML",1,1,1,0,0,"20.4","Well, who wouldn’t want to marry Reimu? But Marisa is sure determined on her desire.","かわいい霊夢と結婚したい。; Touhou Project dj - I Want to Marry Cute Reimu",0,2451,"../assets/19b79742dfc6ea7399b6c6f9.webp","https://www.mangago.me/read-manga/touhou_project_dj_kawaii_reimu_to_kekkon_shitai/",4158],["Hitori to 1-nin","Burakuradou (Circle), Takeshisu",1,1,1,7.6,42,"3.6","Links:Author's Pixiv","Alone With Another; 独りと1人",2452,0,"../assets/923f15758260e66753c9df32.webp","https://www.mangago.me/read-manga/hitori_to_1_nin/",4159],["Touhou Project Dj - Oo Kakeru Hatate","Anzu No Ki, Unyakichi",1,1,1,4.0,1,"0.20.12.4","","",0,2452,"../assets/f736552ac2065ec425b286f5.webp","https://www.mangago.me/read-manga/touhou_project_dj_oo_kakeru_hatate/",4160],["Letting Go Of The Hand Is A Loss","Unknown",1,1,1,7.9,21,"30.6","","",2453,0,"../assets/15a2de3d0187d9ee2acf1681.webp","https://www.mangago.me/read-manga/letting_go_of_the_hand_is_a_loss/",4161],["Touhou - Touhou! (Doujinshi)","Sma-Star (Circle)",1,1,1,10.0,1,"20.19.4","","とうほう!; Touhou dj - Touhou!",0,2453,"../assets/769992fcd84efafcd37fef31.webp","https://www.mangago.me/read-manga/touhou_touhou_doujinshi/",4162],["What Did You Write Today?","Tamamusi",1,1,1,7.8,56,"6","Short 'n sweet yuri... inspired by the yaoi manga \"What Did You Eat Yesterday?\"","Kinou Nani Tabeta? dj - Kyou Nani Kaita?; What Did You Eat Yesterday? dj - What Did You Write Today?; きょうなに書いた?",2454,0,"../assets/1bcfc79fa2d32db5e941071a.webp","https://www.mangago.me/read-manga/what_did_you_write_today/",4163],["The Idolm@ster Dj - Kawaii Boku To Kawaiiano Ko","Chimere/marie (ugetsu)",1,1,1,0,0,"20.4","","カワイイボクとカワイイあのこ; The Idolm@ster dj - Cute Me And That Other Cute Girl",0,2454,"../assets/837ec288bc71783550b9181a.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_kawaii_boku_to_kawaiiano_ko/",4164],["Sleepover With Permanent Friends","Shinenkan",0,1,1,6.3,44,"6.24.30.18","Hikari-chan has a sleepover with her classmate Ai-chan, who is about to move away.","",2455,0,"../assets/7ffc192fcd6e7e267a302ca3.webp","https://www.mangago.me/read-manga/sleepover_with_permanent_friends/",4165],["Aikatsu! Dj - Lemonylip Lovers","Reinette (ichico)",1,1,1,9.6,5,"20.4","Pairing: Kaede x Yurika","アイカツ! dj - レモニーリップ・ラヴァーズ",0,2455,"../assets/bfad6cf3b68fc6a36be86dcc.webp","https://www.mangago.me/read-manga/aikatsu_dj_lemonylip_lovers/",4166],["Touhou Project Dj - Sakuya-san Shutsuen Kimarimashita!!","Millet Soup, Satou Kibi",1,1,1,0,0,"0.20.4","","東方Project dj - 咲夜さん 出演 決まりました!!; Touhou Project dj - Sakuya-san's Appearance Has Been Decided!!",0,2456,"../assets/5d104bd377563eecd459e1da.webp","https://www.mangago.me/read-manga/touhou_project_dj_sakuya_san_shutsuen_kimarimashita/",4167],["Touhou Project Dj - Mari Ali Doudeshou","Allium Tuberosum, Nirapii",1,1,1,6.8,5,"20.2.6","Alice is the seme for some reason.","Touhou Project dj - マリアリどうでしょう; Touhou Project dj - How Do You Like MariAli?",2457,0,"../assets/93504042419165119e915403.webp","https://www.mangago.me/read-manga/touhou_project_dj_mari_ali_doudeshou/",4168],["Touhou - C'mon, I'm Sure Marisa Likes Me! (Doujinshi)","Sou Soul (Circle)",1,1,1,0,0,"0.20.12.4","Alice knows what she wants, and is locked right on target.","Touhou Project dj - C'mon, I'm Sure Marisa Likes Me!",0,2457,"../assets/b8850d9478d4905d1c45ab56.webp","https://www.mangago.me/read-manga/touhou_cmon_im_sure_marisa_likes_me_doujinshi/",4169],["Sakuraba Rola no Joushiki | Sakuraba Rola's Cluelessness (Aikatsu Stars!)","Teio",0,1,1,7.7,15,"20.6","","",2458,0,"../assets/6222cbdafc15069ef8d8fcba.webp","https://www.mangago.me/read-manga/sakuraba_rola_no_joushiki_sakuraba_rola_s_cluelessness_aikatsu_stars/",4170],["The iDOLM@STER: Cinderella Girls dj: AKANE X FUMIKA: FUMIKA SAGISAWA SIZES UP AKANE HINO","Tsumi Kidou",1,1,1,7.0,2,"20.4.30","Fumika is a woman with one mission, and one mission only. Years of reading, research, and self-betterment may had made her a genius in the field of literature, but there is one thing she does not know.\nAnd she will get answers.","",0,2458,"../assets/c953b4b7cb509206e299198d.webp","https://www.mangago.me/read-manga/the_idolm_ster_cinderella_girls_dj_akane_x_fumika_fumika_sagisawa_sizes_up_akane_hino/",4171],["Milky Milky Way - Chidoriashi Collection","Tidak diketahui",0,1,1,9.5,8,"0.21.4","","ミルキーミルキーウェイ - ちどりあし総集編",0,2459,"../assets/a2535487b5aab88c7b082e42.webp","https://www.mangago.me/read-manga/milky_milky_way_chidoriashi_collection/",4172],["A Star's Warmth, A Returning Dream","Sono.n",0,1,1,9.2,86,"14.6.5","On her 40th birthday, Yumeko's grandmother died. She was left all alone. She had no family, no boyfriend, and was working as a temporary worker. That's how Yumeko celebrated her birthday. Just as she was wondering what to do next, her in-game lover, Sierra, asked her to move in with her. Though hesitant, Yumeko agreed, and when she headed to Sierra's house, she found the hugely popular actress Shiori Hoshikawa there!\nSurprised by this sudden turn of events, Shiori tearfully confessed to Yumeko, \"I want to be with you.\"","Hoshi no Taion, Meguru Yume; 星の体温、巡る夢",2460,0,"../assets/3de7de47b7f739415623abdb.webp","https://www.mangago.me/read-manga/a_star_s_warmth_a_returning_dream/",4173],["Splatoon 2 - Happy Valentine 2020!","Namuro",0,1,1,7.7,6,"4.20.30","https://www.pixiv.net/en/artworks/79490655","ハッピーバレンタイン 2020！",0,2460,"../assets/ce66d0b6b133167d662b891d.webp","https://www.mangago.me/read-manga/splatoon_2_happy_valentine_2020/",4174],["Onee-sama no Kimochi","OUSHIMA Tamaki",1,1,1,7.1,7,"0.3.4","","お姉様のきもち; That Onee-sama Feeling",0,2461,"../assets/c9c4c56e43c5eefbca6b3ec9.webp","https://www.mangago.me/read-manga/onee_sama_no_kimochi/",4175],["Maria-sama Ga Miteru Dj - Tereyana Kanojo","Powerful Cocoa (calorie Meiko)",1,0,2,0,0,"20.3.4","Pairing: Touko x Yumi","マリア様がみてる dj - 照れ屋な彼女; Maria-sama ga Miteru dj - Such a Shy Girl",0,2462,"../assets/41529d63a0269e956e5ef694.webp","https://www.mangago.me/read-manga/maria_sama_ga_miteru_dj_tereyana_kanojo/",4176],["Sunflowers at Night ~The Big Sister and the Delinquent~","TAKASE Roku, SASAKI Ima",0,0,2,9.2,31,"4.5.1","The bookish Saya is busy balancing her life as the primary caretaker for her special needs little sister Akari and as a part-time office worker. A loud and brash former schoolmate named Natsuki from Saya's past reappears in her life, breaking their routine as they all start to question the way they've been looking at themselves and each other.","夜にひまわり 〜お姉ちゃんとヤンキーちゃん〜, Yoru ni Himawari ~Onee-chan to Yankii-chan~",0,2463,"../assets/92255998de4a2bc43ce3a176.webp","https://www.mangago.me/read-manga/yoru_ni_himawari_onee_chan_to_yankii_chan/",4177],["Girls Picture Book","Unknown",1,1,1,7.8,24,"30.6","","",2464,0,"../assets/4ea2bdfba430fa52c083754e.webp","https://www.mangago.me/read-manga/girls_picture_book/",4178],["Touhou Project Dj - Kashinfuu Ni Chiranu","Altealice (nonn)",1,1,1,0,0,"20.1.4","Pairing: Yukari x Reimu","花心風に散らぬ; Touhou Project dj - Heart of Flowers That Don't Scatter in the Wind",0,2464,"../assets/1aafaca11071b15ddb5e825b.webp","https://www.mangago.me/read-manga/touhou_project_dj_kashinfuu_ni_chiranu/",4179],["Touhou - Words Can Change the World (Doujinshi)","Nakajima Kaede",1,1,1,6.8,10,"20.6.30","No Description.","",2465,0,"../assets/14c7929cf0260377bc233832.webp","https://www.mangago.me/read-manga/touhou_words_can_change_the_world_doujinshi/",4180],["Saki - PV21 (Doujinshi)","Parukusu",1,1,1,8.5,4,"0.20.2.3.4.5.22","Momo tries to use her stealth mode to become a magical girl superhero. The doujin centers around Momoko, and therefore the YumiMomo pairing, but almost every pairing makes an appearance.","Saki dj - Pv21",0,2465,"../assets/66405baf713b405d720738f2.webp","https://www.mangago.me/read-manga/saki_pv21_doujinshi/",4181],["Touhou Project - Naiteru Marisa o Dashimetai (Doujinshi)","Custom Size",1,0,2,8.0,2,"20.6","Custom Size’s Marisa-bullying continues in this work as well, with some interesting consequences.","Touhou Project dj - I Want to Hug Crying Marisa; 東方Project dj - 泣いてる魔理沙を抱しめたい",2466,0,"../assets/494961f147512acc3f1e2fe0.webp","https://www.mangago.me/read-manga/touhou_project_naiteru_marisa_o_dashimetai_doujinshi/",4182],["Touhou - Kawaii Reimu to Kekkon Shitai. (Doujinshi)","LEMLAML",1,1,1,10.0,1,"20.4","Well, who wouldn’t want to marry Reimu? But Marisa is sure determined on her desire.","かわいい霊夢と結婚したい。; Touhou dj - I Want to Marry Cute Reimu.; Touhou dj - Kawaii Reimu to Kekkon Shitai.",0,2466,"../assets/19b79742dfc6ea7399b6c6f9.webp","https://www.mangago.me/read-manga/touhou_kawaii_reimu_to_kekkon_shitai_doujinshi/",4183],["Neighbouring One-Way Paths","Makoto Fujisawa",1,1,1,8.2,23,"6.30","At a middle school reunion, Yoshino is approached by her old classmate, Noriko, and the two reminisce about their old one-sided loves. Six months later, Yoshino still thinks about Noriko’s words from that day...","",2467,0,"../assets/320f49c019b89b8f24ea6307.webp","https://www.mangago.me/read-manga/neighbouring_one_way_paths/",4184],["Touhou Project Dj - My Violent Yet Modest Love","Hoshikuzu Dolce (kayako)",1,1,1,7.3,3,"20.4","Pairing: Marisa x Reimu","暴力的でささやかな私の恋",0,2467,"../assets/2f42f1b1a050ddadfb76824d.webp","https://www.mangago.me/read-manga/touhou_project_dj_my_violent_yet_modest_love/",4185],["Shirobako Dj - Namaniedo-natsu","Gunp, Mori Koichiro, Sakura Kanami",1,1,1,7.3,9,"0.20.6","Pairing: Aoi x Erika","生煮えドーナツ",2468,0,"../assets/835bc881c9186bafc5244e46.webp","https://www.mangago.me/read-manga/shirobako_dj_namaniedo_natsu/",4186],["Mahou Shoujo Madoka Magica - It's Already Too Late for KyouSaya (Doujinshi)","Gumichoco",1,1,1,8.0,1,"20.4","","",0,2468,"../assets/ca2e2f492fa58a54285b9aff.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_its_already_too_late_for_kyousaya_doujinshi/",4187],["Chu","Tunteun",1,0,2,8.5,183,"6.1.2.7","“Right there in the same place, as if to show me, she was kissing another girl! And on top of that… while looking me straight in the eye!”\nA fresh, secret story created by Chu Gaeul and Han Yeoreum!\nA youthful GL manhwa by author Tunteun.","Chuka's Secret, 추가 비밀",2469,0,"../assets/ec76f1ca573dfcf6dbdecda8.webp","https://www.mangago.me/read-manga/chu_s_secret/",4188],["First Time at McDo","Aki Hoshimiya",0,1,1,8.5,15,"4.5","","A Story of the First Time I Went to McDonald's With My Friend",0,2469,"../assets/924d0babc533dfd33f22ee34.webp","https://www.mangago.me/read-manga/first_time_at_mcdo/",4189],["Mahou Shoujo Madoka Magica Dj - Maiko Magica","Kinokonabe Hinanjo (maitake)",1,1,1,7.4,7,"20.4","Pairing: Homura x Madoka","魔法少女まどかマギカ dj - 舞妓☆マギカ",0,2470,"../assets/aac2d46312f366b2e5f60c7b.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_maiko_magica/",4190],["The iDOLM@STER dj: Karen Birthday Manga","Kurotora",0,1,1,8.0,10,"20.6.4.30","","",2717,2471,"../assets/8af7395044a39ed1920d4e26.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_karen_birthday_manga/",4191],["Happy Moment","Kunou",1,1,1,8.7,97,"2.6","","",2471,0,"../assets/457398c640987c9167d43cc8.webp","https://www.mangago.me/read-manga/happy_moment/",4192],["Synergy","Akira Kamishima",0,0,4,8.6,76,"6.2.1","— Someday, I’ll Make You Mine —\nAzabu Saki is a popular influencer who harbors both admiration and romantic feelings for Hibiya Hikaru, a former top influencer and charismatic businesswoman.\nOne day, Saki finally receives the invitation she has always dreamed of from the streamer agency run by Hikaru. But when she goes to meet her, Saki makes an unexpected move…\n“What I Want to Protect” and “What I Want to Obtain.”\nLove, business, and competition—each person’s desires clash and intertwine, creating a powerful synergy.","シナジー",2472,0,"../assets/ae12b74c85eeaea75db959ef.webp","https://www.mangago.me/read-manga/synergy/",4193],["The Idolm@ster Dj - Love Laika No Gag Laika","Tawawan",1,1,1,7.0,2,"0.20.4","Pairing: Anastasia x Minami","ラブライカのギャグライカ; The Idolm@ster dj - Live Love Laugh Laika",0,2472,"../assets/7aeb7946438a158b4393aaca.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_love_laika_no_gag_laika/",4194],["Love Me Tender at Midnight","Amazaki Suika",0,0,4,9.5,101,"6.2.0","","Mayonaka ni Aishiteyo,  真夜中に愛してよ,  한밤중에 사랑해 줘",2473,0,"../assets/dd5d4c8aaf3bb4a1ad0c2672.webp","https://www.mangago.me/read-manga/love_me_tender_at_midnight/",4195],["Touhou - Dandelion. (Doujinshi)","Vivit Gray (Circle)",1,1,1,6.7,6,"20.4","School life of Keine and Mokou.","だんでらいおん。",0,2473,"../assets/7dece1495d810462597f5f25.webp","https://www.mangago.me/read-manga/touhou_dandelion_doujinshi/",4196],["A Tender Romance Treat With Care","INUI Ayu",0,1,1,9.1,22,"4.2","Fujishiro is an ace employee who works for a marriage agency.\nOne weird client showed up in front of her.\nThe client says she doesn’t have any preferences for a partner but…\nFrom:YURI HUB","Koi wa Hare Mono Sawarubekarazu, 恋ははれものさわるべからず",0,2474,"../assets/fa3cb5b9e26915cf715f32e6.webp","https://www.mangago.me/read-manga/a_tender_romance_treat_with_care/",4197],["Touhou - Smiling Kokoro Education (Doujinshi)","Matsuriuta",1,0,2,8.0,6,"0.20.12.6","From the circle Rainbow Vanilla.\nA cute doujinshi starring Kokoro and Satori. Just another peaceful day in Former Hell!","微笑みのココロエデュケーション; 미소 짓는 코코로 에듀케이션; Hohoemi no Kokoro Education",2474,0,"../assets/c17969cb7dee4403796b120d.webp","https://www.mangago.me/read-manga/touhou_smiling_kokoro_education_doujinshi/",4198],["The Idolm@ster Dj - Rin X Sachiko Is Pretty Good, Huh...","Ega2 (yu)",1,1,1,10.0,1,"20.4","","",0,2475,"../assets/dc29b92d4d1e3e197d030cc7.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_rin_x_sachiko_is_pretty_good_huh/",4199],["Sakurairo Triangle","Muku, ",1,0,3,6.7,20,"0.2.3.6","A short 4-koma about a girl with a mean look and her two new classmates.","桜色トライアングル; Sakura Coloured Triangle",2476,0,"../assets/8056c7166a9aa5e840815e4b.webp","https://www.mangago.me/read-manga/sakurairo_triangle/",4200],["Happy Summer Dream","Uhm Jung Hyun",1,1,1,6.2,17,"16.4.5","UHM Jung Hyun","",0,2476,"../assets/62d3675c67aebcece497d9b7.webp","https://www.mangago.me/read-manga/happy_summer_dream/",4201],["A Swan for the Cat, Gold for the Firefly","Yodokawa",0,0,13,7.3,8,"0.4.1.2.3.5","Art teacher Hase Hotaru is confounded by one of her students, Nekome Yuna. Yuna fell in love at first sight with Shiratori Ako, a contract teacher at the same school, and she cannot do anything but pursue her. However, Ako has a quirk, the depths of which are yet unknown. A student hopelessly in love and the adults around her being yanked around.","Neko ni Hakucho Hotaru ni Koban; Cats and Swans, Fireflies and Gold Coins; 猫に白鳥、蛍に小判（カドコミ）; Un cisne para un gato, oro para una luciérnaga; Лебідь для кішки, золото для світлячка; Neko ni Hakucho, Hotaru ni Koban",0,2477,"../assets/330a946ec8f1545f0bceed31.webp","https://www.mangago.me/read-manga/a_swan_for_the_cat_gold_for_the_firefly/",4202],["At the Bathhouse With You","Haruki Yachika",0,0,6,9.5,65,"2.5.6","“I don’t think I could ever live my life with someone else…”\nIgarashi Tsubaki is 32 years old. Lately, she's found herself emotionally drained by the casual pressures of her coworkers, who drop comments like, \"Aren’t you cutting it close for marriage?\" and \"Kids are just the cutest.”\nHer only true escape is the local bathhouse. But one day, her peaceful sanctuary is interrupted when she meets Izumi, a bright, free-spirited idol. Though initially wary of Izumi’s over enthusiastic personality, Tsubaki slowly begins to open her heart...\nBrought to you by Nanbu Kumako and Haruki Yachika, this is a heartwarming story of the life and love of two women.","Konoyude, Anatato; Kono Yu de, Anata to; この湯で、あなたと",2478,0,"../assets/8cbf152de0537c22d7c5589d.webp","https://www.mangago.me/read-manga/at_the_bathhouse_with_you/",4203],["Dokidoki! PreCure - She Got a Love Letter (Doujinshi)","Mittwoch",1,1,2,10.0,2,"20.4","","Doki Doki! PreCure dj - She Got a Love Letter; Doki Doki! Pretty Cure dj - She Got a Love Letter; Dokidoki! PreCure dj -She Got a Love Letter; Heart-Pounding! Pretty Cure dj - She Got a Love Letter",0,2478,"../assets/9981cd1166f9624c320386f9.webp","https://www.mangago.me/read-manga/dokidoki_precure_she_got_a_love_letter_doujinshi/",4204],["Dokidoki! PreCure - Baby Envy (Doujinshi)","Mittwoch",1,1,2,7.0,2,"20.4","","Doki Doki! PreCure dj - Baby Envy; Doki Doki! Pretty Cure dj - Baby Envy; Dokidoki! PreCure dj - Baby Envy; Heart-Pounding! Pretty Cure dj - Baby Envy",0,2479,"../assets/ff56f1ebaabbc443c154f7c5.webp","https://www.mangago.me/read-manga/dokidoki_precure_baby_envy_doujinshi/",4205],["Byakuren Bride","Ougi",0,1,1,9.0,14,"20.5.6","","",2480,0,"../assets/75048132fb9af15f579ef915.webp","https://www.mangago.me/read-manga/byakuren_bride/",4206],["Touhou Project Dj - Indigo Inherit","Senbei Shop (okobe Senbei)",1,1,1,0,0,"20.1.12.4","Pairing: Ran x Yukari","",0,2480,"../assets/e2f505983909fa8a56643fb7.webp","https://www.mangago.me/read-manga/touhou_project_dj_indigo_inherit/",4207],["Shimeji Simulation (Oneshot)","Tsukumizu",1,1,1,6.4,71,"7.6","Pre-serialization of the series.","",2481,0,"../assets/e27c276ac9ee1a26c0dfeb4d.webp","https://www.mangago.me/read-manga/shimeji_simulation_oneshot/",4208],["Slow Start - Soap","Tamuhei",1,1,1,6.6,7,"20.30.4.3","https://www.pixiv.net/en/artworks/81012843","Sekken; せっけん",0,2481,"../assets/7098a89bcf38c97c57f70600.webp","https://www.mangago.me/read-manga/slow_start_soap/",4209],["Shirayuri-san and Tsuzurahara-san - Yuri Anthology","Takemiya Jin, Ootomo Megane, Otsu Hiyori, Yamada Torico, Sugata Urikanmi, Yui Asube, Uno Zinnia, Mogirokku, Goto, Yukino Sakura, Hamano Ringo, Yotsuhara Furiko",0,1,1,8.0,41,"6.0.1.24.18.3.22","Collection of Yuri Oneshots from Galette.","Slit Mouth Woman • Standard Deviation Disparity • Gaze • I Beg of You • The Sweetness of Bread is the Taste of Love Japanese • ガレット",2482,0,"../assets/bf5a6ebea783b1278f63411d.webp","https://www.mangago.me/read-manga/shirayuri_san_and_tsuzurahara_san_yuri_anthology/",4210],["The Idolm@ster Dj - Happy New Rocker","Sukumeta (hebe)",1,1,1,0,0,"0.20.4","Pairing: Natsuki x Riina","",0,2482,"../assets/d0caaa406a9eb9510872e88d.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_happy_new_rocker/",4211],["Love Live! Dj - I Trust You","Kanbayashi Makoto",1,1,1,8.0,10,"20.6","Nico x Nozomi","",2483,0,"../assets/b3d72691cd66d6098b4fafe4.webp","https://www.mangago.me/read-manga/love_live_dj_i_trust_you/",4212],["The Idolm@ster Dj - 10-nen-go No Sachiko To Shoko","Chimere/marie (ugetsu)",1,1,1,6.0,1,"20.4","Pairing: Sachiko x Shoko","The Idolm@ster dj - 10年後の幸子と輝子; The Idolm@ster dj - Sachiko and Syoko Ten Years From Now",0,2483,"../assets/268bb0337342a61afe51baf3.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_10_nen_go_no_sachiko_to_shoko/",4213],["K-on! Dj - Azunyan Sadness","Ponpon-o, Mountain Pukuichi",1,1,1,7.6,19,"20.30.6","Pairing: Ui x Azusa","あずにゃん sadness",2484,0,"../assets/e490e3fa1477e55cfedb0959.webp","https://www.mangago.me/read-manga/k_on_dj_azunyan_sadness/",4214],["The Idolm@ster - Cinderella Girls Dj - The Sea And A Bouquet","Hantoumei Shoujo Kankei (mashiro Yumi)",1,1,1,10.0,3,"20.30.4","Pairing: Rin x Uzuki\nRin dreams of piercings, flower crowns, her feelings, and a hell of a lot of Uzuki.","The Idolm@ster dj - The Sea and a Bouquet; The Idolm@ster dj - Umi to Hanabata; The Idolmaster - Cinderella Girls dj - Honda-san wa Minna no",0,2484,"../assets/34843eb6ac100bcc478e20f7.webp","https://www.mangago.me/read-manga/the_idolm_ster_cinderella_girls_dj_the_sea_and_a_bouquet/",4215],["A Girl That Vomits Fish","Rou",0,1,1,8.1,71,"0.2.3.4.22","","A Girl That Vomits FishA Girl Who Vomits FishSakana wo Haku Onna魚を吐く女",0,2485,"../assets/f4b657a9a3bac450c54c041a.webp","https://www.mangago.me/read-manga/sakana_o_haku_onna/",4216],["Mahou Shoujo Lyrical Nanoha - The Spell Which Makes Me Warm","Nanashiki",1,1,1,7.6,15,"20.6","","",2485,0,"../assets/18f2cb01a31db45ca88968ac.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_the_spell_which_makes_me_warm/",4217],["Splatterhouse - Beloved Jennifer (Doujinshi)","DOUMAN Seiman",1,1,1,5.4,14,"0.20.19.24.3.4.22","A genderbent, yuri parody of the Namco game, \"Splatterhouse.\"","愛しいのジェニファー (スプラッターハウス)",0,2486,"../assets/f67f1f6496b1ac88b8fdf50a.webp","https://www.mangago.me/read-manga/splatterhouse_beloved_jennifer_doujinshi/",4218],["Saki Dj - A Dazzling Spring Song","Unknown",0,1,1,6.0,3,"20.6","","",2486,0,"","https://www.mangago.me/read-manga/saki_dj_a_dazzling_spring_song/",4219],["Together","Sakurano Itsuki",0,1,1,8.7,99,"6.30","[url=https://www.pixiv.net/member.php?id=24447140][img]https://i.postimg.cc/GtszmBk7/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/itsuki_sakurano][img]https://i.postimg.cc/h4zqdpsw-/dQCXZkU.png[/img] Artist’s Twitter[/url]","Bersama; Isshoni; 一緒に",2487,0,"../assets/a5d2ee0cc56fdcc779450830.webp","https://www.mangago.me/read-manga/together/",4220],["Rolling Girls Dj - Rolling Girls Collection","Kiryuu Suruga",1,1,1,7.3,6,"0.20.4","","",0,2487,"../assets/5979e1cfa6e10e3acd736f85.webp","https://www.mangago.me/read-manga/rolling_girls_dj_rolling_girls_collection/",4221],["Mako-chan to Umi","Shimesu Youko",1,1,1,8.9,89,"21.6.10.1.2","","Mako-Chan and the Sea; マコちゃんと海",2488,0,"../assets/0cd143f35a7640df31805d12.webp","https://www.mangago.me/read-manga/mako_chan_to_umi/",4222],["Maria-sama Ga Miteru Dj - Why?","Ugc (sasaki Akira)",1,1,1,9.0,2,"20.30.4","","",0,2488,"../assets/12b3f2a2aa8996b564448c7f.webp","https://www.mangago.me/read-manga/maria_sama_ga_miteru_dj_why/",4223],["Puella Magi Madoka Magica dj: Baby Complex Girls","Nobi",1,1,1,9.5,15,"20.6.30","No Description.","",2489,0,"../assets/7687ec35be709f508c85f17e.webp","https://www.mangago.me/read-manga/puella_magi_madoka_magica_dj_baby_complex_girls/",4224],["Untitled (TAKAHASHI Mako)","Takahashi Mako",1,1,1,6.7,6,"4","From Lililicious:In \"Untitled,\" by Takahashi Mako, a girl struggles with her feelings for a friend.","",0,2489,"../assets/df2e1884453305aa826fc05a.webp","https://www.mangago.me/read-manga/untitled_takahashi_mako/",4225],["Sword Art Online Alternative - Gun Gale Online: Offline de Ai mashou (Doujinshi)","Fukushima Uichi",1,1,1,7.3,27,"20.6","","Let's Meet Offline (Sword Art Online - Alternative Gun Gale Online); オフラインで逢いましょう (ソードアート・オンライン オルタナティブ ガンゲイル・オンライン)",2490,0,"../assets/74e12fe7263db35dfeb4eb91.webp","https://www.mangago.me/read-manga/sword_art_online_alternative_gun_gale_online_offline_de_ai_mashou_doujinshi/",4226],["The Life Cycle of Mock Animal Ears","Sashimi Akai",0,1,1,7.3,17,"4.12.24.30.18","[url=https://www.pixiv.net/en/users/2288819][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/sas_akai][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","みみ",0,2490,"../assets/634e23ef633311b6eda4a25a.webp","https://www.mangago.me/read-manga/the_life_cycle_of_mock_animal_ears/",4227],["Touhou Project Dj - Beautiful Shining Yellow","Show, Tell",1,1,1,10.0,1,"20.4","Okuu mysteriously wakes up in the middle of a dazzlingly yellow flower field. However, the resident youkai turns out to be much more friendly than most people give her credit for.","",0,2491,"../assets/4667a5a8b81f26b89b2e8c02.webp","https://www.mangago.me/read-manga/touhou_project_dj_beautiful_shining_yellow/",4228],["Camel","Yuka Miyauchi",1,1,1,7.5,26,"6.30","Waka is good friends with Momoka. One day, while taking one of her many cigarette breaks, she sees Momoka and realizes that she spent the night at her boyfriend’s for the first time. Outwardly, she congratulates Momoka, but then Momoka asks, “Hey, Waka-chan, how much do you like me?”","",2492,0,"../assets/edf40d1ea68f0dee21d29a59.webp","https://www.mangago.me/read-manga/camel/",4229],["Without Ever Crossing","Kitsune Candy, ",0,1,2,6.9,9,"1.4","This is a story about Uika and Mana during the disbandment period of Ave Mujica, from episodes 5 to 9.\nWhile Saki-chan is absent, Uika continues to dedicate herself to sumimi’s activities as usual. One day, the two end up staying in the same hotel room for work...","Koenai Mama; 越えないまま",0,2492,"../assets/39e5f1667eea3adabea09c36.webp","https://www.mangago.me/read-manga/without_ever_crossing/",4230],["Touhou Project Dj - Sweetening Things In The Night","Salty Yard (shiohachi)",1,1,1,0,0,"20.4","Pairing: Yukari Yakumo x Reimu Hakurei","東方Project dj - 夜にお砂糖をかけて; Touhou Project dj - Yoru ni Osatou wo Kakete",0,2493,"../assets/d1586c87637bd2ca8d264308.webp","https://www.mangago.me/read-manga/touhou_project_dj_sweetening_things_in_the_night/",4231],["Sore wa, Honno Sasai na Koto de","TOMOFUJI Miru",0,1,1,9.1,72,"3.4","A girl harbors a secret crush on her friend.","Sore wa, Honno Sasai na Koto de",0,2494,"../assets/d4a97c56875e1cf34c0fcd23.webp","https://www.mangago.me/read-manga/the_little_things/",4232],["Hanayamata Dj - Yayanaru","Fukushima Witch",1,1,1,8.1,21,"20.6","","",2494,0,"../assets/f6c1dc4bbbfbcf767b5d16a7.webp","https://www.mangago.me/read-manga/hanayamata_dj_yayanaru/",4233],["Mahou Shoujo Madoka Magica Dj - Mhholic","Koruri-ya (circle) & Ukiukiwatching & #33; (circle)& Koruri & Makino",1,1,1,8.7,18,"20.2.6","","Mahou Shoujo Madoka Magica dj - MHholic; Mahou Shoujo Madoka★Magica dj - MHholic; Puella Magi Madoka Magica dj - MHholic",2495,0,"../assets/cb2fea06f7fc383acb613502.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_mhholic/",4234],["Touhou Project Dj - Umbrella Again","Hanegoya (hane)",1,1,1,6.0,1,"20.4","Pairing: Aya x Yuuka","東方Project dj - アンブレラ・アゲイン",0,2495,"../assets/c074ab84e8adfb45d633005c.webp","https://www.mangago.me/read-manga/touhou_project_dj_umbrella_again/",4235],["Sono Hokosaki, Shiranu ga Manaya","NABA Kanna",0,1,1,8.8,31,"0.2.3.4.26.15.5","A one-shot about a group of 4 friends falling in love.","Sasaran Serangan Panah Cinta Itu, Gak PekaThe Arrow of LoveThe Target of The Attack Is The Arrow of Love, Not Knowing It.The Unknowingly Arrow of LoveUnkown Arrowその矛先、知らぬが愛矢사랑의 화살알 수 없는 화살자신도 모르게 사랑의 화살",0,2496,"../assets/11a58391b7d80245894f8fba.webp","https://www.mangago.me/read-manga/sono_hokosaki_shiranu_ga_manaya/",4236],["Love Live! Dj - Live & Loud","Kazahana Chiruwo",1,1,1,8.0,4,"0.20.6","","",2496,0,"../assets/dda97ce0d8cd692c5c75d202.webp","https://www.mangago.me/read-manga/love_live_dj_live_loud/",4237],["Foreign Communication","Nome",1,1,1,8.9,32,"3.6","","異文化コミュニケーション",2497,0,"../assets/71f536568a68116b72ffb8d8.webp","https://www.mangago.me/read-manga/foreign_communication/",4238],["Parlour Maids of Doll Cafe","Koruse",0,1,1,8.7,15,"4.5","","Doll Kissa no Maid-tachi, ドール喫茶のメイドたち",0,2497,"../assets/15c72c5434aaec7410155003.webp","https://www.mangago.me/read-manga/parlour_maids_of_doll_cafe/",4239],["The Idolm@ster Cinderella Girls Dj - Natsu-ppoku Idol-ppoi","Square Meters (hebe), Sukumeta (miyabe Makoto)",1,1,1,0,0,"0.20.4","","THE iDOLM@STER CINDERELLA GIRLS dj - 夏っぽくアイドルっぽい; The Idolm@ster Cinderella Girls dj - Colorful Lovers",0,2498,"../assets/43cac62fe6271c451b8d6924.webp","https://www.mangago.me/read-manga/the_idolm_ster_cinderella_girls_dj_natsu_ppoku_idol_ppoi/",4240],["Gangsta Girls","Ayase Retsu",0,0,2,9.4,68,"0.6.5","The innocent Money Town is under the tyrannical rule of the vicious gang, the Mukuro Family. That all changes when a young girl name Chirol and her friends decide to become gangsters themselves and claim Mukuro's turf for their own! A heartwarming? Violent? Daily life comedy.","ギャングスタガールズ",2499,0,"../assets/c0b773b58c2fa5d174a82c7c.webp","https://www.mangago.me/read-manga/gangsta_girls/",4241],["Touhou Project Dj - Tasogare No Hoshi.","S.a.s (son)",1,1,1,6.0,2,"20.4","Pairing: Marisa x Reimu","東方Project dj - たそがれのほし。; Touhou Project dj - Twilight Star.",0,2499,"../assets/2e10036b4994ef5491fb6d24.webp","https://www.mangago.me/read-manga/touhou_project_dj_tasogare_no_hoshi/",4242],["Futari no Kokuhaku","NISHIURI Tsukasa",0,1,1,8.4,22,"1.18.21.4","Selected for Morning's 2022 Chiba Tetsuya Award. The story follows the life of Chiharu, a 31-year-old woman struggling with her job, her sick mother, and the pain of ending up being a burden to her lover after being diagnosed with early-onset Alzheimer disease.","Their Confessionふたりの告白",0,2500,"../assets/5b521ed64553248b5938f305.webp","https://www.mangago.me/read-manga/futari_no_kokuhaku/",4243],["Mercenary Sisters","MIKAWA Ghost, Minamika Saka",0,0,6,8.8,39,"17.11.6.21","Rinko Isumi, seventeen years old. Occupation: rookie mercenary.\nRinko, who applied to a private military company thinking of it as just a part-time job, finds herself thrown into a conflict zone in a foreign country alongside Nagisa, a veteran mercenary. In a place where she has no sense of the terrain and the language and culture are foreign to her, Rinko learns everything from Nagisa and gradually learns how to “survive in this place”—.","姉妹傭兵; Shimai Youhei",2501,0,"../assets/e3a794259dc0193a1e309f56.webp","https://www.mangago.me/read-manga/mercenary_sisters/",4244],["The Idolm@ster Dj - Shouts!!","September★honeys (nagatsuki Mari), Setsuna Rin, Shoujo Planet (mashiro Minoa), Tom=boy, Tonnosuke, Ugo, Yumenomichi, Zaregoto A Kukan (amano Keigo), Yum",0,0,2,10.0,1,"20.4","Pairing: Koume x Ryou","",0,2501,"../assets/d8f81beaad439234d32abdd8.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_shouts/",4245],["Girls und Panzer dj: It's an Emergency Situation!","Monsieur",1,1,1,7.7,18,"20.6.30","When Miho gets tricked to drinking alcohol by the other girls, Yukari is tasked with escorting the drunk Miho back home. Thus begins Yukari’s eventful night of taking care of Miho.","",2502,0,"../assets/a9029f0726ea64d13ed8338c.webp","https://www.mangago.me/read-manga/girls_und_panzer_dj_it_s_an_emergency_situation/",4246],["Valentine Yuri","Mizu Tamago",0,1,1,8.4,11,"4","","",0,2502,"../assets/f2146397b38a94219f414506.webp","https://www.mangago.me/read-manga/valentine_yuri/",4247],["Skirt Flipping","Mochi Au Lait",1,1,1,8.1,80,"16.30.6","Una acosadora que le gustan las bromas recibe su merecido.","スカートめくり",2503,0,"../assets/b860fdb0bafe6d17c01d11b1.webp","https://www.mangago.me/read-manga/skirt_flipping/",4248],["Hiiragi's English-japanese Dictionary: Abnormal","Hiiragi",1,1,1,8.4,5,"0.30.4","A meditation (or, if you will, a parody) on what what we consider “normal” and “abnormal”.","",0,2503,"../assets/36285bcf44115b49d90dd510.webp","https://www.mangago.me/read-manga/hiiragi_s_english_japanese_dictionary_abnormal/",4249],["The Blue Star on That Day","Kani",0,0,2,8.6,25,"16.6.1.18.2","Koumoto Umi, a normal high school girl, falls in love with the pretty girl from the class next door, Segawa Shou. Even though she feels overwhelmed by her feelings, she can't help but want to get closer to the mysterious Shou.","Ano Koro no Aoi Hoshi • あの頃の青い星 • 彼时蓝星 • 彼時藍星 • Bǐ shí lán xīng •",2504,0,"../assets/56e5d86b1597a1b2259b3d02.webp","https://www.mangago.me/read-manga/the_blue_star_on_that_day/",4250],["Inkya Joshi Demo Haru Shitai!","NUMACHI Doromaru",0,1,1,8.4,16,"4.2.0.3","","Even an Introverted Girl Wants the Springtime of Youth!陰キャ女子でも春したいッ！",0,2504,"../assets/9d48c0aeb0f9a23fbc8e3f12.webp","https://www.mangago.me/read-manga/inkya_joshi_demo_haru_shitai/",4251],["The Idolm@ster Cinderella Girls Dj - Wild Strawberry","Omoitsukanai (takeru)",1,1,1,10.0,1,"20.4","Pairing: Anzu x Kirari","",0,2505,"../assets/c3a47f2fcf925a26de87b40b.webp","https://www.mangago.me/read-manga/the_idolm_ster_cinderella_girls_dj_wild_strawberry/",4252],["Hooking Up In the Club","Kanyaa",0,1,1,7.4,46,"6.30","https://www.pixiv.net/en/artworks/79165406","Club de Nanpa; クラブでナンパ",2506,0,"../assets/58ae27d3621a3833687fe348.webp","https://www.mangago.me/read-manga/hooking_up_in_the_club/",4253],["The Flower Is Always Stiffer on the Other Side","Ogata Akane",1,1,1,8.2,9,"30.4","Ms. Kokonoe, who is deeply trusted by the students, is sleep-deprived & stiff as a board from day after day of grueling work…\nNoticing this, her junior colleague, Ms. Hatori, suggests \"a certain something\" that's a little embarrassing to do in the faculty room…","隣の花は固い",0,2506,"../assets/f682c46e9a22d3d2f08cfe9e.webp","https://www.mangago.me/read-manga/the_flower_is_always_stiffer_on_the_other_side/",4254],["Valentine's Day","Hazuki Natsu",1,1,1,8.9,84,"2.6","Links: Artist’s Pixiv Artist’s Twitter Artist’s Fanbox","バレンタイン",2507,0,"../assets/0c601cad42417195ff4c64b4.webp","https://www.mangago.me/read-manga/valentine_s_day/",4255],["Oshi Koi Capriccio","MISUZU Choko",0,1,0,10.0,2,"0.2.3.16.4.5","Mitsuha Himekawa, a second-year high school student, secretly loves BL with her best friend Rui Mashima, and spends her days fantasizing about her male classmates. One day, one of her observation targets, Shou Kagamiya, tells her, ?Mitsuha, you like Rui Mashima, don't you?? and Mitsuha is shocked.\nA chaotic love triangle (?) woven by a BL-loving girl (gal) and a yuri-loving guy (handsome)!","Capriccio. My Fave!Oshikoi Capriccio推し恋カプリチオ",0,2507,"../assets/7e17929725e8c3d7105180bd.webp","https://www.mangago.me/read-manga/oshi_koi_capriccio/",4256],["toaru futari no shuumatsu","Hino Arashi",0,1,1,9.0,71,"6.0.2","One shot form yuri hime","A Certain Couple's Weekend; とある二人の週末",2508,0,"../assets/7f02f411d73ac4c48a9ead79.webp","https://www.mangago.me/read-manga/toaru_futari_no_shuumatsu/",4257],["Girls und Panzer dj: Sushi, Curry, Ice Cream","Monsieur",1,1,1,7.9,23,"20.6.30","Miho and Yukari decide to work on school reports in the library together. While Miho finishes hers easily, Yukari struggles. Miho suggests that they take a break and massages Yukari’s hands. Yukari decides to return the favor and starts drawing cute shapes of food on Miho’s palm...","",2509,0,"../assets/cee82b2a92d34789a3ecf898.webp","https://www.mangago.me/read-manga/girls_und_panzer_dj_sushi_curry_ice_cream/",4258],["#E'Nak Phrakhanong","Kiriga",0,1,1,8.8,22,"6","","",2510,0,"../assets/25d276d0df6d1f77cf1f549e.webp","https://www.mangago.me/read-manga/e_nak_phrakhanong/",4259],["Kantai Collection -KanColle- Profound Happiness (Doujinshi)","Yuzuki",1,1,1,8.2,11,"20.6","","Kantai Collection -KanColle- dj - Profound Happiness",2511,0,"../assets/2ea6301dd9bdc5ed8715d56f.webp","https://www.mangago.me/read-manga/kantai_collection_kancolle_profound_happiness_doujinshi/",4260],["Splatoon Dj - Merry Squidmas","Chichi Band",0,1,1,4.9,11,"19.6","Callie x Marie\nChristmas\nIncest","",2513,0,"../assets/4db14b95c14cc741178807c1.webp","https://www.mangago.me/read-manga/splatoon_dj_merry_squidmas/",4261],["Touhou dj - Oyasumi Komeiji. (Doujinshi)","Kumada",1,1,1,9.3,9,"20.6","","Touhou dj - Oyasumi Komeiji",2514,0,"../assets/eb3e94ba355b4c27ab986d1f.webp","https://www.mangago.me/read-manga/touhou_dj_oyasumi_komeiji_doujinshi/",4262],["Daring Little Red Riding Hood and Herbivorous Wolf-chan","Kasuga Sunao",0,0,2,9.0,44,"21.6","","誘い受けな赤ずきん&草食系な狼ちゃん",2515,0,"../assets/28119534ea8e86265706a05a.webp","https://www.mangago.me/read-manga/daring_little_red_riding_hood_and_herbivorous_wolf_chan/",4263],["The Idolm@ster Dj - I Love You! Love Ya!","Nocohica (yuika)",1,1,1,7.1,11,"20.6","Mika x Yui","",2517,0,"../assets/acb9731937c92d1e8e13035f.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_i_love_you_love_ya/",4264],["My Puppet of Desire","Tsutsui Itsuki",1,0,2,8.8,188,"6.18.1","At work, you're the cold, strict senior colleague. At home, you're the gentle, sweet lover. Which one is the real you? The extraordinary Itsuki Tsutsui debuts with a 59-page one-shot about a secret, warped obsession no one can know about!!","Watashi no Midarana Kugutsu",2518,0,"../assets/c05d3ad5b92f8ed688842346.webp","https://www.mangago.me/read-manga/my_puppet_of_desire/",4265],["Sakura Trick - Won(*3*)Chu KissMe! (Doujinshi)","Kosshi (Pixiv Id 2200324)",1,1,1,8.0,22,"20.6","Original pixiv doujinshi: http://www.pixiv.net/member_illust.php?mode=medium&illust_id=44179058","Sakura Trick dj - Won(*3*)Chu KissMe!",2519,0,"../assets/2e70989328e6b67e81095f75.webp","https://www.mangago.me/read-manga/sakura_trick_won3chu_kissme_doujinshi/",4266],["Touhou Project Dj - Yukarei","Kichinto Tonchiki (tadano Satoru)",1,1,1,9.4,10,"20.6","Pairing: Yukari x Reimu","東方Project dj - ユカレイ",2521,0,"../assets/eb6f5470f96c2343d61255d2.webp","https://www.mangago.me/read-manga/touhou_project_dj_yukarei/",4267],["Ovum","Matsumoto Michiyo",1,1,1,7.0,58,"14.30.6","From Lililicious:\nA young woman deals with both parental rejection and her growing feelings for her new roommate.","",2523,0,"../assets/7f046545cc59dc346876d766.webp","https://www.mangago.me/read-manga/ovum/",4268],["Self-Satisfaction Yuri","Kaizen",1,1,1,8.9,102,"2.6.3","","",2524,0,"../assets/75f1a00cc4be5cc1be30bb7c.webp","https://www.mangago.me/read-manga/self_satisfaction_yuri_manga/",4269],["Girl Meats Girl","STR",1,1,1,6.5,29,"3.20.6.30","No Description.","",2526,0,"../assets/3b4a711220074c4e5bb6bfe0.webp","https://www.mangago.me/read-manga/girl_meats_girl/",4270],["Gochuumon Wa Usagi Desu Ka? Dj - Gochuumon Wa Chiya Sharo Desu Ka?","Peach Candy, Yukie",1,1,2,8.0,6,"20.30.6","Pairing: Chiya x Sharo","ご注文はうさぎですか? dj - ご注文は千夜シャロですか?; Gochuumon wa Usagi Desu ka? dj - Is the Order ChiyaSharo?; Is the Order a Rabbit? dj - Is the Order ChiyaSharo?",2527,0,"../assets/bd838787260f8c7db0d7738c.webp","https://www.mangago.me/read-manga/gochuumon_wa_usagi_desu_ka_dj_gochuumon_wa_chiya_sharo_desu_ka/",4271],["Transparent Showers, Trickling Revolution","Shachou Aya",1,1,1,7.7,54,"30.6.20.1","Translated from release post (pixiv)\nhttps://www.pixiv.net/artworks/67332467\nBDP3rd...\nI couldn't apply in time,\nso in sorrow wanting to participate even if it is only in feeling,\nhere is a (fake) new release, a fake sample...\nIt's already today...","[Gokusaishiki (Aya Shachou)] Transparent Small Rain. Dripping Revolution",2529,0,"../assets/2108707d0dded054b29f387d.webp","https://www.mangago.me/read-manga/transparent_showers_trickling_revolution/",4272],["Watashi ga Motenai no wa Dou Kangaetemo Omaera ga Warui! - Untitled YoshiMako","Kajino",0,1,1,7.5,26,"6.19.20.30.2","https://www.pixiv.net/en/artworks/76408453","",2531,0,"../assets/a7226067b10d417c1a51350a.webp","https://www.mangago.me/read-manga/watashi_ga_motenai_no_wa_dou_kangaetemo_omaera_ga_warui_untitled_yoshimako/",4273],["Yo, Senpai's My Wife!","Takanashi Ayumu",0,1,1,8.3,8,"19.6","","Momoko Touyoko*Yumi MKajiki Saki Fanbook 2",2532,0,"../assets/728977552a2dfa17d54dbbd6.webp","https://www.mangago.me/read-manga/yo_senpai_s_my_wife/",4274],["Full Belly Yuri","Sachi Miyabe",1,1,1,7.8,50,"2.0.6.1.5","The calm, happy everyday of two women - Nonoka and Aya - that also intertwines cooking.\nThe first full tankobon published by Sachi Miyabe.","Manpuku Yuri; 満腹百合",2533,0,"../assets/c39104c5f283e0d9d712c56e.webp","https://www.mangago.me/read-manga/full_belly_yuri/",4275],["Melon Soda and Vanilla Ice Cream","Sakura Togane",1,1,1,8.6,93,"2.6.1","A girl like melon soda, and a girl like vanilla ice cream ... how well do they go together?\nPixiv 10-page oneshot by Togane Sakura @??","メロンソーダとバニラアイス; Melon Soda to Banira Aisu",2537,0,"../assets/e70cbeea923d85a3c74d3602.webp","https://www.mangago.me/read-manga/melon_soda_and_vanilla_ice_cream/",4276],["Hidamari Sketch - Summer Delight (Doujinshi)","StarDust Cradle (Circle)",1,1,1,6.3,6,"20.19.6","","Hidamari Sketch dj - Summer Delight",2538,0,"../assets/56edba080cbcfb256194edc2.webp","https://www.mangago.me/read-manga/hidamari_sketch_summer_delight_doujinshi/",4277],["Juice wo Nondara xxx ni Nacchau Onnanoko.","Kasuga Sunao",0,0,4,8.8,34,"6.20","Raw: https://twitter.com/sunao08/status/1224353249328680962","A Girl That Becomes xxx if She Drinks Juice.; ジュースを飲んだら×××になっちゃう女の子。",2539,0,"../assets/0f14404108454ce573c3b41b.webp","https://www.mangago.me/read-manga/juice_wo_nondara_xxx_ni_nacchau_onnanoko/",4278]];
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
