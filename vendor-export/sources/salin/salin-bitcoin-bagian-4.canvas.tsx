import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Bitcoin bagian 4";
const SUB = "13 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":true,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "226", "label": "226", "title": "Bitcoin (4h) - naik bertahap sebelum penurunan besar, jual long 42K jika kotak putih jebol (balasan)", "text": "226. Bitcoin (4h) - naik bertahap sebelum penurunan besar, jual long 42K jika kotak putih jebol (balasan)\nWaktu posting: 11 Dec 2026, 10:24 WIB\nAnalisa: Balasan yang menekankan bahwa trader harus mengikuti tape. Ia tidak bisa menyarankan kapan membeli atau menjual; sebagai teknisi dengan bukti setiap call, ia hanya menyampaikan level. Ia masih berpendapat BTC naik bertahap (stair step) sebelum collapse yang jauh lebih besar. Jika 40K hilang, harga akan jauh lebih rendah, tetapi itu belum terjadi, jadi ia hanya mengandalkan TA. Jika kotak putih jebol, ia akan menjual posisi long 42K-nya. Chart 4 jam menampilkan kotak putih di sekitar retrace Fibonacci dengan RSI di panel bawah.\nData: BTC 46.974,43 (-0,76%); Fibonacci 0,236 (48.092,08), 0,382 (46.906,11), 0,5 (45.864,02), 0,618 (44.454,82), 0,786 (42.788,29), 1 (40.755,61); level teks: 40K dan long 42K; kotak putih.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2131228582332580242\nGambar: /workspace/jthere-dashboard/more3/final/2131228582332580242.jpg", "link": "https://x.com/JTheretohelp1/status/2131228582332580242", "date": "11 Dec 2026, 10:24 WIB"}, {"num": "231", "label": "231", "title": "Bitcoin (1W) - Gaussian Channel mingguan berbalik bearish, fraktal 2022 vs 2026", "text": "231. Bitcoin (1W) - Gaussian Channel mingguan berbalik bearish, fraktal 2022 vs 2026\nWaktu posting: 6 Dec 2026, 06:39 WIB\nAnalisa: Ia menekankan bahwa alat seperti Fibonacci, fraktal, moving average, Gaussian Channel, harmonic Cypher, volume profile, dan oscillator tidak boleh dipakai sendiri-sendiri; semua aspek teknikal pasar perlu digabungkan dalam proyeksi. Contohnya, chart yang ia bagikan beberapa bulan lalu merinci level sepresisi target harga Gartley. Chart mingguan Bitcoin menunjukkan Gaussian Channel yang berbalik bearish, dengan urutan 1 (harga di atas channel), 2 \"RE-TEST MIDLINE\", dan 3 breakdown ke \"GC BOTTOM\", dibandingkan antara 2022 dan 2026. Anotasi: \"2022 Fractal to 2026 = 90% correlation but elongated\", dengan garis proyeksi biru turun di 2027.\nData: BTC 82.246,10 (-1,58%) pada chart (dibuat 15 Oct 2026); label \"Gaussian Channel Flips Bearish\", \"RE-TEST MIDLINE\", \"GC BOTTOM\"; garis -50% di 14.876,15 dan 38.356,90.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2129360096949879021\nGambar: /workspace/jthere-dashboard/more3/final/2129360096949879021.jpg", "link": "https://x.com/JTheretohelp1/status/2129360096949879021", "date": "6 Dec 2026, 06:39 WIB"}, {"num": "232", "label": "232", "title": "Bitcoin (1D) - update expanded flat: bounce sedang terbentuk, tetapi bukan low terakhir", "text": "232. Bitcoin (1D) - update expanded flat: bounce sedang terbentuk, tetapi bukan low terakhir\nWaktu posting: 5 Dec 2026, 04:10 WIB\nAnalisa: Update Bitcoin - Expanded Flat. Ia menduga orang tidak akan pernah lupa apa itu \"Expanded Flat\" setelah call ini. Mereka yang mengikuti short Bitcoin di level yang diberikan mendapat keuntungan besar, dan yang short Strategy (MSTR) lewat MSTZ naik 350%. Untuk yang lain, bounce sedang terbentuk, tetapi itu bukan low terakhir; masih ada lebih banyak rasa sakit untuk Bitcoin memasuki 2027. Chart berjudul \"Bearish Expanded Flat In a downtrend - Bitcoin\" dengan gelombang A-B-C, (A)(B)(C), 1-5, label \"new bottom B\", panah merah besar ke bawah, level \"Level to gain to enter a new Bull Market\", dan inset skema Expanding Flat Correction.\nData: BTC sekitar 48.000 (label 48.039,42 / 48.250,00); Jan 2026 High; Level to gain to enter a new Bull Market 1,618 (97.891,65); Fibonacci 1,382 (90.466,11), 1,236 (86.466,11), 0,786 (74.515,20), 0,618 (70.387,03), 0,5 (67.380,86), 0,382 (64.374,70), 0,236 (61.368,53), 0 (57.869,21).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2128960222144143527\nGambar: /workspace/jthere-dashboard/more3/final/2128960222144143527.jpg", "link": "https://x.com/JTheretohelp1/status/2128960222144143527", "date": "5 Dec 2026, 04:10 WIB"}, {"num": "244", "label": "244", "title": "Bitcoin (1D) - bounce dari target low hanya sementara, jebol $57K memvalidasi expanded flat", "text": "244. Bitcoin (1D) - bounce dari target low hanya sementara, jebol $57K memvalidasi expanded flat\nWaktu posting: 16 Nov 2026, 08:41 WIB\nAnalisa: Update Bitcoin. Meski ada bounce dari target low mereka (disebut beberapa minggu sebelumnya), pergerakan ini sebaiknya dianggap sementara. Harga menyentuh low $62K lalu naik ke $66K; masih ada potensi sedikit kenaikan lagi, tetapi profil risk-reward saat ini tidak menguntungkan. Selain itu, breakdown di bawah $57K akan memvalidasi pola Expanded Flat, yang menandakan level jauh lebih rendah kemungkinan ada di depan. Chart berjudul \"Bearish Expanded Flat In a downtrend - Bitcoin\" dengan gelombang, label \"new bottom B\", panah merah besar ke bawah, \"Level to gain to enter a new Bull Market\", dan inset skema.\nData: BTC sekitar 64.700 (label 64.780,40); low $62K lalu naik ke $66K; breakdown di bawah $57K memvalidasi expanded flat; Jan 2026 High; Level to gain to enter a new Bull Market 1,618 (97.646,53); Fibonacci 1,382 (90.439,36), 1,236 (86.249,60), 0,786 (74.518,21), 0,618 (70.358,94), 0,5 (67.334,96), 0,382 (64.310,99), 0,236 (61.287,01), 0 (57.724,33).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2122142943439941770\nGambar: /workspace/jthere-dashboard/more3/final/2122142943439941770.jpg", "link": "https://x.com/JTheretohelp1/status/2122142943439941770", "date": "16 Nov 2026, 08:41 WIB"}, {"num": "245", "label": "245", "title": "Bitcoin (1W) - bounce datang sesuai jadwal, tetapi bukan low absolut", "text": "245. Bitcoin (1W) - bounce datang sesuai jadwal, tetapi bukan low absolut\nWaktu posting: 15 Nov 2026, 09:15 WIB\nAnalisa: \"Here comes our bounce, right on cue.\" Menurutnya inilah alasan 7th Key bekerja seperti ini: tidak mengandalkan hype, hanya analisa teknikal yang tidak bias. Namun ia menegaskan ini bukan low absolut. Ia berterima kasih kepada Vinny (@vinnydif) atas analisa GMMA; Vinny juga yang memformat laporan mereka. Chart mingguan buatan Vinny menampilkan GMMA (pita moving average) yang berbalik turun; harga jatuh tajam dengan panah putih menunjuk candle terakhir di sekitar 62.700, dan tanda X merah di puncak bounce sebelumnya.\nData: BTC 62.734 (-12.009, -16,07%); low 61.947; GMMA Rev (ALMA, hlc3, Fibo 3-610); nilai pita GMMA di kanan 85.758, 79.634, 79.578, 78.918, 77.997, 77.968, 75.407, 74.067, 73.090, 72.882, 69.764, 63.465.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2121789132762394735\nGambar: /workspace/jthere-dashboard/more3/final/2121789132762394735.jpg", "link": "https://x.com/JTheretohelp1/status/2121789132762394735", "date": "15 Nov 2026, 09:15 WIB"}, {"num": "246", "label": "246", "title": "Bitcoin (Weekly) - sinyal bearish di DI, MACD, dan MA 200 mingguan", "text": "246. Bitcoin (Weekly) - sinyal bearish di DI, MACD, dan MA 200 mingguan\nWaktu posting: 14 Nov 2026, 10:11 WIB\nAnalisa: Peringatan ramah untuk siapa pun yang mau mendengarkan. Ia merangkum: lingkaran biru atas = DI- bull cross terhadap DI+ (bearish); lingkaran biru bawah = MACD bear cross (bearish); lingkaran merah tengah = MA 200 mingguan (harga sedang mengujinya); jika MA 200 hilang pada hari Minggu = bearish. Chart mingguan StockCharts menampilkan ADX dengan DI+/DI-, Ichimoku, MA 50, MA 200, dan MACD.\nData: BTC 67.634,80 (-9,53%), perubahan -7.121,09; ADX(14) 22,69, +DI 17,05, -DI 24,85; Ichimoku 74.847,64 / 78.841,43; MA(50) 75.046,23; MA(200) 67.994,23; MACD 677,78, 919,06, -241,28.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2121440735228760309\nGambar: /workspace/jthere-dashboard/more3/final/2121440735228760309.jpg", "link": "https://x.com/JTheretohelp1/status/2121440735228760309", "date": "14 Nov 2026, 10:11 WIB"}, {"num": "248", "label": "248", "title": "Bitcoin (Weekly) - Bitcoin menuju lebih rendah, indikator teknikal memberi sinyal merah", "text": "248. Bitcoin (Weekly) - Bitcoin menuju lebih rendah, indikator teknikal memberi sinyal merah\nWaktu posting: 12 Nov 2026, 22:55 WIB\nAnalisa: Ia lelah terus memberi peringatan dan meminta pembaca menyimak: Bitcoin menuju lebih rendah. Indikator teknikal memberi sinyal merah yang jelas: DI- di atas DI+ (bearish), MACD mingguan berbalik turun dengan bear cross (bearish), penolakan di Ichimoku Cloud (bearish), dan formasi Expanded Flat (setup bearish textbook). Chart mingguan StockCharts menampilkan ADX, EMA 20, MA 50, Ichimoku, volume, dan MACD.\nData: BTC 71.334,45 (-4,58%), perubahan -3.421,44; ADX(14) 21,94, +DI 17,91, -DI 21,04; EMA(20) 76.129,04; MA(50) 75.120,23; Ichimoku 76.129,04 / 78.908,45; MACD(12,26,9) 972,91, 978,08, -5,18.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2120908406684893208\nGambar: /workspace/jthere-dashboard/more3/final/2120908406684893208.jpg", "link": "https://x.com/JTheretohelp1/status/2120908406684893208", "date": "12 Nov 2026, 22:55 WIB"}, {"num": "251", "label": "251", "title": "Bitcoin (1M) - zoom candle engulfing bulanan Oktober (balasan)", "text": "251. Bitcoin (1M) - zoom candle engulfing bulanan Oktober (balasan)\nWaktu posting: 3 Nov 2026, 02:53 WIB\nAnalisa: Balasan lanjutan dari chart bulanan Bitcoin. Tampilan diperbesar: body candle di kanan menutupi candle di kiri, dan menurut definisi ini candle engulfing. Ia menambahkan garis putih kecil di atas candle kanan untuk memperjelas gambar. Catatan: seperti semua candle tunggal, pola ini harus dikonfirmasi. Chart memperlihatkan candle hijau September yang ditutupi candle merah besar Oktober.\nData: BTC 76.769,91 (-755,63, -0,97%); garis horizontal di sekitar 82.800 dan 78.500.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2117344391920857327\nGambar: /workspace/jthere-dashboard/more3/final/2117344391920857327.jpg", "link": "https://x.com/JTheretohelp1/status/2117344391920857327", "date": "3 Nov 2026, 02:53 WIB"}, {"num": "252", "label": "252", "title": "Bitcoin (Monthly) - bearish engulfing bulanan setelah dua kali tertolak di MA 20 bulanan", "text": "252. Bitcoin (Monthly) - bearish engulfing bulanan setelah dua kali tertolak di MA 20 bulanan\nWaktu posting: 3 Nov 2026, 01:01 WIB\nAnalisa: Chart \"Sesame Street simple\" terakhir untuk memperjelas. Bitcoin tidak hanya turun dari gelombang C penutup pada pola expanded flat yang mereka antisipasi, tetapi juga ditutup pada 31 Oktober dengan candle bearish engulfing bulanan setelah dua kali tertolak di MA 20 bulanan. Hanya kenaikan di atas MA 20 bulanan yang akan mengembalikan kendali ke bulls. Siapa pun di X yang menyerukan harga lebih tinggi dianggap tidak memahami analisa teknikal atau lebih mementingkan engagement. Chart menandai dua penolakan (X) di MONTHLY 20MA, kotak \"Bearish Engulfing Candle\", dan inset penjelasan Bearish/Bullish Engulfing Pattern.\nData: BTC 76.973,67 (-551,87, -0,71%); MONTHLY 20MA; penutupan 31 Oktober dengan bearish engulfing bulanan.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2117316181895819604\nGambar: /workspace/jthere-dashboard/more3/final/2117316181895819604.jpg", "link": "https://x.com/JTheretohelp1/status/2117316181895819604", "date": "3 Nov 2026, 01:01 WIB"}, {"num": "253", "label": "253", "title": "Bitcoin (1D) - expanded flat, menuju lebih rendah (balasan)", "text": "253. Bitcoin (1D) - expanded flat, menuju lebih rendah (balasan)\nWaktu posting: 31 Oct 2026, 02:34 WIB\nAnalisa: Balasan kepada Blockchain Backer. Ia menyapa dengan ramah lalu menyatakan ini expanded flat dan akan menuju lebih rendah. Chart berjudul \"Potential Expanded Flat - Bitcoin\" menampilkan gelombang 1-2-3 / A-B-C, kotak \"Potential target price for an Expanded Flat in white box\", level \"Level to gain to enter a new Bull Market\" di 1,618, \"Jan 2026 High\", dan inset skema expanded flat dalam downtrend dengan \"new bottom\".\nData: BTC 82.177,93 (-2,03%); Jan 2026 High; Level to gain to enter a new Bull Market 1,618 = Under January High (97.303,11); Fibonacci 1,382 (90.154,31), 1,236 (86.011,50), 1 (79.733,66), 0,786 (74.157,16), 0,618 (69.776,80), 0,5 (66.701,03), 0,382 (63.625,26), 0,236 (60.549,49), 0 (57.756,59).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2116252342567809401\nGambar: /workspace/jthere-dashboard/more3/final/2116252342567809401.jpg", "link": "https://x.com/JTheretohelp1/status/2116252342567809401", "date": "31 Oct 2026, 02:34 WIB"}, {"num": "256", "label": "256", "title": "Bitcoin (4-Hour) - divergensi bullish RSI di timeframe rendah tidak menyelamatkan dari lower low", "text": "256. Bitcoin (4-Hour) - divergensi bullish RSI di timeframe rendah tidak menyelamatkan dari lower low\nWaktu posting: 25 Oct 2026, 23:55 WIB\nAnalisa: Chart sebelum ia log off. Bitcoin memang punya divergensi bullish RSI di timeframe rendah. Apakah itu menyelamatkannya dari lower low? Tidak. Apakah itu membuat moon boy terus posting? Ya. Secara teknikal: di atas 87K = bullish, di bawah $74K = bearish, di antaranya chop. Chart yang dilampirkan menampilkan candle dengan Bollinger Bands, RSI, dan MACD.\nData: BTC 80.509,38 (-0,02%) pada chart; level teks: di atas 87K bullish, di bawah $74K bearish, di antaranya chop. Posting menyebut 4-Hour, tampilan chart menunjukkan pengaturan 1 hour.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2114400486958743764\nGambar: /workspace/jthere-dashboard/more3/final/2114400486958743764.jpg", "link": "https://x.com/JTheretohelp1/status/2114400486958743764", "date": "25 Oct 2026, 23:55 WIB"}, {"num": "257", "label": "257", "title": "Bitcoin (Weekly) - update akhir pekan: tertolak di Ichimoku Cloud, hanya bullish di atas 87K", "text": "257. Bitcoin (Weekly) - update akhir pekan: tertolak di Ichimoku Cloud, hanya bullish di atas 87K\nWaktu posting: 24 Oct 2026, 23:09 WIB\nAnalisa: Update akhir pekan Bitcoin mingguan. Ia merangkum: Bitcoin tertolak dari Ichimoku Cloud; RSI mingguan berbalik turun; DI+ di bawah ADX (panel atas, bearish); harga kembali di bawah MA 50 (tidak ditampilkan); histogram divergen turun (bearish); MACD mendatar (netral). Level yang dipantau: hanya bullish di atas 87K, sangat bearish di bawah 74K. Sisanya adalah imbauan agar berhati-hati memilih akun yang diikuti di media sosial. Chart mingguan menampilkan ADX, Ichimoku Cloud dengan garis merah penolakan, MACD, dan RSI dengan garis tren naik merah.\nData: BTC 79.554,70; ADX(14) 26,04, +DI 22,11, -DI 15,08; Ichimoku 76.842,30 / 87.067,63; RSI(14) 53,91; MACD 2.252,94, 490,08, 1.762,86; level teks 87K dan 74K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2114026423383920679\nGambar: /workspace/jthere-dashboard/more3/final/2114026423383920679.jpg", "link": "https://x.com/JTheretohelp1/status/2114026423383920679", "date": "24 Oct 2026, 23:09 WIB"}, {"num": "260", "label": "260", "title": "Bitcoin (1D) - skema distribusi Wyckoff, UTAD pada 5/6 Oktober", "text": "260. Bitcoin (1D) - skema distribusi Wyckoff, UTAD pada 5/6 Oktober\nWaktu posting: 22 Oct 2025, 06:45 WIB\nAnalisa: \"Food for thought\" tentang Bitcoin. Chart harian menampilkan skema distribusi Wyckoff: akumulasi/markup lalu Phase A-E distribusi, dengan label PS, BC, AR, ST, SOW in Phase B, UTAD Test, LPSY, resistance lines, dan support lines. UTAD ditandai pada 5/6 Oktober di sekitar 134/135K, lalu harga jatuh tajam (SOW) di bawah support, dengan proyeksi turun ke Phase E menjelang 01 Dec 25. Ada inset skema distribusi Wyckoff.\nData: UTAD 5/6 Okt di sekitar 134/135K; SOW in Phase B; resistance lines dan support lines; proyeksi ke 01 Dec 25.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1980782625322111295\nGambar: /workspace/jthere-dashboard/more3/final/1980782625322111295.jpg", "link": "https://x.com/JTheretohelp1/status/1980782625322111295", "date": "22 Oct 2025, 06:45 WIB"}];
const SPRITES: Record<string, Spr> = {"226": {"s": "btc4", "x": 0.00142, "y": 0.620379, "w": 0.321023, "h": 0.37872, "ar": 0.5381, "pw": 678, "ph": 1260}, "231": {"s": "btc4", "x": 0.00142, "y": 0.000902, "w": 0.331439, "h": 0.109107, "ar": 1.92837, "pw": 700, "ph": 363}, "232": {"s": "btc4", "x": 0.33428, "y": 0.000902, "w": 0.331439, "h": 0.109107, "ar": 1.92837, "pw": 700, "ph": 363}, "244": {"s": "btc4", "x": 0.66714, "y": 0.000902, "w": 0.331439, "h": 0.109107, "ar": 1.92837, "pw": 700, "ph": 363}, "245": {"s": "btc4", "x": 0.00142, "y": 0.110911, "w": 0.331439, "h": 0.12083, "ar": 1.74129, "pw": 700, "ph": 402}, "246": {"s": "btc4", "x": 0.33428, "y": 0.110911, "w": 0.331439, "h": 0.203186, "ar": 1.0355, "pw": 700, "ph": 676}, "248": {"s": "btc4", "x": 0.66714, "y": 0.110911, "w": 0.331439, "h": 0.201683, "ar": 1.04322, "pw": 700, "ph": 671}, "251": {"s": "btc4", "x": 0.00142, "y": 0.314998, "w": 0.331439, "h": 0.109107, "ar": 1.92837, "pw": 700, "ph": 363}, "252": {"s": "btc4", "x": 0.33428, "y": 0.314998, "w": 0.331439, "h": 0.109107, "ar": 1.92837, "pw": 700, "ph": 363}, "253": {"s": "btc4", "x": 0.66714, "y": 0.314998, "w": 0.331439, "h": 0.108506, "ar": 1.93906, "pw": 700, "ph": 361}, "256": {"s": "btc4", "x": 0.00142, "y": 0.425008, "w": 0.331439, "h": 0.194469, "ar": 1.08192, "pw": 700, "ph": 647}, "257": {"s": "btc4", "x": 0.323864, "y": 0.620379, "w": 0.331439, "h": 0.220619, "ar": 0.95368, "pw": 700, "ph": 734}, "260": {"s": "btc4", "x": 0.33428, "y": 0.425008, "w": 0.32197, "h": 0.087166, "ar": 2.34483, "pw": 680, "ph": 290}};
const SHEETS: Record<string, string> = {"btc4": "../assets/02c0157cafe86f9467a7301d.webp"};

