import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

// Book: [id, rank, title, author, year, pages, cover, desc, srcs [[name,url]], access, grAvg, grCount, genre]
type Src = [string, string];
type Book = [number, number, string, string, number, number, string, string, Src[], string, number, number, string];
type Nav = { key: string; title: string; url: string; current: boolean };

const KIND: string = "home";
const TITLE = "Buku Populer · Rak Buku Best Seller & Populer";
const SUMMARY = "Katalog 528 buku best seller dan populer dari Archive.org, Open Library, Project Gutenberg, dan Standard Ebooks, dibagi ke 6 genre tanpa judul dobel.";
const KICKER = "BUKU BEST SELLER & POPULER · 6 GENRE";
const SUB = "528 buku populer · Archive.org + Open Library + Project Gutenberg + Standard Ebooks · sampul asli bila ada · daftar 24 Terpopuler";
const NAV: Nav[] = [{"key":"home","title":"Beranda","url":"6b5d2016-7273-445b-b7a4-9fa55072c676","current":true},{"key":"trading","title":"Trading & Investasi","url":"cd2f5e7c-538a-40fe-bd4e-08ea0d152bcd","current":false},{"key":"bisnis","title":"Bisnis & Keuangan Pribadi","url":"b99bf7f2-b290-4dbe-b2a1-a14d11d7793d","current":false},{"key":"psikologi","title":"Psikologi & Pengembangan Diri","url":"c7f1831d-6d73-4228-a64e-368721e8bc71","current":false},{"key":"sejarah","title":"Sejarah","url":"320044a6-7d17-41ed-a41a-5b7b95d16983","current":false},{"key":"sains","title":"Sains","url":"fa70721f-05e3-45bc-a15b-622d364d20be","current":false},{"key":"fiksi","title":"Fiksi Klasik","url":"d0819c03-662d-4a7f-95c0-efbeafa66857","current":false}];
const SHELVES: { title: string; sub: string; url: string; n: number }[] = [{"title":"Trading & Investasi","sub":"95 buku populer · sampul asli bila ada · daftar 20 Terpopuler","url":"cd2f5e7c-538a-40fe-bd4e-08ea0d152bcd","n":95},{"title":"Bisnis & Keuangan Pribadi","sub":"95 buku populer · sampul asli bila ada · daftar 20 Terpopuler","url":"b99bf7f2-b290-4dbe-b2a1-a14d11d7793d","n":95},{"title":"Psikologi & Pengembangan Diri","sub":"94 buku populer · sampul asli bila ada · daftar 20 Terpopuler","url":"c7f1831d-6d73-4228-a64e-368721e8bc71","n":94},{"title":"Sejarah","sub":"68 buku populer · sampul asli bila ada · daftar 20 Terpopuler","url":"320044a6-7d17-41ed-a41a-5b7b95d16983","n":68},{"title":"Sains","sub":"76 buku populer · sampul asli bila ada · daftar 20 Terpopuler","url":"fa70721f-05e3-45bc-a15b-622d364d20be","n":76},{"title":"Fiksi Klasik","sub":"100 buku populer · sampul asli bila ada · daftar 20 Terpopuler","url":"d0819c03-662d-4a7f-95c0-efbeafa66857","n":100}];
const STATS: { total: number; covers: number; free: number; borrow: number; genres: number; src: [string, number][] } = {"total":528,"covers":528,"free":183,"borrow":345,"genres":6,"src":[["Archive.org",506],["Open Library",474],["Project Gutenberg",102],["Standard Ebooks",79]]};
const BOOKS: Book[] = [];
const TOP: Book[] = [[429,1,"Pride and Prejudice","Jane Austen",1813,446,"../assets/caaa4ee0e5d2c06c4fd6d3f0.webp","Pride and Prejudice is an 1813 novel of manners written by Jane Austen. The novel follows the character development of Elizabeth Bennet, the dynamic protagonist of the book who learns about the repercussions of hasty judgments and comes to appreciate the difference between superficial goodness and actual goodness. Mr. Bennet, owner of the Longbourn estate in Hertfordshire, has five daughters, but his property is entailed and can only be passed to a male heir. His wife also lacks an inheritance, so his family faces becoming very poor upon his death.",[["Archive.org","https://archive.org/details/prideandprejudic42671gut"],["Open Library","https://openlibrary.org/works/OL66554W"],["Project Gutenberg","https://www.gutenberg.org/ebooks/1342"],["Standard Ebooks","https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice"]],"free",4.3,5083798,"Fiksi Klasik"],[430,2,"The Great Gatsby","F. Scott Fitzgerald",1920,431,"../assets/f2c993efddae6e2fffd3f4a0.webp","Here is a novel, glamorous, ironical, compassionate – a marvelous fusion into unity of the curious incongruities of the life of the period – which reveals a hero like no other – one who could live at no other time and in no other place. But he will live as a character, we surmise, as long as the memory of any reader lasts. \"There was something gorgeous about him, some heightened sensitivity to the promises of life....",[["Archive.org","https://archive.org/details/the-great-gatsby_202101"],["Open Library","https://openlibrary.org/works/OL468431W"],["Project Gutenberg","https://www.gutenberg.org/ebooks/64317"],["Standard Ebooks","https://standardebooks.org/ebooks/f-scott-fitzgerald/the-great-gatsby"]],"free",3.92,6217714,"Fiksi Klasik"],[431,3,"The Picture of Dorian Gray","Oscar Wilde",1890,1421,"../assets/9faf0ae424db1167c6f567b7.webp","**The Picture of Dorian Gray** is a philosophical novel by Irish writer Oscar Wilde. A shorter novella-length version was published in the July 1890 issue of the American periodical *Lippincott’s Monthly Magazine*. The novel-length version was published in April 1891. (Source: [Wikipedia](https://en.wikipedia.org/wiki/The_Picture_of_Dorian_Gray))",[["Archive.org","https://archive.org/details/pictureofdoriang1906wild"],["Open Library","https://openlibrary.org/works/OL8193416W"],["Project Gutenberg","https://www.gutenberg.org/ebooks/174"],["Standard Ebooks","https://standardebooks.org/ebooks/oscar-wilde/the-picture-of-dorian-gray"]],"free",4.13,2053809,"Fiksi Klasik"],[285,4,"The Art of War","Sun Tzu",1900,40,"../assets/20251cd00213d25879c72f95.webp","The Art of War is an ancient Chinese military treatise dating from the Late Spring and Autumn Period. The work, which is attributed to the ancient Chinese military strategist Sun Tzu",[["Archive.org","https://archive.org/details/TheArtOfWarBySunTzu"],["Open Library","https://openlibrary.org/works/OL244537W"],["Project Gutenberg","https://www.gutenberg.org/ebooks/132"],["Standard Ebooks","https://standardebooks.org/ebooks/sun-tzu/the-art-of-war/lionel-giles"]],"free",3.94,607708,"Sejarah"],[432,5,"The Secret Garden","Frances Hodgson Burnett",1911,0,"../assets/b48233f51b786810d08852ce.webp","The story of Mary, a young child who is sent to live with her shut-in uncle who holds the key to a secret that he has kept locked away for years. Suggested Reading Level: UP (Upper Primary)",[["Archive.org","https://archive.org/details/TheSecretGarden_201303"],["Open Library","https://openlibrary.org/works/OL69612W"],["Project Gutenberg","https://www.gutenberg.org/ebooks/113"],["Standard Ebooks","https://standardebooks.org/ebooks/frances-hodgson-burnett/the-secret-garden"]],"free",4.17,1352136,"Fiksi Klasik"],[191,6,"Meditations","Marcus Aurelius",1626,1061,"../assets/5072e710c866ccfe2c513de6.webp","Meditations is a collection of personal reflections and notes by the Roman Emperor Marcus Aurelius (reigned 161 to 180 AD), offering a profound look into the philosophy of Stoicism. It was never intended for publication, making it a raw and intimate self-help manual for the emperor during his campaigns and rule. The central theme revolves around living a good, rational, and virtuous life in harmony with nature and the cosmos.",[["Archive.org","https://archive.org/details/marcusaureliusan00marcrich"],["Open Library","https://openlibrary.org/works/OL1317211W"],["Project Gutenberg","https://www.gutenberg.org/ebooks/2680"],["Standard Ebooks","https://standardebooks.org/ebooks/marcus-aurelius/meditations/george-long"]],"free",4.27,393788,"Psikologi & Pengembangan Diri"],[194,7,"The Subtle Art of Not Giving a F*ck","Mark Manson",2016,224,"../assets/7d889131903760db63bc206e.webp","This breakout, mega bestseller is the self-help book for people who hate self-help. It’s as much a pat on the back as a slap in the face. It’s the first truly no BS guide to flourishing in a crazy, crazy world—a truly counterintuitive approach to living a good life.",[["Archive.org","https://archive.org/details/sutilartedeligar0000mark"],["Open Library","https://openlibrary.org/works/OL17590212W"]],"borrow",3.85,1511614,"Psikologi & Pengembangan Diri"],[96,8,"Rich Dad, Poor Dad","Robert T. Kiyosaki, Sharon L. Lechter",1997,207,"../assets/a8d0ae575f4b3a1dd4d6f300.webp","250 p. : 18 cm Taking to heart the message that the poor and middle class work for money, but the rich have money work for them, the author lays out a financial philosophy based on the principle that income-generating assets always provide healthier bottom-line results Previously published by Plata Publishing in 2011. First edition originally published in 1997 The rich don't work for money -- Why teach financial literacy?",[["Archive.org","https://archive.org/details/richdadpoordadwh0000kiyo_t8n6"],["Open Library","https://openlibrary.org/works/OL2010879W"]],"borrow",4.08,775108,"Bisnis & Keuangan Pribadi"],[286,9,"Sapiens","Yuval Noah Harari",2011,491,"../assets/25036eae4ed4957c1744a959.webp","From a renowned historian comes a groundbreaking narrative of humanity’s creation and evolution—a #1 international bestseller—that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be “human.” One hundred thousand years ago, at least six different species of humans inhabited Earth. Yet today there is only one—homo sapiens. What happened to the others? And what may happen to us? Most books about the history of humanity pursue either a historical or a biological approach, but Dr.",[["Archive.org","https://archive.org/details/sapiens-a-brief-history-of-humankind_202311"],["Open Library","https://openlibrary.org/works/OL17075811W"]],"free",4.32,1351051,"Sejarah"],[97,10,"Think and Grow Rich","Napoleon Hill",1937,320,"../assets/4d7c3437a56d23efab53e9f8.webp","Napoleon Hill's quintessential volume _Think and grow rich_, the all-time bestseller in the field of professional success, outlines the laws of success and sets the standard of today's motivational thinking.",[["Archive.org","https://archive.org/details/thinkgrowrichthe00hill"],["Open Library","https://openlibrary.org/works/OL527464W"]],"borrow",4.16,400674,"Bisnis & Keuangan Pribadi"],[98,11,"The Psychology of Money","Morgan Housel",2000,224,"../assets/c11bde450ac299334562e92a.webp","1 online resource (xiv, 258 pages) : In a diverse investing climate, investment managers are always hunting for the winning strategy. Financial analyst Jim Ware draws on both Jungian psychology and substantial business experience to offer an alternative to flavor-of-the-day strategizing. In this eye-opening book, he shows how knowing one's 'investment personality type' can provide a fuller understanding of how an investor should approach and react to the intricacies of the market Includes index Print version record The Psychology of Money; Contents; CHAPTER 1 Investment Masters: The Quintet; C…",[["Archive.org","https://archive.org/details/psychologyofmone0000ware"],["Open Library","https://openlibrary.org/works/OL21640039W"]],"borrow",4.26,379910,"Bisnis & Keuangan Pribadi"],[192,12,"The Secret","Rhonda Byrne",2000,198,"../assets/9c4638a5384e5a03d1343627.webp","xv, 198 pages ; 19 cm Argues that The Secret, a way of thinking, has been found in oral traditions throughout history and that by understanding it and using it in every aspect of life, money, health, and happiness will follow Fragments of a Great Secret have been found in the oral traditions, in literature, in religions and philosophies throughout the centuries. For the first time, all the pieces of The Secret come together in an incredible revelation that will be life-transforming for all who experience it.",[["Archive.org","https://archive.org/details/secret0000byrn_j4r8"],["Open Library","https://openlibrary.org/works/OL15839737W"]],"borrow",3.74,551869,"Psikologi & Pengembangan Diri"],[193,13,"The Four Agreements","Don Miguel Ruiz",1997,144,"../assets/3ae2e6754502c79cc185b8b5.webp","In The Four Agreements, don Miguel Ruiz reveals the source of self-limiting beliefs that rob us of joy and create needless suffering. Based on ancient Toltec wisdom, The Four Agreements offer a powerful code of conduct that can rapidly transform our lives to a new experience of freedom, true happiness, and love.",[["Archive.org","https://archive.org/details/fouragreementspr0000ruiz"],["Open Library","https://openlibrary.org/works/OL27203W"]],"borrow",4.19,561016,"Psikologi & Pengembangan Diri"],[353,14,"A Brief History of Time","Stephen Hawking",1988,240,"../assets/17780a659c2024058f49646e.webp","Stephen Hawking's ‘A Brief History of Time* has become an international publishing phenomenon. Translated into thirty languages, it has sold over ten million copies worldwide and lives on as a science book that continues to captivate and inspire new readers each year. When it was first published in 1988 the ideas discussed in it were at the cutting edge of what was then known about the universe. In the intervening twenty years there have been extraordinary advances in the technology of observing both the micro- and macro-cosmic world.",[["Archive.org","https://archive.org/details/historiadeltiemp0000hawk_d3p7"],["Open Library","https://openlibrary.org/works/OL1892617W"]],"borrow",4.21,497874,"Sains"],[99,15,"The Richest Man in Babylon","George S. Clason",1926,160,"../assets/34dfb6c23e9eb38ce54db2fb.webp","To bring your dreams and desires to fulfillment, you must be successful with money. This book shows you how to amass personal wealth by sharing the secrets of the ancient Babylonians, who were the first to discover the universal laws of prosperity. Hailed as the greatest of all inspirational works on the subject of thrift, financial planning, and personal wealth, The Richest Man in Babylon is a timeless classic that holds the key to all you desire and everything you wish to accomplish. Through entertaining stories about the herdsmen, merchants, and tradesmen of ancient Babylon, George S.",[["Archive.org","https://archive.org/details/richestmaninbaby00geor"],["Open Library","https://openlibrary.org/works/OL8165007W"]],"free",4.22,257478,"Bisnis & Keuangan Pribadi"],[354,16,"A short history of nearly everything","Bill Bryson",2003,640,"../assets/1916c6d6968b44b99934e14f.webp","A Short History of Nearly Everything by American author Bill Bryson is a popular science book that explains some areas of science, using easily accessible language that appeals more so to the general public than many other books dedicated to the subject. It was one of the bestselling popular science books of 2005 in the United Kingdom, selling over 300,000 copies. A Short History deviates from Bryson's popular travel book genre, instead describing general sciences such as chemistry, paleontology, astronomy, and particle physics.",[["Archive.org","https://archive.org/details/eenkleinegeschie0000brys_g9o1"],["Open Library","https://openlibrary.org/works/OL74128W"]],"borrow",4.21,440597,"Sains"],[2,17,"The Intelligent Investor","Benjamin Graham",1949,294,"../assets/636975e52bfe9fc511295238.webp","This classic text is annotated to update Graham's timeless wisdom for today's market conditions... The greatest investment advisor of the twentieth century, Benjamin Graham, taught and inspired people worldwide. Graham's philosophy of \"value investing\" -- which shields investors from substantial error and teaches them to develop long-term strategies -- has made *The Intelligent Investor* the stock market bible ever since its original publication in 1949. Over the years, market developments have proven the wisdom of Graham's strategies.",[["Archive.org","https://archive.org/details/kenmeinarutoshik0000unse"],["Open Library","https://openlibrary.org/works/OL273184W"]],"borrow",4.23,159823,"Trading & Investasi"],[288,18,"Guns, Germs, and Steel","Jared Diamond",1997,600,"../assets/f2e9a57ff4cbf7793172d43b.webp","An epic detective story that offers a gripping expose on why the world is so unequal. Professor Jared Diamond traveled the globe for over 30 years trying to answer this question.",[["Archive.org","https://archive.org/details/armasgermenesyac0000jare"],["Open Library","https://openlibrary.org/works/OL276558W"]],"borrow",4.04,478429,"Sejarah"],[355,19,"The Origin of Species","Charles Darwin",0,0,"../assets/ffb2c02692eeee8065cbb5fb.webp","",[["Project Gutenberg","https://www.gutenberg.org/ebooks/2009"],["Standard Ebooks","https://standardebooks.org/ebooks/charles-darwin/the-origin-of-species"]],"free",4.01,125583,"Sains"],[3,20,"One Up On Wall Street","Peter Lynch, John Rothchild",1989,96,"../assets/82563f4f1c29f2071852c015.webp","The manager of a top investment fund discusses how individuals can make a killing in the market through research and investment techniques that confound conventional market wisdom.",[["Archive.org","https://archive.org/details/peter-lynch-one-up-on-wall-street"],["Open Library","https://openlibrary.org/works/OL2841891W"]],"free",4.29,42647,"Trading & Investasi"],[287,21,"History of the Peloponnesian War","Thucydides",0,0,"../assets/98dd57276c72586309d6cfb5.webp","",[["Project Gutenberg","https://www.gutenberg.org/ebooks/7142"],["Standard Ebooks","https://standardebooks.org/ebooks/thucydides/history-of-the-peloponnesian-war/richard-crawley"]],"free",3.95,41959,"Sejarah"],[1,22,"Trading in the zone","Mark Douglas",2000,240,"../assets/851e9647af37cf33ebc746bf.webp","Maximizing the trader’s state of mind is the key to successful results. Conflicts, contradictions and paradoxes in thinking can spell disaster for even a highly motivated, astute and well grounded trader. Mark Douglas, a trader, personal trading coach, and industry consultant since 1982, sends the message that \"thinking strategy\" will profoundly influence a trader’s success rate.",[["Archive.org","https://archive.org/details/trading-in-the-zone-mark-douglas"],["Open Library","https://openlibrary.org/works/OL4461578W"]],"free",4.31,10697,"Trading & Investasi"],[4,23,"A Random Walk Down Wall Street","Burton Gordon Malkiel",1973,432,"../assets/04d5d8ff3f2ca60caf19ad16.webp","Using the dot-com crash as an object lesson in how not to manage your portfolio, this is an informative guide to navigating the turbulence of the market and managing investments with confidence. With its life-cycle guide to investing, this book matches the needs of investors at any age bracket.",[["Archive.org","https://archive.org/details/randomwalkdownwa0000malk"],["Open Library","https://openlibrary.org/works/OL2000283W"]],"borrow",4.14,42527,"Trading & Investasi"],[356,24,"On growth and form","D'Arcy Wentworth Thompson",1917,1116,"../assets/d654be8c750453738d80a3df.webp","Why do living things and physical phenomena take the forms they do? Analyzing the mathematical and physical aspects of biological processes, this historic work, first published in 1917, has become renowned as well for the poetry of is descriptions.",[["Archive.org","https://archive.org/details/ongrowthform00thom"],["Open Library","https://openlibrary.org/works/OL1549602W"],["Project Gutenberg","https://www.gutenberg.org/ebooks/55264"]],"free",0,0,"Sains"]];

