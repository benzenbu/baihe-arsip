import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

type Row = [string, string, number, number, number, number, number, number, string, string, string, string, string, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Dynasty Scans · Season 4 · Chapter Lepas & Doujin 2";
const SUMMARY = "Season 4 · Chapter Lepas & Doujin 2: 11 rak, 1.013 judul (#2.739–#3.751).";
const HEAD = "Season 4 · Chapter Lepas & Doujin 2";
const SUB = "11 rak · 1.013 judul · #2.739–#3.751";
const INFO: { total: number; shelves: number; done: number; wip: number; oneshot: number; series: number; anth: number; pr: string; sr: string; top: [string, number][] } | null = {"total":1013,"shelves":11,"done":1013,"wip":0,"oneshot":32,"series":0,"anth":0,"pr":"tidak tersedia","sr":"–","top":[["Comedy",258],["Love Live!",157],["Touhou Project",144],["Full color",104],["BanG Dream!",84],["Original",84],["It's Not My Fault That I'm Not Popular!",77],["School girl",73],["Drama",67],["Read left to right",63],["Love Live! Sunshine!!",60],["Maki x Nico",59],["Love Live! Nijigasaki Academy School Idol Club",47],["Aaaaaangst",42],["Shoujo Kageki Revue Starlight",42],["Slice of life",42]]};
const LIST: Nav[] = [{"key":"d30","title":"Rak Dynasty 30","sub":"#2.739–#2.831 · 93 chapter lepas · rilis 2021-07-07 s.d. 2021-04-02","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/8d5e6132-178b-4ae6-870f-2890399e24c7","current":false},{"key":"d31","title":"Rak Dynasty 31","sub":"#2.832–#2.923 · 92 chapter lepas · rilis 2021-04-01 s.d. 2021-01-21","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/b154f353-5b71-4f1c-bc95-a4eafbbcc114","current":false},{"key":"d32","title":"Rak Dynasty 32","sub":"#2.924–#3.015 · 92 chapter lepas · rilis 2021-01-20 s.d. 2020-11-05","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/1f5bc753-b44d-423a-9dd9-fde2ee933bcb","current":false},{"key":"d33","title":"Rak Dynasty 33","sub":"#3.016–#3.107 · 92 chapter lepas · rilis 2020-11-05 s.d. 2020-08-27","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/72669a04-631d-46f4-a7d9-a4aa377a5266","current":false},{"key":"d34","title":"Rak Dynasty 34","sub":"#3.108–#3.199 · 92 chapter lepas · rilis 2020-08-25 s.d. 2020-06-20","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4731773d-4575-42a8-ad50-99fc8d9d0ee8","current":false},{"key":"d35","title":"Rak Dynasty 35","sub":"#3.200–#3.291 · 92 chapter lepas · rilis 2020-06-19 s.d. 2020-04-15","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4e2dcfae-bae2-456f-b949-6bf62dc872ce","current":false},{"key":"d36","title":"Rak Dynasty 36","sub":"#3.292–#3.383 · 92 chapter lepas · rilis 2020-04-15 s.d. 2020-01-25","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a754abac-9e1f-4539-8d19-bd0db6798127","current":false},{"key":"d37","title":"Rak Dynasty 37","sub":"#3.384–#3.475 · 92 chapter lepas · rilis 2020-01-24 s.d. 2019-10-29","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f5a4907b-0084-4cd8-af4b-d92e3e335100","current":false},{"key":"d38","title":"Rak Dynasty 38","sub":"#3.476–#3.567 · 92 chapter lepas · rilis 2019-10-29 s.d. 2019-08-12","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/539d6bfe-5c32-40ad-9287-626d7fadecf4","current":false},{"key":"d39","title":"Rak Dynasty 39","sub":"#3.568–#3.659 · 92 chapter lepas · rilis 2019-08-11 s.d. 2019-06-10","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/cdb150e5-636d-42af-a12f-feff8b10ed1b","current":false},{"key":"d40","title":"Rak Dynasty 40","sub":"#3.660–#3.751 · 92 chapter lepas · rilis 2019-06-10 s.d. 2019-03-11","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9693c2f3-ca2c-4e23-9299-44f930eec21b","current":false}];
const LIST_DOUJIN: number = 981;
const NAV: Nav[] = [{"key":"home","title":"Rak Manga Dynasty Scans","sub":"Beranda · daftar Season","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0e733950-f306-4e9b-8046-c2cf2d2760af","current":false},{"key":"s1","title":"Season 1 · Series Populer","sub":"11 rak · 981 judul","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/995d6637-2c8e-4748-bccd-1e42898d5405","current":false},{"key":"s2","title":"Season 2 · Series & Anthology Lainnya","sub":"7 rak · 734 judul","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/bbc5f306-3518-4b2c-b015-99dcf4a88df1","current":false},{"key":"s3","title":"Season 3 · Chapter Lepas & Doujin 1","sub":"11 rak · 1.023 judul","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ab233c1d-837e-419f-8ebf-20a9579b7264","current":false},{"key":"s4","title":"Season 4 · Chapter Lepas & Doujin 2","sub":"11 rak · 1.013 judul","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/b43b246b-128d-4675-9ca2-b870a00cb1eb","current":true},{"key":"s5","title":"Season 5 · Chapter Lepas & Doujin 3","sub":"11 rak · 1.012 judul","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/25f379e3-c4af-4905-9bde-e854f29f9877","current":false},{"key":"s6","title":"Season 6 · Chapter Lepas & Doujin 4","sub":"10 rak · 920 judul","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e87af6b9-e0bc-461e-8204-f23cbcfd20ba","current":false},{"key":"s7","title":"Season 7 · Chapter Lepas & Doujin 5","sub":"10 rak · 920 judul","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4d9bf5e1-c732-492f-86a6-52ff487fda57","current":false},{"key":"s8","title":"Season 8 · Chapter Lepas & Doujin 6","sub":"10 rak · 920 judul","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/30c74df8-75af-4b13-854c-190d0564cfcb","current":false}];
const TAGS: string[] = ["Yuri","Comedy","Touhou Project","Drama","Full color","School life","Romance","Love Live!","Slice of life","School girl","Fantasy","4-koma","Original","Action","Adult life","Puella Magi Madoka Magica","Wholesome","Aaaaaangst","Read left to right","Love Live! Sunshine!!","Blushing","Nanoha","BanG Dream!","Sequel","Supernatural","Age gap","The Idolmaster","Maki x Nico","Tsundere","Nanoha x Fate","Introspective","Birthday","Homura x Madoka","Subtext","Food","Moe up the butt","Childhood friends","Animal ears","Anime","Kantai Collection","Glasses","Violence","Love Live! Nijigasaki Academy School Idol Club","It's Not My Fault That I'm Not Popular!","No text","Marisa x Reimu","Love triangle","Alice x Marisa","Height gap","Official","Alternate reality","What the fuck am I reading?","Shoujo Kageki Revue Starlight","Long strip","Kyouko x Sayaka","Parody","Lots of kissing","Valentine's","Idiot couple","Drunk","Spoilers","Tomboy","Tragedy","College","Saki","Office lady","Chibi","Eli x Nozomi","Christmas","Couple life","Music","Meiling x Sakuya","Childification","Marriage","Maid","Bocchi The Rock!","Claudine x Maya","Sci-fi","Roommates","Co-worker","Sleeping","Idol","Prequel","Aikatsu!","Mystery","Image set","Magia Record: Puella Magi Madoka Magica Side Story","Love Live! Superstar!!","Kaguya x Mokou","Sports","Delinquent","Girls und Panzer","Monster girl","Historical","Mangaka","Student x Teacher","Hibike! Euphonium","Non-moe art","Adventure","Reversal","Hanamaru x Yoshiko","Gyaru","Cross-dressing","Vampire","Partial color","Virtual Youtuber","Keine x Mokou","K-ON!","Yandere","Maribel x Renko","Hisa x Mihoko","Yuru Yuri","Remilia x Sakuya","Miorine x Suletta","Gundam: The Witch from Mercury","Nico x Nozomi","Witch","Kemono Friends","Reimu x Yukari","hololive","Horror","Crossover","Yuyuko x Youmu","Kuudere","Yuri crush","Creepy","Bisexual","Wishful thinking","Chika x Riko","Cosmic Princess Kaguya","Bullying","Fate/X","Science babies","Senki Zesshou Symphogear","Lucky Star","Kokoro x Misaki","Depressing as fuck","Dark skin","Mahou shoujo","Genshin Impact","Time travel","Spin-off","Mai Hime","Shizuru x Natsuki","Tomoko x Yuri","Pocky game","Lots of hugging","404: Men Not Found","Lycoris Recoil","Hair","Text","Konata x Kagami","Junna x Nana","Maria-sama ga Miteru","Smoking","Biting","Pokémon","Attack on Titan","Akagi x Kaga","New Year's","Kotori x Umi","Isekai","Demon","Older than she looks","Robot","Harem","Lisa x Yukina","Honoka x Nico","Fire Emblem","Disability","Polyamory","Theater","Very large size gap","Player","Chika x You","Chisato x Takina","Alice x Reimu","Riko x You","Hanayo x Rin","Gender bender","Asuka x Tomoko","Christa x Ymir","Parsee x Yuugi","Honoka x Kotori x Umi","Zombies","Clones","Body swap","Arknights","Uma Musume: Pretty Derby","Eli x Umi","Kabedon","Project Sekai","Halloween","Ghost","Cheating","Smell","Keke x Sumire","Natsuki x Yuuko","Bath","Hitori x Ikuyo","Ayumu x Yu","Kotori x Nico","Alice x Patchouli","Hitori x Nijika","Marisa x Patchouli","Student council","Social gap","Philosophical","Twins","Animalization","Abuse","Artist","Abandonment issues","VOCALOID","Tomoko x Ucchi","Iroha x Kaguya","Sayo x Tsugumi","Koakuma x Patchouli","Manly","Tomoko x Everyone","Natsuki x Riina","Pseudo-incest","Psychological","Koishi x Satori","DokiDoki! PreCure","Moca x Ran","Dia x Kanan x Mari","Yumi x Momoko","Autobiographical","Amnesia","Mature","Muscles","Ran x Yukari","Himawari x Sakurako","Mio x Ritsu","Mizore x Nozomi","Kanako x Suwako","Eli x Nico x Nozomi","Yoshiko x You","Valkyrie Drive","Guns and explosions","Rivals","Suicide","Stalking","RWBY","Love Live! Hasunosora Jogakuin School Idol Club","April Fools'","Byleth x Edelgard","Ayumu x Setsuna","Hibiki x Miku","Villainess","Public transportation","Alien","Old school","Nazrin x Shou","Beach","Duplicate","Anon x Soyo","Assault Lily","Iroha x Yachiyo (Cosmic Princess)","Drugs","Ice cream","Reimu x Sanae","Aoi x Ichigo","Transgender","Live action","Hidamari Sketch","Ran x Yurika","Slow Start","Kanan x Mari","Honoka x Kotori","Honoka x Umi","Dia x Kanan","Kyouko x Mami","Azusa x Yui","Rin x Uzuki","Kindred Spirits on the Roof","Flandre x Remilia","Rin x Utsuho","Assassin","Lots of JPG artifacts","Chubby","Space","Honoka x Tsubasa","Sailor Moon","Hecatia x Junko","Luka x Miku","Ruby x Yoshiko","Arisa x Kasumi","Chisato x Kaoru","Kasumi x Shizuku","Splatoon","Nemoto x Tomoko","Reisen x Youmu","ES - Eternal Sisters Vol 1","Lots of animals","Guro","Exes","Insane amounts of title","Bloodshed","Non-science babies","Gochuumon wa Usagi desu ka?","Riko x Yoshiko","Yukari x Yuyuko","Hijiri x Miko","Alice x Sakuya","An x Kohane","Escape room","Ganyu x Keqing","Anastasia x Minami","Chisato x Kanon (Love Live)","Kumiko x Reina","Hanayo x Maki","Reimu x Remilia","Nemoto x Yuri","Mamori x Mirei","Lillie x Moon","Blackmail","Anthropomorphization","Fairy tale","Maki x Rin","Ruby x Weiss","Sakiko x Uika","SSSS.Gridman","Iroha x Yachiyo (Madoka Magica)","Aya x Chisato","Marisa x Sakuya","Smile PreCure!","There's No Way I Can Have A Lover! *Or Maybe There Is?","Girls Band Cry","Kaban x Serval","POV","Nijika x Ryo","Language gap","Hirari: Extra Issue Girls' Club Anthology After School!","Yuuki Yuuna wa Yuusha de Aru","Overwatch","Yuyushiki","Aya x Hatate","Ayano x Kyouko","Little Witch Academia","Strike Witches","Mermaid","Shrine maiden","Based on a game","Mecha","Bread","Akuma No Riddle","Not yaoi","Haruka x Michiru","Hina x Sayo","Kiss meter","Ren x Rika","Ayumu x Shioriko","Aya x Momiji","Rina x Takumi","Doremy x Sagume","Murasa x Nue","Ai x Rina","Kagerou x Wakasagihime","Eli x Nico","Alina x Karin","Aya x Reimu","Mako x Yoshida","Eiko x Kiyose","Kyouko x Yui","HeartCatch PreCure!","Comic Lily Vol 1","Angel","Bloom Into You","Deity","Bears","Light/Web novel","Kirakira PreCure a la Mode","Hayate x Blade","Akane x Rikka","Saaya x Tae","Pripara","Menstruation","Hikari x Karen","Hot spring","Rin x Ruka","Kotonoha Amrilato","Self-insert","Himari x Tomoe","Setsuna x Vice President","Umineko no Naku Koro ni","Kanade x Syuko","Frederica x Shiki","Calliope x Kiara","Lobotomy Corporation","Kagerou x Shiranui","Dia x Hanamaru","Ange x Princess","Princess Principal","Miho x Yukari","Go! Princess PreCure","Fuuka x Rinne","Alice x Yuuka","Seiga x Yoshika","Einhart x Vivio","Mami x Yukiho","Reimu x Sakuya","Chen x Ran","Komachi x Shikieiki","ES - Eternal Sisters Vol 2","Not lizard","Non-binary","Ace/Aro","Superhero","Ninja","Furry","New Game","Girls Frontline","Sono Hanabira ni Kuchizuke wo","Seija x Shinmyoumaru","Andou x Oshida","Kumano x Suzuya","A Certain Scientific Railgun","Mutsu x Nagato","Koishi x Kokoro","Kiniro Mosaic","Insane amounts of hand-holding","Touko x Yumi","Nijisanji","Noriko x Shimako","Zombie Land Saga","Emma x Karin","Kasumi x Yu","Hanamaru x Ruby","Meiling x Remilia","Mitama x Momoko","Alisa x Yukiho","Asuka x Kaori","Kosuzu x Mamizou","Noriko x Tokiko","Honoka x Maki","Pretty Rhythm","Homura x Sayaka","Haruka x Minami","Remilia x Satori","Kanon x Misaki","Arisa x Saaya","Akko x Diana","Galette Vol 5","Flandre x Marisa","Dia x Mari","Kill Me Baby","Lion x Moose","Tougou x Yuuna","Chino x Cocoa","Marisa x Nitori","Wriggle x Yuuka","Ryuuka x Toki","Eirin x Kaguya","Dolce Vol 1","Aoi Shiro","Trippy","Girls' Last Tour","Gang","Tattoo","Cars","Kasumi x Saaya","Kirika x Shirabe","Gudako x Mash","Honkai Impact 3rd","Noir","Kirika x Mireille","Soaring Sky! Pretty Cure","Mashiro x Sora","Mokou x Mystia","Chihaya x Haruka","Alice x Mystia","Ajisai x Renako","Hitori x Kikuri","Touhou Gairai Ihen ~ Strange Creators of Outer World. Vol 11","Lisa x Moca","Ikuyo x Ryo","Flandre x Koishi","Lappland x Texas","Cirno x Daiyousei","Saki x Yachie","Dia x Eli","Kanan x Ruby","Kasumi x Setsuna","Shenlin x Yujia","Maikaze x Nowaki","Akyuu x Kosuzu","Parsee x Yamame","Ran x Tsugumi","Mami x Nagisa","Galette Vol 8","Makoto x Yukiho","Patchouli x Remilia","Kitakami x Ooi","Miko x Tojiko","Marceline x Princess Bubblegum","Adventure Time","Anzu x Kirari","Hirari: Extra Issue Girls' Club Anthology After School! 2","Tracer x Widowmaker","Kogasa x Sanae","Neon Genesis Evangelion","Momoka x Yuri","Yuri Hime Vol 16","Yuri Shimai Vol 1","Reverse isekai","Amputee","Moefication","Cosplay","Shoujo","Princess carry","Ambiguous gender","Hanayo x Nico","Black-tailed Prairie Dog x North American Beaver","Pregnant","Hijiri x Shou","Product placement","Eirin x Keine","Nao x Reika","Mana x Rikka","Momo x Yuuko","The Demon Girl Next Door","Kamiina Botan, the Drunken Form is a Lily Flower","Ineffa x Jahoda","Hitori x Ryo","Leah x Ruby","Maki x Umi","Sachiko x Yumi","The Idolmaster: Shiny Colors","Nichijou","Setsuna x Yu","Kaho x Kozue","Kasumi x Lanzhu","Dia x Yoshiko","Higurashi no Naku Koro ni","Ena x Mafuyu","Alice x Shinki","Hypnosis","Kaede x Rena","Galette Vol 3 ","Danganronpa","Homura x Kyouko","Self-harm","Aya x Sanae","Chika x Dia","Gloria x Marnie","Marina x Pearl","Kaede x Yurika","Granblue Fantasy","Sonya x Yasuna","Galette Vol 1","Kobayashi-san-chi no Maid Dragon","Kill la Kill","Aoi x Ran","Akari x Chinatsu","Lady J x Rain","Karen x Nao","Chika x Riko x You","Reisen x Tewi","Tsubomi Vol 21","Miyuki x Reika","Ano x Yuna","Makoto x Rikka","Mika x Yui","Dekomori x Nibutani","Love, Chunibyo & Other Delusions","Hirari Vol 7","Rin x Satori","Satori x Utsuho","Kaga x Zuikaku","Hirari Vol 9","Bell x Otoha","Ichigo x Mizuki ","Sayuri-hime Vol 7","Eli x Honoka","Kanako x Sanae","Ako x Shizuno","The Melancholy of Haruhi Suzumiya","Art book","Eila x Sanya","Yuri Hime Vol 14","Kana x Mihoko","Sayuri-hime Vol 4","Aria","Yuri Hime S Vol 2: Autumn 2007","Yuri Hime S Vol 3: Winter 2007","Sakuya x Youmu","Yuri Shimai Vol 2","Younger than she looks","Lizard","Mahou shounen","Medieval","Nun","Telling twins apart","Biographical","Goodbye Lara","Lara x Mari","Lots of ruffling","Elf","Blake x Yang","Possession","Citrus","Yotsuba&!","Franka x Liskarm","Ramen","Karin x Setsuna","Maki x Rin x Hanayo","Sakura Trick","Espionage","Anchovy x Maho","Maria x Tsubasa","Lanzhu x Shioriko","Sayaka x Yuu","Pirate","Cecilia x Gigi","Puking","Botan x Ibuki","Kaho x Renako","Mutsumi x Nyamu","Nishino Flower x Seiun Sky","Admire Vega x Narita Top Road","Sae x Shiromi","Ai x Junko","Taki x Tomori","Dia x You","Maho Girls PreCure!","Momoka x Nina","Miku x Chris","Futaba x Kaoruko","Kanata x Shizuku","Ringo x Seiran","Kasen x Reimu","Rika x Satoko","Amelia x Gura","Coming out","Haruka x Minori","Ch'en x Hoshiguma","Sae x Syuko","Amber x Eula","Saki x Sakura","Aiko x Mio","Yuri Hime Vol 43: 2014.7","Mayu x Sachiko","Chisato x Ren","Kanon x Keke","Anchovy x Pepperoni","Junko x Reisen","Legs","Kokoro x Masara","Maki x Nozomi","Yujin x Tenma","Library of Ruina","Beidou x Ningguang","Kanan x Riko","Erika x Miho","Ibaraki Douji x Shuten Douji","Azur Lane","Hilda x Marianne","Kana x Tomoe","Gudako x Leonardo da Vinci","Aya x Hina","Alice x Everyone","Sanae x Suwako","Doctor x Kal'tsit ","Nessa x Sonia","Chito x Yuuri","Kiratto Pri☆Chan","Ako x Rinko","Kei x Sei","Honoka x Everyone","Everyone x Everyone (2hu)","Tsubomi Vol 3","Tomoko x Yoshida","Galette Vol 4","Miku x Riina","Hijiri x Shikieiki","Lunasa x Youmu","Nono x Risa","Aya x Yoko","Galette Vol 7","Kobayashi x Tooru","Hirari Vol 2","Mai x Saki","Futari wa Pretty Cure Splash Star","Haruki x Isuke","Eli x Maki","Akira x Yukari","Fennec x Raccoon","Chris x Tsubasa","Miki x Ritsuko","Hirari Vol 14","Chinatsu x Yui","Petit Galette Complete","Futo x Tojiko","Fine x Izetta","Izetta: The Last Witch","Sachiko x Syoko","Yuri Shoujo Vol 3","Sasa x Umi","Ran x Sora","Makoto x Miki","Haruka x Kirara","Hyperdimension Neptunia","Hirari Vol 5","Hirari Vol 8","Haruka x Hibiki","Hugh Jackman","Erica x Gertrud","Hatate x Momiji","Shoukaku x Zuikaku","Nodoka x Saki","Eirin x Reisen","Nodoka x Yui","Alice x Sanae","Shion x Yayoi","Psycho Pass","Alice x Shanghai","Marisa x Shanghai","Center x Nezumi","Majisuka Gakuen","Dolce Due","Yuri Shoujo Vol 2","Sayuri-hime Vol 5","Yuri Hime Vol 13","Yuri Hime Vol 22: 2011.1","Subaru x Teana","Tsubomi Vol 4","Yuri Hime S Vol 9: Summer 2009","Tsubomi Vol 1","Sei x Shimako","Yuri Shimai Vol 4","Small breasts","System administrator","Lesbian sidecouple","Roleplay","Not het","Slime girl","Slavery","Wrestling","Akaiito","3D","Hakuno x Nero","Cirno x Reimu","Maki x Riko","Mikasa x Sasha","Hitori x Everyone","Yama no Susume","Aoi x Hinata","Futari wa Pretty Cure","Iroha x Roka","Iroha x Kaguya x Yachiyo","Chin-Lan x Kanade","Agnes Tachyon x Jungle Pocket","Pomni x Ragatha","The Amazing Digital Circus","Taki x Umiri","Houseki no Kuni","Bort x Diamond","Hitori x Seika","Byleth x Rhea","Meisho Doto x T.M. Opera O.","Columbina x Sandrone","Honami x Shiho","Hana x Tamate","Kronii x Everyone","Hina x Nitori","Mari x You","Mirai x Riko","UTAU","Costume swap","Steven Universe","Karen x Mahiru","Mia x Rina","Matsuri x Miyu","Hitori x Yoyoko","Nina x Subaru","Ruka x Yuki","Heaven Burns Red","Momoka x Nina x Subaru","Gabriel Dropout","Blue Archive","Eirin x Tewi","Massage","Kiwi x Utena","Looking Up to Magical Girls","Megumi x Rurino","Okayu x Korone","Setsuna x Shioriko","Kozue x Tsuzuri","Yuri Hime Vol 88: 2019.7","Kinako x Natsumi","Asuka x Yuri","Amelia x Ina","Yuri Hime Vol 109: 2021.4","Flowers","Galette Vol 18","Airi x Shizuku","Nono x Rin","Keiki x Yachie","Akari x Irida","Selfcest","Drama Club President x Shizuku","Mejiro McQueen x Tokai Teio","Kosuzu x Reimu","Chris x Hibiki","Hijiri x Murasa","Kotori x Maki","Yuri Hime Vol 81: 2018.12","Yuri Hime Vol 99: 2020.6","Mihono Bourbon x Rice Shower","Doki Doki Literature Club!","Mokou x Sumireko","Chisato x Kanon","Amber x Lumine","Kyoko x Shinobu","D4DJ","Reimu x Yuuka","Nue x Seija","VA-11 HALL-A","Maple x Sally","BOFURI","Shiki x Syuko","Chloe x Max","Life Is Strange","Gebura x Hod","AK-12 x AN-94","Kuroshio x Oyashio","Flandre x Meiling","Meiling x Patchouli","CHU² x PAREO","Amity x Luz","The Owl House","Nico x Tsubasa","Star☆Twinkle PreCure","Hikaru x Lala","Yui x Yukari x Yuzuko","Chiho x Yui","Felicia x Tsuruno","Sekibanki x Wakasagihime","Meiling x Everyone","Ema x Maika","Aya x Cirno","Bernkastel x Erika","Mako x Miho","Chinatsu x Yui (IMas)","Midori x Ume","Crayon Shin-chan","Touko x Yuu","Eiko x Hana","Aoi x Himari","Lala x Mirei","Hinata x Noa","Watashi ni Tenshi ga Maiorita!","Catherine x Shamir","Chiho x Kei","Tantei Opera Milky Holmes","Dennou Coil","Hanamaru x Ruby x Yoshiko","Nintendo","Fumika x Kanade","Dia x Ruby","Release the Spyce","Prince of Wales x Prinz Eugen","Yuri Hime Vol 77: 2018.8","IA x Yukari","Mikuru x Mizuki","Akko x Mari","Girl Friends","Galette Vol 6","Nonon x Satsuki","The Ring","Mishiro x Uzuki","Futo x Miko","Shima x You","Hirari Vol 3","Miko x Sekibanki","Kaede x Miyu","Miyako x Yuno","Madoka x Rin","Everyone x Kaede","Galette Vol 2","Mystia x Wriggle","Kogasa x Yoshika","Mika x Miria","Mai-Otome","Mokou x Tewi","Croix x Ursula","Arnice x Lilysse","Nights of Azure","Djeeta x Zeta","Everyone x Umi","Animal cruelty","Kokoro x Satori","Animated","Aoba x Hifumi","Hirari Vol 12","Yuri Hime Vol 20","Alice x Remilia","Alice x Mana","Kaguya x Reisen","Reimu x Satori","Kou x Rin","Eli x Kotori","Iowa x Kongou","Tatsuta x Tenryuu","Makoto x Mana","Ichirin x Murasa","Hirari Vol 13","Mana x Regina","Hina x Yuna","Fang x Vanille","Final Fantasy XIII","Meiling x Yuuka","Charlotte x Kasumi","Lucina x Severa","Nio x Yuri","Hiryuu x Souryuu","Ryuko x Satsuki","Alice x Shinobu","The Rolling Girls","Haru x Tokaku","Banba x Sumireko","Yuri Hime Vol 25: 2011.7","Blake x Weiss","Hirari Vol 1","Cirno x Letty","Lily Black x Lily White","Mamizou x Kyouko","Various","Fresh Pretty Cure!","Suite PreCure♪","Himeko x Mairu","Mai x Reo","Sumire x Teru","Hirari Vol 6","Koakuma x Shanghai","Marisa x Sanae","Erika x Tsubomi","Marisa x Yuuka","Misaka x Misaki","Minoriko x Shizuha","Tsubomi Vol 19","Hijiri x Marisa","Letty x Yuuka","Yurikan Vol 1: Feuille","Kyuubey x Mami","Yuri Hime Vol 15","Yuri Hime Vol 26: 2011.9","Tsubomi Vol 2","Sayuri-hime Vol 3","Tsubomi Vol 6","Raijin x Seikou","Akira x Sae","Hajime x Touka","Aeris x Tifa","Final Fantasy VII","Yuri Hime S Vol 10: Autumn 2009","Negima","Kuroko x Misaka","Kaya x Shouko","Sayuri-hime Vol 1","Yuri Hime S Vol 4: Spring 2008","Alicia x Akira","Sei x Shiori","Yuri Hime S Vol 1: Summer 2007","Yuri Hime Vol 1","Yuri Shimai Vol 5","Yuri Shimai Vol 3","Shogi","Tracing","Centaur","Super friends","Japan x Korea","Tsukihime","Yuri Is My Job","Fate x Signum","Leah x Sarah","Ami x Haruka","Albinism","A Room For Two","Artoria x Medusa","Artoria x Rin","Whispering You a Love Song","Bronya x Seele","Adachi and Shimamura","Adachi x Shimamura","Ginko x Hime","Kallen x Sakura","My Wish Is To Fall In Love Until You Die","Admiral x Shikinami","Kakegurui","Honoka x Nagisa","Strawberry Shake Sweet","Kashima x Ooi","Alice x Hourai","Eula x Jean","Azumanga Daioh","Flandre x Kogasa","Magic: The Gathering","Suika x Yuugi","Mutsumi x Sakiko","Daitaku Helios x Mejiro Palmer","Raana x Taki","Keine x Yuuka","Shimako x Everyone","Konata x Tsukasa","Konata x Miyuki","Anne Happy","Meiling x Yuugi","Akagi x Shoukaku","Akyuu x Aya","Marisa x Youmu","Anon x Tomori","Hotaru x Houka","Fenomeno x Gold Ship","Kotone x Misuzu","Kaho x Sayaka","Scars","Kaho x Tsuzuri","Kiana x Mei","Everyone x Special Week","Sakiko x Tomori","Ibuki x Kanade","Medusa x Sakura","Miyako x Viola","Calliope x Everyone","Mortis x Soyo","Azusa x Ui","Lilja x Sumika","Aglaea x Everyone","Honkai: Star Rail","Cinnabar x Phosphophyllite","Marina x Shizuka","Takopi's Original Sin","China x Hiro","Amate x Nyaan","Gundam: GQuuuuuuX","Hitori x Sasaki","Ariya x Asama","Elis x Sariel","Soyo x Taki","Mortis x Nyamu","Mei x Shiki","Ichika x Saki","Mai x Tazusa","Sachi x Tsuzuri","Akyuu x Reimu","Dantsu Flame x Jungle Pocket","Hishi Miracle x No Reason","Madoka x Tooru","Calliope x Gigi","Elizabeth x Nerissa","You x Everyone","Ruby x You","Hornet x Lace","Hollow Knight","Miku x Everyone","Renako x Everyone","Mia x Yu","Kozue x Megumi","Daiwa Scarlet x Vodka","Lapis Lazuli x Peridot","Silence Suzuka x Special Week","Mio x Yuuko","Everyone x Kozue","Bijou x Kaela","Rei x Teto","Caesar x Luciana","Zenless Zone Zero","Laura x Manatsu","Tropical-Rouge! PreCure","Rupa x Tomo","Nitori x Yamame","Kaede x Yuri","Hiyori x Koi","Slow Loop","Kaguya x Tewi","Mashiro x Nanami","Kikyou x Sensei","Arisa x Tae","Claudine x Everyone","Mokou x Star Sapphire","Jasper x Lapis Lazuli","Nice boat","Flandre x Yuuma","Maya x Nana","Nerissa x Shiori","Sayaka x Tsuzuri","Falin x Marcille","Dungeon Meshi","Doremy x Reisen","Calliope x Ina","Jo'on x Shion","Baelz x IRyS","PA-san x Seika","Azusa x Hifumi","Everyone x Kanata","Ao x Kanade","Aya x Megumu","Ena x Mizuki","Megumu x Ran","Sora x Texas","Not yuri","Monogatari","Kanbaru x Ougi","Kanon x Sumire","Alice x Cirno","Everyone x Kaela","Lisa x Sayo","Anis x Euphie","The Magical Revolution of the Reincarnated Princess and the Genius Young Lady","Yuri Hime Vol 78: 2018.9","Ikuyo x Nijika","Mei Fan x Yachiyo","Kotoha x Mamimi","Yuri Hime Vol 125: 2022.8","Ayaka x Lumine","Delia x Jessie","Chiester 45 x Chiester 410","Kaede x Minami","Minami x Shiki","Fumika x Minami","Minami x Miyu","Anna x Yuriko","Iyo x Tsumugi","Samurai Maiden","Yuri Hime Vol 85: 2019.4","Dia x Everyone","Ayumu x Rina","Eden x Elysia","Galette Vol 20","Chidori x Erika","Cirno x Flandre","Cirno x Remilia","Kinesis x Yuna","MapleStory","Amber x Collei","Everyone x Hatsushimo","Everyone x Rin","Kiriko x Yuika","Shenhe x Yelan","Shion x Tenshi","Crow x Siren","Marine x Rushia","Sonoko x Tougou","Mitsuri x Shinobu","Demon Slayer","Ayaka x Raiden","Galette Collaboration Vol 1","Everyone x Everyone (LLS)","Karin x Shizuku","Sachiko x Sae","Ai x Ayumu","Haruka x Kanata","Himeno x Karin","Asaki x Rina","Ako x Kirara","Caitlyn x Vi","League of Legends","Kronii x Mumei","Ch'en x Swire","Ashe x Widowmaker","Yuri Hime Vol 116: 2021.11","Noel x Flare","Sakuya x Tojiko","Michiru x Nazuna","BNA: Brand New Animal","Miko x Pekora","Hanayo x Everyone","Time Princess","Petit Galette 1","Goat girl","Jiro x Momo","My Hero Academia","Kanon x Ren","Nadeshiko x Rin","Yurucamp","Hibiki x Tsubasa","Hina x Natsumi","Diary of Our Days at the Breakwater","Lappland x Mostima","Mifuyu x Yachiyo","Librarian x Nozomi","Ayaka x Jun","22/7","Monika x Sayori","Loba x Valkyrie","Apex Legends","Red Riding Hooded Mercenary x Crimson Scar","Hagumi x Misaki","Maho x Miho","Emilico x Kate","Shadows House","Rui x Touko","Dropout Idol Fruit Tart","Beni-Enma x Gudako","Mari x Ruby","Hu Tao x Yanfei","Ayumu x Setsuna x Yu","G36 x SV98","Christina x Jun","Princess Connect!","Ran x Tomoe","Yuri Hime Vol 110: 2021.5","Kaede x Riri","Kaede x Yuyu","Sei x Stella","Futaki x Koharu","Galette Vol 17","Jean x Lisa","Hiyoko x Mahiru","Youjo Senki","Ibaraki Douji x Sitonai","One Piece","Nami x Robin","Marisa x Narumi","Alice x Miho","Rimi x Tae","Admiral x Kongou","Admiral x Shiranui ","Yuri Hime Vol 107: 2021.2","Mahiru x Suzu","Souda x Yakumo","Jean Bart x Massachusetts ","Darjeeling x Rosehip","Gudako x Jeanne Alter","Nemu x Touka","Yuri Hime Vol 102: 2020.9","Yuri Hime Vol 98: 2020.5","Ayana x Female President","The Caligula Effect","Hye-In x Mia","Haruka x Tomochika","Uta no Prince-sama","Ezo Red Fox x Silver Fox","Everyone x Nico","Tsuruno x Yachiyo","Fischl x Lumine","Kaede x Mito","Fubuki x Matsuri","Lots of kotori","Karin x Kasumi","Anne x Marcy","Amphibia","Hinaki x Sumire","Exusiai x Mostima","LOCK x MASKING","Ai x Sakura","Yuri Hime Vol 100: 2020.7","Sumireko x Yukari","Dia x Riko","Exusiai x Texas","Eve x Maya","Nico x Yukiho","I Love You So Much, I Hate You","Hanayo x Honoka","Himiko x Tenko","Kaoruko x Maya","Nono x Ranko","Haru x Sayaka","Carmilla x Gudako","Beelzebub x Lucifer","Helltaker","Yuri Hime Vol 93: 2019.12","Sand Cat x Tsuchinoko","Andou x Marie","Blue Bird x Liz","Sakura x Tomoyo","Cardcaptor Sakura","Yuri Hime Vol 79: 2018.10","Yuri Hime Vol 82: 2019.1","Megumi x Tomoko","Closure x Doctor","Diya x Min","Butterfly Soup","Darjeeling x Kay","Rina x Shioriko","Chiyoko x Juri","Kaoru x Misaki","Reimu x Sekibanki","Sakuya x Sekibanki","Anna x Elsa","Frozen","Anna x Emo","Koishi x Utsuho","Maria x Suzu","Mikumo x Mirage","Macross Delta","Ichika x Yukari","Shiori x Yachiyo","LAYER x MASKING","Ran x Yukina","Nico x Rin","Kaori x Yuuko","Azumi x Marie","Cirno x Suwako","Chiho x Yuzuko","Riko x Ruby","Kogasa x Reimu","Kanan x Tsuki","Kirari x Shiki","Djeeta x Everyone","Chris x Maria","Hibiki x Kirika","Shirabe x Tsubasa","Kourin × Misaki","Cardfight!! Vanguard","Kyouko x Madoka","M Night Shyamalan","Everyone x Reimu","Chika x Ruby","Dorothy x Shion","Marisa x Parsee","Bodypainting","Fumie x Isako","Euryale x Gudako","Kasumi x Rimi","Miko x Okina","Bismarck x Warspite","Kama x Kiara","Kasumi x Rina","Miyazaki x Tomoko","Koharu x Mako","Mako x Yuri","Beatrice x Dorothy","Jill x Nove","Kaguya-sama: Love Is War","Aine x Mio","Eiko x Kamuri","Roco x Subaru","Kayo x Tama","Magic of Stella","Chika x Kanan","Peach x Rosalina","Dola x Honma","Gudako x Musashi","Sayaka x Touko","Natsuki x Yuri","Mayu x Producer","Miku x Nana","Shoukaku x Everyone","Producer x Shiki","Fuu x Mei","Abigail x Hokusai","Anna x Sara","Mirai x Sara","Chisato x Hina","Elsa x Karen","Sword Art Online","Madotsuki x Poniko","Yume Nikki","Lily x Yuzu","Gabriel x Vignette","Komachi x Parsee","Kiko x Tomoko","Chikage x Yuuna","Bowsette x Peach","Anna x Dorothy","Emperor Penguin x Royal Penguin","Elizabeth x Gudako","Fumika x Takumi","Mako x Saori","Kanna x Saikawa","Hanamaru x Kanan","Tsukasa x Tsukuyo","Mami x Sayaka","Agent 3 x Agent 8","Arisa x Stern","Alina x Mifuyu","Jaguar x Small-clawed Otter","Akyuu x Sekibanki","Konomi x Rio","Gudako x Mordred","Emperor Penguin x Tibetan Sand Fox","Ayano x Chitose","Meifeng x Momoka","Mirei x Momoka","Rola x Yume","Reimu x Tewi","Farting","Liones x Nina","Hina Logi","Momiji x Nitori","Brown Bear x Golden Snub-nosed Monkey","Asuka x Haruka","Flandre x Wriggle","Akira x Ichika","Akyuu x Nitori","Marie x Medb","Hinano x Emiri","Akane x Fumika","Yuri Hime Vol 68: 2017.11","Kiyose x Tama","Yuri Hime Vol 73: 2018.4","Kanan x Everyone","Momoko x Rena","Yuri Hime Vol 64: 2017.7","Kana x Mayu","Koishi x Yuuka","Pipimi x Popuko","Pop Team Epic","Yuri Hime Vol 72: 2018.3","Mai x Satono","Mai x Okina","Kisume x Yamame","Hatate x Sanae","Incomplete","Grey Wolf x Kaban","Yuri Hime Vol 62: 2017.5","Akari x Karen","Gudako x Nitocris","Satori x Sumireko","Chika x Kanan x You","Ereshkigal x Gudako","Fennec x Kaban","Kasen x Komachi","Medicine x Yuuka","Kanade x Karen","Kosuzu x Sekibanki","Ran x Shou","Akitsushima x Chiyoda","Gudako x Kiyohime","Shiho x Shizuka","Murasa x Parsee","Everyone x Kotori","Alpaca Suri x Japanese Crested Ibis","Junko x Suwako","Camilla x Hinoka","Koishi x Nue","Akko x Sucy","Marisa x Mokou","Yuri Hime Vol 61: 2017.4","Cirno x Sanae","Kogasa x Nue","Yuri Hime Vol 32: 2012.9","Everyone x Nozomi","Futo x Miko x Tojiko","Hatsuzuki x Teruzuki","Hibiki x Inazuma","Cocona x Yayaka","Flip Flappers","Mikuru x Sora","Eli x Maki x Nico","Asuka x Ranko","Akigumo x Makigumo","Naganami x Yuugumo","Chika x Yoshiko","Aki x Youka","Kiri x Tsukuyo ","D.Va x Mercy","Aya x Yuuka","Frederica x Kanade","Anabel x Mina","Mizuki x Sanae","Akane x Nao","Koume x Ryou","Aoba x Kou","Mahiru x Rola","Chino x Maya x Megumi","Kaede x Mizuki","Alphys x Undyne","Undertale","Street Fighter","Chun-Li x Juri","Kanade x Mizuki","Kanade x Mika","Ucchi x Yuri","Hiei x Kongou","Bismarck x Prinz Eugen","Rakuen (Le Paradis) Vol 16","D.Va x Sombra","High School Fleet","Akeno x Mashiro ","Hiromi x Maron","Mikan x Wilhelmina","Subaru x Yuriko","Everyone x Yang","Everyone x Ran","Kirara x Towa","Aoi x Erika","Shirobako","Koakuma x Sakuya","Momiji x Youmu","Reimu x Yorihime","Shikieiki x Youmu","Eirin x Yukari","Hatate x Hecatia","Clownpiece x Sagume","Eirin x Medicine","Aya x Nitori","Yukari x Yuuka","Remilia x Rumia","Ano x Hina","Ano x Nena","Miyu x Reiko","Arashi x Hagikaze","Mercy x Pharah","Maria x Sora","Iowa x Warspite","Kanade x Serena","Choukai x Maya","Atago x Takao","Matsuri x Yuu","Koishi x Nitori","Neptune x Noire","Agano x Noshiro","Rin x Sachiko","Nana x Yoshino","Yuri Hime Vol 42: 2014.5","Fusou x Yamashiro","Miki x Seina","Akane x Karen","Castle Town Dandelion","Megumi x Sachi","Lunasa x Raiko","Hibiki x Junyou","Cirno x Yuuka","Flandre x Reimu","Akira x Torino","Haruna x Houshou","Everyone x Maki","Yuri Hime Vol 31: 2012.7","One Punch Man","Kiyoshimo x Musashi","Hanayamata","Naru x Yaya","Elfnein x Maria","Meiling x Reisen","Eli x Rin","Hanayo x Kotori","Asuka x Mari","Dark Precure x Momoka","Akyuu x Keine","Aroma x Mikan","Erica x Marseille","Hatate x Nitori","Shigure x Taigei","Miyuki x Yayoi","FREEDOM","Akyuu x Komachi","Patchouli x Sakuya","Honoka x Rin","Hijiri x Shinki","Chitaru x Hitsugi","Kouko x Suzu","Sumireko x Mahiru x Shinya","Natsume x Sae","Mamechiyo x Misa","Asami x Korra","The Legend of Korra","Shigure x Yamashiro","Haruka x Mitsuki","Haruka x Yuu","Miku x Mio","Akari x Sumire","Admiral x Bismarck","Mami x Office Lady","Mei x Yuzu","Aoi x Shion","Anju x Erena","Daiyousei x Reimu","Hina x Minoriko","Hayate x Signum","Cirno x Kokoro","Lan x Madoka","Rinne no Lagrange","Chikuma x Tone","Hiyou x Jun'you","Jun'you x Ryuujou","Erwin x Yukari","Everyone x Sei","Jurina x Rena","Ske48","Yuri Hime Vol 29: 2012.3","Hibiki x Yayoi","Ritsu x Yui","Ika x Sanae","Shinryaku! Ika Musume","Hunter x Hunter","Madoka x Sayaka","Mai x Natsuki","Cure Moonlight x Dark Precure","Miya x Risa","Lunasa x Everyone","Lunasa x Nue","Iku x Tenshi","Mai x Yuuko","Mugi x Sawako","Sanae x Utsuho","Doraemon","Gumi x Lily","Darjeeling x Orange Pekoe","Awai x Shizuno","Mebae Vol.3 – Vivid Girls Love Anthology ","Illya x Miyu","Kuro x Everyone","Fate Kaleid Liner Prisma Ilya","Saki x Teru","Hisa x Mako","Izumi x Toki","Annie x Mikasa","Love x Setsuna","Black Rock Shooter","Mato x Yomi","Yuri Hime Vol 24: 2011.5","Himeko x Yui","Homura x Mami","Misaka x Mitsuko","Elly x Yuuka","Chen x Nazrin","Annie x Ymir","Alice x Koakuma","Nue x Flan","Sasha x Ymir","Asagi x Tora","Miku x Noriko","Yuri Shoujo Vol 1","Flandre x Mokou","Keine x Youmu","Bodacious Space Pirates","Jenny x Lynn","Yuri Hime Vol 30: 2012.5","Sayuri-hime Vol 6","Akyuu x Mokou","Yuri Hime Vol 33: 2012.11","Akari x Everyone","Kyousuke x Sayaka","Tsubomi Vol 18","Mamizou x Nue","Marisa x Mystia","Momiji x Mystia","Mystia x Reimu","Kogasa x Marisa","Koromo x Saki","Yurikan Vol 3: Petale","Maoyuu Maou Yuusha","Yuri Hime S Vol 14: Autumn 2010","Tsubomi Vol 14","Rin x Yoshika","Yuri Hime Vol 28: 2012.1","Tsubomi Vol 16","Mebae Vol.1 – Vivid Girls Love Anthology","Marisa x Yukari","Iori x Yayoi","Tsubomi Vol 8","Reimu x Rin","Girls Love Vol 2: -strawberry milk shake-","Tsubomi Vol 9","Tsubomi Vol 13","Yurikan Vol 2: Miel","Tsubomi Vol 12","Hoshikawa Ginza District 4","Marisa x Everyone","Tsubomi Vol 5","Comic Lily Vol 2","Koakuma x Marisa","Rakuen (Le Paradis) Vol 2","Komachi x Youmu","Alice x Aya",".hack","Subaru x Tsukasa","Panty & Stocking with Garterbelt","Scanty x Kneesocks","Rakuen (Le Paradis) Vol 1","Marisa x Meiling","Hayate x Reinforce","Yuri Hime Vol 12","Asuka x Yui","Hisa x Yumi","Mugi x Ritsu","Kei x Uzuki","Nami x Shouko","Erika x Sabrina","Akira x Ako","Anita x Hisa","Read or Die","Nue x Sanae","Yuri Hime S Vol 8: Spring 2009","Yuri Hime: Selection - Spring 2007","Koromo x Touka","Communism","Mokou x Yuuka","Reisen x Sanae","Chen x Kogasa","Migiwa x Shouko","Cynthia x Dawn","Irene x Teresa","Claymore","Yuri Hime S Vol 6: Autumn 2008","Bernkastel x Lambdadelta","Mokou x Sakuya","Yuri Hime Vol 11","Kohaku x Oyasu","Yukari x Youmu","Kara no Kyoukai","Azaka x Shiki","El Cazador de la Bruja","Ellis x Nadie","Chie x Yukiko","Persona 4","Alice x Flandre","Konoka x Setsuna","Arisa x Suzuka","Death Note","Strawberry Panic","Tsubomi x Yaya","Amasawa x Okonogi","Katahane","Angeline x Belle","Yuri Hime Vol 8","Yuri Hime S Vol 5: Summer 2008","Hina x Suwako","Flandre x Sakuya","Minami x Yutaka","Candy Boy","Kanade x Yukino","Hayate x Vita","Tenshi x Reisen","Kei x Youko","Medicine x Tewi","Suwako x Everyone","Alice x Athena","Mebae Vol.4 – Vivid Girls Love Anthology","Ryoko x Yuki","Hourai x Shanghai","Mikuru x Yuki","Mikuru x Tsuruya","Rei x Yoshino","Prince of Tennis"];
const ROWS: Row[] = [];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [];
const KICKER = "KATALOG MANGA · DYNASTY SCANS";
const SCAN_TXT = "Chapter lepas (doujin, issue, oneshot) yang tidak termasuk series atau anthology, dari yang terbaru dirilis · total katalog 7.523 judul dalam 81 rak dan 8 Season";

const INK = "#2c1424";
const PAPER = "#fffafb";
const ROSE = "#d4537e";
const ROSE_D = "#a32d59";
const PLUM = "#5a2347";
const PLUM_D = "#3b1530";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const SITE = "https://dynasty-scans.com/";
const BATCH = 30;
const TYPES = ["Oneshot", "Series", "Anthology", "Doujin"];
const SORTS = ["Popularitas", "Skor tertinggi", "Chapter terbanyak", "Judul A–Z"];

const PALETTE: { bg: string; fg: string; spine: string; accent: string }[] = [
  { bg: "#3b1530", fg: "#ffffff", spine: "#270d20", accent: "#f6c6d6" },
  { bg: "#5a2347", fg: "#ffffff", spine: "#3b1530", accent: "#f8d3df" },
  { bg: "#a32d59", fg: "#ffffff", spine: "#7a1f42", accent: "#fbdde7" },
  { bg: "#d4537e", fg: "#ffffff", spine: "#a32d59", accent: "#ffffff" },
  { bg: "#e88aa8", fg: "#3b1530", spine: "#c9658a", accent: "#ffffff" },
  { bg: "#7a2f5e", fg: "#ffffff", spine: "#551f41", accent: "#f8d3df" },
];

type Book = {
  n: number; ti: string; a: string; ty: number; done: boolean; st: string; ch: number; pop: number; score: number;
  nsfw: boolean; tags: number[]; tagNames: string[]; syn: string; synEn: string; alt: string; year: number;
  url: string; cover: string; rank: number; c: number; hay: string;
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
  const tags = r[8] ? r[8].split(".").map((x) => parseInt(x, 10)) : [];
  const tagNames = tags.map((t) => TAGS[t] || "").filter(Boolean);
  const h = hash(r[0] + r[1]);
  return {
    n: i + 1, ti: r[0], a: r[1], ty: r[2], done: r[3] === 1, st: r[14], ch: r[4], pop: r[5], score: r[6],
    nsfw: r[7] === 1, tags, tagNames, syn: r[9], synEn: r[10], url: "https://dynasty-scans.com/" + r[11],
    cover: r[12] || "", alt: r[13], year: r[15], rank: 0,
    c: h % PALETTE.length,
    hay: (r[0] + " " + r[13] + " " + r[1] + " " + tagNames.join(" ") + " " + TYPES[r[2]]).toLowerCase(),
  };
}
const BOOKS: Book[] = ROWS.map(mkBook);
const TOPB: Book[] = TOP_ROWS.map(mkBook);
TOPB.forEach((b, i) => { b.n = 100000 + i; b.rank = i + 1; });

function coverFont(t: string): number {
  const n = t.length;
  if (n <= 14) return 17;
  if (n <= 26) return 15;
  if (n <= 42) return 13;
  if (n <= 64) return 11.5;
  return 10.5;
}

// Each cover is its own small WebP embedded as a data: URI (no sprite sheets, no asset lookups).
function Sprite({ cov, alt }: { cov: string; alt: string }) {
  return <img src={cov} alt={alt} loading="lazy" className="bk-cimg" />;
}

function Cover({ b, big }: { b: Book; big?: boolean }) {
  const p = PALETTE[b.c];
  if (b.cover) {
    return (
      <div className={"bk-cover img" + (big ? " big" : "")}>
        <Sprite cov={b.cover} alt={"Sampul " + b.ti} />
        <div className="bk-spine soft" />
        {b.nsfw ? <div className="bk-nsfw">NSFW</div> : null}
        <div className={"bk-cg st" + (b.done ? "" : " wip")}>{b.done ? "Selesai" : "Berlanjut"}</div>
      </div>
    );
  }
  return (
    <div className={"bk-cover" + (big ? " big" : "")} style={{ background: p.bg, color: p.fg }}>
      <div className="bk-spine" style={{ background: p.spine }} />
      <div className="bk-shine" />
      <div className="bk-ct" style={{ fontSize: big ? coverFont(b.ti) + 5 : coverFont(b.ti) }}>{b.ti}</div>
      <div className="bk-ca" style={{ borderTopColor: p.accent }}>{b.a}</div>
      {b.nsfw ? <div className="bk-nsfw">NSFW</div> : null}
      <div className="bk-cg" style={{ background: p.accent, color: p.spine }}>{b.done ? "Selesai" : "Berlanjut"}</div>
    </div>
  );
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
  const text = b.synEn;
  return (
    <div ref={dref} className="bk-detail" role="region" aria-label={"Detail manga " + b.ti}>
      <div className="bk-dhead">
        <span className="bk-dlbl">Detail manga</span>
        <button type="button" className="bk-close" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
      </div>
      <div className="bk-dtop">
        <div className="bk-dcover"><Cover b={b} big /></div>
        <div className="bk-dinfo">
          <div className="bk-dti">{b.ti}</div>
          {b.alt && b.alt !== b.ti ? <div className="bk-dalt">{b.alt}</div> : null}
          <div className="bk-dmeta"><b>Penulis:</b> {b.a || "Tidak tercantum"}</div>
          <div className="bk-dmeta"><b>Jenis:</b> {TYPES[b.ty]}{b.nsfw ? <span className="bk-nsfwin">NSFW</span> : null}</div>
          <div className="bk-dmeta"><b>Status:</b> {b.done ? "Selesai" : "Berlanjut"}{b.st ? " · " + b.st : ""}</div>
          <div className="bk-dmeta"><b>Chapter di Dynasty:</b> {fmtNum(b.ch)}</div>
          <div className="bk-dmeta"><b>Popularitas AniList:</b> {b.pop > 0 ? fmtNum(b.pop) : "tidak ada di AniList"}{b.rank ? " · peringkat #" + b.rank : ""}</div>
          <div className="bk-dmeta"><b>Skor:</b> {b.score > 0 ? b.score + "/100" : "belum ada"}{b.year > 0 ? " · Mulai: " + b.year : ""}</div>
        </div>
      </div>
      {text ? (
        <div className="bk-syn">
          <div className="bk-synhead"><div className="bk-lbl">Sinopsis</div></div>
          {text.split("\n").map((p, i) => p.trim() ? <p key={i} className="bk-synp">{p}</p> : null)}
        </div>
      ) : <div className="bk-syn"><div className="bk-lbl">Sinopsis</div><p className="bk-synp">Sinopsis tidak tersedia.</p></div>}
      {b.tagNames.length ? (
        <div className="bk-dtags"><div className="bk-lbl">Tag</div>{b.tagNames.map((t, i) => <span key={i} className={"bk-tag" + (i % 3 === 2 ? " coral" : "")}>{t}</span>)}</div>
      ) : null}
      <a className="bk-open" href={b.url} target="_blank" rel="noopener noreferrer">Buka di Dynasty Scans ↗</a>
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
      <div className="bk-foot"><span>{TYPES[b.ty]} · {b.ch} ch</span><span className="bk-like">★ {b.score > 0 ? b.score : "–"}</span></div>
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
      (ty < 0 || b.ty === ty) &&
      (st < 0 || (st === 1 ? b.done : !b.done)) &&
      words.every((w) => b.hay.includes(w)));
    if (sort === 1) out.sort((a, b) => b.score - a.score || b.pop - a.pop);
    else if (sort === 2) out.sort((a, b) => b.ch - a.ch || b.pop - a.pop);
    else if (sort === 3) out.sort((a, b) => a.ti.localeCompare(b.ti));
    else out.sort((a, b) => b.pop - a.pop);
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
        <input className="bk-search" type="search" value={q} placeholder="Cari judul, penulis, atau tag…" aria-label="Cari manga"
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
            <option value="0">Oneshot</option>
            <option value="1">Series</option>
            <option value="2">Anthology</option>
            <option value="3">Doujin</option>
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
      <div className="bk-popsub">{items.length} manga dengan popularitas AniList tertinggi di katalog ini · ketuk judul untuk melihat detail, atau buka langsung di Dynasty Scans</div>
      <div className="bk-poplist">
        {items.map((b, i) => {
          const on = sel === i;
          return (
            <div key={i} className={"bk-popitem" + (on ? " on" : "")}>
              <div className="bk-poprow">
                <span className={"bk-rank" + (i < 3 ? " top" + (i + 1) : "")} style={i < 3 ? undefined : { background: PALETTE[b.c].bg }}>{i + 1}</span>
                <button type="button" className="bk-popmain" onClick={() => setSel(on ? null : i)} aria-expanded={on}>
                  <span className="bk-pthumb">{b.cover ? <Sprite cov={b.cover} alt={"Sampul " + b.ti} /> : <span style={{ background: PALETTE[b.c].bg }} />}</span>
                  <span className="bk-ptext">
                    <span className="bk-popti">{b.ti}</span>
                    <span className="bk-popa">{b.a}</span>
                    <span className="bk-popmeta"><span className="bk-popk">{b.pop > 0 ? "👥 " + fmtNum(b.pop) : "Tanpa data AniList"}</span><span>★ {b.score > 0 ? b.score : "–"}</span><span>{TYPES[b.ty]} · {b.ch} ch</span><span className={"bk-popst" + (b.done ? "" : " wip")}>{b.done ? "Selesai" : "Berlanjut"}</span>{b.nsfw ? <span className="bk-popnsfw">NSFW</span> : null}</span>
                  </span>
                </button>
                <a className="bk-poplink" href={b.url} target="_blank" rel="noopener noreferrer" aria-label={"Buka " + b.ti + " di Dynasty Scans"}>Buka di<br />Dynasty ↗</a>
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
  const shelves = LIST;
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>judul</small></div>
        <div className="bk-stat"><b>{INFO.shelves}</b><small>rak</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.done)}</b><small>selesai</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.wip)}</b><small>berlanjut</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.series)}</b><small>series</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.oneshot)}</b><small>oneshot</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.anth)}</b><small>anthology</small></div>
        <div className="bk-stat"><b>{fmtNum(LIST_DOUJIN)}</b><small>doujin</small></div>
      </div>
      <div className="bk-range">Popularitas AniList {INFO.pr}<br />{SCAN_TXT}</div>
      <div className="bk-sect"><span>Tag terpopuler</span><i /></div>
      <div className="bk-toptags">{INFO.top.map(([t, c], i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t} · {fmtNum(c)}</span>)}</div>
      <div className="bk-sect"><span>Rak di Season ini</span><i /></div>
      <div className="bk-toc">
        {shelves.map((x, i) => x.url
          ? <a key={x.key} href={x.url} target="_top"><span className="bk-tocn" style={{ background: i % 2 ? ROSE : PLUM }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? ROSE : PLUM }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-help">
        <b>Cara pakai:</b> buka salah satu rak, lalu gulir ke bawah. Buku berikutnya muncul sendiri. Ketuk sampul untuk melihat sinopsis (bahasa asli, Inggris), penulis, status, jumlah chapter, jenis, skor, tag, dan tombol <i>Buka di Dynasty Scans ↗</i>. Di tiap rak ada pencarian, filter status (Selesai/Berlanjut), filter jenis (Oneshot/Series/Anthology), dan pilihan urutan.
      </div>
    </>
  );
}

