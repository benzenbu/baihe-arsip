import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 3 · Rak 19";
const SUMMARY = "Rak 19 (Season 3): Manga #2.485–#2.622 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 3 · Rak 19";
const SUB = "Season 3 · Manga #2.485–#2.622 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s3","title":"← Season 3 · Rak 17–24","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/52f5afa1-1c77-4245-8431-9c5de475cb35","current":false},{"key":"m17","title":"Rak 17","sub":"#2.209–#2.346 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5d7462ca-9ee4-4235-a92d-47049e2b0456","current":false},{"key":"m18","title":"Rak 18","sub":"#2.347–#2.484 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/2cd825c7-2fb7-4957-bab3-fc34483c49e2","current":false},{"key":"m19","title":"Rak 19","sub":"#2.485–#2.622 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9771398b-4fae-42ef-9686-1f9fb00209a2","current":true},{"key":"m20","title":"Rak 20","sub":"#2.623–#2.760 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/72ef1c39-189b-4d75-b2f3-e7ea6a5a8042","current":false},{"key":"m21","title":"Rak 21","sub":"#2.761–#2.898 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3ea137c6-b80a-4a42-9a45-73afb4039d82","current":false},{"key":"m22","title":"Rak 22","sub":"#2.899–#3.036 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4798ca5b-e3dc-44c7-89cb-ee36eefdd933","current":false},{"key":"m23","title":"Rak 23","sub":"#3.037–#3.174 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c2d436f6-4201-4b26-9eed-3a9ce8a41c19","current":false},{"key":"m24","title":"Rak 24","sub":"#3.175–#3.312 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c13e1de2-90a1-4826-b0aa-d97913d174ef","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["Blue Spring Runnings","Saida Nica",1,1,2,8.7,44,"30.2.4.32","A cute love story between a track runner and an older librarian.","",0,1484,"../assets/feb9926513ae03181db504e1.webp","https://www.mangago.me/read-manga/blue_spring_runnings/",2485],["Me and Sakuma","Akiyama Haru",0,1,1,8.7,129,"4.6.30.2","Two friends come to an irritating yet long-overdue discovery one afternoon.","Sakuma to Watashi",2133,1485,"../assets/ba7d458d43d89fff28b0588d.webp","https://www.mangago.me/read-manga/me_and_sakuma/",2486],["Strike Witches - I Want To Love Sanya More (Circle)","Rpop (Circle)",1,1,1,9.3,53,"6","","Strike Witches dj - I Want to Love Sanya More",1486,0,"../assets/f9b8e8e9ca5526ca126a08e6.webp","https://www.mangago.me/read-manga/strike_witches_i_want_to_love_sanya_more_circle/",2487],["Alice (komura Ayumi)","Komura Ayumi",1,1,1,8.6,39,"30.3.4","Haruka Asakura doesn't like hanging out with other girls, but after she reluctantly transfers to an all-girl high school, she meets Kanata Fujiwara, a tall girl called the prince on campus. Unlike other girls, Haruka finds Kanata easy to talk to, leading her to uncover feelings for her newfound friend.","アリス (KOMURA Ayumi)",0,1486,"../assets/3655d8a6ce2cdce2f9916a25.webp","https://www.mangago.me/read-manga/alice_komura_ayumi/",2488],["A Love Smeared In Ashes","Yotsuhara Furiko",1,1,1,8.5,73,"30.4","","",0,1487,"../assets/5f8a3a52119a9c7cae0043da.webp","https://www.mangago.me/read-manga/a_love_smeared_in_ashes/",2489],["Taishou Yotogi Roman - Kinyoubi no Hanayome","Sumino Yuuji",0,1,1,5.4,63,"21.6.10.13.8.0.29","We are in the Taish? Era (1912–1926). Sumie, the only daughter of a once-proud warrior clan now fallen from grace, is to marry into the respected Hikashi family, a union intended to restore the lost prestige of her own lineage, the Kanemoto clan.\nYet before even meeting her future husband, the naive and inexperienced Sumie must first test her resolve by immersing herself in the moral decay of her new home.","大正夜伽浪漫 －金曜日の花嫁－; Taisho Nighttime Romance -Friday's Bride-",1487,0,"../assets/51df06fe0f133ed293a00035.webp","https://www.mangago.me/read-manga/taishou_yotogi_roman_kinyoubi_no_hanayome/",2490],["A With Too Many Settings","Oku Tamamushi",0,1,1,8.6,167,"4.6.0.30.2.22","","Mori Sugi na Settei no Manga; 盛りすぎな設定の漫画",2135,1488,"../assets/7e56ca84fef34c26da88afe6.webp","https://www.mangago.me/read-manga/a_manga_with_too_many_settings/",2491],["Bounce and Sway","GYUUNYUU Linda",1,1,1,8.3,99,"19.3.6","Oneshot from Yuri Hime Wildrose\nBoys tease Ai about her big chest and Erika about her flat one. While Erika takes out the trash one day, she meets up with a crying Ai and they quickly hit it off.","",1488,0,"../assets/41a361771d931ecd5e47848c.webp","https://www.mangago.me/read-manga/bounce_and_sway/",2492],["Kanade Aoharu Band Yuri Anthology","Anthology, Takeshima Eku",0,0,2,9.4,307,"6","","奏 青春バンド百合アンソロジー",1489,0,"../assets/d66f275e65d9042857da75e8.webp","https://www.mangago.me/read-manga/kanade_aoharu_band_yuri_anthology/",2493],["THE iDOLM@STER - Urchin! (Doujinshi)","Fomalhaut (Circle)",1,1,1,8.0,8,"20.4","","THE iDOLM@STER dj - Urchin!; The Idolmaster dj - Urchin!",0,1489,"../assets/14ae731d41cdb7a267ef1984.webp","https://www.mangago.me/read-manga/the_idolmster_urchin_doujinshi/",2494],["Enchanted love spell","다옹 ( Daong )",0,1,1,9.2,193,"7.9.18.2.4","","(GL) 잠자는 숲속의 공주",0,1490,"../assets/9c1227b61cb493bd74e84ef2.webp","https://www.mangago.me/read-manga/enchanted_love_spell/",2495],["Yume no Hashibashi","Sudou Yumi",1,0,10,9.5,244,"14.2.6.1.5","","The Ends of a Dream; Yume no Hashibashi",1491,0,"../assets/a8af88401275fa9311fa1c8a.webp","https://www.mangago.me/read-manga/yume_no_hashibashi/",2496],["Anfang","MIZUNO Moto",1,1,1,8.3,80,"1.18.4.22","Troubled by her abusive mother, Shiori is undecided about her future. The only thing she knows is that she wants to always be with her best friend Yukiko. That is, until she sees Yukiko do something unusual one night...","",0,1491,"../assets/c34bf1dc852e77a86b49edf0.webp","https://www.mangago.me/read-manga/anfang/",2497],["Saki Dj - If Touka Allows It Will The Nagano-style Disappear?","Unknown",1,1,1,6.4,39,"20.30.6","","",1492,0,"../assets/8ef2b023f4b90ab2f550aaad.webp","https://www.mangago.me/read-manga/saki_dj_if_touka_allows_it_will_the_nagano_style_disappear/",2498],["Hakoniwa Cosmos","Kuwata Noriko",0,0,10,8.9,7,"0.23.2.3.4","","Miniature Garden Cosmos",0,1492,"../assets/4f8b96794847804219f1f764.webp","https://www.mangago.me/read-manga/hakoniwa_cosmos/",2499],["Kuttsukiboshi Dj - Yuudachi Hanabi","Ishikawa Pro (ishikawa Naoya)",1,1,1,8.1,66,"20.6","","くっつきぼし dj - ゆうだちはなび; Kuttsukiboshi dj - Fireworks and Evening Showers",1493,0,"../assets/8ced2e21f9871e6d08982ac4.webp","https://www.mangago.me/read-manga/kuttsukiboshi_dj_yuudachi_hanabi/",2500],["Trans Star","Ohara Hiroki",1,1,1,8.5,54,"0.31.30.2.3.4","","",0,1493,"../assets/9c9b0e3e004267a1b9baff6d.webp","https://www.mangago.me/read-manga/trans_star/",2501],["Love Live! Dj - Fortunate Relation","Yukiiti, Nwonyo Pasun",1,1,1,8.6,43,"20.6","Pairing: Eri x Umi","",1494,0,"../assets/9dda3a089ce6ed295090db9a.webp","https://www.mangago.me/read-manga/love_live_dj_fortunate_relation/",2502],["Heartcatch Precure! Dj - Yuri Daisuki!","Jaga Bataa, Oimo",1,1,1,8.3,18,"20.3.4","Pairing: Momoka x Yuri","ハートキャッチプリキュア! dj - ゆり大スキ!; Heartcatch Precure! dj - Love Yuri!",0,1494,"../assets/62ec92c48738fa87a75cde5a.webp","https://www.mangago.me/read-manga/heartcatch_precure_dj_yuri_daisuki/",2503],["Toaru Kekkon","KUMASHIKA Ruri",0,0,5,7.7,72,"1.21.5.6","","A Certain Marriage; とある結婚; To Aru Kekkon",1495,0,"../assets/0f436831095d3a60a4d28756.webp","https://www.mangago.me/read-manga/toaru_kekkon/",2504],["Midnight Gravity","OSAWA Yayoi",1,1,1,7.4,47,"1.2.4","Sayumi and Jun have been together since high school. Now that Jun is in college and Sayumi is working, it's hard for them to find time to spend together. As Sayumi grows increasingly suspicious and demanding, Jun struggles to placate her, but their relationship is gradually falling apart...","",0,1495,"../assets/c2467dcec174af1f296af973.webp","https://www.mangago.me/read-manga/midnight_gravity/",2505],["Can I Put You On The Spot?","Momono Moto",0,1,1,8.7,59,"4","","",0,1496,"../assets/60326ab46d005dd8cbda181c.webp","https://www.mangago.me/read-manga/can_i_put_you_on_the_spot/",2506],["New Game! Dj - Yasashii Aoba-chan Ga Suki...!?","Ame Usagi (amedama Kon)",1,1,25,8.7,23,"20.30.6","Pairing: Aoba x Hifumi","優しい青葉ちゃんがすき…!?; New Game! dj - I Love the Gentle Aoba-chan...!?",1496,0,"../assets/b8a2dd322b2d6a6c5907cd22.webp","https://www.mangago.me/read-manga/new_game_dj_yasashii_aoba_chan_ga_suki/",2507],["You, As You Are","Fujichika",1,1,1,9.3,381,"21.30.18.2.4.1.5.23","Kaede, a young woman, has given herself a much more masculine haircut. Despite her insistence that it was merely out of her own preference, she still receives some hassle for it. On her way home from work, frustrated, she stumbles upon Yoshino, a battered young woman - and one that seems to have had problems with men...\nA 'girl meets girl' one-shot that gazes upon \"our real selves.\"\nRead You, As You Are on mangago","Arinomanma no Anata • ありのまんまのあなた",0,1497,"../assets/c925dec2b9e645921f199603.webp","https://www.mangago.me/read-manga/you_as_you_are/",2508],["Prince Prince","Aoto Hibiki",1,0,3,8.3,147,"16.2.0.6.29.3","The top female stars of the school are in constant competition. Each has a harem, gets excellent grades, and is beloved by all. How will the supreme Prince be decided? Kaoru may look the part, but she's a reluctant Prince.","",1497,0,"../assets/f341765bdc48751c9590888e.webp","https://www.mangago.me/read-manga/prince_prince/",2509],["Love Live! Dj - Honomaki Morning Kiss","Inuzuka Bowl",1,1,1,8.9,66,"20.2.4.6","Pairing: Honoka x Maki","",2142,1498,"../assets/acc12dc5c3b58eb95eb32d7e.webp","https://www.mangago.me/read-manga/love_live_dj_honomaki_morning_kiss/",2510],["Mousou Envy","Kodama Naoko",1,1,1,8.2,130,"20.6.30","","妄想エンヴィ",1498,0,"","https://www.mangago.me/read-manga/mousou_envy/",2511],["Sketch","Yoshitomi Akihito",1,1,1,8.2,73,"30.2.3.4.5","Rika asks Sae to do a portrait of her, so she can give it to the person she likes. Sae knows that Rika's seeing a sempai. As she works on the picture, she starts to realize that she's in love with Rika.","",0,1499,"../assets/517e18f0881633552e7f382a.webp","https://www.mangago.me/read-manga/sketch/",2512],["Touhou - Alice's Malady (Doujinshi)","Jalapeno-Chips (Circle)",1,1,1,6.7,30,"0.20.19.6","","アリワズラヒ; Touhou dj - Alice's Malady",1499,0,"../assets/a555aad8db7ce99c59ea6368.webp","https://www.mangago.me/read-manga/touhou_alices_malady_doujinshi/",2513],["Moon in the Sand","Jitong Wenhua",0,0,14,9.0,80,"1.12.4.2.6","Born into nobility, Aila unexpectedly forms a pact with Fia, a sealed mummy. One desperately needs power to fuel her ambitions, while the other is consumed by hatred and seeks revenge. And so, a battle of power, vengeance, and love begins.","砂中月",2145,1500,"../assets/707da228c359b159e16789cc.webp","https://www.mangago.me/read-manga/moon_in_the_sand/",2514],["Strike Witches - Piano Concerto (doujinshi)","Pink No Chao",1,1,1,8.4,43,"20.6","","Strike Witches dj - Piano Concerto",1500,0,"../assets/c8c8235b8e29268f19a7cfdd.webp","https://www.mangago.me/read-manga/strike_witches_piano_concerto_doujinshi/",2515],["The princess wants love!","Eun Song",0,0,12,9.5,432,"6.9.1.12","","Wangnyeo-nim eun ♥♥ Hago Sipeo!, 왕녀님은 ♥♥ 하고싶어!",1501,0,"../assets/b4cf3a8009f9632ea8f0b98e.webp","https://www.mangago.me/read-manga/the_princess_wants_love/",2516],["Mahou Shoujo Lyrical Nanoha - The reason why we are in love (Doujinshi)","Astllatte*sorato (Circle)",1,1,1,9.1,9,"20.4.5","","Mahou Shoujo Lyrical Nanoha dj - The reason why we are in love",0,1501,"../assets/b1b7509057a7a9edc82fda04.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_the_reason_why_we_are_in_love_doujinshi/",2517],["Love Live! - Junai Lens (Doujinshi)","Kanbayashi Makoto",1,1,1,8.8,31,"20.3.4","Pairing: Tojo Nozomi x Ayase Eri","Love Live! dj - Gentle Lullaby",0,1502,"../assets/be88bdcafbb9db59b8b0d8bf.webp","https://www.mangago.me/read-manga/love_live_junai_lens_doujinshi/",2518],["Touhou - Cirno to Reimu no One Two Three (Doujinshi)","Honey Sakura (Circle)",0,0,10,9.1,9,"0.20.2.6","What happens when Reimu and Cirno start spending some quality time together?","チルノとれいむのワンツースリー; Touhou dj - Cirno and Reimu’s 1-2-3",1502,0,"../assets/c6c8d38bd0c1a523376c75d4.webp","https://www.mangago.me/read-manga/touhou_cirno_to_reimu_no_one_two_three_doujinshi/",2519],["Princess And The Witch","NAOE Marimo",1,1,1,8.4,64,"30.4","A princess requests a witch to make a love potion. via Baka Updates","",0,1503,"../assets/c10a494e0b34801db81d7891.webp","https://www.mangago.me/read-manga/princess_and_the_witch/",2520],["Triangle Struggle","Kamotama",1,0,6,7.8,36,"0.2.6","","",1503,0,"../assets/75c4b89b9a2658dc7b1260fd.webp","https://www.mangago.me/read-manga/triangle_struggle/",2521],["Until We Become Lovers","Mutou",1,1,1,9.3,153,"30.2.4","","",0,1504,"../assets/a4a2532b2bb1c5aaf3545fa3.webp","https://www.mangago.me/read-manga/until_we_become_lovers/",2522],["Love Live! Dj - Umi-chan Ga President!?","Colette (chocore)",1,1,1,8.6,60,"20.6","Pairing: Kotori x Umi","ラブライブ! dj - 海未ちゃんがプレゼント!?; Love Live! dj - Umi-chan is My Present!?",1504,0,"../assets/632afaf2b2a15f3b71672624.webp","https://www.mangago.me/read-manga/love_live_dj_umi_chan_ga_president/",2523],["Love Live! Dj - Hoo Wo Tsutau Namida Ga Yozora No Hoshi Ni Kawaru Toki.","Cocoa Break, Ooshima Tomo, Sweet Pea",1,1,1,6.5,26,"10.20.6","","Love Live! dj - 頬をつたう涙が夜空の星に変わる時。; Love Live! dj - The Moment the Tears Running Down Your Cheek Turn into Stars in the Night Sky.",1505,0,"","https://www.mangago.me/read-manga/love_live_dj_hoo_wo_tsutau_namida_ga_yozora_no_hoshi_ni_kawaru_toki/",2524],["Touhou - Alice to Marisa no Renai Kyouhon (Doujinshi)","Neko No Sakegoto (Circle)",1,0,2,6.8,5,"20.4","Alice finds a book offering some very bold tips on how to woo her crush. And she’s decided to try them out, much to her health’s detriment.","ありすとまりさと恋愛教本; Touhou dj - Alice to Marisa no Renai Kyouhon; Touhou dj - Marisa Alice and the Textbook of Love",0,1505,"../assets/3fac6142cc9a1e0e8dc5e627.webp","https://www.mangago.me/read-manga/touhou_alice_to_marisa_no_renai_kyouhon_doujinshi/",2525],["In Your Paws","Degree",0,0,5,9.2,48,"6.4.3.5.0","","",2148,1506,"../assets/f581a2031725d72fb0b4131b.webp","https://www.mangago.me/read-manga/in_your_paws/",2526],["Yuruyuri Dj - Bind Me Tight!!","Wildstyle (9so)",1,1,1,7.9,63,"0.20.19.6","Pairing: Ayano x Kyouko","ゆるゆり dj - ばいんどみーたいと!!",1506,0,"../assets/57f16ba7f8db2a9f2a0e5640.webp","https://www.mangago.me/read-manga/yuruyuri_dj_bind_me_tight/",2527],["She, Her, Her, Hers","Otosaki Tsubaki",1,1,1,7.6,111,"10.30.6","Sakuya is shaken up by her parents' divorce and is worried that her relationship won't last forever either. Her lover, whose parents are also divorced, understands her feelings and tries to reassure her.\nFrom the anthology \"Girls Only.\"","",1507,0,"../assets/e6cc3f44dd9ffa4f16aa397a.webp","https://www.mangago.me/read-manga/she_her_her_hers/",2528],["Machigatta Ranobe no Tsukurikata","MATSUBAYASHI Satoru (Story &, Art)",1,0,9,9.0,4,"0.21.4","How to create a light novel #1: Character. This is how Kirino begins her project of writing a light novel. She finds Suzuha standing outside and finds her attractive and asks her if she could be her model for her light novel. Kirino claims that she wishes to receive the rookie award, and top the popularity of the Haruhi light novel series. Suzuha declines, but Kirino refuses to give up and constantly stalks her to obtain as much information as possible about Suzuha. A hilarious comedy of unexpected events and sexual jokes begins here!","Machigatta Light Novel no Tsukurikata",0,1507,"../assets/9308dd9f2e61c3e588ea3ed9.webp","https://www.mangago.me/read-manga/machigatta_ranobe_no_tsukurikata/",2529],["A Person With Top Energy","Kawauchi",1,1,1,8.9,195,"4.6","Artist’s Pixiv Artist’s Twitter","[Sousaku Yuri] Ue ni Tatsu Mono no Aura; 【創作百合】上に立つ者のオーラ",2150,1508,"../assets/9ed15108407437a5e67ac29f.webp","https://www.mangago.me/read-manga/a_person_with_top_energy/",2530],["Yotsubato! Dj - Sleeping Beauty","Konpeitou Koubou (marine)",1,1,1,7.6,37,"20.4.6","Pairing: Asagi x Torako","よつばと! dj - スリーピング・ビューティー",2152,1509,"../assets/91992fe7c0fae3f9df35b68b.webp","https://www.mangago.me/read-manga/yotsubato_dj_sleeping_beauty/",2531],["Panel x Magic","Makitacon",0,0,4,8.8,159,"21.19.0.6","In her first year out of college she finds herself in a predicament! The vacancy she finally found... Was a simple job involving increasing the busts and flattening the stomachs of sex workers!?\n[Author's twitter](https://twitter.com/makitacon)","",1509,0,"../assets/b3dc396e9c7a8246de98ebec.webp","https://www.mangago.me/read-manga/panel_x_magic/",2532],["Remote Control Malfunction: Chill Mode","Kim Junhyuk",0,0,7,9.3,633,"10.1.2.8.6.7","During the humid rainy season, Chaewon’s air conditioner breaks down. While she’s arguing with her landlord in the hallway, a gloomy-looking woman emerges from the apartment next door.\nAfter hearing about Chaewon’s situation, the woman offers to let her stay at her place until the air conditioner is fixed…","리모컨 오작동 : 한기모드",1510,0,"../assets/bc2a713720d018be91910989.webp","https://www.mangago.me/read-manga/remote_control_malfunction_chill_mode/",2533],["Splatoon Dj - Yuri Squids","Colomonyu (eromame)",1,1,1,7.9,18,"20.4","","百合イカ; Splatoon dj - Yuri Ika",0,1510,"../assets/ba2a349a0f5d5cb693214b70.webp","https://www.mangago.me/read-manga/splatoon_dj_yuri_squids/",2534],["Zaiaku Bokujō","Yoi",0,0,17,9.4,337,"6.2.5","Zaiaku Bokuj? (also known as Sin Ranch or Satsubatsu) is an ongoing original web comic and doujinshi series","Sin Ranch; • 罪悪牧場; • さつばつ",1511,0,"../assets/895a57fefd2c4a6939b519c4.webp","https://www.mangago.me/read-manga/zaiaku_bokuj/",2535],["Touhou - Marisa Alice and the Textbook of Love (Doujinshi)","Neko No Sakegoto, Mioｈ　Sazanami",1,1,1,8.8,8,"20.4","Alice finds a book offering some very bold tips on how to woo her crush. And she’s decided to try them out, much to her health’s detriment.","ありすとまりさと恋愛教本",0,1511,"../assets/3fac6142cc9a1e0e8dc5e627.webp","https://www.mangago.me/read-manga/touhou_marisa_alice_and_the_textbook_of_love_doujinshi/",2536],["Fuwafuwa Futashika Yume Mitai","Hakamada Mera",0,0,11,8.8,39,"6.3","","ふわふわ・ふたしか・夢みたい",1512,0,"../assets/6fc1e2b5df408681b37ca98a.webp","https://www.mangago.me/read-manga/fuwafuwa_futashika_yume_mitai/",2537],["Akuma no Riddle - Cycle (Doujinshi)","Pnd",1,1,1,8.6,22,"20.4","Haruki x Isuke doujinshi","Akuma no Riddle dj - Cycle",0,1512,"../assets/a68b9efdbe45417fdc2f87ff.webp","https://www.mangago.me/read-manga/akuma_no_riddle_cycle_doujinshi/",2538],["Bakeneko, will you eat her?","Sumiya Zeniko",0,0,2,9.2,216,"6.4.3.12.22","","",2156,1513,"../assets/8245bd2fad97a70f88ab9c92.webp","https://www.mangago.me/read-manga/bakeneko_will_you_eat_her/",2539],["Cinderella Cosplaytion","Nanatsu Fuji",0,0,12,7.5,67,"0.6","Tsukiko, a woman in her twenties, and Hinata, a mysterious girl, meet through their common hobby of cosplay.\nTsukiko quit cosplaying for unknown reasons, but still attends events to take photos, while Hinata is just entering this world. How will their relationship develop?","シンデレラコスプレイション",1514,0,"../assets/f8a3912eac735c37109be474.webp","https://www.mangago.me/read-manga/cinderella_cosplaytion/",2540],["Harapeko Kopeko Wa Niku To Sumu!","Tidak diketahui",0,0,7,9.2,49,"7.0.4.5","","Harapeko Kopeko wa Niku to Sumu!; 腹ぺここぺ子はニクと棲む！",0,1514,"../assets/3d382a977f9eeaf09287c5df.webp","https://www.mangago.me/read-manga/harapeko_kopeko_wa_niku_to_sumu/",2541],["Touhou - My Heart (Doujinshi)","Cloud Palette, Akanagi Youto",1,0,2,6.9,9,"20.4","Is your typical Alice x Marisa story, Alice suffers because of her troubled feelings, and has to find some courage to confront it.","Touhou dj - My Heart",0,1515,"../assets/0f67b0a1f873e6e62b49cef2.webp","https://www.mangago.me/read-manga/touhou_my_heart_doujinshi/",2542],["Yami To Boushi To Hon No Tabibito","Root",0,0,3,9.3,6,"12.2.4","I have always thought that this normal peaceful everyday life would go on forever.\n---until the day I met with that incident.\nEven if I had a fight with her, everything would be fine if I just apologized.\n---until she was abducted by a huge red dragon","ヤミと帽子と本の旅人; Yamibou",0,1516,"../assets/9a0dda74354cad9d90c290e2.webp","https://www.mangago.me/read-manga/yami_to_boushi_to_hon_no_tabibito/",2543],["Love, Heat Haze, End-of-summer Regrets","Oosawa Yayoi",1,1,1,7.4,134,"30.4.5","","",0,1517,"../assets/4592c3aceb6f650ce4c90187.webp","https://www.mangago.me/read-manga/love_heat_haze_end_of_summer_regrets/",2544],["The Best Ending in the World","Sikasika",0,0,8,9.4,123,"17.6.22","","この世で一番素敵な終わり方; Konoyo de ichiban sutekina owarikata",1517,0,"../assets/36f5761e7d9f72cad99e0de8.webp","https://www.mangago.me/read-manga/the_best_ending_in_the_world/",2545],["define","Itsuki Tsutsui",1,1,1,7.7,186,"4.6.2.20","A oneshot by Itsuki Tsutsui, published in the 2018 February Yurihime","",2160,1518,"../assets/0add07c68cb7d14d5032549c.webp","https://www.mangago.me/read-manga/define_1/",2546],["Sailor Moon dj - Million Kisses","Morinaga Milk",1,1,1,7.6,49,"20.13.6","A sweet story about Haruka and Michiru from the artist of Kisses, Sighs, and Cherry-Blossom Pink.\nThis story was printed in the doujinshi Only You (circle name: Body Talk), as well as in the anthology Colorful Moon 5.","",1518,0,"../assets/46b32779bf48391f6223b43e.webp","https://www.mangago.me/read-manga/sailor_moon_dj_million_kisses/",2547],["Grade School Student Succubus","Ryuugamine Ryuuto",0,0,10,5.7,40,"21.19.8.0.12.5.6.3.22","This is a slightly erotic tale about a succubus attending to a human school.\nHumans and demons have agreed to live in harmony with each other, and the first step towards that goal is allowing succubi children to attend to human schools as some sort of program to study abroad. Of course, the succubi will have to obey the human rules, but humans will also have to adapt to the necessities of their new neighbors, which usually involves spicy things.\nAuthor's Pixiv: https://www.pixiv.net/users/32558948\nAuthor's Fanbox: https://www.fanbox.cc/@ryuugamineryuuto\nAuthor's Twitter: https://twitter.com/YamiryuuZero","succubus shougakusei; サキュバス小学生",1519,0,"../assets/9361bff06253ddd2a3165446.webp","https://www.mangago.me/read-manga/grade_school_student_succubus/",2548],["Futari Dake","Mountain Pukuichi",1,1,1,9.2,35,"30.4","","Just the Two of Us (Mountain Pukuichi)",0,1519,"../assets/67b912c6cd05f956a19475f6.webp","https://www.mangago.me/read-manga/futari_dake/",2549],["Strike Witches Dj - Shinyuu Ijou X Koibito Kyakka","Z-less",1,1,1,8.4,11,"0.20.30.4","Hi hi! This is Yumeko-chan! I used to be with the Fakku translation team, but as they’re on hiatus or something, I was invited to join the Soba team! I actually translated this doujin a little over a year ago, but nobody on Fakku wanted to play editor and by the time someone was interested, a different translation was put up, which…well…hurt. But anyway, Ziggy offered to edit it for me, and so finally I can show this off to the world! I hope you enjoy it! Here is Shinyuu Ijou x Koibito Kyakka (More Than A Friend, Rejected As A Lover), by Z-Less!","Strike Witches - Shinyuu Ijou x Koibito Kyakka",0,1520,"../assets/c97f88d8e829654fbaaaaad0.webp","https://www.mangago.me/read-manga/strike_witches_dj_shinyuu_ijou_x_koibito_kyakka/",2550],["My Little Princess","Hara Yui",1,1,1,8.7,244,"2.3.21.5.6","","私のちいさなお姫さま。; Watashi no Chiisana Ohime-sama",1521,0,"../assets/bc474e838e0874f9845d9887.webp","https://www.mangago.me/read-manga/my_little_princess/",2551],["Senpai And Me","Unknown",1,1,1,7.1,9,"19.30.4","","",0,1521,"../assets/b4dfeaf034c670d7d454f04c.webp","https://www.mangago.me/read-manga/senpai_and_me/",2552],["Elevator Ride in the Morning","Whisky",1,1,1,8.7,565,"6","","早上的電梯; 毎朝のエレベーター",1522,0,"../assets/cbb7e6976f0b6eaadf56069a.webp","https://www.mangago.me/read-manga/elevator_ride_in_the_morning/",2553],["Sayuri-hime 2","Chi-ran, Tsubaki Asu, Hakamada Mera, Morishima Aki",1,0,6,8.1,14,"4","A special mini-edition of Yuri Hime magazine with extremely short one-shots/stories and illustrations by several Yuri Hime and Yuri Hime S regulars (not including Hayashiya Shizuru, unfortunately). This book was sold at a special event and is not available in stores. [B-U M]","Mini Yuri-hime 2",0,1522,"../assets/bdcb8c3803e75609311241ac.webp","https://www.mangago.me/read-manga/sayuri_hime_2/",2554],["Muttsuri Girl to Koisuru Bitch","Dattsun",0,0,3,9.1,161,"6.19.20.2","[url=https://twitter.com/dattsun_ura]Author's Twitter[/url]","A Bitch in Love with a Sullen Girl; むっつりガールと恋するビッチ",1523,0,"../assets/7751718854dccc90e68da46e.webp","https://www.mangago.me/read-manga/muttsuri_girl_to_koisuru_bitch/",2555],["The Last Sunshower in Winter","Morinaga Milk",1,1,1,9.2,76,"20.2.4","","",0,1523,"../assets/818d10fa95879963851068c2.webp","https://www.mangago.me/read-manga/the_last_sunshower_in_winter/",2556],["Finder Goshi no Ano Ko","Kabocha",0,0,8,9.1,84,"6.1.2.3","","",1524,0,"../assets/82805b70bace062c520bf2aa.webp","https://www.mangago.me/read-manga/finder_goshi_no_ano_ko/",2557],["When My Boyfriend Became A She","Ammk",0,1,3,8.5,73,"4.30.2","","Kareshi ga kanojo ni nattara; 彼氏が彼女になったら",0,1524,"../assets/0f1b859143194b8dcbd90e2a.webp","https://www.mangago.me/read-manga/when_my_boyfriend_became_a_she/",2558],["OL x Gyaru","Kaba Yama",1,1,1,7.7,381,"19.20.6.30","","OL x Gyaru; OLとギャル",1525,0,"../assets/ee1735d1c37241c22a94a176.webp","https://www.mangago.me/read-manga/ol_x_gyaru/",2559],["Kantai Collection -KanColle- Tomarigi no Chinjufu","Hiroichi",0,0,6,4.0,1,"12.9.4.22","","艦隊これくしょん -艦これ- 止まり木の鎮守府; Kantai Collection: Tomarigi no Chinjufu; Kantai Collection: Tomarigi no Chinjufu",0,1525,"../assets/11cd6cddda34694ecaacaf63.webp","https://www.mangago.me/read-manga/kantai_collection_kancolle_tomarigi_no_chinjufu/",2560],["Torotoro Himeawase","Nagakura Keiko",0,0,3,8.8,48,"6","","とろとろ・姫あわせ; Toro Toro Himeawase",1526,0,"../assets/ac5fe0709a80fe66f40bd6f7.webp","https://www.mangago.me/read-manga/torotoro_himeawase/",2561],["Kantai Collection -KanColle- secretary fleet girl Nagatsuki Chan (Doujinshi)","Ichimi",0,0,31,0,0,"20.4.5","A daily life of Nagatsuki as secretary ship. each chapter is short, page count also vary.","Kantai Collection -KanColle- dj - Secretary Fleet Girl Nagatsuki Chan; Kantai Collection -KanColle- dj - Secretary Fleet Girl Nagatsuki-chan",0,1526,"../assets/06b7f2b4ab7799cfeba13591.webp","https://www.mangago.me/read-manga/kantai_collection_kancolle_secretary_fleet_girl_nagatsuki_chan_doujinshi/",2562],["Midsummer Beast","Yorita Miyuki",1,1,1,8.9,84,"20.4","","真夏のケダモノ",0,1527,"../assets/f388634651784c25f535c3f1.webp","https://www.mangago.me/read-manga/midsummer_beast/",2563],["Slender Waist","零舒",0,0,7,8.9,64,"7.6.9","??x?? ???????????????????????????????????????????????????? ???????????????????????? ???????????????????????????????????????????????????????????????????……","Xì Yāo; 细腰; Xi Yao",1527,0,"../assets/d13be804f844cdf1a3110c3f.webp","https://www.mangago.me/read-manga/slender_waist/",2564],["Yurika and Sayuri are a Couple","Yatosaki Haru",0,0,2,9.6,152,"6.4.2.5.3","","",2172,1528,"../assets/8b88877319395999d09ec068.webp","https://www.mangago.me/read-manga/yurika_and_sayuri_are_a_couple/",2565],["A Tutor and a Little Sister","Gotou Yuuki",1,1,1,7.6,155,"0.6","","家庭教師と妹ちゃん",1528,0,"../assets/d5f6848f0057ad9f627e2c2b.webp","https://www.mangago.me/read-manga/a_tutor_and_a_little_sister/",2566],["Nagoya, a Business Trip, and a Lovers' Talk","2c=galore",0,1,1,8.7,206,"6.30.2","","Nagoya, Shucchou, Tada no Chiwa., 名古屋、出張、ただの痴話。",1529,0,"../assets/c4f6b1371b452c16edce042a.webp","https://www.mangago.me/read-manga/nagoya_a_business_trip_and_a_lovers_talk/",2567],["Don't Say","Santo",1,1,1,6.8,23,"30.3.4","This story is about the two-person broadcasting club at a girls' school.","Не говори",0,1529,"../assets/378021def1f9d74a83658bf2.webp","https://www.mangago.me/read-manga/don_t_say/",2568],["Mahiro-chan's Secret","Amemikuro",1,1,1,8.8,238,"4.1.30.2.3.5","We know Victoria's secret... But do we know Mahiro-chan's ?","",0,1530,"../assets/75ce4060835f6c9a0c4fd3be.webp","https://www.mangago.me/read-manga/mahiro_chan_s_secret/",2569],["Love Live! Dj - Iya Ja Nai Kedo","Majihima (bocha)",1,1,1,8.6,65,"20.6","Pairing: Rin x Maki","ラブライブ! dj - 嫌じゃないけど; Love Live! dj - I'm Not Saying I'm Not Into It, But",1530,0,"../assets/dedb60942039ad68f0a93ddf.webp","https://www.mangago.me/read-manga/love_live_dj_iya_ja_nai_kedo/",2570],["Harp and Poetry Under the Aurora","Okumiao_",0,0,4,9.3,58,"16.7.2.4.12","In the north of the continent, there lies a snow-covered country dubbed the 'Snow Kingdom'. When a nomadic hunter girl first enters this land, she feels an unprecedented warmth, and even encounters a beautiful woman...","Harp and Poem Under the Aurora",0,1531,"../assets/da7128ba152756d41cd843e5.webp","https://www.mangago.me/read-manga/harp_and_poetry_under_the_aurora/",2571],["Let's Reconcile With Lily Maria","Miyami Oomiya",1,0,10,7.7,29,"22.0.6","No Description.","リリィマリアと和解せよ",1531,0,"../assets/459025b51c2c6b91fa2b656b.webp","https://www.mangago.me/read-manga/let_s_reconcile_with_lily_maria/",2572],["Otome x Chigiri","Satou Kenetsu",0,0,3,8.2,77,"17.0.19.29.3.6","Seigakukan is a school where students come to match their skills in ferocious duels! There is only one iron clad rule: if you lose, you're honor bound to obey the winner until you win back your freedom. Chigiri Futaba is obsessed with avenging her dishonored family, but to do that she has to beat Zawa Kaguya, the student council president, in a sword fight. The problem is that Kaguya is the school's supreme swordswoman -- and she's already added Futaba to her harem of conquests.","乙女とちぎり",1532,0,"../assets/276316f9c9fa5e2169e6b0c5.webp","https://www.mangago.me/read-manga/otome_x_chigiri/",2573],["Ama + Devi","Homuraya Pleiades (homura Subaru)",1,1,1,9.1,49,"19.4.22","","あま+でび",0,1532,"../assets/0b6e45ff7d857eae859415e7.webp","https://www.mangago.me/read-manga/ama_devi/",2574],["The Four Best People in the World","Kobayashi Kina",1,1,1,8.6,192,"0.4.15","Haru goes on a double date with childhood friend Natsuki.","世界一の四人",0,1533,"../assets/8fb912ce241851fecc43f3d7.webp","https://www.mangago.me/read-manga/the_four_best_people_in_the_world/",2575],["Wednesday, June 14, Am 11:00 (Aikatsu!)","Noripachi",1,1,1,7.2,89,"20.6","","(Heart ga Tokechau!?); (ハートが溶けちゃう!?)  Wednesday/June/14/Am:11:00 (アイカツ!)",1534,0,"../assets/43ff460b03e533a0b9c37531.webp","https://www.mangago.me/read-manga/wednesday_june_14_am_11_00_aikatsu/",2576],["Hearing The Sound Of Bells","Kurata Uso",1,1,1,8.8,44,"30.4.5","Hirose Tomoko, a music conservatory student, never found the time to forge new friendships because of how dedicated and hardworking she was as a flute player. Then again, she was never a social bee like her active friend and fellow student-flute player, Okamoto Hiromi. Will Okamoto-san be able to convince Tomo-chin of her sincerest intentions or will Tomo-chin spend another Christmas alone with her flute?\nSummary Edited by Egio","",0,1534,"../assets/0284242a3c3c9ccb174fab41.webp","https://www.mangago.me/read-manga/hearing_the_sound_of_bells/",2577],["Momo To Botan To Yuri No Hana","Mitsuboshi Megane",1,0,5,8.7,33,"0.2.21.4","In a certain town there is a slightly odd maid café named Sasanqua. The most popular maid in the shop, Botan, has just received a love confession from the new girl, Momo, and can't help but have Momo on her mind. W-w-w-w-what if this is love!? E-even though we're both girls!? Why am I having these feelings!? This is a clashing-style maid café love (?) comedy.","桃と牡丹と百合の花; 桃子 牡丹 百合花; Momo, Botan & Lily Blossoms; Momo, Botan and Lily Blossoms",0,1535,"../assets/87557f3d16879966af81cdfc.webp","https://www.mangago.me/read-manga/momo_to_botan_to_yuri_no_hana/",2578],["Earpicks","Mato (mozu Hayanie)",0,1,1,8.6,257,"6.0.2.3.5","","みみかきすと",1536,0,"../assets/d876365ecbb6fc9003e48f19.webp","https://www.mangago.me/read-manga/earpicks/",2579],["Love Sign (katakura Ako)","Katakura Ako",1,1,1,8.4,96,"30.4","","ラブサイン",0,1536,"../assets/625f68a6241f1539913717ee.webp","https://www.mangago.me/read-manga/love_sign_katakura_ako/",2580],["Uta no Uta","Tidak diketahui",0,0,8,8.9,28,"3.4","","A Song of Singing; うたかたのうた; A Song Of Singing",0,1537,"../assets/29ba5608820093b4d5844d5f.webp","https://www.mangago.me/read-manga/uta_no_uta/",2581],["2 Misfits","Wakamura Maiko",1,1,1,8.6,213,"6.3","Asahi, a \"lone wolf\" comes to the rescue of the timid and asocial Fujinami...","はみだしたふたり",1538,0,"../assets/7b4497e5b1e717667b1cd57d.webp","https://www.mangago.me/read-manga/2_misfits/",2582],["Friends","Kamei Juri",1,1,1,7.5,30,"0.3.4","The 11th oneshot in Yuri Tengoku Anthology.\n[From from Lililicious]:\n\"Friends\" is the story of two particular girls who become friends, one of whom just happens to be the Board Chairman of their school.","不单纯友情",0,1538,"../assets/8f57cab31f65dec8fce5808e.webp","https://www.mangago.me/read-manga/friends/",2583],["Rapunzel","Komoda",1,1,1,6.8,125,"1.2.4.6","","",2181,1539,"../assets/412f68e37bba9c5136b30a3a.webp","https://www.mangago.me/read-manga/rapunzel/",2584],["No One Will Be Rewarded","Yogentei",0,1,1,8.2,97,"4.6.1.2.3","[url=https://www.pixiv.net/member.php?id=10259775][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/6th_manager0211][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","誰も報われない話",2187,1540,"../assets/02493b3da6c3ee8597a96aab.webp","https://www.mangago.me/read-manga/no_one_will_be_rewarded/",2585],["Arknights: Stories of Infected - Blacksteel","Hypergryph",1,0,10,9.1,48,"27.0.6","The story of Operator Franka, Liskarm, Vanilla, and Jessica before and after they came to Rhodes Island.","",1540,0,"../assets/76c4e2733caacdb284278b61.webp","https://www.mangago.me/read-manga/arknights_stories_of_infected_blacksteel/",2586],["Geinou Katsudou wa Yuri Ecchi no Ato de","Chorimokki",0,0,2,8.2,77,"6.3","","芸能活動は百合えっちの後で; Entertainment Comes After the Yuri Sex",1541,0,"../assets/35d64dacdc696e7e8a19a681.webp","https://www.mangago.me/read-manga/geinou_katsudou_wa_yuri_ecchi_no_ato_de/",2587],["Wishing On A Star","Himawari Souya",1,1,1,8.0,40,"30.4.25","[From Lililicious]:\nIn Wishing on a Star, two friends deal with grief.","",0,1541,"../assets/7d7015338fb6b9f2aee5bd19.webp","https://www.mangago.me/read-manga/wishing_on_a_star/",2588],["Deep (takemiya Jin)","Takemiya Jin",1,1,1,8.4,61,"30.2.3.4.6","","",2188,1542,"../assets/ed2a43229704dc43364494a7.webp","https://www.mangago.me/read-manga/deep_takemiya_jin/",2589],["Snap decision","Kanarashi, Seta Seta",0,1,1,9.1,155,"20.2.6","Prequel of the Kanarashi story can be found on Rouge.","",1542,0,"../assets/a8f1aedd2e6bfcc23fb9f480.webp","https://www.mangago.me/read-manga/snap_decision/",2590],["Listening To Your Voice, Your Heart","Sahari",1,1,1,7.9,56,"30.6","","",1543,0,"../assets/55cdd8f831eaf19684369b3f.webp","https://www.mangago.me/read-manga/listening_to_your_voice_your_heart/",2591],["LOVE YOU MORE","Fannmoa",0,0,3,4.2,12,"7.14.16.1.2.3.4.5","A girl suddenly falls in love with her older brother's twin friend. She has been captivated since their first meeting. Even on their third meeting, the girl confessed her feelings to the guy.","Fannmoa",0,1543,"../assets/a9eb7a89f62085c46cf7f0b2.webp","https://www.mangago.me/read-manga/love_you_more/",2592],["The Story of The Princess and The Little Mermaid","Murasakino",1,1,1,8.7,990,"12.2.25.6","","Tale of a Princess and the Little Mermaid; お妃様と人魚姫のお話",1544,0,"../assets/f6fdbd320cb1eb3af9afed1a.webp","https://www.mangago.me/read-manga/the_story_of_the_princess_and_the_little_mermaid/",2593],["A restless girl and a restless girl","Sasuke",0,0,2,9.2,108,"4","","冷静不下来的少女和想冷静的少女; 落ち着かない少女と落ち着きたい少女",0,1544,"../assets/8d9b25b253b956c2648bdb66.webp","https://www.mangago.me/read-manga/a_restless_girl_and_a_restless_girl/",2594],["She Is a Dragon","Genghe",0,0,31,8.6,46,"1.12.6.4","Urban monster hunter and Her Dog, sorry I mean, Her Dragon.\nA slightly unhinged Chinese urban fantasy adventure. A half-hearted project the author painstakingly “developed” over two weeks (?)\nThe parts that the readers think the author is slacking off on… the author is, in fact, absolutely slacking off on…","她是龍; Tā shì lóng",2193,1545,"../assets/792829180c141d849614d238.webp","https://www.mangago.me/read-manga/she_is_a_dragon/",2595],["Love Live! Dj - Bitterxsweetxbirthday","Karuha",1,1,1,9.3,73,"20.6","Maki x Nico","",1545,0,"../assets/f12b60ff55c3184d2728d47e.webp","https://www.mangago.me/read-manga/love_live_dj_bitterxsweetxbirthday/",2596],["Perverted Professor and Android","Neji",0,0,3,9.3,115,"6.4.5.0","","",2194,1546,"../assets/06b76c3a538c63c087cfa385.webp","https://www.mangago.me/read-manga/perverted_professor_and_android/",2597],["BanG Dream! dj: Secret Stairs","Kitamuratooru",1,1,1,9.0,104,"20.6.30","Kasumi can’t help but want to be close to Arisa. To keep it out of sight from everyone, Kasumi proposes that she can hug Arisa in the empty stairwell between classes. Arisa reluctantly agrees...and realizes her growing feelings.","스테어스",1546,0,"../assets/07bae7d65de079e16ce5b3f0.webp","https://www.mangago.me/read-manga/bang_dream_dj_secret_stairs/",2598],["Gonna have some fun with a gyaru","Tidak diketahui",0,1,1,4.8,33,"7.0.19.3.4.5","","ギャルとイイコトしちゃう アンソロジーコミック; Gyaru to ii koto shichau",0,1547,"../assets/7813843b81d987667d8fb197.webp","https://www.mangago.me/read-manga/gonna_have_some_fun_with_a_gyaru/",2599],["Blue Drop - Tenshi no Itazura","YOSHITOMI Akihito",1,0,3,7.4,26,"1.27.21.6","The manga consists mainly of one-shot stories describing the struggles of human society with the Arume, a race of all female aliens who conqureed Earth in the early 21st century, in charge. This story takes place 18 years after the Arume invasion begins.\nBlue Drop (Sequel)\nBlue Drop - Maiorita Tenshi (Prequel)\nBlue Drop - Tenshi no Bokura (Prequel)","Blue Drop ~Angel's Trick~,Blue Drop ~Tenshi no Itazura~,",1547,0,"../assets/b819a64490b5d0f464b62054.webp","https://www.mangago.me/read-manga/blue_drop_tenshi_no_itazura/",2600],["Hibike! Euphonium - MY STAPLE FOOD IS LOVE (Rubicon) (Doujinshi)","Mush, Nikomi Omurice (circle)",0,1,3,8.8,52,"4.20.30","","(COMIC1☆13) MY STAPLE FOOD IS LOVE (Rubicon) (響け!ユーフォニアム)",0,1548,"../assets/801f8f15dc3a18c303830d5a.webp","https://www.mangago.me/read-manga/hibike_euphonium_my_staple_food_is_love_rubicon_doujinshi/",2601],["The Idolm@ster Dj - Summer Neko Rock Festival","Rayroh (suzuse)",1,1,1,7.7,46,"20.6","Pairing: Miku x Riina","サマーネコロックフェスティバル; The Idolm@ster dj - Cat Rock Summer",1548,0,"../assets/0c8b3894aecb3c8fefde0b6a.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_summer_neko_rock_festival/",2602],["A Gap Of 28 Centimetres","Yatosaki Haru",1,0,2,9.1,146,"6.4.3.2","","",2195,1549,"../assets/e27a76389e9a4fa60a4503bc.webp","https://www.mangago.me/read-manga/a_gap_of_28_centimetres/",2603],["Hibike! Euphonium - Asuka-senpai to Kaori-senpai no Hyaku Gappon desu (Doujinshi)","Bird Forest (circle), Fukuroumori",1,1,1,8.3,119,"20.30.6","","(C93) あすか先輩と香織先輩の百合本です (響け! ユーフォニアム); Hibike! Euphonium - Poisoning the Sweet Apple",1549,0,"../assets/22b80c1a196e365c7ef12235.webp","https://www.mangago.me/read-manga/hibike_euphonium_asuka_senpai_to_kaori_senpai_no_hyaku_gappon_desu_doujinshi/",2604],["That girl is too much","Shiomi Naru",1,0,7,8.8,168,"2.6.3.5","","",1550,0,"../assets/79d6178933507557b20d1895.webp","https://www.mangago.me/read-manga/that_girl_is_too_much/",2605],["Gooddes Of Jealousy","Ice/grass, Sunny, Xiaotuan, Dreamers Club",0,0,4,9.3,57,"7.16.4.1","","Gooddes Of Jealousy; 嫉妒女神; Dewi Kecemburuan; 질투의 여신",0,1550,"../assets/8f26e14be5df3d92774c9a25.webp","https://www.mangago.me/read-manga/gooddes_of_jealousy/",2606],["GAE GAE","Bottle Comics",1,1,1,7.4,59,"30.0.1.5.6.3","","แกๆ",1551,0,"../assets/5f0b6b9e1e6b3f9115e93365.webp","https://www.mangago.me/read-manga/gae_gae/",2607],["Mahou Shoujo Madoka Magica Dj - Kamiguse No Aru Kanojo","Burakuradou (takeshisu)",1,1,1,7.9,26,"20.4","Pairing: Kyouko x Mami","魔法少女まどか☆マギカ dj - 噛み癖のある彼女",0,1551,"../assets/5097f5e69133bc3b6d4f0973.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_kamiguse_no_aru_kanojo/",2608],["We have come to conduct an inspection","민국23",0,0,7,9.2,446,"6.8.2.7","","단속하러 왔습니다",1552,0,"../assets/67d59ccae6fa9ebcafeefcd3.webp","https://www.mangago.me/read-manga/we_have_come_to_conduct_an_inspection/",2609],["A High School Girl Who Admires the Onee-san She Sees On the Train Every Morning","Mizuno Hacchi",1,1,1,9.2,108,"30.4","","",0,1552,"../assets/4b86c833637ab2768b7ed9bf.webp","https://www.mangago.me/read-manga/a_high_school_girl_who_admires_the_onee_san_she_sees_on_the_train_every_morning/",2610],["Akuma No Riddle Dj - You're Cute","Umekichi",1,1,1,7.6,106,"19.2.6.20","Chitaru x Hitsugi","",1553,0,"../assets/353f92dfde8a421383710f40.webp","https://www.mangago.me/read-manga/akuma_no_riddle_dj_you_re_cute/",2611],["Gedou o ◯rosu Series","Zurikishi",1,0,2,9.1,37,"19.2.4.20.12","A compilation of Zurikishi's Heretic Slayer Knight oneshots:\n1.) Yuri no Aida ni Hasamaru Gedou o ?rosu Kishi / The Knight Who M*rders Yuri Ruiners\n- A story about a knight who slays fuckboy heretics that get in the way of yuri.\n2.) Gedou YariCir o ?rosu Kishi / The Knight who M*rders Fuckboy Heretics\n- A story about a knight who slays fuckboy heretic members of college fuck clubs that try to rape women.\n3.) Gedou NTR Otoko o ?rosu Kishi / The NTR Man Slayer Knight\n4.) Gedou NTR Otoko o ?rosu Kishi 2 / The NTR Man Slayer Knight 2\n- Stories about a knight who slays heretics that try to commit NTR and rape.\nRead Gedou o ?rosu Series on mangago","Heretic Slayer Knight Series; The Knight Who M*rders Yuri Ruiners; The Knight who M*rders Fuckboy Heretics; The NTR Man Slayer Knight",0,1553,"../assets/974c2cf1778e7cd96f22181d.webp","https://www.mangago.me/read-manga/gedou_o_rosu_series/",2612],["Lily Triangle","Tsunamino Yuu",0,0,19,8.8,90,"6.0.2","One wants to worship! One wants to protect! The other wants to be looked down on! It's a Love Triangle Yuri Comedy!!","リリィ・トライアングル",1554,0,"../assets/768c4e5a0151c483c507eb43.webp","https://www.mangago.me/read-manga/lily_triangle/",2613],["Oosaki-san to Komori-san","INUYAMA Amu",0,0,116,8.9,51,"0.2.4.5","From Kadokawa:\nA pure love story between two people with a 50cm height difference and mismatched appearances and personalities. The new part-timer is a child? Osaki-san is tall and has a poker face, making her seem intimidating at first glance, but she&039;s actually shy and kind. The new employee who comes to Osaki-san&039;s workplace is Komori-san, who is only 147cm tall and very friendly. These two, who are complete opposites in appearance and personality, find themselves drawn to each other. Osaki-san is clumsy and a crybaby, yet a go-getter, and Komori-san is oblivious, laid-back, and a gentle, introverted type. What will become of the love between these two, who are complete opposites and have a 50cm height difference? This is the first installment of a hilarious and heartwarming survival-of-the-fittest (?) romantic comedy about these two quirky girls.","Oosakisan to Komorisan大崎さんと小森さん",0,1554,"../assets/dcd2a2d4f08145bfb9ae366e.webp","https://www.mangago.me/read-manga/oosaki_san_to_komori_san/",2614],["Lily System","Yoshitomi Akihito",0,0,21,9.2,110,"21.27.2.6.23","Two high school girls discover a shabby machine in the back of a barn and it leads them to a strange world.","",1555,0,"../assets/83b36c6f830cedc122427032.webp","https://www.mangago.me/read-manga/lily_system/",2615],["Pure Shadow","Onozuka Kahori",1,1,1,7.8,52,"14.4","[From Lililicious]:\nPure Shadow is a darker story about two girls who consider double suicide together","",0,1555,"../assets/5fc4f18fecb4f9a16494fe3a.webp","https://www.mangago.me/read-manga/pure_shadow/",2616],["The Film Queen Has Gained Three Catties a Week","Manhe Workshop",0,0,29,9.6,77,"0.1.12.2.4.6.7","Renowned beauty chef Gu Yaoxi is involved in a car accident and transmigrates into another world—into the body of another Gu Yaoxi.\nAfter waking up, she learns from a system that her mission is to repair her shattered marriage with the famous actress Bai Manqiu. If she fails, she will die.\nTo stay alive, Gu Yaoxi decides to first win Bai Manqiu over through her cooking. But she never expected that she would not only capture Bai Manqiu’s stomach—she would end up giving her own heart away as well~","Ying Hou Yizhou Pang San Jin; 影后一周胖三斤",2203,1556,"../assets/64772bee767dc83721c0b3da.webp","https://www.mangago.me/read-manga/the_film_queen_has_gained_three_catties_a_week/",2617],["Ninja Woman and Princess","Nagori Yu",0,0,2,9.4,322,"19.9.6","","",1556,0,"../assets/47ff85a8e5e67c8f2211f803.webp","https://www.mangago.me/read-manga/ninja_woman_and_princess/",2618],["The Conditions of Paradise - Azure Dreams","Morishima Akiko",1,0,7,8.5,48,"1.2.5.6","...","",1557,0,"../assets/06924ed463f4d9649a446484.webp","https://www.mangago.me/read-manga/the_conditions_of_paradise_azure_dreams/",2619],["Kantai Collection -KanColle- - Kimi no Tonari no Hanashi (Doujinshi)","Alohanickel, Deco",1,1,1,7.1,15,"20.1.9.4","","(C88) 君の隣の話 (艦隊これくしょん -艦これ-)",0,1557,"../assets/8cc774e08e466941124287be.webp","https://www.mangago.me/read-manga/kantai_collection_kancolle_kimi_no_tonari_no_hanashi_doujinshi/",2620],["Candy Hatsukoi","SUZUKI Yufuko",1,1,1,7.7,61,"30.4","A short web supplement for the series Candy, set during the timeskip of the last chapter and dealing with Tama's unrequited love.","",0,1558,"../assets/8b5cb2834e5466a46ff10107.webp","https://www.mangago.me/read-manga/candy_hatsukoi/",2621],["Mahou Shoujo Lyrical Nanoha - Sleep My Dear (Doujinshi)","Kohagura (circle)",1,1,1,8.7,34,"20.3.6","","Magical Girl Lyrical Nanoha - Sleep My Dear; Mahou Shoujo Lyrical Nanoha dj - Sleep My Dear",1558,0,"../assets/dc26e854950cb18a125f2eac.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_sleep_my_dear_doujinshi/",2622]];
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