const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";
const cardBox: CSSProperties = { background: "#ffffff", borderRadius: 18, boxShadow: "0 1px 2px rgba(15,23,42,0.06), 0 8px 22px rgba(15,23,42,0.07)", border: "1px solid #e6ecf5" };

function norm(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function ChartImg({ num, alt }: { num: string; alt: string }) {
  const m = SPRITES[num];
  const ref = useRef<HTMLDivElement | null>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || vis) return;
    if (typeof IntersectionObserver === "undefined") { setVis(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setVis(true); io.disconnect(); } }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, [vis]);
  if (!m) return <div style={{ padding: 20, color: "#64748b", fontSize: 13 }}>{alt}</div>;
  return (
    <div ref={ref} style={{ position: "relative", width: "100%", aspectRatio: String(m.ar), overflow: "hidden", background: "#ffffff" }}>
      {vis ? (
        <div style={{ position: "absolute", width: (100 / m.w) + "%", left: (-m.x / m.w * 100) + "%", top: (-m.y / m.h * 100) + "%" }}>
          <Image src={SHEETS[m.s]} alt={alt} width="100%" />
        </div>
      ) : null}
    </div>
  );
}

function fallbackCopy(text: string): boolean {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "0";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

function CopyButton({ text, big }: { text: string; big?: boolean }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const onCopy = () => {
    const done = (ok: boolean) => {
      setState(ok ? "ok" : "fail");
      setTimeout(() => setState("idle"), 1800);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => done(true), () => done(fallbackCopy(text)));
        return;
      }
    } catch { /* fall through */ }
    done(fallbackCopy(text));
  };
  const bg = state === "ok" ? "#059669" : state === "fail" ? "#e11d48" : "linear-gradient(135deg, #2563eb, #4f46e5)";
  return (
    <button type="button" onClick={onCopy} aria-label="Salin teks" style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer", border: "none", borderRadius: 10, padding: big ? "9px 16px" : "7px 13px", fontSize: big ? 14 : 13, fontWeight: 700, color: "#ffffff", background: bg, boxShadow: "0 2px 6px rgba(37,99,235,0.25)", whiteSpace: "nowrap" }}>
      {state === "ok" ? "✓ Tersalin" : state === "fail" ? "Gagal, salin manual" : "Salin"}
    </button>
  );
}

