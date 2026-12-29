import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Chart baru 314–338";
const SUB = "25 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":true,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "314", "label": "314", "title": "Magnificent 7 Price Return Index (1D) - Mag7 turun hampir 5%, kembali di bawah semua moving average kunci", "text": "314. Magnificent 7 Price Return Index (1D) - Mag7 turun hampir 5%, kembali di bawah semua moving average kunci\nWaktu posting: 24 Jul 2026, 03:28 WIB\nAnalisa: Saham Mag7 turun hampir 5% dipicu anjloknya GOOGL (kapitalisasi Mag7 berkurang hampir $800 miliar), penurunan harian terburuk sejak April 2025. Secara teknikal, indeks kembali di bawah semua moving average kunci: chart Bloomberg Magnificent 7 Price Return Index menunjukkan harga 31.295,66 di bawah SMA 50 (33.025), SMA 100 (32.070), dan SMA 200 (31.949), dilingkari merah; panel bawah Rate of Change -4,63%.\nData: Last 31.295,66; high 35.201,23 (14/5/26); SMA50 33.025,15; SMA100 32.070,32; SMA200 31.948,79; ROC -4,6258.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2080389593795346699\nGambar: /workspace/jthere-dashboard/more4/final/2080389593795346699.jpg", "link": "https://x.com/JTheretohelp1/status/2080389593795346699", "date": "24 Jul 2026, 03:28 WIB"}, {"num": "315", "label": "315", "title": "Bitcoin (Daily) - Bitcoin bertahan saat saham turun; base case bertahan selama 57,8K belum ditembus", "text": "315. Bitcoin (Daily) - Bitcoin bertahan saat saham turun; base case bertahan selama 57,8K belum ditembus\nWaktu posting: 18 Jul 2026, 01:25 WIB\nAnalisa: Menurutnya, saat pasar saham turun, Bitcoin justru bertahan, dan seperti disebut di banyak posting, ini berpotensi membuat trader bearish salah langkah. Meski sinyal Di- hilang (kembali di atas ADX), Bitcoin masih diperdagangkan di atas MA 20/50 yang penting. Selama 57,8K belum ditembus, base case-nya tetap berlaku, yaitu rally countertrend dari swing low. Chart harian menunjukkan BTC 63.956,75 berada di atas EMA(20) 63.349,75 dan MA(50) 63.718,27, tetapi di bawah MA(200) 73.286,48.\nData: BTC 63.956,75 (+173,74, +0,27%); Open 63.783,01, High 64.194,17, Low 62.474,94, Prev Close 63.783,01; EMA(20) 63.349,75; MA(50) 63.718,27; MA(200) 73.286,48; ADX(14) 23,51, +DI 14,83, -DI 26,47; MACD(12,26,9) 100,973, -244,316, 345,288; level teks: 57,8K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2078184445266235395\nGambar: /workspace/jthere-dashboard/more4/final/2078184445266235395.jpg", "link": "https://x.com/JTheretohelp1/status/2078184445266235395", "date": "18 Jul 2026, 01:25 WIB"}, {"num": "316", "label": "316", "title": "Natural Gas (Spot) (1D) - area Fibonacci 0,618 dan 0,786 sebagai zona perhatian untuk long (balasan)", "text": "316. Natural Gas (Spot) (1D) - area Fibonacci 0,618 dan 0,786 sebagai zona perhatian untuk long (balasan)\nWaktu posting: 14 Jul 2026, 21:57 WIB\nAnalisa: Balasan kepada @sentimentrader yang berterima kasih atas datanya dan bercanda bahwa itu mungkin membuatnya tergoda untuk mulai layering posisi long di sini. Menurutnya Fibonacci 0,618 dan 0,786 adalah area of interest. Chart harian menunjukkan harga gas alam 2,869 dengan retracement Fibonacci dari 0 (3,347) ke 1 (2,452); lingkaran hijau di 0,618 (2,794) dan lingkaran merah di 0,786 (2,643). Panel bawah oscillator turun ke nol dengan panah hijau ke kanan.\nData: Natural Gas 2,869 (-0,011, -0,38%); Fibonacci 0 (3,347), 0,5 (2,899), 0,618 (2,794), 0,786 (2,643), 1 (2,452); lingkaran hijau 0,618 dan merah 0,786.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2077044902303576320\nGambar: /workspace/jthere-dashboard/more4/final/2077044902303576320.jpg", "link": "https://x.com/JTheretohelp1/status/2077044902303576320", "date": "14 Jul 2026, 21:57 WIB"}, {"num": "317", "label": "317", "title": "Bitcoin (Daily) - base case rally countertrend, potensi inverted H&S, invalidasi di bawah 57,8K", "text": "317. Bitcoin (Daily) - base case rally countertrend, potensi inverted H&S, invalidasi di bawah 57,8K\nWaktu posting: 14 Jul 2026, 21:28 WIB\nAnalisa: Update Bitcoin harian. Base case tidak berubah: ia masih melihat rally countertrend dari swing low, dengan potensi inverted head & shoulders yang sedang terbentuk. Jika harga menembus MA 20/50, bull mengambil kendali; jika 57,8K hilang, ia salah dan harga akan lebih rendah. Chart harian menunjukkan BTC 63.756,57 berada di atas EMA(20) 62.959,69 tetapi sedikit di bawah MA(50) 64.318,88, dan jauh di bawah MA(200) 73.632,23.\nData: BTC 63.756,57 (+1.489,30, +2,39%); Open 62.267,27, High 64.114,16, Low 62.205,86, Prev Close 62.267,27; EMA(20) 62.959,69; MA(50) 64.318,88; MA(200) 73.632,23; MACD(12,26,9) -177,668, -569,696, 392,028; level teks: 57,8K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2077037548254204013\nGambar: /workspace/jthere-dashboard/more4/final/2077037548254204013.jpg", "link": "https://x.com/JTheretohelp1/status/2077037548254204013", "date": "14 Jul 2026, 21:28 WIB"}, {"num": "318", "label": "318", "title": "VIX / Volatility S&P 500 Index (1D) - volatilitas indeks tertekan, musiman bisa berubah di paruh kedua bulan", "text": "318. VIX / Volatility S&P 500 Index (1D) - volatilitas indeks tertekan, musiman bisa berubah di paruh kedua bulan\nWaktu posting: 10 Jul 2026, 21:11 WIB\nAnalisa: $VIX. Menurutnya volatilitas saham individual tetap tinggi, tetapi volatilitas di level indeks sebagian besar tertekan. Berdasarkan musiman, hal itu mungkin mulai berubah memasuki paruh kedua bulan. Bagi trader, volatilitas yang meningkat selalu menjadi peluang bagus untuk menghasilkan uang. Chart harian VIX dengan overlay gelombang siklus berwarna hijau/merah dan Fibonacci dari 0 (35,30) ke 1 (13,38); inset \"Volatility S&P 500 Index Seasonality\" dari Equity Clock, dengan kotak sorot di sekitar Juli dan tanda tanya di \"Seasonal low\" serta label \".786 Fib Retrace\".\nData: VIX O 16,05, H 16,16, L 15,75, C 15,83 (-0,02, -0,13%); Fibonacci 0 (35,30), 0,236 (30,1..), 0,382 (26,93), 0,5 (24,34), 1 (13,38); inset Volatility S&P 500 Index Seasonality; Sumber: 7th Key Financial/Equity Clock.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2075583576494526893\nGambar: /workspace/jthere-dashboard/more4/final/2075583576494526893.jpg", "link": "https://x.com/JTheretohelp1/status/2075583576494526893", "date": "10 Jul 2026, 21:11 WIB"}, {"num": "319", "label": "319", "title": "Roundhill Magnificent Seven ETF (1W) - DJI diam-diam memasukkan 5 dari 7 saham MAG7 ke sektor \"Industrials\" (balasan)", "text": "319. Roundhill Magnificent Seven ETF (1W) - DJI diam-diam memasukkan 5 dari 7 saham MAG7 ke sektor \"Industrials\" (balasan)\nWaktu posting: 3 Jul 2026, 00:02 WIB\nAnalisa: Balasan kepada George Gammon (@GeorgeGammon): ada gerakan diam-diam di DJI, yaitu 5 dari 7 nama MAG7 kini ditempatkan dalam sektor \"Industrials\". Ia sulit menerima justifikasi langkah itu, tetapi menduga ini cara menyamarkan masalah mendasar yang sudah diketahui di pasar. Chart mingguan Roundhill Magnificent Seven ETF menunjukkan pola higher high, sementara RSI di panel bawah membentuk lower high (garis merah menurun) di sekitar garis vertikal 27 Jan '25 dan 26 May '26, tanda bearish divergence; penurunan setelah divergence sebelumnya masing-masing -30% dan -18%.\nData: ETF MAG7 O 62,50, H 66,37, L 62,44, C 64,86 (+3,26, +5,29%); Higher High; -30% dan -18%; garis vertikal 27 Jan '25 dan 26 May '26; panel RSI.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2072727736607531409\nGambar: /workspace/jthere-dashboard/more4/final/2072727736607531409.jpg", "link": "https://x.com/JTheretohelp1/status/2072727736607531409", "date": "3 Jul 2026, 00:02 WIB"}, {"num": "320", "label": "320", "title": "KOSPI Composite Index (1D) - KOSPI harian dalam ascending broadening wedge", "text": "320. KOSPI Composite Index (1D) - KOSPI harian dalam ascending broadening wedge\nWaktu posting: 1 Jul 2026, 08:18 WIB\nAnalisa: Ia bertanya dalam bahasa Korea berapa banyak orang Korea yang membeli dari sini (7th Key) dan meminta hanya orang Korea yang menjawab, disertai chart KOSPI harian. Chart menunjukkan KOSPI naik tajam dari sekitar 2.300 pada 2025 ke sekitar 8.300, bergerak dalam ascending broadening wedge: upper trendline dan lower trendline yang melebar, dengan seri higher high dan higher low. Harga terakhir sekitar 8.279 setelah mundur dari puncak. Inset menampilkan skema Ascending Broadening Wedge.\nData: KOSPI 8.279,02 (-197,46, -2,33%); HH dan HL; Upper Trendline; Lower Trendline; inset Ascending Broadening Wedge.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2072127637690908783\nGambar: /workspace/jthere-dashboard/more4/final/2072127637690908783.jpg", "link": "https://x.com/JTheretohelp1/status/2072127637690908783", "date": "1 Jul 2026, 08:18 WIB"}, {"num": "321", "label": "321", "title": "Alphabet / GOOGL (1M) - Gravestone Doji bulanan tepat di target Fibonacci 4,236 (balasan)", "text": "321. Alphabet / GOOGL (1M) - Gravestone Doji bulanan tepat di target Fibonacci 4,236 (balasan)\nWaktu posting: 25 Jun 2026, 00:00 WIB\nAnalisa: Balasan kepada @ThierryBorgeat: \"Perfect timing... lol\", tepat setelah Gravestone Doji bulanan di target Fibonacci 4,236. Chart bulanan GOOGL menunjukkan reli panjang dari low 2022 hingga high sekitar 378, lalu candle bulanan dengan sumbu atas panjang yang ditandai \"Full 4,236 Fib Measurement Acquired with Gravestone Doji\" di level 4,236 (376,97). Kotak penjelasan menyebut Gravestone Doji sebagai pola reversal bearish signifikan yang biasanya muncul di puncak tren naik.\nData: GOOGL O 376,52, H 378,56, L 340,20, C 349,45 (-30,89, -8,12%); 4,236 (376,97); 1,618 (195,45); 1 (152,60); 0,786 (137,76); 0,618 (126,11); 0,5 (117,93); 0,382 (109,74); 0,236 (99,62); 0 (83,26).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2069828081141821921\nGambar: /workspace/jthere-dashboard/more4/final/2069828081141821921.jpg", "link": "https://x.com/JTheretohelp1/status/2069828081141821921", "date": "25 Jun 2026, 00:00 WIB"}, {"num": "322", "label": "322", "title": "iShares 20+ Year Treasury Bond ETF / TLT (1W) - descending triangle TLT, hanya breakout di atas rail atas yang membatalkannya (balasan)", "text": "322. iShares 20+ Year Treasury Bond ETF / TLT (1W) - descending triangle TLT, hanya breakout di atas rail atas yang membatalkannya (balasan)\nWaktu posting: 24 Jun 2026, 23:55 WIB\nAnalisa: Balasan kepada @Callum_Thomas: bukan berarti obligasi Treasury tidak bisa rally, tetapi smart money sudah keluar sejak lama karena suatu alasan. Jika TLT kehilangan rail bawah, lebih banyak dana mungkin keluar. Hanya breakout di atas rail atas yang membatalkan descending triangle yang kuat ini. Chart mingguan TLT menandai: 1. Downtrend, 2. Consolidation, 3. Flat Lower Trendline di sekitar 85, 4. Descending Upper Trendline, dan 5. Trend Continuation ??? di kanan, dengan inset skema descending triangle.\nData: TLT O 86,30, H 87,47, L 85,97, C 87,34 (+0,58, +0,67%); flat lower trendline ~85; descending upper trendline.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2069826750448533597\nGambar: /workspace/jthere-dashboard/more4/final/2069826750448533597.jpg", "link": "https://x.com/JTheretohelp1/status/2069826750448533597", "date": "24 Jun 2026, 23:55 WIB"}, {"num": "323", "label": "323", "title": "Biotech - biotech terlihat siap, breakout bisa sedang dimulai (balasan)", "text": "323. Biotech - biotech terlihat siap, breakout bisa sedang dimulai (balasan)\nWaktu posting: 24 Jun 2026, 22:19 WIB\nAnalisa: Balasan kepada @ThierryBorgeat dari arvy: biotech terlihat primed, dan ia melihat chart ini lebih awal dari \"Bespoke\"; breakout bisa sedang dimulai. Chart harian sektor biotech (sumber Bespoke) menunjukkan harga naik dari sekitar 125 pada pertengahan 2025 ke area 175, bergerak menyamping sejak akhir 2025 di atas 50-DMA dan 200-DMA, lalu candle terakhir mendekati garis resistance horizontal sekitar 180.\nData: Skala harga 115-185; 50-DMA sekitar 170; 200-DMA sekitar 165; resistance horizontal ~180; periode 6/25 hingga 6/26.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2069802702670831801\nGambar: /workspace/jthere-dashboard/more4/final/2069802702670831801.jpg", "link": "https://x.com/JTheretohelp1/status/2069802702670831801", "date": "24 Jun 2026, 22:19 WIB"}, {"num": "324", "label": "324", "title": "Silver / XAG (1M) - perak menguji titik breakout awal $48-$50 sebagai support sebelum naik lebih kuat (balasan)", "text": "324. Silver / XAG (1M) - perak menguji titik breakout awal $48-$50 sebagai support sebelum naik lebih kuat (balasan)\nWaktu posting: 24 Jun 2026, 20:50 WIB\nAnalisa: Balasan: perak akan menguji titik breakout awal ($48-$50), mengukuhkannya sebagai support, lalu bergerak lebih kuat hingga akhir dekade. Menurutnya 7th Key sudah memanggil puncaknya, cukup dengan meletakkan parallel channel dari puncak bull terakhir ke dasar bear terakhir, dan gerakannya sempurna. Chart bulanan perak menunjukkan channel paralel sejak 2000; panah merah di puncak 2011 dan puncak 2026 di rail atas channel, panah hijau di dasar 2003 dan 2020 di rail bawah. Harga 59,10 sedang turun menuju garis horizontal \"Strutrural Support (Point of Original Breakout)\" di 49,58.\nData: Silver 59,1049 (-2,4413, -3,97%); Strutrural Support (Point of Original Breakout) 49,5825; level teks $48-$50.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2069780302990385414\nGambar: /workspace/jthere-dashboard/more4/final/2069780302990385414.jpg", "link": "https://x.com/JTheretohelp1/status/2069780302990385414", "date": "24 Jun 2026, 20:50 WIB"}, {"num": "325", "label": "325", "title": "Silver Spot (1D) - perak di bawah SMA 50/100/200, MA harian yang dulu support kini jadi resistance", "text": "325. Silver Spot (1D) - perak di bawah SMA 50/100/200, MA harian yang dulu support kini jadi resistance\nWaktu posting: 24 Jun 2026, 20:30 WIB\nAnalisa: Penguatan dollar menekan logam mulia; kompleksnya di level terendah tahun ini, perak berawalan \"5\" dan emas bertahan di level psikologis $4.000. Secara teknikal, MA harian yang dulu menjadi support kini akan bertindak sebagai resistance jangka pendek. Chart Silver Spot harian menunjukkan harga 58,81 di bawah SMA 200 (69,56), SMA 100 (76,27), dan SMA 50 (73,91).\nData: Silver 58,8139; high 121,6540 (29/1/26); SMA50 73,9143; SMA100 76,2728; SMA200 69,5560.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2069775102477009086\nGambar: /workspace/jthere-dashboard/more4/final/2069775102477009086.jpg", "link": "https://x.com/JTheretohelp1/status/2069775102477009086", "date": "24 Jun 2026, 20:30 WIB"}, {"num": "326", "label": "326", "title": "Walmart / WMT (1W) - break bearish rising wedge saat valuasi Walmart paling mahal dalam sejarah (balasan)", "text": "326. Walmart / WMT (1W) - break bearish rising wedge saat valuasi Walmart paling mahal dalam sejarah (balasan)\nWaktu posting: 23 Jun 2026, 09:37 WIB\nAnalisa: Balasan kepada @Barchart: \"Here I enhanced your post.\" Menurutnya terjadi break bearish rising wedge saat saham ini mencapai valuasi paling mahal dalam sejarah. Chart mingguan Walmart menampilkan wedge naik dengan label \"Bearish Rising Wedge\", \"+260% since the 2022 Lows\", \"This isn't a meme coin, It is Walmart. It now has a P/E of 49!\", dan panah \"Whoopsie!!!\" di tepi kanan wedge, serta dokumen Form 4 (laporan perubahan kepemilikan insider) di overlay.\nData: WMT 117,18 pada chart; +260% sejak low 2022; P/E 49; 2022 Bear Low sekitar 39; Form 4 SEC.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2069248522457677866\nGambar: /workspace/jthere-dashboard/more4/final/2069248522457677866.jpg", "link": "https://x.com/JTheretohelp1/status/2069248522457677866", "date": "23 Jun 2026, 09:37 WIB"}, {"num": "327", "label": "327", "title": "Alphabet / GOOGL (1M) - Gravestone Doji Mei yang buruk, secara teknikal sudah jelas (balasan)", "text": "327. Alphabet / GOOGL (1M) - Gravestone Doji Mei yang buruk, secara teknikal sudah jelas (balasan)\nWaktu posting: 23 Jun 2026, 05:33 WIB\nAnalisa: Balasan kepada @ThierryBorgeat: tidak membantu bahwa Mei menghasilkan Gravestone Doji yang buruk. Secara teknikal, tulisannya sudah jelas di dinding. Chart bulanan GOOGL menunjukkan reli dari sekitar 85 pada 2023 ke puncak sekitar 400, dengan candle Mei bertanda panah putih dan inset penjelasan Gravestone Doji (long upper shadow, bearish candlestick).\nData: GOOGL O 376,52, H 378,56, L 341,72, C 349,08 (-30,66, -8,05%); Post 348,33; Pre 349,66; Gravestone Doji Mei.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2069187079666290772\nGambar: /workspace/jthere-dashboard/more4/final/2069187079666290772.jpg", "link": "https://x.com/JTheretohelp1/status/2069187079666290772", "date": "23 Jun 2026, 05:33 WIB"}, {"num": "328", "label": "328", "title": "Philadelphia Semiconductor Index / SOX (2W) - shooting star di candle 2 minggu terakhir, waspadai close di bawah garis kuning (balasan)", "text": "328. Philadelphia Semiconductor Index / SOX (2W) - shooting star di candle 2 minggu terakhir, waspadai close di bawah garis kuning (balasan)\nWaktu posting: 11 Jun 2026, 00:37 WIB\nAnalisa: Balasan kepada @FinanceLancelot: dengan shooting star pada candle 2 minggu terakhir, ia menilai lawan bicaranya tepat sasaran. Jika SOX close di bawah garis kuning kecil yang ia tempatkan di screenshot sebelum Jumat depan, \"Bearish Bugaloo Bandits\" akan menurunkannya. Chart 2 minggu SOX menampilkan shooting star dengan sumbu atas panjang hingga sekitar 14.600, lalu candle berikutnya dengan sumbu bawah panjang; garis kuning di sekitar 12.216 tepat di bawah harga 12.241.\nData: SOX 12.241,01; 12.216,25; Shooting Star; garis kuning ~12.216; high sumbu ~14.600.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2064763867952009704\nGambar: /workspace/jthere-dashboard/more4/final/2064763867952009704.jpg", "link": "https://x.com/JTheretohelp1/status/2064763867952009704", "date": "11 Jun 2026, 00:37 WIB"}, {"num": "329", "label": "329", "title": "GS US High Beta Momentum - faktor momentum masih \"stretched\" di atas 1,5 standar deviasi, segitiga menyempit dengan tiga kali penurunan tajam", "text": "329. GS US High Beta Momentum - faktor momentum masih \"stretched\" di atas 1,5 standar deviasi, segitiga menyempit dengan tiga kali penurunan tajam\nWaktu posting: 05 Jun 2026, 03:56 WIB\nAnalisa: Mengutip Barclays, faktor momentum masih lebih dari 1,5 standar deviasi \"stretched\" dan korelasinya dengan S&P 500 di atas 0,4, sehingga unwind faktor ini menjadi risiko serius bagi indeks. Chart GS US High Beta Momentum menunjukkan harga terakhir 740,33 berada di dalam segitiga menyempit: trendline merah putus-putus menurun dari sekitar 805 dan trendline hijau putus-putus naik dari sekitar 650. Tiga kotak merah menandai penurunan tajam sebelumnya: sekitar 795 ke 650 pada pertengahan Mei, sekitar 780 ke 690 pada akhir Mei, dan sekitar 780 ke 710 pada awal Juni.\nData: GS US High Beta Momo 740,33; puncak segitiga sekitar 805 (Mer) dan sekitar 780-783 (akhir Mei-awal Jun); dasar sekitar 650 (18 Mei), sekitar 690 (31 Mei), sekitar 710 (3 Jun); teks: momentum >1,5 standar deviasi stretched, korelasi >0,4 dengan S&P 500.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2062639767368458430\nGambar: /workspace/jthere-dashboard/more4/final/2062639767368458430.jpg", "link": "https://x.com/JTheretohelp1/status/2062639767368458430", "date": "05 Jun 2026, 03:56 WIB"}, {"num": "330", "label": "330", "title": "S&P 500 Index (1D) - S&P Moment of Truth Incoming, Fibonacci A-B-C (balasan)", "text": "330. S&P 500 Index (1D) - S&P Moment of Truth Incoming, Fibonacci A-B-C (balasan)\nWaktu posting: 2 Jun 2026, 21:36 WIB\nAnalisa: Balasan kepada @i3_invest (Guilherme): \"Looks good to me\", disertai salam. Chart harian S&P 500 berjudul \"S&P Moment of Truth Incoming\" dengan Fibonacci yang diukur dari A->B->C: A di sekitar 3.500 (2022), B di puncak Februari 2025, dan C di Tarrif (Tariff) Tantrum Low April 2025. Harga kini sekitar 7.603 mendekati puncak Oktober 2025 dan area \"Now\", dengan garis hijau putus-putus naik ke kanan atas kotak Fibonacci.\nData: SPX O 7.595,40, H 7.603,72, L 7.582,99, C 7.603,23 (+3,28, +0,04%); 1 (7.608,65); 0,786 (7.037,16); 0,618 (6.589,29); 0,5 (6.273,39); 0,382 (5.958,27); 0,236 (5.568,38); 0 (4.938,14); October 2025; February 2025; Tarrif Tantrum Low.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2061819178105889085\nGambar: /workspace/jthere-dashboard/more4/final/2061819178105889085.jpg", "link": "https://x.com/JTheretohelp1/status/2061819178105889085", "date": "2 Jun 2026, 21:36 WIB"}, {"num": "331", "label": "331", "title": "Dow Jones Industrial Average (6W) - perbandingan Dow awal 1900-an hingga 1929 dengan 2000-2026 (balasan)", "text": "331. Dow Jones Industrial Average (6W) - perbandingan Dow awal 1900-an hingga 1929 dengan 2000-2026 (balasan)\nWaktu posting: 30 May 2026, 09:38 WIB\nAnalisa: Balasan kepada @ThierryBorgeat: meski korelasi yang dibagikan luar biasa, ada korelasi lama lain yang sama kuat. Menurutnya kelemahan perbandingan puncak 1997-2000 dengan sekarang adalah valuasi 1997 belum semahal dalam sejarah, dan utang negara maupun pribadi masih sebagian kecil dari beban saat ini. Sebagai perbandingan yang lebih selaras, ia menampilkan Dow Jones dari awal 1900-an hingga 1929 (garis putih) yang ditumpangkan pada 2000-2026 (garis biru/ungu), dengan label gelombang Elliott (I-V), Top, Top 2, Bear Mkt Low 1/2, serta \"Current\" dan \"1929\" di kanan atas dengan tanda ? (merah) dan centang.\nData: DJIA 51.032,47 (+363,49, +0,72%); Top 1/Dot Com; Top 2/GFC; Bear Mkt Low 1; Bear Mkt Low 2; gelombang I-V; label Current dan 1929.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2060551468801757402\nGambar: /workspace/jthere-dashboard/more4/final/2060551468801757402.jpg", "link": "https://x.com/JTheretohelp1/status/2060551468801757402", "date": "30 May 2026, 09:38 WIB"}, {"num": "332", "label": "332", "title": "S&P 500 Index (1D) - bull market berakhir di kabar baik, kenaikan sempit menuju puncak", "text": "332. S&P 500 Index (1D) - bull market berakhir di kabar baik, kenaikan sempit menuju puncak\nWaktu posting: 24 May 2026, 06:35 WIB\nAnalisa: Ia menulis bahwa bull market berakhir di kabar baik dan bear market berakhir di kabar buruk, tetapi orang tetap bertaruh bahwa kali ini berbeda, padahal tidak. Chart dari Elliott Wave International berjudul \"A Narrow Advance to the High\" menampilkan S&P 500 harian di 7.473 dengan hitungan gelombang Elliott hingga gelombang (5) di puncak. Panel bawah \"Total Combined Number of New Highs vs New Lows on the NYSE and NASDAQ\" menunjukkan garis menurun (ditandai garis merah) saat indeks naik, tanda breadth yang menyempit.\nData: SPX 7.473,47; high skala 7.750; gelombang (1)-(5) dan a-b-c; panel new highs vs new lows -250 hingga 750.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2058331127425704399\nGambar: /workspace/jthere-dashboard/more4/final/2058331127425704399.jpg", "link": "https://x.com/JTheretohelp1/status/2058331127425704399", "date": "24 May 2026, 06:35 WIB"}, {"num": "333", "label": "333", "title": "NVIDIA / NVDA (2W) - shooting star 2 minggu di rail atas channel harga 25 tahun (balasan)", "text": "333. NVIDIA / NVDA (2W) - shooting star 2 minggu di rail atas channel harga 25 tahun (balasan)\nWaktu posting: 21 May 2026, 22:17 WIB\nAnalisa: Balasan kepada @petrakov47 dan @TradingLogica: \"I guess you'll find out the hard way.\" Ia menegaskan tidak akan membiarkan penghinaan memenuhi feed-nya yang berisi intel gratis. Chart log 2 minggu NVDA menunjukkan channel harga 25 tahun; harga berada di rail atas channel dengan label \"2-week shooting star\" dan panah merah. Penurunan besar sebelumnya di dalam channel ditandai -90%, -84%, -54%, -61%, dan -65%.\nData: NVDA O 214,04, H 236,54, L 213,89, C 219,27 (+4,07, +1,89%); 25 Year Price Channel; 2-week shooting star; -90%, -84%, -54%, -61%, -65%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2057480848706851319\nGambar: /workspace/jthere-dashboard/more4/final/2057480848706851319.jpg", "link": "https://x.com/JTheretohelp1/status/2057480848706851319", "date": "21 May 2026, 22:17 WIB"}, {"num": "334", "label": "334", "title": "Walmart / WMT (1M) - bearish rising wedge Walmart, MACD bulanan terancam bear cross (balasan)", "text": "334. Walmart / WMT (1M) - bearish rising wedge Walmart, MACD bulanan terancam bear cross (balasan)\nWaktu posting: 21 May 2026, 21:47 WIB\nAnalisa: Balasan kepada John (@market_sleuth): \"Here you go, John\", disertai salam. Chart bulanan Walmart menampilkan bearish rising wedge dengan label \"+260% since the 2022 Lows\" dan \"This isn't a meme coin, It is Walmart. It now has a P/E of 49!\". Panel MACD bertuliskan \"MACD threatening a MONTHLY Bear Cross\", dan panel RSI menunjukkan \"Massive Bearish Divergence\" dengan harga naik tetapi RSI membentuk lower high.\nData: WMT O 131,96, H 125,16 (sic), L 120,55, C 121,23 (-10,45, -7,94%); 121,23; +260% sejak low 2022; P/E 49.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2057473351942095307\nGambar: /workspace/jthere-dashboard/more4/final/2057473351942095307.jpg", "link": "https://x.com/JTheretohelp1/status/2057473351942095307", "date": "21 May 2026, 21:47 WIB"}, {"num": "335", "label": "335", "title": "Philadelphia Semiconductor Index / SOX (2W) - fractal SOX tidak sama: titik awal berada di dasar setelah collapse 77% (balasan)", "text": "335. Philadelphia Semiconductor Index / SOX (2W) - fractal SOX tidak sama: titik awal berada di dasar setelah collapse 77% (balasan)\nWaktu posting: 12 May 2026, 07:55 WIB\nAnalisa: Balasan kepada @Marlin_Capital: \"One problem…\" Menurutnya lawan bicara mengecualikan kenaikan 1300% yang mendahului gerakan saat ini dari fractal-nya. Panah hijau miliknya mewakili waktu dan amplitudo yang sama, tetapi jika diambil dari titik yang dipakai lawan bicara, SOX berada di DASAR setelah collapse 77%. Dengan kata lain, TIDAK SAMA. Chart 2 minggu SOX menunjukkan harga 12.081 dengan overlay garis biru dari periode sebelumnya yang dimulai di sekitar 2.100 (garis merah, panah hijau), sementara SOX saat ini baru saja melonjak vertikal.\nData: SOX 12.081,04; garis merah ~2.100 dengan panah hijau; overlay biru; level teks 1300% dan 77%.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2054002452504994054\nGambar: /workspace/jthere-dashboard/more4/final/2054002452504994054.jpg", "link": "https://x.com/JTheretohelp1/status/2054002452504994054", "date": "12 May 2026, 07:55 WIB"}, {"num": "336", "label": "336", "title": "Dow Jones Industrial Average (intraday 06 Mei 2026) - \"Like, what the heck?\": Dow dua kali ditolak di 50.000 lalu turun ke 49.903", "text": "336. Dow Jones Industrial Average (intraday 06 Mei 2026) - \"Like, what the heck?\": Dow dua kali ditolak di 50.000 lalu turun ke 49.903\nWaktu posting: 07 Mei 2026, 08:08 WIB\nAnalisa: Postingan singkat \"Dow Jones Industrial Average - Like, what the heck?\" disertai chart. Chart candlestick intraday 6 Mei 2026 menunjukkan Dow dua kali menembus garis 50.000 (lingkaran hijau) tetapi langsung ditolak: pertama sekitar 12:20, kedua sekitar 12:50 saat menyentuh high 50.011,53. Setelah penolakan kedua, harga turun tajam ke harga terakhir 49.903,11. Garis putus-putus oranye di 50.000 bertindak sebagai resistance.\nData: Dow 49.903,11; High 50.011,53 (05/06 12:51); Average 49.944,34; Low 49.866,22 (05/06 11:48); level chart: 50.000.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2052193885959397426\nGambar: /workspace/jthere-dashboard/more4/final/2052193885959397426.jpg", "link": "https://x.com/JTheretohelp1/status/2052193885959397426", "date": "07 Mei 2026, 08:08 WIB"}, {"num": "337", "label": "337", "title": "NASDAQ 100 / NDX - NDX \"up against the wall\" di rail atas channel", "text": "337. NASDAQ 100 / NDX - NDX \"up against the wall\" di rail atas channel\nWaktu posting: 6 May 2026, 23:06 WIB\nAnalisa: \"NASDAQ 100. Up against the wall…\" Chart NDX dari LSEG menunjukkan indeks bergerak dalam channel naik (garis biru) sejak 2023, dengan garis merah moving average. Setelah jatuh ke sekitar 23.000 awal 2026, NDX melonjak vertikal ke 28.494, tepat menyentuh rail atas channel di sekitar 28.500-29.000.\nData: NDX 28.494,50; MA merah 25.170,19; rail atas channel; skala 12.000-30.000.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2052057321170182414\nGambar: /workspace/jthere-dashboard/more4/final/2052057321170182414.jpg", "link": "https://x.com/JTheretohelp1/status/2052057321170182414", "date": "6 May 2026, 23:06 WIB"}, {"num": "338", "label": "338", "title": "S&P 500 Fractal - 2003-2007 vs 2022-2026, saluran harga multi-tahun", "text": "338. S&P 500 Fractal - 2003-2007 vs 2022-2026, saluran harga multi-tahun\nWaktu posting: 26 Apr 2026, 08:12 WIB\nAnalisa: Ia menegaskan bahwa ini karyanya sendiri dan akan menegurnya jika beredar di X atau media sosial lain, serta menyarankan memakainya untuk memahami apa yang sedang terjadi. Chart membandingkan fraktal S&P 500 periode 2003-2007 (bawah) dengan 2022-2026 (atas) di dalam \"Multi-Year Price Channel\". Pada chart atas ditandai 2022 Bear Low, puncak Oktober 2025, puncak November, dan \"Tariff Tantrum Low\", dengan proyeksi puncak sekitar 2007 lalu penurunan; pada fraktal bawah terlihat struktur serupa yang berujung pada puncak 2007.\nData: S&P 500 Index 12h; label chart: Multi-Year Price Channel, 2022 Bear Low, Oct 2023, October 2025, Nov, 2007 Top, Tariff Tantrum Low, 2003-2007 Fractal; periode perbandingan 2003-2007 vs 2022-2026.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2048208459611386038\nGambar: /workspace/jthere-dashboard/more4/final/2048208459611386038.jpg", "link": "https://x.com/JTheretohelp1/status/2048208459611386038", "date": "26 Apr 2026, 08:12 WIB"}];
const SPRITES: Record<string, Spr> = {"314": {"s": "baru3_a", "x": 0.00142, "y": 0.121656, "w": 0.331439, "h": 0.169293, "ar": 1.51515, "pw": 700, "ph": 462}, "315": {"s": "baru3_a", "x": 0.33428, "y": 0.101502, "w": 0.331439, "h": 0.209601, "ar": 1.22378, "pw": 700, "ph": 572}, "316": {"s": "baru3_a", "x": 0.690341, "y": 0.001099, "w": 0.284564, "h": 0.410407, "ar": 0.53661, "pw": 601, "ph": 1120}, "317": {"s": "baru3_a", "x": 0.00142, "y": 0.412605, "w": 0.331439, "h": 0.171858, "ar": 1.49254, "pw": 700, "ph": 469}, "318": {"s": "baru3_a", "x": 0.33428, "y": 0.432393, "w": 0.331439, "h": 0.132283, "ar": 1.93906, "pw": 700, "ph": 361}, "319": {"s": "baru3_a", "x": 0.66714, "y": 0.432026, "w": 0.331439, "h": 0.133016, "ar": 1.92837, "pw": 700, "ph": 363}, "320": {"s": "baru3_a", "x": 0.00142, "y": 0.599487, "w": 0.331439, "h": 0.105167, "ar": 2.43902, "pw": 700, "ph": 287}, "321": {"s": "baru3_a", "x": 0.33428, "y": 0.585562, "w": 0.331439, "h": 0.133016, "ar": 1.92837, "pw": 700, "ph": 363}, "322": {"s": "baru3_a", "x": 0.66714, "y": 0.585562, "w": 0.331439, "h": 0.133016, "ar": 1.92837, "pw": 700, "ph": 363}, "323": {"s": "baru3_a", "x": 0.00142, "y": 0.739465, "w": 0.331439, "h": 0.118725, "ar": 2.16049, "pw": 700, "ph": 324}, "324": {"s": "baru3_a", "x": 0.33428, "y": 0.747527, "w": 0.331439, "h": 0.102602, "ar": 2.5, "pw": 700, "ph": 280}, "325": {"s": "baru3_a", "x": 0.66714, "y": 0.719678, "w": 0.331439, "h": 0.158666, "ar": 1.61663, "pw": 700, "ph": 433}, "326": {"s": "baru3_a", "x": 0.00142, "y": 0.879443, "w": 0.331439, "h": 0.119458, "ar": 2.14724, "pw": 700, "ph": 326}, "327": {"s": "baru3_b", "x": 0.00142, "y": 0.098833, "w": 0.331439, "h": 0.094163, "ar": 1.92837, "pw": 700, "ph": 363}, "328": {"s": "baru3_b", "x": 0.351799, "y": 0.000778, "w": 0.296402, "h": 0.290532, "ar": 0.55893, "pw": 626, "ph": 1120}, "329": {"s": "baru3_b", "x": 0.66714, "y": 0.090791, "w": 0.331439, "h": 0.110246, "ar": 1.64706, "pw": 700, "ph": 425}, "330": {"s": "baru3_b", "x": 0.00142, "y": 0.390143, "w": 0.331439, "h": 0.094163, "ar": 1.92837, "pw": 700, "ph": 363}, "331": {"s": "baru3_b", "x": 0.357481, "y": 0.292088, "w": 0.284564, "h": 0.290532, "ar": 0.53661, "pw": 601, "ph": 1120}, "332": {"s": "baru3_b", "x": 0.66714, "y": 0.359792, "w": 0.331439, "h": 0.155123, "ar": 1.17057, "pw": 700, "ph": 598}, "333": {"s": "baru3_b", "x": 0.00142, "y": 0.681453, "w": 0.331439, "h": 0.094163, "ar": 1.92837, "pw": 700, "ph": 363}, "334": {"s": "baru3_b", "x": 0.33428, "y": 0.681453, "w": 0.331439, "h": 0.094163, "ar": 1.92837, "pw": 700, "ph": 363}, "335": {"s": "baru3_b", "x": 0.684659, "y": 0.583398, "w": 0.296402, "h": 0.290532, "ar": 0.55893, "pw": 626, "ph": 1120}, "336": {"s": "baru3_b", "x": 0.00142, "y": 0.87834, "w": 0.331439, "h": 0.11725, "ar": 1.54867, "pw": 700, "ph": 452}, "337": {"s": "baru3_b", "x": 0.33428, "y": 0.874708, "w": 0.331439, "h": 0.124514, "ar": 1.45833, "pw": 700, "ph": 480}, "338": {"s": "baru3_b", "x": 0.66714, "y": 0.892866, "w": 0.331439, "h": 0.088197, "ar": 2.05882, "pw": 700, "ph": 340}};
const SHEETS: Record<string, string> = {"baru3_a": "../assets/4cce2b694b6535d855c9cfcd.webp", "baru3_b": "../assets/ff16688cf38e4600dc288351.webp"};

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
