import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Semikonduktor & saham bagian 2";
const SUB = "24 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":true,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "135", "label": "135", "title": "NVIDIA / NVDA (1D) - retrace ke tembok resistance kotak merah (balasan)", "text": "135. NVIDIA / NVDA (1D) - retrace ke tembok resistance kotak merah (balasan)\nWaktu posting: 19 Nov 2026, 22:10 WIB\nAnalisa: Chart terbaru dari Key Report yang ia kirim sehari setelah laporan keuangan NVDA. Kotak merah = tembok resistance; menurut anotasi, kotak ini adalah overhead supply yang membuat harga menembus rata-rata bergerak 20/50/100/200 di timeframe harian dan juga 0,236-0,618 Fibonacci retrace. Jika bergerak harian rata-rata terus berbalik turun, peluang pantulan ke 7th Key bisa memudar.\nData: NVDA 155,77 (+3,19%); Fibonacci 0,786 (219,09), 0,618 (201,64), 0,5 (190,27), 0,382 (179,31), 0,236 (167,04), 0 (148,69); kotak merah resistance kira-kira 167-201; 20/50/100/200 Moving Average Ribbon Rolling Over.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2123433666139594870\nGambar: /workspace/jthere-dashboard/more/final/2123433666139594870.jpg", "link": "https://x.com/JTheretohelp1/status/2123433666139594870", "date": "19 Nov 2026, 22:10 WIB"}, {"num": "137", "label": "137", "title": "IGV / iShares Expanded Tech-Software Sector ETF (4h) - tertolak di Fib 0,886, level wajib tahan untuk bulls (balasan)", "text": "137. IGV / iShares Expanded Tech-Software Sector ETF (4h) - tertolak di Fib 0,886, level wajib tahan untuk bulls (balasan)\nWaktu posting: 3 Nov 2026, 22:11 WIB\nAnalisa: Ia memperkirakan harga lebih rendah. IGV tertolak di Fib 0,886 yang penting (tidak ditampilkan) setelah reli yang mereka tangkap. Ia sudah short dan akan menambah short jika area support ditembus, dan menurutnya itu hanya soal waktu. Chart menandai H&S besar (LS, HEAD, RS???) dan level yang wajib dipertahankan bulls.\nData: IGV 101,64 (-0,30%); level wajib tahan bulls sekitar 90 (label 90,19); garis horizontal 92,19 dan 101,64; Support Zone 76,59-78,96; double bottom di April 25' Low; pola H&S dengan hitungan Elliott (1)-(5).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2117635911844515889\nGambar: /workspace/jthere-dashboard/more/final/2117635911844515889.jpg", "link": "https://x.com/JTheretohelp1/status/2117635911844515889", "date": "3 Nov 2026, 22:11 WIB"}, {"num": "145", "label": "145", "title": "IGV / iShares Expanded Tech-Software Sector ETF (1W) - right shoulder H&S, menarik jika tembus Fib 0,886 (balasan)", "text": "145. IGV / iShares Expanded Tech-Software Sector ETF (1W) - right shoulder H&S, menarik jika tembus Fib 0,886 (balasan)\nWaktu posting: 10 Okt 2026, 02:57 WIB\nAnalisa: Ia menyukai chart rasio tetapi setuju IGV terlihat sedikit overheated karena MSFT. Jika menembus 0,886, barulah menarik. Chart menandai H&S dengan LS, HEAD dan RS???, double bottom di April 25' Low.\nData: IGV 112,57 (+2,72%); Fibonacci 1 (117,06), 0,886 (112,95), 0,786 (108,56), 0,618 (101,17), 0,5 (95,99), 0,382 (90,80), 0,236 (84,38), 0 (74,01); Support Zone 73,51-76,15.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2108648090874106188\nGambar: /workspace/jthere-dashboard/more/final/2108648090874106188.jpg", "link": "https://x.com/JTheretohelp1/status/2108648090874106188", "date": "10 Okt 2026, 02:57 WIB"}, {"num": "147", "label": "147", "title": "Tesla / TSLA (1M) - rising wedge multi-tahun jebol, potensi gravestone doji bulanan (balasan)", "text": "147. Tesla / TSLA (1M) - rising wedge multi-tahun jebol, potensi gravestone doji bulanan (balasan)\nWaktu posting: 28 Sep 2026, 22:23 WIB\nAnalisa: Jangka panjang juga tidak terlihat bagus. Jika tidak ada semacam \"Hail Mary\" sebelum akhir bulan, candle bulanan ini akan menjadi gravestone doji yang buruk setelah jebolnya rising wedge multi-tahun.\nData: TSLA 360,17 (-3,21%); Rising Wedge dengan Higher Tops dan Even Higher Bottoms; Rising Wedge Breakdown; penurunan -72% ditandai di dalam wedge.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2104592805842854396\nGambar: /workspace/jthere-dashboard/more/final/2104592805842854396.jpg", "link": "https://x.com/JTheretohelp1/status/2104592805842854396", "date": "28 Sep 2026, 22:23 WIB"}, {"num": "149", "label": "149", "title": "Semtech / SMTC (2W) - hati-hati di sekitar 190, Fib 1,618 di 197 (balasan)", "text": "149. Semtech / SMTC (2W) - hati-hati di sekitar 190, Fib 1,618 di 197 (balasan)\nWaktu posting: 18 Sep 2026, 07:53 WIB\nAnalisa: Hati-hati di sekitar level 190 karena Fib 1,618 dari puncak 2000 ke low 2002 mulai berperan. Ini juga sejajar dengan bagian atas broadening wedge yang merupakan pola pembalikan. Tidak ditampilkan: bearish divergence pada RSI 1 minggu dan 2 minggu. 197 = 1,618.\nData: Semtech 178,19 (+6,35%); Fibonacci 1,618 (197,57), 1 (60,06), 0,786 (39,75), 0,618 (28,76), 0,5 (22,91), 0,382 (18,25), 0,236 (13,77), 0 (8,74); label \"Overnight\" 177,06.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2100750117061951535\nGambar: /workspace/jthere-dashboard/more/final/2100750117061951535.jpg", "link": "https://x.com/JTheretohelp1/status/2100750117061951535", "date": "18 Sep 2026, 07:53 WIB"}, {"num": "151", "label": "151", "title": "MTUM / iShares MSCI USA Momentum Factor ETF (2W) - tertolak di Fib 1,618 dan channel multi-tahun (balasan)", "text": "151. MTUM / iShares MSCI USA Momentum Factor ETF (2W) - tertolak di Fib 1,618 dan channel multi-tahun (balasan)\nWaktu posting: 20 Jul 2026, 21:53 WIB\nAnalisa: Pantulan di sepanjang jalan, tentu, tetapi reli multi-bulan tidak. Momentum sudah diprediksi tepat oleh Fib dan channel multi-tahun mereka. Ditambah lagi semikonduktor/hardware punya masalah besar: hyperscaler mengalami arus kas negatif.\nData: MTUM 305,33 (+1,07%); Fibonacci 1,618 (327,84), 1 (268,08), 0,786 (247,15), 0,618 (231,15), 0,5 (219,74), 0,382 (208,33), 0,236 (194,21), 0 (171,39).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2079218117109022857\nGambar: /workspace/jthere-dashboard/more/final/2079218117109022857.jpg", "link": "https://x.com/JTheretohelp1/status/2079218117109022857", "date": "20 Jul 2026, 21:53 WIB"}, {"num": "153", "label": "153", "title": "NVIDIA / NVDA (2M) - di rail atas channel harga 25 tahun, bearish divergence RSI (balasan)", "text": "153. NVIDIA / NVDA (2M) - di rail atas channel harga 25 tahun, bearish divergence RSI (balasan)\nWaktu posting: 11 Jul 2026, 11:47 WIB\nAnalisa: Jangan terlalu bersemangat, timeframe yang lebih tinggi memperingatkan investor untuk berhati-hati. Trader bebas trading selama tren naik, tetapi channel harga ini tidak akan ke mana-mana, begitu juga bearish divergence pada RSI timeframe tinggi.\nData: NVDA 210,96 (+4,03%); 25-Year Price Channel; penurunan sebelumnya -90%, -84%, -54%, -61%, -65%; bearish divergence RSI ditandai dengan garis merah menurun.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2075804055868211403\nGambar: /workspace/jthere-dashboard/more/final/2075804055868211403.jpg", "link": "https://x.com/JTheretohelp1/status/2075804055868211403", "date": "11 Jul 2026, 11:47 WIB"}, {"num": "155", "label": "155", "title": "Zeta Global / ZETA (1W) - bullish Adam and Eve, perlu lewati neckline dan diagonal biru (balasan)", "text": "155. Zeta Global / ZETA (1W) - bullish Adam and Eve, perlu lewati neckline dan diagonal biru (balasan)\nWaktu posting: 8 Jul 2026, 02:58 WIB\nAnalisa: Ia ingin harga melewati neckline biru dan diagonal biru. Kabar baiknya harga sudah di atas semua MA, jadi itu awal yang baik. Chart menampilkan pola bullish Adam and Eve dengan inset skema.\nData: ZETA 21,97 (+6,11%); Fibonacci 1 (38,33), 0,786 (29,19), 0,618 (23,57), 0 (10,73); MA Ribbon.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2074583951146893739\nGambar: /workspace/jthere-dashboard/more/final/2074583951146893739.jpg", "link": "https://x.com/JTheretohelp1/status/2074583951146893739", "date": "8 Jul 2026, 02:58 WIB"}, {"num": "156", "label": "156", "title": "IXG / iShares Global Financial ETF (1D) - breakout inverse H&S, target rail di atas (balasan)", "text": "156. IXG / iShares Global Financial ETF (1D) - breakout inverse H&S, target rail di atas (balasan)\nWaktu posting: 7 Jul 2026, 00:48 WIB\nAnalisa: Menurutnya inverse head and shoulders di IXG sangat rapi dan breakout-nya bagus. Ia punya pengukuran yang sama dengan kemungkinan overshoot ke rail merah miring di atas neckline. Ada bearish divergence (tidak ditampilkan) yang bisa jadi peringatan saat target tercapai.\nData: IXG 129,28 (+1,18%); neckline horizontal kuning sekitar 124; kepala H&S sekitar 110 (dibaca dari skala, tidak tertulis angkanya).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2074188842119110762\nGambar: /workspace/jthere-dashboard/more/final/2074188842119110762.jpg", "link": "https://x.com/JTheretohelp1/status/2074188842119110762", "date": "7 Jul 2026, 00:48 WIB"}, {"num": "158", "label": "158", "title": "AMD (1W) - shooting star mingguan dengan bearish divergence (balasan)", "text": "158. AMD (1W) - shooting star mingguan dengan bearish divergence (balasan)\nWaktu posting: 3 Jul 2026, 00:18 WIB\nAnalisa: AMD mingguan membentuk shooting star saat RSI menunjukkan bearish divergence. Shooting star mingguan sebelumnya berujung penurunan 67%.\nData: AMD 512,11 (-1,82%); penurunan setelah shooting star sebelumnya -67%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2072731682529050649\nGambar: /workspace/jthere-dashboard/more/final/2072731682529050649.jpg", "link": "https://x.com/JTheretohelp1/status/2072731682529050649", "date": "3 Jul 2026, 00:18 WIB"}, {"num": "160", "label": "160", "title": "SOXX (1M) - channel bulanan, RSI paling overbought sejak 2000 (balasan)", "text": "160. SOXX (1M) - channel bulanan, RSI paling overbought sejak 2000 (balasan)\nWaktu posting: 1 Jul 2026, 21:04 WIB\nAnalisa: Ia menambahkan channel bulanan sebagai konfluensi. Ada hitungan alternatif gelombang 5 jika terjadi lonjakan ekstrem, tetapi karena RSI paling overbought sejak 2000 dan sentimen sangat euforia, ia melihat resistance di area ini.\nData: SOXX 617,82 (-3,58%); level 3,618 (477,78); garis hijau alternate count = 4,236 Fib GFC low 968,41; label \"V. ???\".\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2072320568171405324\nGambar: /workspace/jthere-dashboard/more/final/2072320568171405324.jpg", "link": "https://x.com/JTheretohelp1/status/2072320568171405324", "date": "1 Jul 2026, 21:04 WIB"}, {"num": "161", "label": "161", "title": "SOXX (1M) - body candle bulanan masuk kembali ke channel, RSI ekstrem dot-com (balasan)", "text": "161. SOXX (1M) - body candle bulanan masuk kembali ke channel, RSI ekstrem dot-com (balasan)\nWaktu posting: 25 Jun 2026, 21:55 WIB\nAnalisa: Body candle bulanan SOXX mulai masuk kembali ke channel tren jangka panjang, sementara RSI berada di level ekstrem era dot-com. Ia memberi hitungan alternatif jika terjadi kejutan yang sejalan dengan Fib 4,236 dari dasar GFC.\nData: SOXX 618,59 (+8,70%); level 3,618 (478,72); garis 479,86; alternate count = 4,236 Fib GFC low 968,41; label \"V. ???\".\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2070158890541420856\nGambar: /workspace/jthere-dashboard/more/final/2070158890541420856.jpg", "link": "https://x.com/JTheretohelp1/status/2070158890541420856", "date": "25 Jun 2026, 21:55 WIB"}, {"num": "163", "label": "163", "title": "Prudential plc (1M) - pertahankan kotak hijau MA 20/50 bulanan (balasan)", "text": "163. Prudential plc (1M) - pertahankan kotak hijau MA 20/50 bulanan (balasan)\nWaktu posting: 8 Jun 2026, 05:12 WIB\nAnalisa: Menurutnya kotak hijau tidak boleh hilang karena di sana ada MA 20 dan 50 bulanan. Turun di bawah area itu menjadi sinyal penurunan lebih lanjut. Chart juga menunjukkan garis tren turun dengan beberapa tanda X merah di puncak, hidden bearish divergence RSI, dan panah merah di MACD.\nData: Prudential 950,6 GBX (-2,48%).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2063745917371465812\nGambar: /workspace/jthere-dashboard/more/final/2063745917371465812.jpg", "link": "https://x.com/JTheretohelp1/status/2063745917371465812", "date": "8 Jun 2026, 05:12 WIB"}, {"num": "166", "label": "166", "title": "SOX / Semikonduktor (1W) - RSI mingguan tertinggi sejak puncak dot-com", "text": "166. SOX / Semikonduktor (1W) - RSI mingguan tertinggi sejak puncak dot-com\nWaktu posting: 15 Mei 2026, 21:28 WIB\nAnalisa: RSI mingguan SOX hanya pernah lebih tinggi satu kali sebelumnya, yaitu di puncak mania dot-com. Menurutnya banyak yang akan bilang \"kali ini berbeda\", padahal tidak.\nData: SOX 12.073,78 (+2,53%); RSI 14 mingguan 86,3570; puncak RSI sekitar 2000 ditandai 88,3570.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2055294376604058016\nGambar: /workspace/jthere-dashboard/more/final/2055294376604058016.jpg", "link": "https://x.com/JTheretohelp1/status/2055294376604058016", "date": "15 Mei 2026, 21:28 WIB"}, {"num": "167", "label": "167", "title": "SOX / Semikonduktor (1W) - uji rail atas channel paralel dan Fib 1,618 (balasan)", "text": "167. SOX / Semikonduktor (1W) - uji rail atas channel paralel dan Fib 1,618 (balasan)\nWaktu posting: 21 Apr 2026, 10:39 WIB\nAnalisa: Ia tertarik melihat reaksi SOX terhadap channel harga paralel yang berusia lebih dari satu setengah dekade, bersamaan dengan Fib 1,618 dari high dan low struktural terakhir.\nData: SOX 9.599,21 (+0,45%); Fib 1,618 (9.850,32); 1 (7.411,50); 0,786 (6.566,98); 0,618 (5.904,00); 0,5 (5.438,34); 0,382 (4.972,67); 0,236 (4.396,51); 0 (3.465,18).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2046433691614806174\nGambar: /workspace/jthere-dashboard/more/final/2046433691614806174.jpg", "link": "https://x.com/JTheretohelp1/status/2046433691614806174", "date": "21 Apr 2026, 10:39 WIB"}, {"num": "175", "label": "175", "title": "EWY / iShares MSCI South Korea (1W) - RSI mingguan \"off the charts\" (balasan)", "text": "175. EWY / iShares MSCI South Korea (1W) - RSI mingguan \"off the charts\" (balasan)\nWaktu posting: 26 Feb 2026, 23:29 WIB\nAnalisa: Ia menyarankan mengambil sebagian keuntungan karena RSI sudah \"off the charts\".\nData: EWY 148,96 (-4,99%); RSI 14 mingguan 89,2861.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2027058422433087734\nGambar: /workspace/jthere-dashboard/more/final/2027058422433087734.jpg", "link": "https://x.com/JTheretohelp1/status/2027058422433087734", "date": "26 Feb 2026, 23:29 WIB"}, {"num": "176", "label": "176", "title": "Alphabet / GOOG (1W) - puncak di Fib 1,618, wedge jebol dan target tercapai (balasan)", "text": "176. Alphabet / GOOG (1W) - puncak di Fib 1,618, wedge jebol dan target tercapai (balasan)\nWaktu posting: 20 Feb 2026, 04:11 WIB\nAnalisa: Menurutnya mereka sudah menandai puncak saat harga menyentuh Fib 1,618 beberapa hari sebelumnya, dan posisi short mencetak untung. Sekarang harga hanya menembus support di bawahnya. Wedge yang jebol, pengukuran yang tercapai, dan divergence besar menjadi peringatannya.\nData: GOOG 303,55 (-0,13%); Fib 1 (268,37); 0,5 (205,14); 0 (141,91); 1,618 sekitar 346,5 (angka terpotong sebagian).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2024592649978560876\nGambar: /workspace/jthere-dashboard/more/final/2024592649978560876.jpg", "link": "https://x.com/JTheretohelp1/status/2024592649978560876", "date": "20 Feb 2026, 04:11 WIB"}, {"num": "178", "label": "178", "title": "XRT / SPDR S&P Retail ETF (1D) - potensi death cross 20/50MA (balasan)", "text": "178. XRT / SPDR S&P Retail ETF (1D) - potensi death cross 20/50MA (balasan)\nWaktu posting: 18 Feb 2026, 11:02 WIB\nAnalisa: Pergerakan lesu, tetapi ada potensi death cross 20/50MA dengan MACD mendekati garis nol. Kejadian serupa terakhir membuat XRT turun 10%. Bagi bull, masih ada volume shelf yang menahan harga untuk saat ini.\nData: XRT 87,40 (-0,50%).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2023971365611622497\nGambar: /workspace/jthere-dashboard/more/final/2023971365611622497.jpg", "link": "https://x.com/JTheretohelp1/status/2023971365611622497", "date": "18 Feb 2026, 11:02 WIB"}, {"num": "179", "label": "179", "title": "Semikonduktor / SOX (1W) - harga jauh di atas weekly 200MA (balasan)", "text": "179. Semikonduktor / SOX (1W) - harga jauh di atas weekly 200MA (balasan)\nWaktu posting: 18 Feb 2026, 10:47 WIB\nAnalisa: SOX berada jauh di atas weekly 200MA (garis putih) setelah reli panjang sejak 2016. Menurutnya, cepat atau lambat semikonduktor akan turun mendekati weekly 200MA-nya. Ada garis tren naik kecil berwarna hijau di puncak.\nData: SOX 8.136,04 (+1,57%); weekly 200MA di bawah harga (nilainya tidak tertulis di chart).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2023967691350888454\nGambar: /workspace/jthere-dashboard/more/final/2023967691350888454.jpg", "link": "https://x.com/JTheretohelp1/status/2023967691350888454", "date": "18 Feb 2026, 10:47 WIB"}, {"num": "194", "label": "194", "title": "Alphabet / GOOGL (1W) - target cup and handle tercapai, tanda puncak (balasan)", "text": "194. Alphabet / GOOGL (1W) - target cup and handle tercapai, tanda puncak (balasan)\nWaktu posting: 26 Jan 2026, 05:09 WIB\nAnalisa: Target pengukuran cup and handle sudah tercapai dan muncul shooting star mingguan yang belum tertembus. MACD mingguan melemah, histogram divergen, dan RSI bearish divergence. P/E 32. Kesimpulannya, keuntungan besar sudah didapat.\nData: GOOGL 328,43 (-0,73%); puncak shooting star 331,24; pengukuran C&H 310,00; P/E 32.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2015547481891717585\nGambar: /workspace/jthere-dashboard/more/final/2015547481891717585.jpg", "link": "https://x.com/JTheretohelp1/status/2015547481891717585", "date": "26 Jan 2026, 05:09 WIB"}, {"num": "195", "label": "195", "title": "IREN (1D) - tertahan Fib 0,618 dan resistance diagonal (balasan)", "text": "195. IREN (1D) - tertahan Fib 0,618 dan resistance diagonal (balasan)\nWaktu posting: 25 Jan 2026, 09:26 WIB\nAnalisa: IREN memantul dari support (panah hijau) lalu naik mengikuti garis tren, tetapi tertahan di level Fib 0,618 dan garis resistance diagonal (tanda X merah).\nData: IREN 56,68 (+8,46%); Fib 1 = 77,57; 0,786 = 67,98; 0,236 = 43,33 (level 0,618, 0,5 dan 0,382 tidak terbaca jelas di chart).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2015249891547648501\nGambar: /workspace/jthere-dashboard/more/final/2015249891547648501.jpg", "link": "https://x.com/JTheretohelp1/status/2015249891547648501", "date": "25 Jan 2026, 09:26 WIB"}, {"num": "215", "label": "215", "title": "SOXX Semikonduktor (Weekly) - Pengukuran Fibonacci tercapai, possible irregular flat (balasan)", "text": "215. SOXX Semikonduktor (Weekly) - Pengukuran Fibonacci tercapai, possible irregular flat (balasan)\nWaktu posting: 7 Des 2025, 01:41 WIB\nAnalisa: Pengukuran Fibonacci tercapai. Kemungkinan irregular flat, dengan inset diagram irregular flat. Harga sudah melewati level 0,786 dan mendekati puncak (C) sebelumnya.\nData: Last 309,40; Fib 1 (314,56); 0,786 (278,87); 0,618 (250,85); 0,5 (231,17); 0,382 (211,48); 0,236 (187,13); 0 (147,77).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1997375901160362475\nGambar: /workspace/jthere-dashboard/more/final/1997375901160362475.jpg", "link": "https://x.com/JTheretohelp1/status/1997375901160362475", "date": "7 Des 2025, 01:41 WIB"}, {"num": "217", "label": "217", "title": "Alphabet / GOOGL (3-Week) - Menyentuh Fib 3.618, setup bersih (balasan)", "text": "217. Alphabet / GOOGL (3-Week) - Menyentuh Fib 3.618, setup bersih (balasan)\nWaktu posting: 3 Des 2025, 00:42 WIB\nAnalisa: Harga memang tepat mengenai Fib 3.618, tetapi masih dipantau. Setup trade dinilai cukup bersih. Level berikutnya di atas adalah 4,236 yang diberi tanda tanya.\nData: Last 315,30; Fib 4,236 (375,55); 3,618 (332,93); 1,618 (195,02); 1 (152,41); 0,786 (137,65); 0,618 (126,07); 0,5 (117,93); 0,382 (109,80); 0,236 (99,73); 0 (83,46).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1995911406579834973\nGambar: /workspace/jthere-dashboard/more/final/1995911406579834973.jpg", "link": "https://x.com/JTheretohelp1/status/1995911406579834973", "date": "3 Des 2025, 00:42 WIB"}, {"num": "220", "label": "220", "title": "SOXX Semikonduktor (Weekly) - Potential irregular flat, pantau weekly MACD (balasan)", "text": "220. SOXX Semikonduktor (Weekly) - Potential irregular flat, pantau weekly MACD (balasan)\nWaktu posting: 30 Nov 2025, 06:47 WIB\nAnalisa: Potential irregular flat, lebih pendek dari measured move. Fib dimulai dari titik \"A\" ke puncak 2024 lalu ke low April. Pantau weekly MACD; jika cross, bisa jadi menarik. MACD mingguan mendekati cross.\nData: Last 296,74; Fib 1 (314,56); 0,786 (278,87); 0,618 (250,85); 0,5 (231,17); 0,382 (211,48); 0,236 (187,13); 0 (147,77).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1994916247902065072\nGambar: /workspace/jthere-dashboard/more/final/1994916247902065072.jpg", "link": "https://x.com/JTheretohelp1/status/1994916247902065072", "date": "30 Nov 2025, 06:47 WIB"}];
const SPRITES: Record<string, Spr> = {"135": {"s": "saham2_a", "x": 0.00142, "y": 0.002098, "w": 0.331439, "h": 0.253846, "ar": 1.92837, "pw": 700, "ph": 363}, "137": {"s": "saham2_a", "x": 0.33428, "y": 0.002098, "w": 0.331439, "h": 0.253846, "ar": 1.92837, "pw": 700, "ph": 363}, "145": {"s": "saham2_a", "x": 0.66714, "y": 0.002098, "w": 0.331439, "h": 0.227972, "ar": 2.14724, "pw": 700, "ph": 326}, "147": {"s": "saham2_a", "x": 0.00142, "y": 0.258042, "w": 0.331439, "h": 0.227972, "ar": 2.14724, "pw": 700, "ph": 326}, "149": {"s": "saham2_a", "x": 0.33428, "y": 0.258042, "w": 0.331439, "h": 0.208392, "ar": 2.34899, "pw": 700, "ph": 298}, "151": {"s": "saham2_a", "x": 0.66714, "y": 0.258042, "w": 0.331439, "h": 0.227972, "ar": 2.14724, "pw": 700, "ph": 326}, "153": {"s": "saham2_a", "x": 0.00142, "y": 0.488112, "w": 0.331439, "h": 0.195804, "ar": 2.5, "pw": 700, "ph": 280}, "155": {"s": "saham2_a", "x": 0.33428, "y": 0.488112, "w": 0.331439, "h": 0.253846, "ar": 1.92837, "pw": 700, "ph": 363}, "156": {"s": "saham2_a", "x": 0.66714, "y": 0.488112, "w": 0.331439, "h": 0.253846, "ar": 1.92837, "pw": 700, "ph": 363}, "158": {"s": "saham2_a", "x": 0.00142, "y": 0.744056, "w": 0.331439, "h": 0.253846, "ar": 1.92837, "pw": 700, "ph": 363}, "160": {"s": "saham2_a", "x": 0.33428, "y": 0.744056, "w": 0.331439, "h": 0.253846, "ar": 1.92837, "pw": 700, "ph": 363}, "161": {"s": "saham2_a", "x": 0.66714, "y": 0.744056, "w": 0.331439, "h": 0.253846, "ar": 1.92837, "pw": 700, "ph": 363}, "163": {"s": "saham2_b", "x": 0.000875, "y": 0.239844, "w": 0.1972, "h": 0.379175, "ar": 0.53651, "pw": 676, "ph": 1260}, "166": {"s": "saham2_b", "x": 0.000875, "y": 0.000903, "w": 0.204201, "h": 0.11285, "ar": 1.86667, "pw": 700, "ph": 375}, "167": {"s": "saham2_b", "x": 0.205951, "y": 0.000903, "w": 0.204201, "h": 0.085465, "ar": 2.46479, "pw": 700, "ph": 284}, "175": {"s": "saham2_b", "x": 0.411027, "y": 0.000903, "w": 0.204201, "h": 0.149865, "ar": 1.40562, "pw": 700, "ph": 498}, "176": {"s": "saham2_b", "x": 0.19895, "y": 0.239844, "w": 0.197783, "h": 0.379175, "ar": 0.5381, "pw": 678, "ph": 1260}, "178": {"s": "saham2_b", "x": 0.397608, "y": 0.239844, "w": 0.197783, "h": 0.379175, "ar": 0.5381, "pw": 678, "ph": 1260}, "179": {"s": "saham2_b", "x": 0.000875, "y": 0.15167, "w": 0.204201, "h": 0.084863, "ar": 2.48227, "pw": 700, "ph": 282}, "194": {"s": "saham2_b", "x": 0.596266, "y": 0.239844, "w": 0.204201, "h": 0.37105, "ar": 0.56772, "pw": 700, "ph": 1233}, "195": {"s": "saham2_b", "x": 0.205951, "y": 0.15167, "w": 0.204201, "h": 0.087271, "ar": 2.41379, "pw": 700, "ph": 290}, "215": {"s": "saham2_b", "x": 0.801342, "y": 0.239844, "w": 0.197783, "h": 0.379175, "ar": 0.5381, "pw": 678, "ph": 1260}, "217": {"s": "saham2_b", "x": 0.000875, "y": 0.619922, "w": 0.20245, "h": 0.379175, "ar": 0.55079, "pw": 694, "ph": 1260}, "220": {"s": "saham2_b", "x": 0.204201, "y": 0.619922, "w": 0.20245, "h": 0.379175, "ar": 0.55079, "pw": 694, "ph": 1260}};
const SHEETS: Record<string, string> = {"saham2_a": "../assets/a182baa843e9c1e775d14d16.webp", "saham2_b": "../assets/3e4e235abae4527f305a1fc5.webp"};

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
