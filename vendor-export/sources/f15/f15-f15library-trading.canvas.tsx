import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent, type MouseEvent } from "grok/canvas";

// Book: [id, rank, title, author, year, readMinutes, cover, desc, srcs [[name,url]], slug, grAvg, grCount, shelf]
type Src = [string, string];
type Book = [number, number, string, string, number, number, string, string, Src[], string, number, number, string];
type Nav = { key: string; title: string; url: string; current: boolean };

const KIND: string = "genre";
const TITLE = "f15library · Investasi & Trading — Trading";
const SUMMARY = "16 buku trading dari f15library, dengan sampul asli dan link ke tiap buku.";
const KICKER = "F15LIBRARY · TRADING";
const SUB = "16 buku · buku terpopuler di urutan atas · ketuk buku untuk detail dan link f15library";
const NAV: Nav[] = [{"key": "home", "title": "Beranda", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ff5e0d60-f2d0-4ad8-9c8c-9d07d78deb96", "current": false}, {"key": "inv", "title": "Investasi & Saham", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/44913b80-6d78-481a-94a7-08754dae16a3", "current": false}, {"key": "trd", "title": "Trading", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/fbddd302-4994-40c9-b107-8c68072c434f", "current": true}, {"key": "mac", "title": "Makro Ekonomi", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c60434f0-7a22-477f-8f87-fc29f774756e", "current": false}, {"key": "per", "title": "Keuangan Pribadi & Bisnis", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eac3b4fb-698f-473f-ae22-0d7f5e8dac41", "current": false}];
const SHELVES: { title: string; sub: string; url: string; n: number }[] = [];
const STATS: { total: number; covers: number; free: number; borrow: number; genres: number; src: [string, number][] } = {"total": 426, "covers": 426, "free": 4, "borrow": 0, "genres": 4, "src": []};
const BOOKS: Book[] = [[12, 1, "Trading in the Zone", "Mark Douglas", 0, 12, "../assets/e4769dd2e03d1f46a436e15d.webp", "Rahasia Konsistensi Ada di Pikiran, Bukan Grafik\n\nTrading in the Zone: Master the Market with Confidence, Discipline, and a Winning Attitude ditulis oleh Mark Douglas, pelatih psikologi trading asal Amerika Serikat yang juga menulis The Disciplined Trader (1990). Buku ini pertama kali terbit pada tahun 2000 oleh New York Institute of Finance (Prentice Hall), dengan tebal sekitar 240 halaman.", [["f15library", "https://www.f15library.com/books/trading-in-the-zone"]], "trading-in-the-zone", 0, 0, "Trading"], [28, 2, "Reminiscences of a Stock Operator", "Edwin Lefèvre", 0, 13, "../assets/f628a26ab46e6cae54c60616.webp", "Kisah Spekulan Legendaris Wall Street\n\nReminiscences of a Stock Operator ditulis oleh Edwin Lefèvre, jurnalis dan penulis Amerika yang banyak meliput dunia Wall Street. Kisah ini awalnya dimuat berseri di majalah The Saturday Evening Post, lalu diterbitkan sebagai buku pada tahun 1923 oleh George H. Doran Company, New York, sekitar 299 halaman. Dituturkan sebagai memoar fiktif tokoh Larry Livingston yang didasarkan pada kehidupan Jesse Livermore, buku ini menjadi salah satu bacaan klasik paling dihormati di kalangan trader dan investor, dan terus dicetak ulang hingga kini.", [["f15library", "https://www.f15library.com/books/reminiscences-of-a-stock-operator"]], "reminiscences-of-a-stock-operator", 0, 0, "Trading"], [29, 3, "Market Wizards", "Jack D. Schwager", 0, 13, "../assets/0b8512542cf93784758c327c.webp", "Pelajaran dari Para Trader Terhebat di Dunia\n\nJudul lengkap: Market Wizards: Interviews with Top Traders\nPenulis: Jack D. Schwager, analis pasar futures dan pengelola dana yang kemudian melanjutkan seri ini dengan The New Market Wizards dan beberapa judul lanjutan.\nTahun terbit: 1989\nPenerbit: New York Institute of Finance (edisi pembaruan diterbitkan oleh Wiley pada 2012)\nJumlah halaman: sekitar 450-an halaman\nBuku ini berisi wawancara dengan belasan trader top Amerika di pasar futures, mata uang, saham, dan lantai bursa, ditutup dengan bab tentang psikologi trading.", [["f15library", "https://www.f15library.com/books/market-wizards"]], "market-wizards", 0, 0, "Trading"], [49, 4, "How to Make Money in Stocks", "William J. O'Neil", 0, 12, "../assets/b918a918ad44a818135db5f8.webp", "Rahasia Saham Pemenang Sebelum Meroket\n\nHow to Make Money in Stocks: A Winning System in Good Times and Bad ditulis oleh William J. O'Neil (1933–2023), investor dan pengusaha asal Amerika Serikat. Ia mendirikan perusahaan riset William O'Neil + Co. pada 1960-an, sempat menjadi salah satu orang termuda yang membeli kursi keanggotaan di Bursa Efek New York, dan pada 1984 mendirikan surat kabar keuangan Investor's Business Daily.\nBuku ini pertama kali terbit pada 1988 oleh McGraw-Hill dan terus diperbarui. Edisi keempat yang terbit pada 2009 memiliki sekitar 464 halaman, dilengkapi studi saham-saham pemenang terbesar dari rentang lebih dari satu abad serta puluhan contoh grafik.\nMetode CAN SLIM yang diperkenalkan di dalamnya menjadi salah satu pendekatan investasi saham pertumbuhan paling berpengaruh di dunia. Buku ini terjual jutaan eksemplar, diterjemahkan ke berbagai bahasa, dan menginspirasi generasi trader serta investor—termasuk sejumlah juara kompetisi investasi—untuk memadukan analisis fundamental dengan pembacaan grafik harga.", [["f15library", "https://www.f15library.com/books/how-to-make-money-in-stocks"]], "how-to-make-money-in-stocks", 0, 0, "Trading"], [50, 5, "Trade Like a Stock Market Wizard", "Mark Minervini", 0, 12, "../assets/3c0a1fa17fdb3a495cea64f5.webp", "Menangkap Saham Super di Waktu yang Tepat\n\nTrade Like a Stock Market Wizard: How to Achieve Super Performance in Stocks in Any Market ditulis oleh Mark Minervini, trader saham asal Amerika Serikat yang belajar secara otodidak dan memulai kariernya dengan modal kecil. Ia menjuarai U.S. Investing Championship pada 1997 dan kembali menjuarainya pada 2021, serta ditampilkan dalam buku Stock Market Wizards karya Jack D. Schwager.\nBuku ini diterbitkan oleh McGraw-Hill pada 2013 dengan tebal sekitar 330-an halaman. Di dalamnya diperkenalkan metode SEPA, Trend Template, analisis empat tahap pergerakan saham, serta Volatility Contraction Pattern (VCP), lengkap dengan puluhan contoh grafik saham-saham berkinerja super.\nSejak terbit, buku ini menjadi salah satu rujukan utama trader momentum dan saham pertumbuhan di seluruh dunia. Istilah seperti \"VCP\" dan \"Trend Template\" kini lazim dipakai di komunitas trading lintas negara, dan Minervini melanjutkan gagasannya lewat buku Think & Trade Like a Champion serta Mindset Secrets for Winning.", [["f15library", "https://www.f15library.com/books/trade-like-a-stock-market-wizard"]], "trade-like-a-stock-market-wizard", 0, 0, "Trading"], [76, 6, "The Greatest Trade Ever", "Gregory Zuckerman", 0, 12, "../assets/cd6996c1f5f22fbec90ea70a.webp", "Taruhan melawan pasar perumahan yang jadi legenda\n\nThe Greatest Trade Ever: The Behind-the-Scenes Story of How John Paulson Defied Wall Street and Made Financial History ditulis oleh Gregory Zuckerman, jurnalis senior The Wall Street Journal. Buku ini diterbitkan oleh Broadway Business (Crown Publishing Group) pada November 2009, dengan tebal sekitar 300 halaman.", [["f15library", "https://www.f15library.com/books/the-greatest-trade-ever"]], "the-greatest-trade-ever", 0, 0, "Trading"], [77, 7, "How to Day Trade for a Living", "Andrew Aziz", 0, 12, "../assets/1f6a6ad1e17bba61ad4daa4b.webp", "Sembilan dari Sepuluh Orang Gagal di Sini\n\nTerbit pada 2016 dengan anak judul yang menyebutnya panduan pemula untuk alat dan siasat berdagang, pengelolaan uang, disiplin, serta kejiwaan seorang pedagang. Ia menjadi salah satu bacaan perdagangan harian terlaris di dunia, khususnya bagi pemula.\nAndrew Aziz pedagang saham asal Kanada sekaligus pendiri sebuah komunitas pedagang saham di dunia maya. Berlatar sebagai ilmuwan dan insinyur kimia, dia membawa cara kerja yang tertata dan berpijak pada aturan ke dunia perdagangan saham. Gaya menulisnya lugas, tanpa basa-basi, dan diperkaya pengalamannya sendiri.\nYang membuatnya menonjol adalah keputusannya untuk tidak membanjiri pembacanya dengan puluhan petunjuk teknis yang rumit. Ia justru mempersempit perhatian ke beberapa siasat saja, lalu menyambungkannya langsung dengan patokan memilih saham, aturan menjalankannya, dan cara mengendalikan bahaya.\nSatu hal penting yang perlu kamu catat. Aslinya sendiri memuat peringatan bahaya yang tegas: berdagang saham mengandung kemungkinan rugi yang sangat besar, dan tulisannya bukan nasihat investasi.\nYang kamu baca di sini pun sifatnya memperkenalkan isinya, bukan ajakan atau dorongan untuk ikut berdagang. Keputusan keuangan apa pun sebaiknya kamu timbang matang-matang, dan sebaiknya dengan bantuan penasihat yang memang berwenang untuk itu.\nSeluruh siasatnya, contoh grafiknya, dan seluk-beluk teknis menjalankannya bisa kamu baca utuh di aslinya.\nCocok untuk kamu yang tertarik pada perdagangan saham dan ingin tahu lebih dulu apa yang sebenarnya dituntut dari orang yang menekuninya.", [["f15library", "https://www.f15library.com/books/how-to-day-trade-for-a-living"]], "how-to-day-trade-for-a-living", 0, 0, "Trading"], [78, 8, "Trading for a Living", "Alexander Elder", 0, 12, "../assets/b08accc9ee646a40d31e12ac.webp", "Pikiran, Metode, dan Uang Seorang Trader\n\nTrading for a Living: Psychology, Trading Tactics, Money Management ditulis oleh Dr. Alexander Elder, psikiater sekaligus trader profesional. Ia lahir di Leningrad (kini St. Petersburg), tumbuh di Estonia, dan bekerja sebagai dokter kapal Uni Soviet sebelum melarikan diri saat kapalnya berlabuh di Afrika, lalu memperoleh suaka politik di Amerika Serikat. Di New York ia berpraktik sebagai psikiater sambil mendalami trading, kemudian mendirikan lembaga pelatihan bagi para trader.\nBuku ini diterbitkan oleh John Wiley & Sons pada 1993 dengan tebal sekitar 290 halaman. Pada 2014 terbit edisi revisi berjudul The New Trading for a Living, yang memperbarui contoh grafik dan mempertajam bagian manajemen risiko, termasuk aturan 2% dan 6%.\nPerpaduan unik antara psikologi, analisis teknikal, dan manajemen uang menjadikan buku ini salah satu klasik dunia trading. Ia diterjemahkan ke banyak bahasa dan hingga kini masih menjadi bacaan wajib bagi trader saham, komoditas, maupun valuta asing yang ingin bertahan lama di pasar.", [["f15library", "https://www.f15library.com/books/trading-for-a-living"]], "trading-for-a-living", 0, 0, "Trading"], [79, 9, "Come Into My Trading Room", "Dr. Alexander Elder", 0, 16, "../assets/d0fb5c4b1621d6aa2d71dba3.webp", "Undangan ke Ruang Rahasia\n\nCome Into My Trading Room: A Complete Guide to Trading ditulis oleh Dr. Alexander Elder dan pertama kali diterbitkan pada tahun 2002, sembilan tahun setelah buku larisnya di pasar internasional, \"Trading for a Living.\"\nDr. Alexander Elder adalah kombinasi unik: trader profesional, ahli analisis teknikal, dan psikiater praktis. Latar belakang psikiatrinya memberikan perspektif unik tentang aspek emosional trading yang sering diabaikan oleh buku-buku teknis lainnya.\nIa adalah pendiri Financial Trading Inc., yang menyelenggarakan pelatihan trading intensif untuk trader di seluruh dunia. Buku pertamanya \"Trading for a Living\" dan Study Guide-nya telah terjual lebih dari 160.000 eksemplar dan diterjemahkan ke sembilan bahasa.\n\"Come Into My Trading Room\" adalah evolusi dari pekerjaan sebelumnya, dengan fokus lebih dalam pada integrasi tiga M (Mind, Method, Money) dan transparansi luar biasa dalam membagikan trade pribadi Dr. Elder.\nBuku ini dilengkapi dengan Study Guide terpisah yang berisi 100 pertanyaan dan jawaban serta hampir 50 grafik untuk menguji pemahaman Anda tentang sembilan area kunci trading. Dr. Elder sangat menyarankan untuk mengerjakan Study Guide sebelum mempertaruhkan satu dolar pun di pasar.\nUntuk pembelajaran mendalam dan pemahaman penuh tentang sistem trading Dr. Elder, sangat disarankan membaca buku aslinya. Ringkasan ini memberikan gambaran menyeluruh, tetapi detail, nuansa, dan studi kasus lengkap hanya bisa ditemukan dalam buku asli.\nSekarang adalah waktu Anda untuk memulai perjalanan trading yang serius.\nPelajari. Praktikkan. Lindungi modal. Dan trading dengan disiplin.", [["f15library", "https://www.f15library.com/books/come-my-trading-room"]], "come-my-trading-room", 0, 0, "Trading"], [90, 10, "The Man Who Solved the Market", "Gregory Zuckerman", 0, 12, "../assets/5927470d9cc47ef12d85f25b.webp", "Matematikawan yang Menaklukkan Wall Street\n\nThe Man Who Solved the Market: How Jim Simons Launched the Quant Revolution ditulis oleh Gregory Zuckerman dan diterbitkan pada 2019 oleh Portfolio (Penguin). Edisi aslinya sekitar 350-an halaman.\nGregory Zuckerman adalah jurnalis senior The Wall Street Journal yang telah lama meliput dunia keuangan dan hedge fund. Ia juga menulis The Greatest Trade Ever, kisah investor John Paulson yang meraup untung besar dari runtuhnya pasar perumahan Amerika.\nRenaissance Technologies terkenal sangat tertutup, sehingga kisah ini disusun dari ratusan wawancara dengan karyawan, mantan karyawan, dan orang-orang di sekitar Simons. Jim Simons wafat pada Mei 2024, beberapa tahun setelah buku ini terbit.", [["f15library", "https://www.f15library.com/books/the-man-who-solved-the-market"]], "the-man-who-solved-the-market", 0, 0, "Trading"], [112, 11, "The Little Book of Market Wizards", "Jack D. Schwager", 0, 12, "../assets/9a5fbe9e9e8dea1fc118a862.webp", "Rahasia Para Trader Terhebat Dunia\n\nThe Little Book of Market Wizards: Lessons from the Greatest Traders ditulis oleh Jack D. Schwager dan diterbitkan oleh Wiley pada 2014 sebagai bagian dari seri \"Little Book, Big Profits\". Buku ringkas ini menyaring pelajaran dari wawancara dengan hampir empat lusin trader top dunia yang sebelumnya dimuat dalam empat buku seri Market Wizards, dan menyajikannya dalam 23 bab pendek bertema.\nSchwager adalah salah satu penulis paling terkenal di bidang trading. Seri Market Wizards dimulai dengan Market Wizards (1989), lalu The New Market Wizards (1992), Stock Market Wizards (2001), dan Hedge Fund Market Wizards (2012). Ia lama berkarier sebagai direktur riset futures di sejumlah firma Wall Street, mengelola dana, dan kemudian ikut mendirikan FundSeeder, platform untuk menemukan bakat trading.\nSeri Market Wizards dianggap sebagai bacaan klasik bagi trader di seluruh dunia. The Little Book of Market Wizards sering direkomendasikan sebagai pintu masuk bagi pemula, sekaligus bahan pengingat yang ringkas bagi mereka yang sudah membaca seri lengkapnya.", [["f15library", "https://www.f15library.com/books/the-little-book-of-market-wizards"]], "the-little-book-of-market-wizards", 0, 0, "Trading"], [127, 12, "What I Learned Losing a Million Dollars", "Jim Paul, Brendan Moynihan", 0, 14, "../assets/4b06d98f046badd76108f4bd.webp", "Pelajaran Mahal dari Kehilangan Sejuta Dolar\n\nWhat I Learned Losing a Million Dollars ditulis oleh Jim Paul dan Brendan Moynihan. Buku ini pertama kali terbit pada 1994, lalu diterbitkan ulang oleh Columbia Business School Publishing (Columbia University Press) pada 2013 dengan kata pengantar dari Jack D. Schwager, penulis seri Market Wizards. Edisi Columbia setebal 192 halaman dan terbagi menjadi tiga bagian: kisah hidup Jim Paul, pelajaran psikologis tentang kerugian, risiko, dan kerumunan, serta bab penutup tentang aturan dan alat untuk mengelola risiko.\nJim Paul (1943–2001) menghabiskan sekitar 25 tahun di industri kontrak berjangka sebagai pialang ritel, trader lantai bursa, dan direktur riset. Ia pernah duduk di Dewan Gubernur dan Komite Eksekutif Chicago Mercantile Exchange, dan di akhir kariernya menjabat sebagai first vice president yang memimpin unit energi internasional Morgan Stanley Dean Witter di New York. Brendan Moynihan adalah managing director di Marketfield Asset Management, pengajar keuangan di Owen Graduate School of Management, Vanderbilt University, dan penulis Financial Origami: How the Wall Street Model Broke.\nEdisi 2013 meraih medali emas Axiom Business Book Award 2014. Nassim Nicholas Taleb menyebutnya salah satu dari sedikit buku keuangan yang \"tidak bersifat penipuan\", sementara Tim Ferriss kerap merekomendasikannya sebagai salah satu buku yang paling memengaruhi caranya berinvestasi. Hingga kini, buku ini tetap menjadi bacaan wajib bagi trader dan investor yang ingin memahami bahwa musuh terbesar di pasar sering kali adalah diri sendiri.", [["f15library", "https://www.f15library.com/books/what-i-learned-losing-a-million-dollars"]], "what-i-learned-losing-a-million-dollars", 0, 0, "Trading"], [148, 13, "The Trading Game", "Gary Stevenson", 0, 15, "../assets/7a15eade577aaa9aadfe9bcf.webp", "£300 Juta dalam Satu Tahun—dan Mengapa Itu Membuatnya Sakit\n\n\"The Trading Game: A Confession\" diterbitkan pada tahun 2024 dan langsung jadi buku laris internasional.\nGary Stevenson adalah mantan trader Citibank yang kini jadi ekonom dan aktivis. Setelah meninggalkan dunia trading pada 2014, dia membuat kanal YouTube \"Garys Economics\" yang sekarang punya ratusan ribu pelanggan.\nBuku ini unik karena menyodorkan sudut pandang orang dalam tentang dunia trading dan ketimpangan—ditulis oleh seseorang yang benar-benar ada di sana, di puncak, dan memilih untuk meninggalkannya.\nGary sekarang menghabiskan waktunya untuk mengajar soal ekonomi, ketimpangan, dan kebijakan publik—mencoba memakai pengalaman dan panggungnya untuk membuat perubahan sistemik.\nUntuk pemahaman mendalam tentang sistem keuangan global, ketimpangan, dan pengalaman pribadi yang mengharukan, sangat disarankan membaca buku aslinya. Gary menulis dengan jujur, tanpa disaring, dan dengan perpaduan langka antara keahlian teknis dan kejujuran emosional.\nRingkasan ini menangkap argumen dan perjalanan utamanya, tetapi buku lengkapnya memberikan rincian, nuansa, dan kisah pribadi yang tidak bisa sepenuhnya ditangkap dalam ringkasan.\nSekarang pergilah dan pikirkan: Dalam permainan apa Anda bermain? Dan apakah permainan itu adil?\nKarena seperti yang Gary buktikan: Kadang keberanian terbesar adalah berjalan menjauh dari meja yang penuh tumpukan chip—begitu Anda sadar permainannya dicurangi.", [["f15library", "https://www.f15library.com/books/trading-game"]], "trading-game", 0, 0, "Trading"], [149, 14, "Market Mind Games", "Denise Shull", 0, 15, "../assets/8ca43ea6c4b146b603a05137.webp", "Emosi Bukan Musuh Saat Berinvestasi\n\nMarket Mind Games: A Radical Psychology of Investing, Trading and Risk ditulis oleh Denise Shull dan diterbitkan oleh McGraw-Hill pada Januari 2012. Buku ini memadukan ilmu saraf, neuroekonomi, dan psikoanalisis untuk menjelaskan peran emosi dalam pengambilan keputusan di pasar keuangan. Selain penjelasan konsep dan kisah klien, buku ini juga dirajut dengan cerita fiksi tentang para trader yang menerapkan pendekatan tersebut.\nDenise Shull meraih gelar master dari program ilmu sosial University of Chicago dengan fokus pada biopsikologi, bidang yang menghubungkan ilmu saraf dengan gagasan psikoanalisis tentang pikiran bawah sadar. Ia pernah bekerja di IBM, lalu menghabiskan sekitar satu dekade sebagai trader dan pengelola meja trading. Sejak 2004 ia menjadi pelatih performa bagi para pelaku Wall Street dan mendirikan The ReThink Group.\nPendekatan Shull yang memandang emosi sebagai data, bukan musuh, membuatnya dikenal luas di dunia keuangan. Ia juga menjadi salah satu inspirasi tokoh Wendy Rhoades, pelatih performa dalam serial televisi Billions, dan ikut menjadi konsultan untuk serial tersebut. Gagasan Market Mind Games kemudian banyak dirujuk dalam pembahasan psikologi trading dan disarikan oleh berbagai layanan ringkasan buku seperti Blinkist.", [["f15library", "https://www.f15library.com/books/market-mind-games"]], "market-mind-games", 0, 0, "Trading"], [162, 15, "The Alchemy of Finance", "George Soros", 0, 14, "../assets/3ffdfeed22931da08e8b6844.webp", "Pria yang Mematahkan Bank of England\n\n\"The Alchemy of Finance\" pertama kali diterbitkan tahun 1987 dan direvisi dengan pengantar baru pada 1994 dan 2003.\nGeorge Soros adalah salah satu investor paling sukses dan kontroversial dalam sejarah. Lahir di Hongaria tahun 1930, dia selamat dari Nazi occupation dan pindah ke London, lalu New York.\nDia mendirikan Quantum Fund pada 1973, yang menjadi salah satu hedge fund paling sukses sepanjang masa. Selain berinvestasi, Soros juga dermawan besar—menyumbangkan lebih dari $32 miliar untuk pendidikan, demokrasi, dan hak asasi manusia lewat Open Society Foundations.\nBuku ini bukan bacaan ringan—Soros mengandaikan pembacanya sudah punya bekal ekonomi dan filsafat. Tapi hasilnya sepadan: Anda mendapat akses ke cara berpikir yang menghasilkan miliaran dolar.\nUntuk pemahaman lengkap tentang refleksivitas dan aplikasinya, sangat disarankan membaca buku aslinya. Ringkasan ini menangkap konsep inti, tapi buku lengkapnya memberikan nuansa filosofis, detail perdagangan, dan contoh-contoh yang akan mengubah cara Anda melihat pasar.\nSekarang tutup ringkasan ini dan lihat portfolio Anda dengan mata baru.\nDimana ketidakseimbangan yang Anda abaikan?\nBias apa yang Anda pegang tanpa bukti?\nHypothesis apa yang perlu Anda test?\nSeperti Soros katakan: \"Markets are constantly in a state of uncertainty and flux, and money is made by discounting the obvious and betting on the unexpected.\"\nSelamat berburu ketidakseimbangan.", [["f15library", "https://www.f15library.com/books/alchemy-finance"]], "alchemy-finance", 0, 0, "Trading"], [403, 16, "The Risk Worth Taking", "Teri Ijeoma", 0, 15, "../assets/eafe231ff80cd4ec3e5af2bc.webp", "Lepas dari Burnout, Merdeka Lewat Trading Terukur\n\nThe Risk Worth Taking: A Story of Breaking Free and Trading for a Life You Love ditulis oleh Teri Ijeoma dan terbit pada Juli 2026 dalam edisi hardcover setebal sekitar 272 halaman, lewat Forefront Books (dengan lini Frederick Douglass Books). Kata pengantarnya ditulis Tiffany \"The Budgetnista\" Aliche. Buku ini berbentuk parabel: kisah fiksi tentang Erin yang di dalamnya disisipi pelajaran trading nyata, mulai dari kerangka Empat C sampai rencana tujuh langkah.\nTeri Ijeoma adalah lulusan manajemen sains dari MIT dengan gelar magister media dan komunikasi dari Dallas Theological Seminary. Ia pernah menjadi pendeta pemuda lalu wakil kepala sekolah dasar yang kelelahan, sebelum beralih menjadi trader penuh waktu dan pendidik keuangan. Setelah kematian seorang sahabat dekat, ia menulis dua kata di jurnalnya—trade dan travel—yang kemudian menjadi nama program kursusnya, Trade & Travel. Kisah Erin terinspirasi longgar dari perjalanan hidupnya sendiri; ia memilih format cerita karena draf panduan teknis yang ia tulis sebelumnya terasa membosankan.\nBuku ini dipromosikan sebagai bestseller New York Times dan didukung sejumlah tokoh, antara lain aktris Jurnee Smollett dan penulis Amy Porterfield. Sasarannya adalah para \"burnout overachiever\"—sukses di atas kertas tetapi merasa tak punya pilihan—serta pemula yang penasaran pada trading namun masih gentar.", [["f15library", "https://www.f15library.com/books/the-risk-worth-taking"]], "the-risk-worth-taking", 0, 0, "Trading"]];
const TOP: Book[] = [[12, 1, "Trading in the Zone", "Mark Douglas", 0, 12, "../assets/e4769dd2e03d1f46a436e15d.webp", "Rahasia Konsistensi Ada di Pikiran, Bukan Grafik\n\nTrading in the Zone: Master the Market with Confidence, Discipline, and a Winning Attitude ditulis oleh Mark Douglas, pelatih psikologi trading asal Amerika Serikat yang juga menulis The Disciplined Trader (1990). Buku ini pertama kali terbit pada tahun 2000 oleh New York Institute of Finance (Prentice Hall), dengan tebal sekitar 240 halaman.", [["f15library", "https://www.f15library.com/books/trading-in-the-zone"]], "trading-in-the-zone", 0, 0, "Trading"], [28, 2, "Reminiscences of a Stock Operator", "Edwin Lefèvre", 0, 13, "../assets/f628a26ab46e6cae54c60616.webp", "Kisah Spekulan Legendaris Wall Street\n\nReminiscences of a Stock Operator ditulis oleh Edwin Lefèvre, jurnalis dan penulis Amerika yang banyak meliput dunia Wall Street. Kisah ini awalnya dimuat berseri di majalah The Saturday Evening Post, lalu diterbitkan sebagai buku pada tahun 1923 oleh George H. Doran Company, New York, sekitar 299 halaman. Dituturkan sebagai memoar fiktif tokoh Larry Livingston yang didasarkan pada kehidupan Jesse Livermore, buku ini menjadi salah satu bacaan klasik paling dihormati di kalangan trader dan investor, dan terus dicetak ulang hingga kini.", [["f15library", "https://www.f15library.com/books/reminiscences-of-a-stock-operator"]], "reminiscences-of-a-stock-operator", 0, 0, "Trading"], [29, 3, "Market Wizards", "Jack D. Schwager", 0, 13, "../assets/0b8512542cf93784758c327c.webp", "Pelajaran dari Para Trader Terhebat di Dunia\n\nJudul lengkap: Market Wizards: Interviews with Top Traders\nPenulis: Jack D. Schwager, analis pasar futures dan pengelola dana yang kemudian melanjutkan seri ini dengan The New Market Wizards dan beberapa judul lanjutan.\nTahun terbit: 1989\nPenerbit: New York Institute of Finance (edisi pembaruan diterbitkan oleh Wiley pada 2012)\nJumlah halaman: sekitar 450-an halaman\nBuku ini berisi wawancara dengan belasan trader top Amerika di pasar futures, mata uang, saham, dan lantai bursa, ditutup dengan bab tentang psikologi trading.", [["f15library", "https://www.f15library.com/books/market-wizards"]], "market-wizards", 0, 0, "Trading"], [49, 4, "How to Make Money in Stocks", "William J. O'Neil", 0, 12, "../assets/b918a918ad44a818135db5f8.webp", "Rahasia Saham Pemenang Sebelum Meroket\n\nHow to Make Money in Stocks: A Winning System in Good Times and Bad ditulis oleh William J. O'Neil (1933–2023), investor dan pengusaha asal Amerika Serikat. Ia mendirikan perusahaan riset William O'Neil + Co. pada 1960-an, sempat menjadi salah satu orang termuda yang membeli kursi keanggotaan di Bursa Efek New York, dan pada 1984 mendirikan surat kabar keuangan Investor's Business Daily.\nBuku ini pertama kali terbit pada 1988 oleh McGraw-Hill dan terus diperbarui. Edisi keempat yang terbit pada 2009 memiliki sekitar 464 halaman, dilengkapi studi saham-saham pemenang terbesar dari rentang lebih dari satu abad serta puluhan contoh grafik.\nMetode CAN SLIM yang diperkenalkan di dalamnya menjadi salah satu pendekatan investasi saham pertumbuhan paling berpengaruh di dunia. Buku ini terjual jutaan eksemplar, diterjemahkan ke berbagai bahasa, dan menginspirasi generasi trader serta investor—termasuk sejumlah juara kompetisi investasi—untuk memadukan analisis fundamental dengan pembacaan grafik harga.", [["f15library", "https://www.f15library.com/books/how-to-make-money-in-stocks"]], "how-to-make-money-in-stocks", 0, 0, "Trading"], [50, 5, "Trade Like a Stock Market Wizard", "Mark Minervini", 0, 12, "../assets/3c0a1fa17fdb3a495cea64f5.webp", "Menangkap Saham Super di Waktu yang Tepat\n\nTrade Like a Stock Market Wizard: How to Achieve Super Performance in Stocks in Any Market ditulis oleh Mark Minervini, trader saham asal Amerika Serikat yang belajar secara otodidak dan memulai kariernya dengan modal kecil. Ia menjuarai U.S. Investing Championship pada 1997 dan kembali menjuarainya pada 2021, serta ditampilkan dalam buku Stock Market Wizards karya Jack D. Schwager.\nBuku ini diterbitkan oleh McGraw-Hill pada 2013 dengan tebal sekitar 330-an halaman. Di dalamnya diperkenalkan metode SEPA, Trend Template, analisis empat tahap pergerakan saham, serta Volatility Contraction Pattern (VCP), lengkap dengan puluhan contoh grafik saham-saham berkinerja super.\nSejak terbit, buku ini menjadi salah satu rujukan utama trader momentum dan saham pertumbuhan di seluruh dunia. Istilah seperti \"VCP\" dan \"Trend Template\" kini lazim dipakai di komunitas trading lintas negara, dan Minervini melanjutkan gagasannya lewat buku Think & Trade Like a Champion serta Mindset Secrets for Winning.", [["f15library", "https://www.f15library.com/books/trade-like-a-stock-market-wizard"]], "trade-like-a-stock-market-wizard", 0, 0, "Trading"], [76, 6, "The Greatest Trade Ever", "Gregory Zuckerman", 0, 12, "../assets/cd6996c1f5f22fbec90ea70a.webp", "Taruhan melawan pasar perumahan yang jadi legenda\n\nThe Greatest Trade Ever: The Behind-the-Scenes Story of How John Paulson Defied Wall Street and Made Financial History ditulis oleh Gregory Zuckerman, jurnalis senior The Wall Street Journal. Buku ini diterbitkan oleh Broadway Business (Crown Publishing Group) pada November 2009, dengan tebal sekitar 300 halaman.", [["f15library", "https://www.f15library.com/books/the-greatest-trade-ever"]], "the-greatest-trade-ever", 0, 0, "Trading"], [77, 7, "How to Day Trade for a Living", "Andrew Aziz", 0, 12, "../assets/1f6a6ad1e17bba61ad4daa4b.webp", "Sembilan dari Sepuluh Orang Gagal di Sini\n\nTerbit pada 2016 dengan anak judul yang menyebutnya panduan pemula untuk alat dan siasat berdagang, pengelolaan uang, disiplin, serta kejiwaan seorang pedagang. Ia menjadi salah satu bacaan perdagangan harian terlaris di dunia, khususnya bagi pemula.\nAndrew Aziz pedagang saham asal Kanada sekaligus pendiri sebuah komunitas pedagang saham di dunia maya. Berlatar sebagai ilmuwan dan insinyur kimia, dia membawa cara kerja yang tertata dan berpijak pada aturan ke dunia perdagangan saham. Gaya menulisnya lugas, tanpa basa-basi, dan diperkaya pengalamannya sendiri.\nYang membuatnya menonjol adalah keputusannya untuk tidak membanjiri pembacanya dengan puluhan petunjuk teknis yang rumit. Ia justru mempersempit perhatian ke beberapa siasat saja, lalu menyambungkannya langsung dengan patokan memilih saham, aturan menjalankannya, dan cara mengendalikan bahaya.\nSatu hal penting yang perlu kamu catat. Aslinya sendiri memuat peringatan bahaya yang tegas: berdagang saham mengandung kemungkinan rugi yang sangat besar, dan tulisannya bukan nasihat investasi.\nYang kamu baca di sini pun sifatnya memperkenalkan isinya, bukan ajakan atau dorongan untuk ikut berdagang. Keputusan keuangan apa pun sebaiknya kamu timbang matang-matang, dan sebaiknya dengan bantuan penasihat yang memang berwenang untuk itu.\nSeluruh siasatnya, contoh grafiknya, dan seluk-beluk teknis menjalankannya bisa kamu baca utuh di aslinya.\nCocok untuk kamu yang tertarik pada perdagangan saham dan ingin tahu lebih dulu apa yang sebenarnya dituntut dari orang yang menekuninya.", [["f15library", "https://www.f15library.com/books/how-to-day-trade-for-a-living"]], "how-to-day-trade-for-a-living", 0, 0, "Trading"], [78, 8, "Trading for a Living", "Alexander Elder", 0, 12, "../assets/b08accc9ee646a40d31e12ac.webp", "Pikiran, Metode, dan Uang Seorang Trader\n\nTrading for a Living: Psychology, Trading Tactics, Money Management ditulis oleh Dr. Alexander Elder, psikiater sekaligus trader profesional. Ia lahir di Leningrad (kini St. Petersburg), tumbuh di Estonia, dan bekerja sebagai dokter kapal Uni Soviet sebelum melarikan diri saat kapalnya berlabuh di Afrika, lalu memperoleh suaka politik di Amerika Serikat. Di New York ia berpraktik sebagai psikiater sambil mendalami trading, kemudian mendirikan lembaga pelatihan bagi para trader.\nBuku ini diterbitkan oleh John Wiley & Sons pada 1993 dengan tebal sekitar 290 halaman. Pada 2014 terbit edisi revisi berjudul The New Trading for a Living, yang memperbarui contoh grafik dan mempertajam bagian manajemen risiko, termasuk aturan 2% dan 6%.\nPerpaduan unik antara psikologi, analisis teknikal, dan manajemen uang menjadikan buku ini salah satu klasik dunia trading. Ia diterjemahkan ke banyak bahasa dan hingga kini masih menjadi bacaan wajib bagi trader saham, komoditas, maupun valuta asing yang ingin bertahan lama di pasar.", [["f15library", "https://www.f15library.com/books/trading-for-a-living"]], "trading-for-a-living", 0, 0, "Trading"], [79, 9, "Come Into My Trading Room", "Dr. Alexander Elder", 0, 16, "../assets/d0fb5c4b1621d6aa2d71dba3.webp", "Undangan ke Ruang Rahasia\n\nCome Into My Trading Room: A Complete Guide to Trading ditulis oleh Dr. Alexander Elder dan pertama kali diterbitkan pada tahun 2002, sembilan tahun setelah buku larisnya di pasar internasional, \"Trading for a Living.\"\nDr. Alexander Elder adalah kombinasi unik: trader profesional, ahli analisis teknikal, dan psikiater praktis. Latar belakang psikiatrinya memberikan perspektif unik tentang aspek emosional trading yang sering diabaikan oleh buku-buku teknis lainnya.\nIa adalah pendiri Financial Trading Inc., yang menyelenggarakan pelatihan trading intensif untuk trader di seluruh dunia. Buku pertamanya \"Trading for a Living\" dan Study Guide-nya telah terjual lebih dari 160.000 eksemplar dan diterjemahkan ke sembilan bahasa.\n\"Come Into My Trading Room\" adalah evolusi dari pekerjaan sebelumnya, dengan fokus lebih dalam pada integrasi tiga M (Mind, Method, Money) dan transparansi luar biasa dalam membagikan trade pribadi Dr. Elder.\nBuku ini dilengkapi dengan Study Guide terpisah yang berisi 100 pertanyaan dan jawaban serta hampir 50 grafik untuk menguji pemahaman Anda tentang sembilan area kunci trading. Dr. Elder sangat menyarankan untuk mengerjakan Study Guide sebelum mempertaruhkan satu dolar pun di pasar.\nUntuk pembelajaran mendalam dan pemahaman penuh tentang sistem trading Dr. Elder, sangat disarankan membaca buku aslinya. Ringkasan ini memberikan gambaran menyeluruh, tetapi detail, nuansa, dan studi kasus lengkap hanya bisa ditemukan dalam buku asli.\nSekarang adalah waktu Anda untuk memulai perjalanan trading yang serius.\nPelajari. Praktikkan. Lindungi modal. Dan trading dengan disiplin.", [["f15library", "https://www.f15library.com/books/come-my-trading-room"]], "come-my-trading-room", 0, 0, "Trading"], [90, 10, "The Man Who Solved the Market", "Gregory Zuckerman", 0, 12, "../assets/5927470d9cc47ef12d85f25b.webp", "Matematikawan yang Menaklukkan Wall Street\n\nThe Man Who Solved the Market: How Jim Simons Launched the Quant Revolution ditulis oleh Gregory Zuckerman dan diterbitkan pada 2019 oleh Portfolio (Penguin). Edisi aslinya sekitar 350-an halaman.\nGregory Zuckerman adalah jurnalis senior The Wall Street Journal yang telah lama meliput dunia keuangan dan hedge fund. Ia juga menulis The Greatest Trade Ever, kisah investor John Paulson yang meraup untung besar dari runtuhnya pasar perumahan Amerika.\nRenaissance Technologies terkenal sangat tertutup, sehingga kisah ini disusun dari ratusan wawancara dengan karyawan, mantan karyawan, dan orang-orang di sekitar Simons. Jim Simons wafat pada Mei 2024, beberapa tahun setelah buku ini terbit.", [["f15library", "https://www.f15library.com/books/the-man-who-solved-the-market"]], "the-man-who-solved-the-market", 0, 0, "Trading"], [112, 11, "The Little Book of Market Wizards", "Jack D. Schwager", 0, 12, "../assets/9a5fbe9e9e8dea1fc118a862.webp", "Rahasia Para Trader Terhebat Dunia\n\nThe Little Book of Market Wizards: Lessons from the Greatest Traders ditulis oleh Jack D. Schwager dan diterbitkan oleh Wiley pada 2014 sebagai bagian dari seri \"Little Book, Big Profits\". Buku ringkas ini menyaring pelajaran dari wawancara dengan hampir empat lusin trader top dunia yang sebelumnya dimuat dalam empat buku seri Market Wizards, dan menyajikannya dalam 23 bab pendek bertema.\nSchwager adalah salah satu penulis paling terkenal di bidang trading. Seri Market Wizards dimulai dengan Market Wizards (1989), lalu The New Market Wizards (1992), Stock Market Wizards (2001), dan Hedge Fund Market Wizards (2012). Ia lama berkarier sebagai direktur riset futures di sejumlah firma Wall Street, mengelola dana, dan kemudian ikut mendirikan FundSeeder, platform untuk menemukan bakat trading.\nSeri Market Wizards dianggap sebagai bacaan klasik bagi trader di seluruh dunia. The Little Book of Market Wizards sering direkomendasikan sebagai pintu masuk bagi pemula, sekaligus bahan pengingat yang ringkas bagi mereka yang sudah membaca seri lengkapnya.", [["f15library", "https://www.f15library.com/books/the-little-book-of-market-wizards"]], "the-little-book-of-market-wizards", 0, 0, "Trading"], [127, 12, "What I Learned Losing a Million Dollars", "Jim Paul, Brendan Moynihan", 0, 14, "../assets/4b06d98f046badd76108f4bd.webp", "Pelajaran Mahal dari Kehilangan Sejuta Dolar\n\nWhat I Learned Losing a Million Dollars ditulis oleh Jim Paul dan Brendan Moynihan. Buku ini pertama kali terbit pada 1994, lalu diterbitkan ulang oleh Columbia Business School Publishing (Columbia University Press) pada 2013 dengan kata pengantar dari Jack D. Schwager, penulis seri Market Wizards. Edisi Columbia setebal 192 halaman dan terbagi menjadi tiga bagian: kisah hidup Jim Paul, pelajaran psikologis tentang kerugian, risiko, dan kerumunan, serta bab penutup tentang aturan dan alat untuk mengelola risiko.\nJim Paul (1943–2001) menghabiskan sekitar 25 tahun di industri kontrak berjangka sebagai pialang ritel, trader lantai bursa, dan direktur riset. Ia pernah duduk di Dewan Gubernur dan Komite Eksekutif Chicago Mercantile Exchange, dan di akhir kariernya menjabat sebagai first vice president yang memimpin unit energi internasional Morgan Stanley Dean Witter di New York. Brendan Moynihan adalah managing director di Marketfield Asset Management, pengajar keuangan di Owen Graduate School of Management, Vanderbilt University, dan penulis Financial Origami: How the Wall Street Model Broke.\nEdisi 2013 meraih medali emas Axiom Business Book Award 2014. Nassim Nicholas Taleb menyebutnya salah satu dari sedikit buku keuangan yang \"tidak bersifat penipuan\", sementara Tim Ferriss kerap merekomendasikannya sebagai salah satu buku yang paling memengaruhi caranya berinvestasi. Hingga kini, buku ini tetap menjadi bacaan wajib bagi trader dan investor yang ingin memahami bahwa musuh terbesar di pasar sering kali adalah diri sendiri.", [["f15library", "https://www.f15library.com/books/what-i-learned-losing-a-million-dollars"]], "what-i-learned-losing-a-million-dollars", 0, 0, "Trading"], [148, 13, "The Trading Game", "Gary Stevenson", 0, 15, "../assets/7a15eade577aaa9aadfe9bcf.webp", "£300 Juta dalam Satu Tahun—dan Mengapa Itu Membuatnya Sakit\n\n\"The Trading Game: A Confession\" diterbitkan pada tahun 2024 dan langsung jadi buku laris internasional.\nGary Stevenson adalah mantan trader Citibank yang kini jadi ekonom dan aktivis. Setelah meninggalkan dunia trading pada 2014, dia membuat kanal YouTube \"Garys Economics\" yang sekarang punya ratusan ribu pelanggan.\nBuku ini unik karena menyodorkan sudut pandang orang dalam tentang dunia trading dan ketimpangan—ditulis oleh seseorang yang benar-benar ada di sana, di puncak, dan memilih untuk meninggalkannya.\nGary sekarang menghabiskan waktunya untuk mengajar soal ekonomi, ketimpangan, dan kebijakan publik—mencoba memakai pengalaman dan panggungnya untuk membuat perubahan sistemik.\nUntuk pemahaman mendalam tentang sistem keuangan global, ketimpangan, dan pengalaman pribadi yang mengharukan, sangat disarankan membaca buku aslinya. Gary menulis dengan jujur, tanpa disaring, dan dengan perpaduan langka antara keahlian teknis dan kejujuran emosional.\nRingkasan ini menangkap argumen dan perjalanan utamanya, tetapi buku lengkapnya memberikan rincian, nuansa, dan kisah pribadi yang tidak bisa sepenuhnya ditangkap dalam ringkasan.\nSekarang pergilah dan pikirkan: Dalam permainan apa Anda bermain? Dan apakah permainan itu adil?\nKarena seperti yang Gary buktikan: Kadang keberanian terbesar adalah berjalan menjauh dari meja yang penuh tumpukan chip—begitu Anda sadar permainannya dicurangi.", [["f15library", "https://www.f15library.com/books/trading-game"]], "trading-game", 0, 0, "Trading"], [149, 14, "Market Mind Games", "Denise Shull", 0, 15, "../assets/8ca43ea6c4b146b603a05137.webp", "Emosi Bukan Musuh Saat Berinvestasi\n\nMarket Mind Games: A Radical Psychology of Investing, Trading and Risk ditulis oleh Denise Shull dan diterbitkan oleh McGraw-Hill pada Januari 2012. Buku ini memadukan ilmu saraf, neuroekonomi, dan psikoanalisis untuk menjelaskan peran emosi dalam pengambilan keputusan di pasar keuangan. Selain penjelasan konsep dan kisah klien, buku ini juga dirajut dengan cerita fiksi tentang para trader yang menerapkan pendekatan tersebut.\nDenise Shull meraih gelar master dari program ilmu sosial University of Chicago dengan fokus pada biopsikologi, bidang yang menghubungkan ilmu saraf dengan gagasan psikoanalisis tentang pikiran bawah sadar. Ia pernah bekerja di IBM, lalu menghabiskan sekitar satu dekade sebagai trader dan pengelola meja trading. Sejak 2004 ia menjadi pelatih performa bagi para pelaku Wall Street dan mendirikan The ReThink Group.\nPendekatan Shull yang memandang emosi sebagai data, bukan musuh, membuatnya dikenal luas di dunia keuangan. Ia juga menjadi salah satu inspirasi tokoh Wendy Rhoades, pelatih performa dalam serial televisi Billions, dan ikut menjadi konsultan untuk serial tersebut. Gagasan Market Mind Games kemudian banyak dirujuk dalam pembahasan psikologi trading dan disarikan oleh berbagai layanan ringkasan buku seperti Blinkist.", [["f15library", "https://www.f15library.com/books/market-mind-games"]], "market-mind-games", 0, 0, "Trading"], [162, 15, "The Alchemy of Finance", "George Soros", 0, 14, "../assets/3ffdfeed22931da08e8b6844.webp", "Pria yang Mematahkan Bank of England\n\n\"The Alchemy of Finance\" pertama kali diterbitkan tahun 1987 dan direvisi dengan pengantar baru pada 1994 dan 2003.\nGeorge Soros adalah salah satu investor paling sukses dan kontroversial dalam sejarah. Lahir di Hongaria tahun 1930, dia selamat dari Nazi occupation dan pindah ke London, lalu New York.\nDia mendirikan Quantum Fund pada 1973, yang menjadi salah satu hedge fund paling sukses sepanjang masa. Selain berinvestasi, Soros juga dermawan besar—menyumbangkan lebih dari $32 miliar untuk pendidikan, demokrasi, dan hak asasi manusia lewat Open Society Foundations.\nBuku ini bukan bacaan ringan—Soros mengandaikan pembacanya sudah punya bekal ekonomi dan filsafat. Tapi hasilnya sepadan: Anda mendapat akses ke cara berpikir yang menghasilkan miliaran dolar.\nUntuk pemahaman lengkap tentang refleksivitas dan aplikasinya, sangat disarankan membaca buku aslinya. Ringkasan ini menangkap konsep inti, tapi buku lengkapnya memberikan nuansa filosofis, detail perdagangan, dan contoh-contoh yang akan mengubah cara Anda melihat pasar.\nSekarang tutup ringkasan ini dan lihat portfolio Anda dengan mata baru.\nDimana ketidakseimbangan yang Anda abaikan?\nBias apa yang Anda pegang tanpa bukti?\nHypothesis apa yang perlu Anda test?\nSeperti Soros katakan: \"Markets are constantly in a state of uncertainty and flux, and money is made by discounting the obvious and betting on the unexpected.\"\nSelamat berburu ketidakseimbangan.", [["f15library", "https://www.f15library.com/books/alchemy-finance"]], "alchemy-finance", 0, 0, "Trading"]];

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