type Cropped = { blob: Blob; url: string; name: string; w: number; h: number };
type SheetSource = { img?: HTMLImageElement; blob?: Blob };

function fileNameFor(label: string): string {
  return "JTheretohelp1_" + label.trim().replace(/\s+/g, "_") + ".jpg";
}

function isTouchDevice(): boolean {
  try {
    if (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) return true;
    return navigator.maxTouchPoints > 0 && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  } catch {
    return false;
  }
}

const sheetCache: Record<string, Promise<SheetSource>> = {};

function sheetFromDom(sheet: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    let tries = 0;
    const tick = () => {
      const img = document.querySelector('img[alt="arsip-sheet:' + sheet + '"]') as HTMLImageElement | null;
      if (img && img.complete && img.naturalWidth > 0) { resolve(img); return; }
      if (++tries > 60) { resolve(null); return; }
      setTimeout(tick, 150);
    };
    tick();
  });
}

function loadSheet(sheet: string): Promise<SheetSource> {
  if (!sheetCache[sheet]) {
    sheetCache[sheet] = (async () => {
      const dom = await sheetFromDom(sheet);
      if (dom) {
        try {
          const c = document.createElement("canvas");
          c.width = 2; c.height = 2;
          const ctx = c.getContext("2d");
          if (ctx) { ctx.drawImage(dom, 0, 0, 2, 2); ctx.getImageData(0, 0, 1, 1); return { img: dom }; }
        } catch { /* tainted: try fetching the bytes instead */ }
        try {
          const r = await fetch(dom.src);
          const b = await r.blob();
          return { blob: b };
        } catch { /* fall through */ }
      }
      throw new Error("sheet unavailable");
    })();
    sheetCache[sheet].catch(() => { delete sheetCache[sheet]; });
  }
  return sheetCache[sheet];
}

