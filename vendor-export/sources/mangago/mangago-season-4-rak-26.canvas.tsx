import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 26";
const SUMMARY = "Rak 26 (Season 4): Manga #3.451–#3.588 · 138 manga · dari yang paling populer.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai) · Season 4 · Rak 26";
const SUB = "Season 4 · Manga #3.451–#3.588 · 138 manga · dari yang paling populer";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"← Beranda katalog","sub":"Rak Manga Mangago (Yuri & Shoujo Ai)","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":false},{"key":"s4","title":"← Season 4 · Rak 25–32","sub":"Daftar rak season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false},{"key":"m25","title":"Rak 25","sub":"#3.313–#3.450 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a93fae27-2e0f-4263-97a2-ed5e14dc561e","current":false},{"key":"m26","title":"Rak 26","sub":"#3.451–#3.588 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4808fafd-78f7-4f78-9ce9-6b4dcdeada97","current":true},{"key":"m27","title":"Rak 27","sub":"#3.589–#3.726 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4b2260b1-8760-492d-b0aa-842ae0c678c7","current":false},{"key":"m28","title":"Rak 28","sub":"#3.727–#3.864 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5296931e-fb3e-4180-b929-cb601dd7e7ed","current":false},{"key":"m29","title":"Rak 29","sub":"#3.865–#4.002 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/d7ea7045-b497-4cd1-9004-f82c1f004a14","current":false},{"key":"m30","title":"Rak 30","sub":"#4.003–#4.140 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/87ed2e64-5024-4428-9de1-32283e7e8edd","current":false},{"key":"m31","title":"Rak 31","sub":"#4.141–#4.278 · 138 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/12730282-144a-45ce-8a3a-0d01efae7272","current":false},{"key":"m32","title":"Rak 32","sub":"#4.279–#4.415 · 137 manga","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d7f6605-75c5-4ee7-a850-24bb5dd0807c","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [["Love Live! dj: Look at Me","Joi",1,0,3,9.0,4,"2.1.20.4","Three-part of NicoPana story!","",0,2040,"../assets/3c025f3bcf651a1d5946ae26.webp","https://www.mangago.me/read-manga/love_live_dj_look_at_me/",3451],["Touhou Project Dj - Sweet Catastrophe","Gp-kids",1,1,1,9.2,5,"20.30.2.4.5","","",0,2041,"../assets/ad8654fc43bfac254c76ba78.webp","https://www.mangago.me/read-manga/touhou_project_dj_sweet_catastrophe/",3452],["A Hero Without Enemies","Teethteethgary",0,1,1,6.8,38,"4.6.20.30","Misaki reflects on her time with Kokoro.\nOriginally posted on: https://twitter.com/teethteethgary","",2567,2042,"../assets/95be843dce705e5b270242f1.webp","https://www.mangago.me/read-manga/a_hero_without_enemies/",3453],["Nanpa otoko ni karamareta Yuri-puru no Hanashi","Nauchi",1,1,1,9.1,251,"30.5.6","","ナンパ男に絡まれた百合ップルの話",2043,0,"../assets/1832131c6edcfb107a1fbbc2.webp","https://www.mangago.me/read-manga/nanpa_otoko_ni_karamareta_yuri_puru_no_hanashi/",3454],["The Idolm@ster Dj - Bukiyouna Otonatachi","Sunezumi Fauvisme (jingo Kajiki)",1,1,1,8.7,14,"20.1.2.4","Pairing: Kaede x Miyu","THE IDOLM@STER dj - 不器用な大人たち; The Idolm@ster dj - Awkward Adults",0,2043,"../assets/f7c1bddef26689ec1e6eeb6a.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_bukiyouna_otonatachi/",3455],["Sora No Woto Dj - Kananoe!","Hi-flier (rekurie-ru)",1,1,1,7.9,31,"20.6","Pairing: Kanata x Noel","ソ・ラ・ノ・ヲ・ト dj - かなのえ!; So Ra No Wo To dj - Kananoe!; Sound of the Sky dj - Kananoe!",2044,0,"../assets/f6b3c94251994bf655a9d33e.webp","https://www.mangago.me/read-manga/sora_no_woto_dj_kananoe/",3456],["Sour Grapes","Yotsuhara Furiko",0,1,1,7.7,27,"1.4","A girl has conflicting feelings about her friend.","",0,2044,"../assets/9a7136f6712a851f79912e12.webp","https://www.mangago.me/read-manga/sour_grapes/",3457],["White Refuge","Michi, Hagi",0,0,26,9.0,68,"1.13.2.6.7","“I remember when we came out of that house.\nDo you know what I was thinking back then?\nMaybe we were thinking the same thing.”\nMina and Yein are living together happily.\nWhy are we crying when we’re this happy?\nA darkness like a shadow surrounds the two of them.\nA yuri thriller collaboration by Michi and Hagi.","白色避難所하얀피난",2045,0,"../assets/dd44f4eca8df888b6601c7b1.webp","https://www.mangago.me/read-manga/white_refuge/",3458],["Rooftop","Teramoto Kaoru",1,1,1,7.7,14,"1.3.4","The 3rd oneshot in Yuri Tengoku Anthology.\n[From Lililicious]:\nIn Rooftop, a girl confesses her love to her crush many, many times, but her crush thinks that she's just saying it out of pity.","",0,2045,"../assets/23c4d5357b2dc1c7e2339297.webp","https://www.mangago.me/read-manga/rooftop/",3459],["To Meet","Nishi Uko",1,1,1,9.0,193,"6","A sumptuous story of the relationship of two women. What is it “to meet”? What does “each other” mean?","AU",2046,0,"../assets/184f80ea1fc53d9a1f909000.webp","https://www.mangago.me/read-manga/to_meet/",3460],["Touhou - Touhou Aojou Hekiraku Noito (Doujinshi)","Ao (Circle)",1,1,1,8.7,9,"20.12.2.4.5","Taishi is going to prove to her wife that the world they're in is not like what it was before.","Touhou dj - Touhou Aojou Hekiraku Noito",0,2046,"../assets/d3c856d652cfaff267fe7637.webp","https://www.mangago.me/read-manga/touhou_touhou_aojou_hekiraku_noito_doujinshi/",3461],["Love Live! Dj - Kotori No Toriko","Hiyoko Nabe (yakiri Neo)",1,1,1,8.3,8,"20.4","Pairing: Kotori x Umi","ラブライブ! School idol project dj - ことりのトリコ; Love Live! dj - Kotori's Birdcage",0,2047,"../assets/fbd7063b87191ba20278c3b4.webp","https://www.mangago.me/read-manga/love_live_dj_kotori_no_toriko/",3462],["Sweet Lips (Toshinao Aoki)","Toshinao Aoki",1,1,1,8.3,45,"3.6.4.30","At the graduation ceremony in middle school, a girl was kissed by one of her classmates. Ever since, she’s been trying to replicate the feeling by pressing daifuku to her lips. One day, she runs into a girl that does the same thing...\n(Note: “Daifuku” are Japanese sweets of small, round mochi (pounded sticky rice) with sweet fillings like red bean paste.)","",2570,2048,"../assets/bccee3236981aa6620e033db.webp","https://www.mangago.me/read-manga/sweet_lips_toshinao_aoki/",3463],["Only two happy endings","Numachi Doromaru",1,1,1,8.5,85,"6","","",2048,0,"../assets/fcb951e3c12a8fbac73efb7b.webp","https://www.mangago.me/read-manga/only_two_happy_endings/",3464],["Tricolore (Kuroda BB)","Kuroda Bb",1,1,1,7.7,54,"0.19.12.6.30","Shiroko somehow got into an academy for magicians despite being terrible with spells. These are the silly adventures of beautiful, genius magician Kurona being at the receiving end of Shiroko’s (perverted) magic.","",2049,0,"../assets/ee1aca78646a301459b1ec8d.webp","https://www.mangago.me/read-manga/tricolore_kuroda_bb/",3465],["Like A Flower","Sakazaki Sara",1,1,1,5.9,21,"30.4","[From Lililicious]:\n\"Like a Flower\" is an all-color short with minimal text and mild, possibly incestuous yuri subtext.","",0,2049,"../assets/4ea9ab28b22f3263d6d1dc46.webp","https://www.mangago.me/read-manga/like_a_flower/",3466],["Kantai Collection - Wings of Dawn","38-Shiki",0,0,2,7.5,8,"20.2.4","Collection of stories centered on Akagi x Shoukaku pairing.\nChapter 4: \"Desire\" by Nekomura.\nChapter 10: \"Office Lady Akagi-san and High-schooler Shoukaku-san\" by 38-Shiki.","Akatsuki no Tsubasa",0,2050,"../assets/c0dc463628dba9619f0b66d0.webp","https://www.mangago.me/read-manga/kantai_collection_wings_of_dawn/",3467],["Anthropomorphized Bunny Love","Suzuki Senpai",0,1,1,8.2,97,"0.19.22.6","Links:Author's PixivAuthor's Twitter","飼い主さんに恋したうさぎさんが、擬人化してしまう百合創作漫画です。",2051,0,"../assets/16385548bff2e6f1ad0b16f4.webp","https://www.mangago.me/read-manga/anthropomorphized_bunny_love/",3468],["Noir - Noblerot (Doujinshi)","Kurankenkurantsu (Circle)",1,1,1,7.0,2,"20.18.4","In this tranquil and sweet story which takes place after the series, Mireille contemplates on the events from her and Kirika's past... and makes some important decisions for the future.","Noir dj - Noblerot",0,2051,"../assets/33ce1a5c2abac0376875fb5d.webp","https://www.mangago.me/read-manga/noir_noblerot_doujinshi/",3469],["The Cross-Dressing Maid Wants to Be of Service","Rukako",0,0,5,8.4,32,"0.7.1.2.3.4.6","For Lady Hitsuji, a bit of a klutz, starting high school is her chance to stand on her own two feet!\nHer overprotective maid, Kirin, adores her. To keep Hitsuji safe, she decides to disguise herself as a boy and sneak into her school.\nBut one look at Kirin in disguise is all it takes to turn Hitsuji’s cheeks bright red…?!","男装メイドは尽くしたい /; 남장 메이드는 헌신하고 싶어",2571,2052,"../assets/434bee39d1676c604d892687.webp","https://www.mangago.me/read-manga/the_cross_dressing_maid_wants_to_be_of_service/",3470],["Mahou Shoujo Lyrical Nanoha - The Place Where Happiness Is (Doujinshi)","Nanashiki (Circle)",1,1,1,8.5,13,"20.6","","Magical Girl Lyrical Nanoha dj - The Place Where Happiness Is; Mahou Shoujo Lyrical Nanoha dj - The Place Where Happiness Is",2052,0,"../assets/1357e9540aa78b416deaac2d.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_the_place_where_happiness_is_doujinshi/",3471],["Body & Contact","Furudori Yayoi",1,1,1,8.0,48,"19.30.0.4","","",0,2053,"../assets/627186ee63d1aca89aa66d1e.webp","https://www.mangago.me/read-manga/body_contact/",3472],["A Story About Kissing","Garun",1,1,1,8.2,51,"2.3.4.6","","",2572,2054,"../assets/509ee0f9c65762583503ac24.webp","https://www.mangago.me/read-manga/a_story_about_kissing/",3473],["Mahou Shoujo Lyrical Nanoha - Kitto, Motto, Zutto ne. (Doujinshi)","Fukuya (Circle), Tama II",1,1,1,8.5,36,"20.6","","(C82) きっと、もっと、ずっとね。 (魔法少女リリカルなのは); Magical Girl Lyrical Nanoha - Surely, More, Always",2054,0,"../assets/001b6d2ae5533f093ac66a2f.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_kitto_motto_zutto_ne_doujinshi/",3474],["Gyaru x Class President Yuri","Arino Wori",0,1,1,8.8,220,"6.30.2","","Gyaru to Iinchou no Yuri; ギャルと委員長の百合",2055,0,"../assets/98f2319bc557773fcc41b36d.webp","https://www.mangago.me/read-manga/gyaru_x_class_president_yuri/",3475],["Fuyu no Hanashi","Fujisawa Makoto",1,0,2,7.8,26,"2.4","","Madly in Love; Little Things Piling Up",0,2055,"../assets/b1c398805a1f8667daf9491d.webp","https://www.mangago.me/read-manga/caramel_crunch/",3476],["Love Live! Dj - Dreams, Reality And Rum Raisin","Sekihara Umina",1,1,1,8.4,50,"20.13.6","Honoka x Tsubasa","",2056,0,"../assets/5949689a0da11f52f0332d37.webp","https://www.mangago.me/read-manga/love_live_dj_dreams_reality_and_rum_raisin/",3477],["Touhou - Ugetsu ni Haberite Kimi wo Matsu (Doujinshi)","Tsukiyo Gensou (Circle)",1,1,1,6.0,1,"20.1.4","One of Yukari’s frequent intrusions in Reimu’s life makes her reminisce about their first meeting.","雨月に侍りて君を待つ; Touhou dj - I Will Wait for You Under the Moon and the Rain; Touhou dj - Ugetsu ni Haberite Kimi wo Matsu",0,2056,"../assets/a1e0e0e5710a5b3f0a57571e.webp","https://www.mangago.me/read-manga/touhou_ugetsu_ni_haberite_kimi_wo_matsu_doujinshi/",3478],["Shoujo Kageki Revue Starlight - I Will Steal You Away","Tenohira",0,1,1,8.6,14,"20.16.2.3.4","","Shoujo Kageki Revue Starlight - I Will Steal You Away",0,2057,"../assets/92898e3b9443b6b4f50240d6.webp","https://www.mangago.me/read-manga/shoujo_kageki_revue_starlight_i_will_steal_you_away_doujinshi/",3479],["The Role Of The Femme Fatale","Sasuke",0,0,14,9.0,55,"3.6.0","Kairan Girls’ Academy.\nA boarding school rich with history and tradition, attended only by orphans.\nIt has a special system in which students are given “roles” that align with their individual goals.\nHanako Shimura, a kind-hearted girl filled with dreams and expectations, enrolls into the academy hoping to make friends with everyone at school. But will she be able to?\nA new series by Sasuke, author of False Marigold and Be Careful, Onee-san.!","",2058,0,"../assets/45bff5cf53c31ab37451fcb3.webp","https://www.mangago.me/read-manga/the_role_of_the_femme_fatale/",3480],["Love Live! Dj - Kiss Kiss Miracle!","Bokura No Love Live! 5, Fupe, Karoyakastep",1,1,1,8.4,9,"20.30.2.3.4","Pairing: Kayo x Rin","",0,2058,"../assets/3474b1e918db16f916208ac4.webp","https://www.mangago.me/read-manga/love_live_dj_kiss_kiss_miracle/",3481],["The Last Day of Being Childhood Friends","Yogentei",1,1,1,8.2,81,"30.2.4","","Osananajimi Saigo no Hi; 幼馴染最後の日",0,2059,"../assets/20bc4fe1350c8746bb7daebb.webp","https://www.mangago.me/read-manga/the_last_day_of_being_childhood_friends/",3482],["Love Live! Sunshine!! - YouRiko (Doujinshi)","Surfing Orange (circle)",1,1,1,8.0,34,"20.30.6","","",2059,0,"../assets/5edc9f8eef5350bb74091e50.webp","https://www.mangago.me/read-manga/love_live_sunshine_youriko_doujinshi/",3483],["Heartbeat","Yamamoto Mamo",1,1,1,8.4,34,"4","","Heartbeat (YAMAMOTO Mamo)",0,2060,"../assets/b67e3c748f63c909b4a4b7af.webp","https://www.mangago.me/read-manga/heartbeat/",3484],["Someone Hated, Someone Loved","Usa Nekoo",0,0,3,8.8,37,"0.4","","Kirai na Aitsu to Suki na Hito; 嫌いなあいつと好きな人",0,2061,"../assets/ec3b97be6139aeb136a09f1b.webp","https://www.mangago.me/read-manga/someone_hated_someone_loved/",3485],["Donkan de, wagamama na. | You're one stubborn girl (Aikatsu!)","Hitoto",1,1,1,7.8,26,"20.6","Pairings: Kaede x Yurika, Ran x Yurika","Aikatsu! dj - Donkan de, Wagamama na.",2062,0,"../assets/cbb741c585bb71cce982992f.webp","https://www.mangago.me/read-manga/donkan_de_wagamama_na_you_re_one_stubborn_girl_aikatsu/",3486],["Salyune","Hashimoto Ikumi",1,1,1,7.1,13,"30.27.4","A comet passing close to the Earth flooded it with cosmic radiation. The radiation mutated male genitalia and sperm, killing approximately 70% of the males on Earth. Finding that there would be long term damage on females, they take 200 fertile women, and","サリューン",0,2062,"../assets/7db034801b89228fa5e0a0b8.webp","https://www.mangago.me/read-manga/salyune/",3487],["The Flowers Whispered","Kkkckdfhd",0,1,1,8.1,45,"4.6.20.30.2","A short Misaki x Kokoro work. (Bandori)","花がささやいた",2582,2063,"../assets/36c49f3964cfd1a785dbf673.webp","https://www.mangago.me/read-manga/the_flowers_whispered/",3488],["Yurucamp △ Yuri - Secret","Aikawa Ryou",1,1,1,6.0,25,"20.4.6","Rin x Sakura","ゆるキャン△百合漫画『ひみつ』",2584,2064,"../assets/3625fd3488dbb56dc4eb7566.webp","https://www.mangago.me/read-manga/yurucamp_yuri_manga_secret/",3489],["Aikatsu! - Ichi Aoi on a Certain Morning. (Doujinshi)","Yoban Refuto",0,1,1,8.2,18,"20.6","Pairing: Aoi x Ichigo","Aikatsu! dj - Aru Asa no IchiAo-chan; Aikatsu! dj - Ichi Aoi on a Certain Morning.",2064,0,"../assets/c67d097a3bcb0e89420a4a08.webp","https://www.mangago.me/read-manga/aikatsu_ichi_aoi_on_a_certain_morning_doujinshi/",3490],["Anata to Kanojo wa Watashi Dake","Iyomine Tsuku",0,1,1,7.4,132,"6.0.30","","I'm Your Only Girlfriend; 貴女の彼女は私だけ",2065,0,"../assets/f2e2df664ef50098480fcd8b.webp","https://www.mangago.me/read-manga/anata_to_kanojo_wa_watashi_dake/",3491],["Yuri Between a Bellhop and a Hostess of a Cabaret Club","Iwashita Kei",1,1,1,8.8,68,"19.30.4.20","Read Yuri Between a Bellhop and a Hostess of a Cabaret Club on mangago","",0,2065,"../assets/25573c4abe9122e01504f69a.webp","https://www.mangago.me/read-manga/yuri_between_a_bellhop_and_a_hostess_of_a_cabaret_club/",3492],["Two Single Girls on Christmas","Rei",0,1,1,8.6,71,"4.6.30.2","Two single ladies talk about their troubles on Christmas day.\nFrom the creator of [url=https://mangadex.org/title/38739/i-don-t-know-what-my-little-sister-s-friend-is-thinking]I Don't Know What My Little Sister's Friend Is Thinking![/url","クリスマスに恋人がいない二人",2587,2066,"../assets/787e991f1cea8b03e5fec75e.webp","https://www.mangago.me/read-manga/two_single_girls_on_christmas/",3493],["Heart Ni Harukaze!!","Kiyota Tomo",1,1,1,8.1,48,"30.6","","ハートに春風!!; Harukaze in the Heart!!",2066,0,"../assets/9138cb202fb66070e086089c.webp","https://www.mangago.me/read-manga/heart_ni_harukaze/",3494],["Story of the Demon Lord Who Wants to Yuri-Marry the Hero.","Arato Asato",0,1,1,8.6,125,"6.12","Exactly what it says on the tin.","魔王と勇者が百合結婚するお話",2067,0,"../assets/091521009c286ad5172fcfd9.webp","https://www.mangago.me/read-manga/story_of_the_demon_lord_who_wants_to_yuri_marry_the_hero/",3495],["Touhou - Fuyu no Hana - Story of certain winter. (Doujinshi)","Hammock (Circle)",1,1,1,9.0,4,"20.4","Winter in Gensokyou. Yuuka meet with these cold loving peoples","フユノハナ; Touhou dj - Fuyu no Hana - A Story of Certain Winter; Touhou dj - Fuyu no Hana - Story of certain winter.",0,2067,"../assets/7b4f66c59b230995320d2a0b.webp","https://www.mangago.me/read-manga/touhou_fuyu_no_hana_story_of_certain_winter_doujinshi/",3496],["Candy Boy dj - Candy Case","Raki-Suta",1,1,1,8.7,23,"0.6.20","","",2068,0,"../assets/ce83dc4d9af0ec7f9c0e8990.webp","https://www.mangago.me/read-manga/candy_boy_dj_candy_case/",3497],["Saki - Nandomo, Nandodemo (Doujinshi)","Hakka-ya (Circle)",1,1,1,8.0,11,"20.2.3.4","","なんども、なんどでも; Saki dj - Nandomo, Nandodemo; Saki dj - No Matter, No Matter How Many Times",0,2068,"../assets/7c2ba1066d94547e922fb495.webp","https://www.mangago.me/read-manga/saki_nandomo_nandodemo_doujinshi/",3498],["Yuuki Yuuna wa Yuusha de Aru dj: HOME","Michairu",1,1,1,7.2,31,"20.6.30","","",2069,0,"../assets/d40210ae60f86dab8fd031d9.webp","https://www.mangago.me/read-manga/yuuki_yuuna_wa_yuusha_de_aru_dj_home/",3499],["Angel's Drop","Chizuna Nakajima",0,0,3,7.1,7,"0.19.3.21.12.26.4.13","Botan Ichige has just enrolled in St. Asmaria All-Girl's School where angels are said to live. It turns out that angels do indeed live there, and after an accident, an angel named Un offers Botan her halo as a snack. After eating it, Botan discovers it had some bizarre side-effects, causing her to regularly \"give birth\" to colorful mushrooms. Is this the life of an angel!?","",0,2069,"../assets/23088cc0849374ff6a9e01d8.webp","https://www.mangago.me/read-manga/angel_s_drop/",3500],["Intai shita Oshi no Joshi ni Narimashita","Yukio Yuki",1,1,1,9.0,51,"30.0.4","Read Intai shita Oshi no Joshi ni Narimashita on mangago","I Became the Superior of My Favorite Idol Who Retired",0,2070,"../assets/26f783f01a3bca09383c9b8d.webp","https://www.mangago.me/read-manga/intai_shita_oshi_no_joshi_ni_narimashita/",3501],["Touhou - ReiMari Shringara (Doujinshi)","Yonu, Yonurime",1,1,1,8.2,32,"20.6","\"Marisa likes Reimu, and is pretty direct about it. The problem is that Reimu’s reaction is nothing if not terribly convoluted.\"","レイマリ。シュリンガーリ; Touhou - レイマリ。シュリンガーリ dj; Touhou - ReiMari Shringara; Touhou dj - ReiMari Shringara",2070,0,"../assets/8ffdc9d330a367b0ad6f1472.webp","https://www.mangago.me/read-manga/touhou_reimari_shringara_doujinshi/",3502],["Touhou - Anata no Tonari ni Kyou mo Itai! (Doujinshi)","Neko No Sakegoto (Circle)",1,0,2,8.7,3,"20.2.4","Youmu wants nothing more than spend some quality time with Yuyuko, but as luck would have it, she falls victim to a (rather lewd) curse.","Touhou dj - Anata no Tonari ni Kyou mo Itai!; Touhou dj - Today I Want to Be by Your Side Again!",0,2071,"../assets/d5386df49d7c576600c194bc.webp","https://www.mangago.me/read-manga/touhou_anata_no_tonari_ni_kyou_mo_itai_doujinshi/",3503],["College Student and OL","Inui Ayu",1,1,1,8.9,225,"2.6","Artist’s Pixiv Artist’s Twitter","Joshidaisei to OL-san; 女子大生とOLさん",2072,0,"../assets/fc09d027773fbd9dd89f6b35.webp","https://www.mangago.me/read-manga/college_student_and_ol/",3504],["The Girl Who Wants Love and the Girl Who Won't Give It To Her","Sasuke",1,1,1,9.0,110,"4","","Suki ga Hoshii Onna no Ko to Agenai Onna no Ko; 好きがほしい女の子とあげない女の子; 想要告白的女孩子与不答应的女孩子",0,2072,"../assets/3b417f17f2f9ca1f6bac720a.webp","https://www.mangago.me/read-manga/the_girl_who_wants_love_and_the_girl_who_won_t_give_it_to_her/",3505],["Beauty x Delinquent","Yuyuta224",0,1,1,8.4,130,"6.30.2.3","[url=https://www.pixiv.net/en/users/13018768][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/yuyuta224][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Bishoujo x Yankii; 美少女×ヤンキー",2073,0,"../assets/d21841b8c8597759999a972d.webp","https://www.mangago.me/read-manga/beauty_x_delinquent/",3506],["Touhou dj - Iki mo Dekinai","Ichinose",1,1,1,6.7,3,"0.20.1.4","Alice's visit to Marisa's house quickly results in a misunderstanding... expect hazardous doses of tsundere and Girlfriends-ishness in this rather sweet story.\n-WB","息もできない, Touhou dj - Can't Even Breathe",0,2073,"../assets/6ffb1481789ab4d021a4e920.webp","https://www.mangago.me/read-manga/touhou_dj_iki_mo_dekinai/",3507],["Beloved Shrine Maiden","Nagori Yu",0,1,1,9.4,135,"6.29.12","","",2074,0,"../assets/d486f750040ca3b86c6227f6.webp","https://www.mangago.me/read-manga/beloved_shrine_maiden/",3508],["Another Normal Morning","Amemikuro",1,1,1,8.3,95,"2.4","Burn the tv.","Ещё одно обычное утро; ふつうの朝 の話",0,2074,"../assets/346c8ff81e8b671d1cbcd183.webp","https://www.mangago.me/read-manga/another_normal_morning/",3509],["Drinks tonight?","Pito",1,1,1,8.1,74,"2.6.20.1.5","","",2075,0,"../assets/581204de10863fc4121e6c25.webp","https://www.mangago.me/read-manga/drinks_tonight/",3510],["Teacher and Me","Shino Hirofumi",0,1,1,8.8,67,"4.30.3","","sensei to watashi; 先生と私",0,2075,"../assets/06d09624c6b6ae4987b0e6a4.webp","https://www.mangago.me/read-manga/teacher_and_me/",3511],["Dying Hour","Uno Zinnia",1,1,1,8.1,37,"22.4.30","No Description.","",0,2076,"../assets/f04307cf975606d66743707c.webp","https://www.mangago.me/read-manga/dying_hour/",3512],["The Mystery Of The Yuri Cage","Chi-ran",1,1,1,7.1,27,"4","Oneshot from Sayuri Hime\n\"The Mystery of the Yuri Cage\" is a mini-sequel to Chi-Ran's \"The Yuri Cage.\" It's about the main character's cousin, who happens to be in love with her","",0,2077,"../assets/49c8693aabaa2fe0f55df672.webp","https://www.mangago.me/read-manga/the_mystery_of_the_yuri_cage/",3513],["To Die In June","Kuragenanami",0,0,10,8.6,39,"1.9.25.6","In the late stages of World War II, a group of young girls are recruited into the Japanese army.","",2078,0,"../assets/f334c976c231ff113349fcfc.webp","https://www.mangago.me/read-manga/to_die_in_june/",3514],["Saki Dj - Kimi No Hiza De Nemurasete","Natsushi, Tetsubou Shounen",1,1,1,7.1,7,"20.3.4","Pairing: Toki x Ryuuka","咲 dj - きみのひざで眠らせて; Saki dj - Let Me Sleep on Your Lap",0,2078,"../assets/08755b7036519fd96df4194b.webp","https://www.mangago.me/read-manga/saki_dj_kimi_no_hiza_de_nemurasete/",3515],["I don't need any friends！","Fuki",1,1,1,8.4,38,"30.4.3","Published in July 2014 in of Comic Yuri Hime.","Tomodachi jya irarenai!; 友達じゃいられない！",0,2079,"../assets/b3a98f60588d8832da346936.webp","https://www.mangago.me/read-manga/i_don_t_need_any_friends/",3516],["The Idolm@ster dj - SSS (Doujinshi)","Mori And Unknown",1,1,1,9.6,26,"0.20.6","","",2079,0,"../assets/a134cab0ea8394e2311c56ff.webp","https://www.mangago.me/read-manga/the_idolmster_dj_sss_doujinshi/",3517],["Touhou - ReiMari - Smorgasbord (Doujinshi)","Yonurime (Circle)",1,1,1,8.0,3,"20.4","Several short stories depicting Reimu and Marisa’s (rather romantic) relationship from a gastronomical perspective.","レイマリ　スモ一ガスボ一ド; Touhou dj - ReiMari - Smorgasbord",0,2080,"../assets/90382566882ca1787f236a8c.webp","https://www.mangago.me/read-manga/touhou_reimari_smorgasbord_doujinshi/",3518],["Love Live! Sunshine!! Dj - Megami-sama To Kataomoi","Coco (mizuno)",1,1,1,7.8,10,"20.4","Pairing: Riko x You","ラブライブ!サンシャイン!! dj - 女神様とカタオモイ; Love Live! Sunshine!! dj - The Goddess and Unrequited Feelings",0,2081,"../assets/412acabf883a18e19afe3aad.webp","https://www.mangago.me/read-manga/love_live_sunshine_dj_megami_sama_to_kataomoi/",3519],["Omoi_mono's Bandori Single Image Compilation","Omoi_mono",0,1,1,8.7,59,"4.6.2.3.5","A collection of stand alone single page comics/images by omoi_mono.\nNote: The genres may vary depending on the image.\nArtist's Twitter.\nhttps://twitter.com/omoi_mono","",2592,2082,"../assets/6b70d765344e31e7036a402c.webp","https://www.mangago.me/read-manga/omoi_mono_s_bandori_single_image_compilation/",3520],["I Tried Getting Back at My Sadist Girlfriend Who Hurt Her Hand and Can't Fight Back","Mochi Au Lait",0,1,1,8.7,209,"6","Super short and no synopsis","手を怪我して反抗出来ないドSな女の子を攻めてみるドM彼女の漫画",2082,0,"../assets/c78a22d89bd7bc3f2ac5de04.webp","https://www.mangago.me/read-manga/i_tried_getting_back_at_my_sadist_girlfriend_who_hurt_her_hand_and_can_t_fight_back/",3521],["The Idolm@ster Dj - Cool No Kawari Ni Cute Na Anya-chan O Agemasu!!","Ham",1,1,1,9.3,12,"0.20.30.4","Pairing: Anastasia x Minami","クールのかわりにキュートなアーニャちゃんをあげます!!; The Idolm@ster dj - Cool no Kawari ni Cute na Anya-chan wo Agemasu!!; The Idolm@ster dj - Have An Anya Who's Cute Instead of Cool!",0,2083,"../assets/968b08111fc67101c0699517.webp","https://www.mangago.me/read-manga/the_idolm_ster_dj_cool_no_kawari_ni_cute_na_anya_chan_o_agemasu/",3522],["I hope you’re truly happy","七小皇叔",0,1,1,9.3,39,"7.16.6.1.2.4","A young graduate and tireless worker, Yu Zhou, finds himself hospitalized and encounters the mysterious and cold Su Chang, a woman with a distinguished appearance.\nAs they get closer, ambiguous and conflicting feelings arise between them, until they finally confess their feelings. However, Yu Zhou has no idea that Su Chang not only has beauty and a privileged background, but is also a famous voice actress. How can a modest and simple person like her approach this person who is so far above her?","I Hope You Are Truly Happy My Moon (Qi Xiao Huang Shu); Xīwàng Nǐ, Zhēn De Hěn Kuàilè; 希望你，真的很快乐",2593,2084,"../assets/6fb8e4dffe1f17d8af1ccf1c.webp","https://www.mangago.me/read-manga/i_hope_you_re_truly_happy_crz/",3523],["Drifting Body","Matsumoto Michiyo",1,1,1,7.6,32,"1.30.6","","",2084,0,"../assets/f5681913d34e62f8933fe67b.webp","https://www.mangago.me/read-manga/drifting_body/",3524],["Saki - tease me, thrill me, tempt me (Doujinshi)","Hakka-ya (Circle)",1,1,1,8.9,7,"20.3.4","","Saki dj - tease me, thrill me, tempt me",0,2085,"../assets/8521a72b9c02ed9f210cd2f8.webp","https://www.mangago.me/read-manga/saki_tease_me_thrill_me_tempt_me_doujinshi/",3525],["Taishou Kitan Majo","Usami Miki",0,0,6,9.3,76,"9.0.6.12.5.22","Japan in the Taish? Era and Western magic: A witch who is hated by others brings two different cultures together.","大正忌憚魔女; Taishō Kitan Majo; 大正忌惮魔女; 大正忌憚魔女; Dàzhèng Jìdàn Mónǚ",2086,0,"../assets/9c18a3041d27eaad94c5d4e7.webp","https://www.mangago.me/read-manga/taishou_kitan_majo/",3526],["Touhou - One-Way Love Letter (Doujinshi)","Megumiya",1,0,2,5.3,3,"20.4","","Touhou dj - One-Way Love Letter",0,2086,"../assets/f033ef78fdf76cf6dbbaa418.webp","https://www.mangago.me/read-manga/touhou_one_way_love_letter_doujinshi/",3527],["Love Runs From the Nose","Youha",0,0,3,8.8,77,"6.0.3","","",2087,0,"../assets/43dbff138c7da6befeacae4a.webp","https://www.mangago.me/read-manga/love_runs_from_the_nose/",3528],["Battleship Above the Hill","Cosmic",0,1,1,7.4,16,"4.20.1.9.30.5","The title of this Kancolle one-shot Oka no Ue no Gunkan (“Battleship Above the Hill”) is likely a play on Saka no Ue no Kumo (\"Clouds Above the Hill\"), a Japanese historical novel by Shiba Ry?tar? originally published from 1968 to 1972 in eight volumes. A thirteen-episode television drama based on the novel aired on NHK from 2009 to 2011.","Boat Above the Hill; Oka no Ue no Gunkan; 丘の上の軍艦（ふね）",0,2087,"../assets/3f74cec808c2d61292df6a14.webp","https://www.mangago.me/read-manga/battleship_above_the_hill/",3529],["Golden tips & Silver tips","Fujieda Miyabi",0,1,1,8.9,14,"4.6","The (seemingly) sole chapter of an abandoned Amber Teahouse spinoff series. This chapter presumably takes place around the time of the tanabata chapters in Amber Teahouse, and focuses on how Hinoka got her girlfriend.","Chatting over tea in the Amber Teahouse - Golden tips & Silver tips; Epi1: Hinoka and Miha",2594,2088,"../assets/81746f86b77631842d1d2d7f.webp","https://www.mangago.me/read-manga/golden_tips_silver_tips/",3530],["Mahou Shoujo Lyrical Nanoha - Sentimental Rhapsody (Doujinshi)","Astllatte*sorato (Circle)",1,1,1,7.2,27,"20.6","A 14 page long doujin, about Fate and Nanoha sharing some moments in the morning after they had a night together.Note: The only mature content in the doujin is the setting.","Mahou Shoujo Lyrical Nanoha dj - Sentimental Rhapsody",2089,0,"../assets/dee3b74bb52fb8a3393e229b.webp","https://www.mangago.me/read-manga/mahou_shoujo_lyrical_nanoha_sentimental_rhapsody_doujinshi/",3531],["Azur Lane: Cleve Life","Ichimi",0,0,8,7.8,9,"26.0.2.4.5","A fan made manga by Ichimi based on the mobile game Azur Lane that is about anthropomorphised WWII ships.\nA slice of life with Cleveland and her female commander.\nYou can support Ichimi on:\nPixiv: http://www.pixiv.net/member.php?id=147203\nTwitter: http://twitter.com/itimi","",0,2089,"../assets/d984900a3c0ee833940bf2f8.webp","https://www.mangago.me/read-manga/azur_lane_cleve_life/",3532],["My Staple Food is Love","Monsieur",0,1,1,7.8,52,"6.0.20.30","","",2090,0,"../assets/8f68cb882dbe5420ccfa4920.webp","https://www.mangago.me/read-manga/my_staple_food_is_love/",3533],["Kimi no Waratta Kao ga Mitai","Umehara Ume",1,1,1,9.1,37,"30.4.3","Read Kimi no Waratta Kao ga Mitai on mangago","",0,2090,"../assets/86166c8c6ba38320aac34809.webp","https://www.mangago.me/read-manga/kimi_no_waratta_kao_ga_mitai/",3534],["Kantai Collection -KanColle - Midnight (doujinshi)","Kisetsu",0,0,2,8.5,13,"20.4","","",0,2091,"../assets/8d2ee3a952ba9a2c75b9ff4a.webp","https://www.mangago.me/read-manga/kantai_collection_kancolle_midnight_doujinshi/",3535],["Madly In Love","Caramel Crunch",1,1,1,7.6,74,"1.15.6","Light 'n fluffy yuri/shoujo ai","",2092,0,"../assets/d7a63e4cdbfa8f11dfe5a9b3.webp","https://www.mangago.me/read-manga/madly_in_love/",3536],["Predawn Girls","Urino Kiko",1,1,1,7.9,35,"14.30.4","From Lililicious:\n\"Predawn Girls,\" by Urino Kiko, captures a few moments in the early hours of the morning.","",0,2092,"../assets/1fcab1b1d872d2f7859f2c74.webp","https://www.mangago.me/read-manga/predawn_girls/",3537],["Etapa","Shin Gang",0,0,11,8.2,153,"17.1.12.2.7.6","Every man who gets involved with them dies.”\nA man approaches those three sisters.\nWhat on earth is he counting on?\nThe conspiracy and secrets surrounding Golden Castle begin to come to light.","에타파",2093,0,"../assets/5909e235236b9517d1c9fd9e.webp","https://www.mangago.me/read-manga/etapa/",3538],["Love Live! dj - UNI","Might Shiganai",1,1,2,9.3,3,"20.4","Pairing: Nico x Nozomi.","Love Live! - UNI+ (doujinshi)",0,2093,"../assets/667151c30c32281be93c4737.webp","https://www.mangago.me/read-manga/love_live_dj_uni/",3539],["Yuri ni Hasamarete, Esper!","Kiryuu Suruga",0,0,2,8.6,28,"21.6.0.2.3.4.5","The story of a girl with esp powers who hears the thoughts of the people around her.","百合に挟まれて、エスパー!; Yuri ni hasamarete, esupā!; Sandwiched between yuri, Esper!",2597,2094,"../assets/b605d59de037de08b32b9429.webp","https://www.mangago.me/read-manga/yuri_ni_hasamarete_esper/",3540],["Elena(tamasaki Tama)","Tamasaki Tama",1,1,1,8.9,94,"30.2.22.6","","",2094,0,"../assets/430ac48cd0c2cb83ccde8451.webp","https://www.mangago.me/read-manga/elena_tamasaki_tama/",3541],["Evangelion Dj - Saisho No Evangelion: Shoki Settei No Shoujotachi","Art Club  Bijutsubu",1,1,1,8.4,5,"20.30.4","","最初のEVANGELION 初期設定の少女たち",0,2095,"../assets/26072b5db20685bd865dee31.webp","https://www.mangago.me/read-manga/evangelion_dj_saisho_no_evangelion_shoki_settei_no_shoujotachi/",3542],["Sawada-san, the Girl Who Works at the Soba Shop Next Door, and the OL Who Pops By Once a Week","Mrmk Z",0,1,1,9.4,362,"6.0.30.2.5","","となりの蕎麦屋の澤田さんと週一で蕎麦屋に来るOL",2096,0,"../assets/900559ea6861ab569ee66755.webp","https://www.mangago.me/read-manga/sawada_san_the_girl_who_works_at_the_soba_shop_next_door_and_the_ol_who_pops_by_once_a_week/",3543],["Omoi No Kisetsu","Kouichi Kouiti",1,1,1,7.2,10,"1.16.4","The 2nd story in Yuri Tengoku Anthology.\n\"Omoi no Kisetsu\" is about what happens when two nuns-in-training are discovered to be having a relationship with each other.\nType","",0,2096,"../assets/f1906f0d83ae52143b8862b5.webp","https://www.mangago.me/read-manga/omoi_no_kisetsu/",3544],["Little Yuri Riding Hood","Ruri Hozuki, Sakura Shio, Sakura Shio",1,1,1,7.6,55,"0.12.6","A Yurimm Fairy Tale.","",2097,0,"../assets/d83fce38c307bfe8e1cdfaa5.webp","https://www.mangago.me/read-manga/little_yuri_riding_hood/",3545],["Footprints In The Snow","Takahashi Mako",1,1,1,8.1,29,"30.4","From Lililicious:\n\"Footprints in the Snow,\" by Takahashi Mako, is about fate.","",0,2097,"../assets/eca10c92e2c15a754fe0faef.webp","https://www.mangago.me/read-manga/footprints_in_the_snow/",3546],["Maria-sama Ga Miteru (novel)","Konno Oyuki",0,0,2,7.6,9,"1.3.16.4.5","Maria-sama ga Miteru's story revolves around the students of the Lillian Catholic school for girls, and can be considered character-driven, focusing on interactions between the characters rather than any sort of ongoing plot or goal to attain. At Lillian Girls' School, there is a tradition known as the sœur system (sœur being French for \"sister\" ) , in which a second, or third-year student, the grande sœur (\"big sister\" ) , will give her rosary to a junior student, the petite sœur (\"little sister\" ) , and promise to look after them and guide them.\nWhen the story begins, Yumi Fukuzawa, a new first-year student admitted to Lillian, is praying in front of the Virgin Mary statue near the school entrance when she is suddenly approached by a cold second-year student named Sachiko Ogasawara who straightens Yumi's uniform ribbon. This seemingly simple act of kindness stays with Yumi the rest of the day, and she speaks of her meeting with Sachiko to her friends during class and lunch. After school is over, Yumi's classmate Tsutako Takeshima meets with Yumi to show her that she took a photograph of Yumi's meeting with Sachiko earlier that morning. Yumi asks if she can have the photo, but Tsutako says she will give her the snapshot under two conditions: one being that Tsutako can display it at the upcoming school festival, and two being that Yumi get Sachiko's permission to do so as well. Yumi agrees to this, which sets in motion a series of events involving the entire Yamayurikai — the student council of the school. A few weeks after first meeting Sachiko, Yumi accepts Sachiko's rosary and therefore agrees to become her petite sœur.\nThis officially inducts Yumi into the Yamayurikai where she assists them in school matters at the same level as the other two petite sœurs — Yoshino Shimazu, and Shimako Toudou — who are the petite sœurs of Rei Hasekura, and Sei Satou respectively. Through her activities in the Yamayurikai, Yumi becomes closer to the other members and generally finds her experiences with the group to be enjoyable.\nThis was the original novel that the Manga and Anime are based on.","マリア様がみてる (Novel); Maria-sama is Watching (Novel); Marimite (Novel)",0,2098,"../assets/6d1df2db2ab9950288359723.webp","https://www.mangago.me/read-manga/maria_sama_ga_miteru_novel/",3547],["Sweet Gap","Aoko",0,1,1,8.7,49,"0.1.2.6","","スイートギャップ！",2099,0,"../assets/6adfbb929e4cec2b01b1302d.webp","https://www.mangago.me/read-manga/sweet_gap/",3548],["Tsuki no Uragawa","Nishina Shotarou",0,1,1,8.6,38,"4.30","","On the Other Side of the Moon; つきの裏側",0,2099,"../assets/57a478a405a74c1759eb59a5.webp","https://www.mangago.me/read-manga/tsuki_no_uragawa/",3549],["A Girl That Can See Ghosts","Aweida",0,1,1,9.0,171,"6.30.3.22","[url=https://www.pixiv.net/en/users/18295877][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/Kntaid][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]\n[url=https://aiaiaweida.fanbox.cc/][img]https://i.ibb.co/2NM00XW/fanbox-logo.png[/img] Artist’s Fanbox[/url]\n[spoiler][img]https://i.ibb.co/jLhfb1v/gnnn.png[/img][/spoiler]","Yuurei ga Mieru Onnanoko; 幽霊が見える女の子",2100,0,"../assets/0ef0ca45e53a4581edd2a8f6.webp","https://www.mangago.me/read-manga/a_girl_that_can_see_ghosts/",3550],["Touhou - Overnight Sensation (Doujinshi)","GP-KIDS (Circle), Shinno Takana",1,0,2,7.0,2,"20.4","Reimu and Sanae are enjoying a cake together in Human village. the authorâ??s words: â??Some soft yuri, just as usual. Please, enjoy it while drinking something like mellow chocolate.â?","Touhou dj - Overnight Sensation",0,2100,"../assets/1c77995951ae15290134a09c.webp","https://www.mangago.me/read-manga/touhou_overnight_sensation_doujinshi/",3551],["Intentionally...?","Morino Ikura",1,1,1,8.5,73,"30.2.4.3","","",0,2101,"../assets/b65e21116f14504293823bd0.webp","https://www.mangago.me/read-manga/intentionally/",3552],["Yama No Susume - AoiHana! (Anthology)","Nekopantsu, Ribbon, Ishimari Yuuya, Youta564, Kokekokko Koma",1,0,5,8.3,20,"6","","",2101,0,"../assets/91d6737ede8d9f2cc98a7019.webp","https://www.mangago.me/read-manga/yama_no_susume_aoihana_anthology/",3553],["Pocket Monsters - MizuLillie Refresh (doujinshi)","Sweet Pea, Ooshima Tomo",1,1,1,8.7,12,"20.4.6","","",2598,2102,"../assets/b54d2d9e5c9f64b217030f7a.webp","https://www.mangago.me/read-manga/pocket_monsters_mizulillie_refresh_doujinshi/",3554],["Shouting at the Top of Their Lungs on a Date","Sakurano Itsuki",0,1,1,9.3,206,"6.30.2","","Deito de Omoikkiri Sakebu Hanashi",2103,0,"../assets/746f5bbcce7365282676c639.webp","https://www.mangago.me/read-manga/shouting_at_the_top_of_their_lungs_on_a_date/",3555],["Napping Lily","Sakurano Itsuki",0,1,1,8.9,102,"4.30.2","[url=https://www.pixiv.net/member.php?id=24447140][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/itsuki_sakurano][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Utatane Yuri; うたた寝百合",0,2103,"../assets/8522552c71cb02a11e3f98fc.webp","https://www.mangago.me/read-manga/napping_lily/",3556],["Just The Way You Are","Mochi Au Lait, Minoda Kaidou",1,1,1,7.9,68,"4.30.18.3.5","[url=https://twitter.com/konpuudo][img]https://i.imgur.com/dQCXZkU.png[/img]Mochi Au Lait Twitter[/url]\n[url=https://twitter.com/M_N_D_H_][img]https://i.imgur.com/dQCXZkU.png[/img]Minoda Kaidou (MNDH) Twitter[/url]","ありのまま",0,2104,"../assets/72d99c4efe0c76bc1ef1e2fc.webp","https://www.mangago.me/read-manga/just_the_way_you_are/",3557],["Ane no Himitsu","Itou Hachi",0,1,1,6.8,59,"6.1.30.2","One-shot from Itou Hachi with the usual cuteness. Suited for mature audiences, or maturing selves. This is the Twitter's version uploaded the 23th of July, upscalated. Published as a part of Parfait: Onee-loli Yuri Anthology 2, story 16.\nRaw: https://www.pixiv.net/en/artworks/83226110","My Sister's Secret; 姉の秘密",2104,0,"../assets/db10a1b9557e23f622f7889a.webp","https://www.mangago.me/read-manga/ane_no_himitsu/",3558],["The Kind of Person Who Would Fall In Love With You If You're Nice Enough To Them","Mochi Au Lait, Minoda",1,1,1,8.6,92,"30.4","","ちょっと優しくされたくらいで好きになっちゃう人",0,2105,"../assets/708dc0805c8c949cf4fcaaba.webp","https://www.mangago.me/read-manga/the_kind_of_person_who_would_fall_in_love_with_you_if_you_re_nice_enough_to_them/",3559],["Tsuyogari x Tennen","Takanashi Ringo",1,1,1,8.0,75,"19.3.6","","In The Changing Room; つよがり×天然",2106,0,"../assets/e248d636322e1dac87eaea0c.webp","https://www.mangago.me/read-manga/tsuyogari_x_tennen/",3560],["Rinne No Lagrange Dj - Yuri Nochi Kamogawa, Tokidoki Jersey.","Cocolost, Mizuki",1,1,2,8.9,9,"20.30.4","","輪廻のラグランジェ dj - 百合のち鴨川、時々ジャージ。; Rinne no Lagrange dj - Kamogawa: Land of Yuri, Sometimes Jerseys",0,2106,"../assets/e2c4b34ad87ef17b9290a42a.webp","https://www.mangago.me/read-manga/rinne_no_lagrange_dj_yuri_nochi_kamogawa_tokidoki_jersey/",3561],["Love is a Fool's Illness","MAKAMOTO Taru",1,0,6,9.3,168,"1.2.6","Sonoda Kanna, a promiscuous girl, has a one-night stand with a woman named Amagi Mikage-only to discover that Mikage is the heiress of the Amagi group, a Yakuza group!\nWith no memory of the previous night, Kanna is stunned when Mikage suddenly declares- completely unilaterally-that they're getting married.\nTrying to escape from the serious Mikage and the yakuza members, Kanna soon finds herself getting dragged into a succession struggle within the syndicate...","A Sly Bitch Has a One-Night Stand With a Yakuza Heiress and Is Forced to Take Responsibility, Koi Suru Nante Baka no Yamai, Love is a Fool's Illness, あざといビッチが極道のお嬢様とワンナイトして責任取らされるやつ, Azatoi Bitch ga Gokudou Ojou-sama to Wan Naito Shite Sekinin Torasareru Yatsu",2107,0,"../assets/af21f20f8c38ba60500deae1.webp","https://www.mangago.me/read-manga/love_is_a_fool_s_illness/",3562],["Yuru Yuri Dj - Sakuhi","Okini Tea",1,0,6,7.3,3,"0.20.4.5","","",0,2107,"../assets/12f834377e14c16e335c5353.webp","https://www.mangago.me/read-manga/yuru_yuri_dj_sakuhimanga/",3563],["Who Wants to be Girl","Migu Comic",0,0,4,8.6,35,"7.14.6.31","My queen I love secretly became my best friend! And my good friend was in love with me secretly? Waking up, young boy HaoXi Chen found himself became an adorable girl, WTF!! His world is totally rocked. His queen Eirwen Luo became his best friend, his best friend Feng Hou had a hidden love for him, the rich girl Zyna Liu got close to him, and those bad boys and the president of the student union appeared in his life in turn. Moreover, why is there an unreliable boy who views himself as a great man. What’s wrong with my world?","谁要当少女",2108,0,"../assets/116f6f28d63826d2cd2f2cfe.webp","https://www.mangago.me/read-manga/who_wants_to_be_girl/",3564],["My Partner","Heppoko-kun",1,1,1,8.2,10,"1.4","This is the 12th story in Yuri Tengoku Anthology\n[From Lililicious]:\nIn \"My Partner,\" which takes place at a nursing school for girls, the main character befriends another girl whom nobody likes and ends up going overboard when practicing CPR on her.","",0,2108,"../assets/42172b229c42219f71f262a2.webp","https://www.mangago.me/read-manga/my_partner/",3565],["The Queen's Last Tea Time","Tou",0,0,8,8.2,17,"4.1.23.9.7","A student is found dead at St. Adella Girls' School, where attendance is strictly confined to ladies of the upper class. Although it resembles a suicide at first glance, Emily, the victim's best friend, is certain it was murder. After much consideration, Emily asks her now estranged childhood friend Irene, the smartest student in the school, to investigate the case...","여왕님의 마지막 티타임, Yowangnime Majimak Teatime",0,2109,"../assets/f7919cf3830104f01e0b9097.webp","https://www.mangago.me/read-manga/the_queen_s_last_tea_time/",3566],["Love Live! - Poka Poka (doujinshi) [duplicate]","Colomonyu",1,1,1,8.7,11,"0.20.4","duplicate of http://www.mangago.me/read-manga/love-live-poka-poka-doujinshi/","",0,2110,"../assets/05307c2b487597733ab16fe9.webp","https://www.mangago.me/read-manga/love_live_poka_poka_doujinshi_duplicate/",3567],["Touhou - Aru Ai no Mahou (Doujinshi)","Satousanchi, みゃま",1,1,1,7.7,7,"20.4.6","A short story about Marisa visiting Alice home. MarixAli.","A Certain Love Spell; ある愛のまほう",2600,2111,"../assets/b20eec27d1e9170c28909013.webp","https://www.mangago.me/read-manga/touhou_aru_ai_no_mahou_doujinshi/",3568],["Sakura No Sekai","Tsuruse",0,0,74,8.9,28,"2.5.6","Sakura no Sekai summary is updating. Come visit MangaNato.com sometime to read the latest chapter of Sakura no Sekai. If you have any question about this manga, Please don't hesitate to contact us or translate team. Hope you enjoy it.","",2111,0,"../assets/8fb121f8bd529a846f6217de.webp","https://www.mangago.me/read-manga/sakura_no_sekai/",3569],["Santa exists, she's right here.","Nezumiinu No Su (circle); Marimuu",1,1,1,9.0,69,"20.6","","Santa wa iru yo, hora koko ni.; サンタは居るよ、ほらここに。",2112,0,"../assets/83700206c1b04821a8e1fc99.webp","https://www.mangago.me/read-manga/santa_exists_she_s_right_here/",3570],["Less Than a Sister","Watagiri Saya",1,1,1,7.6,28,"30.4","https://www.pixiv.net/member_illust.php?mode=medium&illust_id=74599181","Miman no Ane; 未満の姉",0,2112,"../assets/cfa4d5dd75f806c139010ed8.webp","https://www.mangago.me/read-manga/less_than_a_sister/",3571],["The Useless Senpai and The Talented Kouhai","Mochi Au Lait",1,1,2,8.7,89,"6.3","Shiori is the worst player of her basketball club and is looked down on by her team members, until a talented first-year joins the team.","The Useless Senpai and The Talented Kouhai - After",2113,0,"../assets/57ce5e4546f15f2f6a7d8bce.webp","https://www.mangago.me/read-manga/the_useless_senpai_and_the_talented_kouhai/",3572],["Black Eyed Witch","Hakamada Mera",1,1,1,7.1,18,"30.4","Satomi is confessed to by a girl and automatically rejects her. But Satomi seems to be mesmerized by those dark eyes...","",0,2113,"../assets/a2b7c2ec592fb7ae25ea1a61.webp","https://www.mangago.me/read-manga/black_eyed_witch/",3573],["Touhou - Girl RESET (Doujinshi)","Vivit Gray (Circle)",1,1,1,6.7,6,"0.20.12.2.4","Mokous develops an unusual interest in make-up, but it seems Keine has her own issues with that.","Touhou Project dj - Girl Reset",0,2114,"../assets/1ae3de60ccc1cfcafdfe1576.webp","https://www.mangago.me/read-manga/touhou_girl_reset_doujinshi/",3574],["The Bully and the Bullied","Yuriyurizaem0n",1,1,1,7.7,120,"6.30.3","[url=https://www.pixiv.net/member.php?id=46479515][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/yuriyurizaem0n][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]","Ijimekko to Ijimerarekko no Hanashi; いじめっ子といじめられっ子の話",2115,0,"../assets/141bcf41dcce1d8200e0e8a6.webp","https://www.mangago.me/read-manga/the_bully_and_the_bullied/",3575],["My True Feelings","Shioya Teruko",1,1,1,8.9,68,"19.30.2.4","","",0,2115,"../assets/b3894b281f00acee181f36ab.webp","https://www.mangago.me/read-manga/my_true_feelings/",3576],["Kimi No Kishi","Kirihara Kotori",1,1,1,7.7,26,"30.4.5","Chigusa is frustrated with her inability to protect her friend, Arisa.","きみの騎士; 你的騎士; Your Knight",0,2116,"../assets/136caaa3df4a0d20ea62d720.webp","https://www.mangago.me/read-manga/kimi_no_kishi/",3577],["Melancholy of a Yuri Otaku Girl","Tamamusi",1,1,1,8.5,53,"21.20.30.0.4.6.3","Melancholy of a Yuri Otaku Girl when she finally started a girls only school.","姫女ー百合オタ女子の憂鬱",2602,2117,"../assets/b64ab13867f8589f1a48c782.webp","https://www.mangago.me/read-manga/melancholy_of_a_yuri_otaku_girl/",3578],["Kantai Collection Dj - Umi No Kasane","Mosuke, Nopland",1,1,1,8.7,35,"20.2.6","","艦隊これくしょん dj - うみの重ね",2117,0,"../assets/d6c8f391129fe197e30e2615.webp","https://www.mangago.me/read-manga/kantai_collection_dj_umi_no_kasane/",3579],["Ichigo Aji","Hazuki Natsu",0,1,1,8.8,48,"4.6.30.3","[url=https://www.pixiv.net/en/users/1501671][img]https://i.imgur.com/oiVINmy.png[/img] Artist’s Pixiv[/url]\n[url=https://twitter.com/natu_k_][img]https://i.imgur.com/dQCXZkU.png[/img] Artist’s Twitter[/url]\n[url=https://hazukinatu.fanbox.cc/][img]https://i.ibb.co/2NM00XW/fanbox-logo.png[/img] Artist’s Fanbox[/url]","Rasa Stroberi; Taste of Strawberry; イチゴ味",2603,2118,"../assets/5fed85a03087039a456b89da.webp","https://www.mangago.me/read-manga/ichigo_aji/",3580],["Good Girl and Delinquent","Shirasu Don",1,1,1,8.9,238,"30.3.6","","不良っ子と良い子",2118,0,"../assets/a9498bad7dbbacf97d1a7d63.webp","https://www.mangago.me/read-manga/good_girl_and_delinquent/",3581],["Otonari Bocchi","Tsuke",0,1,1,8.8,85,"6.30.3.32","Published in Yuri Hime.","",2119,0,"../assets/c94abf0333550f9ba9c8c0a5.webp","https://www.mangago.me/read-manga/otonari_bocchi/",3582],["I Hate Chuu","NAGATO Tomohiro",0,0,7,8.8,16,"0.26.4.22","Tokishika is a high school girl who is just a little, really just a little, selfish.\nOne day, she finds Iena collapsed on the street and falls in love at first sight.\n\"If I let her go now, I'll never see her again,\" Tokishika instinctively thinks, and uses all her power, connections, and excuses to promise to live with Iena.","アイ・ヘイ・チュー",0,2119,"../assets/dfc65627e68c1b7b40edbc4b.webp","https://www.mangago.me/read-manga/i_hate_chuu/",3583],["PreCure dj: On A Summer Day, Ten Years Ago","Yukihiko Azuma",1,1,1,7.4,16,"3.20.6.4.30","A more recent (C90) work by Azuma Yukihiko. A cute fluffy SakiMai summer romance.","",2604,2120,"../assets/f89164be8936b439b808b815.webp","https://www.mangago.me/read-manga/precure_dj_on_a_summer_day_ten_years_ago/",3584],["Nanoha dj: Aiwoawasete Lyrical Nanoha","Hiroyuki, Makoto Sakurai, Toshiya Wakabayashi, Onion, Yuugo, Yuuki, Jura, Yuukichi",1,1,8,7.1,13,"0.19.20.6.30","No description.","",2121,0,"../assets/29b3e049af25a0f3c87b8b05.webp","https://www.mangago.me/read-manga/nanoha_dj_aiwoawasete_lyrical_nanoha/",3585],["Love Live! - Mask of Smiles (doujinshi)","Pippi Kaiwai",1,1,2,9.0,2,"20.1.2.4","Pairings: Honoka x Eri x Nozomi.","ラブライブ! dj - 笑顔の仮面",0,2121,"../assets/13ee110705fe79c4a14ccb4a.webp","https://www.mangago.me/read-manga/love_live_mask_of_smiles_doujinshi/",3586],["Honey & Mustard - Honey & Mustard 2.5 (Doujinshi)","Akicocotte (Circle)",1,1,1,9.2,12,"20.4","A follow-up doujinshi to Renai Joshika Chapter 3: Honey & Mustard 2( http://www.batoto.net/comic/_/comics/renai-joshika-r5609 )","Honey & Mustard dj - Honey & Mustard 2.5; Office Romance: Women's Divisionedit dj - Honey & Mustard 2.5; Renai Joshika dj - Honey & Mustard 2.5",0,2122,"../assets/2d9ad252ee6ce7f013fbaf0a.webp","https://www.mangago.me/read-manga/honey_mustard_honey_mustard_25_doujinshi/",3587],["Karaoke Box de Ecchi Gokko shi Tetara Tenin-san ni Mirareta Hanashi","Aweida",1,1,1,8.2,160,"19.6","","We Had Pretend Sex in the Karaoke Box and the Clerk Saw Us",2123,0,"../assets/5d7e606c5946b257a3a4910c.webp","https://www.mangago.me/read-manga/karaoke_box_de_ecchi_gokko_shi_tetara_tenin_san_ni_mirareta_hanashi/",3588]];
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
