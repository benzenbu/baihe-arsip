import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent, type MouseEvent } from "grok/canvas";

// Book: [id, rank, title, author, year, readMinutes, cover, desc, srcs [[name,url]], slug, grAvg, grCount, shelf]
type Src = [string, string];
type Book = [number, number, string, string, number, number, string, string, Src[], string, number, number, string];
type Nav = { key: string; title: string; url: string; current: boolean };

const KIND: string = "home";
const TITLE = "f15library · Investasi & Trading — Beranda";
const SUMMARY = "426 buku dari f15library, termasuk seluruh kategori Wealth & Finance, dibagi dalam 4 rak topik, dengan daftar 24 Terpopuler.";
const KICKER = "F15LIBRARY · INVESTASI & TRADING";
const SUB = "426 buku · 4 rak topik · ketuk buku untuk detail dan link f15library";
const NAV: Nav[] = [{"key": "home", "title": "Beranda", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ff5e0d60-f2d0-4ad8-9c8c-9d07d78deb96", "current": true}, {"key": "inv", "title": "Investasi & Saham", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/44913b80-6d78-481a-94a7-08754dae16a3", "current": false}, {"key": "trd", "title": "Trading", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/fbddd302-4994-40c9-b107-8c68072c434f", "current": false}, {"key": "mac", "title": "Makro Ekonomi", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c60434f0-7a22-477f-8f87-fc29f774756e", "current": false}, {"key": "per", "title": "Keuangan Pribadi & Bisnis", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eac3b4fb-698f-473f-ae22-0d7f5e8dac41", "current": false}];
const SHELVES: { title: string; sub: string; url: string; n: number }[] = [{"title": "Investasi & Saham", "sub": "156 buku · sampul asli · daftar Terpopuler", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/44913b80-6d78-481a-94a7-08754dae16a3", "n": 156}, {"title": "Trading", "sub": "16 buku · sampul asli · daftar Terpopuler", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/fbddd302-4994-40c9-b107-8c68072c434f", "n": 16}, {"title": "Makro Ekonomi", "sub": "119 buku · sampul asli · daftar Terpopuler", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c60434f0-7a22-477f-8f87-fc29f774756e", "n": 119}, {"title": "Keuangan Pribadi & Bisnis", "sub": "135 buku · sampul asli · daftar Terpopuler", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eac3b4fb-698f-473f-ae22-0d7f5e8dac41", "n": 135}];
const STATS: { total: number; covers: number; free: number; borrow: number; genres: number; src: [string, number][] } = {"total": 426, "covers": 426, "free": 4, "borrow": 0, "genres": 4, "src": []};
const BOOKS: Book[] = [];
const TOP: Book[] = [[1, 1, "Rich Dad Poor Dad", "Robert T. Kiyosaki", 0, 16, "../assets/b14131af22ec8af7b552d635.webp", "Pertanyaan yang Tidak Pernah Diajarkan di Sekolah\n\nRich Dad Poor Dad: What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not! pertama kali diterbitkan secara mandiri pada tahun 1997 oleh Robert T. Kiyosaki dan Sharon Lechter.\nAwalnya, semua penerbit besar menolak buku ini. Barnes & Noble menolak untuk menjualnya. Tapi setelah tampil di Oprah Winfrey Show, buku ini meledak dan menjadi fenomena global.\nHingga kini, buku ini telah terjual lebih dari 32 juta kopi, diterjemahkan ke puluhan bahasa, dan menjadi buku finansial personal #1 sepanjang masa.\nRobert Kiyosaki, lahir tahun 1947 di Hawaii, adalah pengusaha, investor, motivator, dan penulis 26 buku dalam seri Rich Dad. Dia juga menciptakan permainan papan CASHFLOW 101 untuk mengajarkan prinsip-prinsip finansial.\nUntuk pembelajaran lebih mendalam, sangat disarankan membaca buku aslinya. Kiyosaki menggunakan banyak contoh konkret, diagram cash flow, dan cerita personal yang memberikan pemahaman lebih dalam tentang setiap konsep.\nRingkasan ini memberikan kerangka utama, tetapi pengalaman membaca buku lengkap—dengan semua contoh, latihan, dan nuansa—akan memberikan transformasi yang lebih besar.\nSekarang, pertanyaannya bukan lagi \"Apa yang harus saya lakukan?\" Pertanyaannya adalah: \"Kapan saya akan mulai?\"\nJawabannya: Hari ini.", [["f15library", "https://www.f15library.com/books/rich-dad-poor-dad"]], "rich-dad-poor-dad", 0, 0, "Investasi & Saham"], [2, 2, "The Psychology of Money", "Morgan Housel", 0, 15, "../assets/10c408b02ab14da030ae586c.webp", "Tukang Kebun yang Lebih Kaya dari Eksekutif\n\n\"The Psychology of Money: Timeless Lessons on Wealth, Greed, and Happiness\" ditulis oleh Morgan Housel dan diterbitkan pada 2020.\nMorgan Housel adalah partner di The Collaborative Fund dan mantan kolumnis di Motley Fool dan Wall Street Journal. Ia pemenang dua kali Best in Business Award dan New York Times Sidney Award untuk tulisan-tulisannya tentang keuangan.\nBuku ini menjadi bestseller global dengan alasan yang bagus: ia tidak mengajarkan formula matematika atau strategi investasi teknis. Ia mengajarkan sesuatu yang jauh lebih penting—bagaimana berpikir tentang uang.\nDengan 19 bab pendek yang penuh dengan cerita dan wawasan, buku ini mudah dibaca tetapi sulit dilupakan. Setiap bab memberi perspektif baru tentang hubungan kita dengan uang.\nUntuk pemahaman yang lebih mendalam dan semua 19 pelajaran lengkap, sangat disarankan membaca buku aslinya.\nTapi jika ada satu pesan yang harus Anda ingat dari ringkasan ini:\nUang bukan tentang angka di spreadsheet. Uang adalah tentang pilihan, kontrol, kebebasan, dan ketenangan pikiran. Kelola dengan bijak.\nSekarang pertanyaannya: Apa yang akan Anda lakukan berbeda dengan uang Anda setelah membaca ini?", [["f15library", "https://www.f15library.com/books/psychology-money"]], "psychology-money", 0, 0, "Investasi & Saham"], [3, 3, "The Intelligent Investor", "Benjamin Graham", 0, 14, "../assets/6a99f25f4311a6ef7ccc1bb3.webp", "Pelajaran dari Kehancuran 1929\n\nThe Intelligent Investor pertama kali diterbitkan tahun 1949 oleh Benjamin Graham (1894-1976), yang dikenal sebagai \"bapak value investing.\"\nGraham menulis buku ini setelah belajar dari kesalahan mahal di crash 1929 dan mengajar di Columbia Business School selama puluhan tahun.\nEdisi terakhir yang direvisi Graham adalah tahun 1973. Edisi modern (yang paling umum) termasuk komentar dari Jason Zweig yang memperbarui prinsip Graham untuk pasar modern.\nBuku ini bukan bacaan ringan. Isinya padat, penuh angka, dan membutuhkan konsentrasi. Tapi ini adalah investasi terbaik yang bisa Anda buat—bukan hanya untuk portofolio Anda, tetapi untuk mindset Anda sebagai investor.\nWarren Buffett berkata: \"Sejauh ini, inilah buku terbaik tentang investasi yang pernah ditulis.\" Dan dia benar.\nUntuk pemahaman lengkap dan mendalam, sangat disarankan membaca buku aslinya. Setiap bab, setiap contoh, setiap analisis membawa kebijaksanaan yang tidak bisa sepenuhnya ditangkap dalam ringkasan.\nSekarang Anda tahu prinsip-prinsipnya. Langkah selanjutnya: terapkan dengan disiplin. Dan biarkan compound interest melakukan keajaiban.", [["f15library", "https://www.f15library.com/books/intelligent-investor"]], "intelligent-investor", 0, 0, "Investasi & Saham"], [4, 4, "Think and Grow Rich", "Napoleon Hill", 0, 14, "../assets/7f243b45b9a896dd95406228.webp", "Tantangan dari Orang Terkaya di Amerika\n\nThink and Grow Rich pertama kali diterbitkan pada tahun 1937 oleh Napoleon Hill bersama Rosa Lee Beeland (istrinya yang ke-3, yang berkontribusi substansial dalam pengeditan).\nNapoleon Hill (1883-1970) adalah penulis Amerika yang dianggap sebagai salah satu pelopor genre pengembangan diri. Meskipun ada kontroversi tentang klaim-klaimnya (tidak ada bukti bahwa dia benar-benar bertemu Andrew Carnegie), prinsip-prinsip dalam bukunya telah mempengaruhi jutaan orang.\nBuku ini tetap menjadi salah satu buku pengembangan diri terlaris sepanjang masa, dengan penjualan lebih dari 100 juta eksemplar sejak diterbitkan.\nUntuk pemahaman yang lebih mendalam dan contoh-contoh lengkap, sangat disarankan membaca buku aslinya. Hill menulis dengan gaya yang inspiratif dan menggunakan banyak cerita nyata dari orang-orang sukses yang dia wawancarai.\nSekarang pergilah dan terapkan prinsip-prinsip ini. Pikiran Anda adalah benih. Kekayaan Anda adalah buahnya. Saatnya menanam.", [["f15library", "https://www.f15library.com/books/think-and-grow-rich"]], "think-and-grow-rich", 0, 0, "Investasi & Saham"], [5, 5, "The Richest Man in Babylon", "George S. Clason", 0, 16, "../assets/b371437da1885342ea5b7bc2.webp", "Kota yang Mengajarkan Dunia Tentang Kekayaan\n\nThe Richest Man in Babylon pertama kali diterbitkan sebagai serangkaian pamflet antara 1920-1924, lalu dikompilasi menjadi buku pada tahun 1926. Hampir satu abad kemudian, buku ini tetap menjadi salah satu buku keuangan personal paling berpengaruh yang pernah ditulis.\nGeorge S. Clason (1874-1957) adalah seorang pengusaha, tentara, dan penulis Amerika. Dia mendirikan Clason Map Company yang menerbitkan atlas jalan pertama di AS dan Kanada.\nPamflet-pamflet finansialnya, yang menggunakan perumpamaan dari Babylon kuno, didistribusikan oleh bank dan perusahaan asuransi ke jutaan orang. Yang paling terkenal adalah \"The Richest Man in Babylon,\" yang menjadi judul buku ini.\nClason dikreditkan dengan mempopulerkan frasa \"bayar dirimu sendiri dulu\" (pay yourself first)—konsep yang sekarang menjadi fondasi dari hampir setiap nasihat keuangan modern.\nBuku ini telah terjual lebih dari 2 juta eksemplar dan tetap dicetak hingga hari ini. Prinsip-prinsipnya telah mempengaruhi tidak terhitung banyaknya buku keuangan modern dan telah membantu jutaan orang membangun kekayaan.\nUntuk pemahaman yang lebih dalam dan kisah-kisah lengkap, sangat disarankan membaca buku aslinya. Clason menulis dengan gaya yang indah dan memikat, menggunakan bahasa yang formal tetapi menohok.\nSekarang pergilah dan terapkan kebijaksanaan ini. Babylon menunggu untuk dibangun kembali—dalam kehidupan finansialmu.", [["f15library", "https://www.f15library.com/books/richest-man-babylon"]], "richest-man-babylon", 0, 0, "Investasi & Saham"], [6, 6, "The Total Money Makeover", "Dave Ramsey", 0, 13, "../assets/13758d79f8f3c43530cdd8e4.webp", "Tujuh Langkah Keluar dari Utang, Dikerjakan Berurutan\n\nThe Total Money Makeover terbit pada 2003 dan terjual jutaan eksemplar.\nDave Ramsey membangun kekayaan dari properti di usia dua puluhan, kehilangan semuanya, lalu membangun ulang dan sejak itu bekerja mengajarkan pengelolaan uang lewat acara radio dan program pelatihan.\nPendekatannya berakar pada prinsip yang dia ambil dari Alkitab — bekerja keras, menjauhi utang, menyimpan, dan memberi — dan dia tidak menyembunyikan itu.\nYang membuat susunannya bertahan bukan kecanggihannya. Justru sebaliknya: ia sengaja dibuat sederhana dan berurutan, supaya orang yang sedang panik soal uang punya satu hal saja untuk dikerjakan minggu ini.\nBuku aslinya berisi lebih banyak kisah orang yang menjalaninya dan rincian tiap langkahnya.\nKalau dari tujuh langkah itu kamu cuma sempat mengerjakan satu minggu ini, kerjakan yang paling tidak enak.\nDuduk dan tulis seluruh utangmu dalam satu daftar, dengan angka yang sebenarnya, bukan dugaan.\nKedengarannya terlalu sederhana untuk dianggap langkah. Tapi sebagian besar orang yang terlilit utang tidak pernah melihat angka totalnya dalam satu tempat, dan itu bukan kebetulan.\nSelama angkanya tersebar di beberapa aplikasi dan beberapa tagihan, kamu bisa terus merasa keadaannya belum terlalu parah.\nBegitu semuanya ada dalam satu daftar, perasaan itu hilang — dan itu memang tidak enak.\nTapi di situlah semua orang yang berhasil memulai. Bukan dari semangat, bukan dari rencana, tapi dari satu angka yang akhirnya berani mereka lihat.\nDan ada hal yang menarik yang sering terjadi sesudahnya.\nBuat sebagian orang, angka totalnya ternyata lebih kecil daripada yang mereka bayangkan selama bertahun-tahun.\nYang selama ini terasa mustahil ternyata cuma dua tahun kerja keras, dan mereka menghabiskan lima tahun menghindari untuk mengetahuinya.", [["f15library", "https://www.f15library.com/books/the-total-money-makeover"]], "the-total-money-makeover", 0, 0, "Investasi & Saham"], [7, 7, "A Random Walk Down Wall Street", "Burton Malkiel", 0, 16, "../assets/80ca1292b545e5c4544b0b49.webp", "Monyet yang Melempar Anak Panah\n\n\"A Random Walk Down Wall Street: The Time-Tested Strategy for Successful Investing\" pertama kali diterbitkan tahun 1973 dan kini di edisi ke-13 (2023), merayakan 50 tahun.\nBurton G. Malkiel adalah ekonom dengan gelar Ph.D. dari Princeton, di mana dia sekarang menjadi profesor. Sebelum masuk dunia kampus, dia bekerja di Wall Street sebagai analis dan manajer portofolio. Dia juga bertahun-tahun jadi pengawas di Vanguard—perusahaan reksa dana indeks terbesar di dunia.\nBuku ini sudah terjual lebih dari 1,5 juta eksemplar, diterjemahkan ke puluhan bahasa, dan jadi bacaan wajib di banyak program MBA dan keuangan.\nYang luar biasa: pesan inti tidak berubah dalam 50 tahun. Meskipun pasar berubah, teknologi berubah, produk baru bermunculan (kripto, penasihat investasi otomatis, dan lain-lain)—prinsip dasarnya tetap sama.\nUntuk pemahaman lengkap dengan lebih banyak data, studi kasus, dan nuansa, sangat disarankan membaca buku aslinya. Ringkasan ini menangkap intinya, tapi Malkiel menulis dengan gaya yang enak diikuti, humor, dan contoh-contoh yang membuat konsep rumit jadi gampang dipahami.\nSekarang Anda tahu rahasianya: tidak ada rahasia. Strategi terbaik adalah yang paling sederhana.\nBerjalanlah acak—tapi berjalanlah terus—menuju tujuan keuangan Anda.", [["f15library", "https://www.f15library.com/books/random-walk-down-wall-street"]], "random-walk-down-wall-street", 0, 0, "Investasi & Saham"], [8, 8, "The Millionaire Next Door", "Thomas J. Stanley", 0, 16, "../assets/7edab4e755cbb3b233829165.webp", "Siapa Jutawan Sebenarnya?\n\n\"The Millionaire Next Door: The Surprising Secrets of America's Wealthy\" pertama kali diterbitkan tahun 1996 dan langsung jadi buku terlaris New York Times selama lebih dari tiga tahun.\nDr. Thomas J. Stanley adalah profesor pemasaran dan peneliti kekayaan selama lebih dari 30 tahun. Dia mensurvei ribuan jutawan di Amerika, mengumpulkan data tentang kebiasaan, pola pikir, dan perilaku mereka.\nBuku ini berdasarkan data nyata, bukan teori atau spekulasi. Stanley mewawancarai lebih dari 1.000 jutawan dan menyurvei lebih dari 11.000 orang berpenghasilan tinggi untuk menemukan pola yang membedakan PAW dari UAW.\nBuku ini terjual lebih dari 3 juta eksemplar dan diterjemahkan ke berbagai bahasa. Edisi terbarunya (2018) diperbarui oleh putrinya, Dr. Sarah Stanley Fallaw, dengan data dan contoh modern.\nUntuk memahami psikologi membangun kekayaan secara utuh, sangat disarankan membaca buku aslinya. Stanley memberikan puluhan studi kasus yang rinci, data statistik yang mendalam, dan nuansa yang tidak bisa sepenuhnya ditangkap dalam ringkasan.\nBuku ini wajib dibaca siapa pun yang ingin benar-benar membangun kekayaan—bukan sekadar terlihat kaya.\nSekarang pergilah dan mulai hidup seperti jutawan sejati: hiduplah di bawah kemampuan Anda, utamakan isinya bukan penampilannya, dan bangun kebebasan finansial satu keputusan pada satu waktu.\nSeperti Stanley katakan: \"Jutawan di sebelah rumah Anda mungkin tidak terlihat seperti jutawan. Tapi itu tidak membuatnya kurang kaya.\"\nMungkin saatnya Anda menjadi jutawan yang tidak terlihat itu.", [["f15library", "https://www.f15library.com/books/millionaire-next-door"]], "millionaire-next-door", 0, 0, "Investasi & Saham"], [9, 9, "I Will Teach You to Be Rich", "Ramit Sethi", 0, 18, "../assets/8dcecc6b39b982b59c2aaf27.webp", "Berhenti Merasa Bersalah Soal Latte\n\n\"I Will Teach You to Be Rich\" pertama kali diterbitkan pada 2009 dan menjadi New York Times Bestseller. Edisi kedua yang diperbarui dirilis pada 2019, dengan pembaruan untuk perubahan undang-undang pajak, teknologi keuangan baru, dan platform investasi modern.\nRamit Sethi adalah lulusan Stanford University (jurusan Technology and Psychology) dan pendiri GrowthLab. Dia menulis untuk lebih dari 1 juta pembaca di buletinnya dan pernah diliput Fortune, The New York Times, dan Wall Street Journal.\nGaya menulis Ramit khas—blak-blakan, lucu, tanpa menghakimi. Dia tidak peduli apakah Anda setuju dengan semua sarannya. Yang dia pedulikan adalah Anda bertindak.\nUntuk memahami sepenuhnya, dengan detail yang lebih banyak, naskah negosiasi yang spesifik, dan nuansa yang lebih dalam, buku aslinya sangat layak dibaca. Buku ini juga punya situs pendamping (iwillteachyoutoberich.com) berisi perkakas dan bahan gratis.\nRingkasan ini menangkap sari gagasan-gagasan utamanya, tapi pengalaman utuhnya—termasuk humor khas Ramit dan gaya kerasnya yang penuh perhatian—hanya bisa didapat dari buku lengkapnya.\nSekarang pergilah dan mulai program 6 minggu Anda.\nBerhenti berdebat. Berhenti menunda. Mulai lakukan.\nRich Life Anda sudah menunggu.", [["f15library", "https://www.f15library.com/books/i-will-teach-you-be-rich"]], "i-will-teach-you-be-rich", 0, 0, "Investasi & Saham"], [10, 10, "One Up on Wall Street", "Peter Lynch", 0, 16, "../assets/40de87583f2f128e68655135.webp", "Anda Punya Keunggulan yang Tidak Anda Sadari\n\n\"One Up on Wall Street\" pertama kali diterbitkan pada tahun 1989 dan direvisi pada tahun 2000. Hingga kini, buku ini tetap menjadi salah satu panduan investasi paling berpengaruh yang pernah ditulis.\nPeter Lynch mengelola Fidelity Magellan Fund dari 1977 hingga 1990. Di bawah kepemimpinannya, dana itu tumbuh dari $18 juta menjadi $14 miliar—dengan imbal hasil rata-rata 29,2% per tahun, mengalahkan S&P 500 secara konsisten.\nSetelah pensiun dari Magellan, Lynch menjadi wakil ketua Fidelity dan penulis. Dia juga menulis dua buku lainnya: \"Beating the Street\" (1993) dan \"Learn to Earn\" (1995).\nYang membuat buku ini istimewa:\nDitulis dengan bahasa sederhana dan humor—tidak seperti buku teks keuangan yang membosankan\nPenuh dengan contoh nyata dari pengalaman Lynch sendiri\nFokus pada prinsip yang tak lekang waktu—bukan trik jangka pendek\nMemberdayakan investor biasa—bukan mengintimidasi mereka\nMeskipun beberapa contoh dalam buku sudah ketinggalan zaman (dari tahun 1980-an), prinsip-prinsipnya tetap relevan 100% hingga hari ini.\nPertumbuhan 20% per tahun masih pertumbuhan 20% per tahun. PEG ratio masih berguna. Fast growers masih menjadi tenbaggers. Cyclicals masih naik-turun mengikuti ekonomi.\nUntuk pemahaman lengkap dengan lebih banyak contoh, detail analisis keuangan, dan kebijaksanaan Lynch yang tidak bisa dirangkum dalam 2.700 kata—sangat disarankan membaca buku aslinya.\nRingkasan ini memberikan kerangka dan konsep intinya. Buku lengkapnya memberikan kedalaman, nuansa, dan ratusan contoh konkret yang akan mengubah cara Anda melihat investasi.\nSekarang Anda tahu rahasianya. Sekarang lakukan riset Anda. Sekarang investasi dengan bijak.\nDan ingat: Anda punya keunggulan. Gunakan itu.", [["f15library", "https://www.f15library.com/books/one-wall-street"]], "one-wall-street", 0, 0, "Investasi & Saham"], [11, 11, "The 4-Hour Workweek", "Timothy Ferriss", 0, 13, "../assets/58a4b7d37a4e4ac9a2ecd75b.webp", "Ketika Kesuksesan Justru Memenjarakan Anda\n\nThe 4-Hour Workweek: Escape 9-5, Live Anywhere, and Join the New Rich pertama kali diterbitkan pada 2007 dan telah direvisi pada 2009 dan 2011 dengan update baru.\nTimothy Ferriss adalah entrepreneur, investor, dan podcaster. Selain menjadi penulis 5 bestseller #1 New York Times, ia adalah early investor di perusahaan seperti Uber, Facebook, Shopify, dan 50+ perusahaan lainnya.\nPodcast-nya, The Tim Ferriss Show, sudah diunduh lebih dari 1 miliar kali dan dianggap sebagai salah satu podcast bisnis terbaik di dunia.\nUntuk pemahaman lengkap, sangat disarankan membaca buku aslinya. Tim memberikan rincian taktis yang sangat spesifik—dari rekomendasi penyedia VA, contoh halaman penawaran, sampai naskah negosiasi—yang tidak bisa sepenuhnya ditangkap dalam ringkasan.\nMulai hari ini. Jangan tunggu someday. 4-hour workweek Anda sudah menunggu.", [["f15library", "https://www.f15library.com/books/4-hour-workweek"]], "4-hour-workweek", 0, 0, "Investasi & Saham"], [12, 12, "Trading in the Zone", "Mark Douglas", 0, 12, "../assets/e4769dd2e03d1f46a436e15d.webp", "Rahasia Konsistensi Ada di Pikiran, Bukan Grafik\n\nTrading in the Zone: Master the Market with Confidence, Discipline, and a Winning Attitude ditulis oleh Mark Douglas, pelatih psikologi trading asal Amerika Serikat yang juga menulis The Disciplined Trader (1990). Buku ini pertama kali terbit pada tahun 2000 oleh New York Institute of Finance (Prentice Hall), dengan tebal sekitar 240 halaman.", [["f15library", "https://www.f15library.com/books/trading-in-the-zone"]], "trading-in-the-zone", 0, 0, "Trading"], [13, 13, "The Simple Path To Wealth", "J.L. Collins", 0, 13, "../assets/16610210cc52fd4ef09b3d72.webp", "Belanjakan Lebih Sedikit dari yang Kamu Hasilkan, Tanam Sisanya, Jauhi Utang\n\nThe Simple Path to Wealth pertama terbit pada 2016 dan jadi salah satu panduan keuangan paling berpengaruh dekade ini.\nJ.L. Collins adalah seorang blogger dan praktisi keuangan yang mencapai kemerdekaan finansial lewat filosofi investasi sederhana yang dia ajarkan. Blognya jadi rujukan utama komunitas yang mengejar kemerdekaan finansial dan pensiun dini. Bukunya lahir dari rangkaian tulisan yang mula-mula ditujukan untuk putrinya, dan pendekatan yang personal itulah yang membuat urusan investasi terasa mudah dipahami siapa saja.\nSatu hal perlu kamu ingat waktu menerapkannya. Buku ini ditulis untuk pembaca Amerika, jadi produk, jenis rekening, dan angka yang disebut mengacu pada sistem di sana.\nPrinsip-prinsipnya berlaku umum — hidup di bawah kemampuan, jauhi utang berbunga tinggi, tanam rutin di dana indeks berbiaya rendah, tahan lama, dan jangan panik saat pasar jatuh. Tapi untuk produk yang tepat dan aturan pajaknya, sesuaikan dengan yang tersedia di Indonesia.\nAturan-aturan angkanya, seperti empat persen tadi, juga bersandar pada sejarah pasar tertentu, jadi perlakukan sebagai patokan yang masuk akal, bukan janji pasti.\nYang membuat buku ini bertahan bukan trik rumit, melainkan kejujurannya: sebagian besar orang membuat urusan uang jauh lebih ribet daripada seharusnya, dan yang benar-benar bekerja justru sederhana, membosankan, dan konsisten. Bagian tersulitnya bukan memahaminya, tapi punya kesabaran menjalaninya bertahun-tahun tanpa tergoda mencari jalan pintas.", [["f15library", "https://www.f15library.com/books/the-simple-path-to-wealth"]], "the-simple-path-to-wealth", 0, 0, "Investasi & Saham"], [14, 14, "Secrets of the Millionaire Mind", "T. Harv Eker", 0, 14, "../assets/cfbf8c0436063a0d705952be.webp", "Lima Menit yang Mengubah Takdir Finansial\n\nSecrets of the Millionaire Mind: Mastering the Inner Game of Wealth ditulis oleh T. Harv Eker dan pertama kali diterbitkan pada tahun 2005. Buku ini menjadi #1 buku terlaris New York Times dan telah diterjemahkan ke berbagai bahasa, menyentuh kehidupan jutaan orang di seluruh dunia.\nT. Harv Eker adalah pengusaha, pembicara motivasi, dan pendiri Peak Potentials Training (kemudian diakuisisi oleh Success Resources). Menggunakan prinsip yang ia ajarkan, Eker berubah dari nol menjadi jutawan dalam dua setengah tahun dan membangun salah satu perusahaan pelatihan kesuksesan terbesar di Amerika Utara.\nBuku ini terbagi dua bagian: Bagian 1 menjelaskan cara kerja cetak biru finansial Anda dan cara mengubahnya. Bagian 2 memperkenalkan 17 File Kekayaan dengan langkah-langkah aksi spesifik yang bisa Anda praktikkan.\nUntuk transformasi yang lebih mendalam, sangat disarankan membaca buku aslinya dan mengikuti latihan-latihan yang disediakan. Eker menulis dengan gaya yang langsung, humoris, dan penuh energi yang membuat konsep kompleks menjadi mudah dipahami dan diterapkan.\nRingkasan ini memberikan blueprint, tetapi Anda yang harus membangun rumah kekayaan Anda sendiri.\nSekarang pergilah dan ciptakan kehidupan finansial yang Anda inginkan. Anda punya pikiran jutawan—saatnya menggunakannya!", [["f15library", "https://www.f15library.com/books/secrets-millionaire-mind"]], "secrets-millionaire-mind", 0, 0, "Investasi & Saham"], [15, 15, "Liar's Poker", "Michael Lewis", 0, 16, "../assets/613baca106c024763a0eae44.webp", "Taruhan Satu Juta Dolar\n\n\"Liar's Poker: Rising Through the Wreckage on Wall Street\" pertama kali diterbitkan pada tahun 1989 dan langsung menjadi bestseller.\nMichael Lewis adalah lulusan Princeton dan London School of Economics yang bekerja di Salomon Brothers dari 1985-1988. Setelah mengundurkan diri, dia menjadi penulis dan jurnalis, menulis untuk New York Times, Vanity Fair, dan berbagai publikasi besar.\nBuku ini adalah debut-nya dan meluncurkan karir Lewis sebagai salah satu penulis finansial paling berpengaruh. Buku-buku berikutnya termasuk \"The Big Short\" (tentang krisis 2008), \"Moneyball\" (tentang bisbol dan analisis data), dan \"The Blind Side\" (tentang pemain NFL Michael Oher).\n\"Liar's Poker\" masih dianggap salah satu pandangan dari dalam yang terbaik tentang budaya Wall Street, dan bacaan wajib bagi siapa pun yang ingin memahami bagaimana sistem finansial benar-benar bekerja—bukan teori di buku teks, tapi kenyataan brutal di lantai bursa.\nUntuk pemahaman lengkap tentang budaya Wall Street dan sistem finansial, sangat disarankan membaca buku aslinya. Lewis menulis dengan gaya yang enak diikuti, penuh humor gelap, dan jujur tanpa saringan.\nRingkasan ini menangkap tema-tema utama dan pelajaran penting, tapi buku lengkapnya memberi ratusan anekdot, tokoh-tokoh yang berwarna, dan wawasan mendalam yang tidak bisa diringkas tanpa kehilangan dampaknya.\nSekarang Anda tahu rahasia di balik tirai. Apa yang akan Anda lakukan dengan pengetahuan itu?\nKarena seperti yang Lewis buktikan: Ketidaktahuan mungkin berkah, tapi pengetahuan adalah tanggung jawab.\nDan begitu Anda tahu bagaimana permainan ini dimainkan, Anda tidak bisa berpura-pura tidak tahu lagi.", [["f15library", "https://www.f15library.com/books/liar-s-poker"]], "liar-s-poker", 0, 0, "Investasi & Saham"], [16, 16, "Your Money or Your Life", "Vicki Robin & Joe Dominguez", 0, 13, "../assets/8f497b53810665d64788f63e.webp", "Pertanyaan yang Mengubah Segalanya\n\nYour Money or Your Life: 9 Steps to Transforming Your Relationship with Money and Achieving Financial Independence pertama kali diterbitkan pada 1992 oleh Joe Dominguez dan Vicki Robin.\nEdisi terbaru (2018) diupdate oleh Vicki Robin dengan foreword dari Mr. Money Mustache, mencakup topik modern seperti side hustles, online tracking, dan index fund investing.\nJoe Dominguez (1938-1997) adalah financial analyst Wall Street yang pensiun di usia 31. Vicki Robin adalah innovator sosial, penulis, dan pembicara yang terus mempromosikan sustainable living.\nBuku ini telah diterjemahkan ke 11 bahasa, terjual lebih dari satu juta copies, dan menjadi bible bagi gerakan FIRE (Financial Independence, Retire Early).\nUntuk transformasi sejati, sangat disarankan membaca buku aslinya. Setiap langkahnya dijelaskan terperinci, dilengkapi kisah orang sungguhan dan lembar kerja untuk membantu Anda menerapkannya.\nHidup Anda terlalu berharga untuk ditukar dengan sesuatu yang tidak Anda cintai.\nMulailah hari ini. Ambil kembali hidup Anda.", [["f15library", "https://www.f15library.com/books/your-money-or-your-life"]], "your-money-or-your-life", 0, 0, "Investasi & Saham"], [17, 17, "The Little Book of Common Sense Investing", "John C. Bogle", 0, 15, "../assets/91aae81d3a54326858277c75.webp", "Cerita Keluarga Gotrocks\n\n\"The Little Book of Common Sense Investing\" pertama kali terbit tahun 2007, dengan edisi perbaikan pada 2017 untuk memperingati 10 tahun penerbitannya.\nJohn C. Bogle (1929-2019) adalah pendiri sekaligus mantan direktur utama Vanguard Group, salah satu perusahaan pengelola investasi terbesar di dunia.\nTahun 1975, Bogle menciptakan reksa dana indeks pertama untuk investor ritel—sebuah terobosan yang mengubah industri investasi selamanya.\nBuku ini adalah sari pati dari karya seumur hidup Bogle—falsafah yang ia jalani dan buktikan sepanjang kariernya yang lebih dari 50 tahun.\nUntuk pemahaman yang lebih mendalam, buku aslinya sangat layak dibaca. Bogle menulis dengan jernih, arif, dan menopang setiap klaimnya dengan data yang berlimpah.\nRingkasan ini memberi gambaran umum, tapi kedalaman dan seluk-beluk argumen Bogle cuma bisa dinikmati utuh di buku aslinya.", [["f15library", "https://www.f15library.com/books/little-book-common-sense-investing"]], "little-book-common-sense-investing", 0, 0, "Investasi & Saham"], [18, 18, "The Black Swan", "Nassim Nicholas Taleb", 0, 11, "../assets/3b672f2834267b4cba47170c.webp", "Kejutan yang Mengubah Segalanya\n\nThe Black Swan: The Impact of the Highly Improbable ditulis oleh Nassim Nicholas Taleb dan diterbitkan tahun 2007—tepat sebelum krisis finansial 2008, yang ironisnya membuktikan tesisnya.\nTaleb adalah mantan trader options, professor Risk Engineering di NYU, dan filsuf yang tidak takut kontroversial. Gayanya provokatif, sering menyindir, dan penuh dengan contoh dari kehidupan nyatanya.\nBuku ini adalah bagian kedua dari series \"Incerto\" yang terdiri dari lima buku tentang ketidakpastian dan keacakan.\nUntuk pemahaman mendalam, sangat disarankan membaca buku aslinya. Taleb menulis dengan gaya unik yang penuh selingan filosofis, anekdot pribadi, dan kritik tajam terhadap kemapanan akademik dan finansial.\nSekarang Anda tahu: Angsa hitam ada. Dan mereka mengubah segalanya.", [["f15library", "https://www.f15library.com/books/black-swan"]], "black-swan", 0, 0, "Investasi & Saham"], [19, 19, "Principles", "Ray Dalio", 0, 15, "../assets/3845c5244bad2395bbc66cbe.webp", "Hari Ketika Semuanya Hancur\n\nPrinciples: Life and Work ditulis oleh Ray Dalio dan diterbitkan pertama kali pada September 2017. Buku ini langsung menjadi New York Times bestseller.\nRay Dalio adalah pendiri Bridgewater Associates, hedge fund terbesar di dunia. Ia memulai Bridgewater dari apartemen dua kamar tidurnya di New York City pada 1975. Empat puluh tahun kemudian, perusahaannya mengelola lebih dari $160 miliar.\nBuku ini adalah hasil dari 40 tahun pengalaman Dalio di dunia investasi dan manajemen. Ia awalnya menerbitkan \"Principles\" secara internal untuk karyawan Bridgewater, lalu membagikannya gratis secara online, tempat naskah itu diunduh lebih dari 3 juta kali sebelum akhirnya diterbitkan sebagai buku.\nPrinciples terdiri dari tiga bagian:\n1. My Journey: Perjalanan hidup Ray dan bagaimana ia mengembangkan prinsip-prinsipnya\n2. Life Principles: Prinsip fundamental untuk hidup yang sukses dan bermakna\n3. Work Principles: Prinsip untuk membangun organisasi yang luar biasa\nUntuk pemahaman yang lebih mendalam, sangat disarankan membaca buku aslinya. Dengan lebih dari 500 halaman dan ratusan prinsip, buku ini adalah referensi yang bisa kamu kembali lagi dan lagi sepanjang hidup.\nSitus resmi: principles.com (tempat kamu bisa mengakses tes kepribadian gratis dan sumber daya lainnya)\nRingkasan ini memberikan esensi dari filosofi Ray Dalio, tetapi kekayaan detail dan contoh konkret dalam buku asli sangat berharga.\nSekarang pergilah dan bangun sistem prinsipmu sendiri.\nKehidupan menantimu.", [["f15library", "https://www.f15library.com/books/principles"]], "principles", 0, 0, "Makro Ekonomi"], [20, 20, "The Big Short", "Michael Lewis", 0, 16, "../assets/02ab6b5dee50d5346ce060e0.webp", "Dunia yang Runtuh\n\nThe Big Short: Inside the Doomsday Machine ditulis oleh Michael Lewis dan diterbitkan 15 Maret 2010 oleh W.W. Norton & Company.\nBuku ini bertahan 28 minggu di daftar buku terlaris New York Times dan menjadi dasar film 2015 dengan judul yang sama (dibintangi Christian Bale sebagai Michael Burry, Steve Carell sebagai Steve Eisman, Ryan Gosling sebagai Greg Lippmann, dan Brad Pitt sebagai Ben Hockett).\nMichael Lewis adalah jurnalis finansial terbaik generasinya, penulis buku-buku laris termasuk \"Liar's Poker\" (yang tanpa sengaja menjadi prolog untuk krisis 2008), \"Moneyball,\" \"The Blind Side,\" dan \"Flash Boys.\"\nYang membuat Lewis istimewa adalah kemampuannya mengubah topik rumit menjadi cerita yang memikat. Dia tidak cuma menjelaskan mekanika krisis finansial—dia menceritakan kisah manusia di baliknya.\nThe Big Short bukan cuma buku tentang keuangan. Ini buku tentang keberanian berpikir berbeda, bahaya ikut berpikir seragam, dan bagaimana sistem yang dirancang untuk melindungi kita malah hampir menghancurkan kita.\nUntuk pemahaman penuh tentang krisis 2008 dan pelajaran yang bisa kita petik, sangat disarankan membaca buku aslinya. Setiap detail, setiap tokoh, setiap wawasan membawa pemahaman lebih dalam tentang bagaimana dunia finansial benar-benar bekerja—dan tidak bekerja.\nSekarang Anda tahu ceritanya. Pertanyaannya: Apa yang akan Anda lakukan dengan pengetahuan ini?", [["f15library", "https://www.f15library.com/books/big-short"]], "big-short", 0, 0, "Investasi & Saham"], [21, 21, "Thinking, Fast and Slow", "Daniel Kahneman", 0, 15, "../assets/0411bfbfc574a237f4f89b2e.webp", "Kesalahan yang Kita Semua Buat\n\nThinking, Fast and Slow ditulis oleh Daniel Kahneman dan diterbitkan pada 2011. Buku ini adalah sintesis dari puluhan tahun penelitian tentang penilaian dan pengambilan keputusan.\nDaniel Kahneman adalah psikolog Israel-Amerika yang memenangkan Nobel Ekonomi pada 2002 untuk karyanya bersama Amos Tversky tentang teori prospek (prospect theory). Dia salah satu pendiri bidang ekonomi perilaku—bidang yang mempelajari bagaimana manusia benar-benar membuat keputusan, bukan bagaimana teori ekonomi mengatakan mereka \"seharusnya\" membuat keputusan.\nBuku ini telah terjual lebih dari 2 juta kopi di seluruh dunia dan diterjemahkan ke dalam lebih dari 35 bahasa. Dinobatkan sebagai salah satu buku terbaik tahun 2011 oleh The New York Times, The Economist, dan The Wall Street Journal.\nUntuk pemahaman yang lebih mendalam, sangat disarankan membaca buku aslinya. Kahneman menulis dengan gaya yang mudah diikuti tapi tetap ketat, penuh eksperimen menarik dan contoh-contoh dari kehidupan nyata. Setiap bab membuka mata tentang aspek berbeda dari bagaimana kita berpikir dan memutuskan.\nRingkasan ini disusun untuk memberi gambaran menyeluruh atas konsep-konsep utamanya, tetapi tidak ada yang bisa menggantikan kekayaan detail, nuansa, dan contoh-contoh dari buku aslinya.\nSekarang giliran Anda untuk mengamati pikiran Anda sendiri.\nKapan Anda terlalu cepat melompat ke kesimpulan? Kapan intuisi Anda menyesatkan? Kapan Anda perlu melambat dan berpikir dengan lebih hati-hati?\nPikiran yang tidak diamati adalah pikiran yang mudah tertipu. Tapi pikiran yang dipahami adalah pikiran yang lebih bijaksana.", [["f15library", "https://www.f15library.com/books/thinking-fast-and-slow"]], "thinking-fast-and-slow", 0, 0, "Investasi & Saham"], [22, 22, "Fooled by Randomness", "Nassim Nicholas Taleb", 0, 16, "../assets/885502fcda63ae9ffd2cad41.webp", "Trader yang Sukses—Sampai Dia Tidak\n\nFooled by Randomness: The Hidden Role of Chance in Life and in the Markets pertama kali diterbitkan pada tahun 2001.\nNassim Nicholas Taleb adalah mantan trader, filsuf, ahli statistik, sekaligus analis risiko. Buku ini yang pertama dari seri “Incerto”-nya, disusul mahakaryanya \"The Black Swan\" (2007), \"Antifragile\" (2012), dan \"Skin in the Game\" (2018).\nFooled by Randomness dipilih oleh Fortune sebagai salah satu dari \"75 Smartest Books of All Time.\" USA Today mencatat bahwa banyak kritik yang diangkat dalam buku ini terhadap industri finansial terbukti benar.\nGaya menulis Taleb khas—jenaka, kadang angkuh, sering filosofis, selalu memancing pikiran. Dia menulis bukan sebagai buku teks akademis, tapi sebagai renungan pribadi orang yang menghabiskan hidupnya bergulat dengan ketidakpastian.\nUntuk pemahaman penuh dari ide-ide revolusioner Taleb, sangat disarankan membaca buku aslinya. Ia penuh dengan referensi filosofis, anekdot personal, dan nuansa yang tidak bisa sepenuhnya ditangkap dalam ringkasan.\nRingkasan ini disusun untuk memberikan esensi dari pemikiran Taleb, tetapi pengalaman membaca langsung—berdebat dengan ide-idenya, merasa terganggu oleh skeptisismenya, dan akhirnya melihat dunia dengan cara yang berbeda—adalah sesuatu yang tidak bisa digantikan.\nSekarang pergilah dan hidup dengan kerendahan hati bahwa Anda tidak tahu sebanyak yang Anda kira.\nDan itu membuat Anda lebih bijaksana daripada mereka yang berpikir mereka tahu segalanya.", [["f15library", "https://www.f15library.com/books/fooled-randomness"]], "fooled-randomness", 0, 0, "Investasi & Saham"], [23, 23, "Security Analysis", "Benjamin Graham & David Dodd", 0, 14, "../assets/eb2bec0f7aab91c6e174dba4.webp", "Sebuah Buku yang Lahir dari Kehancuran\n\n\"Security Analysis\" pertama kali diterbitkan tahun 1934 oleh Benjamin Graham dan David Dodd, keduanya profesor di Columbia Business School.\nBuku ini ditulis sebagai buku ajar untuk investor profesional, tapi ternyata menjadi fondasi intelektual untuk seluruh disiplin value investing.\nBenjamin Graham (1894-1976) sering disebut \"Bapak Value Investing.\" Dia tidak hanya menulis tentang investasi—dia mempraktikkannya. Dari tahun 1936-1956, Graham-Newman Corporation (perusahaan investasinya) menghasilkan return rata-rata 14.7% per tahun setelah biaya, mengalahkan pasar secara signifikan.\nMurid-muridnya termasuk Warren Buffett, yang menyebut Graham sebagai \"orang kedua paling berpengaruh dalam hidupnya\" (setelah ayahnya).\nDavid Dodd (1895-1988) adalah rekan Graham di Columbia dan salah satu penulis Security Analysis. Dia mengajar value investing di Columbia selama lebih dari 50 tahun.\nBuku ini telah melalui tujuh edisi (edisi terbaru 2023 diedit oleh Seth Klarman). Meskipun beberapa contoh terasa dated (banyak referensi ke obligasi kereta api tahun 1930-an), prinsip-prinsip inti tetap sangat relevan.\nUntuk pemahaman lengkap tentang value investing yang mendalam, sangat disarankan membaca buku aslinya. Ini bukan buku ringan—lebih dari 700 halaman dengan analisis detail. Tapi bagi mereka yang serius tentang investasi, ini adalah investasi waktu terbaik yang bisa Anda buat.\nBuku pendamping yang lebih mudah dicerna adalah \"The Intelligent Investor\" (1949), juga oleh Graham, yang Warren Buffett sebut \"buku terbaik tentang investasi yang pernah ditulis.\"\nSekarang pergilah dan investasi dengan bijaksana. Dengan analisis. Dengan margin of safety.\nSeperti yang Graham tulis: \"Margin of Safety adalah konsep sentral investasi.\"\nDan dengan itu, Anda punya fondasi untuk sukses investasi seumur hidup.", [["f15library", "https://www.f15library.com/books/security-analysis"]], "security-analysis", 0, 0, "Investasi & Saham"], [24, 24, "Common Stocks and Uncommon Profits", "Philip Fisher", 0, 15, "../assets/851aea12a55178084bd7f635.webp", "Motorola, 1955—Keputusan yang Mengubah Segalanya\n\n\"Common Stocks and Uncommon Profits\" pertama kali diterbitkan pada tahun 1958 dan tetap dicetak hingga hari ini—lebih dari 65 tahun kemudian.\nPhilip Arthur Fisher (1907-2004) memulai karirnya di tahun 1928 dan tetap aktif hingga 1999—karir 71 tahun yang luar biasa. Dia mendirikan Fisher & Company, perusahaan manajemen investasi, dan menjadi salah satu dari hanya tiga orang yang pernah mengajar mata kuliah investasi di Stanford Graduate School of Business.\nBuku ini sangat berpengaruh sehingga Warren Buffett—investor paling sukses sepanjang masa—merekomendasikan buku ini lebih dari buku lain mana pun.\nEdisi terbaru juga mencakup kontribusi dari Ken Fisher, anak Philip Fisher yang sendiri menjadi investor terkenal, yang memberikan perspektif tambahan tentang prinsip-prinsip ayahnya.\nUntuk pemahaman lengkap tentang filosofi investasi yang mengubah dunia, sangat disarankan membaca buku aslinya. Fisher menulis dengan jelas dan langsung—tidak ada jargon yang tidak perlu, hanya kebijaksanaan praktis dari puluhan tahun pengalaman.\nRingkasan ini memberikan sari dari ide-ide Fisher, tetapi buku lengkapnya penuh dengan contoh spesifik, studi kasus, dan nuansa yang akan memperdalam pemahaman Anda.\nSekarang pergilah dan temukan Motorola Anda.\nPerusahaan luar biasa yang akan Anda pegang selama puluhan tahun. Perusahaan yang akan mengubah hidup finansial Anda.\nMereka ada di luar sana. Anda hanya perlu tahu cara menemukannya.\nDan sekarang, berkat Philip Fisher, Anda tahu caranya.", [["f15library", "https://www.f15library.com/books/common-stocks-and-uncommon-profits"]], "common-stocks-and-uncommon-profits", 0, 0, "Investasi & Saham"]];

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
          {b[5] ? <div className="bp-dmeta"><b>Lama baca ringkasan:</b> {b[5]} menit</div> : null}
          {b[11] ? <div className="bp-dmeta"><b>Goodreads:</b> {rating(b)}</div> : null}
          
          <Chips b={b} genre={genre} />
        </div>
      </div>
      {b[7] ? (
        <div className="bp-syn">
          <div className="bp-lbl">Tentang buku (teks asli f15library)</div>
          <p>{b[7]}</p>
        </div>
      ) : null}
      <div className="bp-links">
        <div className="bp-lbl">Link sumber</div>
        {b[8].map((s, i) => (
          <a key={i} className="bp-link" href={s[1]} target="_blank" rel="noopener noreferrer">
            <span className="bp-lname" style={{ color: SRC_COLOR[s[0]] || TEAL_D }}>{s[0]}</span>
            <span className="bp-lmet">Buka ringkasan di f15library</span>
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
      <div className="bp-au">{b[5] ? b[5] + " menit baca" : ""}</div>
      <Chips b={b} genre={genre} />
      <a className="bp-golink" href={"https://www.f15library.com/books/" + b[9]} target="_blank" rel="noopener noreferrer" onClick={(e: MouseEvent<HTMLAnchorElement>) => e.stopPropagation()}>f15library ↗</a>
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
      <p className="bp-note">Ketuk buku untuk melihat detail, tentang buku, dan link ke f15library.</p>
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
        <div className="bp-stat"><b>{fmtNum(STATS.total)}</b><span>buku</span></div>
        <div className="bp-stat"><b>{fmtNum(STATS.covers)}</b><span>dengan sampul asli</span></div>
        <div className="bp-stat"><b>{fmtNum(STATS.free)}</b><span>rak topik</span></div>
        <div className="bp-stat"><b>f15library</b><span>sumber ringkasan</span></div>
      </div>
      <section className="bp-block">
        <h2 className="bp-h2">Tentang rak ini</h2>
<p className="bp-note">Semua buku kategori Wealth &amp; Finance dari f15library.com, ditambah buku populer investasi, trading, dan makroekonomi yang sudah ada di rak ini sebelumnya. Buku terpopuler ada di urutan atas, disusul buku lainnya. Tiap buku tertaut ke ringkasan Indonesianya di f15library; judul ganda dan edisi yang sama sudah digabung.</p>
        <p className="bp-note">Judul yang sama oleh penulis berbeda (misalnya beberapa buku berjudul "Money") adalah buku yang berbeda, jadi tetap ditampilkan masing-masing. Sampul asli ditampilkan bila ada; buku tanpa sampul tampil sebagai kartu teks.</p>
      </section>
      <section className="bp-block">
        <h2 className="bp-h2">Rak per topik</h2>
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
  ".bp-syn{border:2px solid " + TEAL + ";border-radius:16px;background:#f4fcfb;padding:10px 12px;font-size:14px;line-height:1.55;overflow-wrap:anywhere;white-space:pre-line}",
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
  ".bp-golink{align-self:flex-start;margin-top:3px;font-size:10.5px;font-weight:800;color:" + CORAL_D + ";text-decoration:none;border-bottom:1.5px solid " + CORAL + "}",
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