function decodeBlob(b: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(b);
    const img = document.createElement("img");
    img.onload = () => resolve(img);
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("decode failed")); };
    img.src = url;
  });
}

async function cropChart(item: Item): Promise<Cropped> {
  const m = SPRITES[item.num];
  if (!m) throw new Error("no sprite");
  const src = await loadSheet(m.s);
  const img = src.img ?? (src.blob ? await decodeBlob(src.blob) : null);
  if (!img) throw new Error("no image");
  const W = img.naturalWidth, H = img.naturalHeight;
  const sx = Math.round(m.x * W), sy = Math.round(m.y * H);
  const sw = Math.max(1, Math.round((m.x + m.w) * W) - sx), sh = Math.max(1, Math.round((m.y + m.h) * H) - sy);
  const c = document.createElement("canvas");
  c.width = sw; c.height = sh;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, sw, sh);
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
  const blob = await new Promise<Blob | null>((resolve) => c.toBlob((b) => resolve(b), "image/jpeg", 0.92));
  if (!blob) throw new Error("toBlob failed");
  return { blob, url: URL.createObjectURL(blob), name: fileNameFor(item.label), w: sw, h: sh };
}

function triggerDownload(c: Cropped): boolean {
  try {
    const a = document.createElement("a");
    if (!("download" in a)) return false;
    a.href = c.url;
    a.download = c.name;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  } catch {
    return false;
  }
}

