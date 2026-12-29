import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 29";
const SUMMARY = "Rak 29 (Season 4): Manga #3.865–#4.002 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 29";
const SUB = "Season 4 · Manga #3.865–#4.002 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s4","title":"← Season 4 · Rak 25–32","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false},{"key":"m25","title":"Rak 25","sub":"#3.313–#3.450 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a93fae27-2e0f-4263-97a2-ed5e14dc561e","current":false},{"key":"m26","title":"Rak 26","sub":"#3.451–#3.588 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4808fafd-78f7-4f78-9ce9-6b4dcdeada97","current":false},{"key":"m27","title":"Rak 27","sub":"#3.589–#3.726 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4b2260b1-8760-492d-b0aa-842ae0c678c7","current":false},{"key":"m28","title":"Rak 28","sub":"#3.727–#3.864 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5296931e-fb3e-4180-b929-cb601dd7e7ed","current":false},{"key":"m29","title":"Rak 29","sub":"#3.865–#4.002 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d7ea7045-b497-4cd1-9004-f82c1f004a14","current":true},{"key":"m30","title":"Rak 30","sub":"#4.003–#4.140 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/87ed2e64-5024-4428-9de1-32283e7e8edd","current":false},{"key":"m31","title":"Rak 31","sub":"#4.141–#4.278 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/12730282-144a-45ce-8a3a-0d01efae7272","current":false},{"key":"m32","title":"Rak 32","sub":"#4.279–#4.415 · 137 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d7f6605-75c5-4ee7-a850-24bb5dd0807c","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["Touhou dj - Kono Namida Hoshi ni Nare","Ichinose",1,1,1,8.0,4,"20.4","Marisa tells Alice she's been thinking a lot about a woman...\nThis is the second book in the MariAli series by Ichinose, the first being Iki mo Dekinai and the third being Kokoro wo Hiraite.","Let this Tear Become a Star",0,2286,"../assets/26ec6d33bf5b657286036285.webp","https://www.mangago.me/read-manga/touhou_dj_kono_namida_hoshi_ni_nare/",3865],["Aikatsu! Dj - Shiranai Bukiyou Kireina Ko","107e (naeto)",1,1,1,6.0,3,"20.4","Pairings: Ran x Aoi, Ran x Sora","しらない・ぶきよう・きれいなこ; Aikatsu! dj - A Clumsy, Beautiful Girl Who Doesn't Know Anything",0,2287,"../assets/e66da54855f4f58769b882bd.webp","https://www.mangago.me/read-manga/aikatsu_dj_shiranai_bukiyou_kireina_ko/",3866],["Sweet Heat!","Kosame Hiyori",0,0,6,8.8,15,"0.32.2.4","Set in the world of women's professional wrestling! Arch rivals in the ring, lovers at home!?\nA yuri x pro wrestling comedy begins!\nSet in the world of women's professional wrestling! Arch rivals in the ring, lovers at home.\nA thrilling yuri x pro wrestling comedy begins! The\nhugely popular babyface \"Butterfly Cat (Haruka)\" and the ruthless heel \"The Wicked Witch of the West (Saeko).\"\nSparks fly in the ring, sending the audience into a frenzy. However, they have a secret no one knows. They\nare actually lovers living together.\nIn the ring, they fight no holds barred. But at home, sparks fly in a different way.\nBoth professional wrestling and romance are fascinating because they are complex.\nDon't miss anything, both in the ring and in their private lives.\nA unique yuri comedy begins, where the gap between love and battle explodes!\nThe gong of their battle and love is still ringing","スウィートヒート！",0,2288,"../assets/90c19ca5a764ab607396e52f.webp","https://www.mangago.me/read-manga/sweet_heat/",3867],["Strike Witches - Chissa-nya!! (Doujinshi)","Komaism",1,0,2,9.1,7,"0.6","","Strike Witches dj- Chissa-nya!!",2288,0,"../assets/2d16f930272c3d4f4b458465.webp","https://www.mangago.me/read-manga/strike_witches_chissa_nya_doujinshi/",3868],["Love Live! Dj - Rinmaki Ga Jare Au Hon","Amatou Enpitsu Keruri (nabekoukao)",1,1,1,9.5,4,"20.3.4","Pairing: Maki x Rin","ラブライブ! dj - りんまきがじゃれあう本; Love Live! dj - Rin & Maki Play Each Other",0,2289,"../assets/480f22779189e42f6940c734.webp","https://www.mangago.me/read-manga/love_live_dj_rinmaki_ga_jare_au_hon/",3869],["Touhou - Soul Doll - Hito no Katachi Mote Asobareshi Shoujo (Doujinshi)","Luxia Tairiku, Shuka Yuki",1,1,1,8.0,2,"20.12.4","Alice gets too caught up with her dolls that her life is in danger, but Reimu saves her.","人ノ形もてあそばれし少女; Touhou - Soul Doll - Hito no Katachi Mote Asobareshi Shoujo; Touhou - Soul Doll - The Girl Who Was Played by Dolls; Touhou dj - Soul Doll - Hito no Katachi Mote Asobareshi Shoujo; Touhou dj - Soul Doll - The Girl Who Was Played by Dolls",0,2290,"../assets/4a82793508169585535ec66c.webp","https://www.mangago.me/read-manga/touhou_soul_doll_hito_no_katachi_mote_asobareshi_shoujo_doujinshi/",3870],["The Girl's Magic Flute","Isoya Yuki",0,1,1,8.6,30,"30.2.6","","",2291,0,"../assets/564fe264c2df56cdd0d140fc.webp","https://www.mangago.me/read-manga/the_girl_s_magic_flute/",3871],["Short Cut","Tidak diketahui",1,1,1,6.4,10,"4.30","","",0,2291,"../assets/adc75e77327c82d7dd546836.webp","https://www.mangago.me/read-manga/short_cut/",3872],["Pocket Monsters - MizuLillie Comic (doujinshi)","Chori, Mokki",1,1,1,8.9,13,"20.4.6","","",2678,2292,"../assets/eb66823f3947d19785240caf.webp","https://www.mangago.me/read-manga/pocket_monsters_mizulillie_comic_doujinshi/",3873],["Love Steal","Yui_7",1,1,1,7.0,46,"30.6","","Kimashi!",2292,0,"../assets/4b880f9550212fc2e35be1e9.webp","https://www.mangago.me/read-manga/love_steal/",3874],["If Only It Had Been Love","OBATA Rui",1,0,9,8.7,160,"2.6","Nina reunites at university with Mao-senpai, whom she admired back in high school.\nBut senpai had quit music, taken up smoking, and was hanging out with a really shitty guy.\nNina tries to win back the senpai she once knew, but she finds a side of senpai she doesn’t recognize\n“I thought I was the one who understood you best.”\nA girl-meets-girl story in which feelings heavier than romance collide.","Isso, Koi dattara yokatta no ni; いっそ、恋だったらよかったのに; I Wish It Had Just Been Love",2293,0,"../assets/22960838b9f391159f7a2500.webp","https://www.mangago.me/read-manga/if_only_it_had_been_love/",3875],["So You're Not Alone, I Will","Remare Fujino",1,1,1,8.3,26,"4.30.3","At the end of class, Senri talks to her best friend Chisaki about how she's never able to spend time with her crush when he's always with his friend. Is there more than meets the eye here?","Anata ga Hitori ni nara nai ka ra Watashi wa; あなたがひとりにならないからわたしは",0,2293,"../assets/337c0951ce52d46c1dec336b.webp","https://www.mangago.me/read-manga/so_you_re_not_alone_i_will/",3876],["The Irregular at Magic High School Maidens of Cygnus","Satou Tsutomu, La-na",0,0,3,8.0,23,"21.6.17.1.12.3","Follows two girls named Arisa and Marika. Though raised as sisters, Arisa is one day entrusted to the elite Jumonji magical family, separating them for two years. Now, both are enrolled at First High School, and finally reunite.","Shin Mahouka Koukou no Rettousei: Cygnus no Otome-tachi・魔法科高校の劣等生　キグナスの乙女たち • Новый непутевый ученик в школе магии: Девы-Лебеди •",2294,0,"../assets/09d5717799eed4d27db4fc10.webp","https://www.mangago.me/read-manga/the_irregular_at_magic_high_school_maidens_of_cygnus/",3877],["The Idolm@ster Cinderella Girls Dj - Sweaty Summer","Aprico (umehara Ume), Majihima (bocha), Nocohica (yuika)",1,1,1,10.0,4,"0.20.4","","",0,2294,"../assets/b5adf401e004e00ad35516ad.webp","https://www.mangago.me/read-manga/the_idolm_ster_cinderella_girls_dj_sweaty_summer/",3878],["Love Live! dj: Wake Me Up Before You Go","Sagami",1,1,1,8.6,23,"4.30","Being a kid was great. If something bad happened, you could just bawl your eyes out and forget about it by dinnertime. You know the song: “If you’re happy and you know it, then your face will surely show it.” But then you grow up and now you can’t wear your heart on a sleeve anymore, and you don’t really know if you’re really happy or are you just pretending to be so you don’t draw attention to yourself. What does happy mean, again? It used to be so simple.\nAuthor’s pixiv comment: This is a two year-old book released at the NozoEli-only event “Sweet Sweet Sweet” held on February 21st, 2016. I’m not planning on reprints, so I’m releasing it. To everyone who bought it at the time, thank you so much. I can’t believe it’s been two years already…this is a story about Nozomi who wants to be woken.","",0,2295,"../assets/423f8b4c3021221f4ba17ba4.webp","https://www.mangago.me/read-manga/love_live_dj_wake_me_up_before_you_go/",3879],["Sempai ha Ohgataken.","Fuyume Saya",0,0,2,9.1,64,"6","Links:Author's BlogAuthor's PixivAuthor's Twitter","Senpai's a Big Dog.; 先輩は大型犬。",2296,0,"../assets/2ec73ac785c857477ee6ed56.webp","https://www.mangago.me/read-manga/sempai_ha_ohgataken/",3880],["Murderous Love (Doujinshi)","After Death, Chiki",1,1,1,8.0,2,"17.0.20.27.4.26","","",0,2296,"../assets/7b15f548ef7496ceedb6e6de.webp","https://www.mangago.me/read-manga/murderous_love_doujinshi/",3881],["Mahou Shoujo Madoka★Magicaj - MH holic (Doujinshi)","Ko Ru Ri And Makino",1,1,1,7.7,13,"20.2.6","","",2297,0,"../assets/53a4be020bdb2cc653cf728e.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magicaj_mh_holic_doujinshi/",3882],["Touhou - Tokaiha Neko to Noraneko no Hanashi. (Doujinshi)","K-TORACAT",1,1,1,4.0,3,"0.20.4.5","","Touhou dj - A Story About a City Cat and a Stray Cat; Touhou dj - Tokaiha Neko to Noraneko no Hanashi.; Touhou Project dj - A Story About a City Cat and a Stray Cat; Touhou Project dj - Tokaiha Neko to Noraneko no Hanashi.; 東方Project dj - 都会派猫と野良猫のはなし。",0,2297,"../assets/5c4fb806c9ec11083bbad3b7.webp","https://www.mangago.me/read-manga/touhou_tokaiha_neko_to_noraneko_no_hanashi_doujinshi/",3883],["Transient Bubble","Sugano Manami",1,1,1,8.5,142,"2.6","","泡沫; Utakata",2298,0,"../assets/0208119020ee136329946941.webp","https://www.mangago.me/read-manga/transient_bubble/",3884],["Love Live! Dj - Koukyou No Ba De Furachina Koui Nado Mitomemasen!","Shittori Oblate (tamifuru)",1,1,1,8.6,7,"0.20.3.4","Pairing: Maki x Nico","ラブライブ! dj - 公共の場で不埒な行為など認めません!; Love Live! dj - Don't Accept Unpardonable Acts at a Public Place!",0,2298,"../assets/da00d7e36e3b4c168f16e15e.webp","https://www.mangago.me/read-manga/love_live_dj_koukyou_no_ba_de_furachina_koui_nado_mitomemasen/",3885],["She's Not What I Expected","Mikawa Miso",1,1,1,9.1,171,"30.2.0.6.5","","",2299,0,"../assets/f65c788dbe20ad22b941ba50.webp","https://www.mangago.me/read-manga/she_s_not_what_i_expected/",3886],["Touhou - Kimi ga Kitara. (Doujinshi)","Shnva",1,1,1,10.0,1,"20.4","","Kimi ga Kitara.; Touhou - If You Come. (Doujinshi); 君が来たら。",0,2299,"../assets/8fb821b6c569a4041be1f83c.webp","https://www.mangago.me/read-manga/touhou_kimi_ga_kitara_doujinshi/",3887],["Touhou Project Dj - Watashi No Sanae Ga Konna Ni Kawaii Wake Aru!","Tomokichi, Yudokuya",1,1,1,7.4,24,"20.19.6","Pairing: Sanae x Suwako","東方Project dj - 私の早苗がこんなに可愛いわけある！; Touhou Project dj - My Sanae Can Be This Cute!",2300,0,"../assets/60cd608ddfcc877d6ea766e9.webp","https://www.mangago.me/read-manga/touhou_project_dj_watashi_no_sanae_ga_konna_ni_kawaii_wake_aru/",3888],["Touhou - Fruity (Doujinshi)","Monamuu-dou (Circle)",1,1,1,2.0,1,"20.4","Pairing: Reimu x Marisa","Touhou dj - Fruity",0,2300,"../assets/0a531d540d7f4ade75254891.webp","https://www.mangago.me/read-manga/touhou_fruity_doujinshi/",3889],["Touhou - Otome no Pride (Doujinshi)","DYNAMO (Circle)",1,1,1,7.5,4,"20.4","Kasen talks a lot, but Reimu never seems to listen. So one day she decides to adopt the opposite attitude instead.","乙女のプライド; Touhou Project dj - Maiden's Pride; Touhou Project dj - Otome no Pride",0,2301,"../assets/33140cd0d29d4f04165e09c3.webp","https://www.mangago.me/read-manga/touhou_otome_no_pride_doujinshi/",3890],["Animetamae! Tensei No Miko","Rebis",0,0,2,7.9,18,"0.19.22.6","Shinka and Sagiri, the two heroines of our story, fight yokai to protect people. In daily life, they attend school, and work as voice actresses. The story includes characters and elements loosely based on Japanese folklore, Shintoism and Buddhism.","あにめたまえ！ 天声の巫女",2302,0,"../assets/3192d6edf98ec72f2a0cead4.webp","https://www.mangago.me/read-manga/animetamae_tensei_no_miko/",3891],["Touhou Project Dj - Anata No Tonari Ni Kyou Mo Itai!","Neko No Sakegoto, Sazanami Mio",1,1,1,8.0,4,"20.2.4","From Gaku Gaku Animal Land:\nYoumu wants nothing more than spend some quality time with Yuyuko, but as luck would have it, she falls victim to a (rather lewd) curse.","Touhou Project dj - Today I Want to Be by Your Side Again!",0,2302,"../assets/d5386df49d7c576600c194bc.webp","https://www.mangago.me/read-manga/touhou_project_dj_anata_no_tonari_ni_kyou_mo_itai/",3892],["THE iDOLM@STER - flirt with (Doujinshi)","Nekokan (Circle)",1,1,1,0,0,"20.4","","THE iDOLM@STER dj - flirt with; The Idolmaster dj - flirt with",0,2303,"../assets/d9125b28045c096a069ec30f.webp","https://www.mangago.me/read-manga/the_idolmster_flirt_with_doujinshi/",3893],["Kin-iro Mosaic Anthology Comic I","Various",0,0,2,7.3,3,"0.3.4.5","Compilation of various stories and art by various authors like Sora Egumi, koi, and many more to coincide with the release of 1st season of the TV adaptation of Hara Yui's golden comedy, Kin-iro Mosaic.","Kiniro Mosaic Anthology Comic; Kinmoza! Anthology Comic; きんいろモザイク　アンソロジーコミック",0,2304,"../assets/a0cba0e10072d9d07de78a4d.webp","https://www.mangago.me/read-manga/kin_iro_mosaic_anthology_comic_i/",3894],["Saki - Kaju x Momo (Doujinshi)","Odawara Hakone",1,1,1,7.7,6,"0.20.2.3.4.5.22","This doujin has two parts. The first part is about the date we saw Yumi and Momo go on in a flashback during the anime, and is written from Yumi's perspective. The second part is about Yumi and Momo being alone in the club room and is written from Momo's perspective.","",0,2305,"../assets/e07334340a81a600b45097ef.webp","https://www.mangago.me/read-manga/saki_kaju_x_momo_doujinshi/",3895],["Love And Peace","Soborou",0,1,1,8.3,55,"2.0.6.22","Mamoru Koda, a high school boy who seeks a peaceful school life, has a special constitution. In order to protect the love and peace of the school, which is full of Yuri, he struggles alone even today without being seen by others. A school love peace comedy in which a stealthy boy with a scary face but a weak presence protects Hanazono!","らぶ あんど ぴーす",2306,0,"../assets/2e53949c38f2fdc4ece5984c.webp","https://www.mangago.me/read-manga/love_and_peace/",3896],["Touhou - Idakisu (Doujinshi)","Chihagura, Hachi",1,1,1,7.0,2,"20.4","Mokou finally defeats Kaguya and complete her impossible requests, only to forget what doing so means.","懐キス!",0,2306,"../assets/bc2a4d777c870a061c80e6e4.webp","https://www.mangago.me/read-manga/touhou_idakisu_doujinshi/",3897],["On the Other Side of the Two Mountains","Yuu",1,1,1,8.1,39,"14.30.4.1","","",0,2307,"../assets/11a23bd5391c2660e09fc115.webp","https://www.mangago.me/read-manga/on_the_other_side_of_the_two_mountains/",3898],["Love Live! Dj - Let's Get Married","Chocore",1,1,1,8.6,34,"20.6","Kotori x Umi","",2307,0,"../assets/0dc24a19c0d10fac2c8e38c6.webp","https://www.mangago.me/read-manga/love_live_dj_let_s_get_married/",3899],["Love Shines Brightly On Moonlit Nights","Meji Aniki",0,0,4,9.0,46,"3.4","","Datte Koi wa Tsukiyo ni Tomorukara, だって恋は月夜に灯るから",0,2308,"../assets/e9d997788a0062464a2cd5a2.webp","https://www.mangago.me/read-manga/love_shines_brightly_on_moonlit_nights/",3900],["Yurizon","Kurata Hideyuki",0,0,2,8.8,46,"6.0.2","This is a story set in the near future. One day, a cheerful but slightly shy high school girl, Ueshita Amami, receives an email from a mysterious sender saying, \"I love you.\" Although shaken by her first love confession, Amami heads to the meeting place written in the email, intending to meet the man and reject him properly. Little does she know that this is the beginning of a major incident that will shake the world. Girl meets...? A love story like no one has ever read before begins now!","ゆりゾン",2309,0,"../assets/af632f6a4d43572d15c3973c.webp","https://www.mangago.me/read-manga/yurizon/",3901],["A Zombie and Her Master","Sasasafu",1,1,1,9.1,44,"30.4","","",0,2309,"../assets/16314ec2a30b103e3c1cc5cb.webp","https://www.mangago.me/read-manga/a_zombie_and_her_master/",3902],["The Daily Life of Qiqi & Kaokao","奇三三Geedsai",0,0,3,8.8,54,"6.5","","奇奇和考考的日常",2310,0,"../assets/e90e05bb872bc9e73c41b8a1.webp","https://www.mangago.me/read-manga/the_daily_life_of_qiqi_kaokao/",3903],["Associate Professor Tsubaki's Curfew","Fukasaku Emi",1,1,1,8.6,10,"30.4","","",0,2310,"../assets/ac64b62397e70ba0eeba3a9a.webp","https://www.mangago.me/read-manga/associate_professor_tsubaki_s_curfew/",3904],["If Only Hina Is Still Alive","TSUMUGI Meme",0,0,3,8.9,35,"1.4.22.23","High school student Sora Ueno lives in a small mountain town, but she has never truly felt comfortable there. The only person she could open her heart to was her childhood friend, Hinako. However, on the night of the Minazuki Festival in 1984, Hinako mysteriously disappeared. Everyone in the village claimed it was a \"kamikakushi\"—a divine abduction—and they made little effort to search for her.\nYears passed, and in 1988, Hinako suddenly returned... looking exactly the same as she did four years earlier. After her \"return,\" Hinako faces fear and rejection from the villagers and slowly becomes isolated. Determined to protect her no matter what, Sora stays by her side. But soon, disturbing mysteries surrounding the town and Hinako's disappearance begin to surface...","ひなちゃんが生きてるなら, Hina-chan ga Ikiteru nara",0,2311,"../assets/95fd66e17589b4245bd34100.webp","https://www.mangago.me/read-manga/if_only_hina_is_still_alive/",3905],["Hidamari Sketch - Summer Delight","Stardust Cradle (circle) & Nagayama Yuunon",1,1,1,6.6,13,"20.19.30.6","","",2311,0,"../assets/f70fb27267a5005bad40dede.webp","https://www.mangago.me/read-manga/hidamari_sketch_summer_delight/",3906],["I Hope It's Sunny Tomorrow","Shino Hirofumi",1,1,1,9.4,222,"6","A oneshot about parents and their daughter.","Aku Harap Hari Esok Akan Cerah; あした天気になあれ; Ashita Tenki ni Naare",2312,0,"../assets/2c4a52a077b29ac613681210.webp","https://www.mangago.me/read-manga/i_hope_it_s_sunny_tomorrow/",3907],["Sound","Yamada Kanan",1,1,1,6.9,16,"4","[From Lililicious]:\nSound is an all-color short in which a scared girl relies on her friend for comfort, a friend who cares for her deeply.","",0,2312,"../assets/cb1a10e8b73792a914d302d0.webp","https://www.mangago.me/read-manga/sound/",3908],["Chaako-san's Little Cuties","Sugata Uri",0,1,1,9.2,46,"6.30.5","Oneshot from the yuri magazine Galette No.5.","",2313,0,"../assets/26ecc9795d667a3f49c65f48.webp","https://www.mangago.me/read-manga/chaako_san_s_little_cuties/",3909],["The Idolm@ster Dj - Out Of Touch","Marushin, Yoga Dojo",1,1,1,9.0,2,"20.4","Pairing: Hibiki x Haruka","",0,2313,"../assets/a0db4fb14fac0cccb0af5b09.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_out_of_touch/",3910],["Omeshi Asobase","Kasuga Sunao",1,1,1,7.8,26,"30.4","","",0,2314,"../assets/849b8d91886a9945ffccdf39.webp","https://www.mangago.me/read-manga/omeshi_asobase/",3911],["The Idolm@ster Dj - Kaede-san No Nana Idiri","Itsusuba No Clover, Kamizaki Yotsuba",1,1,1,7.6,9,"20.5.6","Pairing: Kaede x Nana","アイドルマスター dj - 楓さんのナナいぢり; The Idolm@ster dj - Kaede-san no Nana Ijiri; The Idolm@ster dj - Kaede-san's Teasing of Nana",2314,0,"../assets/e0b2245fdaa7781bbbcee47e.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_kaede_san_no_nana_idiri/",3912],["Mahou Shoujo Lyrical Nanoha - Atataka na Basho (Doujinshi)","Ameiro (Circle)",1,1,1,8.9,11,"20.6","","あたたかな場所; Mahou Shoujo Lyrical Nanoha dj - A Warm Place; Mahou Shoujo Lyrical Nanoha dj - Atataka na Basho",2315,0,"../assets/37b15c5ccc220327a80de76f.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_atataka_na_basho_doujinshi/",3913],["Touhou Dj - An Unexpected Encounter Of The Third Kind","Faintly Citrus",1,1,1,9.3,3,"20.30.4","","第三種不期遭遇",0,2315,"../assets/36593429a965ca264140e4ef.webp","https://www.mangago.me/read-manga/touhou_dj_an_unexpected_encounter_of_the_third_kind/",3914],["True Story","Neiigal",1,1,2,8.8,121,"6.3","From creator's pixiv:\nTrue story happening around.\nJust wanna draw them for memorizing","",2316,0,"../assets/f67d442960349e2f23bfbd31.webp","https://www.mangago.me/read-manga/true_story/",3915],["Visitor On A Moonlit Night","Kuramoto Kaya",1,1,1,7.5,11,"30.4.22","[From Lililicious]:\nVisitor on a Moonlit Night is a surprisingly sweet ghost story.","",0,2316,"../assets/1526e0d555170d12279487e1.webp","https://www.mangago.me/read-manga/visitor_on_a_moonlit_night/",3916],["Touhou - Touhou Kotatasu Gakari","Neko No Sakegoto (circle) & Sazanami Mio",1,1,1,7.3,18,"20.30.2.6","","Touhou dj - Touhou Kotatasu Gakari,; Touhou dj - Touhou Kotatasu Story,; 東方　炬燵係",2317,0,"../assets/97549f48135be1af56dcd657.webp","https://www.mangago.me/read-manga/touhou_touhou_kotatasu_gakari/",3917],["June Brider","Quro",1,1,1,8.7,6,"20.4.5","Doujin of Miyako and Yuno from Hidamari Sketch getting married and spending the day together as a married couple.","",0,2317,"../assets/0ce724b1fa11767c7adcc7b1.webp","https://www.mangago.me/read-manga/june_brider/",3918],["Mahou Shoujo Madoka★Magica - I'll be Here (Doujinshi)","Mitsu",1,1,1,8.6,14,"20.2.6","","Mahou Shoujo Madoka Magica dj - I'll be Here; Mahou Shoujo Madoka★Magica dj - I'll be Here; Puella Magi Madoka Magica dj - I'll be Here",2318,0,"../assets/b93d9ce9e0d664252e1460fc.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_ill_be_here_doujinshi/",3919],["Unbearable","Jyunai Kyo",1,1,1,6.8,10,"4","","くまっくま♥",0,2318,"../assets/7ad2edb0e3f4efc6e92cb2cd.webp","https://www.mangago.me/read-manga/unbearable/",3920],["A Girl Who Wants To Get Close With the Girl She Likes","Ano Amesuke",1,1,1,7.2,128,"1.2.6","Creator's Pixiv Creator's Twitter Creator's Fanbox","Sukinako ni Chikazukitai Onnanoko; 好きな子に近づきたい女の子",2319,0,"../assets/505c528bc67774d935de166f.webp","https://www.mangago.me/read-manga/a_girl_who_wants_to_get_close_with_the_girl_she_likes/",3921],["Touhou Dj - Hantendon","Unknown, Tamagoyaki",1,1,1,9.0,4,"0.20.4","","",0,2319,"../assets/2ba3eacbc8fd12262fcbe02c.webp","https://www.mangago.me/read-manga/touhou_dj_hantendon/",3922],["Interface (Kurogane Ken)","Kenn Kurogane",1,1,1,7.9,33,"3.1.6.25.30","One day, a girl was given a beautiful locket by another girl who said that it represented herself. All the girl now wants is to find the locket's creator once more, and her search leads her to Kitamoto-sensei and her Handicrafts club. However, Kitamoto-sensei seems more than reluctant to help her...","",2320,0,"../assets/a298b1c1a24cb7e0e68aeb6b.webp","https://www.mangago.me/read-manga/interface_kurogane_ken/",3923],["Love Live! Dj - Rely On Me","Araco",1,1,1,9.0,4,"0.20.1.4","Maki X Nico","",0,2320,"../assets/8233a8a1f7950fe6cccd3fbd.webp","https://www.mangago.me/read-manga/love_live_dj_rely_on_me/",3924],["Catcher in the Rhyme","SEGAWA Noburu",0,0,2,8.0,23,"3.6","A yuri story about a rap club at an all-girls school, but later a male trap character appears in the series.","キャッチャーインザライム",2321,0,"../assets/a1ffa9d9cfde78e79ac96adc.webp","https://www.mangago.me/read-manga/catcher_in_the_rhyme/",3925],["Love Live! - UNI  (doujinshi)","Might Shiganai",1,1,2,0,0,"20.4","Pairing: Nico x Nozomi.","",0,2321,"../assets/667151c30c32281be93c4737.webp","https://www.mangago.me/read-manga/love_live_uni_doujinshi/",3926],["Hinatama Phase","Saori",1,1,1,7.3,15,"30.6","","",2322,0,"../assets/f75729f1acd65e2d57d1c49f.webp","https://www.mangago.me/read-manga/hinatama_phase/",3927],["K-on! Dj - Love Letter No Tsumugi Kata","Hybrid Soul (charlie)",1,1,1,8.8,5,"20.4","Pairing: Ritsu x Mio","けいおん! dj - ラブレターのつむぎかた; K-ON! dj - How to Make a Love Letter",0,2322,"../assets/cb5de265ef02c48d6cfe4c48.webp","https://www.mangago.me/read-manga/k_on_dj_love_letter_no_tsumugi_kata/",3928],["A Girl Who Gives Indirect Kisses Everyday and the Girl Who Lets Her","Shiratama Moti",0,1,1,7.8,100,"6.30","","毎日、間接キスをさせる娘とさせられる娘",2323,0,"../assets/67ceacde64eccbf54e6993ab.webp","https://www.mangago.me/read-manga/a_girl_who_gives_indirect_kisses_everyday_and_the_girl_who_lets_her/",3929],["Mahou Shoujo Madoka★Magica - Freeloader in the False City (Doujinshi)","GRINP",1,1,1,7.3,3,"20.4","","Mahou Shoujo Madoka Magica dj - Freeloader in the False City; Puella Magi Madoka Magica dj - Freeloader in the False City",0,2323,"../assets/46f06e01408187d0c0c79aee.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_freeloader_in_the_false_city_doujinshi/",3930],["Touhou - Recovering from Summer Fatigue with a Maid (Doujinshi)","PERSONAL COLOR",1,0,2,6.0,3,"20.12.2.4.5","","Touhou Project dj - Recovering from Summer Fatigue with a Maid",0,2324,"","https://www.mangago.me/read-manga/touhou_recovering_from_summer_fatigue_with_a_maid_doujinshi/",3931],["Rocks And Murderous Intents","YAJIKA Chinami",1,1,1,8.8,41,"30.6","","",2325,0,"../assets/a0aef046d36adb0b19eb5218.webp","https://www.mangago.me/read-manga/rocks_and_murderous_intents/",3932],["To Have Been Born, to Have Met You","Fuu",0,1,1,9.3,8,"4","","",0,2325,"../assets/c00cba28b20e64e06f2668a9.webp","https://www.mangago.me/read-manga/to_have_been_born_to_have_met_you/",3933],["Sugar Spot","Matsuzaki Miyuki",1,1,1,8.0,17,"4.5","","",0,2326,"","https://www.mangago.me/read-manga/sugar_spot/",3934],["More Social Anxiety Vs Yuri","Sodapop",1,1,4,8.9,81,"0.6.30","Continuation of “Social Anxiety vs Yuri”. A socially anxious girl gets a job and endures flirtations from her cute boss, customers, and co-worker.","",2327,0,"../assets/e3634cf1a0aeb224b65ab317.webp","https://www.mangago.me/read-manga/more_social_anxiety_vs_yuri/",3935],["Teasing After School","Shiime",0,1,1,9.4,47,"4.30.3","Artist's Twitter: https://twitter.com/si1_1me\nArtist's Pixiv: https://www.pixiv.net/en/users/3637543\nRaw: https://www.pixiv.net/en/artworks/73443627","Houkago no Ijiwaru; 放課後のいじわる",0,2327,"../assets/3c1d6f2f5607d8cbc9919f0f.webp","https://www.mangago.me/read-manga/teasing_after_school/",3936],["Senki Zesshou Symphogear dj: Kizuna no Yukue","Atori Rei",1,1,1,8.8,13,"20.6.30","","",2328,0,"../assets/31cf306393e29897a0faff12.webp","https://www.mangago.me/read-manga/senki_zesshou_symphogear_dj_kizuna_no_yukue/",3937],["The All Girls Mahjong Club Is Doing Club Activities!","Hakamada Mera",1,1,1,7.7,7,"4","","",0,2328,"../assets/9078d177160a160212993842.webp","https://www.mangago.me/read-manga/the_all_girls_mahjong_club_is_doing_club_activities/",3938],["The Otaku Girl and the Girl She's Dating","Shimi Iriko",1,1,2,9.1,180,"30.2.0.6.20.3","","",2329,0,"../assets/c64f733fb0628d79b0e1cbf2.webp","https://www.mangago.me/read-manga/the_otaku_girl_and_the_girl_she_s_dating/",3939],["Mahou Shoujo Madoka Magica dj - Sakura Miki 2M","MOMOYA Chika, Momoya Chika",1,1,1,8.7,3,"20.4","","",0,2329,"../assets/7c1cb6c6f2cc44c01bf79adb.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_sakura_miki_2m/",3940],["A O̶n̶c̶e̶- T̶w̶i̶c̶e̶- Many Times-in-a-Lifetime Encounter","Ane Ido",1,1,1,8.5,174,"30.2.6.5","","",2330,0,"../assets/b606c4aa74ca350560f35eaa.webp","https://www.mangago.me/read-manga/a_o_n_c_e_t_w_i_c_e_many_times_in_a_lifetime_encounter/",3941],["The Worst Valentine's Day Ever!","Kawai Rou",1,1,1,8.0,59,"4","https://www.pixiv.net/en/artworks/87891384","Saiaku Valentine; 最悪バレンタイン",0,2330,"../assets/bd64c16a005037441516cb37.webp","https://www.mangago.me/read-manga/the_worst_valentine_s_day_ever/",3942],["Pastry Manager and the Part-timer - White Day","Aoaji Saio",1,1,1,8.8,27,"20.6.4.30","No Description.","",2688,2331,"../assets/9c3d59737fe050a96774bbc3.webp","https://www.mangago.me/read-manga/pastry_manager_and_the_part_timer_white_day/",3943],["Big Sister Mode","Namori",1,1,1,7.6,28,"0.30.3.4.5","","",0,2332,"../assets/832d08c7041b6280a90c6c19.webp","https://www.mangago.me/read-manga/big_sister_mode/",3944],["Allegro Break! (Aikatsu!)","Shinoasa",1,1,1,7.9,19,"0.20.6","","",2333,0,"../assets/78f619e8f7a59a3518298731.webp","https://www.mangago.me/read-manga/allegro_break_aikatsu/",3945],["Kantai Collection -KanColle - Dojo (doujinshi)","Kisetsu",0,0,2,6.6,7,"20.4","","",0,2333,"../assets/5a8c85d41cf724b35a5d6297.webp","https://www.mangago.me/read-manga/kantai_collection_kancolle_dojo_doujinshi/",3946],["Touhou - Marisa Ijiri (Doujinshi)","Hitomishiri (Circle)",1,1,1,8.0,3,"0.20.12.2.4","Marisa wants to look more attractive to Patchouli. She might not have recruited the best help for the task though…","Touhou Project dj - Marisa Ijiri; Touhou Project dj - Toying with Marisa",0,2334,"../assets/f3cce0e4cd5f7ae9a6657579.webp","https://www.mangago.me/read-manga/touhou_marisa_ijiri_doujinshi/",3947],["Marble Colour","FUJIEDA Miyabi",1,1,1,9.5,8,"0.2.4.5","Arise and Hinako from Stay Tune visit The Amber Tea House...","Marble Color,",0,2335,"../assets/93f8c8ae80ec43cb0ef9e634.webp","https://www.mangago.me/read-manga/marble_colour/",3948],["Mahou Shoujo Madoka Magica - Madoka!  Madoka!  Kaname-san! (Doujinshi)","Koruri-ya (Circle)",1,1,1,7.5,8,"20.6","","まどか!マドカァ!カナメサン!; Mahou Shoujo Madoka Magica dj - Madoka! Madoka! Kaname-san!; Puella Magi Madoka Magica dj - Madoka! Madoka! Kaname-san!",2336,0,"../assets/75787ce9ad78bde479095614.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_madoka_madoka_kaname_san_doujinshi/",3949],["The Idolm@ster Dj - Popcorn Tone","Hanaji (r)",1,1,1,3.0,2,"20.1.4","Pairing: Natsuki x Riina","",0,2336,"../assets/488cb901d43d29109b95d1f2.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_popcorn_tone/",3950],["Gochuumon Wa Usagi Desu Ka? Dj - Chimame Horoyoi Party + Omake Bon","Tousaki Shiina",1,1,1,6.5,15,"20.6","Chino x Maya x Megumi","",2337,0,"../assets/a0357aeb6bd0a263b4979bac.webp","https://www.mangago.me/read-manga/gochuumon_wa_usagi_desu_ka_dj_chimame_horoyoi_party_omake_bon/",3951],["Sketch from the Heart","Hiro Hoshiai",1,1,1,8.5,8,"3.4.30","A girl joins the art club to get closer to the girl she likes.","",0,2337,"../assets/dbdb98b31bda9d69a9be580d.webp","https://www.mangago.me/read-manga/sketch_from_the_heart/",3952],["Hatsukoi Re - Rutorippu","Nagayama Yunon",0,1,1,9.3,16,"4.6.0.2","","初恋＊れ〜るとりっぷ,",2690,2338,"../assets/84ab62bcfc2bd466e18175ee.webp","https://www.mangago.me/read-manga/hatsukoi_re_rutorippu/",3953],["Touhou Project Dj - Sharing Their Loneliness","Atkinson (atoki)",1,1,1,8.9,14,"20.6","","Futarikiri no Kodoku",2338,0,"../assets/18519a11b861789f43121c36.webp","https://www.mangago.me/read-manga/touhou_project_dj_sharing_their_loneliness/",3954],["In 10 Years, Even Nine-Tailed Foxes Change","Dotoram",0,0,2,9.2,43,"1.12.2.4.6.7","A nine-tailed fox takes in a girl named Hangil, who asks to be eaten in ten years.\nBut as the promised ten years draw to a close, the fox finds herself flustered by Hangil’s increasingly bold advances???!","10년이면 구미호도 변한다",2691,2339,"../assets/54c18c3b1cd7fdddb758825a.webp","https://www.mangago.me/read-manga/in_10_years_even_nine_tailed_foxes_change/",3955],["Harem Protagonist","Rokuromi",1,0,2,7.7,56,"0.29.3.6","","",2339,0,"../assets/d1cfc3983be25d0e65c16659.webp","https://www.mangago.me/read-manga/harem_manga_protagonist/",3956],["Hurray For the Magical Seashell!","Teethteethgary",0,1,1,7.2,36,"4.6.0.20.30","Kokoro is looking for something fun to do, and what better way to find an answer than ask a magical seashell?\nA short parody.\nOriginally posted on: https://twitter.com/teethteethgary","",2692,2340,"../assets/9455fb289f574596468b1b83.webp","https://www.mangago.me/read-manga/hurray_for_the_magical_seashell/",3957],["Me and Her Are...","Yui Asube",1,1,1,8.3,106,"1.6","","Watashi to Kanojo wa; 私と彼女は",2340,0,"../assets/c2648858c6eca6c9a885fc7e.webp","https://www.mangago.me/read-manga/me_and_her_are/",3958],["Matching","Shiomi Naru",0,1,1,8.8,117,"6.30","[url=https://www.pixiv.net/en/users/52906113][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/shiomi_naru][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Osoroi; お揃い",2341,0,"../assets/80d9571626477b5f8698c4f2.webp","https://www.mangago.me/read-manga/matching/",3959],["Touhou - I’m Happy that You’re Here (doujinshi)","Kirero",0,0,2,10.0,2,"0.20.2.4","A few one shots that are loosely related to each other","Kimi Arite Koufuku; Yashoku no Kimi ni Kuchizuke wo.; 君ありて幸福; 夜色の君にくちづけを。",0,2341,"../assets/7d4435fe063fb2c24d6cbea3.webp","https://www.mangago.me/read-manga/touhou_i_m_happy_that_you_re_here_doujinshi/",3960],["The Student Who Never Graduate","Ershiye",0,0,3,6.0,19,"7.16.6.23.2.22","My memory will forever remain in the year I took the college entrance exams.\" In the May of 2016, a high school senior at a small town's prestigious high school fell to her death and was ruled a suicide. Two years later, senior Yinzhe was welcomed into a new classroom on the top floor. Due to his unsatisfactory science grades in his junior year, he was forced to join the literature class. As the workload for supplemental courses slowly overwhelmed him, \"hallucinations\" started to occur... An unescapable nightmare-like high school life... Yet as now he looks back, he suddenly realized he could no longer feel the flow of time after the college entrance exams.","永不毕业生",2342,0,"../assets/79e62a0e0a0b449d9edc3b59.webp","https://www.mangago.me/read-manga/the_student_who_never_graduate/",3961],["Touhou Project Dj - Aka To Shiro No Kekkai","Kajimura Market (kajimura Kajima)",0,0,2,8.0,1,"0.20.19.4","Pairing: Marisa x Reimu","赤と白の結界~白編~; 赤と白の結界~赤編~; Touhou Project dj - Barrier of Red and White",0,2342,"../assets/8cea1e2a498423198f7b1319.webp","https://www.mangago.me/read-manga/touhou_project_dj_aka_to_shiro_no_kekkai/",3962],["Surprise Christmas","Sal Jiang",0,1,1,8.0,127,"6.0.30","","",2343,0,"../assets/f3abdf30fdee000efe1f264e.webp","https://www.mangago.me/read-manga/surprise_christmas/",3963],["Kaoriya-san no Matoi-san","MORIMASA Midori",0,0,7,9.4,24,"4.2.5","","香り屋さんの纏さん",0,2343,"../assets/c40d97720df05e0315442115.webp","https://www.mangago.me/read-manga/kaoriya_san_no_matoi_san/",3964],["Strike Witches dj - Present","Kinniku Tarou",1,1,1,8.1,23,"0.6.20","","",2344,0,"../assets/a271ec114644ccd27c690dbb.webp","https://www.mangago.me/read-manga/strike_witches_dj_present/",3965],["Touhou - ETERNAL MEEK (Doujinshi)","Yatsu Wa Kamei (Circle)",0,1,1,9.0,2,"20.4","Remilia and Sakuya talk about the red string of fate.","Touhou dj - Eternal Meek",0,2344,"../assets/fff641657f004236881770cc.webp","https://www.mangago.me/read-manga/touhou_eternal_meek_doujinshi/",3966],["Dokidoki! PreCure - Tamani wa Ofutari-sama (Doujinshi)","Rkaffy (Circle)",1,1,1,8.4,11,"20.6","","Dokidoki! PreCure dj - Tamani wa Ofutari-sama",2345,0,"../assets/86190c6ac990c5e4bc3f0305.webp","https://www.mangago.me/read-manga/dokidoki_precure_tamani_wa_ofutari_sama_doujinshi/",3967],["Mahou Shoujo Lyrical Nanoha Dj - Baby Sweet Berry Love","Kohagura. (kohaku.)",0,1,1,9.0,4,"20.4","Pairing: Nanoha x Fate","",0,2345,"../assets/b43b2077bc1c1a34f760e9ef.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_dj_baby_sweet_berry_love/",3968],["Senki Zesshou Symphogear Dj - Bedurfnis","Hb (futoo)",1,1,1,7.7,15,"20.6","Pairing: Maria x Tsubasa","",2346,0,"../assets/969f8024a9a85333025b7b86.webp","https://www.mangago.me/read-manga/senki_zesshou_symphogear_dj_bedurfnis/",3969],["Hidamari Sketch - June Brider (doujinshi)","Quro",1,1,1,8.0,1,"20.4.5","Doujin of Miyako and Yuno from Hidamari Sketch getting married and spending the day together as a married couple.","ジューンブライダー",0,2346,"../assets/0ce724b1fa11767c7adcc7b1.webp","https://www.mangago.me/read-manga/hidamari_sketch_june_brider_doujinshi/",3970],["Akuryou","Watagiri Saya",0,1,1,8.3,33,"4.30.3.22","https://www.pixiv.net/en/artworks/77797752","Evil Spirit; 悪霊",0,2347,"../assets/5089a66dc47a2b9ba7b99072.webp","https://www.mangago.me/read-manga/akuryou/",3971],["I Think About You All the Time","Tidak diketahui",0,1,1,8.3,23,"6","","",2347,0,"../assets/481335e38d8a1d2cdd1d57eb.webp","https://www.mangago.me/read-manga/i_think_about_you_all_the_time/",3972],["Fuyu no Hanashi","Caramel Crunch",1,1,1,8.3,79,"2.3.6","Short 'n sweet yuri fluff.","",2348,0,"../assets/6ae073b0e32defb4f10ff6b5.webp","https://www.mangago.me/read-manga/fuyu_no_hanashi/",3973],["Aikatsu! Dj - Suki Nano","107e (juu), 107e (naeto)",1,1,1,7.0,4,"20.4","Pairing: Ran x Sora","アイカツ! dj - スキナノ; Aikatsu! dj - It's Love, After All; Aikatsu! dj - Sukinano",0,2348,"../assets/4e46ab9caf131d8dd026f00c.webp","https://www.mangago.me/read-manga/aikatsu_dj_suki_nano/",3974],["Yamato Bambies Yuri Collection","Yamato Bambies",1,1,1,7.4,20,"19.0.4.22","A collection of yuri shorts by the author.","",0,2349,"../assets/5e7e6e69c5e4744ea2c0d1d2.webp","https://www.mangago.me/read-manga/yamato_bambies_yuri_manga_collection/",3975],["Mahou Shoujo Lyrical Nanoha - Yuudachi (Doujinshi)","Kuri Koro. (Circle)",1,1,1,8.7,15,"20.6","","夕立; Mahou Shoujo Lyrical Nanoha dj - Evening Rain; Mahou Shoujo Lyrical Nanoha dj - Yuudachi",2349,0,"../assets/4957a2b11e1cbcbde94e93ee.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_yuudachi_doujinshi/",3976],["Quintet×Question","Dagger-san",0,1,1,8.0,19,"2.15.4.1","","",0,2350,"../assets/7efb5f00982ca7e205f2a1b9.webp","https://www.mangago.me/read-manga/quintet_question/",3977],["A Story About an Indecisive Girl Caught Between Her Girlfriend and Ex-Girlfriend","Watari Sae",0,1,1,8.5,36,"4","","優柔不断な女子が今カノと元カノに挟まれる話",0,2351,"../assets/8433812180e542b358e6d453.webp","https://www.mangago.me/read-manga/a_story_about_an_indecisive_girl_caught_between_her_girlfriend_and_ex_girlfriend/",3978],["If I Had to Give This Feeling a Name","Ainame",1,1,1,8.6,122,"16.30.2.6.20","Ran's heart races; she has a head full of thoughts about Moca; Ran wants to walk alongside her all the time. What is this feeling?\n(BanG Dream! Girls Band Party! Mitake Ran x Aoba Moca)","",2352,0,"../assets/ca3bb67c95fb395cf6b149fb.webp","https://www.mangago.me/read-manga/if_i_had_to_give_this_feeling_a_name/",3979],["The Idolm@ster Dj - Garasu No Amedama","Teromeana (gusutafu)",1,1,1,8.0,1,"20.4","Pairing: Kanade x Syuko","THE IDOLM＠STER dj - 硝子の飴玉; The Idolm@ster dj - Glass Candy",0,2352,"../assets/a57a005568cb8b5f018281f7.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_garasu_no_amedama/",3980],["Ten Second Kiss Cooldown Game","Shiratama Moti",1,1,1,7.9,69,"19.30.0.6.5","","",2353,0,"../assets/77d9341139ab7caee2797a04.webp","https://www.mangago.me/read-manga/ten_second_kiss_cooldown_game/",3981],["Blooms in Sunny Places","Sengoku Hiroko",1,1,1,8.3,14,"4","","",0,2353,"../assets/a436aa0376abbcc0ae3a0139.webp","https://www.mangago.me/read-manga/blooms_in_sunny_places/",3982],["The Afterschool Angel","Ramuta",1,1,1,7.6,37,"4.6.3","","Houkago no Tenshi; 放課後の天使",2696,2354,"../assets/e792d808d1d11f9ea86c70ce.webp","https://www.mangago.me/read-manga/the_afterschool_angel/",3983],["My Favorite Vtuber Is My Student and I'm Her Artist!?","Banno",0,0,4,8.0,29,"21.6.0.2","Karasawa Kazuki is a university student who wants to become an art teacher, and is middle of teaching-training. However, she's bothered by her student Tsubosaki Mimi, who gets involved with her at her teaching practice.\nKazuki finds solace in watching the VTuber \"Tsubomi,\" who is her favorite VTuber But then she finds out that Mimi is Tsubomi's true identity...! Her favorite VTuber is her student, and the artist she admires is her teacher...!\nA new sensation of VTuber x Yuri romantic comedy has begun!","Oshi V ga Oshiego de Watashi ga Mama de!? • 推しVが教え子で私がママで！？",2354,0,"../assets/6e5910888ba8f33a9aa99e02.webp","https://www.mangago.me/read-manga/my_favorite_vtuber_is_my_student_and_i_m_her_artist/",3984],["The Married Moon and Sun","Ayame Gonta",1,1,1,8.9,164,"6.12","[url=https://www.pixiv.net/en/users/552238][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/aya_gon][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Kekkonshita Tsuki to Taiyou; 結婚した月と太陽",2355,0,"../assets/cbd604c350a0d20f0ece4e47.webp","https://www.mangago.me/read-manga/the_married_moon_and_sun/",3985],["What Should We Do Today?","Sasuke",0,0,3,9.4,23,"4.1.5","From the author of False Marigold, Sasuke, it's the story of two roommates putting life off together.\nCorporate employee Yuuri Basha's life was nothing but work... Nothing but a cog in the machine, day in day out. With her mind set on escape, she reunites with her childhood friend, Ayaka Oshiroi, for the first time in forever. However, Ayaka's life had turned out all too similar to her own. And then...\n\"Can we be kids together again?\"\nFrom that point on, their lives as wage slaves grind to a halt, heralding the beginning of their escape together under one roof.","Kyou wa Nani Shou?, きょうはなにしよう？",0,2355,"../assets/2d32e1a6bc1a42a8179ee284.webp","https://www.mangago.me/read-manga/what_should_we_do_today/",3986],["Princess Next Door","Cocorostake (circle), Isarai Kanara",0,1,1,9.0,45,"6.20.30.5","A Story of a girl meeting a princess. Smol Lisa and smol Yukina.\n[b]Links:[/b]\n[*][url=https://www.pixiv.net/member.php?id=4323650]Author's Pixiv[/url]\n[*][url=https://twitter.com/aranashi123/]Author's Twitter[/url]","Tonari no ie no o-himesama; 隣の家のお姫様",2356,0,"../assets/578f38374bb7622e3b14ff76.webp","https://www.mangago.me/read-manga/princess_next_door/",3987],["Touhou Project Dj - Filled With Lots Of Love","Millet Soup",1,1,1,8.0,1,"20.4","Shinki comes visiting Alice and proceeds to be embarrassing in the way only moms can.","",0,2356,"../assets/fb68df5e5361fa0ec8ff5ca6.webp","https://www.mangago.me/read-manga/touhou_project_dj_filled_with_lots_of_love/",3988],["Noir - Beware of Coppelia! (Doujinshi)","Harukaze Soyogu, Kingin Dougan, Nekotohato, Puroton, Sasa, Shiina Kouki, Takemaru, Tattou, Touno_y, Yoshizuki Minoru",0,0,9,6.8,5,"6.17.0.20","A doujin anthology released by the circle Katuraya, celebrating the 10th anniversary of Noir.","",2357,0,"../assets/8bc730ec1f08baf77d45b503.webp","https://www.mangago.me/read-manga/noir_beware_of_coppelia_doujinshi/",3989],["Evangelion - Saisho no Evangelion: Shoki Settei no Shoujotachi (Doujinshi)","Michiru Shiduki",1,1,1,7.3,3,"20.4","","最初のEVANGELION 初期設定の少女たち",0,2357,"../assets/c75e752c67cb850ebe6a6005.webp","https://www.mangago.me/read-manga/evangelion_saisho_no_evangelion_shoki_settei_no_shoujotachi_doujinshi/",3990],["Touhou Project Dj - Chuunibyou Wa Tsuukagirei","Kirin Tarou, Maximum Dearka",1,1,1,10.0,1,"0.20.4","","東方Project dj - 中二病は通過儀礼",0,2358,"../assets/e091401bca60082ef00d631f.webp","https://www.mangago.me/read-manga/touhou_project_dj_chuunibyou_wa_tsuukagirei/",3991],["Mahou Shoujo Lyrical Nanoha Dj - Incomplete Combustion","Kagekatsu, Mekimeki Oukoku, Teruko",1,1,1,8.4,30,"0.20.6","Pairing: Nanoha x Fate","",2359,0,"../assets/15d9a373bccba7f89ecef4de.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_dj_incomplete_combustion/",3992],["@Around Kabuki-cho, Shinjuku, Midnight","Taiyaki",0,1,1,8.1,27,"4.30","","",0,2359,"../assets/a032208f898ceb089ccd80c7.webp","https://www.mangago.me/read-manga/around_kabuki_cho_shinjuku_midnight/",3993],["Love and Lifespan","Kawai Rou",0,1,1,9.0,57,"4.30.22","https://www.pixiv.net/en/artworks/85333862","Koi to Jumyō; 恋と寿命",0,2360,"../assets/671e30ed033ec7fa38e018cd.webp","https://www.mangago.me/read-manga/love_and_lifespan/",3994],["R-18 Corner","Mochi Au Lait",1,1,1,6.9,46,"20.6.30","A woman often visits a video rental store to check out foreign drama DVDs. Unfortunately, that section is right next to the R18 corner. One day, she witnesses two girls go inside...","",2360,0,"../assets/73d01a1c2eae26e7dc7ca274.webp","https://www.mangago.me/read-manga/r_18_corner/",3995],["Whispering You a Love Song Comic Anthology","Aono Shimo, Aono Nachi, Yuama, Nekotarou Mukunoki, Nanatsu, Utatane Yuu, Itou Hachi, Kaneda Yousuke, Miman, Aotsubaki Toto, Haruhana Aya, Sikasika, Minumi, Torii Shiduku",0,0,3,9.3,38,"6.1.2.3","The first official \"Sasayaku You ni Koi o Utau'\" comic anthology is here! Talented authors with unique styles tell stories that begin with a crush at first sight.\n[Participating Authors] COVER: Aono Nachi. ILLUSTRATIONS: Yosuke Kaneda, Miman.","Sasayaku You ni Koi wo Utau Koushiki Comic Anthology • ささやくように恋を唄う　公式コミックアンソロジー",2361,0,"../assets/3bbc6c46ad2fd84f1543807d.webp","https://www.mangago.me/read-manga/whispering_you_a_love_song_comic_anthology/",3996],["Natsu ga Owatte mo Atsui","Sengoku Hiroko",1,1,1,7.7,12,"4","A story about two friends flirting in the summer heat.","Summer's Over, But It's Still Hot",0,2361,"../assets/622fcb7add47975117186e12.webp","https://www.mangago.me/read-manga/natsu_ga_owatte_mo_atsui/",3997],["Chocolate-covered Almonds","Nohara Mini",1,1,1,5.2,20,"1.4","In Nohara Mini's \"Chocolate-Covered Almonds,\" a woman thinks about someone from her past.","Миндаль в шоколаде",0,2362,"../assets/3218aa8da01083fdb632a484.webp","https://www.mangago.me/read-manga/chocolate_covered_almonds/",3998],["Mahou Shoujo Madoka Magica Dj - Melty Kiss","Momoya Chika, Yawaragi Bin",1,1,1,9.2,5,"20.4","Kyouko x Sayaka","",0,2363,"../assets/ba16877e9163b7cf430f579d.webp","https://www.mangago.me/read-manga/mahou_shoujo_madoka_magica_dj_melty_kiss/",3999],["You don't have to find it all the time","@amenbo_fiber",0,1,1,9.2,51,"4","","ずっと見つからなくていい。",0,2364,"../assets/e1b8dae0431851af0a4124cd.webp","https://www.mangago.me/read-manga/you_don_t_have_to_find_it_all_the_time/",4000],["Touhou - The Sick Magician (Doujinshi)","Cloud Palette, Akanagi Youto",1,1,1,8.3,13,"20.6","Alice gets sick, and Marisa wants to take care of her. Just as cute as it’s simple.","風邪ひきの魔法使い; Kaze Hikino Mahoutsukai",2364,0,"","https://www.mangago.me/read-manga/touhou_the_sick_magician_doujinshi/",4001],["The Idolm@ster dj - Blue Orange","Ume Aoki (APRICOT+)",1,1,1,7.2,5,"0.6.30.20","","",2365,0,"../assets/0c75a37d3f0379edd2b09b24.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_blue_orange/",4002]];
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