const CSS = [
  ".bk-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(212,83,126,0.13) 1.4px, transparent 1.6px),radial-gradient(rgba(90,35,71,0.10) 1.2px, transparent 1.5px);background-size:18px 18px,18px 18px;background-position:0 0,9px 9px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:12px;overflow-x:hidden}",
  ".bk-banner{position:relative;border-radius:26px;background:linear-gradient(135deg,#fbe3ec 0%,#ffffff 55%,#f1e3ec 100%);border:2px solid #f0c9d8;box-shadow:0 8px 22px rgba(163,45,89,0.14);padding:18px 18px 16px;overflow:hidden}",
  ".bk-banner:before{content:'';position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(212,83,126,0.25) 0 38%,transparent 39%),radial-gradient(rgba(212,83,126,0.5) 2px,transparent 2.5px);background-size:100% 100%,10px 10px;pointer-events:none}",
  ".bk-banner:after{content:'';position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;border:3px dashed rgba(90,35,71,0.3);pointer-events:none}",
  ".bk-kicker{position:relative;display:inline-block;background:" + ROSE + ";color:#ffffff;font-weight:800;font-size:11px;letter-spacing:1.6px;padding:4px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(163,45,89,0.3)}",
  ".bk-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:30px;line-height:1.1;margin-top:10px;color:" + PLUM_D + ";letter-spacing:0.2px;overflow-wrap:anywhere}",
  ".bk-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px;color:#5a3a4c}",
  ".bk-nav{border:2px solid #f0c9d8;border-radius:18px;background:#ffffff;box-shadow:0 4px 12px rgba(163,45,89,0.10)}",
  ".bk-navbtn{width:100%;display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;border:none;background:transparent;padding:10px 14px;font-size:13.5px;font-weight:800;color:" + PLUM_D + ";text-align:left;font-family:inherit}",
  ".bk-navlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:0 10px 10px}",
  ".bk-navitem{display:flex;flex-direction:column;gap:1px;padding:7px 10px;border:1.5px solid #f0d3de;border-radius:12px;text-decoration:none;color:" + INK + ";font-size:12.5px;font-weight:800;background:#fdf1f5}",
  ".bk-navitem small{font-weight:600;font-size:11px;color:#7a5a6a}",
  ".bk-navitem.cur{background:" + PLUM + ";color:#ffffff;border-color:" + PLUM + "}",
  ".bk-navitem.cur small{color:#fbe3ec}",
  ".bk-tools{display:flex;flex-direction:column;gap:8px;border:2px solid #f0c9d8;border-radius:18px;background:#ffffff;padding:10px;box-shadow:0 4px 12px rgba(163,45,89,0.10)}",
  ".bk-search{width:100%;box-sizing:border-box;border:2px solid " + ROSE + ";border-radius:12px;padding:10px 12px;font-size:15px;font-family:inherit;color:" + INK + ";background:#fdf1f5;outline:none}",
  ".bk-filters{display:flex;gap:8px;flex-wrap:wrap}",
  ".bk-select{flex:1 1 120px;min-width:0;max-width:100%;border:2px solid #e3bfd0;border-radius:12px;padding:8px 10px;font-size:13.5px;font-weight:700;font-family:inherit;color:" + INK + ";background:#fbf3f7}",
  ".bk-reset{cursor:pointer;border:2px solid " + ROSE + ";border-radius:12px;padding:8px 12px;font-size:13px;font-weight:800;font-family:inherit;color:" + ROSE_D + ";background:#ffffff}",
  ".bk-count{font-size:12px;font-weight:700;color:#7a5a6a}",
  ".bk-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:18px 10px;padding:16px 10px 14px;border:2px dotted " + ROSE + ";border-radius:18px;background:linear-gradient(180deg,#fdeaf0 0%,#ffffff 100%);align-items:start}",
  ".bk-tile{position:relative;display:flex;flex-direction:column;gap:3px;border:none;background:transparent;padding:0 0 8px;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0;border-bottom:7px solid #b08d57;border-radius:0 0 3px 3px;box-shadow:0 6px 0 -3px rgba(120,80,40,0.18)}",
  ".bk-cover{position:relative;width:100%;aspect-ratio:2/3;border-radius:5px 11px 11px 5px;overflow:hidden;box-shadow:3px 4px 9px rgba(59,21,48,0.28),inset 0 0 0 1px rgba(255,255,255,0.18);display:flex;flex-direction:column;justify-content:center;padding:22px 8px 26px 16px;box-sizing:border-box}",
  ".bk-cover.big{padding:26px 10px 30px 18px}",
  ".bk-cover.img{padding:0;background:#f6e6ec}",
  ".bk-cimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}",
  ".bk-spine{position:absolute;left:0;top:0;bottom:0;width:9px;box-shadow:inset -2px 0 0 rgba(255,255,255,0.22),inset 2px 0 0 rgba(0,0,0,0.12)}",
  ".bk-spine.soft{width:7px;background:linear-gradient(90deg,rgba(0,0,0,0.22),rgba(255,255,255,0.12) 60%,transparent);box-shadow:none}",
  ".bk-shine{position:absolute;right:-30%;top:-20%;width:70%;height:60%;border-radius:50%;background:rgba(255,255,255,0.10);pointer-events:none}",
  ".bk-ct{position:relative;font-family:" + DISPLAY + ";font-weight:900;line-height:1.18;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 1px 1px rgba(0,0,0,0.12)}",
  ".bk-ca{position:absolute;left:16px;right:8px;bottom:7px;font-size:10px;font-weight:700;opacity:0.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-top:1.5px solid;padding-top:3px}",
  ".bk-cg{position:absolute;right:6px;top:6px;font-size:9px;font-weight:800;border-radius:999px;padding:1px 6px;max-width:80%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-cg.st{background:#fbe3ec;color:" + PLUM_D + ";box-shadow:0 1px 3px rgba(0,0,0,0.25)}",
  ".bk-cg.st.wip{background:" + ROSE + ";color:#ffffff}",
  ".bk-nsfw{position:absolute;left:9px;top:6px;font-size:9px;font-weight:900;border-radius:4px;padding:1px 5px;background:#1d1d1d;color:#ffd6e3;letter-spacing:0.5px}",
  ".bk-nsfwin{display:inline-block;margin-left:6px;font-size:10px;font-weight:900;border-radius:4px;padding:0 5px;background:#1d1d1d;color:#ffd6e3}",
  ".bk-ti{font-size:12.5px;font-weight:800;line-height:1.25;margin-top:4px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}",
  ".bk-tz{font-size:11px;color:#7a5a6a;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-foot{display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:11px;font-weight:800;color:" + PLUM_D + "}",
  ".bk-like{color:" + ROSE_D + "}",
  ".bk-sentinel{text-align:center;font-size:12.5px;font-weight:800;color:#7a5a6a;padding:6px 0 2px;min-height:20px}",
  ".bk-none{border:2px dashed " + ROSE + ";border-radius:16px;padding:16px;text-align:center;font-size:13.5px;font-weight:700;background:#fdf1f5}",
  ".bk-tile.on{border-bottom-color:" + ROSE + "}",
  ".bk-tile.on .bk-cover{box-shadow:0 0 0 3px " + ROSE + ",3px 4px 9px rgba(59,21,48,0.28)}",
  ".bk-detail{grid-column:1 / -1;position:relative;width:100%;background:" + PAPER + ";border-radius:20px;border:3px solid " + PLUM + ";padding:12px 14px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;box-shadow:0 6px 18px rgba(90,35,71,0.18);margin:2px 0 6px;scroll-margin:12px}",
  ".bk-dhead{display:flex;justify-content:space-between;align-items:center;gap:8px}",
  ".bk-dlbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + PLUM_D + "}",
  ".bk-close2{align-self:center}",
  ".bk-morewrap{display:flex;justify-content:center;padding:2px 0}",
  ".bk-more{cursor:pointer;border:2px solid " + PLUM + ";border-radius:999px;padding:10px 22px;font-size:14px;font-weight:900;font-family:inherit;color:#ffffff;background:" + PLUM + ";box-shadow:0 3px 8px rgba(90,35,71,0.3)}",
  ".bk-close{align-self:flex-end;cursor:pointer;border:none;background:" + PLUM + ";color:#ffffff;border-radius:10px;padding:7px 12px;font-size:13px;font-weight:800;font-family:inherit}",
  ".bk-dtop{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:start}",
  ".bk-dcover{min-width:0}",
  ".bk-dinfo{min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".bk-dti{font-family:" + DISPLAY + ";font-weight:900;font-size:19px;line-height:1.2;color:" + PLUM_D + ";overflow-wrap:anywhere;margin-bottom:2px}",
  ".bk-dalt{font-size:12.5px;font-weight:700;color:#7a5a6a;margin-bottom:4px;overflow-wrap:anywhere}",
  ".bk-dmeta{font-size:13px;line-height:1.4}",
  ".bk-lbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + ROSE_D + ";margin-bottom:3px}",
  ".bk-syn{border:2px solid " + ROSE + ";border-radius:16px;background:#fdf1f5;padding:10px 12px;font-size:14px;line-height:1.5}",
  ".bk-synhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}",
  ".bk-synhead .bk-lbl{margin-bottom:0}",
  ".bk-orig{cursor:pointer;border:1.5px solid " + ROSE + ";border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:800;font-family:inherit;color:" + ROSE_D + ";background:#ffffff;white-space:nowrap}",
  ".bk-synp{margin:0 0 6px;white-space:pre-line;overflow-wrap:anywhere}.bk-synp:last-child{margin-bottom:0}",
  ".bk-dtags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
  ".bk-dtags .bk-lbl{width:100%}",
  ".bk-tag{font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#f6dfe8;color:" + PLUM_D + ";border:1.5px solid rgba(90,35,71,0.2)}",
  ".bk-tag.coral{background:#fdeaf0;color:" + ROSE_D + ";border-color:#f0c9d8}",
  ".bk-open{display:block;text-align:center;padding:12px 14px;border-radius:14px;background:" + ROSE + ";color:#ffffff;font-size:15px;font-weight:900;text-decoration:none;box-shadow:0 3px 8px rgba(163,45,89,0.35)}",
  ".bk-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
  ".bk-stat{border:2px solid #f0c9d8;border-radius:18px;background:#ffffff;box-shadow:0 4px 10px rgba(163,45,89,0.10);text-align:center;padding:9px 4px}",
  ".bk-stat b{display:block;font-family:" + DISPLAY + ";font-weight:900;font-size:22px;color:" + PLUM_D + "}",
  ".bk-stat small{font-size:11px;font-weight:700;color:#5a3a4c}",
  ".bk-range{text-align:center;font-size:13px;font-weight:800;color:#5a3a4c;line-height:1.5}",
  ".bk-sect{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".bk-sect span{font-family:" + DISPLAY + ";font-weight:900;font-size:17px;background:#ffffff;color:" + PLUM_D + ";border:2px solid " + ROSE + ";box-shadow:0 3px 8px rgba(163,45,89,0.16);padding:4px 16px;border-radius:999px}",
  ".bk-sect i{flex:1;height:0;border-top:3px dotted " + ROSE + "}",
  ".bk-toptags{display:flex;flex-wrap:wrap;gap:6px}",
  ".bk-toc{display:grid;grid-template-columns:1fr;gap:7px}",
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #f0c9d8;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(163,45,89,0.08)}",
  ".bk-toc small{font-weight:600;color:#7a5a6a;font-size:11.5px;text-align:right}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:nowrap;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-help{border:2px solid #f0c9d8;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;line-height:1.5}",
  ".bk-credit{border:2px solid #f0c9d8;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".bk-credit a{color:" + PLUM_D + "}",
  ".bk-note{font-weight:500;font-size:11.5px;color:#7a5a6a;margin-top:3px}",
  ".bk-pop{display:flex;flex-direction:column;gap:8px;margin-top:4px}",
  ".bk-popsub{font-size:12.5px;font-weight:700;color:#7a5a6a;text-align:center}",
  ".bk-poplist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}",
  ".bk-popitem{display:block;border:2px solid #f0c9d8;border-radius:16px;background:#ffffff;box-shadow:0 3px 8px rgba(163,45,89,0.08);overflow:hidden}",
  ".bk-popitem.on{border-color:" + ROSE + "}",
  ".bk-poprow{display:grid;grid-template-columns:34px 1fr 62px;gap:8px;align-items:center;padding:8px}",
  ".bk-rank{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px 14px 14px 10px;font-family:" + DISPLAY + ";font-weight:900;font-size:15px;color:#ffffff;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-rank.top1{background:linear-gradient(135deg,#f6c445,#d99a12);color:#3d2a00}",
  ".bk-rank.top2{background:linear-gradient(135deg,#dfe4ee,#a9b2c4);color:#2b3245}",
  ".bk-rank.top3{background:linear-gradient(135deg,#e6a877,#b9743f);color:#3a1d08}",
  ".bk-popmain{display:grid;grid-template-columns:46px 1fr;gap:8px;align-items:center;border:none;background:transparent;padding:0;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0}",
  ".bk-pthumb{position:relative;display:block;width:46px;aspect-ratio:2/3;border-radius:4px 7px 7px 4px;overflow:hidden;background:#f6e6ec;box-shadow:2px 2px 5px rgba(59,21,48,0.25)}",
  ".bk-pthumb img,.bk-pthumb span{display:block;width:100%;height:100%;object-fit:cover}",
  ".bk-ptext{display:flex;flex-direction:column;gap:2px;min-width:0}",
  ".bk-popti{font-size:14px;font-weight:900;line-height:1.25;color:" + PLUM_D + ";overflow-wrap:anywhere}",
  ".bk-popa{font-size:12px;font-weight:700;color:#7a5a6a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-popmeta{display:flex;flex-wrap:wrap;gap:4px 8px;font-size:11.5px;font-weight:800;color:#5a3a4c;align-items:center}",
  ".bk-popk{color:" + ROSE_D + "}",
  ".bk-popst{border-radius:999px;padding:0 7px;background:#f6dfe8;color:" + PLUM_D + "}",
  ".bk-popst.wip{background:#fdeaf0;color:" + ROSE_D + "}",
  ".bk-popnsfw{border-radius:4px;padding:0 5px;background:#1d1d1d;color:#ffd6e3;font-size:10px}",
  ".bk-poplink{display:block;text-align:center;text-decoration:none;font-size:11px;font-weight:900;line-height:1.2;color:#ffffff;background:" + ROSE + ";border-radius:12px;padding:7px 4px;box-shadow:0 2px 6px rgba(163,45,89,0.3)}",
  ".bk-popitem .bk-detail{margin:0 6px 8px;width:auto}",
  "@media (min-width: 600px){.bk-shelf{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:22px 14px}.bk-detail{max-width:760px;justify-self:center}.bk-dtop{grid-template-columns:160px 1fr}.bk-stats{grid-template-columns:repeat(4,1fr)}}",
  "@media (min-width: 760px){.bk-toc{grid-template-columns:1fr 1fr}.bk-root{padding:16px}.bk-title{font-size:36px}}",
  "@media (max-width: 360px){.bk-shelf{grid-template-columns:repeat(2,1fr)}.bk-dtop{grid-template-columns:100px 1fr}.bk-poprow{grid-template-columns:30px 1fr 56px}}",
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
          <div>Sumber: <a href={SITE} target="_blank" rel="noopener noreferrer">Dynasty Scans</a> ↗ · popularitas dan skor dari <a href="https://anilist.co" target="_blank" rel="noopener noreferrer">AniList</a></div>
          <div className="bk-note">Katalog ini hanya memuat data singkat tiap manga (judul, penulis, sampul, status, jumlah chapter, tag, dan sinopsis). Halaman manganya tidak disalin; untuk membaca, buka judul tersebut di Dynasty Scans.</div>
        </footer>
      </div>
    </Page>
  );
}