function DownloadButton({ item, big, onShow }: { item: Item; big?: boolean; onShow: (item: Item, c: Cropped | null, note: string) => void }) {
  const [busy, setBusy] = useState(false);
  const onClick = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const c = await cropChart(item);
      if (isTouchDevice()) {
        onShow(item, c, "HP atau aplikasi: tekan tombol Unduh di bawah. Kalau file tidak tersimpan, tekan lama gambar lalu pilih \"Download image\" / \"Simpan gambar\".");
      } else {
        const ok = triggerDownload(c);
        onShow(item, c, ok ? "Unduhan " + c.name + " dimulai. Kalau tidak muncul, tekan tombol Unduh di bawah atau klik kanan gambar lalu \"Save image as\"." : "Unduhan otomatis tidak didukung di sini. Tekan tombol Unduh di bawah atau klik kanan gambar lalu \"Save image as\".");
      }
    } catch {
      onShow(item, null, "Gambar tidak bisa dipotong otomatis. Buka chart di kartu, lalu tekan lama gambar untuk menyimpan.");
    }
    setBusy(false);
  };
  return (
    <button type="button" onClick={onClick} aria-label={"Unduh gambar " + item.label} style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: busy ? "progress" : "pointer", borderRadius: 10, padding: big ? "8px 14px" : "6px 12px", fontSize: big ? 13.5 : 13, fontWeight: 700, color: "#0f766e", background: "#f0fdfa", border: "1px solid #99f6e4", whiteSpace: "nowrap" }}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width={big ? 16 : 15} height={big ? 16 : 15} fill="none" stroke="#0f766e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 20h16" /></svg>
      {busy ? "Menyiapkan…" : "Unduh gambar"}
    </button>
  );
}

