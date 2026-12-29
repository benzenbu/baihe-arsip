import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

type Row = [string, string, number, number, number, number, number, number, string, string, string, string, string, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Dynasty Scans · Season 6 · Chapter Lepas & Doujin 4 · Rak Dynasty 55";
const SUMMARY = "Rak Dynasty 55: Judul #5.040–#5.131 · 92 judul · chapter lepas & doujin · dari yang terbaru dirilis.";
const HEAD = "Rak Manga Dynasty Scans · Rak Dynasty 55";
const SUB = "Season 6 · Chapter Lepas & Doujin 4 · Judul #5.040–#5.131 · 92 judul · chapter lepas & doujin · dari yang terbaru dirilis";
const INFO: { total: number; shelves: number; done: number; wip: number; oneshot: number; series: number; anth: number; pr: string; sr: string; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Manga Dynasty Scans","sub":"Beranda · daftar Season","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0e733950-f306-4e9b-8046-c2cf2d2760af","current":false},{"key":"s6","title":"Season 6 · Chapter Lepas & Doujin 4","sub":"Daftar 10 rak di Season ini","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e87af6b9-e0bc-461e-8204-f23cbcfd20ba","current":false},{"key":"d52","title":"Rak Dynasty 52","sub":"#4.764–#4.855 · 92 chapter lepas · rilis 2017-05-10 s.d. 2017-02-23","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/63b3e887-04ba-44aa-a74b-9d2d6c957cbd","current":false},{"key":"d53","title":"Rak Dynasty 53","sub":"#4.856–#4.947 · 92 chapter lepas · rilis 2017-02-23 s.d. 2016-12-13","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/0d4482f7-3f77-4514-8358-26d7e1067a6e","current":false},{"key":"d54","title":"Rak Dynasty 54","sub":"#4.948–#5.039 · 92 chapter lepas · rilis 2016-12-11 s.d. 2016-09-17","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6252aaf5-3c2b-4e42-a010-a8c1bcba9832","current":false},{"key":"d55","title":"Rak Dynasty 55","sub":"#5.040–#5.131 · 92 chapter lepas · rilis 2016-09-17 s.d. 2016-06-15","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/68963592-fd61-4d42-9a37-4b2772c21077","current":true},{"key":"d56","title":"Rak Dynasty 56","sub":"#5.132–#5.223 · 92 chapter lepas · rilis 2016-06-14 s.d. 2016-03-01","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/e13f8bf4-4e27-459f-94bc-07f16330e53f","current":false},{"key":"d57","title":"Rak Dynasty 57","sub":"#5.224–#5.315 · 92 chapter lepas · rilis 2016-02-29 s.d. 2015-12-25","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5ced721e-106a-4dc1-b836-7cda65852599","current":false},{"key":"d58","title":"Rak Dynasty 58","sub":"#5.316–#5.407 · 92 chapter lepas · rilis 2015-12-25 s.d. 2015-09-25","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/fa5cfbdc-601c-4013-ad38-6239f0c5442b","current":false},{"key":"d59","title":"Rak Dynasty 59","sub":"#5.408–#5.499 · 92 chapter lepas · rilis 2015-09-23 s.d. 2015-06-17","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/58ae6500-77b1-48b0-9bfb-03c2817c6ff8","current":false},{"key":"d60","title":"Rak Dynasty 60","sub":"#5.500–#5.591 · 92 chapter lepas · rilis 2015-06-16 s.d. 2015-03-29","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/2217ce60-926c-4a68-902c-22e683eaf233","current":false},{"key":"d61","title":"Rak Dynasty 61","sub":"#5.592–#5.683 · 92 chapter lepas · rilis 2015-03-27 s.d. 2015-01-05","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36926dd4-df37-471e-9f46-cf1412f8bc10","current":false}];
const TAGS: string[] = ["Yuri","Comedy","Touhou Project","Drama","Full color","School life","Romance","Love Live!","Slice of life","School girl","Fantasy","4-koma","Original","Action","Adult life","Puella Magi Madoka Magica","Wholesome","Aaaaaangst","Read left to right","Love Live! Sunshine!!","Blushing","Nanoha","BanG Dream!","Sequel","Supernatural","Age gap","The Idolmaster","Maki x Nico","Tsundere","Nanoha x Fate","Introspective","Birthday","Homura x Madoka","Subtext","Food","Moe up the butt","Childhood friends","Animal ears","Anime","Kantai Collection","Glasses","Violence","Love Live! Nijigasaki Academy School Idol Club","It's Not My Fault That I'm Not Popular!","No text","Marisa x Reimu","Love triangle","Alice x Marisa","Height gap","Official","Alternate reality","What the fuck am I reading?","Shoujo Kageki Revue Starlight","Long strip","Kyouko x Sayaka","Parody","Lots of kissing","Valentine's","Idiot couple","Drunk","Spoilers","Tomboy","Tragedy","College","Saki","Office lady","Chibi","Eli x Nozomi","Christmas","Couple life","Music","Meiling x Sakuya","Childification","Marriage","Maid","Bocchi The Rock!","Claudine x Maya","Sci-fi","Roommates","Co-worker","Sleeping","Idol","Prequel","Aikatsu!","Mystery","Image set","Magia Record: Puella Magi Madoka Magica Side Story","Love Live! Superstar!!","Kaguya x Mokou","Sports","Delinquent","Girls und Panzer","Monster girl","Historical","Mangaka","Student x Teacher","Hibike! Euphonium","Non-moe art","Adventure","Reversal","Hanamaru x Yoshiko","Gyaru","Cross-dressing","Vampire","Partial color","Virtual Youtuber","Keine x Mokou","K-ON!","Yandere","Maribel x Renko","Hisa x Mihoko","Yuru Yuri","Remilia x Sakuya","Miorine x Suletta","Gundam: The Witch from Mercury","Nico x Nozomi","Witch","Kemono Friends","Reimu x Yukari","hololive","Horror","Crossover","Yuyuko x Youmu","Kuudere","Yuri crush","Creepy","Bisexual","Wishful thinking","Chika x Riko","Cosmic Princess Kaguya","Bullying","Fate/X","Science babies","Senki Zesshou Symphogear","Lucky Star","Kokoro x Misaki","Depressing as fuck","Dark skin","Mahou shoujo","Genshin Impact","Time travel","Spin-off","Mai Hime","Shizuru x Natsuki","Tomoko x Yuri","Pocky game","Lots of hugging","404: Men Not Found","Lycoris Recoil","Hair","Text","Konata x Kagami","Junna x Nana","Maria-sama ga Miteru","Smoking","Biting","Pokémon","Attack on Titan","Akagi x Kaga","New Year's","Kotori x Umi","Isekai","Demon","Older than she looks","Robot","Harem","Lisa x Yukina","Honoka x Nico","Fire Emblem","Disability","Polyamory","Theater","Very large size gap","Player","Chika x You","Chisato x Takina","Alice x Reimu","Riko x You","Hanayo x Rin","Gender bender","Asuka x Tomoko","Christa x Ymir","Parsee x Yuugi","Honoka x Kotori x Umi","Zombies","Clones","Body swap","Arknights","Uma Musume: Pretty Derby","Eli x Umi","Kabedon","Project Sekai","Halloween","Ghost","Cheating","Smell","Keke x Sumire","Natsuki x Yuuko","Bath","Hitori x Ikuyo","Ayumu x Yu","Kotori x Nico","Alice x Patchouli","Hitori x Nijika","Marisa x Patchouli","Student council","Social gap","Philosophical","Twins","Animalization","Abuse","Artist","Abandonment issues","VOCALOID","Tomoko x Ucchi","Iroha x Kaguya","Sayo x Tsugumi","Koakuma x Patchouli","Manly","Tomoko x Everyone","Natsuki x Riina","Pseudo-incest","Psychological","Koishi x Satori","DokiDoki! PreCure","Moca x Ran","Dia x Kanan x Mari","Yumi x Momoko","Autobiographical","Amnesia","Mature","Muscles","Ran x Yukari","Himawari x Sakurako","Mio x Ritsu","Mizore x Nozomi","Kanako x Suwako","Eli x Nico x Nozomi","Yoshiko x You","Valkyrie Drive","Guns and explosions","Rivals","Suicide","Stalking","RWBY","Love Live! Hasunosora Jogakuin School Idol Club","April Fools'","Byleth x Edelgard","Ayumu x Setsuna","Hibiki x Miku","Villainess","Public transportation","Alien","Old school","Nazrin x Shou","Beach","Duplicate","Anon x Soyo","Assault Lily","Iroha x Yachiyo (Cosmic Princess)","Drugs","Ice cream","Reimu x Sanae","Aoi x Ichigo","Transgender","Live action","Hidamari Sketch","Ran x Yurika","Slow Start","Kanan x Mari","Honoka x Kotori","Honoka x Umi","Dia x Kanan","Kyouko x Mami","Azusa x Yui","Rin x Uzuki","Kindred Spirits on the Roof","Flandre x Remilia","Rin x Utsuho","Assassin","Lots of JPG artifacts","Chubby","Space","Honoka x Tsubasa","Sailor Moon","Hecatia x Junko","Luka x Miku","Ruby x Yoshiko","Arisa x Kasumi","Chisato x Kaoru","Kasumi x Shizuku","Splatoon","Nemoto x Tomoko","Reisen x Youmu","ES - Eternal Sisters Vol 1","Lots of animals","Guro","Exes","Insane amounts of title","Bloodshed","Non-science babies","Gochuumon wa Usagi desu ka?","Riko x Yoshiko","Yukari x Yuyuko","Hijiri x Miko","Alice x Sakuya","An x Kohane","Escape room","Ganyu x Keqing","Anastasia x Minami","Chisato x Kanon (Love Live)","Kumiko x Reina","Hanayo x Maki","Reimu x Remilia","Nemoto x Yuri","Mamori x Mirei","Lillie x Moon","Blackmail","Anthropomorphization","Fairy tale","Maki x Rin","Ruby x Weiss","Sakiko x Uika","SSSS.Gridman","Iroha x Yachiyo (Madoka Magica)","Aya x Chisato","Marisa x Sakuya","Smile PreCure!","There's No Way I Can Have A Lover! *Or Maybe There Is?","Girls Band Cry","Kaban x Serval","POV","Nijika x Ryo","Language gap","Hirari: Extra Issue Girls' Club Anthology After School!","Yuuki Yuuna wa Yuusha de Aru","Overwatch","Yuyushiki","Aya x Hatate","Ayano x Kyouko","Little Witch Academia","Strike Witches","Mermaid","Shrine maiden","Based on a game","Mecha","Bread","Akuma No Riddle","Not yaoi","Haruka x Michiru","Hina x Sayo","Kiss meter","Ren x Rika","Ayumu x Shioriko","Aya x Momiji","Rina x Takumi","Doremy x Sagume","Murasa x Nue","Ai x Rina","Kagerou x Wakasagihime","Eli x Nico","Alina x Karin","Aya x Reimu","Mako x Yoshida","Eiko x Kiyose","Kyouko x Yui","HeartCatch PreCure!","Comic Lily Vol 1","Angel","Bloom Into You","Deity","Bears","Light/Web novel","Kirakira PreCure a la Mode","Hayate x Blade","Akane x Rikka","Saaya x Tae","Pripara","Menstruation","Hikari x Karen","Hot spring","Rin x Ruka","Kotonoha Amrilato","Self-insert","Himari x Tomoe","Setsuna x Vice President","Umineko no Naku Koro ni","Kanade x Syuko","Frederica x Shiki","Calliope x Kiara","Lobotomy Corporation","Kagerou x Shiranui","Dia x Hanamaru","Ange x Princess","Princess Principal","Miho x Yukari","Go! Princess PreCure","Fuuka x Rinne","Alice x Yuuka","Seiga x Yoshika","Einhart x Vivio","Mami x Yukiho","Reimu x Sakuya","Chen x Ran","Komachi x Shikieiki","ES - Eternal Sisters Vol 2","Not lizard","Non-binary","Ace/Aro","Superhero","Ninja","Furry","New Game","Girls Frontline","Sono Hanabira ni Kuchizuke wo","Seija x Shinmyoumaru","Andou x Oshida","Kumano x Suzuya","A Certain Scientific Railgun","Mutsu x Nagato","Koishi x Kokoro","Kiniro Mosaic","Insane amounts of hand-holding","Touko x Yumi","Nijisanji","Noriko x Shimako","Zombie Land Saga","Emma x Karin","Kasumi x Yu","Hanamaru x Ruby","Meiling x Remilia","Mitama x Momoko","Alisa x Yukiho","Asuka x Kaori","Kosuzu x Mamizou","Noriko x Tokiko","Honoka x Maki","Pretty Rhythm","Homura x Sayaka","Haruka x Minami","Remilia x Satori","Kanon x Misaki","Arisa x Saaya","Akko x Diana","Galette Vol 5","Flandre x Marisa","Dia x Mari","Kill Me Baby","Lion x Moose","Tougou x Yuuna","Chino x Cocoa","Marisa x Nitori","Wriggle x Yuuka","Ryuuka x Toki","Eirin x Kaguya","Dolce Vol 1","Aoi Shiro","Trippy","Girls' Last Tour","Gang","Tattoo","Cars","Kasumi x Saaya","Kirika x Shirabe","Gudako x Mash","Honkai Impact 3rd","Noir","Kirika x Mireille","Soaring Sky! Pretty Cure","Mashiro x Sora","Mokou x Mystia","Chihaya x Haruka","Alice x Mystia","Ajisai x Renako","Hitori x Kikuri","Touhou Gairai Ihen ~ Strange Creators of Outer World. Vol 11","Lisa x Moca","Ikuyo x Ryo","Flandre x Koishi","Lappland x Texas","Cirno x Daiyousei","Saki x Yachie","Dia x Eli","Kanan x Ruby","Kasumi x Setsuna","Shenlin x Yujia","Maikaze x Nowaki","Akyuu x Kosuzu","Parsee x Yamame","Ran x Tsugumi","Mami x Nagisa","Galette Vol 8","Makoto x Yukiho","Patchouli x Remilia","Kitakami x Ooi","Miko x Tojiko","Marceline x Princess Bubblegum","Adventure Time","Anzu x Kirari","Hirari: Extra Issue Girls' Club Anthology After School! 2","Tracer x Widowmaker","Kogasa x Sanae","Neon Genesis Evangelion","Momoka x Yuri","Yuri Hime Vol 16","Yuri Shimai Vol 1","Reverse isekai","Amputee","Moefication","Cosplay","Shoujo","Princess carry","Ambiguous gender","Hanayo x Nico","Black-tailed Prairie Dog x North American Beaver","Pregnant","Hijiri x Shou","Product placement","Eirin x Keine","Nao x Reika","Mana x Rikka","Momo x Yuuko","The Demon Girl Next Door","Kamiina Botan, the Drunken Form is a Lily Flower","Ineffa x Jahoda","Hitori x Ryo","Leah x Ruby","Maki x Umi","Sachiko x Yumi","The Idolmaster: Shiny Colors","Nichijou","Setsuna x Yu","Kaho x Kozue","Kasumi x Lanzhu","Dia x Yoshiko","Higurashi no Naku Koro ni","Ena x Mafuyu","Alice x Shinki","Hypnosis","Kaede x Rena","Galette Vol 3 ","Danganronpa","Homura x Kyouko","Self-harm","Aya x Sanae","Chika x Dia","Gloria x Marnie","Marina x Pearl","Kaede x Yurika","Granblue Fantasy","Sonya x Yasuna","Galette Vol 1","Kobayashi-san-chi no Maid Dragon","Kill la Kill","Aoi x Ran","Akari x Chinatsu","Lady J x Rain","Karen x Nao","Chika x Riko x You","Reisen x Tewi","Tsubomi Vol 21","Miyuki x Reika","Ano x Yuna","Makoto x Rikka","Mika x Yui","Dekomori x Nibutani","Love, Chunibyo & Other Delusions","Hirari Vol 7","Rin x Satori","Satori x Utsuho","Kaga x Zuikaku","Hirari Vol 9","Bell x Otoha","Ichigo x Mizuki ","Sayuri-hime Vol 7","Eli x Honoka","Kanako x Sanae","Ako x Shizuno","The Melancholy of Haruhi Suzumiya","Art book","Eila x Sanya","Yuri Hime Vol 14","Kana x Mihoko","Sayuri-hime Vol 4","Aria","Yuri Hime S Vol 2: Autumn 2007","Yuri Hime S Vol 3: Winter 2007","Sakuya x Youmu","Yuri Shimai Vol 2","Younger than she looks","Lizard","Mahou shounen","Medieval","Nun","Telling twins apart","Biographical","Goodbye Lara","Lara x Mari","Lots of ruffling","Elf","Blake x Yang","Possession","Citrus","Yotsuba&!","Franka x Liskarm","Ramen","Karin x Setsuna","Maki x Rin x Hanayo","Sakura Trick","Espionage","Anchovy x Maho","Maria x Tsubasa","Lanzhu x Shioriko","Sayaka x Yuu","Pirate","Cecilia x Gigi","Puking","Botan x Ibuki","Kaho x Renako","Mutsumi x Nyamu","Nishino Flower x Seiun Sky","Admire Vega x Narita Top Road","Sae x Shiromi","Ai x Junko","Taki x Tomori","Dia x You","Maho Girls PreCure!","Momoka x Nina","Miku x Chris","Futaba x Kaoruko","Kanata x Shizuku","Ringo x Seiran","Kasen x Reimu","Rika x Satoko","Amelia x Gura","Coming out","Haruka x Minori","Ch'en x Hoshiguma","Sae x Syuko","Amber x Eula","Saki x Sakura","Aiko x Mio","Yuri Hime Vol 43: 2014.7","Mayu x Sachiko","Chisato x Ren","Kanon x Keke","Anchovy x Pepperoni","Junko x Reisen","Legs","Kokoro x Masara","Maki x Nozomi","Yujin x Tenma","Library of Ruina","Beidou x Ningguang","Kanan x Riko","Erika x Miho","Ibaraki Douji x Shuten Douji","Azur Lane","Hilda x Marianne","Kana x Tomoe","Gudako x Leonardo da Vinci","Aya x Hina","Alice x Everyone","Sanae x Suwako","Doctor x Kal'tsit ","Nessa x Sonia","Chito x Yuuri","Kiratto Pri☆Chan","Ako x Rinko","Kei x Sei","Honoka x Everyone","Everyone x Everyone (2hu)","Tsubomi Vol 3","Tomoko x Yoshida","Galette Vol 4","Miku x Riina","Hijiri x Shikieiki","Lunasa x Youmu","Nono x Risa","Aya x Yoko","Galette Vol 7","Kobayashi x Tooru","Hirari Vol 2","Mai x Saki","Futari wa Pretty Cure Splash Star","Haruki x Isuke","Eli x Maki","Akira x Yukari","Fennec x Raccoon","Chris x Tsubasa","Miki x Ritsuko","Hirari Vol 14","Chinatsu x Yui","Petit Galette Complete","Futo x Tojiko","Fine x Izetta","Izetta: The Last Witch","Sachiko x Syoko","Yuri Shoujo Vol 3","Sasa x Umi","Ran x Sora","Makoto x Miki","Haruka x Kirara","Hyperdimension Neptunia","Hirari Vol 5","Hirari Vol 8","Haruka x Hibiki","Hugh Jackman","Erica x Gertrud","Hatate x Momiji","Shoukaku x Zuikaku","Nodoka x Saki","Eirin x Reisen","Nodoka x Yui","Alice x Sanae","Shion x Yayoi","Psycho Pass","Alice x Shanghai","Marisa x Shanghai","Center x Nezumi","Majisuka Gakuen","Dolce Due","Yuri Shoujo Vol 2","Sayuri-hime Vol 5","Yuri Hime Vol 13","Yuri Hime Vol 22: 2011.1","Subaru x Teana","Tsubomi Vol 4","Yuri Hime S Vol 9: Summer 2009","Tsubomi Vol 1","Sei x Shimako","Yuri Shimai Vol 4","Small breasts","System administrator","Lesbian sidecouple","Roleplay","Not het","Slime girl","Slavery","Wrestling","Akaiito","3D","Hakuno x Nero","Cirno x Reimu","Maki x Riko","Mikasa x Sasha","Hitori x Everyone","Yama no Susume","Aoi x Hinata","Futari wa Pretty Cure","Iroha x Roka","Iroha x Kaguya x Yachiyo","Chin-Lan x Kanade","Agnes Tachyon x Jungle Pocket","Pomni x Ragatha","The Amazing Digital Circus","Taki x Umiri","Houseki no Kuni","Bort x Diamond","Hitori x Seika","Byleth x Rhea","Meisho Doto x T.M. Opera O.","Columbina x Sandrone","Honami x Shiho","Hana x Tamate","Kronii x Everyone","Hina x Nitori","Mari x You","Mirai x Riko","UTAU","Costume swap","Steven Universe","Karen x Mahiru","Mia x Rina","Matsuri x Miyu","Hitori x Yoyoko","Nina x Subaru","Ruka x Yuki","Heaven Burns Red","Momoka x Nina x Subaru","Gabriel Dropout","Blue Archive","Eirin x Tewi","Massage","Kiwi x Utena","Looking Up to Magical Girls","Megumi x Rurino","Okayu x Korone","Setsuna x Shioriko","Kozue x Tsuzuri","Yuri Hime Vol 88: 2019.7","Kinako x Natsumi","Asuka x Yuri","Amelia x Ina","Yuri Hime Vol 109: 2021.4","Flowers","Galette Vol 18","Airi x Shizuku","Nono x Rin","Keiki x Yachie","Akari x Irida","Selfcest","Drama Club President x Shizuku","Mejiro McQueen x Tokai Teio","Kosuzu x Reimu","Chris x Hibiki","Hijiri x Murasa","Kotori x Maki","Yuri Hime Vol 81: 2018.12","Yuri Hime Vol 99: 2020.6","Mihono Bourbon x Rice Shower","Doki Doki Literature Club!","Mokou x Sumireko","Chisato x Kanon","Amber x Lumine","Kyoko x Shinobu","D4DJ","Reimu x Yuuka","Nue x Seija","VA-11 HALL-A","Maple x Sally","BOFURI","Shiki x Syuko","Chloe x Max","Life Is Strange","Gebura x Hod","AK-12 x AN-94","Kuroshio x Oyashio","Flandre x Meiling","Meiling x Patchouli","CHU² x PAREO","Amity x Luz","The Owl House","Nico x Tsubasa","Star☆Twinkle PreCure","Hikaru x Lala","Yui x Yukari x Yuzuko","Chiho x Yui","Felicia x Tsuruno","Sekibanki x Wakasagihime","Meiling x Everyone","Ema x Maika","Aya x Cirno","Bernkastel x Erika","Mako x Miho","Chinatsu x Yui (IMas)","Midori x Ume","Crayon Shin-chan","Touko x Yuu","Eiko x Hana","Aoi x Himari","Lala x Mirei","Hinata x Noa","Watashi ni Tenshi ga Maiorita!","Catherine x Shamir","Chiho x Kei","Tantei Opera Milky Holmes","Dennou Coil","Hanamaru x Ruby x Yoshiko","Nintendo","Fumika x Kanade","Dia x Ruby","Release the Spyce","Prince of Wales x Prinz Eugen","Yuri Hime Vol 77: 2018.8","IA x Yukari","Mikuru x Mizuki","Akko x Mari","Girl Friends","Galette Vol 6","Nonon x Satsuki","The Ring","Mishiro x Uzuki","Futo x Miko","Shima x You","Hirari Vol 3","Miko x Sekibanki","Kaede x Miyu","Miyako x Yuno","Madoka x Rin","Everyone x Kaede","Galette Vol 2","Mystia x Wriggle","Kogasa x Yoshika","Mika x Miria","Mai-Otome","Mokou x Tewi","Croix x Ursula","Arnice x Lilysse","Nights of Azure","Djeeta x Zeta","Everyone x Umi","Animal cruelty","Kokoro x Satori","Animated","Aoba x Hifumi","Hirari Vol 12","Yuri Hime Vol 20","Alice x Remilia","Alice x Mana","Kaguya x Reisen","Reimu x Satori","Kou x Rin","Eli x Kotori","Iowa x Kongou","Tatsuta x Tenryuu","Makoto x Mana","Ichirin x Murasa","Hirari Vol 13","Mana x Regina","Hina x Yuna","Fang x Vanille","Final Fantasy XIII","Meiling x Yuuka","Charlotte x Kasumi","Lucina x Severa","Nio x Yuri","Hiryuu x Souryuu","Ryuko x Satsuki","Alice x Shinobu","The Rolling Girls","Haru x Tokaku","Banba x Sumireko","Yuri Hime Vol 25: 2011.7","Blake x Weiss","Hirari Vol 1","Cirno x Letty","Lily Black x Lily White","Mamizou x Kyouko","Various","Fresh Pretty Cure!","Suite PreCure♪","Himeko x Mairu","Mai x Reo","Sumire x Teru","Hirari Vol 6","Koakuma x Shanghai","Marisa x Sanae","Erika x Tsubomi","Marisa x Yuuka","Misaka x Misaki","Minoriko x Shizuha","Tsubomi Vol 19","Hijiri x Marisa","Letty x Yuuka","Yurikan Vol 1: Feuille","Kyuubey x Mami","Yuri Hime Vol 15","Yuri Hime Vol 26: 2011.9","Tsubomi Vol 2","Sayuri-hime Vol 3","Tsubomi Vol 6","Raijin x Seikou","Akira x Sae","Hajime x Touka","Aeris x Tifa","Final Fantasy VII","Yuri Hime S Vol 10: Autumn 2009","Negima","Kuroko x Misaka","Kaya x Shouko","Sayuri-hime Vol 1","Yuri Hime S Vol 4: Spring 2008","Alicia x Akira","Sei x Shiori","Yuri Hime S Vol 1: Summer 2007","Yuri Hime Vol 1","Yuri Shimai Vol 5","Yuri Shimai Vol 3","Shogi","Tracing","Centaur","Super friends","Japan x Korea","Tsukihime","Yuri Is My Job","Fate x Signum","Leah x Sarah","Ami x Haruka","Albinism","A Room For Two","Artoria x Medusa","Artoria x Rin","Whispering You a Love Song","Bronya x Seele","Adachi and Shimamura","Adachi x Shimamura","Ginko x Hime","Kallen x Sakura","My Wish Is To Fall In Love Until You Die","Admiral x Shikinami","Kakegurui","Honoka x Nagisa","Strawberry Shake Sweet","Kashima x Ooi","Alice x Hourai","Eula x Jean","Azumanga Daioh","Flandre x Kogasa","Magic: The Gathering","Suika x Yuugi","Mutsumi x Sakiko","Daitaku Helios x Mejiro Palmer","Raana x Taki","Keine x Yuuka","Shimako x Everyone","Konata x Tsukasa","Konata x Miyuki","Anne Happy","Meiling x Yuugi","Akagi x Shoukaku","Akyuu x Aya","Marisa x Youmu","Anon x Tomori","Hotaru x Houka","Fenomeno x Gold Ship","Kotone x Misuzu","Kaho x Sayaka","Scars","Kaho x Tsuzuri","Kiana x Mei","Everyone x Special Week","Sakiko x Tomori","Ibuki x Kanade","Medusa x Sakura","Miyako x Viola","Calliope x Everyone","Mortis x Soyo","Azusa x Ui","Lilja x Sumika","Aglaea x Everyone","Honkai: Star Rail","Cinnabar x Phosphophyllite","Marina x Shizuka","Takopi's Original Sin","China x Hiro","Amate x Nyaan","Gundam: GQuuuuuuX","Hitori x Sasaki","Ariya x Asama","Elis x Sariel","Soyo x Taki","Mortis x Nyamu","Mei x Shiki","Ichika x Saki","Mai x Tazusa","Sachi x Tsuzuri","Akyuu x Reimu","Dantsu Flame x Jungle Pocket","Hishi Miracle x No Reason","Madoka x Tooru","Calliope x Gigi","Elizabeth x Nerissa","You x Everyone","Ruby x You","Hornet x Lace","Hollow Knight","Miku x Everyone","Renako x Everyone","Mia x Yu","Kozue x Megumi","Daiwa Scarlet x Vodka","Lapis Lazuli x Peridot","Silence Suzuka x Special Week","Mio x Yuuko","Everyone x Kozue","Bijou x Kaela","Rei x Teto","Caesar x Luciana","Zenless Zone Zero","Laura x Manatsu","Tropical-Rouge! PreCure","Rupa x Tomo","Nitori x Yamame","Kaede x Yuri","Hiyori x Koi","Slow Loop","Kaguya x Tewi","Mashiro x Nanami","Kikyou x Sensei","Arisa x Tae","Claudine x Everyone","Mokou x Star Sapphire","Jasper x Lapis Lazuli","Nice boat","Flandre x Yuuma","Maya x Nana","Nerissa x Shiori","Sayaka x Tsuzuri","Falin x Marcille","Dungeon Meshi","Doremy x Reisen","Calliope x Ina","Jo'on x Shion","Baelz x IRyS","PA-san x Seika","Azusa x Hifumi","Everyone x Kanata","Ao x Kanade","Aya x Megumu","Ena x Mizuki","Megumu x Ran","Sora x Texas","Not yuri","Monogatari","Kanbaru x Ougi","Kanon x Sumire","Alice x Cirno","Everyone x Kaela","Lisa x Sayo","Anis x Euphie","The Magical Revolution of the Reincarnated Princess and the Genius Young Lady","Yuri Hime Vol 78: 2018.9","Ikuyo x Nijika","Mei Fan x Yachiyo","Kotoha x Mamimi","Yuri Hime Vol 125: 2022.8","Ayaka x Lumine","Delia x Jessie","Chiester 45 x Chiester 410","Kaede x Minami","Minami x Shiki","Fumika x Minami","Minami x Miyu","Anna x Yuriko","Iyo x Tsumugi","Samurai Maiden","Yuri Hime Vol 85: 2019.4","Dia x Everyone","Ayumu x Rina","Eden x Elysia","Galette Vol 20","Chidori x Erika","Cirno x Flandre","Cirno x Remilia","Kinesis x Yuna","MapleStory","Amber x Collei","Everyone x Hatsushimo","Everyone x Rin","Kiriko x Yuika","Shenhe x Yelan","Shion x Tenshi","Crow x Siren","Marine x Rushia","Sonoko x Tougou","Mitsuri x Shinobu","Demon Slayer","Ayaka x Raiden","Galette Collaboration Vol 1","Everyone x Everyone (LLS)","Karin x Shizuku","Sachiko x Sae","Ai x Ayumu","Haruka x Kanata","Himeno x Karin","Asaki x Rina","Ako x Kirara","Caitlyn x Vi","League of Legends","Kronii x Mumei","Ch'en x Swire","Ashe x Widowmaker","Yuri Hime Vol 116: 2021.11","Noel x Flare","Sakuya x Tojiko","Michiru x Nazuna","BNA: Brand New Animal","Miko x Pekora","Hanayo x Everyone","Time Princess","Petit Galette 1","Goat girl","Jiro x Momo","My Hero Academia","Kanon x Ren","Nadeshiko x Rin","Yurucamp","Hibiki x Tsubasa","Hina x Natsumi","Diary of Our Days at the Breakwater","Lappland x Mostima","Mifuyu x Yachiyo","Librarian x Nozomi","Ayaka x Jun","22/7","Monika x Sayori","Loba x Valkyrie","Apex Legends","Red Riding Hooded Mercenary x Crimson Scar","Hagumi x Misaki","Maho x Miho","Emilico x Kate","Shadows House","Rui x Touko","Dropout Idol Fruit Tart","Beni-Enma x Gudako","Mari x Ruby","Hu Tao x Yanfei","Ayumu x Setsuna x Yu","G36 x SV98","Christina x Jun","Princess Connect!","Ran x Tomoe","Yuri Hime Vol 110: 2021.5","Kaede x Riri","Kaede x Yuyu","Sei x Stella","Futaki x Koharu","Galette Vol 17","Jean x Lisa","Hiyoko x Mahiru","Youjo Senki","Ibaraki Douji x Sitonai","One Piece","Nami x Robin","Marisa x Narumi","Alice x Miho","Rimi x Tae","Admiral x Kongou","Admiral x Shiranui ","Yuri Hime Vol 107: 2021.2","Mahiru x Suzu","Souda x Yakumo","Jean Bart x Massachusetts ","Darjeeling x Rosehip","Gudako x Jeanne Alter","Nemu x Touka","Yuri Hime Vol 102: 2020.9","Yuri Hime Vol 98: 2020.5","Ayana x Female President","The Caligula Effect","Hye-In x Mia","Haruka x Tomochika","Uta no Prince-sama","Ezo Red Fox x Silver Fox","Everyone x Nico","Tsuruno x Yachiyo","Fischl x Lumine","Kaede x Mito","Fubuki x Matsuri","Lots of kotori","Karin x Kasumi","Anne x Marcy","Amphibia","Hinaki x Sumire","Exusiai x Mostima","LOCK x MASKING","Ai x Sakura","Yuri Hime Vol 100: 2020.7","Sumireko x Yukari","Dia x Riko","Exusiai x Texas","Eve x Maya","Nico x Yukiho","I Love You So Much, I Hate You","Hanayo x Honoka","Himiko x Tenko","Kaoruko x Maya","Nono x Ranko","Haru x Sayaka","Carmilla x Gudako","Beelzebub x Lucifer","Helltaker","Yuri Hime Vol 93: 2019.12","Sand Cat x Tsuchinoko","Andou x Marie","Blue Bird x Liz","Sakura x Tomoyo","Cardcaptor Sakura","Yuri Hime Vol 79: 2018.10","Yuri Hime Vol 82: 2019.1","Megumi x Tomoko","Closure x Doctor","Diya x Min","Butterfly Soup","Darjeeling x Kay","Rina x Shioriko","Chiyoko x Juri","Kaoru x Misaki","Reimu x Sekibanki","Sakuya x Sekibanki","Anna x Elsa","Frozen","Anna x Emo","Koishi x Utsuho","Maria x Suzu","Mikumo x Mirage","Macross Delta","Ichika x Yukari","Shiori x Yachiyo","LAYER x MASKING","Ran x Yukina","Nico x Rin","Kaori x Yuuko","Azumi x Marie","Cirno x Suwako","Chiho x Yuzuko","Riko x Ruby","Kogasa x Reimu","Kanan x Tsuki","Kirari x Shiki","Djeeta x Everyone","Chris x Maria","Hibiki x Kirika","Shirabe x Tsubasa","Kourin × Misaki","Cardfight!! Vanguard","Kyouko x Madoka","M Night Shyamalan","Everyone x Reimu","Chika x Ruby","Dorothy x Shion","Marisa x Parsee","Bodypainting","Fumie x Isako","Euryale x Gudako","Kasumi x Rimi","Miko x Okina","Bismarck x Warspite","Kama x Kiara","Kasumi x Rina","Miyazaki x Tomoko","Koharu x Mako","Mako x Yuri","Beatrice x Dorothy","Jill x Nove","Kaguya-sama: Love Is War","Aine x Mio","Eiko x Kamuri","Roco x Subaru","Kayo x Tama","Magic of Stella","Chika x Kanan","Peach x Rosalina","Dola x Honma","Gudako x Musashi","Sayaka x Touko","Natsuki x Yuri","Mayu x Producer","Miku x Nana","Shoukaku x Everyone","Producer x Shiki","Fuu x Mei","Abigail x Hokusai","Anna x Sara","Mirai x Sara","Chisato x Hina","Elsa x Karen","Sword Art Online","Madotsuki x Poniko","Yume Nikki","Lily x Yuzu","Gabriel x Vignette","Komachi x Parsee","Kiko x Tomoko","Chikage x Yuuna","Bowsette x Peach","Anna x Dorothy","Emperor Penguin x Royal Penguin","Elizabeth x Gudako","Fumika x Takumi","Mako x Saori","Kanna x Saikawa","Hanamaru x Kanan","Tsukasa x Tsukuyo","Mami x Sayaka","Agent 3 x Agent 8","Arisa x Stern","Alina x Mifuyu","Jaguar x Small-clawed Otter","Akyuu x Sekibanki","Konomi x Rio","Gudako x Mordred","Emperor Penguin x Tibetan Sand Fox","Ayano x Chitose","Meifeng x Momoka","Mirei x Momoka","Rola x Yume","Reimu x Tewi","Farting","Liones x Nina","Hina Logi","Momiji x Nitori","Brown Bear x Golden Snub-nosed Monkey","Asuka x Haruka","Flandre x Wriggle","Akira x Ichika","Akyuu x Nitori","Marie x Medb","Hinano x Emiri","Akane x Fumika","Yuri Hime Vol 68: 2017.11","Kiyose x Tama","Yuri Hime Vol 73: 2018.4","Kanan x Everyone","Momoko x Rena","Yuri Hime Vol 64: 2017.7","Kana x Mayu","Koishi x Yuuka","Pipimi x Popuko","Pop Team Epic","Yuri Hime Vol 72: 2018.3","Mai x Satono","Mai x Okina","Kisume x Yamame","Hatate x Sanae","Incomplete","Grey Wolf x Kaban","Yuri Hime Vol 62: 2017.5","Akari x Karen","Gudako x Nitocris","Satori x Sumireko","Chika x Kanan x You","Ereshkigal x Gudako","Fennec x Kaban","Kasen x Komachi","Medicine x Yuuka","Kanade x Karen","Kosuzu x Sekibanki","Ran x Shou","Akitsushima x Chiyoda","Gudako x Kiyohime","Shiho x Shizuka","Murasa x Parsee","Everyone x Kotori","Alpaca Suri x Japanese Crested Ibis","Junko x Suwako","Camilla x Hinoka","Koishi x Nue","Akko x Sucy","Marisa x Mokou","Yuri Hime Vol 61: 2017.4","Cirno x Sanae","Kogasa x Nue","Yuri Hime Vol 32: 2012.9","Everyone x Nozomi","Futo x Miko x Tojiko","Hatsuzuki x Teruzuki","Hibiki x Inazuma","Cocona x Yayaka","Flip Flappers","Mikuru x Sora","Eli x Maki x Nico","Asuka x Ranko","Akigumo x Makigumo","Naganami x Yuugumo","Chika x Yoshiko","Aki x Youka","Kiri x Tsukuyo ","D.Va x Mercy","Aya x Yuuka","Frederica x Kanade","Anabel x Mina","Mizuki x Sanae","Akane x Nao","Koume x Ryou","Aoba x Kou","Mahiru x Rola","Chino x Maya x Megumi","Kaede x Mizuki","Alphys x Undyne","Undertale","Street Fighter","Chun-Li x Juri","Kanade x Mizuki","Kanade x Mika","Ucchi x Yuri","Hiei x Kongou","Bismarck x Prinz Eugen","Rakuen (Le Paradis) Vol 16","D.Va x Sombra","High School Fleet","Akeno x Mashiro ","Hiromi x Maron","Mikan x Wilhelmina","Subaru x Yuriko","Everyone x Yang","Everyone x Ran","Kirara x Towa","Aoi x Erika","Shirobako","Koakuma x Sakuya","Momiji x Youmu","Reimu x Yorihime","Shikieiki x Youmu","Eirin x Yukari","Hatate x Hecatia","Clownpiece x Sagume","Eirin x Medicine","Aya x Nitori","Yukari x Yuuka","Remilia x Rumia","Ano x Hina","Ano x Nena","Miyu x Reiko","Arashi x Hagikaze","Mercy x Pharah","Maria x Sora","Iowa x Warspite","Kanade x Serena","Choukai x Maya","Atago x Takao","Matsuri x Yuu","Koishi x Nitori","Neptune x Noire","Agano x Noshiro","Rin x Sachiko","Nana x Yoshino","Yuri Hime Vol 42: 2014.5","Fusou x Yamashiro","Miki x Seina","Akane x Karen","Castle Town Dandelion","Megumi x Sachi","Lunasa x Raiko","Hibiki x Junyou","Cirno x Yuuka","Flandre x Reimu","Akira x Torino","Haruna x Houshou","Everyone x Maki","Yuri Hime Vol 31: 2012.7","One Punch Man","Kiyoshimo x Musashi","Hanayamata","Naru x Yaya","Elfnein x Maria","Meiling x Reisen","Eli x Rin","Hanayo x Kotori","Asuka x Mari","Dark Precure x Momoka","Akyuu x Keine","Aroma x Mikan","Erica x Marseille","Hatate x Nitori","Shigure x Taigei","Miyuki x Yayoi","FREEDOM","Akyuu x Komachi","Patchouli x Sakuya","Honoka x Rin","Hijiri x Shinki","Chitaru x Hitsugi","Kouko x Suzu","Sumireko x Mahiru x Shinya","Natsume x Sae","Mamechiyo x Misa","Asami x Korra","The Legend of Korra","Shigure x Yamashiro","Haruka x Mitsuki","Haruka x Yuu","Miku x Mio","Akari x Sumire","Admiral x Bismarck","Mami x Office Lady","Mei x Yuzu","Aoi x Shion","Anju x Erena","Daiyousei x Reimu","Hina x Minoriko","Hayate x Signum","Cirno x Kokoro","Lan x Madoka","Rinne no Lagrange","Chikuma x Tone","Hiyou x Jun'you","Jun'you x Ryuujou","Erwin x Yukari","Everyone x Sei","Jurina x Rena","Ske48","Yuri Hime Vol 29: 2012.3","Hibiki x Yayoi","Ritsu x Yui","Ika x Sanae","Shinryaku! Ika Musume","Hunter x Hunter","Madoka x Sayaka","Mai x Natsuki","Cure Moonlight x Dark Precure","Miya x Risa","Lunasa x Everyone","Lunasa x Nue","Iku x Tenshi","Mai x Yuuko","Mugi x Sawako","Sanae x Utsuho","Doraemon","Gumi x Lily","Darjeeling x Orange Pekoe","Awai x Shizuno","Mebae Vol.3 – Vivid Girls Love Anthology ","Illya x Miyu","Kuro x Everyone","Fate Kaleid Liner Prisma Ilya","Saki x Teru","Hisa x Mako","Izumi x Toki","Annie x Mikasa","Love x Setsuna","Black Rock Shooter","Mato x Yomi","Yuri Hime Vol 24: 2011.5","Himeko x Yui","Homura x Mami","Misaka x Mitsuko","Elly x Yuuka","Chen x Nazrin","Annie x Ymir","Alice x Koakuma","Nue x Flan","Sasha x Ymir","Asagi x Tora","Miku x Noriko","Yuri Shoujo Vol 1","Flandre x Mokou","Keine x Youmu","Bodacious Space Pirates","Jenny x Lynn","Yuri Hime Vol 30: 2012.5","Sayuri-hime Vol 6","Akyuu x Mokou","Yuri Hime Vol 33: 2012.11","Akari x Everyone","Kyousuke x Sayaka","Tsubomi Vol 18","Mamizou x Nue","Marisa x Mystia","Momiji x Mystia","Mystia x Reimu","Kogasa x Marisa","Koromo x Saki","Yurikan Vol 3: Petale","Maoyuu Maou Yuusha","Yuri Hime S Vol 14: Autumn 2010","Tsubomi Vol 14","Rin x Yoshika","Yuri Hime Vol 28: 2012.1","Tsubomi Vol 16","Mebae Vol.1 – Vivid Girls Love Anthology","Marisa x Yukari","Iori x Yayoi","Tsubomi Vol 8","Reimu x Rin","Girls Love Vol 2: -strawberry milk shake-","Tsubomi Vol 9","Tsubomi Vol 13","Yurikan Vol 2: Miel","Tsubomi Vol 12","Hoshikawa Ginza District 4","Marisa x Everyone","Tsubomi Vol 5","Comic Lily Vol 2","Koakuma x Marisa","Rakuen (Le Paradis) Vol 2","Komachi x Youmu","Alice x Aya",".hack","Subaru x Tsukasa","Panty & Stocking with Garterbelt","Scanty x Kneesocks","Rakuen (Le Paradis) Vol 1","Marisa x Meiling","Hayate x Reinforce","Yuri Hime Vol 12","Asuka x Yui","Hisa x Yumi","Mugi x Ritsu","Kei x Uzuki","Nami x Shouko","Erika x Sabrina","Akira x Ako","Anita x Hisa","Read or Die","Nue x Sanae","Yuri Hime S Vol 8: Spring 2009","Yuri Hime: Selection - Spring 2007","Koromo x Touka","Communism","Mokou x Yuuka","Reisen x Sanae","Chen x Kogasa","Migiwa x Shouko","Cynthia x Dawn","Irene x Teresa","Claymore","Yuri Hime S Vol 6: Autumn 2008","Bernkastel x Lambdadelta","Mokou x Sakuya","Yuri Hime Vol 11","Kohaku x Oyasu","Yukari x Youmu","Kara no Kyoukai","Azaka x Shiki","El Cazador de la Bruja","Ellis x Nadie","Chie x Yukiko","Persona 4","Alice x Flandre","Konoka x Setsuna","Arisa x Suzuka","Death Note","Strawberry Panic","Tsubomi x Yaya","Amasawa x Okonogi","Katahane","Angeline x Belle","Yuri Hime Vol 8","Yuri Hime S Vol 5: Summer 2008","Hina x Suwako","Flandre x Sakuya","Minami x Yutaka","Candy Boy","Kanade x Yukino","Hayate x Vita","Tenshi x Reisen","Kei x Youko","Medicine x Tewi","Suwako x Everyone","Alice x Athena","Mebae Vol.4 – Vivid Girls Love Anthology","Ryoko x Yuki","Hourai x Shanghai","Mikuru x Yuki","Mikuru x Tsuruya","Rei x Yoshino","Prince of Tennis"];
const ROWS: Row[] = [["Untitled WidowTracer","Ginger",3,1,1,0,0,0,"1497.500.336.1.18.0","","","chapters/untitled_widowtracer","../assets/4ce5cdecc1c7aabbede77815.webp","","Chapter lepas",2016],["DekoSummer - Three Years Later","Futaba Haruka",3,1,1,0,0,0,"565.566.4.0.149","","","chapters/dekosummer_three_years_later","../assets/26d0acbe3f909010556f8038.webp","","Chapter lepas",2016],["Doropanda Tours Vol.4 - Strobe Light","Nanzaki Iku",3,1,1,0,0,0,"143.142.0","","","chapters/doropanda_tours_vol_4_strobe_light","../assets/d3e875e58f1d9fa348148210.webp","","Chapter lepas",2016],["Takuji Sunshine Shorts Part 1","Dekosen Takuji",3,1,1,0,0,0,"19.1.0.545.429.226.128.7","","","chapters/takuji_sunshine_shorts_part_1","../assets/f021398b798a2ca9e60c492a.webp","","Chapter lepas",2016],["Summer Festival x YoshiMaru","Mezashi",3,1,1,0,0,0,"100.19.44.0","","","chapters/summer_festival_x_yoshimaru","../assets/e924dd6ef185f7bd3419eefe.webp","","Chapter lepas",2016],["Cradlesong","Yamada Mario",3,1,1,0,0,0,"349.284.0","","","chapters/cradlesong","../assets/70f11155b5ecb308530eeb88.webp","","Chapter lepas",2016],["Y&A","Umekichi",3,1,1,0,0,0,"432.7.0","","","chapters/ya","../assets/8728dc5c6ed231ac461fb362.webp","","Chapter lepas",2016],["10.03","Silver",3,1,1,0,0,0,"32.15.1.4.0.14","","","chapters/10_03","../assets/2300db763227c7c1d3393611.webp","","Chapter lepas",2016],["You Are My Target","Rita",3,1,1,0,0,0,"903.7.50.0","","","chapters/you_are_my_target","../assets/0f205065b79f9827174ea749.webp","","Chapter lepas",2016],["I Want to Know!","Tis",3,1,1,0,0,0,"2.1.304","","","chapters/i_want_to_know","../assets/dedf920bc1433a4ea54489c2.webp","","Chapter lepas",2016],["Nibutani Morisummer's Birthday","ASM",3,1,1,0,0,0,"565.566.1.4.0.31","","","chapters/nibutani_morisummers_birthday","../assets/148838acb0d20fea7b797d6e.webp","","Chapter lepas",2016],["One Day's Saku-Mari","Souta",3,1,1,0,0,0,"326.2.1.0","","","chapters/one_days_saku_mari","../assets/966f5583fb788c450641af31.webp","","Chapter lepas",2016],["Zero Distance Sentiment","Yanai",3,1,1,0,0,0,"12.9.0.3.126","","","chapters/zero_distance_sentiment","../assets/e50ab546c10b95e7789e0595.webp","","Chapter lepas",2016],["Barrier of Red and White ~White Chapter~","Kajimura Kajima",3,1,1,0,0,0,"118.2.1.23.0","","","chapters/barrier_of_red_and_white_white_chapter","../assets/aef8e3b2f0e961c80257c56a.webp","","Chapter lepas",2016],["It’s Love, After All","Juu, Naeto",3,1,1,0,0,0,"700.83.0","","","chapters/its_love_after_all","../assets/703fc8182b57d18c4268b499.webp","","Chapter lepas",2016],["YouChika","Nigirimeshi",3,1,1,0,0,0,"174.19.0","","","chapters/youchika","../assets/89f2c2ba9b09b09d0effb8ec.webp","","Chapter lepas",2016],["Touhon Seisou Breaker","Aozora Market",3,1,1,0,0,0,"2.98.1","","","chapters/touhon_seisou_breaker","../assets/c63eab4b30dd258dc31d37be.webp","","Chapter lepas",2016],["The Myouren Temple Family","Berusuke",3,1,1,0,0,0,"2.1","","","chapters/the_myouren_temple_family","../assets/17264bace52d021fc0db7f7d.webp","","Chapter lepas",2016],["Heart of Flowers That Don’t Scatter in the Wind.","AlteAlice",3,1,1,0,0,0,"118.2.3.23.0","","","chapters/heart_of_flowers_that_dont_scatter_in_the_wind","../assets/25690619c1a8f83d566f555e.webp","","Chapter lepas",2016],["Have An Anya Who's Cute Instead of Cool!","Bowwow",3,1,1,0,0,0,"309.26.11.66.1.35.0.172","","","chapters/have_an_anya_whos_cute_instead_of_cool","../assets/a7f3dda2472b0875121b2cfd.webp","","Chapter lepas",2016],["Super Troublesome Alice","Rappaya",3,1,1,0,0,0,"47.2.11.1.4.108","","","chapters/super_troublesome_alice","../assets/af22e7f2e43efb6455934f2e.webp","","Chapter lepas",2016],["Moshimo Box - Extra","Logical Zero",3,1,1,0,0,0,"142.1.143.132.0.14","","","chapters/moshimo_box_extra","../assets/47c723e04bfae5c78d37a365.webp","","Chapter lepas",2016],["Seeing Dreams","Touyama Sabu",3,1,1,0,0,0,"463.133.1","","","chapters/seeing_dreams","../assets/d6a78a6e13959abb221f77e8.webp","","Chapter lepas",2016],["Not a Lover NicoMaki","Honami Aya",3,1,1,0,0,0,"27.7.14.0","","","chapters/not_a_lover_nicomaki","../assets/6ab3fd67c75de32389ee5d55.webp","","Chapter lepas",2016],["Yagami-san And Toyama-San 2","Yunky",3,1,1,0,0,0,"902.412.11.6.0","","","chapters/yagami_san_and_toyama_san_2","../assets/870c83fd31f84b916e74bfd1.webp","","Chapter lepas",2016],["Sweet Bitter Kiss II","Chaos2nd",3,1,1,0,0,0,"548.1498.267.83.3.23.8.0","","","chapters/sweet_bitter_kiss_ii","../assets/4222dcfbe2ddb60fcdb773c3.webp","","Chapter lepas",2016],["Coming-of-Age Booze Party","Watanore",3,1,1,0,0,0,"234.107.1.59","","","chapters/coming_of_age_booze_party","../assets/a28cf127b49d7991349f35d9.webp","","Chapter lepas",2016],["Heart-throbbing♡Mealtime","Tis",3,1,1,0,0,0,"2.1.4","","","chapters/heart_throbbingmealtime","../assets/f3068df7d63f599663e34d25.webp","","Chapter lepas",2016],["Masakyo","bkub",3,1,1,0,0,0,"15.1","","","chapters/masakyo","../assets/74d88612c5eefcbe658725cd.webp","","Chapter lepas",2016],["PHANTOMANIA Shita","bkub",3,1,1,0,0,0,"2.11.1","","","chapters/phantomania_shita","../assets/173b6839f87fc93aa90b1cb9.webp","","Chapter lepas",2016],["Hello & Hello","Cosmic",3,1,1,0,0,0,"419.39.3.0","","","chapters/hello_hello","../assets/7c390e6009ff02a4d1c70447.webp","","Chapter lepas",2016],["Kaeru no Kuni","Yakumi Sarai",3,1,1,0,0,0,"2.3.41.207","","","chapters/kaeru_no_kuni","../assets/355e08335ff7dcfaab3d03dd.webp","","Chapter lepas",2016],["Café de Fantôme","bkub",3,1,1,0,0,0,"2.11.1","","","chapters/café_de_fantôme","../assets/b83900fee4cf5afab406fb70.webp","","Chapter lepas",2016],["Recipes for Two","Peg",3,1,1,0,0,0,"774.276.0","","","chapters/recipes_for_two","../assets/8d44117303d3b8aaec2941ac.webp","","Chapter lepas",2016],["Chuu Life","Ohi Pikachi",3,1,1,0,0,0,"54.15.1.56.0","","","chapters/chuu_life","../assets/b0c7ade8bba7b8a9db4e19e5.webp","","Chapter lepas",2016],["Sweets Time!","Chikore",3,1,1,0,0,0,"160.7.20.1.0.56","","","chapters/sweets_time","../assets/5295fbd93e2a3f096fdebc9f.webp","","Chapter lepas",2016],["Trade Your Wand for a Baton","Fukasaku Emi",0,1,1,0,0,0,"499.1.138.5.24","","","chapters/trade_your_wand_for_a_baton","../assets/3ce3fa6c3e61ec65d66192d9.webp","","Chapter lepas",2016],["Uzurin Manga Part 1","Tima",3,1,1,0,0,0,"275.26.4.44.0.20","","","chapters/uzurin_manga_part_1","../assets/fff71c97178968ae9171c3b5.webp","","Chapter lepas",2016],["Rock Candy Praparat","Fukasaku Emi",0,1,1,0,0,0,"567.5.33.24","","","chapters/rock_candy_praparat","../assets/5231912c15e1d0ee03a198d1.webp","","Chapter lepas",2016],["I Wanted to Say 'Kiss Day' (or Something)","Mizuga",3,1,1,0,0,0,"278.2.0.20","","","chapters/i_wanted_to_say_kiss_day_or_something","../assets/065ac10c0c19a8557f40f7ba.webp","","Chapter lepas",2016],["Me ga Iowa meets Admairal","Udon-udon",3,1,1,0,0,0,"904.1499.39.1.4.18.0","","","chapters/me_ga_iowa_meets_admairal","../assets/8da53c663743718bd9f666e8.webp","","Chapter lepas",2016],["NicoMaki!!","Udon (Ko-tamu)",3,1,1,0,0,0,"27.7.4.28.0","","","chapters/nicomaki","../assets/472eae5a2fa7e476fb7e3303.webp","","Chapter lepas",2016],["NicoMaki, Before They Live Together","Udon (Ko-tamu)",3,1,1,0,0,0,"27.7.4.0","","","chapters/nicomaki_before_they_live_together","../assets/c9649c39a245c5998f9a509b.webp","","Chapter lepas",2016],["Shakaijin Yuyushiki","Tatunokosso",3,1,1,0,0,0,"836.337.14.170.0.16","","","chapters/shakaijin_yuyushiki","../assets/cee06894d2cf9d236c663405.webp","","Chapter lepas",2016],["Sonomama","Morino Hon",3,1,1,0,0,0,"2.1.3","","","chapters/sonomama","../assets/4a6125a084d3ec1350e56c67.webp","","Chapter lepas",2016],["Twinkling Fragment","Mokkosu",3,1,1,0,0,0,"106.2.0","","","chapters/twinkling_fragment","../assets/43419c9b87b99f59969a3cae.webp","","Chapter lepas",2016],["Aged Up 142s","Ugetsu",3,1,1,0,0,0,"697.26.0.14","","","chapters/aged_up_142s","../assets/d9d5e84931cf8bcfa73ab616.webp","","Chapter lepas",2016],["Hanagui","Watashiya Kaworu",0,1,1,0,0,0,"334.5.0.1.211","","","chapters/hanagui","../assets/da03ef05b8b571db50cbd913.webp","","Chapter lepas",2016],["NicoMaki GO","Ooshima Tomo",3,1,1,0,0,0,"27.7.1.0","","","chapters/nicomaki_go","../assets/cccb6801a806395af1a8e20d.webp","","Chapter lepas",2016],["Tell Me You Love Me!!","Sekihara Umina",3,1,1,0,0,0,"670.7.0","","","chapters/tell_me_you_love_me","../assets/c186e71846cff60c2310a93a.webp","","Chapter lepas",2016],["Cute Me And That Other Cute Girl","Ugetsu",3,1,1,0,0,0,"26.35","","","chapters/cute_me_and_that_other_cute_girl","../assets/238d0792e56b23405c5da8e8.webp","","Chapter lepas",2016],["Barrier of Red and White ~Red Chapter~","Kajimura Kajima",3,1,1,0,0,0,"118.2.1.0.28","","","chapters/barrier_of_red_and_white_red_chapter","../assets/113fcd334e477ea3735d264f.webp","","Chapter lepas",2016],["Imaginary Anata","Nakatani Nio",3,1,1,0,0,0,"905.39.0.30","","","chapters/imaginary_anata","../assets/69b88c200f5b6e6c78db3729.webp","","Chapter lepas",2016],["Secret x Secret 2","aiktnae",3,1,1,0,0,0,"554.83.3.6.23.0","","","chapters/secret_x_secret_2","../assets/be2a0ba93b9310f3e4c1a659.webp","","Chapter lepas",2016],["Umi-chan, the Camera is Over There?","Tohonifun",3,1,1,0,0,0,"160.7.1.0.20","","","chapters/umi_chan_the_camera_is_over_there","../assets/152376b3b85e7af8f3c28e7c.webp","","Chapter lepas",2016],["Chocolate","Ao Usagi",3,1,1,0,0,0,"45.2.11.1.4.57.0","","","chapters/chocolate_1","../assets/e035d32ed0bb4bc657e66739.webp","","Chapter lepas",2016],["Matching Umbrellas","Hanada Hyou",3,1,1,0,0,0,"118.109.2","","","chapters/matching_umbrellas","../assets/39a88f2cf8e5ad13568f342d.webp","","Chapter lepas",2016],["Untitled Serenade comic","Rhapsode",3,1,1,0,0,0,"1500.133.4.0","","","chapters/untitled_serenade_comic","../assets/18b20353e6b8ae15c9107b63.webp","","Chapter lepas",2016],["Dekoboko TKO!","Kiri Kiri Mai",3,1,1,0,0,0,"1501.39.1.1502","","","chapters/dekoboko_tko","../assets/85468c3ae04ec7c1e68f7967.webp","","Chapter lepas",2016],["Quattro Peace","Yuika",3,1,1,0,0,0,"557.355.26.1.0.564","","","chapters/quattro_peace","../assets/6b6e565b0994d39637ca55b9.webp","","Chapter lepas",2016],["Evening Cherry Blossoms","Ooshima Tomo",3,1,1,0,0,0,"27.7.14.82.6.0","","","chapters/evening_cherry_blossoms","../assets/84d05392241c68395932c28b.webp","","Chapter lepas",2016],["Nozomi and Nico's Hectic Love","Kanbayashi Makoto",3,1,1,0,0,0,"115.7.20.1.0","","","chapters/nozomi_and_nicos_hectic_love","../assets/5ac3ce7ff10f1f79a33ba6b8.webp","","Chapter lepas",2016],["Pink Romance","comess0",3,1,1,0,0,0,"27.7.14.6.0","","","chapters/pink_romance","../assets/e0aaac70ae788129f1855f1e.webp","","Chapter lepas",2016],["Fuel","Juno",3,1,1,0,0,0,"12.1.61.0.231","","","chapters/fuel","../assets/d7bee67278c4c6f0878060fd.webp","","Chapter lepas",2016],["Take your time!","Kuwabara Tamotsu",3,1,1,0,0,0,"879.83.6.8.0","","","chapters/take_your_time","../assets/84bb35e2b10f584d844065c3.webp","","Chapter lepas",2016],["MinaBirthday","Isedaichi Ken",3,1,1,0,0,0,"439.1.31.396","","","chapters/minabirthday","../assets/7886eddb9519cfc64140107f.webp","","Chapter lepas",2016],["The One About MikuRiina and Riina’s 20th Birthday","Poroyama",3,1,1,0,0,0,"675.26.0.59","","","chapters/the_one_about_mikuriina_and_riinas_20th_birthday","../assets/a5939b4fe8dc8fbfd0b6dd4f.webp","","Chapter lepas",2016],["Bonjour Itsy Spidey~","Murasaki-yuri",3,1,1,0,0,0,"500.336.4.0","","","chapters/bonjour_itsy_spidey","../assets/0a8a962ebeb80615f6c11998.webp","","Chapter lepas",2016],["The Reason She Became A Prince","Takatsuka Hina",3,1,1,0,0,0,"701.26.17.3.61.0","","","chapters/the_reason_she_became_a_prince","../assets/2d481d37a4f6a1012f9a7267.webp","","Chapter lepas",2016],["Ascending at Dawn","Personal Color",3,1,1,0,0,0,"2.30","","","chapters/ascending_at_dawn","../assets/30b05ce3841a3b296fac1182.webp","","Chapter lepas",2016],["Love Love Love you very much Satori-sama","Sonoteido",3,1,1,0,0,0,"2.1.0.568.569","","","chapters/love_love_love_you_very_much_satori_sama","../assets/f4519e309bcf4b8fb0d2daea.webp","","Chapter lepas",2016],["HaruHaru’s Turned into a Little Kid?!","Azuma Yukihiko",3,1,1,0,0,0,"72.702.439.396","","","chapters/haruharus_turned_into_a_little_kid","../assets/97f1056a3d65d4f2a3e77129.webp","","Chapter lepas",2016],["Hey! little grrr!","Kagamitsuki",3,1,1,0,0,0,"1503.83.103","","","chapters/hey_little_grrr","../assets/8c191bd4b8d147815a9f790f.webp","","Chapter lepas",2016],["Koishi Nitori","Misha",3,1,1,0,0,0,"1504.2.4.18.85","","","chapters/koishi_nitori","../assets/500e11bd892d6a9ad0bde204.webp","","Chapter lepas",2016],["Untitled Frederica x Shiki","Hamada",3,1,1,0,0,0,"388.26.0","","","chapters/untitled_frederica_x_shiki","../assets/5ff76d6dcaa5aef192df2b20.webp","","Chapter lepas",2016],["The One Where Riina is Indecisive","Poroyama",3,1,1,0,0,0,"220.26","","","chapters/the_one_where_riina_is_indecisive","../assets/97ffb4d3727ebb240a9de163.webp","","Chapter lepas",2016],["The One About Nittanya and Pomegranates","Poroyama",3,1,1,0,0,0,"309.26.0","","","chapters/the_one_about_nittanya_and_pomegranates","../assets/1437932d10a0054767cd6259.webp","","Chapter lepas",2016],["A Portrait of a Slandered Mika","Mope",3,1,1,0,0,0,"26.1","","","chapters/a_portrait_of_a_slandered_mika","../assets/20c5ec29e2a4024981ea58f1.webp","","Chapter lepas",2016],["NozoMaki 2","Ko Usui",3,1,1,0,0,0,"650.7.4.0","","","chapters/nozomaki_2","../assets/133bf537aa26c5c5fefc7207.webp","","Chapter lepas",2016],["Hitman-Idolmaster Crossover","Azusa",3,1,1,0,0,0,"26.1.121.4","","","chapters/hitman_idolmaster_crossover","../assets/a21167f591094e4ecaecf201.webp","","Chapter lepas",2016],["RRR","Nagisora Riku",3,1,1,0,0,0,"275.26.0","","","chapters/rrr","../assets/f09ae41e0473d58229ba095b.webp","","Chapter lepas",2016],["The Castle Built on Sand","Sano Sanoko",3,1,1,0,0,0,"2.3","","","chapters/the_castle_built_on_sand","../assets/95ef0e7c7bdc66b8f73789f9.webp","","Chapter lepas",2016],["-0.5CM","Poroyama",3,1,1,0,0,0,"675.26.0","","","chapters/0_5cm","../assets/ce45ffdedf010d7b0705f6f9.webp","","Chapter lepas",2016],["Like / Dislike","Gebyy",3,1,1,0,0,0,"1505.703.28.0.6","","","chapters/like_dislike","../assets/41670c606908cd2dc91b952b.webp","","Chapter lepas",2016],["I Love You! Love Ya!","Yuika",3,1,1,0,0,0,"564.26.0","","","chapters/i_love_you_love_ya","../assets/47aa4d88e728cca599f66ba2.webp","","Chapter lepas",2016],["Original Yuri Manga","Tima",3,1,1,0,0,0,"12.25.9.0.14.20.61.149","","","chapters/original_yuri_manga","../assets/06e04abdeae1f3beef78256e.webp","","Chapter lepas",2016],["The First Note","Riko Solala",3,1,1,0,0,0,"906.0.28.224","","","chapters/the_first_note","../assets/6783215091a0e95d7b9a69c4.webp","","Chapter lepas",2016],["True Story Encore","Nei",3,1,1,0,0,0,"12.9.23.0.228.53","","","chapters/true_story_encore","../assets/da65017b20dea44d61ed84ef.webp","","Chapter lepas",2016],["Yuri Squid: 1 Year Anniversary (Pink and Aqua)","Eromame",3,1,1,0,0,0,"291.4.0","","","chapters/yuri_squid_1_year_anniversary_pink_and_aqua","../assets/eab9f7ffb120a6b5427a9b50.webp","","Chapter lepas",2016],["A Clumsy, Beautiful Girl Who Doesn’t Know Anything","Juu, Naeto",3,1,1,0,0,0,"554.700.83.0","","","chapters/a_clumsy_beautiful_girl_who_doesnt_know_anything","../assets/955c38ed6dc37045e8228b74.webp","","Chapter lepas",2016],["Love Times Four","Ume Umehara",3,1,1,0,0,0,"220.355.26.1.6.0","","","chapters/love_times_four","../assets/bd6f900ca59b9e7715d42d59.webp","","Chapter lepas",2016],["NicoMaki Had a Baby With iPS Cell Technology 2","Ooshima Tomo",3,1,1,0,0,0,"27.7.14.1.515.132.0.23","","","chapters/nicomaki_had_a_baby_with_ips_cell_technology_2","../assets/7c9edeee4f9766ca006e34a7.webp","","Chapter lepas",2016]];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [["Bloom Into You","Nakatani Nio",1,1,58,67806,86,0,"5.0.6.205.38.3","","Yuu has just begun her first year in high school but has still not yet responded to a middle school graduation confession by a boy who she has always liked, but whose confession did not excite her. Yuu loves shoujo manga and she knew how confessions were supposed to feel, but she didn't feel it and she has not found a way to respond to him in months. Yuu then sees Nanami the student council president turning down a confession very thoughtfully. Yuu later discovers that Nanami has never accepted a confession because none made her feel something. Inspired by Nanami's honesty and their likemindedness, Yuu consults Nanami, but after helping her, Nanami confesses to Yuu!? - MangaUpdates","series/bloom_into_you","../assets/c65f137a7c1adfb11197f6e8.webp","Yagate Kimi ni Naru","Tamat",2015],["The Guy She Was Interested in Wasn't a Guy At All","Arai Sumiko",1,0,210,56417,81,0,"5.101.70.40.12.61.104.0.38.6","","Fashionable and upbeat high schooler Aya falls head over heels for an employee at a local CD shop. He's got an air of mystery about him, great style, and an impeccable music taste. Little does she know—this supposedly male employee is actually her female classmate Mitsuki! Mitsuki generally keeps to herself, but since her seat is right next to Aya's, she can't help but be extremely aware of the other's crush. Revealing the truth is out of the question for Mitsuki—but perhaps getting closer to Aya wouldn't be so bad...","series/the_guy_she_was_interested_in_wasnt_a_guy_at_all","../assets/3309614e0dfbd1b8cda09dde.webp","Ki ni Natteru Hito ga Otoko ja Nakatta","Masih berjalan",2022],["Their Story","Tanjiu",1,0,77,39563,82,0,"1.0.5.8.4.18.61.6.53.58","","Sun Jing has a massive crush on a girl she sees at the bus station—feminine, blonde, and absolutely adorable, Qiu Tong is everything Sun Jing desires. But the tomboyish, outgoing Sun Jing cannot bring herself to utter a single word in Qiu Tong's presence. Once she musters up the courage, however, Sun Jing successfully introduces herself and secures a friendship with the cute girl. Although they are only friends for now, Sun Jing will do anything to see Qiu Tong smile; and with her genuine kindness, she might just win Qiu Tong's heart.","series/their_story","../assets/ac3fda43e3f1f6201b81557e.webp","Tamen De Gushi","Masih berjalan",2014],["The Private Report on My Lesbian Experience with Loneliness","Nagata Kabi",1,1,5,38039,80,0,"136.3.30.0.14.228.104","","A hugely popular comic on Pixiv, My Lesbian Experience With Loneliness offers readers an honest and heartfelt look at one young woman’s exploration of her sexuality, mental well-being, and growing up in our modern age.\n\n\n\nNote: Includes one extra chapter.","series/the_private_report_on_my_lesbian_experience_with_loneliness","../assets/253a3dd78f0c08c1536a915c.webp","My Lesbian Experience With Loneliness","Tamat",2016],["March Comes in Like a Lion","Umino Chika",1,0,33,35314,87,0,"30.969.8.38","","Kiriyama Rei is a 17 year old professional shogi player and very good at it, but in real life, he has nothing. Quiet and not very social, Rei has no family, no friends, and he doesn't go to school. He is acquainted with a neighboring woman named Akari who is single-handedly raising her two younger sisters, Momo and Hinata.","series/march_comes_in_like_a_lion","../assets/7e6b6797c65a3b58a15effbf.webp","3-gatsu no Lion","Masih berjalan",2007],["Citrus","Saburouta",1,1,60,33297,70,0,"3.0.221.17.9.6.38.101.123","","Yuzuko Aihara, a high school girl whose main interests are fashion, friends and having fun, is about to get a reality check. Due to her mom’s remarriage, Yuzu has transferred to a new, all-girls school that is extremely strict. Her real education is about to begin.\n\nFrom Day One, happy-go-lucky Yuzu makes enemies, namely the beautiful yet stern Student Council President Mei. So what happens when a dejected Yuzu returns home and discovers the shock of her life: that Mei is actually her new step-sister who has come to live with her? Even more surprising, when Mei catches Yuzu off-guard and kisses her out of the blue, what does it all mean?\n\n\n\nNote: Includes nine extra chapters.","series/citrus","../assets/52f4491362fd05abed068bc4.webp","","Tamat",2012],["Whispering You a Love Song","Takeshima Eku",1,0,83,30405,79,0,"70.5.0.6.20.3.48.38","","Bubbly, energetic first-year high school student Himari falls head over heels for her senpai Yori after hearing her band perform on the first day of school. Himari tells Yori she just loves her, and to Himari's surprise, Yori says she loves Himari back! But when Himari realizes that she and her senpai are feeling two different kinds of love, she begins to ask herself what \"love\" really means...\n\n\n\nNotes:\n\n- Eighteenth place of Tsugimanga 2020 Award in the Manga Category\n\n- First place in Yuri Navi’s best Yuri Manga of 2020","series/whispering_you_a_love_song","../assets/dabfccfb4871a0c5498d3f31.webp","Whisper Me a Love Song","Masih berjalan",2019],["Kimi to Tsuzuru Utakata","Yuama",1,1,38,26761,87,0,"6.5.8.0.48.3.17.62","","Shizuku Hoshikawa, a high school girl who lives avoiding contact with people, writes a novel which is accidentally read by her classmate Kaori Asaka.\n\nShe loves it but finds out Hoshikawa wasn't planning to write anymore due to lack of ideas, to which she ends up saying:\n\n\"Let's start going out, you and me... You can write a story about our own love.\"","series/kimi_to_tsuzuru_utakata","../assets/134495a596cfcd00810ae4cd.webp","The Summer You Were There","Tamat",2020],["Gakkou Gurashi!","Chiba Sadoru, Kaihou Norimitsu",1,1,80,21820,79,0,"120.84.8.184.3.38","","Meet the members of the School Living Club! There's the shovel-loving(?) Kurumi Ebisuzawa, the big-sister figure Yuuri Wakasa, club advisor Megumi Sakura, and last but not least, the ever-optimistic Yuki Takeya. The School Living Club is just your average after-school organization where the girls hang out, have fun...and live at school as the sole survivors of a zombie apocalypse.","series/gakkou_gurashi","../assets/a3ef15387a0a2052d1fe89de.webp","School-Live!","Tamat",2012],["Shimeji Simulation","Tsukumizu",1,1,51,21546,84,0,"0.11.9.51.8.30.40.457","","A girl who shut herself in a closet for the last 2 years of middle school realizes she has to go to high school. When she exits her closet for the first time in two years and looks at herself in the mirror, she notices that she grew shimeji mushrooms out of her head.","series/shimeji_simulation","../assets/8d468206306040a11f66849d.webp","","Tamat",2019],["Love Bullet","inee",1,0,24,21220,84,0,"1.240.0.13.3.368.24","","Since the dawn of humanity, those who have never experienced love and meet an untimely end are granted a second chance at life as Cupids by the Goddess of Love. Present day Cupids have traded in their bow and arrow for modern firearms, but their mission remains the same: find suitable lovers for their targets and make them fall in love!","series/love_bullet","../assets/e120979a229924bd9fdcab2a.webp","LOVE-BULLET","Masih berjalan",2023],["Bocchi the Rock!","Hamaji Aki",1,0,32,21207,82,0,"11.1.70.9.8.38.124","","Gotou Hitori is a high school girl who starting learning to playing the guitar because she dreams of being in a band, but she's so shy that she hasn't made a single friend. However, her dream might come true after she meets Ijichi Nijika, a girl who plays drums and is looking for a new guitarist for her band.","series/bocchi_the_rock","../assets/ee7d7b0da0bb7e7eab647e7a.webp","","Masih berjalan",2018],["Can't Defy the Lonely Girl","Kashikaze",1,1,53,20962,78,0,"317.5.0.3.6.16","","In this juicy yuri manga, the goody-goody high school girl Sakurai meets a lonely girl—and ends up entangled in a web of blackmail that might just lead to romance. It's hard to keep up with school when you can never say no to a devious classmate!\n\n\n\nNote: Chapter count includes five extra chapters.","series/cant_defy_the_lonely_girl","../assets/7cec76ba70c50918de31936f.webp","I Can't Say No to the Lonely Girl","Tamat",2019],["Handsome Girl and Sheltered Girl","Majoccoid, Mochi Au Lait",1,1,15,18058,76,0,"0.1.63.20.61.6.732","","When Okuma Satomi's friend seeks her help wrangling guys for a crossdressing cafe, Satomi winds up with a boyfriend! Sort of. After asking her handsome and aloof classmate, Kanda Mizuki, to help out in the cafe, Mizuki agrees, but on one condition: the two of them must go on a date. Satomi eagerly agrees, delighted to have such a good-looking guy interested in her, but Mizuki realizes that Satomi has completely misunderstood something crucial: Mizuki is a girl! Will this case of mistaken identity blossom into something beautiful, or will the truth leave both girls brokenhearted?\n\n\n\nNote: Chapter count includes five bonus chapters.","series/handsome_girl_and_sheltered_girl","../assets/bc1e196e18f0249b169a4788.webp","Ikemen Girl to Hakoiri Musume","Tamat",2019],["My Wish Is To Fall In Love Until You Die","Aono Nachi",1,0,53,16768,83,0,"279.10.5.0.6.3.41.48.38","","Related: Official Anthology\n\nAt the mysterious orphanage where Sheena lives, death is nothing new to its residents—girls who no longer have families of their own, who are raised as weapons of war, taught to kill and take the lives of others without batting an eye. Everyone, that is, except Sheena, who wishes for nothing more than the growing conflict around her to end.\n\nOn the night of her roommate’s death, Sheena meets a strange girl covered in blood, who smiles despite the turmoil surrounding them. The next day, the girl appears as a new student in Sheena's class and introduces herself as Mimi. Initially thought to be a school myth, there are now whispers in the orphanage’s halls that Mimi is their secret weapon—an immortal who cannot die.\n\nWhen Mimi is later assigned as Sheena’s new roommate, Sheena’s world grows even more complicated when she begins living with someone who loves and welcomes death, when all Sheena wants to do is stop it…\n\nA story of two girls' innocent wishes, found in a world next to death.\n\nOfficial Account: https://x.com/kimishinu","series/my_wish_is_to_fall_in_love_until_you_die","../assets/675430c4542c42ee6b42025a.webp","I Want to Love You Till Your Dying Day","Masih berjalan",2018],["Nettaigyo wa Yuki ni Kogareru","Makoto Hagino",1,1,39,15571,76,0,"33.5.406.20.1.3.17.295","","Konatsu Amano is a high school girl who has just moved to a seaside town in Ehime Prefecture after her father is transferred overseas for his job. Lonely and unsure of her new surroundings, Konatsu finds herself gravitating towards Koyuki Honami, an older girl at her school who is popular but is seen as out of reach by her peers who view her as too perfect. Koyuki is also the sole member of the Aquarium Club, which in turn makes her feel cut off from others. In an attempt to help ease Koyuki’s and her own feelings of loneliness, Konatsu befriends Koyuki and the two gradually grow closer together.","series/nettaigyo_wa_yuki_ni_kogareru","../assets/2b05c3740665deebbdd13b20.webp","A Tropical Fish Yearns for Snow","Tamat",2017],["A Monster Wants to Eat Me","Naekawa Sai",1,0,27,15450,80,0,"3.342.92.9.24.0.36.38","","https://twitter.com/wata_tabe\n\nHigh school girl Hinako is living a quiet life in a seaside town, but she feels somewhat detached from her friends during the summer months when she is reminded of when her family died years ago. One day, she meets Shiori, a mysterious girl who reminds her of the ocean, especially when it comes to her translucent blue eyes, but Shiori soon reveals that she is actually a mermaid who has been looking for Hinako for a long time.","series/a_monster_wants_to_eat_me","../assets/a86cd924e258d130183a58cb.webp","This Monster Wants to Eat Me","Dihentikan",2020],["Fukakai na Boku no Subete o","Konayama Kata",1,1,28,14795,78,0,"102.23.264.17.3.407","","In the story, high school student Tetsu Iwaoka notices that his classmate Mogumu is always alone at school. Wanting to give Mogumo a chance to make some friends, Tetsu invites Mogumu to work at his family’s maid cafe. Although Mogumo is initially enthusiastic, there is just one problem: this is a girlyboy cafe, but Mogumo is adamant about being neither a boy nor a girl.","series/fukakai_na_boku_no_subete_o","../assets/d80fc7c6809820ec3a39bdb8.webp","Love Me for Who I Am","Tamat",2018],["Crescent Moon and Doughnuts","Usui Shio",1,1,29,14546,77,0,"79.65.0.14.6.16.408","","Uno Hinako throws herself into makeup, fashion, and falling in love, hoping that will make her seem “normal” to the other people at her job. But no matter how hard she tries, she’s a self-doubting mess inside, and her attempts at “normal” romance with men just keep failing. When she starts to think she might be alone forever, a new normal presents itself–in the form of her relationship with Sato Asahi, a level-headed woman who works at her company, which starts as respect until it becomes far more intimate.","series/crescent_moon_and_doughnuts","../assets/fda44bbacbb8ece5a80aa84a.webp","Doughnuts Under a Crescent Moon","Tamat",2019],["The Moon on a Rainy Night","Kuzushiro",1,0,15,13612,86,0,"169.5.0.70.3.6.38","","One day, just before entering high school, Kindaichi Saki collides with a strange girl of the same year on the way to a piano lesson and grazes her hand, but the musical score she dropped is silently picked up and returned to her by the strange girl. Saki reunites with the impressive girl as a classmate and finds out that her name is Oikawa Kanon and that she is deaf. At school, Saki, who is lonely, tries to understand the sound of Kanon, who keeps a distance from her surroundings due to her disability, and her attitude gradually begins to change.","series/the_moon_on_a_rainy_night","../assets/fd27bf9f4875c45ab8d614f6.webp","Amayo no Tsuki","Dihentikan",2021],["Ikoku Nikki","Yamashita Tomoko",1,1,56,13298,87,0,"3.30.8.97.38.265","","The daily lives of a 15-year-old orphan and her (until now) estranged aunt, the 35-year-old lady novelist she ends up living with, and what happens when two polar opposite worlds awkwardly try to interact.","series/ikoku_nikki","../assets/07b7e7cfcd84b7143b619555.webp","Ikoku Nikki: Diary of a Strange Land","Tamat",2017],["Bright and Cheery Amnesia","Tamamusi",1,1,55,12719,73,0,"14.1.0.11.229.6.20.61.69.16.58","","Mari's girlfriend, Arisa, loses her memories of the past three years, including all memory of their life together. However, it turns out that being crazy in love with someone transcends all realms of possibility.","series/bright_and_cheery_amnesia","../assets/643db4bcce96ee14a2064367.webp","Cheerful Amnesia","Tamat",2016],["There's No Way I Can Have A Lover! *Or Maybe There Is?","Monsieur, Teren Mikami, Takeshima Eku",1,1,9,12441,73,0,"1.6.9.5.0.38.170","","Longing to be a normie, I, Renako Amaori, am finally making my high school debut after working so hard for it. However, due to my lack of communication skills, I have a gloomy aura. And after being in the normie group day in day out, I got so exhausted I said, \"I can't do this anymore!\" I've reached my limit!\n\nDuring that time I accidentally met the top student of our school, perfect in face and figure unrivaled in sword and pen, our school's best high school girl, Mai Odzuka, and we found in each other someone who we could open up to and talk about our own troubles. What a nice friend I made, now I can surely get back on my own feet... is what I thought!\n\n\"It seems that you, even as a girl, have made me fall in love with you.\"\n\n\"...What?!\"\n\nMai suddenly confessed to me.\n\nWait! What about our friendship?!\n\nThus we have feelings we cannot tell each other, friendship or a romantic relationship, we're presenting each other the goods about them and put them into practice to see what kind of relationship works best for us.\n\nCan I succeed, or will my best high school life ...!!\n\n(Translated from the official website by TZdY)\n\nArt/Manga adaptation by Monsieur, original light novel by Mikami Teren, and light novel illustrations by Takeshima Eku\n\nOriginal: https://seiga.nicovideo.jp/comic/47265","series/theres_no_way_i_can_have_a_lover_or_maybe_there_is","../assets/bc4507f55511ebbf87f236a5.webp","There's No Freaking Way I'll be Your Lover! Unless...","Menurut AniList: tamat",2020],["Demi-chan wa Kataritai","Petosu",1,0,29,12405,78,0,"1.92.5.8.103.38","","Succubus, Dullahan and Vampire. They are known as Ajin, or \"demi\"s and are slightly different than the average human. They have lived alongside humans for ages under persecution. However, in recent years, they have become accepted as members of society. This manga follows a high school biology teacher who has a great interest in demis and his interaction with the various demis in his school, each with their own cute problems.","series/demi_chan_wa_kataritai","../assets/cda91d55803ee79b85f3eaf0.webp","Interviews with Monster Girls","Masih berjalan",2014],["Teppu","Oota Moare",1,1,35,12262,75,0,"13.5.89.33","","\"Ishidou Natsuo is a gifted girl who can achieve anything she wants in sports. Because of this she is permanently bored, as there aren't any real challenges to her abilites to make her feel alive. One day she receives an invitation of a merry girl to join her martial arts club. Irritated by her happy expression, Natsuo decides to accept the invitation just as a pretext to beat her up, but she receives a shocking surprise.\" -Animexis","series/teppu","../assets/07663f25310a26f61a3c5230.webp","Teppuu","Tamat",2008]];
const KICKER = "KATALOG MANGA · DYNASTY SCANS · SEASON 6 · CHAPTER LEPAS & DOUJIN 4";
const SCAN_TXT = "";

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
  const shelves = NAV.filter((x) => x.key !== "home");
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>manga terpilih</small></div>
        <div className="bk-stat"><b>{INFO.shelves}</b><small>rak</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.done)}</b><small>selesai</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.wip)}</b><small>berlanjut</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.series)}</b><small>series</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.oneshot)}</b><small>oneshot</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.anth)}</b><small>anthology</small></div>
        <div className="bk-stat"><b>{INFO.sr}</b><small>rentang skor</small></div>
      </div>
      <div className="bk-range">Popularitas AniList {INFO.pr}<br />{SCAN_TXT}</div>
      <div className="bk-sect"><span>Tag terpopuler</span><i /></div>
      <div className="bk-toptags">{INFO.top.map(([t, c], i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t} · {fmtNum(c)}</span>)}</div>
      <div className="bk-sect"><span>Rak manga</span><i /></div>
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
