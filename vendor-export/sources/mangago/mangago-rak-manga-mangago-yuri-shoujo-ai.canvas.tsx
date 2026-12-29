import { Page, Image, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Row: title, authors, done, oneshot, chapters, score, votes, genres, summary (asli), alt, rankY, rankS, cover, url, poprank
type Row = [string, string, number, number, number, number, number, string, string, string, number, number, string, string, number];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Manga Mangago (Yuri & Shoujo Ai)";
const SUMMARY = "Katalog lengkap 4.415 manga Yuri & Shoujo Ai dari Mangago, dibagi ke 4 season dan 32 rak.";
const HEAD = "Rak Manga Mangago (Yuri & Shoujo Ai)";
const SUB = "4.415 manga · oneshot & series · 4 season · 32 rak";
const INFO: { total: number; shelves: number; complete: number; wip: number; one: number; series: number; sr: string; cr: string; scanned: number; top: [string, number][] } | null = {"total":4415,"shelves":32,"complete":2222,"wip":2193,"one":2091,"series":2324,"sr":"2,0–10,0","cr":"0–654","scanned":4447,"top":[["Yuri",2708],["Shoujo Ai",2488],["Romance",1478],["Doujinshi",1074],["School Life",1050],["Comedy",1042],["Drama",935],["One Shot",868],["Slice Of Life",749],["Webtoons",579],["Fantasy",384],["Ecchi",355],["Supernatural",273],["Adult",226],["Smut",221],["Seinen",190]]};
const NAV: Nav[] = [{"key":"home","title":"Rak Manga Mangago (Yuri & Shoujo Ai)","sub":"Beranda katalog","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6554d342-f211-4328-8208-0c2c21b50bd3","current":true},{"key":"s1","title":"Season 1 · Rak 01–08","sub":"#1–#1.104 · 1.104 manga · 8 rak","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4712e60a-bfa9-4f13-9375-cd0d78f5eb3f","current":false},{"key":"s2","title":"Season 2 · Rak 09–16","sub":"#1.105–#2.208 · 1.104 manga · 8 rak","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/2e6aac42-44d6-41ea-a0ea-9f4614ca4f4b","current":false},{"key":"s3","title":"Season 3 · Rak 17–24","sub":"#2.209–#3.312 · 1.104 manga · 8 rak","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/52f5afa1-1c77-4245-8431-9c5de475cb35","current":false},{"key":"s4","title":"Season 4 · Rak 25–32","sub":"#3.313–#4.415 · 1.103 manga · 8 rak","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a20b1cd5-bc55-491d-8831-e95260cb64ce","current":false}];
const TAGS: string[] = ["Comedy","Drama","Romance","School Life","Shoujo Ai","Slice Of Life","Yuri","Webtoons","Smut","Historical","Adult","Adventure","Fantasy","Mature","Josei","Shounen Ai","Shoujo","Action","Psychological","Ecchi","Doujinshi","Seinen","Supernatural","Mystery","Horror","Tragedy","Shounen","Sci-fi","Martial Arts","Harem","One Shot","Gender Bender","Sports","Mecha"];
const ROWS: Row[] = [];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [["Tamen De Gushi","Tan Jiu",0,0,273,9.8,418,"0.1.2.3.4.5.6.7","The funny romantic story of how Qiu Tong and Sun Jing met and fell in love.\nAlso contains insert art of the characters by the mangaka.","她们的故事; Begin With Your Name!; Leur Histoire; SQ - Begin with your name!; Their Story",1,1,"../assets/f19b500b83799cca2ceca070.webp","https://www.mangago.me/read-manga/tamen_di_gushi/",1],["Bad Thinking Diary","Park Do-han",1,0,114,9.1,255,"4.2.1.3.7.8","","배드띵킹 다이어리; Bad Thinking Diary",0,2,"../assets/2b0f354b1180906d7be2ec50.webp","https://www.mangago.me/read-manga/bad_thinking_diary/",2],["Moonlight Garden (Kang Unnie)","Kang Unnie, MissPM",1,0,100,9.5,136,"9.6.7.10","The enchanting flower maidens of Moonlight Garden are coveted by all, as they are known to provide sexual pleasures beyond the imagination. But Dohwa, a young flower maiden who has not yet ?bloomed,? concocts potions in the hopes of escaping her destined fate at the brothel. One night, she is caught stealing ingredients for her potions by Lady Hyewon, the new mistress of the Garden. But it turns out Dohwa isn?t the only one with an agenda. Lady Hyewon harbors a few terrible secrets of her ownOriginal WebcomicOfficial English Translation","",2,0,"../assets/a123baca1db459ae2f5af28c.webp","https://www.mangago.me/read-manga/moonlight_garden_kang_unnie/",3],["Mage & Demon Queen","Color-LES",0,0,241,9.6,802,"11.0.12.2.4.7.6","In a world where Humans and Demons are in constant wars. Human adventurers seek to challenge the demon tower, home of the demons, which boast over a hundred floors, thousands of strong demons and generals. and at the top of towers lair the mightiest demon lord.\nAll adventurers seek to take the demon lord’s head to ends the never ending war and restore peace to mandkind. However, a young mage girl wishes to take her hand and propose her.","Mage and Demon Queen",5,3,"../assets/bd4d63597834bb1d85855518.webp","https://www.mangago.me/read-manga/mage_demon_queen/",4],["What Does The Fox Say?","Tim Gaji, Team Gaji",1,0,137,9.4,847,"10.1.6.7","","",3,0,"../assets/13ff8c3fd97fa4ce57df88f2.webp","https://www.mangago.me/read-manga/what_does_the_fox_say/",5],["The Guy She Was Interested in Wasn't a Guy At All","Arai Sumiko",0,0,217,9.8,329,"6.4.3.2.0","","Kinninaru Hito ga Otoko Jyanakatta; 気になってる人が男じゃなかった; Kininatteru Hito ga Otoko Jyanakatta",7,4,"../assets/cf3b40c2958ee1b29c9afae0.webp","https://www.mangago.me/read-manga/the_guy_she_was_interested_in_wasn_t_a_guy_at_all/",6],["Just Right There","Withyou, Pecanpie",1,0,64,9.4,759,"6.1.8.7.2.10","Min Do Yeon is an art teacher and is happily engaged to her boyfriend when suddenly he broke up with her thru text. Desperately cried to her best friend Bo Kyung, she was asked by her if she's free and they went to a bar. Little did she knew it was a \"Girls Only\" bar and there she got drunk and kissed the girl who will change her life.","",4,0,"../assets/51483448e8b69fe93c4da464.webp","https://www.mangago.me/read-manga/just_right_there/",7],["Ring my Bell","Yeongol",1,0,68,9.6,869,"4.2.5.7.6","Hell yeah! A major publisher wants Mai Sohn to write a webcomic on relationships. But she’s struck with heartbreak as her girlfriend abruptly dumps her. It’s hard writing about relationships without being in one, so she needs to find the inspiration for love — and find it fast. And what’s up with her possibly homophobic neighbor? Why is she cool with Mai one minute and then so awkward and weird to her the next?! Can’t a girl catch a break?","Come to My House! / 우리집에 놀러와!",9,5,"../assets/3d1189f517b43617db2f8400.webp","https://www.mangago.me/read-manga/ring_my_bell/",8],["Sora & Haena!","작불",1,0,91,9.6,187,"4.0.2.3.7.6","Sora Yoon can hardly look a person in the eye without becoming a nervous mess. So how she ended up befriending some girls by lying about having a boyfriend is beyond her! Fortunately, she ran into the boisterous and sociable — albeit dense — Haena Woo at just the right time. Together they make a deal: Haena will help Sora land a boyfriend IF she can help her make it into college! Will they stick true to their agreement... or find they want something more?","소라해나!; Sora & Haena Spin-off: Ah-young & Jae-In?",19,6,"../assets/da5978a9e9520185fc69bbd3.webp","https://www.mangago.me/read-manga/sora_haena/",9],["Lilith 2","Sirius, Baram",0,0,100,8.9,477,"7.6.13.2.8","Jaehee comes across as a shy, hard-working high school teacher. But behind closed doors, she gets her kicks by kneeling at the end of a whip, with her childhood friend Huilin holding the handle. However, when Sulhwa joins the school as a student teacher, secrets and feelings long buried start to surface. Now Jaehee's about to learn just how much pleasure she can pull from pain.\nBack with the same writer and a new artist, “Lilith 2” follows on where “Lilith” left off. So strap in and enjoy the rest of the ride….","Lilith 2 (Sirius); 릴리트 2",6,0,"../assets/4cb911841497004ca1b2ac8f.webp","https://www.mangago.me/read-manga/lilith_2/",10],["Lily (PIKAPI)","Pikapi Comic Team",1,0,654,9.6,223,"4.1.3.6.5.7","","Lily",24,7,"../assets/35e96dc18c9c70274481df19.webp","https://www.mangago.me/read-manga/lily_pikapi/",11],["She is Also Cute Today","Yofox, Guo Site",0,0,131,9.7,857,"0.4.2.3.6","As the top second-year student at Brilliant Minds High, Sadie Cang is surrounded by students who admire her brilliance, yet she lacks a single real friend. Fellow student Lex Qi has long since accepted her own hopeless, \"dead last\" title, along with everyone’s aversion to her seemingly contagious tendency to fail. Although they were both prepared to go through high school in these lonely roles, a silly rumor forced them together. Will an imperfect pairing form the perfect bond they never knew they wanted?","今天的她也是如此可爱 She Is Still Cute Today; My Darling is the Cutest",26,8,"../assets/2e7464f0a567adf985381138.webp","https://www.mangago.me/read-manga/she_is_still_cute_today/",12],["Two Birds in Spring","Minguk23",1,0,66,8.9,390,"10.13.8.14.6.7","Sena's built the perfect life for herself. She a has a caring boyfriend, a job she actually enjoys, and all the comforts she could hope for. But behind her happy facade, she hides a past marred by a past relationship with another woman. Jinri isn't thrilled to be working at an office, much less to be running a department her father set up for her. She's spent years living a carefree live and adding to a long list of casual relationships with men and women. When these two meet, they'll have to re-evaluate their lives as well as the men and women they share it with.","2년 4월",8,0,"../assets/523500239fbc3277474cd5a7.webp","https://www.mangago.me/read-manga/two_birds_in_spring/",13],["Ouji-sama Nante Iranai","Harushion",1,0,205,9.7,273,"6.3.4.7","Orginal webcomic","王子さまなんていらない; Lovely Yuri",31,9,"../assets/ff4e638b343eb6e72aebede2.webp","https://www.mangago.me/read-manga/ouji_sama_nante_iranai/",14],["Mom, I'm gay","Boreum",1,0,40,9.6,794,"1.2.5.15.4","A gay son and a lesbian daughter. Or Jin and Rin are best friends since childhood, and they each have a secret - that they are both gay. Jin lives in a familiar household, while Rin has an overprotective mother who even looks at what she reads. However life turns upside down when both of their households find our about their sexual orientation. How will they survive despite their parents knowing?","내 자식의 사생활",0,10,"../assets/bd84770fd652f387a5f48c64.webp","https://www.mangago.me/read-manga/mom_i_m_gay/",15],["Citrus (saburo Uta)","Saburo Uta",1,0,59,9.1,535,"6","Yuzu Aihara, a fashionable, spontaneous and fun-loving city-girl, transfers to a new neighborhood and high-school after the re-marriage of her mother. More preoccupied with boys and shopping than study, Yuzu struggles to fit in at the conservative girls' school and frequently clashes with the student council—specifically Mei Aihara, the hard-working, beautiful but cold student council president. As it turns out, Mei happens to be Yuzu's new step-sister and Yuzu finds herself having to share a bedroom with a girl she absolutely can't stand.","Citrus (Saburouta)",10,0,"../assets/835648c60dab80862ef441fb.webp","https://www.mangago.me/read-manga/citrus_saburo_uta/",16],["Suimitsutou Ha  Shoujo Ni Kajirareru","Amasaki Iroha",0,0,119,8.9,481,"8.1.2.5.6","Momoka who has become an arasa with zero romance experience. Frustrated by this situation, she discovers the existence of \"lesbian sex\" while searching for an online encounter. Momoka decides to use it, but she is attracted to her by having sex with a lesbian sex girl \"Riko\" who appeared at the meeting place, but she has a secret ...?","水蜜桃は少女にかじられる",11,0,"../assets/ac647d4109dacaff0b3b3fc2.webp","https://www.mangago.me/read-manga/suimitsutou_ha_shoujo_ni_kajirareru/",17],["The Love Doctor","Chamsae, Bansook",1,0,86,9.3,256,"0.1.2.3.4.7","From Lezhin:\nJung Erae has no clue about relationships and men to the point where she drives every man away. Desperate, she seeks help and ends up contacting a love doctor, Cha Yoon. Strangely enough, Erae starts developing newfound feelings for this so-called doctor.\nOriginal Webcomic\nOfficial English Translation","이성연애박사; Master of Love",0,11,"../assets/c7fa76ec31e920e4612de0af.webp","https://www.mangago.me/read-manga/the_love_doctor/",18],["Bai Lijin Among Mortals","Viva, Julys",0,0,267,9.6,301,"16.7.0.12.2.4.5.6","Bai Lijin, a fairy who was living in heaven, eating and drinking without a care, broke her Majesty’s colourful, stained-glass plate at her birthday and got banished to the mortal realm. Now she has to begin her adventures in the mortal realm with all of her spiritual powers gone! In order to survive, the former fairy has to deliver take-out....\nAn endearingly silly fairy, a gentle restaurant manager, a reserved top student and a hard to resist two-faced girl, let the story of their beautiful friendship and youthful days begin!","Bai Lijin in the mortal realm; Mortal Bai lijin; Ren jian bai li jin; 人间百里锦",36,12,"../assets/14ff92810a536e009839f765.webp","https://www.mangago.me/read-manga/bai_lijin_among_mortals/",19],["Pulse (ratana Satis)","Ratana Satis",1,0,72,9.6,774,"1.13.2.6.7.10.8","Mel, a renowned heart surgeon, lives a carefree life with sex being a tool for joy rather than a show of affection. Then she meets someone that turns her view of love and life upside down. This story is about two people that meet with minimal expectations but soon become enthralled in a relationship that changes everything about themselves.\nWinner of Lezhin's 2nd World Comic Contest. Webcomic by Thai artist, originally released by Lezhin in English.\nOriginal Webtoon","펄스 Pulse",12,0,"../assets/a0376c0abf77a96c13dc829c.webp","https://www.mangago.me/read-manga/pulse_ratana_satis/",20],["Show Me Your Bust","Team Gaji",0,0,58,9.1,551,"6.4.2.5.1","University student Kang Ji-ho, accidentally saw Seon Woo-hui's breasts at a drinking party, and avoids her because she couldn't resist the desire to see them again.\n\"Just give it to me straight. Why are you avoiding me?\"\n“…If I tell you straight up, won’t you get angry?”\n\"No. If you don't tell me, I'll kill you.\"\nI-I mean...\n“When I look at you… I keep wanting to see your boobs…”\nAt first, she thought it was a joke. But when she realized it wasn’t, Woo-hui decided to pull a mean prank.\n\"Shall I show you my boobs?\"\n“…Do you want to touch it?”","쇼 미 유어 바스트; Sho Mi Yueo Baseuteu; Show Me Your Bust; Dévoile Moi Ton Buste",37,13,"../assets/de0555c4391a65e6dbb881b0.webp","https://www.mangago.me/read-manga/show_me_your_bust/",21],["Miss Angel and Miss Devil","MAEU Malgeum",0,0,367,9.7,277,"0.12.6.7","The story of angels who don't behave like angels and devils who are kinder than them. A new romance begins!Original Webcomic","천사씨와 악마님",13,0,"../assets/14634f8f7cc026ebbebd35f1.webp","https://www.mangago.me/read-manga/miss_angel_and_miss_devil/",22],["On A Leash","Aji",1,0,166,9.5,571,"17.1.6.7","From Lezhin:\nTensions run high on the battlefield as soldiers fight through death. Bombs rain from the sky and bullets pepper the ground. In battle, beasts screech through the sky and tear through the earth. After the smoke clears, the soldiers return to their human forms weary from battle and numbed by death. But amid the explosions and chaos, a spark of passion ignites. Time will tell whether it can survive the horrors of war, or if it will succumb to it.","온 어 리시",14,0,"../assets/fca13777030e2579faf7e40d.webp","https://www.mangago.me/read-manga/on_a_leash/",23],["Getting to Know Grace","Hilde, Mokma",1,0,47,9.6,526,"7.4.1.9.18","Andrew is the only daughter of the famous Grace family. She also has an incurable disease. Due to her family's high status in society, Andrew grew up with no friends save for her maid, Herta, whom she has become intensely infatuated with. Little does she know, her family is responsible for ruining Herta's life. Can Andrew break the hierarchy and be with her? Or will Herta end her suffering first...","Taming Grace; 그레이스 길들이기",0,14,"../assets/a45354ce573387e1ebb77f01.webp","https://www.mangago.me/read-manga/getting_to_know_grace/",24],["HEN","Oku Hiroya",1,0,57,6.4,341,"10.1.19.2.3.4.6","Plot: Despite the title, Hen is NOT Hentai. It does have sex, strong language, yuri, and other elements that might make you think \"Hentai\".\nChizuru Yoshida is not your typical high schooler and she's all too aware of it! She has a talent with getting what she wants from her male lovers and often comes across as cold and manipulative...\nIn truth, despite her experiences with guys, she has never been in love. That's until the fateful arrival of newly-trasferred student, Azumi Yamada, at her school. It was love at first sight for Chizuru--indeed an unexpected turn of events for the story's vixen!\nNot only was she in love but with all things another girl. Chizuru goes through a brief stage of anger and denial and tries to convince herself that she couldn't possibly be attracted to such a simple-looking, shy, and naive girl! To her despair she finds herself constantly thinking of Azumi, so she finally resolves to become friends with her, but it's not too long when she starts to push things along with Azumi...","Hen: Strange Love Strange Love (OKU Hiroya)",41,15,"../assets/9c739b5b81e43af2c8841e78.webp","https://www.mangago.me/read-manga/hen/",25]];
const KICKER = "KATALOG MANGA · MANGAGO · YURI & SHOUJO AI";
const TOC_HEAD: string = "Season";
const TOC_KEYS: string[] = ["s1","s2","s3","s4"];
const BACK: Nav[] = [];
const HELP_TXT: string = "";
const SCAN_TXT = "Semua judul dari daftar genre Yuri dan Shoujo Ai di Mangago, diurutkan menurut jumlah dilihat (paling populer), digabung tanpa judul dobel (2.723 judul Yuri + 2.507 judul Shoujo Ai, 783 di antaranya ada di kedua genre). Oneshot maupun series, selesai maupun berlanjut, semuanya ikut. 32 judul yang ternyata BL/yaoi, shounen-ai, atau bukan cerita GL dikeluarkan. Skor adalah nilai pembaca Mangago (skala 10).";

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
  const shelves = NAV.filter((x) => TOC_KEYS.includes(x.key));
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>manga terpilih</small></div>
        <div className="bk-stat"><b>{INFO.shelves}</b><small>rak · 4 season</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.complete)}</b><small>selesai</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.wip)}</b><small>berlanjut</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.one)}</b><small>oneshot</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.series)}</b><small>series</small></div>
      </div>
      <div className="bk-range">Skor {INFO.sr} · chapter {INFO.cr}<br />{SCAN_TXT}</div>
      <div className="bk-sect"><span>Genre terbanyak</span><i /></div>
      <div className="bk-toptags">{INFO.top.map(([t, c], i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t} · {fmtNum(c)}</span>)}</div>
      {BACK.length ? <div className="bk-toc" style={{ marginBottom: 10 }}>{BACK.map((x) => <a key={x.key} href={x.url} target="_top"><span className="bk-tocn" style={{ background: BLUE_D }}>{x.title}</span><small>{x.sub}</small></a>)}</div> : null}
      <div className="bk-sect"><span>{TOC_HEAD}</span><i /></div>
      <div className="bk-toc">
        {shelves.map((x, i) => x.url
          ? <a key={x.key} href={x.url} target="_top"><span className="bk-tocn" style={{ background: i % 2 ? PINK : BLUE }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? PINK : BLUE }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-help">
        {HELP_TXT ? HELP_TXT : <><b>Cara pakai:</b> buka salah satu rak, lalu gulir ke bawah. Buku berikutnya muncul sendiri. Ketuk sampul untuk melihat sinopsis dalam bahasa aslinya, genre, penulis, status, jumlah chapter, skor, dan tombol <i>Buka di Mangago ↗</i>. Di tiap rak ada pencarian, filter status (Selesai/Berlanjut), filter jenis (Oneshot/Series), dan pilihan urutan.</>}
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