function SavePanel({ item, crop, note, onClose }: { item: Item; crop: Cropped | null; note: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div role="dialog" aria-label={"Unduh gambar " + item.label} style={{ position: "fixed", inset: 0, zIndex: 1100, background: "rgba(15,23,42,0.92)", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", color: "#ffffff" }}>
        <div style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{crop ? crop.name : item.label + ". " + item.title}</div>
        <button type="button" onClick={onClose} aria-label="Tutup unduhan" style={{ cursor: "pointer", border: "none", background: "#ffffff", color: "#0f172a", borderRadius: 10, padding: "7px 12px", fontSize: 13, fontWeight: 700 }}>✕ Tutup</button>
      </div>
      <div style={{ padding: "0 12px 10px", display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ color: "#e2e8f0", fontSize: 12.5, lineHeight: 1.45 }}>{note}</div>
        {crop ? (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <a href={crop.url} download={crop.name} aria-label={"Unduh file " + crop.name} style={{ display: "inline-flex", alignItems: "center", padding: "9px 14px", borderRadius: 10, background: "linear-gradient(135deg, #0d9488, #0f766e)", color: "#ffffff", fontSize: 13.5, fontWeight: 700, textDecoration: "none" }}>⬇ Unduh {crop.name}</a>
            <a href={crop.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", padding: "9px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.12)", color: "#ffffff", fontSize: 13.5, fontWeight: 700, textDecoration: "none" }}>Buka di tab baru ↗</a>
          </div>
        ) : null}
      </div>
      <div style={{ flex: 1, overflow: "auto", WebkitOverflowScrolling: "touch", padding: "0 8px 12px" }}>
        {crop ? (
          <img src={crop.url} alt={"Chart " + item.label + " untuk disimpan"} style={{ display: "block", width: "100%", maxWidth: 1100, height: "auto", margin: "0 auto", background: "#ffffff", borderRadius: 10 }} />
        ) : (
          <div style={{ maxWidth: 1100, margin: "0 auto", background: "#ffffff", borderRadius: 10, overflow: "hidden" }}>
            <ChartImg num={item.num} alt={"Chart asli " + item.label + ": " + item.title} />
          </div>
        )}
        {crop ? <div style={{ color: "#cbd5e1", fontSize: 12, textAlign: "center", marginTop: 8 }}>{crop.w}×{crop.h} px · hanya chart nomor {item.label}</div> : null}
      </div>
    </div>
  );
}

function SheetPreload() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0, pointerEvents: "none", left: -9999, top: 0 }}>
      {Object.keys(SHEETS).map((k) => <Image key={k} src={SHEETS[k]} alt={"arsip-sheet:" + k} width={64} />)}
    </div>
  );
}

