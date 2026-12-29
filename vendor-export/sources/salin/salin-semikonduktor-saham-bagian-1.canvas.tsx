import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Semikonduktor & saham bagian 1";
const SUB = "21 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":true,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "R06", "label": "06", "title": "MSTR (Strategy Inc., mingguan) - Level 0,618", "text": "06. MSTR (Strategy Inc., mingguan) - Level 0,618\nWaktu posting: 13 Nov 2026, 09.34 WIB\nAnalisa: Fibonacci retracement, analogi dengan penurunan 2022\nHarga saat chart dibuat: 114,41\nFibonacci: 0 = 536,42 | 0,236 = 423,89 | 0,382 = 354,40 | 0,5 = 284,24 | 0,618 = 54,42 | 0,786 = 29,22 | 1 = 13,23\nProyeksi: turun sekitar -67% ke 0,618 (54,42), dibandingkan -64% di siklus sebelumnya\nTeks postingan: \"holders will be LUCKY if it holds the .618\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2121069222084194653", "link": "https://x.com/JTheretohelp1/status/2121069222084194653", "date": "13 Nov 2026, 09.34 WIB"}, {"num": "R09", "label": "09", "title": "COIN (Coinbase, mingguan) - Complex Top / Head & Shoulders", "text": "09. COIN (Coinbase, mingguan) - Complex Top / Head & Shoulders\nWaktu posting: 5 Nov 2026, 09.36 WIB\nAnalisa: complex head & shoulders, Fibonacci\nHarga saat chart dibuat: 151,50\nFibonacci: 0 = 442,33 | 0,236 = 337,16 | 0,382 = 261,27 | 0,5 = 218,09 | 0,618 = 66,42 | 0,786 = 55,48 | 1 = 31,53\nTarget: sekitar 45,89\nTeks postingan: \"If you like Coinbase at 150, you are going to love it at 45!\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2118170452778537457", "link": "https://x.com/JTheretohelp1/status/2118170452778537457", "date": "5 Nov 2026, 09.36 WIB"}, {"num": "R14", "label": "14", "title": "SOX (Philadelphia Semiconductor Index, harian) - Elliott Wave & 200MA", "text": "14. SOX (Philadelphia Semiconductor Index, harian) - Elliott Wave & 200MA\nWaktu posting: 24 Okt 2026, 00.54 WIB\nAnalisa: hitungan Elliott (1)-(5) dan a-b-c, Fibonacci, 200MA, pola candle\nNilai saat chart dibuat: 10.801,08\nFibonacci: 1 = 13.374,48 | 0,786 = 12.880,01\nSupport utama: sekitar 10.650, \"The most important support line on the SOX. Lose this, Wave 3 lower commences.\"\nResistance baru: sekitar 11.500-12.300\nAnotasi: \"Shooting Star at Precise Fibonacci Measurement\"\nTeks postingan: kalau rebound, terjadi di sekitar 200MA. Kalau 200MA jebol, support berikutnya di \"1-wave low\".\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2113690538729758910", "link": "https://x.com/JTheretohelp1/status/2113690538729758910", "date": "24 Okt 2026, 00.54 WIB"}, {"num": "C1", "label": "CADANGAN A", "title": "NVDA vs S&P 500 2022 (analogi)", "text": "CADANGAN A. NVDA vs S&P 500 2022 (analogi)\nWaktu posting: 22 Des 2026, 22.01 WIB\nLink: https://x.com/JTheretohelp1/status/2135390276155847081", "link": "https://x.com/JTheretohelp1/status/2135390276155847081", "date": "22 Des 2026, 22.01 WIB"}, {"num": "010", "label": "010", "title": "SMH (VanEck Semiconductor ETF, 1 hari) - Fibonacci Measurement Acquired", "text": "010. SMH (VanEck Semiconductor ETF, 1 hari) - Fibonacci Measurement Acquired\nWaktu posting: 19 Okt 2026, 23.23 WIB\nAnalisa: Elliott (i-v, 1-5), cup & handle, Fibonacci\nHarga saat chart dibuat: 600,48\nFibonacci: 1 = 641,09 | 0,786 = 617,50 | 0,618 = 599,99 | 0,5 = 582,32 | 0,382 = 560,78 | 0 = 538,07\nInti: label \"Fibonacci Measurement Acquired\" di 641,09. Teks: top semikonduktor sudah terbentuk sejak Juni; kalau support sekarang jebol, penurunannya besar.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2112218143498150194", "link": "https://x.com/JTheretohelp1/status/2112218143498150194", "date": "19 Okt 2026, 23.23 WIB"}, {"num": "012", "label": "012", "title": "MSTR (Strategy Inc., 1 bulan) - Sinyal jual bulanan", "text": "012. MSTR (Strategy Inc., 1 bulan) - Sinyal jual bulanan\nWaktu posting: 8 Jul 2026, 23.46 WIB\nAnalisa: ekstensi Fibonacci, perbandingan struktur 2021-2022 vs 2025\nHarga saat chart dibuat: 269,51\nLevel: 4,236 = 521,79 | 3,618 = 447,61 | 2,618 = 327,59 | 1,618 = 207,57 | 1 = 133,39 | 0,786 = 107,71 | 0,618 = 87,54 | 0,5 = 73,38 | 0,382 = 59,22 | 0,236 = 47 | 0 = 13,37\nCatatan: chart aslinya dibuat 1 Nov 2025 (tertulis di gambar)\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2074897878267371573", "link": "https://x.com/JTheretohelp1/status/2074897878267371573", "date": "8 Jul 2026, 23.46 WIB"}, {"num": "014", "label": "014", "title": "SOXX (iShares Semiconductor ETF, 1 minggu) - Target 4,236 Fib", "text": "014. SOXX (iShares Semiconductor ETF, 1 minggu) - Target 4,236 Fib\nWaktu posting: 3 Jun 2026, 20.15 WIB\nAnalisa: ekstensi Fibonacci, MA Ribbon\nHarga saat chart dibuat: 605,02\nLevel: 4,272 = 659,62 | 2 = 387,68 | 1,272 = 300,54 | 1 = 267,98 | 0,786 = 242,37 | 0,618 = 215,13 | 0,5 = 194,01 | 0,382 = 176,53 | 0 = 148,29\nTeks postingan: \"When do semi's top? When we hit the 4.236 Fib\"\nCatatan: chart menulis 4,272, teks menulis 4,236\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2062161167007502767", "link": "https://x.com/JTheretohelp1/status/2062161167007502767", "date": "3 Jun 2026, 20.15 WIB"}, {"num": "015", "label": "015", "title": "AMZN (Amazon, 1 bulan) - Fibonacci & bear cross MACD", "text": "015. AMZN (Amazon, 1 bulan) - Fibonacci & bear cross MACD\nWaktu posting: 18 Feb 2026, 05.03 WIB\nAnalisa: Fibonacci retracement, dua bear cross MACD (Agu 2021 dan Des 2025)\nHarga saat chart dibuat: 201,15\nFibonacci: 1,618 = 255,51 | 1 = 189,05 | 0,786 = 166,04 | 0,618 = 147,97 | 0,5 = 135,28 | 0,382 = 122,59 | 0,236 = 106,89 | 0 = 81,51\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2023881077946020177", "link": "https://x.com/JTheretohelp1/status/2023881077946020177", "date": "18 Feb 2026, 05.03 WIB"}, {"num": "018", "label": "018", "title": "AMD (1 hari) - Pola M / Double Top", "text": "018. AMD (1 hari) - Pola M / Double Top\nWaktu posting: 4 Feb 2026, 05.31 WIB\nAnalisa: double top (pola M), neckline, Fibonacci\nHarga saat chart dibuat: 242,11\nFibonacci: 1,272 = 269,15 (garis puncak ganda) | 1 = 228,02 | 0,786 = 195,66 | 0,618 = 170,25 | 0,5 = 152,41 | 0,382 = 134,57 | 0,236 = 112,49\nInti: inset menjelaskan pola M dengan neckline dan titik breakout\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2018814753112793513", "link": "https://x.com/JTheretohelp1/status/2018814753112793513", "date": "4 Feb 2026, 05.31 WIB"}, {"num": "025", "label": "025", "title": "SOX (Philadelphia Semiconductor, 1 hari) - Measured move tercapai", "text": "025. SOX (Philadelphia Semiconductor, 1 hari) - Measured move tercapai\nWaktu posting: 16 Jan 2026, 01.03 WIB\nAnalisa: Fibonacci retracement / measured move\nHarga saat chart dibuat: 7.971,40\nFibonacci: 1 = 7.997,80 | 0,786 = 7.716,26 | 0,618 = 7.495,23 | 0,5 = 7.333,99 | 0,382 = sekitar 7.184 | 0,236 = 6.992,58 | 0 = 6.682,17\nInti: label \"Up 30% since Thanksgiving\", tanda \"?\" di puncak\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2011861771896934704", "link": "https://x.com/JTheretohelp1/status/2011861771896934704", "date": "16 Jan 2026, 01.03 WIB"}, {"num": "041", "label": "041", "title": "NVDA - Level kunci $180", "text": "041. NVDA - Level kunci $180\nWaktu posting: 17 Nov 2025, 22.58 WIB\nAnalisa: Fibonacci, support\nData: $180 adalah level utama karena harga beberapa kali memantul di sana, dan itu level Fibonacci besar pertama\nLink: https://x.com/JTheretohelp1/status/1990449480534233286", "link": "https://x.com/JTheretohelp1/status/1990449480534233286", "date": "17 Nov 2025, 22.58 WIB"}, {"num": "056", "label": "056", "title": "MICRON (MU, harian) - Turun 25% sejak peringatan", "text": "056. MICRON (MU, harian) - Turun 25% sejak peringatan\nWaktu posting: 13 Jul 2026, 23.52 WIB\nAnalisa: resistance rail, bearish divergence\nData: MU turun 25% sejak peringatan sebelumnya. Menurutnya, ambil profit saat harga menyentuh resistance dengan bearish divergence. Semikonduktor masih lemah.\nLink: https://x.com/JTheretohelp1/status/2076711296783843577", "link": "https://x.com/JTheretohelp1/status/2076711296783843577", "date": "13 Jul 2026, 23.52 WIB"}, {"num": "065", "label": "065", "title": "MSTR (Weekly) - Death cross mingguan, harga di bawah MA50 & MA200", "text": "065. MSTR (Weekly) - Death cross mingguan, harga di bawah MA50 & MA200\nWaktu posting: 20 Okt 2026, 10:22 WIB\nAnalisa: Death cross textbook saat MA50 mingguan memotong ke bawah MA200 mingguan, dengan harga di bawah keduanya. Ada hidden bearish divergence pada DMI/ADX (panel atas) dan awan Ichimoku di atas harga. Momentum Stoch/RSI juga menurun (tidak ditampilkan).\nData: Last 136,02; MA(50) 141,33; MA(200) 166,54; death cross ditandai lingkaran merah di sekitar 170-an. ADX 21,20; +DI 22,76; -DI 18,06.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2112383903277179112", "link": "https://x.com/JTheretohelp1/status/2112383903277179112", "date": "20 Okt 2026, 10:22 WIB"}, {"num": "068", "label": "068", "title": "SOX Semikonduktor (Daily) - Ujian MA50 dan resistance horizontal", "text": "068. SOX Semikonduktor (Daily) - Ujian MA50 dan resistance horizontal\nWaktu posting: 5 Agu 2026, 04:19 WIB\nAnalisa: Setelah memperingatkan puncak semikonduktor, momen penentu rebound sektor ini mendekat. MA50 harian dan resistance horizontal menjadi ujian utama. Gagal di MA50 berarti rebound ini hanya rally retrace.\nData: Last 12.179,26; EMA(20) 11.930,76; MA(50) 12.733,16; MA(200) 9.284,00; resistance horizontal garis putus merah sekitar 12.700-12.750.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2084751008123727872", "link": "https://x.com/JTheretohelp1/status/2084751008123727872", "date": "5 Agu 2026, 04:19 WIB"}, {"num": "070", "label": "070", "title": "SOXX (Daily) - Berjuang di MA50", "text": "070. SOXX (Daily) - Berjuang di MA50\nWaktu posting: 7 Jul 2026, 21:08 WIB\nAnalisa: Setelah puncak semikonduktor tertebak, SOXX kesulitan di MA50. SOXX perlu mempertahankan MA50 (garis ungu/biru) atau menghadapi penurunan lebih dalam ke zona support lebih rendah. Penulis menilai semikonduktor sangat overbought dan menjadi trade paling crowded.\nData: Last 545,92; EMA(20) 588,63; MA(50) 550,55; MA(200) 379,01. Harga 545,92 sudah sedikit di bawah MA50 550,55.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2074495659177115750", "link": "https://x.com/JTheretohelp1/status/2074495659177115750", "date": "7 Jul 2026, 21:08 WIB"}, {"num": "079", "label": "079", "title": "Tesla (Monthly) - Rising wedge breakdown & MACD bear cross bulanan", "text": "079. Tesla (Monthly) - Rising wedge breakdown & MACD bear cross bulanan\nWaktu posting: 23 Jul 2026, 20:27 WIB\nAnalisa: Rising wedge bulanan dengan higher tops dan even higher bottoms; setelah laporan earnings/guidance, wedge tertembus secara tegas (Rising Wedge Breakdown). MACD bulanan bear cross; pada bear cross MACD bulanan sebelumnya, TSLA kehilangan lebih dari 70%.\nData: Last sekitar 323,61 (+10,25 / +3,28% di chart). Garis wedge atas sekitar 450-an. Referensi historis: penurunan >70% setelah bear cross MACD bulanan terakhir.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2080283789813567659", "link": "https://x.com/JTheretohelp1/status/2080283789813567659", "date": "23 Jul 2026, 20:27 WIB"}, {"num": "080", "label": "080", "title": "SOXX (Daily) - MA50 dipertahankan, bear cross 20/50, doji", "text": "080. SOXX (Daily) - MA50 dipertahankan, bear cross 20/50, doji\nWaktu posting: 10 Jul 2026, 00:44 WIB\nAnalisa: MA50 dipertahankan (bullish), tetapi ada bear cross 20/50 (bearish); harga kembali di atas MA20 dan membentuk doji/spinning top (indecision). Gap masih tersisa di bawah candle ATH. Terlalu dini menyebut THE top, tetapi terlalu mahal/terlalu stretched. Penulis menutup sebagian besar short di MA50.\nData: Last 590,59; EMA(20) 586,97; MA(50) 555,39; TEMA(20) 580,35. ADX 17,24; +DI 25,06; -DI 32,88. Support MA50 sekitar 555.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2075274911401038197", "link": "https://x.com/JTheretohelp1/status/2075274911401038197", "date": "10 Jul 2026, 00:44 WIB"}, {"num": "101", "label": "101", "title": "Wendy's (Monthly) - Double top bulanan", "text": "101. Wendy's (Monthly) - Double top bulanan\nWaktu posting: 23 Jun 2026, 10:25 WIB\nAnalisa: WEN membentuk double top pada chart bulanan (garis merah di sekitar 20-21) dan mulai turun. Penulis mengaitkannya dengan konsumen kelas bawah & menengah yang kehabisan dana untuk fast food.\nData: WEN 6,37 (-0,13 / -1,93% di chart). Resistance double top sekitar 20-21.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2069260578309202266", "link": "https://x.com/JTheretohelp1/status/2069260578309202266", "date": "23 Jun 2026, 10:25 WIB"}, {"num": "110", "label": "110", "title": "Netflix / NFLX (Daily) - Rising wedge bearish setahun lalu, retracement Fibonacci", "text": "110. Netflix / NFLX (Daily) - Rising wedge bearish setahun lalu, retracement Fibonacci\nWaktu posting: 18 Okt 2026, 19:52 WIB\nAnalisa: Setahun sebelumnya penulis membagikan analisa \"TA Matters\" yang menyorot textbook bearish rising wedge NFLX yang mencapai target golden ratio (1,618 Fibonacci), menyiratkan puncak sudah terbentuk. Chart saat ini menunjukkan NFLX turun dari puncak sekitar 134 ke area 70.\nData: Fib 0% (133,913); 23,6% (106,236); 38,2% (89,114); 50% (75,225); 61,8% (61,436); 76,4% (44,314); 100% (16,637). Harga sekitar 70, dekat Fib 50%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2111802513619873829", "link": "https://x.com/JTheretohelp1/status/2111802513619873829", "date": "18 Okt 2026, 19:52 WIB"}, {"num": "120", "label": "120", "title": "SOX / Philadelphia Semiconductor (Weekly) - DI+ memotong di bawah ADX, rail atas sebagai resistance", "text": "120. SOX / Philadelphia Semiconductor (Weekly) - DI+ memotong di bawah ADX, rail atas sebagai resistance\nWaktu posting: 30 Jun 2026, 05:03 WIB\nAnalisa: DI+ mingguan (hijau) memotong kembali di bawah ADX (hitam), menandakan momentum beli melemah. Rail atas channel naik jangka panjang menjadi resistance. Harga berada di dekat puncak channel setelah reli parabola.\nData: Last 13.709,66; EMA(20) 11.092,90; MA(50) 8.249,06; MA(200) 5.148,07. ADX 41,04; +DI 36,02; -DI 11,44.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2071716111284855180", "link": "https://x.com/JTheretohelp1/status/2071716111284855180", "date": "30 Jun 2026, 05:03 WIB"}, {"num": "131", "label": "131", "title": "DTCR / Data Center & Digital Infrastructure ETF (Weekly) - Target cup and handle tercapai, risiko kehilangan volume shelf", "text": "131. DTCR / Data Center & Digital Infrastructure ETF (Weekly) - Target cup and handle tercapai, risiko kehilangan volume shelf\nWaktu posting: 14 Sep 2026, 09:21 WIB\nAnalisa: Menambah konfluensi pada analisa @great_martis. Pengukuran pola cup and handle tercapai (\"Target Acquired\"). Harga dekat kehilangan volume shelf terbesar dan sudah lama kehilangan MA20 mingguan.\nData: Last 31,94. Target minimum sekitar 31,9; MA20 mingguan 28,26; Overnight 27,91. Fib handle: 0 (18,90), 0,5 (15,35), 0,618 (14,35), 0,786 (12,92), 1 (11,10). Backtest breakout sekitar 18,9.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2099322656449257886", "link": "https://x.com/JTheretohelp1/status/2099322656449257886", "date": "14 Sep 2026, 09:21 WIB"}];
const SPRITES: Record<string, Spr> = {"R06": {"s": "saham1_a", "x": 0.001083, "y": 0.00153, "w": 0.252708, "h": 0.148904, "ar": 2.39726, "pw": 700, "ph": 292}, "R09": {"s": "saham1_a", "x": 0.254874, "y": 0.00153, "w": 0.252708, "h": 0.166242, "ar": 2.14724, "pw": 700, "ph": 326}, "R14": {"s": "saham1_a", "x": 0.508664, "y": 0.00153, "w": 0.252708, "h": 0.146354, "ar": 2.43902, "pw": 700, "ph": 287}, "C1": {"s": "saham1_a", "x": 0.001083, "y": 0.169301, "w": 0.252708, "h": 0.18511, "ar": 1.92837, "pw": 700, "ph": 363}, "010": {"s": "saham1_a", "x": 0.254874, "y": 0.169301, "w": 0.252708, "h": 0.18511, "ar": 1.92837, "pw": 700, "ph": 363}, "012": {"s": "saham1_a", "x": 0.001083, "y": 0.355941, "w": 0.252708, "h": 0.559918, "ar": 0.63752, "pw": 700, "ph": 1098}, "014": {"s": "saham1_a", "x": 0.508664, "y": 0.169301, "w": 0.252708, "h": 0.165222, "ar": 2.16049, "pw": 700, "ph": 324}, "015": {"s": "saham1_a", "x": 0.254874, "y": 0.355941, "w": 0.244765, "h": 0.642529, "ar": 0.5381, "pw": 678, "ph": 1260}, "018": {"s": "saham1_a", "x": 0.500722, "y": 0.355941, "w": 0.244765, "h": 0.642529, "ar": 0.5381, "pw": 678, "ph": 1260}, "025": {"s": "saham1_a", "x": 0.74657, "y": 0.355941, "w": 0.252347, "h": 0.642529, "ar": 0.55476, "pw": 699, "ph": 1260}, "041": {"s": "saham1_b", "x": 0.00142, "y": 0.001226, "w": 0.331439, "h": 0.193707, "ar": 1.47679, "pw": 700, "ph": 474}, "056": {"s": "saham1_b", "x": 0.33428, "y": 0.001226, "w": 0.331439, "h": 0.162648, "ar": 1.75879, "pw": 700, "ph": 398}, "065": {"s": "saham1_b", "x": 0.66714, "y": 0.001226, "w": 0.331439, "h": 0.281161, "ar": 1.01744, "pw": 700, "ph": 688}, "068": {"s": "saham1_b", "x": 0.00142, "y": 0.283613, "w": 0.331439, "h": 0.234164, "ar": 1.22164, "pw": 700, "ph": 573}, "070": {"s": "saham1_b", "x": 0.33428, "y": 0.283613, "w": 0.331439, "h": 0.236208, "ar": 1.21107, "pw": 700, "ph": 578}, "079": {"s": "saham1_b", "x": 0.66714, "y": 0.283613, "w": 0.331439, "h": 0.153249, "ar": 1.86667, "pw": 700, "ph": 375}, "080": {"s": "saham1_b", "x": 0.00142, "y": 0.521046, "w": 0.331439, "h": 0.236208, "ar": 1.21107, "pw": 700, "ph": 578}, "101": {"s": "saham1_b", "x": 0.33428, "y": 0.521046, "w": 0.331439, "h": 0.148345, "ar": 1.92837, "pw": 700, "ph": 363}, "110": {"s": "saham1_b", "x": 0.66714, "y": 0.521046, "w": 0.331439, "h": 0.157744, "ar": 1.81347, "pw": 700, "ph": 386}, "120": {"s": "saham1_b", "x": 0.00142, "y": 0.75848, "w": 0.331439, "h": 0.240294, "ar": 1.19048, "pw": 700, "ph": 588}, "131": {"s": "saham1_b", "x": 0.33428, "y": 0.75848, "w": 0.331439, "h": 0.148345, "ar": 1.92837, "pw": 700, "ph": 363}};
const SHEETS: Record<string, string> = {"saham1_a": "../assets/991f71a6ef1683dfe97a1408.webp", "saham1_b": "../assets/72e4d7e4a9415f36f2ca45e3.webp"};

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
