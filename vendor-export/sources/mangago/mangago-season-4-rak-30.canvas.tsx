import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 30";
const SUMMARY = "Rak 30 (Season 4): Manga #4.003–#4.140 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 30";
const SUB = "Season 4 · Manga #4.003–#4.140 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s4","title":"← Season 4 · Rak 25–32","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false},{"key":"m25","title":"Rak 25","sub":"#3.313–#3.450 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a93fae27-2e0f-4263-97a2-ed5e14dc561e","current":false},{"key":"m26","title":"Rak 26","sub":"#3.451–#3.588 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4808fafd-78f7-4f78-9ce9-6b4dcdeada97","current":false},{"key":"m27","title":"Rak 27","sub":"#3.589–#3.726 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4b2260b1-8760-492d-b0aa-842ae0c678c7","current":false},{"key":"m28","title":"Rak 28","sub":"#3.727–#3.864 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5296931e-fb3e-4180-b929-cb601dd7e7ed","current":false},{"key":"m29","title":"Rak 29","sub":"#3.865–#4.002 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d7ea7045-b497-4cd1-9004-f82c1f004a14","current":false},{"key":"m30","title":"Rak 30","sub":"#4.003–#4.140 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/87ed2e64-5024-4428-9de1-32283e7e8edd","current":true},{"key":"m31","title":"Rak 31","sub":"#4.141–#4.278 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/12730282-144a-45ce-8a3a-0d01efae7272","current":false},{"key":"m32","title":"Rak 32","sub":"#4.279–#4.415 · 137 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d7f6605-75c5-4ee7-a850-24bb5dd0807c","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["Aikatsu! Dj - Koi No Tane","Bashauma (motekawa Cosmo)",1,1,1,8.0,2,"20.4","Pairing: Ran x Sora","アイカツ! dj - 恋の種; Aikatsu! dj - Seeds of Love",0,2365,"../assets/34b9a6e7f4391f35cde5bddc.webp","https://www.mangago.me/read-manga/aikatsu_dj_koi_no_tane/",4003],["Touhou Dj - Playing With The Gods","Show And Tell, Uri Uri",1,0,10,10.0,1,"0.20.12.4","Short collections of cute Sanae doing cute things.","",0,2366,"../assets/cd21ed7c7a2c4ac5a564b228.webp","https://www.mangago.me/read-manga/touhou_dj_playing_with_the_gods/",4004],["Watashi no Warts","Shimamizu Eke",1,1,1,6.7,72,"2.6.1.3","One day a girl submissively becomes another's pet dog...\nJust so you know it's not lewd type!\nA oneshot submitted for the August 2018 issue of Gangan Joker but doesn't make it to serialisation.\n*Additional Retail:*\n> [Rakuten Books](https://books.rakuten.co.jp/rb/15552828/)","My Warts; 私のワルツ; My Neighbour's Wan-Chan",2367,0,"../assets/7d325b7efd17098e17819e54.webp","https://www.mangago.me/read-manga/watashi_no_warts/",4005],["The One Difference","Tsuzura Ryou",1,1,1,8.4,33,"30.2.4.3","","",0,2367,"../assets/98e5a1c87c19def595477ae9.webp","https://www.mangago.me/read-manga/the_one_difference/",4006],["Summer Delights","Tanaka Minoru",1,1,1,8.1,53,"0.6","","",2368,0,"../assets/27a75d94b00cd2868b156eb4.webp","https://www.mangago.me/read-manga/summer_delights/",4007],["Touhou Project Dj - Ama No Sagume's Flattery","Dynamo",1,1,1,8.0,2,"20.4","Shou sure relies a lot on Nazrin, but she’s definitely not unaware or ungrateful for that.","",0,2368,"../assets/a34d89afe77538b65b9d8845.webp","https://www.mangago.me/read-manga/touhou_project_dj_ama_no_sagume_s_flattery/",4008],["Life is a game","Littlejupik",1,0,2,7.0,63,"7.6.11.3.5","Can I reach my dreams?\nAlso follow me on my instagram for more!\nig: littlejupik","Life is game",2369,0,"../assets/888bbd32b8e9b4d9f861d09e.webp","https://www.mangago.me/read-manga/life_is_a_game/",4009],["Touhou - Sakuya-san Shutsuen Kimarimashita!! (Doujinshi)","Millet Soup (Circle)",1,0,2,10.0,1,"0.20.4","The SDM is celebrating Sakuya finally becoming a PC again. But then things suddenly take a rather unexpected turn.","Touhou Project dj - Sakuya-san Shutsuen Kimarimashita!!; Touhou Project dj - Sakuya-san's Appearance Has Been Decided!!; 東方Project dj - 咲夜さん 出演 決まりました!!",0,2369,"../assets/95122c3f8372e154184a21da.webp","https://www.mangago.me/read-manga/touhou_sakuya_san_shutsuen_kimarimashita_doujinshi/",4010],["The Cheery Girl Who Loves The Gloomy Girl, and That Handsome Guy","Mekariruwii",0,1,1,8.8,156,"6.30.3","","",2370,0,"../assets/12e386e2d34a8880e29d0aa1.webp","https://www.mangago.me/read-manga/the_cheery_girl_who_loves_the_gloomy_girl_and_that_handsome_guy/",4011],["Konomi no Type","Kimino Tomonari",1,1,1,8.8,42,"4","Links:Author's Pixiv","My Type; 好みのタイプ",0,2370,"../assets/cb955646f1b11f47240b308c.webp","https://www.mangago.me/read-manga/konomi_no_type/",4012],["Isuzu no Counter","Kurogane Kenn",0,0,3,8.1,27,"6.5","Takin`tips from a bartender can sometimes be entertaining. Isuzu Nyukawa likes to flirt with cute girls but has no girlfriend and no courage. Read and see her 3 attempts to have a bit of fun.","",2371,0,"../assets/dfb620adc434ded8fa5d5ff3.webp","https://www.mangago.me/read-manga/isuzu_no_counter/",4013],["Touhou Project - Snow Light (Doujinshi)","Akanagi Youto",1,1,1,0,0,"20.4","Being in the snow with your lover like this immerses you in a special feeling.","",0,2371,"../assets/124a8de3438bbeed2d4d7289.webp","https://www.mangago.me/read-manga/touhou_project_snow_light_doujinshi/",4014],["Love Live! dj - Mask of Smiles","Pippi Kaiwai",0,1,1,8.0,2,"20.1.2.4","Pairings: Honoka x Eri x Nozomi.","ラブライブ! dj - 笑顔の仮面",0,2372,"../assets/13ee110705fe79c4a14ccb4a.webp","https://www.mangago.me/read-manga/love_live_dj_mask_of_smiles/",4015],["Touhou Project Dj - Ai Mo Kawarazu","Panic Puppet! (wataichi)",1,1,1,6.0,1,"20.4","Pairing: Kanako x Suwako\nFrom Gaku Gaku Animal Land:\nSuwako is alone with Kanako today, and she seems to be extra pouty and needy.","東方Project dj - あいもかわらず; Touhou Project dj - Love Never Changes, Either",0,2373,"../assets/ffa3c2a4531a38aefb45af7a.webp","https://www.mangago.me/read-manga/touhou_project_dj_ai_mo_kawarazu/",4016],["Cool Girl On My Lap","Yorita Miyuki",1,1,1,8.4,57,"2.6","Sequel to \"That Girl Will Make Me A Woman\" and \"That Red On Me\".","",2374,0,"../assets/a4ffe9f5c40ecf0ee7e29dfb.webp","https://www.mangago.me/read-manga/cool_girl_on_my_lap/",4017],["The Idolm@ster Dj - Statice No Hoshi Kanmuri","Aprico* (umehara Ume)",1,1,1,9.3,3,"20.4","Pairing: Natsuki x Riina","スターチスの星冠; The Idolm@ster dj - A Crown of Stars, Made of Statice",0,2374,"../assets/bab4132b172ab576f7c93469.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_statice_no_hoshi_kanmuri/",4018],["The Sunset, Aromas, and the Signs of Love","Yuzuhara Moke",0,1,1,8.8,74,"6","","Yuuhi to, Aroma to, Koi Moyou; 夕日と、アロマと、恋模様",2375,0,"../assets/33525231c01d48e927899c77.webp","https://www.mangago.me/read-manga/the_sunset_aromas_and_the_signs_of_love/",4019],["Tomodachi Dukuri","Gagaga",0,1,1,8.3,14,"4.0.3.5","","Friendship; Making Friends; Tomodachidzukuri; Tomodachizukuri; トモダチヅクリ",0,2375,"../assets/e97b6888a76a1734920df1b3.webp","https://www.mangago.me/read-manga/tomodachi_dukuri/",4020],["Messing With a Female Friend During Lunch Break","Matsumoto Namiru",0,1,1,9.1,25,"4.30.2.3","[url=https://www.pixiv.net/member.php?id=960581][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/namiru_iroiro][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Hiruyasumi ni Onna Tomodachi wo Ijiru; 昼休みに女友達をいじる漫画",0,2376,"../assets/8a4d3dcbcc4dd50526428c9d.webp","https://www.mangago.me/read-manga/messing_with_a_female_friend_during_lunch_break/",4021],["New Game! Dj - Little Peach","Unknown",1,1,1,6.9,15,"20.30.6","","",2376,0,"../assets/0d977ce0656766f0ab54fa3a.webp","https://www.mangago.me/read-manga/new_game_dj_little_peach/",4022],["The cliff-edge daughter wants to make the black knight fall in love!","Suo",0,0,2,9.6,99,"6.17.12.9.33.2","Her parents' house is riddled with debt, and there is not enough money for treatment to save her sick sister. Clarisse, a cliff-edged aristocratic daughter, decided to marry for political reasons against Frost, the deadliest black knight in the kingdom who \"slaughters demons with his bare hands\"! Just as she was about to entangle the \"Black Knight\" in order to seize the property, Clarice learned the secret of \"her\" ...","崖っぷち令嬢は黒騎士様を惚れさせたい！",2377,0,"../assets/0aa4cc1612bf17c322d71262.webp","https://www.mangago.me/read-manga/the_cliff_edge_daughter_wants_to_make_the_black_knight_fall_in_love/",4023],["With an Earnest Love","SENGOKU Hiroko",1,1,1,6.3,12,"4","","一途な恋では; Ichizunakoide wa",0,2377,"../assets/641025b9ee0fbfc43a5d3d5e.webp","https://www.mangago.me/read-manga/with_an_earnest_love/",4024],["A Doujin Artist Calls an Escort Girl","Paderapollo",1,1,1,8.6,121,"0.6","A doujin artist calls a lesbian escort girl.","Fuuzokujou wo Yobu Doujin Sakka; 風俗嬢を呼ぶ同人作家",2378,0,"../assets/e858f5b8c2e8045cd9b80559.webp","https://www.mangago.me/read-manga/a_doujin_artist_calls_an_escort_girl/",4025],["Kirika-sama wa Kishi ni Naritai","Harushion",1,1,1,8.8,66,"4.0.30.5","","桐歌様は騎士になりたい, Kirika-sama Wants to Be a Knight",0,2378,"../assets/4b2a5c1b158cec6d6e23d8bb.webp","https://www.mangago.me/read-manga/kirika_sama_wa_kishi_ni_naritai/",4026],["The Truth Is, I Want to Enjoy My Youth, Too","ONO Rin",0,0,8,9.2,88,"2.5.6","Otobe Yukari: Avid reader, but average in anything else. A self-proclaimed “background character” who prefers to keep to herself – especially when it comes to Fujimi Shouko, fellow classmate and center of attention.\nThat all comes apart when Yukari ends up in the Gardening Committee with her, and falls head over heels after their first interaction.\nNow lovestruck, Yukari yearns for any chance to get closer to Shouko – a wish that’s immediately granted, after she stumbles in on her weeping from a broken heart…\nFollow the daily troubles of a gullible introvert and her shining protagonist!","私だって青春したいですよ、本当は。, Watashi Datte Seishun Shitai desu yo, Hontou wa",2379,0,"../assets/edbc867e792c51a5f9cfed64.webp","https://www.mangago.me/read-manga/the_truth_is_i_want_to_enjoy_my_youth_too/",4027],["Touhou - Tsukiyo no Sora Futari (Doujinshi)","Ukigusa",1,1,1,0,0,"20.12.4","","Touhou dj - Tsukiyo no Sora Futari; Touhou dj - Two under the Moonlit Sky",0,2379,"../assets/3c299f3c597d038d612efff7.webp","https://www.mangago.me/read-manga/touhou_tsukiyo_no_sora_futari_doujinshi/",4028],["She's So Easy To Read.","Fuyume Saya",1,1,1,8.7,92,"3.6","","分かりやすい子。",2380,0,"../assets/2caef2eee3712201b13430d9.webp","https://www.mangago.me/read-manga/she_s_so_easy_to_read/",4029],["First Feelings","Hana Applewater",1,1,1,8.4,41,"30.0.4.3","A short Twitter oneshot about a cat girl and a genius biologist's blooming love.","",0,2380,"../assets/dfae425a55b91a5204fd276b.webp","https://www.mangago.me/read-manga/first_feelings/",4030],["Kimi ni, Yotsuba","Akino Kabocha",1,1,1,8.4,93,"30.6.20","","For You, a Four-Clover Flower",2381,0,"../assets/d8d94ccd866e043580396d85.webp","https://www.mangago.me/read-manga/kimi_ni_yotsuba/",4031],["Adrift","Morinaga Mika, ",1,1,1,7.1,15,"4","","",0,2381,"../assets/e804323d41052ff9895e87cb.webp","https://www.mangago.me/read-manga/adrift/",4032],["Love Live! Dj - Ruby-chan Wa Maru No Mono Zura!","Azuma Yuki",1,1,1,7.6,20,"20.6","","",2382,0,"../assets/70359364d493df3e63f4d17a.webp","https://www.mangago.me/read-manga/love_live_dj_ruby_chan_wa_maru_no_mono_zura/",4033],["Touhou Project Dj - Kiseki","398 (mitsunara)",1,1,1,7.5,4,"20.1.4","Pairing: Alice x Marisa","東方Project dj - きせき; Touhou Project dj - Miracle",0,2382,"../assets/8900af550061b63dd5d69356.webp","https://www.mangago.me/read-manga/touhou_project_dj_kiseki/",4034],["How to make a woman fall in love with you","Konbu Wakame",0,1,1,9.2,164,"6.30","","女の惚れさせ方",2383,0,"../assets/d87c5c689242ec97b6b4f8c5.webp","https://www.mangago.me/read-manga/how_to_make_a_woman_fall_in_love_with_you/",4035],["The Forged Tenth","KAJIMOTO Reika",0,0,2,8.4,9,"1.23.4.22.5","Beethoven's Symphony No. 10—the unfinished masterpiece of the century. A new \"destiny\" is set in motion, revolving around the existence of a handwritten score that has been declared a forgery…!!","贋作の第十番; Gansaku no Dai Juuban",0,2383,"../assets/d794ac63454fece9059ca2c1.webp","https://www.mangago.me/read-manga/the_forged_tenth/",4036],["YuruYuri - Itsumo Miracle! (Doujinshi)","Pan No Mimi",1,1,1,10.0,1,"20.4","","Yuru Yuri dj - Itsumo Miracle!",0,2384,"../assets/7ddc7e367b66386681ba010e.webp","https://www.mangago.me/read-manga/yuruyuri_itsumo_miracle_doujinshi/",4037],["Hanabira","Ayu (Sweetfish Man)",0,1,1,8.8,29,"4","Links:Author's Pixiv","Flower Petal; 花びら",0,2385,"../assets/f3783867dba3c2eb5f30be29.webp","https://www.mangago.me/read-manga/hanabira/",4038],["Gal & Jimiko Girls Love Anthology","Sakuragi Ren, Nishina, Seo Miinosuke, Oka Paya, Sakaki, Paderapollo Norio, Sometime",0,0,5,9.4,147,"2.3.6","A Yuri anthology about a gal and a plain girl falling in love.","Gal to Jimiko ga Koi wo suru Seishun Yuri Anthology, ギャルと地味子が恋をする青春百合アンソロジー",2386,0,"../assets/737e7bbb4acbaa494d8eb0d7.webp","https://www.mangago.me/read-manga/gal_jimiko_girls_love_anthology/",4039],["Touhou - Murderous Love (Doujinshi)","Botsugo (Circle)",1,1,1,8.0,1,"17.0.20.27.4.26","","Touhou dj - Murderous Love",0,2386,"../assets/7b15f548ef7496ceedb6e6de.webp","https://www.mangago.me/read-manga/touhou_murderous_love_doujinshi/",4040],["Chimidoru Ice-cream","Hokuto Sui",0,0,4,9.2,63,"0.6.3.5","Published in Manga Time Kirara","ちみどろアイスクリーム; Bloodstained Ice-cream",2387,0,"../assets/24cfa9da563a921d2dca960e.webp","https://www.mangago.me/read-manga/chimidoru_ice_cream/",4041],["Touhou - Satsu x Ai: Kill Love (Doujinshi)","Botsugo (Circle)",1,1,1,0,0,"17.0.20.27.4.26","","Touhou dj - Murderous Love; Touhou dj - Satsu x Ai: Kill Love; Touhou dj - Satsu x Ai: Kiru Rabu; 殺×愛 -きるらぶ-",0,2387,"../assets/961a3a31717387f504fc9b02.webp","https://www.mangago.me/read-manga/touhou_satsu_x_ai_kill_love_doujinshi/",4042],["Touhou - Aru Ame no Hi no Koto (doujinshi)","Twin Scatear",1,1,1,0,0,"20.19.2.4","","Touhou - One Rainy Day (Doujinshi)",0,2388,"../assets/4e98e2946456bdd99e991066.webp","https://www.mangago.me/read-manga/touhou_aru_ame_no_hi_no_koto_doujinshi/",4043],["Adabana no Yakusoku","Yoshizawa Takuma",0,1,1,7.6,130,"13.18.2.21.4.25.6","Fujino hates popular Marika's flower drawings, because they remind her of her mother's involvement in a flower-selling cult. However, this coldness attracts Marika to her, and it turns out Marika isn't the good girl she pretends to be.","Of Flowers and Unmet Promises徒花の約束",2704,2389,"../assets/6030dc8c1325f32f92542f26.webp","https://www.mangago.me/read-manga/adabana_no_yakusoku/",4044],["The Lady Who Can't Give Up On The White Powder","Mochi Au Lait",1,1,1,7.8,49,"20.6.30","Kurashige Kaneko, a well-disciplined office lady that doesn’t tolerate mistakes, is a complete work machine that can’t get along with her co-workers. However, she has a secret hobby of eating incomplete nerunerunerune. What happens when her co-worker Kaji finds out…?\n(Note: “Nerunerunerune” is repeating the Japanese word “kneading,” and it’s a type of do-it-yourself candy making.)","",2389,0,"../assets/248add98c38756b9f0daf3f5.webp","https://www.mangago.me/read-manga/the_lady_who_can_t_give_up_on_the_white_powder/",4045],["Saikai","Amazaki Suika",1,1,1,8.1,141,"30.6.1","","To meet you again",2390,0,"../assets/682fb3ab7d8a73624e1cce2d.webp","https://www.mangago.me/read-manga/saikai/",4046],["Yuru Yuri Dj - Mirakurun Summer","Unknown",0,1,1,10.0,2,"20.4","","",0,2390,"../assets/9094da09e19077ddb1e3245f.webp","https://www.mangago.me/read-manga/yuru_yuri_dj_mirakurun_summer/",4047],["Touhou - Sweet Potato (Doujinshi)","Pachypodium",1,1,2,8.0,8,"20.2.6","","Touhou dj - Sweet Potato",2391,0,"../assets/bf72be0b3355bd419d08f460.webp","https://www.mangago.me/read-manga/touhou_sweet_potato_doujinshi/",4048],["Mahou Shoujo Madoka Magica Dj - Shiawase Handmade","Bakadomo. Ryuunosuke",1,1,1,2.0,1,"20.4","Kyouko x Sayaka","",0,2391,"","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_shiawase_handmade/",4049],["Banchou to shatei","Junta",0,1,1,8.3,96,"6.0.30.3.5","the baddest girl at school \"the banchou\" has a subordinate she's madly in love with, but she can't find out","The banchou and her subordinate",2392,0,"../assets/836816b4b17666a476058e11.webp","https://www.mangago.me/read-manga/banchou_to_shatei/",4050],["Kyuuketsuki-san, Konyanoukazu wa Nandesu ka?","Gunji Nemuri",0,0,2,8.6,17,"26.0.4","","mas vampir, apa makananmu hari ini?; Vampire-san, What's your side dish tonight?; 吸血鬼さん、今夜のおかずはなんですか？",0,2392,"../assets/7c57ad74f107be20a54bd96a.webp","https://www.mangago.me/read-manga/kyuuketsuki_san_konyanoukazu_wa_nandesu_ka/",4051],["Mahou Shoujo Lyrical Nanoha - Sleeping Beauty (Doujinshi)","Crazyla",1,1,1,8.4,18,"20.5.6","A Nanoha doujinshi portraying a sweet family moment created by Crazyla of NanoFate.","Magical Girl Lyrical Nanoha dj - Sleeping Beauty; Mahou Shoujo Lyrical Nanoha dj - Sleeping Beauty",2393,0,"../assets/ca6c04485fe7695ae545bac4.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_sleeping_beauty_doujinshi/",4052],["New Game! Dj - Strawberry Parfait","Helio-drop (nashinoki Momora), Helio-drop (yuo Keiko)",1,1,1,2.0,1,"20.4","Pairing: Aoba x Hifumi","",0,2393,"../assets/c6acb6afaf097530d038c392.webp","https://www.mangago.me/read-manga/new_game_dj_strawberry_parfait/",4053],["Touhou Project Dj - Ranshama To Issho","Chocomint Mashimaro, Midou Riko, Uzu",1,1,1,8.0,3,"0.20.4","","",0,2394,"../assets/17359a515e6deb7184d18bc6.webp","https://www.mangago.me/read-manga/touhou_project_dj_ranshama_to_issho/",4054],["My Classmates Might Be Yuri","Okuichi",0,0,25,9.3,120,"0.3.5.6.2","Upon entering high school and being placed in the same class, the distance between Karen and Miyu grew closer. Over time, as they spent more moments together, they became attracted to each other and gradually closed the gap between them. They started to notice each other's subtle gestures and habits, and began to feel jealousy when seeing the other getting along with others. \"Is this kind of relationship wrong...?\" they wondered on confused days. But what do they care about others! To become one step closer in their relationship, they both mustered the courage to express their feelings to each other! ...This is the story of the noble knights who secretly struggle to protect such a precious relationship between the two.","The Knights Who Absolutely Won't Let Their Faves' Lily Be Interfered With; 同級生が百合かもしれない; 推しの百合を絶対に邪魔させない騎士たち; The Knights Who Absolutely Won't Let Anything Interfere With Their Favorite Yuri; Doukyuusei ga Yuri Kamoshirenai; Knights Who Absolutely Won't Let Their Fave Lily Be Obstructed; My Classmates Might Be Lilies; Oshi no Yuri o Zettai ni Jamasasenai Kishi-tachi; Oshi no Yuri wo Zettai ni Jamasasenai Kishi-tachi",2395,0,"../assets/cfbc3a7a44b01c863e7ba18a.webp","https://www.mangago.me/read-manga/my_classmates_might_be_yuri/",4055],["Love Live! Dj - Target Wa Kimi Nano De","Turn (rita)",1,1,1,9.0,2,"20.30.4","Pairing: Eri x Kotori","ターゲットはキミなので; Love Live! dj - You Are My Target",0,2395,"../assets/4539637e137fa6b5505008c4.webp","https://www.mangago.me/read-manga/love_live_dj_target_wa_kimi_nano_de/",4056],["Konya, Aether de Machiawase","Yon",0,0,4,9.4,29,"4.2.5","Itsuki Kageyama, who is socially awkward and struggling at work, finds her only joy in an online game. One day, she meets Yoru, a beginner player in the game. As they spend time together in-game, the experience gradually begins to open Itsuki's heart.","Konya, Ether de Machiawase今夜、エーテルで待ちあわせ",0,2396,"../assets/c481ab80b01c95a3495a480e.webp","https://www.mangago.me/read-manga/konya_aether_de_machiawase/",4057],["En-Aid","Nyonyotomakoto",0,0,2,9.4,19,"4.1","","",0,2397,"../assets/ef1bffe9c0041604f2c4a925.webp","https://www.mangago.me/read-manga/en_aid/",4058],["PreCure dj: The Two Of Us","Azuma Yukihiko",1,1,1,8.5,15,"20.6.30","No Description.","",2397,0,"../assets/e2d1fa1097ed2fea56f1ac79.webp","https://www.mangago.me/read-manga/precure_dj_the_two_of_us/",4059],["Tragic Love Movie","Takemiya Jin",1,1,1,8.2,65,"30.3.6","","",2398,0,"../assets/1da9664197e0f270039e7fd8.webp","https://www.mangago.me/read-manga/tragic_love_movie/",4060],["Mahou Shoujo Madoka★Magica - Silent Night (Doujinshi)","Pun2",1,1,1,9.0,4,"20.4","Pairing: Kyouko x Sayaka","魔法少女まどかマギカ dj - SILENT NIGHT; Mahou Shoujo Madoka Magica dj - Silent Night",0,2398,"../assets/6a9be304fc73c7f589436b2b.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_silent_night_doujinshi/",4061],["This World Is Totally OOC!!","Orx",0,1,1,9.4,24,"1.4.2.6.7","Song Mei the senior disciple of the Qiyanfeng Sect, is actually a modern-day person?\n…When she was eight years old, Song Mei transmigrated into this world, only to be told by everyone around her that she had always belonged here. Refusing to accept that explanation, she relied on the relentlessly competitive study mentality of a Chinese student, fighting monsters, picking up cats (?), and leveling up along the way until she became the sect’s strongest senior disciple—all for the sake of uncovering the truth hidden behind everything…\nBut then, one day… the little cat she had picked up turned into a human…\nSo it was… a cat demon?\nWhat could she do? She was the one who picked it up—she couldn’t exactly throw it away.\nIt’s just that… this little cat seems a bit too clingy.","这个世界ooc了吧！！",2708,2399,"../assets/3c71c26b4b57c6fa767b7fe4.webp","https://www.mangago.me/read-manga/this_world_is_totally_ooc/",4062],["YuruYuri - Akari Vanish! (Doujinshi)","Kitahara Koubou (Circle), Kitahara Tomoe",1,1,1,6.0,5,"0.20.6","","(SC56) Akari Vanish! (ゆるゆり)",2399,0,"../assets/c24ab7c9e3ec2024d38e4e2c.webp","https://www.mangago.me/read-manga/yuruyuri_akari_vanish_doujinshi/",4063],["Touhou Project Dj - Balmy Breeze Snow","Dynamo",1,1,1,7.0,2,"20.4","Kogasa vaguely recalls a scene from her past, and decides on a kinda risky way to remember it.","",0,2400,"../assets/505ac17248c944fb3a4e6d28.webp","https://www.mangago.me/read-manga/touhou_project_dj_balmy_breeze_snow/",4064],["25 Years Apart","Mikawa Miso",0,1,1,8.6,119,"6.2","[url=https://www.pixiv.net/member.php?id=3099294][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/mkw_bkn2][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","25歳差百合",2401,0,"../assets/251a283c898dd3412251efa3.webp","https://www.mangago.me/read-manga/25_years_apart/",4065],["Kiniro Mosaic Dj - Kin-iro Experience","Kitahara Koubou. (kitahara Tomoe.)",1,1,1,6.0,1,"20.19.4","Pairing: Karen x Alice\nV.1 - Kin-iro Experience\nV.2 - Kin-iro Experience -Requiem-\nV.3 - Kin-iro Experience -Quintet- Soushuuhen","V.1: きんいろエクスペリエンス; V.2: きんいろ*エクスペリエンスレクイエム; V.3: きんいろエクスペリエンス クインテット 総集編+",0,2401,"../assets/1230a5808da274ea42fcb6f1.webp","https://www.mangago.me/read-manga/kiniro_mosaic_dj_kin_iro_experience/",4066],["Sailor Moon - Your Eyes Only (Doujishi)","Yamada Mario",0,1,1,8.9,47,"6.20.30","Haruka gets jealous.","",2402,0,"../assets/531ce8b142a51a6530b1e109.webp","https://www.mangago.me/read-manga/sailor_moon_your_eyes_only_doujishi/",4067],["Touhou Project Dj - The Princess Is A Witch","Millet Soup",1,1,1,6.0,2,"20.4","Remilia finds Patchouli eating a ton of her most hated food, but her protests fall against a very elaborate and fanciful situation Patchy conjures in order to “test” her friend’s loyalty","",0,2402,"../assets/b66ae32f95b0ba9db3dcd212.webp","https://www.mangago.me/read-manga/touhou_project_dj_the_princess_is_a_witch/",4068],["A Cute Bird Comes to an Office Lady Who Is Tired and Healed by Birdwatching","Akamaru",0,1,2,7.4,72,"6.30","","",2403,0,"../assets/003282bc7c13ce204ec072f6.webp","https://www.mangago.me/read-manga/a_cute_bird_comes_to_an_office_lady_who_is_tired_and_healed_by_birdwatching/",4069],["Watashi ga Motenai no wa Dou Kangaetemo Omaera ga Warui! - Makocchi and Yoshida-san","K",0,1,1,8.2,10,"4.20.30.2","https://www.pixiv.net/en/artworks/71401904","Makocchi to Yoshida-san; まこっちと吉田さん",0,2403,"../assets/5767b4159754af5f0aad8f70.webp","https://www.mangago.me/read-manga/watashi_ga_motenai_no_wa_dou_kangaetemo_omaera_ga_warui_makocchi_and_yoshida_san/",4070],["How to Survive the Monsoon","Willow",0,1,1,9.0,86,"10.6.7.2.8","A complete mess, the worst rainy season—right now, I need some comfort!","장마에서 살아남는 방법",2404,0,"../assets/4143fe013e8a667c6a83f536.webp","https://www.mangago.me/read-manga/how_to_survive_the_monsoon/",4071],["The Idolm@ster Dj - Possess","Nocohica (yuika)",1,1,1,10.0,3,"0.20.4","Pairing: Yui x Mika","",0,2404,"../assets/6df60bdfea3877edfd9c818e.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_possess/",4072],["Saki to Miu","Tidak diketahui",0,0,2,9.3,76,"3.6","","サキとミウ; 사키와 미우",2405,0,"../assets/543043bc0b3433a9f7fbff26.webp","https://www.mangago.me/read-manga/saki_to_miu/",4073],["Mahou Shoujo Madoka Magica - Sakura Miki 2M (Doujinshi)","MOMOYA Chika, Momoya Chika",1,1,1,6.0,1,"20.4","","(COMIC1☆7) サクラミキニエム; Magical Girl Madoka Magica dj - Sakura Miki 2M; Mahou Shoujo Madoka Magica dj - Sakura Miki 2M; Mahou Shoujo Madoka★Magica dj - Sakura Miki 2M; Puella Magi Madoka Magica dj - Sakura Miki 2M",0,2405,"../assets/7c1cb6c6f2cc44c01bf79adb.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_sakura_miki_2m_doujinshi/",4074],["The Idolm@ster - Cinderella Girls dj - In Full Bloom","Yuika (nocohica)",1,1,1,8.0,22,"6.30.20","","",2406,0,"../assets/96aa4653dd4c3eb367f86035.webp","https://www.mangago.me/read-manga/the_idolm_ster_cinderella_girls_dj_in_full_bloom/",4075],["Futari wa Pretty Cure - Summer Meteor Shower (Doujinshi)","Mittwoch",1,1,1,7.0,6,"4","A cute Mana x Rikka doujin from pixiv","",0,2406,"../assets/fec3ddd120c9f70a66655f58.webp","https://www.mangago.me/read-manga/futari_wa_pretty_cure_summer_meteor_shower_doujinshi/",4076],["DAMDAM!!","Totsuno Takahide",0,1,1,8.6,112,"6.17.24","In the mountains of M prefecture, villagers are disappearing.\n“Something is slicing people apart” was the final message desperate police managed to yell through the radio, before disappearing.\nSpecialized in hunting monsters, two highschool girls begin their hunt!\nThis bloody occult, action-packed Yuri is for sale in Young Jump 2!","ダムダム!!; Damdam!!",2407,0,"../assets/5ba287b4bcf0a6e8d3fa606c.webp","https://www.mangago.me/read-manga/damdam/",4077],["Smile Precure! Dj - Yuru Yuru Cure Cure","Harapeko Monster (piyomori)",1,1,1,6.4,5,"0.20.3.4","","スマイルプリキュア! dj - ゆるゆるきゅあきゅあ♪; Smile Precure! dj - Yuru Yuru Cure Cure ♪",0,2407,"../assets/f8d2670cbd302707c8691335.webp","https://www.mangago.me/read-manga/smile_precure_dj_yuru_yuru_cure_cure/",4078],["Girlish Delights","Mitose Noriko",1,1,1,6.4,16,"2.4","\"Girlish Delights,\" by Mitose Noriko, is about a shop full of things that supposedly only girls understand.","女の子のたしなみ",0,2408,"../assets/2b6b3bd8f8e7b20a65b9fe06.webp","https://www.mangago.me/read-manga/girlish_delights/",4079],["Let's Hang Out When the Black Plague is Over!: A Slow Life of Modern Civilization in the World of Middle Age Europe","Hoihoi",0,0,2,9.4,43,"6.19.0.5","In 14th Century Middle Age Europe, the spread of the Black Plague has led baker Rachel Becker to move from the city to a village. There, she meets Ema Müller, a \"witch\" who claims to come from \"another world\" 700 years into the future, bringing with her modern technology that feels like \"magic\" to the people of the middle ages...","Pest ga Aketara Asobimashou! ~Chuusei Europa Sekai to Gendai Bunmei Slow Life~ • ペストが明けたら遊びましょう！～中世ヨーロッパ世界と現代文明スローライフ～ •",2409,0,"../assets/a1955f0383d627912bcfc004.webp","https://www.mangago.me/read-manga/let_s_hang_out_when_the_black_plague_is_over_a_slow_life_of_modern_civilization_in_the_world_of_middle_age_europe/",4080],["New Game! Dj - Apple Mint","Helio-drop (nashinoki Momora)",1,1,1,4.0,1,"20.4","Pairing: Kou x Aoba","",0,2409,"../assets/9e3661c7fd79e94a12d8644b.webp","https://www.mangago.me/read-manga/new_game_dj_apple_mint/",4081],["Rakugaki","Yamamoto Souichirou",0,1,3,8.4,71,"21.30.0.2.5.6.3","A short twitter series by @udon0531.","らくがき漫画",2410,0,"../assets/5ca91087e15ee8e8ae034af1.webp","https://www.mangago.me/read-manga/rakugaki_manga/",4082],["Saki - Hanasaki (Doujinshi)","Tidak diketahui",1,1,1,0,0,"20.4","Hanasaki is a Saki doujin by the circle Twinkle Star Chocolate. In this doujin, we find out the answers to such all-important questions as whether Saki and Nodoka can eat Pocky together and why the Saki characters don't seem to be wearing underwear.","Saki dj - Hanasaki",0,2410,"../assets/a321fe20ecfad07a7af3d5e8.webp","https://www.mangago.me/read-manga/saki_hanasaki_doujinshi/",4083],["I Really Like You, So I Won't Kiss You","Kosuzume",0,1,2,8.8,77,"6.30.3.5","","ほんとに好きだから、キスはしない",2411,0,"../assets/913c1778ac37fe22947a41f1.webp","https://www.mangago.me/read-manga/i_really_like_you_so_i_won_t_kiss_you/",4084],["The Idolm@ster Dj - Yui To Mika To Syuko To Kanade No Hanashi","Nocohica (yuika)",1,1,1,7.2,5,"20.4","Pairings: Kanade x Syuko, Mika x Yui","ゆいとみかとしゅーこと奏の話; The Idolm@ster dj - About Yui and Mika, And Syuko And Kanade",0,2411,"../assets/eaeccc85937b4d7a6126dea2.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_yui_to_mika_to_syuko_to_kanade_no_hanashi/",4085],["The Popular Girl and the Artist Otako-chan","Chiyomaru",0,1,1,9.3,145,"30.0.6.3.5","","",2412,0,"../assets/9041d036512039773c078812.webp","https://www.mangago.me/read-manga/the_popular_girl_and_the_artist_otako_chan/",4086],["We Don't Like Love Songs","Kitakiri",1,1,1,5.9,17,"2.4.5","Itou-san is bored with her job. One day, she receives a letter.","",0,2412,"../assets/320e0c19429b7fba6c2ca590.webp","https://www.mangago.me/read-manga/we_dont_like_love_songs/",4087],["That Onee-sama Feeling","Unknown",1,1,1,7.5,20,"30.2.6","","",2413,0,"../assets/6b52d22a39543c23e931d99f.webp","https://www.mangago.me/read-manga/that_onee_sama_feeling/",4088],["Crackling Palms","FUJISAWA Makoto",0,1,1,8.0,9,"3.4","","Tenohira Pachi Pachi; てのひらパチパチ",0,2413,"../assets/f71cc7b0558e07c73388badb.webp","https://www.mangago.me/read-manga/crackling_palms/",4089],["Yuri Between a Science Major and Her Yankee Kouhai","Paderapollo",1,1,1,8.0,94,"30.2.6.5","","",2414,0,"../assets/60d933257b94057eadfdd861.webp","https://www.mangago.me/read-manga/yuri_between_a_science_major_and_her_yankee_kouhai/",4090],["Yozora no Ouji to Asayake no Hime","HAKAMADA Mera",0,1,1,8.2,9,"0.1.3.4","","",0,2414,"../assets/902a64ad2972fe5b0f2d1e46.webp","https://www.mangago.me/read-manga/long_road/",4091],["THE iDOLM@STER - Your Melody, My Melody (Doujinshi)","Joraengi",0,1,1,8.0,12,"6","A Korean Doujinshi. Read Left to Right.","",2415,0,"../assets/956d609978f0060200be2f36.webp","https://www.mangago.me/read-manga/the_idolm_ster_your_melody_my_melody_doujinshi/",4092],["Love Live! Dj - Over Easy Rhapsody","Manase",1,1,1,7.5,8,"20.1.4","Pairing: Umi x Kotori","オーバーイージー・ラプソディ",0,2415,"../assets/847063d0431c3d8c7797c5a7.webp","https://www.mangago.me/read-manga/love_live_dj_over_easy_rhapsody/",4093],["Roulette","Unknown",1,1,1,8.0,13,"30.4","","",0,2416,"../assets/a6d1120593506aaf0dafd774.webp","https://www.mangago.me/read-manga/roulette/",4094],["Noise Cut Phones","Manishi Mari",1,1,1,8.6,31,"6.30","","",2417,0,"../assets/68392962bcc0f8fc9c56d090.webp","https://www.mangago.me/read-manga/noise_cut_phones/",4095],["Lora","Unun",0,0,2,9.1,16,"4.12.22.2","Lora is a maid who serves the vampire Carmilla. She wants to go to the festival known as Walpurgis Night, where the Philosopher’s Stone, said to grant any wish, can be found… A strange yet heartwarming fantasy GL manhwa by creator Unun!","Laura,; 로라",0,2417,"../assets/2376dff7a95032732642ac14.webp","https://www.mangago.me/read-manga/lora/",4096],["Ephemeral War","Hanimi",0,1,1,8.8,53,"6.30.3","","",2418,0,"../assets/28a36d1ff1c82fe7f31f10be.webp","https://www.mangago.me/read-manga/ephemeral_war/",4097],["Fly By","Tomori Tokeyuki",1,1,1,8.5,31,"30.2.4","","",0,2418,"../assets/5a413267d5056b7cdd2ffb21.webp","https://www.mangago.me/read-manga/fly_by/",4098],["Scent of Sweet (and Ochoufujin)","Yoshida Mikiko",1,1,1,7.4,19,"3.6","In \"Scent of Sweet,\" by Yoshida Mikiko, the protagonist complains to a friend about the downsides of having large breasts. \"Ochoufujin\" is a one-page short about Aim For the Ace.","",2419,0,"../assets/b8248f356046259b1d516402.webp","https://www.mangago.me/read-manga/scent_of_sweet_and_ochoufujin/",4099],["First Kiss (MORI Kohichiro & SAKURA Akami)","MORI Kohichiro; SAKURA Akami, SAKURA Akami",0,1,1,8.8,8,"4","","ファーストキス (佐倉乎美)",0,2419,"../assets/189c74ea3db6f7ba4f4dbb3d.webp","https://www.mangago.me/read-manga/first_kiss_mori_kohichiro_sakura_akami/",4100],["I Was Asked","Shiratama Moti",1,1,1,7.7,62,"19.30.6.3","","",2420,0,"../assets/7a597957a2ae1440ae146bf1.webp","https://www.mangago.me/read-manga/i_was_asked_wanna_have_sex_on_sunday_and_was_horny_for_an_entire_week/",4101],["Go! Princess Precure Dj - Hoshi No Kagayaki Yo","Yuukirinrin! (oyu)",1,1,1,8.3,7,"20.2.4","Pairing: Mai x Saki","Go! Princess Precure dj - The Radiance of the Stars; Go！プリンセスプリキュア dj - 星のかがやきよ",0,2420,"../assets/5b796a9b796f1e9aceed3270.webp","https://www.mangago.me/read-manga/go_princess_precure_dj_hoshi_no_kagayaki_yo/",4102],["Sugar Momma Yuri - Mother's Day With an Older (Baby-faced) Sugar Momma and a Well-Behaved High Schooler","Souda Sui",1,1,1,8.1,74,"2.6","","",2421,0,"../assets/a1aa65b9d3937bff8fe80bd1.webp","https://www.mangago.me/read-manga/sugar_momma_yuri_mother_s_day_with_an_older_baby_faced_sugar_momma_and_a_well_behaved_high_schooler/",4103],["Mari-san and Aoi-chan","Caramel Crunch",1,1,1,8.3,30,"3.4","Short 'n sweet (super!) shoujo ai action...","",0,2421,"../assets/b8bd704cd8a7ec0701d86212.webp","https://www.mangago.me/read-manga/mari_san_and_aoi_chan/",4104],["Bullying and Being Bullied","Chida Daisuke",0,0,6,8.6,79,"0.2.3.6","Himeri Shishido is a tough, popular delinquent girl with high confidence in her strength.\nShe spends her days harassing Ui Odagiri, an otaku girl in her class, with the excuse of just \"playing around\".\nHowever, something unexpected will put them into a secret relationship!\nMay it be Violence? Or maybe a Master & Slave relationship? Anything can happen in this bullying love story!~","Ijimete Ijirarete; イジめてイジられて",2422,0,"../assets/2edc4bc4b748cd23b17604bf.webp","https://www.mangago.me/read-manga/bullying_and_being_bullied/",4105],["Shinigami san to Shouten Gohan","Sugano Manami",0,0,4,9.0,22,"4.5.22.0.1","Sora, a girl who’s never been good with people and has simply drifted through her days, one day comes across a girl named Nadeshiko collapsed by the roadside. And it turns out she’s not quite human—her soul slips right out of her body at the slightest thing...\nA gourmet comedy about living under one roof, from Sugano Manami, creator of Himawari-san!","Miss Reaper and Heavenly Meals, 死神さんと昇天ごはん",0,2422,"../assets/781b8d0e8bfb245e209d17a2.webp","https://www.mangago.me/read-manga/shinigami_san_to_shouten_gohan/",4106],["Futari Dake no Okujou","Kojima Ryou",0,1,1,8.1,25,"6.30.3","[url=https://www.pixiv.net/member.php?id=54236161][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/ryooooo_kooooo][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","A Rooftop Only for Us Two; atap untuk kita berdua; ふたりだけの屋上",2423,0,"../assets/73608b7639f150c87565fef1.webp","https://www.mangago.me/read-manga/futari_dake_no_okujou/",4107],["Touhou Project Dj - Morpheus No Shokutaku - Iyuka Douyume No Sagi To Baku","Giselle",1,0,2,9.0,2,"20.4","Pairing: Doremy x Sagume","東方Project dj - モルフェウスの食卓 - 異床同夢の鷺と獏; Touhou Project dj - Morpheus' Dining Table - The Strange Bedfellows of Heron and Tapir",0,2423,"../assets/ddb3b6ff10d2533122480352.webp","https://www.mangago.me/read-manga/touhou_project_dj_morpheus_no_shokutaku_iyuka_douyume_no_sagi_to_baku/",4108],["Kannazuki No Miko Dj - Kaminaki Tsukiyo No Gensoukyoku","Musasiya Chogenbo",1,1,1,9.3,28,"20.6","Chikane x Himeko","",2424,0,"../assets/c6cc349ba22ac8bc1edf009b.webp","https://www.mangago.me/read-manga/kannazuki_no_miko_dj_kaminaki_tsukiyo_no_gensoukyoku/",4109],["Splatoon 2 - Secret Message","Namuro",0,1,1,6.9,9,"4.20.30","https://www.pixiv.net/en/artworks/79275617","シークレットメッセージ",0,2424,"../assets/d583f72f588bddaeba342dfb.webp","https://www.mangago.me/read-manga/splatoon_2_secret_message/",4110],["A Woman Who Are Going To Hell","Mikawa Miso",0,1,1,8.1,59,"6.1.30.2","[url=https://www.pixiv.net/member.php?id=3099294][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/mkw_bkn2][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Jigoku ni Ochiru Onna no Hanashi; 地獄に落ちる女の話",2425,0,"../assets/8ebde1de148cc1119782d367.webp","https://www.mangago.me/read-manga/a_woman_who_are_going_to_hell/",4111],["Idolized","Bumblebee, Kromium3+",0,1,1,5.2,10,"4.1.2","The owner of a scooter rental shop gets more than she bargained for when she reluctantly rents out her spare bedroom to a young woman who turns out to be a hugely popular singer on the run from her overwhelming fame.","",0,2425,"../assets/017144980b591907400600e7.webp","https://www.mangago.me/read-manga/idolized/",4112],["Six AM Love Affair","Futagawa Junma",0,1,1,7.8,19,"6.1.30.3","A girl and her lover take the morning train to school.","",2426,0,"../assets/297cf8c854e2231926b09e38.webp","https://www.mangago.me/read-manga/six_am_love_affair/",4113],["Little Birds Of Paradise","Sakazaki Sakura",1,1,1,5.8,12,"1.30.4.5","[From Lililicious]:\n\"Little Birds of Paradise\" is a short full-color story. Two girls discuss their plans for after graduation. Bittersweet.","",0,2426,"../assets/46a50a025d90f830e7b04fb8.webp","https://www.mangago.me/read-manga/little_birds_of_paradise/",4114],["Touhou Project Dj - Shiteki Garoku","Ordinary Restaurant (tsukinami Kousuke)",1,1,1,8.0,2,"20.4","Pairing: Aya x Reimu","東方Project dj - 視的我録; Touhou Project dj - My Perspective Records",0,2427,"../assets/3d0faa4f16983823a06e5b05.webp","https://www.mangago.me/read-manga/touhou_project_dj_shiteki_garoku/",4115],["Stage girl Daiba Nana","Hamc9162",1,1,1,8.7,11,"20.30.4","Baby Junna and Baby Nana do things.\nSource: https://twitter.com/hamc9162/status/1123312037654740992\nGive the author a follow and a retweet if you will.","",0,2428,"../assets/c6e02928e5bc7aa1a98fb5a7.webp","https://www.mangago.me/read-manga/stage_girl_daiba_nana/",4116],["Kyou Ami!","Porurin",0,1,1,8.0,14,"6.19.0.3.5","The Amusement Academy in Kyoto, along with its traditional curriculum, teaches its students about game design, how to write graphic novels, and voice animation. Akabane Iori is a cute girl that mistakenly enrolls into game design school instead of pursuing her dream of being a graphic novel author. She tries to make the best of her situation, but with no knowledge or experience about gaming, Iori has a hard time. The two friends she makes, Hio Raina, a game programmer, and Kirino Sami take her deep down a niche otaku culture that may make forever change Iori.","",2429,0,"../assets/9897a460b32c6c3dfca0daa7.webp","https://www.mangago.me/read-manga/kyou_ami/",4117],["Mahou Shoujo Madoka Magica Dj - Raison D'etre No Arika","Tirol Cat (15 Neko)",1,1,1,10.0,3,"20.1.4","Pairing: Mami x Nagisa","魔法少女まどか☆マギカ dj - レゾンデートルノアリカ",0,2429,"../assets/2cd0197af50054afe6455caa.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_raison_d_etre_no_arika/",4118],["Kanojo X Kanojo","Oosawa Amane",1,1,3,7.3,16,"30.6","Nakimushi Ouji-sama (The Crybaby Prince)","彼女×彼女; Kanjo x Kanojo (Kano Kano); Kano x Kano; The Crybaby Prince",2430,0,"../assets/297db74b235ced9dc40989ca.webp","https://www.mangago.me/read-manga/kanojo_x_kanojo/",4119],["The Idolm@ster Dj - Kiss.kiss.kiss.","Atolier Tougenkyou (hirase Yuu)",1,1,1,10.0,3,"20.4","Pairing: Sae x Syuko","",0,2430,"../assets/6896e5a9896a80c4364fafbe.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_kiss_kiss_kiss/",4120],["Matchmaking Tree","Mochi Au Lait",1,1,1,8.1,79,"2.6","Author’s Pixiv Author’s Twitter Author's Fanbox","Enmusubi no Ki; Pohon Perjodohan; 縁結びの木",2431,0,"../assets/e09d79038724aa5ff71e9e4f.webp","https://www.mangago.me/read-manga/matchmaking_tree/",4121],["Nomia","Memme",1,1,1,6.8,8,"30.4","","",0,2431,"../assets/9ebf8d6992fd880c689db624.webp","https://www.mangago.me/read-manga/nomia/",4122],["The Continuing Misadventures Of A Yuri Otaku","Unknown",1,1,1,7.7,31,"30.6","","",2432,0,"../assets/85b93b3fef91a0321bba8bb3.webp","https://www.mangago.me/read-manga/the_continuing_misadventures_of_a_yuri_otaku/",4123],["Touhou Project Dj - Eringe!","Bon, Rump",1,1,1,0,0,"0.20.12.4","","東方Project dj - 永鈴戯!",0,2432,"../assets/23aeb566fe154b159e93478e.webp","https://www.mangago.me/read-manga/touhou_project_dj_eringe/",4124],["Anoko No Suki, Watashi No Kirai","Oushima Tamaki, Unknown",1,1,1,7.7,30,"30.2.3.6","","Love & Hate (OUSHIMA Tamaki)",2433,0,"../assets/f2027951e0b5fa2923b5ae87.webp","https://www.mangago.me/read-manga/anoko_no_suki_watashi_no_kirai/",4125],["Cocoa Theory","Mizuki Maya",1,1,1,7.7,14,"0.30.3.4","Three young girls express their friendship for one another... a short nonsensical cute story about little kids.","ココアリロン; Cocoa Riron",0,2433,"../assets/bce0b0fdaebe0866013ff75a.webp","https://www.mangago.me/read-manga/cocoa_theory/",4126],["The Day After | Machikado Mazoku","Hiro江",1,1,1,8.8,31,"6","","",2434,0,"../assets/15bed32dbbb9151f8b3d64cf.webp","https://www.mangago.me/read-manga/the_day_after_machikado_mazoku/",4127],["Touhou Project Dj - Love Library","Ara Mode",1,1,1,8.0,1,"20.4","Arata brings his own touch to the classic scenario of the witches’ love triangle playing out in the SDM library.","",0,2434,"../assets/0d43825ab0bd4443e1b6426c.webp","https://www.mangago.me/read-manga/touhou_project_dj_love_library/",4128],["Flowers & Thorns","马它合鸟",0,0,3,9.4,45,"6.12.0","","花与荆棘的魔女",2435,0,"","https://www.mangago.me/read-manga/flowers_thorns/",4129],["Dream Road Special Management Department","Hato",0,0,3,8.9,19,"16.1.2.4.7","Yuwol and Jun work in the Special Management Department of “Dream Road Quarantine.”\nOne day, Jun suggests trading Yuwol’s “Dream Ticket” for her own “Lucky Ticket.”\nWhat kind of dream does Jun want to have?\nAnd what kind of luck will come to Yuwol?\nA warm and cozy dreamlike romance from creator Hato!","꿈길 특수 관리부",0,2435,"../assets/98f404a4f5db02985dcd26a4.webp","https://www.mangago.me/read-manga/dream_road_special_management_department/",4130],["Sailor Moon Dj - Cradlesong","Yamada Mario",1,1,1,7.1,44,"20.6","Sailor Uranus x Sailor Neptune.","",2436,0,"../assets/c8b7e101224255ba6f1e5d34.webp","https://www.mangago.me/read-manga/sailor_moon_dj_cradlesong/",4131],["Mahou Shoujo Madoka Magica Dj - La Dolce Vita","Kairakuen Umeka  Tougalkai",1,1,1,0,0,"20.4","Kyouko x Sayaka","",0,2436,"../assets/ed1f0aa18975bb4c8958dd39.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_la_dolce_vita/",4132],["Never on the Bottom!","Gyeran",0,0,4,9.1,187,"6.2.0","Jieun is younger than Eunbi and makes a lot less money.\nEunbi almost always picks up the tab when they go out to eat, but there’s one place where Jieun gets to feel smug: in bed.\nThen one day, Eunbi drops a bombshell.\n“How about we switch roles? You should get to feel good, too.”\nNo, absolutely not. Eunbi, I’m a top! Tops don’t bottom!!\nCan Jieun hold her ground against Eunbi and remain a stone top…","[웅!니가 좋아 단편선] 아래는 절대 안 돼!",2437,0,"../assets/32e8a7bbdcafcbffc981262d.webp","https://www.mangago.me/read-manga/never_on_the_bottom/",4133],["MayaKuro Valentine","Ringopai315",0,0,2,8.4,14,"20.0.4","","",0,2437,"../assets/c8070ce899fad31415b80a44.webp","https://www.mangago.me/read-manga/mayakuro_valentine/",4134],["Popular Senpai","Kawai Rou",0,1,1,8.1,79,"6.29.30.3.5","","モテモテな先輩",2438,0,"../assets/f95e1209eeb714d59a628a33.webp","https://www.mangago.me/read-manga/popular_senpai/",4135],["Aikatsu! Dj - Suminap!","Chronicle (fukunaga Yukito)",1,1,1,10.0,2,"20.19.4","Pairing: Akari x Sumire","アイカツ! dj - スミナプ!; Aikatsu! dj - Sumi Nap!",0,2438,"../assets/1dd646ea59de54d7c8482216.webp","https://www.mangago.me/read-manga/aikatsu_dj_suminap/",4136],["Ten Years Later, We’ve Started Living Together - YuiAzu","Kushima Uichi",0,1,1,8.7,30,"6","","10 Tahun Kemudian, Kami Mulai Hidup Bersama - YuiAzu",2439,0,"../assets/8b87d09b36670ec084cc2b98.webp","https://www.mangago.me/read-manga/ten_years_later_we_ve_started_living_together_yuiazu/",4137],["Borzoi & Wildcat","Inumaru",1,1,1,7.5,8,"30.4","","",0,2439,"../assets/fc13a6d291c041c3ebeec16c.webp","https://www.mangago.me/read-manga/borzoi_wildcat/",4138],["Mahou Shoujo Madoka★Magica - MH holic (Doujinshi)","Ko Ru Ri",1,1,1,8.7,11,"20.2.6","","",2440,0,"../assets/48bc470de63cdefe3f373a1f.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_mh_holic_doujinshi/",4139],["Aikatsu! - Stay With You","On The Myg (ryonko)",1,1,1,10.0,6,"20.4","Pairing: Ichigo x Aoi","",0,2440,"../assets/4435cb22f4112c1c410be797.webp","https://www.mangago.me/read-manga/aikatsu_stay_with_you/",4140]];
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