function Lightbox({ item, onClose }: { item: Item; onClose: () => void }) {
  const [zoom, setZoom] = useState(false);
  const m = SPRITES[item.num];
  return (
    <div role="dialog" aria-label={"Chart " + item.label} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(15,23,42,0.92)", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", color: "#ffffff" }}>
        <div style={{ flex: 1, minWidth: 0, fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.label}. {item.title}</div>
        <button type="button" onClick={() => setZoom(!zoom)} style={{ cursor: "pointer", border: "1px solid rgba(255,255,255,0.35)", background: "rgba(255,255,255,0.12)", color: "#ffffff", borderRadius: 10, padding: "7px 11px", fontSize: 13, fontWeight: 600 }}>{zoom ? "Perkecil" : "Perbesar"}</button>
        <button type="button" onClick={onClose} aria-label="Tutup" style={{ cursor: "pointer", border: "none", background: "#ffffff", color: "#0f172a", borderRadius: 10, padding: "7px 12px", fontSize: 13, fontWeight: 700 }}>✕ Tutup</button>
      </div>
      <div onClick={onClose} style={{ flex: 1, overflow: "auto", WebkitOverflowScrolling: "touch", padding: "0 6px 12px" }}>
        <div onClick={(e) => { e.stopPropagation(); setZoom(!zoom); }} style={{ width: zoom ? "230%" : "100%", maxWidth: zoom ? "none" : 1100, margin: "0 auto", background: "#ffffff", borderRadius: 10, overflow: "hidden", cursor: zoom ? "zoom-out" : "zoom-in" }}>
          <ChartImg num={item.num} alt={"Chart asli " + item.label + ": " + item.title} />
        </div>
        <div style={{ color: "#cbd5e1", fontSize: 12, textAlign: "center", marginTop: 8 }}>{zoom ? "Geser untuk melihat bagian lain · ketuk gambar untuk memperkecil" : "Ketuk gambar untuk memperbesar"}{m ? " · " + m.pw + "×" + m.ph + " px" : ""}</div>
      </div>
    </div>
  );
}

