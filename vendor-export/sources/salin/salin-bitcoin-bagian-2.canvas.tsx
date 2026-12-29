import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Bitcoin bagian 2";
const SUB = "25 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":true,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "006", "label": "006", "title": "BITCOIN (BTC/USD, 1 hari) - POC & Golden Ratio", "text": "006. BITCOIN (BTC/USD, 1 hari) - POC & Golden Ratio\nWaktu posting: 16 Feb 2026, 01.17 WIB\nAnalisa: Fibonacci, Point of Control volume, skenario bull/bear\nHarga saat chart dibuat: 77.792,14\nPOC: 96.438,05 (\"Most Important Line on Price Chart = POC\")\nFibonacci: 1 = 126.946,16 | 0,786 = 116.216,40 | 0,618 = 108.578,00 | 0,5 = 103.713,06 | 0,382 = 97.848,07 | 0,236 = 91.480,00 | 0 = 78.480,00\nLegenda: hijau = bull market berlanjut jika close di atas garis hijau; kuning = \"Extreme Fear turns to Greed at Golden Ratio\"; merah = gagal tembus berarti retrace standar dan bisa turun lagi\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2023099341695783055", "link": "https://x.com/JTheretohelp1/status/2023099341695783055", "date": "16 Feb 2026, 01.17 WIB"}, {"num": "007", "label": "007", "title": "BITCOIN (BTC/USD, 1 hari) - Hammer di pengukuran Fibonacci", "text": "007. BITCOIN (BTC/USD, 1 hari) - Hammer di pengukuran Fibonacci\nWaktu posting: 6 Feb 2026, 08.11 WIB\nAnalisa: Fibonacci retracement, candle hammer\nHarga saat chart dibuat: 63.981,93\nFibonacci: 0 = 98.050,16 | 0,236 = 88.088,36 | 0,382 = 82.439,08 | 0,5 = 78.139,07 | 0,618 = 74.063,35 | 0,786 = 68.624,70 | 1 = 62.271,34 (dilingkari di dasar)\nTeks postingan: \"Bitcoin low = $60,001 ... next support = 60K ... Hammer candle forming at key fib measurement\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2019579785907957793", "link": "https://x.com/JTheretohelp1/status/2019579785907957793", "date": "6 Feb 2026, 08.11 WIB"}, {"num": "008", "label": "008", "title": "BITCOIN (BTC/USD, 1 minggu) - Reaksi di ekstensi Fibonacci ABC", "text": "008. BITCOIN (BTC/USD, 1 minggu) - Reaksi di ekstensi Fibonacci ABC\nWaktu posting: 6 Feb 2026, 04.01 WIB\nAnalisa: pola ABC, ekstensi Fibonacci\nHarga saat chart dibuat: 63.680,62\nFibonacci: 0 = 97.757,51 | 0,236 = 87.893,19 | 0,382 = 82.295,67 | 0,5 = 78.033,22 | 0,618 = 73.991,53 | 0,786 = 68.595,80 | 1 = 62.288,64 (target di dasar)\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2019516656398340225", "link": "https://x.com/JTheretohelp1/status/2019516656398340225", "date": "6 Feb 2026, 04.01 WIB"}, {"num": "009", "label": "009", "title": "BITCOIN (BTC/USD, 1 hari) - Top Call di Log Growth Arc", "text": "009. BITCOIN (BTC/USD, 1 hari) - Top Call di Log Growth Arc\nWaktu posting: 22 Jan 2026, 00.06 WIB\nAnalisa: Log Growth Arc, sine line, potensi H&S besar\nHarga saat chart dibuat: 87.739,28\nData: 1 = 126.848,47 di puncak \"Top Call\" | 0,382 = 98.110,49 | 0,236 = 91.321,26 (level lain tertutup lengkung). Zona \"Bull/Bear Zone\" sekitar 74.500-80.500.\nTeks postingan: zona Bull/Bear berfungsi sebagai neckline; tembus ke bawah mengukuhkan tren bearish; harga ditolak di 0,382\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2014021904156221726", "link": "https://x.com/JTheretohelp1/status/2014021904156221726", "date": "22 Jan 2026, 00.06 WIB"}, {"num": "035", "label": "035", "title": "BITCOIN (mingguan) - Cup & Handle terpenuhi", "text": "035. BITCOIN (mingguan) - Cup & Handle terpenuhi\nWaktu posting: 1 Des 2025, 10.14 WIB\nAnalisa: cup & handle, volume shelf\nData: target cup & handle tercapai. Support utama di area 80K dan puncak Maret 2024, bertepatan dengan volume shelf besar.\nLink: https://x.com/JTheretohelp1/status/1995330631992307948", "link": "https://x.com/JTheretohelp1/status/1995330631992307948", "date": "1 Des 2025, 10.14 WIB"}, {"num": "047", "label": "047", "title": "BITCOIN (harian) - Resistance 117K & 121K", "text": "047. BITCOIN (harian) - Resistance 117K & 121K\nWaktu posting: 14 Okt 2025, 22.08 WIB\nAnalisa: POC volume shelf, Ichimoku cloud\nData: resistance jangka pendek 117K (POC volume shelf besar dan Ichimoku cloud), lalu area 121K. Support di low flash crash hari Jumat. Osilator timeframe besar masih lemah.\nLink: https://x.com/JTheretohelp1/status/1978115580210151824", "link": "https://x.com/JTheretohelp1/status/1978115580210151824", "date": "14 Okt 2025, 22.08 WIB"}, {"num": "055", "label": "055", "title": "BITCOIN (mingguan) - Weekly 200MA direbut kembali", "text": "055. BITCOIN (mingguan) - Weekly 200MA direbut kembali\nWaktu posting: 19 Jul 2026, 04.19 WIB\nAnalisa: DMI, MACD, falling wedge\nData: DI- membuat lower high dan DI+ higher low (bullish divergence), MACD higher low, weekly 200MA direbut kembali, dan backtest breakout falling wedge\nLink: https://x.com/JTheretohelp1/status/2078590427456741476", "link": "https://x.com/JTheretohelp1/status/2078590427456741476", "date": "19 Jul 2026, 04.19 WIB"}, {"num": "062", "label": "062", "title": "BITCOIN (harian) - 2021 vs 2025, channel", "text": "062. BITCOIN (harian) - 2021 vs 2025, channel\nWaktu posting: 16 Des 2025, 08.35 WIB\nAnalisa: channel, Fibonacci retracement\nData: chart dari Vinny. Tidak ada pantulan sampai harga keluar dari channel, lalu Fibonacci retrace ditarik. Petunjuknya: 0,382 kemungkinan besar.\nLink: https://x.com/JTheretohelp1/status/2000741470660083801", "link": "https://x.com/JTheretohelp1/status/2000741470660083801", "date": "16 Des 2025, 08.35 WIB"}, {"num": "064", "label": "064", "title": "BITCOIN (bulanan) - Monthly MACD bear cross", "text": "064. BITCOIN (bulanan) - Monthly MACD bear cross\nWaktu posting: 30 Nov 2025, 03.06 WIB\nAnalisa: MACD bulanan, rising wedge\nData: monthly MACD akan bear cross. Bear cross bulanan terakhir terjadi setelah puncak 2021 di $69K, lalu BTC jatuh ke $15K.\nLink: https://x.com/JTheretohelp1/status/1994860585192755352", "link": "https://x.com/JTheretohelp1/status/1994860585192755352", "date": "30 Nov 2025, 03.06 WIB"}, {"num": "072", "label": "072", "title": "Bitcoin (Daily) - Bullish divergence RSI, short term bullish", "text": "072. Bitcoin (Daily) - Bullish divergence RSI, short term bullish\nWaktu posting: 7 Jul 2026, 04:20 WIB\nAnalisa: Bullish divergence pada RSI harian, MACD bull cross (masih di bawah garis 0), harga di atas MA20 (hijau) dan di bawah MA50. Jangka pendek bullish, tapi dasar yang bertahan diperkirakan baru terbentuk sekitar Oktober.\nData: Last 64.299,84; EMA(20) 62.535,09; MA(50) 66.499,89. Resistance mingguan MA20 di 71,2K (tidak ditampilkan). Garis horizontal di chart sekitar 74.000, 64.000 dan 62.000.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2074241986798698680", "link": "https://x.com/JTheretohelp1/status/2074241986798698680", "date": "7 Jul 2026, 04:20 WIB"}, {"num": "074", "label": "074", "title": "Bitcoin (Weekly) - DI- mengancam cross di atas ADX, harga di bawah semua MA kunci", "text": "074. Bitcoin (Weekly) - DI- mengancam cross di atas ADX, harga di bawah semua MA kunci\nWaktu posting: 2 Jun 2026, 20:04 WIB\nAnalisa: Bitcoin mengancam DI- cross di atas garis ADX (panel atas). Ini terjadi saat harga diperdagangkan di bawah semua MA kunci (EMA20, MA200). Support di $65K lalu $60K; kehilangan $60K bisa mendorong Bitcoin ke area 49K-52K.\nData: Last 68.951,27; EMA(20) 76.896,27; MA(200) 92.774,41. ADX 25,74; +DI 15,65; -DI 25,67. Support $65K & $60K; target turun 49K-52K bila $60K hilang.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2061796125955272723", "link": "https://x.com/JTheretohelp1/status/2061796125955272723", "date": "2 Jun 2026, 20:04 WIB"}, {"num": "075", "label": "075", "title": "Bitcoin (Weekly) - $76K & 21SMA sebagai resistance, harga terjebak di P-SAR", "text": "075. Bitcoin (Weekly) - $76K & 21SMA sebagai resistance, harga terjebak di P-SAR\nWaktu posting: 20 Apr 2026, 05:17 WIB\nAnalisa: $76K dan 21SMA mingguan (garis hijau) adalah resistance (sampai tertembus). Ada wick di atas $76K, tetapi 21SMA mingguan menahan harga. Harga masih tertanam di shading P-SAR merah, yang disebut penulis sebagai quicksand bagi harga.\nData: Last 73.881,13; MA(21) 78.275,09; MA(50) 96.803,18; SAR(0.02,0.2) 84.952,80. Resistance $76K / 21SMA sekitar 78,3K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2045990180641767844", "link": "https://x.com/JTheretohelp1/status/2045990180641767844", "date": "20 Apr 2026, 05:17 WIB"}, {"num": "076", "label": "076", "title": "Bitcoin (Weekly) - Countertrend rally: DI- cross kembali di bawah ADX, bullish engulfing di MA200", "text": "076. Bitcoin (Weekly) - Countertrend rally: DI- cross kembali di bawah ADX, bullish engulfing di MA200\nWaktu posting: 9 Jul 2026, 22:42 WIB\nAnalisa: Penulis tetap menilai countertrend rally sedang dimuat untuk Bitcoin karena DI- kembali memotong ke bawah ADX (merah di bawah hitam, panel atas); kejadian terakhir mengirim Bitcoin dari 63K ke 82K. Harga juga merebut kembali MA200 mingguan setelah bullish engulfing. Rally ini hanya countertrend dalam bear market, bukan dasar sesungguhnya, karena siklus Hurst baru bottom akhir tahun.\nData: Last 63.063,47; EMA(20) 71.073,43; MA(50) 87.492,77; MA(200) 62.871,07. ADX 30,51; +DI 12,74; -DI 28,64. Invalidasi: kehilangan low Juni 57,8K atau close beberapa candle mingguan di bawah MA200 mingguan.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2075244235817726325", "link": "https://x.com/JTheretohelp1/status/2075244235817726325", "date": "9 Jul 2026, 22:42 WIB"}, {"num": "081", "label": "081", "title": "Bitcoin (Daily) - Support MA50, resistance MA200", "text": "081. Bitcoin (Daily) - Support MA50, resistance MA200\nWaktu posting: 22 Mei 2026, 22:02 WIB\nAnalisa: \"Crypto bros\" telah pergi. Support = MA50 (garis biru), resistance = MA200 (garis merah). Sirene peringatan berbunyi karena MACD mendekati garis tengah dan mengancam cross. Dana panas crypto dinilai beralih ke saham space dan semikonduktor.\nData: Last 76.702,76; EMA(20) 78.231,55; MA(50) 76.412,90; MA(200) 80.799,29. ADX 19,96; +DI 17,77; -DI 16,06.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2057839601834700987", "link": "https://x.com/JTheretohelp1/status/2057839601834700987", "date": "22 Mei 2026, 22:02 WIB"}, {"num": "082", "label": "082", "title": "Bitcoin (Monthly) - Siklus Hurst/sine line, cycle top 2013-2025", "text": "082. Bitcoin (Monthly) - Siklus Hurst/sine line, cycle top 2013-2025\nWaktu posting: 4 Feb 2026, 09:17 WIB\nAnalisa: Panggilan puncak BTC yang diprediksi Mei 2025 lewat analisis siklus. Garis sine/siklus Hurst sebagai panduan, oscillator sebagai konfirmasi. Chart menandai cycle top 2013, 2017, 2021, dan 2025 dengan panah turun setelahnya dan cycle low di garis merah bawah.\nData: BTCUSD 102.758,89 (bulanan, -498,23 / -0,48%). Puncak siklus ditandai 2013, 2017, 2021, 2025; dasar siklus berikutnya diproyeksikan sekitar 2026-2027.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2018871437029703828", "link": "https://x.com/JTheretohelp1/status/2018871437029703828", "date": "4 Feb 2026, 09:17 WIB"}, {"num": "088", "label": "088", "title": "Bitcoin (Monthly) - Bear cross MACD bulanan & candle Desember di bawah trendline 10 tahun", "text": "088. Bitcoin (Monthly) - Bear cross MACD bulanan & candle Desember di bawah trendline 10 tahun\nWaktu posting: 21 Des 2025, 02:41 WIB\nAnalisa: Setiap bear cross MACD bulanan menghasilkan bear market untuk Bitcoin. Kali ini candle Desember tercetak DI BAWAH trendline 10 tahun Bitcoin. Terlepas dari retrace rally, 6 Oktober adalah THE top untuk Bitcoin.\nData: BTC/USD 88.200,1 (+94,9 / +0,11% di chart). Titik bear market ditandai 2018, 2022, dan 2025/26; \"Whoops\" menandai breakdown di bawah trendline 10 tahun.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2002464505901822101", "link": "https://x.com/JTheretohelp1/status/2002464505901822101", "date": "21 Des 2025, 02:41 WIB"}, {"num": "098", "label": "098", "title": "Bitcoin (Weekly) - Candle mingguan close di bawah MA200, retrace Fib", "text": "098. Bitcoin (Weekly) - Candle mingguan close di bawah MA200, retrace Fib\nWaktu posting: 29 Jun 2026, 07:46 WIB\nAnalisa: Candle mingguan Bitcoin close di bawah MA200 mingguan. Terlepas dari kemungkinan bounce, chart ini dinilai \"sick\". Chart memuat retracement/zigzag Fibonacci (label 0,62; 0,565; 1,326; 2,801; 1,317; 3,006; 0,171; 1,135).\nData: Last 59.258,02; MA(50) 88.534,29; MA(200) 62.642,21. Low 58.915,12. ADX 29,88; +DI 13,16; -DI 31,10.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2071394784875253935", "link": "https://x.com/JTheretohelp1/status/2071394784875253935", "date": "29 Jun 2026, 07:46 WIB"}, {"num": "100", "label": "100", "title": "Bitcoin (Daily) - Di bawah semua MA, DMI/ADX bearish", "text": "100. Bitcoin (Daily) - Di bawah semua MA, DMI/ADX bearish\nWaktu posting: 24 Jun 2026, 21:25 WIB\nAnalisa: Tidak ada yang bullish pada Bitcoin sejak panggilan puncak di 126K. Analisis siklus menunjukkan dasar yang bertahan sekitar kuartal keempat. Bitcoin berada di bawah semua MA, indikator DMI/ADX tetap bearish (atas chart), dan harga di bawah awan Ichimoku.\nData: Last 60.907,88; EMA(20) 64.650,39; MA(50) 71.073,78; Ichimoku 65.281,31 / 70.972,82. ADX 34,08; +DI 16,35; -DI 29,80.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2069789126291804583", "link": "https://x.com/JTheretohelp1/status/2069789126291804583", "date": "24 Jun 2026, 21:25 WIB"}, {"num": "103", "label": "103", "title": "Bitcoin (Daily) - Menguji MA200: breakout ke $87K-$90K atau gagal dan kembali ke $60K", "text": "103. Bitcoin (Daily) - Menguji MA200: breakout ke $87K-$90K atau gagal dan kembali ke $60K\nWaktu posting: 12 Mei 2026, 23:47 WIB\nAnalisa: Chart yang mudah dibaca. Nasib Bitcoin sederhana: bila menembus garis merah (MA200), bergerak ke $87K-$90K. Bila gagal di sini, retest MA yang lebih kecil; bila kehilangan itu juga, kembali ke $60K dalam waktu singkat. MACD terlihat mencurigakan.\nData: Last 80.366,48; EMA(20) 79.026,62; MA(50) 74.386,72; MA(200) 82.438,94. RSI 58,93. Target naik $87K-$90K; target turun $60K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2054241982516453702", "link": "https://x.com/JTheretohelp1/status/2054241982516453702", "date": "12 Mei 2026, 23:47 WIB"}, {"num": "104", "label": "104", "title": "Bitcoin - MA100 jebol, MA200 berikutnya", "text": "104. Bitcoin - MA100 jebol, MA200 berikutnya\nWaktu posting: 5 Feb 2026, 23:17 WIB\nAnalisa: MA100 (ungu) sudah ditinggalkan dan harga menembusnya ke bawah; MA200 (putih) berikutnya. Di bear market sebelumnya, Bitcoin turun ke MA200 lalu diperdagangkan di bawah MA200 selama berminggu-minggu sebelum bottoming. Namun, bila pasar tradisional masuk secular bear, kali ini mungkin berbeda. Sumber: LSEG.\nData: Harga 70.698,80; MA100 87.319,28; MA200 58.059,69.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2019445252273152318", "link": "https://x.com/JTheretohelp1/status/2019445252273152318", "date": "5 Feb 2026, 23:17 WIB"}, {"num": "119", "label": "119", "title": "Bitcoin (Daily) - Kembali di atas MA50, potensi inverse H&S", "text": "119. Bitcoin (Daily) - Kembali di atas MA50, potensi inverse H&S\nWaktu posting: 15 Jul 2026, 21:32 WIB\nAnalisa: Harga kembali di atas MA50 (bullish), DI- ditolak dari ADX (bullish), inverse H&S (berpotensi bullish), sentimen buruk (contrarian bullish), MACD akan memotong garis tengah (bullish). Bila menembus rail merah/hijau atas (sekitar 67K), lebih bullish.\nData: Last 65.185,66; EMA(20) 63.278,14; MA(50) 64.130,45; MA(200) 73.525,22. ADX 23,47; +DI 16,55; -DI 21,64. Range 62K-67K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2077400909579972855", "link": "https://x.com/JTheretohelp1/status/2077400909579972855", "date": "15 Jul 2026, 21:32 WIB"}, {"num": "121", "label": "121", "title": "Bitcoin (Daily) - Menuju MA200, level kunci 83.340", "text": "121. Bitcoin (Daily) - Menuju MA200, level kunci 83.340\nWaktu posting: 6 Mei 2026, 03:25 WIB\nAnalisa: Bitcoin tampak akan bertemu garis kuning kecil: MA200 semakin dekat. 83.340 adalah level yang harus ditembus.\nData: Last 81.273,81; SMAVG(50) 72.940,16; SMAVG(100) 72.067,11; SMAVG(200) 83.440,05. High 97.922,39 (14 Jan 2026); low 60.033,01 (6 Feb 2026). Level 83.340.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2051760152559178168", "link": "https://x.com/JTheretohelp1/status/2051760152559178168", "date": "6 Mei 2026, 03:25 WIB"}, {"num": "123", "label": "123", "title": "Bitcoin (Monthly) - Stochastic bulanan di bawah 20 = bear market, breakdown trendline 10 tahun", "text": "123. Bitcoin (Monthly) - Stochastic bulanan di bawah 20 = bear market, breakdown trendline 10 tahun\nWaktu posting: 25 Jan 2026, 06:51 WIB\nAnalisa: Stochastic harus dipakai dalam konteks. Stochastic BULANAN menunjukkan Bitcoin TIDAK berada dalam bull market. Saat Stochastic bulanan turun di bawah 20, Anda berada di bear market. Chart menandai bear market sebelumnya dan breakdown trendline 10 tahun (\"Whoops\").\nData: BTC/USD 89.175,8 (-0,36%). Stochastic bulanan 13,90 / 10,08.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2015210856959639820", "link": "https://x.com/JTheretohelp1/status/2015210856959639820", "date": "25 Jan 2026, 06:51 WIB"}, {"num": "125", "label": "125", "title": "Bitcoin Futures (2-Week) - RSI 2-minggu di bawah 50 = bear market", "text": "125. Bitcoin Futures (2-Week) - RSI 2-minggu di bawah 50 = bear market\nWaktu posting: 18 Jan 2026, 05:57 WIB\nAnalisa: Pengingat: RSI 2-minggu > 50 = bull; < 50 = bear. Terlepas dari bounce terbaru, RSI 2-minggu < 50. Bila kembali di atas 50 dan merebut tren, oke; sampai saat itu hindari influencer \"up only\".\nData: BTC CME Futures 91.290 (-0,13%). RSI 2-minggu di bawah 50 (zona merah).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2012660600262819960", "link": "https://x.com/JTheretohelp1/status/2012660600262819960", "date": "18 Jan 2026, 05:57 WIB"}, {"num": "133", "label": "133", "title": "Bitcoin (6-Week) - Tiga kondisi bearish selaras: di bawah P-SAR, MACD bear cross, divergensi RSI", "text": "133. Bitcoin (6-Week) - Tiga kondisi bearish selaras: di bawah P-SAR, MACD bear cross, divergensi RSI\nWaktu posting: 25 Jan 2026, 07:46 WIB\nAnalisa: Terakhir kali 3 kondisi ini selaras di chart 6-minggu, BTC turun 60%. BTC < P-SAR, MACD bear cross, dan divergensi bearish RSI. Ketiganya hadir sekarang.\nData: BTC/USD 89.225,0 (-2,44%). Sinyal sebelumnya 18 Jun 2018 dan 28 Mar 2022.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2015224846041367018", "link": "https://x.com/JTheretohelp1/status/2015224846041367018", "date": "25 Jan 2026, 07:46 WIB"}];
const SPRITES: Record<string, Spr> = {"006": {"s": "btc2_a", "x": 0.00142, "y": 0.001057, "w": 0.331439, "h": 0.114477, "ar": 2.15385, "pw": 700, "ph": 325}, "007": {"s": "btc2_a", "x": 0.00142, "y": 0.555125, "w": 0.321023, "h": 0.443818, "ar": 0.5381, "pw": 678, "ph": 1260}, "008": {"s": "btc2_a", "x": 0.323864, "y": 0.555125, "w": 0.321023, "h": 0.443818, "ar": 0.5381, "pw": 678, "ph": 1260}, "009": {"s": "btc2_a", "x": 0.33428, "y": 0.001057, "w": 0.331439, "h": 0.107432, "ar": 2.29508, "pw": 700, "ph": 305}, "035": {"s": "btc2_a", "x": 0.66714, "y": 0.001057, "w": 0.331439, "h": 0.095456, "ar": 2.58303, "pw": 700, "ph": 271}, "047": {"s": "btc2_a", "x": 0.00142, "y": 0.11659, "w": 0.331439, "h": 0.226488, "ar": 1.08865, "pw": 700, "ph": 643}, "055": {"s": "btc2_a", "x": 0.33428, "y": 0.11659, "w": 0.331439, "h": 0.202536, "ar": 1.21739, "pw": 700, "ph": 575}, "062": {"s": "btc2_a", "x": 0.66714, "y": 0.11659, "w": 0.331439, "h": 0.131737, "ar": 1.87166, "pw": 700, "ph": 374}, "064": {"s": "btc2_a", "x": 0.646307, "y": 0.555125, "w": 0.321023, "h": 0.443818, "ar": 0.5381, "pw": 678, "ph": 1260}, "072": {"s": "btc2_a", "x": 0.00142, "y": 0.344135, "w": 0.331439, "h": 0.209933, "ar": 1.1745, "pw": 700, "ph": 596}, "074": {"s": "btc2_a", "x": 0.33428, "y": 0.344135, "w": 0.331439, "h": 0.203593, "ar": 1.21107, "pw": 700, "ph": 578}, "075": {"s": "btc2_a", "x": 0.66714, "y": 0.344135, "w": 0.331439, "h": 0.203593, "ar": 1.21107, "pw": 700, "ph": 578}, "076": {"s": "btc2_b", "x": 0.00142, "y": 0.000862, "w": 0.331439, "h": 0.166092, "ar": 1.21107, "pw": 700, "ph": 578}, "081": {"s": "btc2_b", "x": 0.33428, "y": 0.000862, "w": 0.331439, "h": 0.166092, "ar": 1.21107, "pw": 700, "ph": 578}, "082": {"s": "btc2_b", "x": 0.66714, "y": 0.000862, "w": 0.331439, "h": 0.079885, "ar": 2.51799, "pw": 700, "ph": 278}, "088": {"s": "btc2_b", "x": 0.00142, "y": 0.167816, "w": 0.331439, "h": 0.087644, "ar": 2.29508, "pw": 700, "ph": 305}, "098": {"s": "btc2_b", "x": 0.33428, "y": 0.167816, "w": 0.331439, "h": 0.166092, "ar": 1.21107, "pw": 700, "ph": 578}, "100": {"s": "btc2_b", "x": 0.66714, "y": 0.167816, "w": 0.331439, "h": 0.166092, "ar": 1.21107, "pw": 700, "ph": 578}, "103": {"s": "btc2_b", "x": 0.00142, "y": 0.33477, "w": 0.331439, "h": 0.166092, "ar": 1.21107, "pw": 700, "ph": 578}, "104": {"s": "btc2_b", "x": 0.33428, "y": 0.33477, "w": 0.331439, "h": 0.139655, "ar": 1.44033, "pw": 700, "ph": 486}, "119": {"s": "btc2_b", "x": 0.66714, "y": 0.33477, "w": 0.331439, "h": 0.176149, "ar": 1.14192, "pw": 700, "ph": 613}, "121": {"s": "btc2_b", "x": 0.00142, "y": 0.511782, "w": 0.331439, "h": 0.132184, "ar": 1.52174, "pw": 700, "ph": 460}, "123": {"s": "btc2_b", "x": 0.00142, "y": 0.644828, "w": 0.331439, "h": 0.35431, "ar": 0.56772, "pw": 700, "ph": 1233}, "125": {"s": "btc2_b", "x": 0.33428, "y": 0.644828, "w": 0.268939, "h": 0.294253, "ar": 0.55469, "pw": 568, "ph": 1024}, "133": {"s": "btc2_b", "x": 0.60464, "y": 0.644828, "w": 0.331439, "h": 0.35431, "ar": 0.56772, "pw": 700, "ph": 1233}};
const SHEETS: Record<string, string> = {"btc2_a": "../assets/918427aa42465fdbdff11715.webp", "btc2_b": "../assets/c3d34862e97b0444cba25adb.webp"};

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