const INK = "#1f3b3a";
const PAPER = "#fffdfc";
const TEAL = "#0f9d94";
const TEAL_D = "#0b6f6a";
const CORAL = "#ff7a6b";
const CORAL_D = "#e2554a";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans SC', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";

const SRC_COLOR: Record<string, string> = { "Archive.org": "#2b2b2b", "Open Library": "#b06a2c", "Project Gutenberg": "#3b5bdb", "Standard Ebooks": "#7c6bd6" };
const ACC: Record<string, string> = { free: "Baca/Unduh Gratis", borrow: "Pinjam (perlu akun)" };
const YEARS: [string, string][] = [["all", "Semua tahun"], ["old", "Sebelum 1900"], ["mid", "1900–1979"], ["new", "1980 ke atas"], ["unk", "Tahun tidak diketahui"]];

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function yearBand(y: number): string {
  if (!y) return "unk";
  if (y < 1900) return "old";
  if (y < 1980) return "mid";
  return "new";
}
function rating(b: Book): string {
  if (!b[11]) return "";
  return "★ " + b[10].toFixed(2).replace(".", ",") + " · " + fmtNum(b[11]) + " rating Goodreads";
}

function CoverImg({ b, big }: { b: Book; big?: boolean }) {
  if (!b[6]) return null;
  return (
    <div className={"bp-cover" + (big ? " big" : "")} style={{ position: "relative" }}>
      <img src={b[6]} alt={"Sampul " + b[2]} loading="lazy" width={120} height={180} className="bp-cimg" />
      <span className="bp-rankno">#{b[1]}</span>
    </div>
  );
}