function ArchiveCard({ item, onOpen, onDownload }: { item: Item; onOpen: () => void; onDownload: (item: Item, c: Cropped | null, note: string) => void }) {
  return (
    <article className="ar-card" style={{ ...cardBox, overflow: "hidden" }}>
      <header style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "12px 12px 10px" }}>
        <span style={{ flex: "0 0 auto", minWidth: 38, textAlign: "center", borderRadius: 10, padding: "5px 8px", fontSize: 13, fontWeight: 800, color: "#ffffff", background: item.label.startsWith("CADANGAN") ? "#d97706" : "linear-gradient(135deg, #1d4ed8, #6d28d9)" }}>{item.label.replace("CADANGAN ", "Cad. ")}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "#0f172a", lineHeight: 1.35 }}>{item.title}</div>
          {item.date ? <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{item.date}</div> : null}
        </div>
      </header>
      <button type="button" onClick={onOpen} aria-label={"Perbesar chart " + item.label} style={{ display: "block", width: "100%", padding: 0, border: "none", borderTop: "1px solid #eef2f7", borderBottom: "1px solid #eef2f7", background: "#ffffff", cursor: "zoom-in", position: "relative" }}>
        <ChartImg num={item.num} alt={"Chart asli " + item.label + ": " + item.title} />
        <span style={{ position: "absolute", right: 8, bottom: 8, borderRadius: 999, padding: "3px 9px", fontSize: 11, fontWeight: 600, color: "#ffffff", background: "rgba(15,23,42,0.62)" }}>Ketuk untuk perbesar</span>
      </button>
      <div style={{ padding: "10px 12px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "#475569", letterSpacing: 0.3 }}>TEKS SIAP SALIN-TEMPEL</span>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", justifyContent: "flex-end" }}>
            <DownloadButton item={item} onShow={onDownload} />
            <CopyButton text={item.text} />
          </div>
        </div>
        <pre className="ar-pre">{item.text}</pre>
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          <CopyButton text={item.text} big />
          <DownloadButton item={item} big onShow={onDownload} />
          {item.link ? <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", padding: "9px 14px", borderRadius: 10, border: "1px solid #c7d2fe", background: "#eef2ff", color: "#4338ca", fontSize: 13.5, fontWeight: 700, textDecoration: "none" }}>Buka di X ↗</a> : null}
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [q, setQ] = useState("");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [save, setSave] = useState<{ item: Item; crop: Cropped | null; note: string } | null>(null);
  const onDownload = (item: Item, c: Cropped | null, note: string) => setSave({ item, crop: c, note });
  const closeSave = () => setSave((s) => { if (s?.crop) setTimeout(() => URL.revokeObjectURL(s.crop!.url), 60000); return null; });
  const filtered = useMemo(() => {
    const t = norm(q.trim());
    if (!t) return DATA;
    const words = t.split(/\s+/);
    return DATA.filter((d) => {
      const hay = norm(d.label + " " + d.num + " " + d.title + " " + d.text);
      const lab = d.label.toLowerCase();
      return words.every((w) => (/^\d+$/.test(w) ? lab.replace(/^0+/, "") === w.replace(/^0+/, "") || hay.includes(w) : hay.includes(w)));
    });
  }, [q]);
  const lb = lightbox ? DATA.find((d) => d.num === lightbox) ?? null : null;
  useEffect(() => {
    if (!lb) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lb]);

  return (
    <Page title={TITLE} summary={SUB} width="wide">
      <style>{
        ".ar-pre{margin:0;padding:12px;border-radius:12px;background:#f6f8fc;border:1px solid #e3e9f3;font-family:" + MONO + ";font-size:12.5px;line-height:1.55;color:#0f172a;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;tab-size:2}" +
        ".ar-input{width:100%;box-sizing:border-box;border:1px solid #d8e0ec;border-radius:12px;padding:11px 38px 11px 38px;font-size:15px;background:#ffffff;color:#0f172a;outline:none}.ar-input:focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.15)}" +
        ".ar-card{transition:box-shadow .18s ease}" +
        ".ar-nav a{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;text-decoration:none;font-size:13px;color:#1e293b;border:1px solid #e6ecf5;background:#ffffff}.ar-nav a.cur{background:#eef2ff;border-color:#c7d2fe;color:#4338ca;font-weight:700}"
      }</style>
      <div style={{ background: "#ffffff", display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ borderRadius: 20, padding: "18px 16px", color: "#ffffff", background: "linear-gradient(135deg, #0f766e 0%, #1d4ed8 55%, #6d28d9 100%)", boxShadow: "0 10px 30px rgba(29,78,216,0.25)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", right: -40, top: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.10)" }} />
          <div style={{ position: "absolute", right: 50, bottom: -70, width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
          <div style={{ fontSize: 11.5, opacity: 0.9, fontWeight: 700, letterSpacing: 0.6 }}>ARSIP SALIN-TEMPEL · @JTHERETOHELP1</div>
          <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>{TITLE.replace("Arsip salin-tempel: ", "")}</div>
          <div style={{ fontSize: 12.5, opacity: 0.94, marginTop: 6, lineHeight: 1.45 }}>{SUB}</div>
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            <span style={{ borderRadius: 999, padding: "4px 11px", fontSize: 12, fontWeight: 700, background: "rgba(255,255,255,0.18)" }}>{DATA.length} blok</span>
            <span style={{ borderRadius: 999, padding: "4px 11px", fontSize: 12, fontWeight: 700, background: "rgba(255,255,255,0.18)" }}>Teks persis seperti dikirim</span>
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#64748b" strokeWidth="2.2" /><path d="M15.5 15.5 L21 21" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" /></svg>
          <input className="ar-input" type="search" inputMode="search" placeholder="Cari nomor atau aset, mis. 137 atau NVDA" value={q} onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} aria-label="Cari nomor atau aset" />
          {q ? <button type="button" onClick={() => setQ("")} aria-label="Hapus pencarian" style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", border: "none", background: "#e2e8f0", color: "#334155", borderRadius: 999, width: 26, height: 26, cursor: "pointer", fontSize: 13 }}>✕</button> : null}
        </div>
        {q ? <div style={{ fontSize: 12.5, color: "#475569", marginTop: -6 }}>{filtered.length} hasil untuk "{q}" di halaman ini</div> : null}

        {SIBLINGS.length > 1 ? (
          <div style={{ ...cardBox, padding: "8px 10px" }}>
            <button type="button" onClick={() => setNavOpen(!navOpen)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", border: "none", background: "transparent", cursor: "pointer", padding: "4px 2px", fontSize: 13, fontWeight: 700, color: "#334155" }}>
              <span>Halaman arsip lainnya ({SIBLINGS.length})</span><span style={{ fontSize: 11 }}>{navOpen ? "▲" : "▼"}</span>
            </button>
            {navOpen ? (
              <nav className="ar-nav" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 6, marginTop: 6 }}>
                {SIBLINGS.map((s) => s.current
                  ? <a key={s.title} className="cur" href={s.url || undefined}><span>{s.title.replace("Arsip salin-tempel: ", "")} · halaman ini</span><span>{s.n}</span></a>
                  : <a key={s.title} href={s.url} target="_blank" rel="noopener noreferrer"><span>{s.title.replace("Arsip salin-tempel: ", "")}</span><span>{s.n}</span></a>)}
              </nav>
            ) : null}
          </div>
        ) : null}

        {filtered.length === 0 ? (
          <div style={{ ...cardBox, padding: 18, textAlign: "center", color: "#475569", fontSize: 14 }}>
            Tidak ada yang cocok di halaman ini. Coba kata lain, atau buka halaman arsip kelompok lain lewat daftar di atas.
          </div>
        ) : filtered.map((d) => <ArchiveCard key={d.num} item={d} onOpen={() => setLightbox(d.num)} onDownload={onDownload} />)}

        <div style={{ fontSize: 12, color: "#94a3b8", textAlign: "center", padding: "6px 0 12px" }}>Arsip blok salin-tempel chart @JTheretohelp1 · {DATA.length} blok di halaman ini</div>
      </div>
      {lb ? <Lightbox item={lb} onClose={() => setLightbox(null)} /> : null}
      {save ? <SavePanel item={save.item} crop={save.crop} note={save.note} onClose={closeSave} /> : null}
      <SheetPreload />
    </Page>
  );
}
