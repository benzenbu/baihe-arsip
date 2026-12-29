import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 3 · Rak 22";
const SUMMARY = "Rak 22 (Season 3): Manga #2.899–#3.036 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 3 · Rak 22";
const SUB = "Season 3 · Manga #2.899–#3.036 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s3","title":"← Season 3 · Rak 17–24","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/52f5afa1-1c77-4245-8431-9c5de475cb35","current":false},{"key":"m17","title":"Rak 17","sub":"#2.209–#2.346 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5d7462ca-9ee4-4235-a92d-47049e2b0456","current":false},{"key":"m18","title":"Rak 18","sub":"#2.347–#2.484 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/2cd825c7-2fb7-4957-bab3-fc34483c49e2","current":false},{"key":"m19","title":"Rak 19","sub":"#2.485–#2.622 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9771398b-4fae-42ef-9686-1f9fb00209a2","current":false},{"key":"m20","title":"Rak 20","sub":"#2.623–#2.760 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/72ef1c39-189b-4d75-b2f3-e7ea6a5a8042","current":false},{"key":"m21","title":"Rak 21","sub":"#2.761–#2.898 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3ea137c6-b80a-4a42-9a45-73afb4039d82","current":false},{"key":"m22","title":"Rak 22","sub":"#2.899–#3.036 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4798ca5b-e3dc-44c7-89cb-ee36eefdd933","current":true},{"key":"m23","title":"Rak 23","sub":"#3.037–#3.174 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c2d436f6-4201-4b26-9eed-3a9ce8a41c19","current":false},{"key":"m24","title":"Rak 24","sub":"#3.175–#3.312 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c13e1de2-90a1-4826-b0aa-d97913d174ef","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["PON PON PON!","Emily",0,1,1,8.3,59,"4.3.5","Published in Comic Cune","",0,1719,"../assets/dacda2bb96b088a607128d87.webp","https://www.mangago.me/read-manga/pon_pon_pon/",2899],["My Childhood Friend Is Back","Mulhoe",0,0,5,9.0,405,"10.7.6.1.2","After ten years apart, Kangeun’s obsessive childhood friend Narae suddenly returns to stay with her. Kangeun wants her gone, but Narae’s lingering fixation soon becomes impossible to ignore.","소꿉친구가 나타났다",1720,0,"../assets/57a277134c76d685d7886194.webp","https://www.mangago.me/read-manga/my_childhood_friend_is_back/",2900],["Silent Snow","Sumire",0,1,1,9.1,48,"4.30.2","One shot from yuri hime","Snow Talk; スノウトーク",0,1720,"../assets/bd0a4871d4f268035c467efb.webp","https://www.mangago.me/read-manga/silent_snow/",2901],["Lemonade (Poly Yuri Anthology)","Utatane Yuu",0,1,1,8.7,55,"6.4.20.5","The tagline was \"Sweet and happy love stories","複数人交際百合アンソロジー レモネード; Fukusuunin Kousai Yuri Anthology Lemonade; Lemonade (Polyamory Yuri Anthology); Multi-person Relationship - Lemonade Yuri Anthology",2362,1721,"../assets/857dfccc625126cf21e69fc5.webp","https://www.mangago.me/read-manga/lemonade_poly_yuri_anthology/",2902],["Selfish Girlfriends","Tamifuru",1,1,1,8.1,125,"0.19.20.6.10.30","Sequel to “So, You Wanna Go Out, Or?” Inuzuka Miwa and Endou Saeko are two girls going out with each other. These are some mini-stories revolving around their relationship, including having disagreements where to have dates and their active sex life.","",1721,0,"../assets/fc6906bea20a3bc58aaade94.webp","https://www.mangago.me/read-manga/selfish_girlfriends/",2903],["Heart No Okurimono","20twenty (match)",0,0,3,9.3,82,"6","","ハートのおくりもの; Heart Gifts",1722,0,"../assets/3866ec04744b7f469dd304bc.webp","https://www.mangago.me/read-manga/heart_no_okurimono/",2904],["Motokano ni Gensou wo Idaku na Baka: Nishizawa 5mm Tanpenshuu","Nishizawa 5mm",0,0,2,9.3,40,"2.0.4","1-2. Motokano ni Gensou wo Idaku na Baka\n3-4. Tanin no Sex wo Souzou suruna\n5-6. Otaku ? Kimo ???\n7. Kareshi ga Iru Onnanoko to Tsukiau Houhou\n8. Konna Toki no Tame ni\n9. Kore dakara Kawaii Onna wa\n10. Karui ka Omoi ka\n11. Dame ni Shitekoyou to Suru Nenshuu 5-bai Kanojo to Dame ni Naritakunai Kaji Zenpan Tokui Shachiku Otoko\n12. Ienai, Valentine Day\n13. Anata no Chinchin Kashite Kudasai\nRead Motokano ni Gensou wo Idaku na Baka: Nishizawa 5mm Tanpenshuu on mangago","",0,1722,"../assets/d69db29c99e389639dac699f.webp","https://www.mangago.me/read-manga/motokano_ni_gensou_wo_idaku_na_baka_nishizawa_5mm_tanpenshuu/",2905],["A Happy Lie","Betock",1,1,2,8.1,100,"4.6","","Shiawase Na Uso; 幸せな嘘",2363,1723,"../assets/989a6c3fe20b4d54f0fd0621.webp","https://www.mangago.me/read-manga/a_happy_lie/",2906],["Love Live! - Happy Wedding Vacation (doujinshi)","Ooshima Tomo & Sweet Pea",1,1,1,9.3,40,"20.2.6","","",1723,0,"../assets/c3252733b509a89fb9d61da7.webp","https://www.mangago.me/read-manga/love_live_happy_wedding_vacation_doujinshi/",2907],["Cooking In Summer","Hato",0,0,4,9.1,106,"4","","여름에 요리를 하는 건",0,1724,"../assets/5857eed9680c0b8464059f57.webp","https://www.mangago.me/read-manga/cooking_in_summer/",2908],["My Odile","ISOYA Yuki",1,1,1,7.9,49,"4.6","","さようならむつきちゃん; My Odile; Sayounara Mutsuki chan",2366,1725,"../assets/952d421563bef6d9fa433c9e.webp","https://www.mangago.me/read-manga/my_odile/",2909],["Cousins","Kitao Taki",1,1,1,8.6,76,"30.6","","",1725,0,"../assets/8b6ecefb0833c2ad2da01966.webp","https://www.mangago.me/read-manga/cousins/",2910],["Honkai Impact 3rd - Violet Sea Story","Tidak diketahui",0,0,11,9.2,26,"17.11.12.27.22.25.6","In the distant red snow fields of war torn Siberia, the child soldier, Silver Wolf Bronya, gets adopted by the Cocolia Orphanage. A fateful meeting with Seele would set the stage for tragic events ahead.. Explore the origins behind Bronya’s mysterious past and her connection to Bunny 19C!\nA Manhua adaptation based of the popular smartphone game Honkai 3rd launched by miHoYo\n(Timeline : Three Years Prior of #Book 1001)","Honkai Impact 3Rd – Violet Sea Story; Honkai Impact 3 - Violet Sea Tales (Book 1004); 崩坏3rd - 绀海篇",1726,0,"../assets/ae161a4a6e04a5b907f1ad2b.webp","https://www.mangago.me/read-manga/honkai_impact_3rd_violet_sea_story/",2911],["In My Silence","Madae, Geomdung",0,0,29,8.4,16,"1.18.2.3.4.5.7","Mistakes can be corrected later, but misunderstandings may never be resolved. A friend from the past that I ran into on SNS by chance. A relationship that was really close, but ended irreversibly due to a huge misunderstanding. But I, never said anything like that. But I? Couldn?t say anything.","나의 침묵에",0,1726,"../assets/93fe3279016b269db0d24bb8.webp","https://www.mangago.me/read-manga/in_my_silence/",2912],["Omae ga Shinu Kara Nemurenai","U-temo",1,1,1,8.2,64,"4.30.2.5","A oneshot by U-temo.","お前が死ぬから眠れない",0,1727,"../assets/6dd8244666456b623b992dd4.webp","https://www.mangago.me/read-manga/omae_ga_shinu_kara_nemurenai/",2913],["Otaku Kimo","Nishizawa 5miri",0,1,1,9.1,211,"6.30","Source : https://twitter.com/wanwangomigomi/status/1203964079108317185\nAuthor's Twitter : https://twitter.com/wanwangomigomi","Gross Nerd; オタク❤️キモ❤️❤️❤️",1728,0,"../assets/356793337aed0f2eed43898d.webp","https://www.mangago.me/read-manga/otaku_kimo/",2914],["Heiwa na yuri  series","Almond",0,1,4,9.0,37,"30.4","a series that summarizes the one-shots yuri manga with zero deppressing element","a soothing yuri manga series",0,1728,"../assets/82e4f6af72113828343d1a09.webp","https://www.mangago.me/read-manga/heiwa_na_yuri_manga_series/",2915],["My Little Red Riding Hood","Kawai Roh",1,1,1,8.7,144,"30.3.2.4","","",0,1729,"../assets/b1aabc1c0c68929b7a580a41.webp","https://www.mangago.me/read-manga/my_little_red_riding_hood/",2916],["Rooftop (rov)","Rov",1,1,1,6.2,46,"30.6","Hot girl-on-girl bullying.","",1729,0,"../assets/26c268dc759d5e147a8ae791.webp","https://www.mangago.me/read-manga/rooftop_rov/",2917],["Nani fujiyuu naku kurasu majo no ikenie","K_daniel",0,1,1,8.9,97,"4.6.12.2","Near the western forest, there is a village that is on the verge of disappearing, in the forest there is a witch who eats humans, if they give her human sacrifices any wish will come true, Mian is sent as a sacrifice but apparently, the witch does not wants to eat it ...","The sacrifice for a witch who lives without inconvenience; 何不自由なく暮らす魔女の生贄",2372,1730,"../assets/86853e6d82a92143f3fee637.webp","https://www.mangago.me/read-manga/nani_fujiyuu_naku_kurasu_majo_no_ikenie/",2918],["The Duke's Daughter's Mission To Seduce The Demon King","Ringo Ame Third",0,0,9,9.2,190,"21.26.6.19.17.0.12.2","Five demons launched a war against humanity, destroying more than half of its lands. Among them, the Demon King, who has killed more humans than any other, and a duke's daughter enter into a political marriage, bringing the war to a temporary ceasefire. Cecilia, the duke's daughter, sets out to win over and ensnare the Demon King, hoping to prevent the extinction of humanity. However, the Demon King is hiding a major secret...?","Koushaku Reijou no Kouraku Mission - Maou to no Seiryaku Kekkon ga, Jinrui Saigo no Kirifuda desu!... tte, Maou ga Onnanoko no Baai wa Dou sureba Ii no desu ka!?; The Duke's Daughter's Mission to Seduce the Demon King, Humanity's Final Gambit: A Political Marriage with the Demon King! ...Hang On, But What am I Supposed to Do If the Demon King is a Girl!?; 公爵令嬢の籠絡ミッション～魔王との政略結婚が、人類最後の切り札です！…って、魔王が女の子の場合はどうすればいいのですか！？～",1730,0,"../assets/9820ccec55fec359e3cac8ba.webp","https://www.mangago.me/read-manga/the_duke_s_daughter_s_mission_to_seduce_the_demon_king/",2919],["My Best Friend Has Excitement Deficiency Syndrome","Kawauchi",1,1,1,8.6,151,"4.6.30.2","[b]Links: [/b]\n[url=https://www.pixiv.net/en/users/8384271][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/kawauchi05][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Shinyuu ga Tokimeki Ketsuboushou ni Natta; 親友がときめき欠乏症になった",2373,1731,"../assets/c4640dc6df09761c153c2867.webp","https://www.mangago.me/read-manga/my_best_friend_has_excitement_deficiency_syndrome/",2920],["Otomeiro Stay Tune","Fujieda Miyabi",1,0,4,8.1,17,"1.6","Two radio hosts finish their second show and are getting ready to head home. However, one has a different idea...","Otome-iro Stay Tune; Stay Tune",1731,0,"../assets/0bcabd485c47329d06b3bd0e.webp","https://www.mangago.me/read-manga/otomeiro_stay_tune/",2921],["Touhou Project Dj - Perfume","Uro",1,1,1,7.7,65,"20.6","","",1732,0,"../assets/8f233b706e19e8b789f35082.webp","https://www.mangago.me/read-manga/touhou_project_dj_perfume/",2922],["Spiderweb","Takahashi Mako",1,1,2,6.8,24,"1.30.4","It's about a girl's inability to stop loving another girl.","スズラン手帖; A Drop of Ocean; A Water Balloon, a Goldfish, and Ramune; Footprints in the Snow; Living-Room Flower; Spiderweb; Strawberry Strawberry Strawberry; Untitled (TAKAHASHI Mako)",0,1732,"../assets/c215c77fe26269567e05d3cc.webp","https://www.mangago.me/read-manga/spiderweb/",2923],["Love Live! Dj - Taiiku Souko De Futarikiri Ni Naru Omajinai In Makipana","Executor (siva.)",0,1,1,7.5,26,"20.6","Pairing: Hanayo x Maki","ラブライブ! dj - 体育倉庫で二人きりになるおまじない inまきぱな; Love Live! dj - A Charm to be All Alone in the Gym Storage in MakiPana",1733,0,"../assets/5b5dcfcdc8ef70f826b2461b.webp","https://www.mangago.me/read-manga/love_live_dj_taiiku_souko_de_futarikiri_ni_naru_omajinai_in_makipana/",2924],["The Glade In The Forest Behind The School","Kasuga Miho",1,1,1,6.3,19,"1.30.3.16.4","The 5th oneshot from Yuri Tengoku Anthology.\nIn The Glade in the Forest Behind the School, two girls share a secret place, and become close because of it.","",0,1733,"../assets/a1b95158f740bb3f8d896241.webp","https://www.mangago.me/read-manga/the_glade_in_the_forest_behind_the_school/",2925],["Saki - Her Nails (Doujinshi)","Kanmuri Tokage",1,1,1,8.0,44,"20.6","","Saki dj - Her Nails",1734,0,"../assets/87b69d5c2462ee29aacae092.webp","https://www.mangago.me/read-manga/saki_her_nails_doujinshi/",2926],["Mahou Shoujo Madoka Magica Dj - Spring Pollen Is A Pain!","Bakadomo., Ryuunosuke",1,1,1,8.6,7,"20.4","Kyouko x Sayaka","",0,1734,"../assets/fdd5232208571b21b850e54c.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_spring_pollen_is_a_pain/",2927],["Ikenai Hito","Tamamusi",1,1,1,8.8,85,"4","Fluffy Shoujo Ai\nThough this was released as a oneshot, the scan group has said there is a continuation that will be scanlated eventually.","いけないひと",0,1735,"../assets/1bffe0b1396c01a94ad418bd.webp","https://www.mangago.me/read-manga/ikenai_hito/",2928],["Tonight with Vanilla and Chocolate Mint","Hirofumi Shino",1,1,1,9.5,135,"4.5","One Shot Published in Yuri Hime June 2020.","",0,1736,"../assets/47d17f856603c0f4ed9fcd19.webp","https://www.mangago.me/read-manga/tonight_with_vanilla_and_chocolate_mint/",2929],["Kaguhara-san's Fetish Notebook","Kito Sakeru",0,0,16,9.0,39,"6.19.0","Kaguhara Ririka is a plain, friendless and often overlooked first year girl at Fuetchi Senior High. However, she has one hobby in particular that she can never tell a soul about; that being her dedication to her fetish and recording her observations of how it manifests itself in all sorts of unique ways amongst her classmates.","香原さんのふぇちのーと • 香原同学的兴趣笔记",1736,0,"../assets/a89987d4996201abaedd42ea.webp","https://www.mangago.me/read-manga/kaguhara_san_s_fetish_notebook/",2930],["The Taste of Chocolate","铜钱酱转机快来nobody",0,0,2,8.8,70,"2.4","Lu Meng: The popular girl. One of the most beautiful girls in school with boys clawing after her. The girl who gets all the chocolates on Valentines Day. Xinwen Su: One of her close childhood friends. A complete nerd who gets the chocolates that Lu doesn't want. A girl who hasn't received chocolates from a boy in years. Two girls from two completely different worlds. Translated with author permission.Author WeiboAuthor afdian","巧克力的滋味",0,1737,"../assets/e726805da23b0b83d8f5faf3.webp","https://www.mangago.me/read-manga/the_taste_of_chocolate/",2931],["Madoka And Mei's Secret Workshop","Tsune",0,0,5,8.6,21,"0.6","","",1737,0,"../assets/12f0980ac9aa55a7a409e66c.webp","https://www.mangago.me/read-manga/madoka_and_mei_s_secret_workshop/",2932],["Mahou Shoujo Madoka Magica Dj - We Went On Our Honeymoon","Ayukko, Forest Village",1,0,2,9.5,13,"20.4","","",0,1738,"../assets/bae7d445d1553cad880f2216.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_we_went_on_our_honeymoon/",2933],["Absolute Obedience!","Hoing",0,0,3,8.9,211,"10.1.2.8.6.7","A popular college student finds herself tangled in a complicated relationship with her childhood friend, where old feelings, unresolved memories, and unexpected desires begin to resurface.","절대복종!",1739,0,"../assets/ae81b52f93710fcab9fec3d1.webp","https://www.mangago.me/read-manga/absolute_obedience/",2934],["Yuru Yuri - Sweet Sunflower, Blooming Sakura (Doujinshi)","Room #7001",1,1,1,8.8,8,"20.4","A collection of HimaSaku stories.","Yuru Yuri dj - Sweet Sunflower, Blooming Sakura",0,1739,"../assets/fc22a9ace8ec1c1b389c595d.webp","https://www.mangago.me/read-manga/yuru_yuri_sweet_sunflower_blooming_sakura_doujinshi/",2935],["Yurixyuri Observation Diary","Morishima Akiko",1,0,8,6.0,16,"6","No one want to write summary for it...","YurixYuri Observation Diary; 百合ユリ見聞録",1740,0,"../assets/c86f55c7a50b54922384bf93.webp","https://www.mangago.me/read-manga/yurixyuri_observation_diary/",2936],["Touhou Dj - Reisei To Jounetsu No Aida","Asou Shin",1,1,1,9.0,10,"20.4","","Touhou dj - Between Calmness and Passion",0,1740,"../assets/5a134d29736a9ec01481d071.webp","https://www.mangago.me/read-manga/touhou_dj_reisei_to_jounetsu_no_aida/",2937],["Freelife5.","Freelife (hamao)",1,1,1,8.3,85,"30.6","","",1741,0,"../assets/5f0be917c4a51d6984aa3b12.webp","https://www.mangago.me/read-manga/freelife5/",2938],["Touhou - Inochi Nagakutomo koi Seyo Otome!! (Doujinshi)","Satou Kibi, Millet Soup",1,0,2,8.9,7,"17.0.20.12.4","Flandre tired being stuck in the basement. She wants to call over someone who has beaten her, before. Marisa Kirisame","命長くとも恋せよ乙女!!; Touhou - Even if Life Isn't Short, Fall in Love, Little Girl!!",0,1741,"../assets/96b55707b3d23cd058d8ba37.webp","https://www.mangago.me/read-manga/touhou_inochi_nagakutomo_koi_seyo_otome_doujinshi/",2939],["Strawberry Parfait OneeLoli Yuri Anthology","Anthology",0,0,3,9.0,99,"6","","ストロベリーパルフェ おねロリ百合アンソロジー",1742,0,"../assets/c6f8bceeb0af7b31fd49be6b.webp","https://www.mangago.me/read-manga/strawberry_parfait_oneeloli_yuri_anthology/",2940],["Touhou - Onee-chan’s Baby was Born! (Doujinshi)","Anata Wo Haijin Desu",1,1,1,8.4,9,"0.20.4","","Touhou - Onee-chan no Akachan Unda yo (Doujinshi); Touhou dj - Onee-chan no Akachan Unda yo; Touhou dj - Onee-chan’s Baby was Born!",0,1742,"../assets/6cde82871f7007569e914f99.webp","https://www.mangago.me/read-manga/touhou_onee_chan_e2_80_99s_baby_was_born_doujinshi/",2941],["This Gyaru Schoolgirl Will Fall for a Women in 100 Days","Sometime",0,1,1,9.1,304,"6.30","","100日後に女の子に堕とされるギャル系JK",1743,0,"../assets/f336c64ea935f82a25965724.webp","https://www.mangago.me/read-manga/this_gyaru_schoolgirl_will_fall_for_a_women_in_100_days/",2942],["Purinsesu o mitsukete","Nanasaka Nana",0,1,1,8.8,74,"4.2","","プリンセスをみつけて",0,1743,"../assets/3efae46d9bcc1f69c486e71f.webp","https://www.mangago.me/read-manga/purinsesu_o_mitsukete/",2943],["Mountain Demon","One Useless Dogggg",1,1,1,8.8,219,"7.0.12.2.4","The drama club discusses their next play, based on the local legend of the Mountain Demon.\nAuthor's weibo: ???????\nTranslated with author's permission.","Shan Yao; 山妖",0,1744,"../assets/ad2ee1b10d18270aa948804f.webp","https://www.mangago.me/read-manga/mountain_demon/",2944],["Ise-san to Shima-san","Tokuwotsumu",1,0,22,9.0,40,"6.5","","Ise-san and Shima-san",1744,0,"../assets/d7310118e0a545a2222d30db.webp","https://www.mangago.me/read-manga/ise_san_to_shima_san/",2945],["My Employer Can Only Sleep If I Hug Her","小腹腹泻故事",1,1,1,9.2,449,"7.6","Xia Yu, a college student, takes on a strange part-time job: she's asked to accompany her employer to sleep?","",1745,0,"../assets/24aa71039935aa4037705fcc.webp","https://www.mangago.me/read-manga/my_employer_can_only_sleep_if_i_hug_her/",2946],["Senpai Ai.","Fuyuri",0,0,10,9.2,31,"0.4.3.5","Yui, a freshman, is light-hearted.\nMiu, a freshman, is a bit out of control.\nMomoka, a freshman, is suspicious and somewhat scary.\nThe three of them love Saori-senpai so much.\nTankoubon version of ?Senpai 4koma?\n---\n**Links:**\n[![](https://i.imgur.com/oiVINmy.png) Artist’s Pixiv](https://www.pixiv.net/en/users/1585349)\n[![](https://i.imgur.com/dQCXZkU.png) Artist’s Twitter](https://twitter.com/fuyurisu)","せんぱいあい。",0,1745,"../assets/25afdbfd7613750996700b85.webp","https://www.mangago.me/read-manga/senpai_ai/",2947],["Natsu No Atokata","Sakasana",1,1,1,6.7,83,"14.19.30.18.4.1.3","","夏のあとかた",0,1746,"../assets/b10ba8ba47cb35147284d3e0.webp","https://www.mangago.me/read-manga/natsu_no_atokata/",2948],["Yuurii","Mountain Pukuichi",1,1,1,8.9,24,"4.22","Natsuna meets ghost-girl Kayo in an unusual way. Ch 3 of Puku Yuri.","",0,1747,"../assets/b56682b78e49bf33e0c19dc0.webp","https://www.mangago.me/read-manga/yuurii/",2949],["Love Live! Dj - Bxlxuxe","Kamekoya Sato, Kutsuwada On, Satowada",1,1,1,8.9,9,"20.4","","",0,1748,"../assets/b77d0df975373097f0231e86.webp","https://www.mangago.me/read-manga/love_live_dj_bxlxuxe/",2950],["Dark Asterisk","Momono Moto",0,0,2,9.1,51,"6.4.2.1","Side story of Kimi Koi Limit.","",2384,1749,"../assets/9ccf03c16ccd49368bf3239e.webp","https://www.mangago.me/read-manga/dark_asterisk/",2951],["Twinkle Love, Little Star","Chikoworld",1,1,1,8.6,56,"20.4.6.1.2.3","","",2385,1750,"../assets/75b3b03c729c831f5d18841d.webp","https://www.mangago.me/read-manga/twinkle_love_little_star/",2952],["Touhou dj - Alice Phantasm","Nanazaki Rinne, Kagami Mitsuki, Sakuraba Yuuki",1,0,3,7.3,3,"20.12.4","Three short stories featuring the relationship between Alice and Marisa.","",0,1751,"../assets/6fd9b1f983bfffa05c8047b8.webp","https://www.mangago.me/read-manga/touhou_dj_alice_phantasm/",2953],["anata to watashi wo tsunagu mono","Hino Arashi",0,1,1,8.8,129,"6.30.2","One shot from yuri hime","The Thing that Binds You and I; あなたと私をつなぐもの",1752,0,"../assets/3a678a9e1d78c3ce60e23a80.webp","https://www.mangago.me/read-manga/anata_to_watashi_wo_tsunagu_mono/",2954],["I Only Want to Be With You","Hester",0,0,3,7.5,41,"4.3","\"I only want to listen to music with you, only play games with you, I want to do everything with you. But, you reject me twice in one day. Are you even human? *angry face* I thought we would be gay together?!\" \"Stupid\"","只想和你",0,1752,"../assets/91bd11216e70f0ec6d808f1c.webp","https://www.mangago.me/read-manga/i_only_want_to_be_with_you/",2955],["The Two With Different Kinds of Like","Furape",0,1,1,8.4,58,"4.6.30","Originally posted on Pixiv\nTwo girls' feelings of like for one another take very different forms","",2388,1753,"../assets/c1b448f259155ec11fa5c35e.webp","https://www.mangago.me/read-manga/the_two_with_different_kinds_of_like/",2956],["Psycho-Pass - Monmon (Doujinshi)","Namaashi (pixiv Id 5422773)",1,1,1,8.4,76,"20.6","","Psycho-Pass dj - Monmon; Psycho-Pass dj - Worries",1753,0,"../assets/d92601accfef1162010e470a.webp","https://www.mangago.me/read-manga/psycho_pass_monmon_doujinshi/",2957],["Momoiro Toiki","Matsuda98",1,1,1,7.7,29,"30.2.3.4","Two classmates that seem to have a connection and yet \"not\" ?! Playin`..Confessin`.. A cute and short oneshot.","桃色吐息。",0,1754,"../assets/512ff4967d02b46a16549eab.webp","https://www.mangago.me/read-manga/momoiro_toiki/",2958],["Saki Dj - Dakara Ima Wa, Atatakana Te O...","Ashita Ha Docchida! Mikage Takashi",1,1,1,7.5,4,"0.20.1.30.2.4.5","","だから今は、暖かな手を。。。; Saki dj - Dakara Ima wa, Atatakana Te wo...; Saki dj - For Now, I Want to Hold this Warm Hand of Yours",0,1755,"../assets/26f45a8cf5c66b954e094f31.webp","https://www.mangago.me/read-manga/saki_dj_dakara_ima_wa_atatakana_te_o/",2959],["Yuri of the Dead","Kawanami Izumi (kuma)",1,1,1,7.5,147,"20.30.6.22","https://www.pixiv.net/en/artworks/81634460","百合オブザデッド",1756,0,"../assets/56909628107dd26453702e76.webp","https://www.mangago.me/read-manga/yuri_of_the_dead/",2960],["Number With You","Takishima Asaka",0,1,1,9.4,29,"3.4","","",0,1756,"../assets/ac92b64afa28279153e78c16.webp","https://www.mangago.me/read-manga/number_with_you/",2961],["Recipe for Arcadia","Yatosaki Haru",0,0,2,9.3,70,"2.4.1","A sequel to The Girls’ Arcadia.\nSeveral stories that follow shy but sweet college girl Kotoko and mysterious model Tsutsuji’s lives and relationship after the events of the original.\nTwo full chapters and four shorts. The fourth chapter, The Girls’ Blouse, can be found on the page for The Girls’ Arcadia.\nRead Recipe for Arcadia on mangago","",0,1757,"../assets/df0864a3efcb685a7d38c930.webp","https://www.mangago.me/read-manga/recipe_for_arcadia/",2962],["Mahou Shoujo Lyrical Nanoha - Futarigoto (Doujinshi)","Ameiro (Circle)",1,0,2,8.3,16,"20.6","A doujinshi about teenage Nanoha and Fate sharing some time together after school, in a situation that derives in a sweet make out session.","ふたりごと; Magical Girl Lyrical Nanoha dj - About the Two of Them; Magical Girl Lyrical Nanoha dj - Futarigoto; Mahou Shoujo Lyrical Nanoha dj - About the Two of Them; Mahou Shoujo Lyrical Nanoha dj - Futarigoto",1757,0,"../assets/c38fdfa77e20e1a1c1381b2a.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_futarigoto_doujinshi/",2963],["Liar And The Ferris Wheel","Sugiura Jirou",1,1,1,8.9,42,"30.4","","",0,1758,"../assets/cbfed64fec6d5ddc88160259.webp","https://www.mangago.me/read-manga/liar_and_the_ferris_wheel/",2964],["Qualia -Jealousy-","Anthology, Kingyobachi Deme, Kippu, Medamayaki, Mikanuji, Sorakura Shikiji, Yorumo",0,0,6,8.0,41,"6.10.1","The light of my wish, taken away by you.\nSecretly and fiercely, the wish flickers.\nFive tales of jealousy reflected in your eyes.","Qualia-Jealousy-; Qualia: Jealousy",1758,0,"../assets/ab11f9e054460a1eabf459f1.webp","https://www.mangago.me/read-manga/qualia_jealousy_athrea_scans/",2965],["A Senpai Who Can’t Stand Where the Girl Is Considered More Attractive After Changing Her Appearance","AYANO Ayano",1,1,1,9.1,185,"4.6","","垢抜けた女子がチヤホヤされる漫画が許せない先輩",2394,1759,"../assets/f3ba471d81ae3bcab8944f4f.webp","https://www.mangago.me/read-manga/a_senpai_who_can_t_stand_manga_where_the_girl_is_considered_more_attractive_after_changing_her_appearance/",2966],["Nasuna and Uri","Neji",0,0,2,8.7,93,"4.6.22","A two part short created by Neji in celebration of Obon festival 2018. In this short story, Neji turns household vegetables into overly flirtatious monster girl lesbians.","なすなとうり",2396,1760,"../assets/818606cd0693a147981998be.webp","https://www.mangago.me/read-manga/nasuna_and_uri/",2967],["Love Forecast (izumi Rin)","Izumi Rin",1,1,1,8.7,48,"6","","",1760,0,"../assets/e12add7928c2de012cd313e0.webp","https://www.mangago.me/read-manga/love_forecast_izumi_rin/",2968],["Aidore! Green Rhapsody","Kumichou",0,0,2,6.8,16,"0.19.21.4.5.6","The daily lives of the rookie Idol Unit, Green Rhapsody. A special look into their noisy and fun activities between the dressing room and the curtains!","アイドレ！グリーン♡ラプソディ",2400,1761,"../assets/3ae519a968df3a85555e23b1.webp","https://www.mangago.me/read-manga/aidore_green_rhapsody/",2969],["A Story of Two Online Friends Meeting IRL","Ahiru_draw",1,0,5,9.0,133,"5.6","Links:Author's Twitter","ネトゲで仲良くなった女の子とオフ会する話",1761,0,"../assets/114d47440a6db62c986378c8.webp","https://www.mangago.me/read-manga/a_story_of_two_online_friends_meeting_irl/",2970],["Yuri Ecchi Bon Sairoku","Suto",0,1,1,8.6,160,"19.30.2.6","","Steamy Yuri Book",1762,0,"../assets/a72f06e12d6814001ee3fa1c.webp","https://www.mangago.me/read-manga/yuri_ecchi_bon_sairoku/",2971],["Sugar Spot (matsuzaki Miyuki)","Matsuzaki Miyuki",1,1,1,8.1,40,"30.4.5","","",0,1762,"../assets/f6733ccb5145486ba8526a97.webp","https://www.mangago.me/read-manga/sugar_spot_matsuzaki_miyuki/",2972],["Supplementary Lessons","Mochi Au Lait",1,1,1,8.3,62,"4","","補習授業; Hoshu jugyou",0,1763,"../assets/82c12214c1bc123861933f60.webp","https://www.mangago.me/read-manga/supplementary_lessons/",2973],["Canaries Dream of Shining Stars","Sheepd",0,0,8,9.1,55,"6.19.1.9","Ayano is a schoolgirl who dreams of pursuing a career fashion. On the day of her first ball, she encounters a beautiful girl.\nCharmed by the foreign-looking girl called Tsubaki-hime, Ayano's dreams grow stronger. But Ayano's mother, looking down on her hobbies, plots to get in her way. Meanwhile, Tsubaki-hime seems to have some kind of circumstances of her own...\nThis is a Taish?-era romance about girls closing in on their dreams.","カナリアは綺羅星の夢をみる",1763,0,"../assets/798c330eb9cbf2895b05b878.webp","https://www.mangago.me/read-manga/canaries_dream_of_shining_stars/",2974],["Comment ça Va?","Otosaki Tsubaki",1,1,1,7.3,51,"13.23.30.22.6","","",1764,0,"../assets/3d72fede44d03a4c62bf8534.webp","https://www.mangago.me/read-manga/comment_a_va/",2975],["Doki Doki! Pretty Cure - Lay Your Hands On Me (Doujinshi)","Suzumiya Kiriha",1,1,1,8.7,3,"20.4","","",0,1764,"../assets/aaead953870e24fb366ced4f.webp","https://www.mangago.me/read-manga/doki_doki_pretty_cure_lay_your_hands_on_me_doujinshi/",2976],["Receptacle","Kurosaki Rendou",0,0,3,5.7,12,"14.2.4","No one want to write summary for it...","レセプタクル",0,1765,"../assets/b91b03f89c4e893d0bab3f03.webp","https://www.mangago.me/read-manga/receptacle/",2977],["Take and Take","Jeongu, Singang",0,0,5,8.8,181,"10.6.2.8","‘Cold on the outside,’ Yoon Jimyung is exhausted by all those “on-take” girls who, the moment they see her, immediately throw themselves down and demand to be “kept.” But then, another woman catches her eye…","Take & Take",1766,0,"../assets/4277c6c98181e2ab8924f9d9.webp","https://www.mangago.me/read-manga/take_and_take/",2978],["Seitokai no Himegoto","MINAZUKI Shinobu",0,0,6,10.0,7,"0.19.4.26.5","Shirayuri Girls' High School is a high school like any other. It has its own rules and regulations, and of course, you'd expect a Student Council to help maintain them. The Student Council itself, however, is a different problem entirely.\nA perverted President who likes girls, a tsukkomi Vice-President, an over-zealous Treasurer and a quiet, brooding Secretary. This unlikely quartet form Shirayuri Girls' High School's Student Council.\nWhat could possibly go wrong?","学生会的秘密事; 生徒会のヒメゴト; Princesses in the Student Council",0,1766,"../assets/b3c940338a65cfc4e8e488bd.webp","https://www.mangago.me/read-manga/seitokai_no_himegoto/",2979],["Love Live! Dj - Kocchi Mite Honey","Curl Up (murata)",1,1,1,9.0,33,"20.6","Pairing: Nico x Maki","ラブライブ! dj - こっちみてHONEY; Love Live! dj - Look Here, Honey",1767,0,"../assets/669501679bccf2b6c1c8b34c.webp","https://www.mangago.me/read-manga/love_live_dj_kocchi_mite_honey/",2980],["Touhou - Eien Shoujo. (doujinshi)","Kona",1,1,1,8.3,13,"20.12.4","Mokou gets a hair treatment from Kaguya, and an extra service including her feelings.\nNote: Contains a few NSFW images.","Touhou dj - Eien Shoujo; Touhou dj - Eternal Girls",0,1767,"../assets/336c20e13eda100d6f09ce9d.webp","https://www.mangago.me/read-manga/touhou_eien_shoujo_doujinshi/",2981],["Camouflage","Sal Jiang",0,1,1,9.0,264,"6","","Gitai",1768,0,"../assets/6dd643f9c6748164d5f0f726.webp","https://www.mangago.me/read-manga/camouflage/",2982],["Touhou - Scarlet Devil's Day Off!! (Doujinshi)","Millet Soup, Satou Kibi",1,0,2,8.8,5,"20.4","Meiling gets a day off from Remilia, and is not quite sure what she will do with it. But she is more certain of with who she wants to do it.","紅魔の休日!",0,1768,"../assets/7ce6b04065914e2d420a0608.webp","https://www.mangago.me/read-manga/touhou_scarlet_devils_day_off_doujinshi/",2983],["Puella Magi Madoka Magica dj: Their Happiness","Ogawashira",1,1,1,7.7,30,"0.6.4.30","No Description.","",2408,1769,"../assets/0d29bcc4e69225e6783751df.webp","https://www.mangago.me/read-manga/puella_magi_madoka_magica_dj_their_happiness/",2984],["It's You!","Amane (あまね)",0,1,1,9.2,250,"6.1","","あなたのことです!; Anata no Koto desu!",1769,0,"../assets/e2385ab6d8bba562360745bc.webp","https://www.mangago.me/read-manga/it_s_you/",2985],["Love Live! Dj - Please Kiss Me","Murata",1,1,1,8.7,96,"20.6","","",1770,0,"../assets/5543f47e8d256ac268443c07.webp","https://www.mangago.me/read-manga/love_live_dj_please_kiss_me/",2986],["Mahou Shoujo Madoka Magica Dj - You Can Only Luminous Once A Day!","Ayukko, Forest Village",1,1,1,7.0,12,"20.30.4","","ルミナスは１日１回まで！",0,1770,"../assets/e9d23b05b0a44e69db438c36.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_you_can_only_luminous_once_a_day/",2987],["Marriage as Friends","Nakata Yuki",0,1,1,7.9,136,"6.1.30.5","Description taken from the site yurinavi:\n\"Marriage as Friends\" is a story about the relationship between two women, Seri and Machiru, who have been living together for seven years ever since they were college students. The two of them, who had lived together for a long time, discover that their lease renewal is in just two months. Seri, who is quick to fall out of love and in a cycle of finding a new romance and then breaking up one after the other, was happy with her lifestyle with Machiru with whom she was not in a romance relationship.\nMeanwhile, one day, Machiru is suddenly approached by her boyfriend with a suggestion for her to live with him. At first confused by the sudden invitation, but thinking that it might be good to try to experience such a different living situation, she decides to cancel her cohabitation with Seri and considers living with her boyfriend but...\nhttps://yurinavi.com/2020/07/06/tomodachi-kekkon/\nAuthor's twitter: ???? @spira_mirabilis","Friend Marriage; Tomodachi Kekkon; ともだち結婚; 友達結婚",1771,0,"../assets/73f13b8a482b301cd75d1d66.webp","https://www.mangago.me/read-manga/marriage_as_friends/",2988],["Touhou - Parenting (doujinshi)","Hachimi",1,0,2,6.6,10,"20.2.4","From Gaku Gaku Animal Land:\nSeems like Alice and Patchy have been getting pretty naughty with each other lately. But the latest consequences still come as a shock to Alice.","Touhou Project dj - Parenting",0,1771,"../assets/75656149602df8b295df30b3.webp","https://www.mangago.me/read-manga/touhou_parenting_doujinshi/",2989],["Please Break My Heart!","Torii Shiduku",0,1,1,9.2,345,"6.0","Kurata Hikaru has fallen in love with her classmate Kira Kairi at first sight. Now, she's too lovestruck to concentrate on her studies. Her plan? Get Kairi to reject her so she can focus again.","I Like You, Please Reject Me!; 好きです、フッてください！Please, bloke my heart!; Sukidesu, Futte Kudasai! Please, bloke my heart!; 좋아해요, 차 주세요!",1772,0,"../assets/0e9393b8f74933f4dc82fc62.webp","https://www.mangago.me/read-manga/please_break_my_heart/",2990],["Yuzurenai","Kaneko Aru",1,1,1,8.7,40,"26.30.4","A story about the cruel and fleeting love between a couple of young girls.","ゆずれない",0,1772,"../assets/67affa7f61ea6886461cf89d.webp","https://www.mangago.me/read-manga/yuzurenai/",2991],["The Possesive Type","Betock",1,1,1,8.4,120,"30.2.0.4.3","","",0,1773,"../assets/8e2a2b87cf592faa1b14b81b.webp","https://www.mangago.me/read-manga/the_possesive_type/",2992],["To Where the Rail Goes","Edoya Pochi",1,1,1,8.9,37,"1.3.6","They say when you end up seeing the train's smoke black you get your wish fulfilled. At least this is what Asahi truly believes. Read this cute oneshot to find out what happens next and also to see \"where the rail goes\".","轍の行方",1773,0,"../assets/93311de21504cbce8a528477.webp","https://www.mangago.me/read-manga/to_where_the_rail_goes/",2993],["Mahou Shoujo Madoka Magica Dj - Watashi No, Saikou No Oyome-san.","Ayukko  Forest Village",1,1,1,8.3,20,"20.4","","わたしの、最高のお嫁さん。; Mahou Shoujo Madoka Magica dj - My Wonderful Wife",0,1774,"../assets/a493df4692d34ca99f550017.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_watashi_no_saikou_no_oyome_san/",2994],["Chilblains","Zhang Yuan, Luoman",0,0,2,9.1,264,"1.18.6.7","In 1984, my mom left with a suitcase. It was very cold that day. I remember that snot got all over my hands, and blood seeped out from frozen cracks in my skin. I had frostbite.","Dòng ChuāngFrostbite冻疮",1775,0,"../assets/4da09f6844503ed4b0129a96.webp","https://www.mangago.me/read-manga/chilblains/",2995],["Former Evil General Is Crushing on the Magical Girl","Raru Buran",0,0,30,9.4,62,"0.12.3.4","A story centering around a Magical Girl protagonist and a evil general final boss, taking place after the latter was defeated.\nPixiv","Magical Girl and Former Evil General-chanMoto teki kanbu-san wa mahou shoujo ni o netsu元敵幹部さんは魔法少女にお熱",0,1775,"../assets/e1d3e66e4af4779b67e4ee95.webp","https://www.mangago.me/read-manga/former_evil_general_is_crushing_on_the_magical_girl/",2996],["Mousou Artifact","Jin Takemiya",1,1,1,8.9,109,"0.6.30","Idol doujinshi artist Moe discovers her biggest supporter is none other than the idol she writes about: childhood friend Kurumi.","",1776,0,"../assets/bf9d980a164d1e5457bf7285.webp","https://www.mangago.me/read-manga/mousou_artifact/",2997],["Soshite Kanojo wa Haisha e Iku no","TAKENOUCHI Hitomi",0,0,2,7.4,10,"4","","Her Trip to the Dentist",0,1776,"../assets/ae2be773d19cc3676b8d2a36.webp","https://www.mangago.me/read-manga/soshite_kanojo_wa_haisha_e_iku_no/",2998],["Stopping By On The Way","Kuroba U",1,1,1,6.8,67,"30.6","","",1777,0,"../assets/edbdc5b7c480ab8f5f82654b.webp","https://www.mangago.me/read-manga/stopping_by_on_the_way/",2999],["A Day at the Amber Teahouse","FUJIEDA Miyabi",1,1,1,8.2,29,"2.4","A story about a day from Chatting at the Amber Teahouse.\nIt's like a time after school has ended and things have settled down a bit, sort of a second ending from three years later or so.","",0,1777,"../assets/7cba767b8230c318b969ecb0.webp","https://www.mangago.me/read-manga/a_day_at_the_amber_teahouse/",3000],["Witch and Maid-chan","Nagori Yu",0,0,2,9.3,230,"6","A girl becomes a witch's maid in order to get revenge on her.","Majo to Maid-chan; 魔女とメイドちゃん",1778,0,"../assets/8f74c52ecf35e618617174a9.webp","https://www.mangago.me/read-manga/witch_and_maid_chan/",3001],["Touhou - ReiMari Conceal (Doujinshi)","Neko No Sakegoto (Circle)",1,0,2,7.3,6,"20.4","","Touhou dj - ReiMari Conceal",0,1778,"../assets/c6a09aab6889eabc75222fff.webp","https://www.mangago.me/read-manga/touhou_reimari_conceal_doujinshi/",3002],["Shoujo Kageki Revue Starlight - School Days","Sakurai",0,1,1,8.9,44,"20.4.6.2.3","","",2416,1779,"../assets/6b3ebbe11a00e61501bee402.webp","https://www.mangago.me/read-manga/shoujo_kageki_revue_starlight_school_days_doujinshi/",3003],["Okawari Itadaketa Darouka?","U-temo",0,0,14,9.4,70,"6.12.24.23","","Did Your Second Sense Get Another Helping? • オカワリいただけただろうか? •",1779,0,"../assets/60f622d5fbb46346f408d143.webp","https://www.mangago.me/read-manga/okawari_itadaketa_darouka/",3004],["Story of a Certain Yuri Couple","Jacky",1,1,3,9.2,260,"30.2.6","","",1780,0,"../assets/df21a74ef8733a76a2e175e8.webp","https://www.mangago.me/read-manga/story_of_a_certain_yuri_couple/",3005],["Kuburiawase","Ugawa Hiroki",1,1,1,5.9,15,"4.5","A girl who goes to live with her late mother's family after WWII. (It's light on yuri, but the art is lovely.)","",0,1780,"../assets/d0fb56ecdc2b7fc9f29050e1.webp","https://www.mangago.me/read-manga/kuburiawase/",3006],["Pierce","Iizuka Shuuko",1,1,1,7.4,19,"1.30.3.4","A new transfer student appears. Nanahara Ayabuki is Kusunori Kaori`s childhood friend that moved away after the two of them had a small argument. Now she has returned and ended up in the same class as Kaori. A story of a precious pair of earrings and maybe somethin`more than a friendship.\nRead and see!\n[Summary by NephThys]","ピアス",0,1781,"../assets/8cca56068b8a61c3cef0b920.webp","https://www.mangago.me/read-manga/pierce/",3007],["Warunai","Barnum Laboratory    Ootsuki Yuuko",0,0,2,7.2,13,"0.27.6","Garnet and Krys are two little girls stranded on a planet in the Walpurgis system which has been ruined by war. They wander around with their robot named Carrot having cute little war-wrecked alien planet adventures. Someday, they hope someone will hear their distress signal and come to rescue them.","わるない; SOS TV ワルプルギス ナイトフィーバー; SOS TV Walpurgis Night Fever",1781,0,"../assets/27dcc0a5e6b923593aa6aa79.webp","https://www.mangago.me/read-manga/warunai/",3008],["Juhyun & Jinsol","Bulgasa-ri",0,0,37,9.7,29,"1.2.3.4.7","A girl meets another girl and falls in love. After a fearful eighteen, the two reunite again ten years later.","주현진솔",0,1782,"../assets/1edf71f89b77a3d6589abc42.webp","https://www.mangago.me/read-manga/juhyun_jinsol/",3009],["Touhou - Gatsu no Usagi (Doujinshi)","Pure, Banpai Akira",1,0,3,8.3,23,"20.1.6","A short story with some drama. Eirin x Reisen Pairing.","Rabbit of the Moon; 月の兎",1782,0,"../assets/fd1b92a876af6d9cf5a2f855.webp","https://www.mangago.me/read-manga/touhou_gatsu_no_usagi_doujinshi/",3010],["Touhou Project Dj - Eirin To Keine No Ohanashi.","Anzu No Ki (unyakichi)",1,1,1,0,0,"20.2.4","","東方Project dj - 永琳と慧音のお話。; Touhou Project dj - A Story of Eirin and Keine.",0,1783,"../assets/ecf7d5adb3fa72b8a89eec93.webp","https://www.mangago.me/read-manga/touhou_project_dj_eirin_to_keine_no_ohanashi/",3011],["Shitarana Pixiv Stories","Shitarana",0,0,2,8.4,46,"6.19.2.3.22.31","","",1784,0,"../assets/792ca1560e603158c9b73e61.webp","https://www.mangago.me/read-manga/shitarana_pixiv_stories/",3012],["Senobishite Jounetsu","Sengoku Hiroko",0,0,11,3.0,12,"19.2.0.4.5.22.25","Pureness and harshness, heartrending yet lovely.\n“Sensei, I like you.”\nSutou-sensei is confessed to by a student of hers. In the space between her position as a teacher and her own feelings, her emotions waver…The 4-koma “Senobishite Jounetsu” that raised controversy with mixed receptions during its serialization is included here, in this completely transparent yet unscenic collection of works.\nAlso included:\n- Akakunaiito\n- Sakurahime\n- Osake-san\n- Shougatsu Sousou\n- Oyome ni Ittemo\n- Ame to Neko\n- Fuufu Kakig?ri\n- Juugoya ni, Ofuro","Grow Up, and Passion",0,1784,"../assets/942c7ff48c7d059c02dc293a.webp","https://www.mangago.me/read-manga/senobishite_jounetsu/",3013],["Fluffy Yuri 4koma","Komaniwa Pumpkin",0,0,11,8.5,34,"4.0.5","Cute Pixiv series by ?????? (Komaniwa Pumpkin).\nCreator-approved fan translation.\n[hr][b]Links:[/b]\n[*][url=https://twitter.com/kmnw_pumpkin]Author's Twitter[/url]\n[*][url=https://www.pixiv.net/fanbox/creator/39387343]Author's Fanbox (equivalent of Patreon)[/url]\n[*][url=https://www.pixiv.net/en/users/39387343]Author's Pixiv[/url]\n[*][url=https://www.pixiv.net/user/39387343/series/70296]Raw[/url]","Honobono Yuri 4koma Manga; ほのぼの百合4コマ漫画",0,1785,"../assets/94d2ed541a8784de423ffc73.webp","https://www.mangago.me/read-manga/fluffy_yuri_4koma/",3014],["Love Live! Sunshine!! Dj - Watashi Dake No Ningyo Hime","Waterfall (takano Saku)",1,1,1,8.7,30,"20.6","Pairing: Kanan x Mari","ラブライブ! サンシャイン!! dj - わたしだけの人魚姫; Love Live! Sunshine!! dj - My Little Mermaid",1785,0,"../assets/37d953248b56dbb904df176b.webp","https://www.mangago.me/read-manga/love_live_sunshine_dj_watashi_dake_no_ningyo_hime/",3015],["Yuruyuri Dj - Ponite-ribbon Fantasia","Wildstyle (9so)",1,1,1,8.1,46,"0.20.6","Pairing: Ayano x Kyouko","ぽにてりぼん★ふぁんたじあ; Yuru Yuri dj - Ponite-Ribbon★Fantasia",1786,0,"../assets/30fc0abe36a4e31f011edd27.webp","https://www.mangago.me/read-manga/yuruyuri_dj_ponite_ribbon_fantasia/",3016],["Mahou Shoujo Lyrical Nanoha - For You (Doujinshi)","Aihara",1,0,3,8.0,9,"20.4","A story about Nanoha and Fate sharing a moment together late at night, and talking about their future and other things.","Magical Girl Lyrical Nanoha dj - For You; Mahou Shoujo Lyrical Nanoha dj - For You",0,1786,"../assets/d0747e97a493d5666f937296.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_for_you_doujinshi/",3017],["JS ga Kisusuru","Shiratama Moti",0,0,4,8.4,66,"19.6.3","","JS ga Hirotta Hon no Mane Shite, Kisu Suru Hanashi",1787,0,"../assets/a9b7c4a2267453ffb5f0c423.webp","https://www.mangago.me/read-manga/js_ga_kisusuru/",3018],["Baby Lips","Obara Ayako",1,1,1,7.5,30,"0.1.30.4","From Lililicious: In \"Baby Lips,\" by Obara Ayako, Noriko reacts badly to Chiharu's new makeup.","입술; Ibsul; Ipssul; Lips (Dolito)",0,1787,"../assets/1698925fb44552ffc222659b.webp","https://www.mangago.me/read-manga/baby_lips/",3019],["Yuri Yuri Panic: An Extremely Precious Affair has Begun!","Nakamura Kanko",0,0,15,9.2,59,"6.0.2.3","The most beautiful girl in my class proposes to me, a loner?! On her first day at school, Akari, a plain high school girl, suddenly receives a marriage registration form from the conspicuous Kiyozumi Runa...?","Yuri Yuri Panic: Toutosugiru Jian ga Hasseishiteimasu! • ゆりゆりぱにっく～尊すぎる事案が発生しています！",1788,0,"../assets/0ecb2a01516d03bbbdb99da2.webp","https://www.mangago.me/read-manga/yuri_yuri_panic_an_extremely_precious_affair_has_begun/",3020],["Next To You","HOUJOU Koz",1,1,1,8.0,32,"30.4","","School Life,  Shoujo Ai",0,1788,"../assets/60ecb163b4541a0f5e7fad6c.webp","https://www.mangago.me/read-manga/next_to_you/",3021],["Moshu Onna to Akutagawa","SUZUKI Fumie",1,0,13,8.4,28,"4.1.18","I'm aiming for the Akutagawa Prize with this crazy woman. So I can meet \"that girl\" again, the one who gave me a reason to live.\nMeiko, a part-time writer, has had a string of failures since publishing her first book 10 years ago, and has struggled to fit into society. Her only emotional support was the opinions about her novels sent by \"Yuu-chan,\" a person whose face she has never even seen. But one day, a fire destroys everything, and Meiko loses the meaning of live. At that moment, a beautiful and mysterious editor appears, claiming to be the one who best understands Meiko's work... The life of a writer sunk into the depths is reborn, enveloped in madness...!","The Obsessed Woman and Akutagawa, 妄執女と芥川",0,1789,"../assets/04cba71205bb9660ce9edc46.webp","https://www.mangago.me/read-manga/moshu_onna_to_akutagawa/",3022],["Mahou Shoujo Lyrical Nanoha - Sweet Home (Doujinshi)","Hina Sasaki",1,1,1,8.6,18,"20.6","","Magical Girl Lyrical Nanoha dj - Sweet Home; Mahou Shoujo Lyrical Nanoha dj - Sweet Home",1789,0,"../assets/2123eb6eacfbee204b02d968.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_sweet_home_doujinshi/",3023],[".925","Nishi Uko",1,1,1,7.6,192,"14.6","A glimpse into the lives of two women in a relationship where sterling silver comes into play.","",1790,0,"../assets/e365d5b28996bf225cd8b0a1.webp","https://www.mangago.me/read-manga/925/",3024],["A Pair of Idols Who Support Each Other Meet And Can't Contain Themselves","Sometime",0,1,1,8.9,117,"4.0.30","https://www.pixiv.net/en/artworks/80625520","Otagai Oshi Dōshi de Deatta Shunkan ni Genkai-ka shite Shimau Aidoru-tachi no Manga; お互い推し同士で出会った瞬間に限界化してしまうアイドルたちの漫画",0,1790,"../assets/00e91ac94cb9c88ab76131bd.webp","https://www.mangago.me/read-manga/a_pair_of_idols_who_support_each_other_meet_and_can_t_contain_themselves/",3025],["Kanojo no ie kara tsūgakusuru yuri","Aweida",1,1,1,9.0,232,"5.6","A short story about getting ready in the morning.\nOriginal Tweet: https://twitter.com/Kntaid/status/1342787242088136704?s=20\nAuthor's Twitter: https://twitter.com/Kntaid\nAuthor's Pixiv: https://www.pixiv.net/en/users/18295877","Going to School From Girlfriend's House Yuri; 彼女の家から通学する百合",1791,0,"../assets/7dd9a425913ab6ec03350e13.webp","https://www.mangago.me/read-manga/kanojo_no_ie_kara_ts_gakusuru_yuri/",3026],["Bloomer Blue Maniacs","Gouda Nagi",1,1,1,6.0,16,"0.30.3.4","In a flash, Chiihaya sees the figure of a girl in bloomers pass by. In a scant moment's glance, her heart was stolen. A girls' love story about bloomers.","",0,1791,"../assets/f8b9dc384fc1650d779a752c.webp","https://www.mangago.me/read-manga/bloomer_blue_maniacs/",3027],["The One Who Yearned for Companionship Was","Jabcoh",1,1,1,8.6,104,"4.22.1.20.30","","",0,1792,"../assets/44513d9c31fc439463c57ba9.webp","https://www.mangago.me/read-manga/the_one_who_yearned_for_companionship_was/",3028],["Ijimekko to Ijimerarekko","Shirasu Don",1,0,2,9.2,277,"0.3.6","Links:Author's PixivAuthor's Twitter","Bully & Bullied; いじめっ子といじめられっ子",1793,0,"../assets/e230f71c7130e7002878fde8.webp","https://www.mangago.me/read-manga/ijimekko_to_ijimerarekko/",3029],["Negai-chan and Mitsugi-chan","Neji",0,0,14,9.7,59,"4.0","Mitsugi-chan will do anything to make Negai-chan's wishes come true.","Negai-chan to Mitsugi-chan; ネガイチャンとミツギちゃん",0,1793,"../assets/3fcca42e9a82493118ab2ab6.webp","https://www.mangago.me/read-manga/negai_chan_and_mitsugi_chan/",3030],["Danganronpa V3 - Long Long Distance (Doujinshi)","Hisona, Suoiretsym (circle)",0,1,1,8.1,46,"6.20.30","A Himiko x Tenko doujin.","ロング・ロング",1794,0,"../assets/4a32f9c02bde03c9db426c5d.webp","https://www.mangago.me/read-manga/danganronpa_v3_long_long_distance_doujinshi/",3031],["Touhou Project Dj - Misty No Oishii Bui","Deadline Breaker, Miyaji Maseiya",1,1,1,7.3,3,"20.19.4","From Gaku Gaku Animal Land:\nYuyuko, as usual, wants to eat Mystia. But first she wants to lecture her on just how delicious she is. (Note: Gets a littel lewd.)","東方Project dj - みすちーのおいっし部位; Touhou Project dj - Misty no Oishii Bui (Tokoro); Touhou Project dj - Misty's Delicious Parts",0,1794,"../assets/ea02908707e1ebb005791c8a.webp","https://www.mangago.me/read-manga/touhou_project_dj_misty_no_oishii_bui/",3032],["Heart Hunting Game","Jitong Culture",0,0,22,8.9,94,"1.12.2.6.7","Two people who seem like mirror images of each other fall in love with the same flower, but that flower has thorns. How will the story unfold?","猎心游戏",1795,0,"../assets/ca4fb41a5023c3b8f4a69103.webp","https://www.mangago.me/read-manga/heart_hunting_game/",3033],["The Promised Finger","Serio Yuzuha",1,1,1,7.7,26,"1.30.4","There is a tale long ago that a prostitute would cut off her finger to give to her customer to prove she had given her heart to him, or her. Kotone, a servant girl, has fallen in love with Suzuka Ojou-sama and promised her finger to Suzuka. But how will they stay together when Suzuka is to wed someone else?","",0,1795,"../assets/e2052bde050309d974159584.webp","https://www.mangago.me/read-manga/the_promised_finger/",3034],["I Hope You Are Truly Happy","Qixiao Huangshu, Chunfengdu",0,0,19,8.9,49,"1.4.2.6.7","A young graduate and tireless worker, Yu Zhou, finds himself hospitalized and encounters the mysterious and cold Su Chang, a woman with a distinguished appearance.\nAs they get closer, ambiguous and conflicting feelings arise between them, until they finally confess their feelings. However, Yu Zhou has no idea that Su Chang not only has beauty and a privileged background, but is also a famous voice actress. How can a modest and simple person like her approach this person who is so far above her?","Xiwang Ni; Zhen De Hen Kuaile; My Moon (Qi Xiao Huang Shu); Xīwàng Nǐ; Zhēn De Hěn Kuàilè; 希望你，真的很快乐",2427,1796,"../assets/6507d060af797f4e8608bbc7.webp","https://www.mangago.me/read-manga/i_hope_you_are_truly_happy/",3035],["Still Life","Akashi",1,1,1,9.3,347,"2.0.6.1.5","Oneshot sequel to the series \"Still Sick.\" This story follows the ups and downs of manga artist Maekawa and yuri otaku Shimizu's domestic life together.","スティルライフ",1796,0,"../assets/780a32212c7bc9de31ef1ad0.webp","https://www.mangago.me/read-manga/still_life/",3036]];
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