function Chips({ b, genre }: { b: Book; genre?: boolean }) {
  return (
    <div className="bp-srcs">
      {genre ? <span className="bp-src" style={{ borderColor: CORAL, color: CORAL_D }}>{b[12]}</span> : null}
      {b[8].map((s, i) => <span key={i} className="bp-src" style={{ borderColor: SRC_COLOR[s[0]] || TEAL, color: SRC_COLOR[s[0]] || TEAL_D }}>{s[0]}</span>)}
      <span className={"bp-acc " + b[9]}>{ACC[b[9]] || "Katalog"}</span>
    </div>
  );
}

function Detail({ b, onClose, dref, genre }: { b: Book; onClose: () => void; dref: (el: HTMLDivElement | null) => void; genre?: boolean }) {
  useEffect(() => {
    const f = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose]);
  return (
    <div ref={dref} className="bp-detail" role="region" aria-label={"Detail " + b[2]}>
      <div className="bp-dhead">
        <span className="bp-dlbl">Detail · Peringkat #{b[1]}{genre ? " · " + b[12] : ""}</span>
        <button type="button" className="bp-close" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
      </div>
      <div className={"bp-dtop" + (b[6] ? "" : " noimg")}>
        {b[6] ? <div className="bp-dcover"><CoverImg b={b} big /></div> : null}
        <div className="bp-dinfo">
          <div className="bp-dti">{b[2]}</div>
          {b[3] ? <div className="bp-dmeta"><b>Penulis:</b> {b[3]}</div> : null}
          {b[4] ? <div className="bp-dmeta"><b>Tahun terbit pertama:</b> {b[4]}</div> : null}
          {b[5] ? <div className="bp-dmeta"><b>Jumlah halaman:</b> {fmtNum(b[5])}</div> : null}
          {b[11] ? <div className="bp-dmeta"><b>Goodreads:</b> {rating(b)}</div> : null}
          <div className="bp-dmeta"><b>Akses:</b> {ACC[b[9]] || "Katalog"}</div>
          <Chips b={b} genre={genre} />
        </div>
      </div>
      {b[7] ? (
        <div className="bp-syn">
          <div className="bp-lbl">Deskripsi (teks asli)</div>
          <p>{b[7]}</p>
        </div>
      ) : null}
      <div className="bp-links">
        <div className="bp-lbl">Link sumber</div>
        {b[8].map((s, i) => (
          <a key={i} className="bp-link" href={s[1]} target="_blank" rel="noopener noreferrer">
            <span className="bp-lname" style={{ color: SRC_COLOR[s[0]] || TEAL_D }}>{s[0]}</span>
            <span className="bp-lmet">Buka halaman buku</span>
            <span className="bp-lgo">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function BookTile({ b, onOpen, active, genre }: { b: Book; onOpen: (b: Book) => void; active?: boolean; genre?: boolean }) {
  return (
    <button type="button" className={"bp-tile" + (active ? " on" : "") + (b[6] ? "" : " noimg")} onClick={() => onOpen(b)} aria-expanded={!!active} aria-label={(active ? "Tutup detail " : "Lihat detail ") + b[2]}>
      {b[6] ? <CoverImg b={b} /> : <div className="bp-noimg-rank">#{b[1]}</div>}
      <div className="bp-ti">{b[2]}</div>
      {b[3] ? <div className="bp-au">{b[3]}</div> : null}
      <div className="bp-au">{[b[4] ? String(b[4]) : "", b[11] ? "★ " + b[10].toFixed(1).replace(".", ",") : ""].filter(Boolean).join(" · ")}</div>
      <Chips b={b} genre={genre} />
    </button>
  );
}

function Grid({ items, genre }: { items: Book[]; genre?: boolean }) {
  const [sel, setSel] = useState<number | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const measure = () => {
      const el = shelfRef.current;
      if (!el) return;
      try {
        const t = getComputedStyle(el).gridTemplateColumns || "";
        const n = t.split(" ").filter((x) => x && x !== "none").length;
        if (n > 0) setCols(n);
      } catch { /* keep */ }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items.length > 0]);
  useEffect(() => {
    if (sel == null) return;
    const el = detailRef.current;
    if (!el) return;
    try { if (typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" }); } catch { /* ignore */ }
  }, [sel]);
  const toggle = (b: Book) => setSel((c) => (c === b[0] ? null : b[0]));
  return (
    <div ref={shelfRef} className="bp-shelf">
      {items.map((b, i) => {
        const endRow = (i + 1) % cols === 0 || i === items.length - 1;
        const rowStart = i - (i % cols);
        const chosen = endRow ? items.slice(rowStart, i + 1).find((x) => x[0] === sel) : undefined;
        return [
          <BookTile key={"t" + b[0]} b={b} onOpen={toggle} active={b[0] === sel} genre={genre} />,
          chosen ? <Detail key={"d" + chosen[0]} b={chosen} onClose={() => setSel(null)} dref={(el: HTMLDivElement | null) => { detailRef.current = el; }} genre={genre} /> : null,
        ];
      })}
    </div>
  );
}

function TopList({ genre }: { genre?: boolean }) {
  return (
    <section className="bp-top">
      <h2 className="bp-h2">{TOP.length} Terpopuler</h2>
      <p className="bp-note">Ketuk buku untuk melihat detail, deskripsi asli, dan link sumbernya.</p>
      <Grid items={TOP} genre={genre} />
    </section>
  );
}

function NavBar() {
  return (
    <nav className="bp-nav" aria-label="Navigasi rak">
      {NAV.map((x) => x.current
        ? <span key={x.key} className="bp-navitem cur">{x.title}</span>
        : <a key={x.key} className="bp-navitem" href={x.url} target="_top">{x.title}</a>)}
    </nav>
  );
}

function Catalog() {
  const [q, setQ] = useState("");
  const [src, setSrc] = useState("all");
  const [acc, setAcc] = useState("all");
  const [yr, setYr] = useState("all");
  const srcs = ["Archive.org", "Open Library", "Project Gutenberg", "Standard Ebooks"].filter((s) => BOOKS.some((b) => b[8].some((x) => x[0] === s)));
  const list = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return BOOKS.filter((b) => (!qq || (b[2] + " " + b[3]).toLowerCase().includes(qq))
      && (src === "all" || b[8].some((x) => x[0] === src))
      && (acc === "all" || b[9] === acc)
      && (yr === "all" || yearBand(b[4]) === yr));
  }, [q, src, acc, yr]);
  return (
    <>
      <div className="bp-tools">
        <input className="bp-search" type="search" value={q} placeholder="Cari judul atau penulis…" aria-label="Cari buku" onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
        <div className="bp-filters">
          <button type="button" className={"bp-fbtn" + (src === "all" ? " on" : "")} onClick={() => setSrc("all")}>Semua sumber</button>
          {srcs.map((s) => <button key={s} type="button" className={"bp-fbtn" + (src === s ? " on" : "")} onClick={() => setSrc(s)}>{s}</button>)}
        </div>
        <div className="bp-filters">
          <button type="button" className={"bp-fbtn" + (acc === "all" ? " on" : "")} onClick={() => setAcc("all")}>Semua akses</button>
          <button type="button" className={"bp-fbtn" + (acc === "free" ? " on" : "")} onClick={() => setAcc("free")}>Baca/Unduh Gratis</button>
          <button type="button" className={"bp-fbtn" + (acc === "borrow" ? " on" : "")} onClick={() => setAcc("borrow")}>Pinjam (perlu akun)</button>
        </div>
        <div className="bp-filters">
          {YEARS.map(([k, l]) => <button key={k} type="button" className={"bp-fbtn" + (yr === k ? " on" : "")} onClick={() => setYr(k)}>{l}</button>)}
        </div>
        <div className="bp-count">{fmtNum(list.length)} buku · diurutkan dari yang terpopuler</div>
      </div>
      {list.length ? <Grid items={list} /> : <div className="bp-none">Tidak ada buku yang cocok dengan pencarian atau filter ini.</div>}
      <TopList />
    </>
  );
}

function Home() {
  return (
    <>
      <div className="bp-stats">
        <div className="bp-stat"><b>{fmtNum(STATS.total)}</b><span>buku populer</span></div>
        <div className="bp-stat"><b>{fmtNum(STATS.covers)}</b><span>dengan sampul asli</span></div>
        <div className="bp-stat"><b>{fmtNum(STATS.free)}</b><span>baca/unduh gratis</span></div>
        <div className="bp-stat"><b>{fmtNum(STATS.borrow)}</b><span>pinjam (perlu akun)</span></div>
      </div>
      <section className="bp-block">
        <h2 className="bp-h2">Sumber data</h2>
        <ul className="bp-srclist">
          {STATS.src.map(([s, n], i) => <li key={i}><span className="bp-src" style={{ borderColor: SRC_COLOR[s] || TEAL, color: SRC_COLOR[s[0]] || TEAL_D }}>{s}</span> {fmtNum(n)} buku</li>)}
        </ul>
        <p className="bp-note">Hanya buku best seller atau populer yang dimasukkan, diurutkan dari popularitas di Open Library, Archive.org, Project Gutenberg, dan jumlah rating Goodreads. Judul dobel dan edisi berbeda dari buku yang sama sudah digabung, begitu juga pindaian lama yang kurang dikenal, buku teks, dan sejarah lokal. Sampul asli ditampilkan bila ada; buku tanpa sampul tampil sebagai kartu teks.</p>
      </section>
      <section className="bp-block">
        <h2 className="bp-h2">Rak per genre</h2>
        <div className="bp-shelves">
          {SHELVES.map((s, i) => (
            <a key={i} className="bp-shelfcard" href={s.url} target="_top">
              <span className="bp-shelfno">{i + 1}</span>
              <span className="bp-shelftxt"><b>{s.title}</b><small>{s.sub}</small></span>
              <span className="bp-shelfgo">›</span>
            </a>
          ))}
        </div>
      </section>
      <TopList genre />
    </>
  );
}

const CSS = [
  ".bp-root{font-family:" + FONT + ";color:" + INK + ";display:flex;flex-direction:column;gap:16px}",
  ".bp-hero{background:linear-gradient(135deg," + TEAL_D + " 0%," + TEAL + " 60%,#5cc8bf 100%);color:#fff;border-radius:22px;padding:20px 18px 18px;box-shadow:0 6px 18px rgba(11,111,106,0.25);position:relative;overflow:hidden}",
  ".bp-hero:after{content:'';position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:rgba(255,122,107,0.35)}",
  ".bp-kicker{font-size:11px;font-weight:900;letter-spacing:1.6px;text-transform:uppercase;color:#ffe1db}",
  ".bp-h1{font-family:" + DISPLAY + ";font-size:26px;line-height:1.15;margin:6px 0 6px;font-weight:900;position:relative}",
  ".bp-sub{font-size:13.5px;line-height:1.45;opacity:.95;position:relative}",
  ".bp-nav{display:flex;flex-wrap:wrap;gap:8px}",
  ".bp-navitem{font-size:13px;font-weight:800;text-decoration:none;border:2px solid " + TEAL + ";color:" + TEAL_D + ";border-radius:999px;padding:6px 12px;background:" + PAPER + "}",
  ".bp-navitem.cur{background:" + CORAL + ";border-color:" + CORAL + ";color:#fff}",
  ".bp-tools{display:flex;flex-direction:column;gap:8px}",
  ".bp-search{width:100%;box-sizing:border-box;border:2px solid " + TEAL + ";border-radius:14px;padding:10px 12px;font-size:15px;font-family:inherit;background:#fff;color:" + INK + "}",
  ".bp-filters{display:flex;flex-wrap:wrap;gap:6px}",
  ".bp-fbtn{cursor:pointer;border:2px solid " + TEAL + ";background:#fff;color:" + TEAL_D + ";border-radius:999px;padding:5px 11px;font-size:12.5px;font-weight:800;font-family:inherit}",
  ".bp-fbtn.on{background:" + TEAL + ";color:#fff}",
  ".bp-count{font-size:12.5px;color:#3b5452;font-weight:700}",
  ".bp-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:18px 10px;align-items:start;padding:14px 10px 16px;border-radius:18px;background:linear-gradient(180deg,#f3fbfa 0%,#e6f6f4 100%);border-bottom:8px solid #bfe6e2;box-shadow:inset 0 -3px 0 rgba(11,111,106,0.12)}",
  ".bp-tile{cursor:pointer;border:none;background:transparent;padding:0;text-align:left;font-family:inherit;color:inherit;display:flex;flex-direction:column;gap:3px;min-width:0}",
  ".bp-tile.noimg{background:#fff;border:2px solid #cfeae7;border-top:5px solid " + CORAL + ";border-radius:12px;padding:8px 8px 9px;box-shadow:0 2px 6px rgba(15,60,58,0.10);min-height:120px}",
  ".bp-tile.on .bp-cover,.bp-tile.on.noimg{box-shadow:0 0 0 3px " + CORAL + ",0 3px 8px rgba(15,60,58,0.2)}",
  ".bp-cover{width:100%;aspect-ratio:2 / 3;border-radius:8px;overflow:hidden;background:#eef8f7;display:flex;align-items:center;justify-content:center}",
  ".bp-cover.big{width:120px;max-width:100%}",
  ".bp-cimg{width:100%;height:100%;object-fit:contain;display:block;border-radius:6px;box-shadow:2px 3px 8px rgba(15,60,58,0.22)}",
  ".bp-rankno{position:absolute;left:0;top:0;background:rgba(11,63,60,0.82);color:#fff;font-size:11px;font-weight:900;padding:2px 6px;border-radius:8px 0 8px 0}",
  ".bp-noimg-rank{font-family:" + DISPLAY + ";font-weight:900;font-size:15px;color:" + CORAL_D + "}",
  ".bp-ti{font-size:13px;font-weight:800;line-height:1.25;color:" + TEAL_D + ";overflow-wrap:anywhere;margin-top:3px}",
  ".bp-en{font-size:11px;color:#3b5452;line-height:1.25;overflow-wrap:anywhere}",
  ".bp-au{font-size:11.5px;color:#4b6361;overflow-wrap:anywhere}",
  ".bp-srcs{display:flex;flex-wrap:wrap;gap:3px;margin-top:1px}",
  ".bp-src{display:inline-block;font-size:10px;font-weight:800;border:1.5px solid;border-radius:999px;padding:0 5px;background:#fff;line-height:1.5}",
  ".bp-badges{display:flex;flex-direction:column;gap:2px;margin-top:2px;align-items:flex-start}",
  ".bp-badge{font-size:10px;font-weight:800;border-radius:6px;padding:1px 5px;line-height:1.4}",
  ".bp-badge.s52{background:#fff1ee;color:" + CORAL_D + ";border:1px solid " + CORAL + "}",
  ".bp-badge.sfav{background:#e8f7f5;color:" + TEAL_D + ";border:1px solid " + TEAL + "}",
  ".bp-detail{grid-column:1 / -1;position:relative;width:100%;background:" + PAPER + ";border-radius:20px;border:3px solid " + CORAL + ";padding:12px 14px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px}",
  ".bp-dhead{display:flex;justify-content:space-between;align-items:center;gap:8px}",
  ".bp-dlbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + CORAL_D + "}",
  ".bp-close{cursor:pointer;border:none;background:" + TEAL + ";color:#fff;border-radius:10px;padding:7px 12px;font-size:13px;font-weight:800;font-family:inherit}",
  ".bp-dtop{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:start}",
  ".bp-dtop.noimg{grid-template-columns:1fr}",
  ".bp-dcover{min-width:0}",
  ".bp-dinfo{min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".bp-dti{font-family:" + DISPLAY + ";font-weight:900;font-size:19px;line-height:1.2;color:" + TEAL_D + ";overflow-wrap:anywhere}",
  ".bp-den{font-size:13.5px;font-weight:700;color:#3b5452;overflow-wrap:anywhere}",
  ".bp-dmeta{font-size:13px;line-height:1.4}",
  ".bp-lbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + CORAL_D + ";margin-bottom:3px}",
  ".bp-syn{border:2px solid " + TEAL + ";border-radius:16px;background:#f4fcfb;padding:10px 12px;font-size:14px;line-height:1.55;overflow-wrap:anywhere}",
  ".bp-syn p{margin:0 0 7px}",
  ".bp-syn p:last-child{margin-bottom:0}",
  ".bp-dtags{display:flex;flex-wrap:wrap;gap:5px;align-items:center}",
  ".bp-tag{font-size:11.5px;background:#fff1ee;color:" + CORAL_D + ";border-radius:999px;padding:2px 8px;font-weight:700}",
  ".bp-links{display:flex;flex-direction:column;gap:6px}",
  ".bp-link{display:flex;align-items:center;gap:8px;text-decoration:none;border:2px solid #cfeae7;border-radius:12px;padding:8px 10px;background:#fff;color:" + INK + "}",
  ".bp-lname{font-weight:900;font-size:13.5px;min-width:92px}",
  ".bp-lmet{font-size:12px;color:#3b5452;flex:1}",
  ".bp-lgo{color:" + CORAL_D + ";font-weight:900}",
  ".bp-morewrap{display:flex;justify-content:center}",
  ".bp-more{cursor:pointer;border:2px solid " + CORAL + ";border-radius:999px;padding:10px 22px;font-size:14px;font-weight:900;font-family:inherit;color:#fff;background:" + CORAL + "}",
  ".bp-sentinel{text-align:center;font-size:12.5px;color:#4b6361;font-weight:700;padding:4px 0}",
  ".bp-none{padding:18px;text-align:center;color:#4b6361;font-weight:700}",
  ".bp-top{display:flex;flex-direction:column;gap:8px;margin-top:6px}",
  ".bp-h2{font-family:" + DISPLAY + ";font-size:20px;margin:0;color:" + TEAL_D + ";font-weight:900}",
  ".bp-note{font-size:13px;line-height:1.5;color:#3b5452;margin:0}",
  ".bp-block{display:flex;flex-direction:column;gap:8px}",
  ".bp-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}",
  ".bp-stat{background:#fff;border:2px solid #cfeae7;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column}",
  ".bp-stat b{font-family:" + DISPLAY + ";font-size:24px;color:" + CORAL_D + "}",
  ".bp-stat span{font-size:12.5px;font-weight:700;color:#3b5452}",
  ".bp-srclist{margin:0;padding-left:18px;font-size:13.5px;line-height:1.7}",
  ".bp-shelves{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}",
  ".bp-shelfcard{display:flex;align-items:center;gap:12px;text-decoration:none;background:#fff;border:2px solid " + TEAL + ";border-radius:16px;padding:12px;color:" + INK + "}",
  ".bp-shelfno{font-family:" + DISPLAY + ";font-size:22px;color:#fff;background:" + CORAL + ";border-radius:12px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;flex:none}",
  ".bp-shelftxt{display:flex;flex-direction:column;flex:1;min-width:0}",
  ".bp-shelftxt b{color:" + TEAL_D + ";font-size:15px}",
  ".bp-shelftxt small{font-size:12px;color:#3b5452}",
  ".bp-shelfgo{font-size:24px;color:" + CORAL_D + ";font-weight:900}",
  ".bp-acc{display:inline-block;font-size:10px;font-weight:800;border-radius:999px;padding:0 6px;line-height:1.6}",
  ".bp-acc.free{background:#e3f6e8;color:#1d7a3a}",
  ".bp-acc.borrow{background:#fff4d6;color:#8a5a00}",
].join("\n");;

export default function App() {
  return (
    <Page title={TITLE} summary={SUMMARY} width="wide">
      <style>{CSS}</style>
      <div className="bp-root">
        <header className="bp-hero">
          <div className="bp-kicker">{KICKER}</div>
          <div className="bp-h1">{TITLE}</div>
          <div className="bp-sub">{SUB}</div>
        </header>
        <NavBar />
        {KIND === "home" ? <Home /> : <Catalog />}
      </div>
    </Page>
  );
}
