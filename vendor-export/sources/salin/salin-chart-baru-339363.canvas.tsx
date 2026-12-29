import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Chart baru 339–363";
const SUB = "25 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":true,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "339", "label": "339", "title": "US 2-Year Treasury Yield (1W) - jika yield 2 tahun benar, pemangkasan suku bunga tidak akan terjadi (balasan)", "text": "339. US 2-Year Treasury Yield (1W) - jika yield 2 tahun benar, pemangkasan suku bunga tidak akan terjadi (balasan)\nWaktu posting: 24 Apr 2026, 10:25 WIB\nAnalisa: Balasan kepada @BenKizemchuk dan @MMTmacrotrader: jika yield obligasi 2 tahun benar, ia menduga pemangkasan suku bunga tidak akan terjadi. Apalagi dengan kekhawatiran inflasi dari shock energi dan pasar di rekor tertinggi; pemangkasan terakhir justru membuat yield 10 tahun naik karena pasar tidak percaya sinyal Powell. Chart mingguan yield 2 tahun menunjukkan yield 3,840% memantul naik dari dasar, dengan garis tren turun merah yang mulai ditembus dan panah putih besar ke atas. RSI naik menembus garis tren, dan MACD baru bull cross di sekitar garis nol (panah putih).\nData: US 2Y yield 3,840% (+0,008, +0,21%); FGMMA Rev (ALMA, hlc3, Fibo 3-610); MA Ribbon (SMA 21, 50, 100, 200); RSI (14); MACD (12, 26, 9).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2047517207031087555\nGambar: /workspace/jthere-dashboard/more4/final/2047517207031087555.jpg", "link": "https://x.com/JTheretohelp1/status/2047517207031087555", "date": "24 Apr 2026, 10:25 WIB"}, {"num": "340", "label": "340", "title": "MOVE Index (1D) - sinyal DeMark sell dan bullish engulfing MOVE, pasar diperkirakan mencapai puncak minggu ini (balasan)", "text": "340. MOVE Index (1D) - sinyal DeMark sell dan bullish engulfing MOVE, pasar diperkirakan mencapai puncak minggu ini (balasan)\nWaktu posting: 14 Apr 2026, 09:07 WIB\nAnalisa: Balasan kepada @TeamNeverHome_: besok akan muncul DeMark 9 Count Sell di harian dan 13 Count Sell di 4 jam. MOVE membentuk candle bullish engulfing saat close di support pita GMMA. Ia membagikan sedikit \"inside baseball\" dari komunitas 7th Key dan percaya pasar mencapai puncak minggu ini. Chart harian MOVE menunjukkan lonjakan dari sekitar 57 ke puncak sekitar 115 tepat di garis \".702 Fib\" (114,89), ditandai panah putih besar ke bawah, lalu turun ke 74,42; candle terakhir dilingkari putih di support pita GMMA hijau.\nData: MOVE 74,4185 (+2,2644, +3,14%); .702 Fib 114,8891; lingkaran putih di candle terakhir ~74.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2043873759921147975\nGambar: /workspace/jthere-dashboard/more4/final/2043873759921147975.jpg", "link": "https://x.com/JTheretohelp1/status/2043873759921147975", "date": "14 Apr 2026, 09:07 WIB"}, {"num": "341", "label": "341", "title": "S&P 500 / SPX (Weekly) - money flow dan volume melemah, MA 21 terus jadi resistance", "text": "341. S&P 500 / SPX (Weekly) - money flow dan volume melemah, MA 21 terus jadi resistance\nWaktu posting: 9 Apr 2026, 00:35 WIB\nAnalisa: Menurutnya, dengan situasi geopolitik yang rapuh, Money Flow (panel atas) yang terus menurun, volume yang terus melemah, dan MA 21 (garis hijau) yang terus berperan sebagai resistance, sebaiknya berhati-hati. \"Taco\" hanyalah meme, tetapi untung dan rugi uang sangat nyata. Chart mingguan S&P menunjukkan SPX 6.773,95 berada sedikit di bawah MA(21) 6.794,99 setelah beberapa minggu penurunan tajam pada Maret, dengan area pergerakan terakhir disorot kuning; CMF turun dari sekitar 0,30 ke 0,023 dan sempat negatif.\nData: SPX 6.773,95 (+191,26, +2,91%); Open 6.587,66, High 6.793,50, Low 6.534,55, Prev Close 6.582,69; MA(21) 6.794,99; CMF(20) 0,023; MACD(12,26,9) 11,882, 66,013, -54,131; sorotan kuning di sisi kanan.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2041933067451850913\nGambar: /workspace/jthere-dashboard/more4/final/2041933067451850913.jpg", "link": "https://x.com/JTheretohelp1/status/2041933067451850913", "date": "9 Apr 2026, 00:35 WIB"}, {"num": "342", "label": "342", "title": "Bitcoin (Daily) - chart harian rusak secara struktural dan teknikal, low terakhir masih jauh", "text": "342. Bitcoin (Daily) - chart harian rusak secara struktural dan teknikal, low terakhir masih jauh\nWaktu posting: 26 Mar 2026, 00:58 WIB\nAnalisa: Ia menyebut chart harian Bitcoin ini sederhana, tetapi rusak secara struktural dan teknikal. Menurutnya 7th Key memanggil puncaknya, lalu Bitcoin turun 52% dari high Oktober. Terlepas dari pump jangka pendek apa pun, low terakhir masih jauh. Ia juga menyindir influencer besar yang terus-menerus salah. Chart harian StockCharts menunjukkan BTC jatuh dari sekitar 126K pada Oktober 2025 ke sekitar 60K pada Februari 2026, lalu rebound ke sekitar 70,8K, tetapi masih jauh di bawah MA(200) di sekitar 92K. MACD baru saja bear cross.\nData: BTC 70.833,91 (+0,43%, +301,80); Open 70.532,10, High 72.021,21, Low 70.378,93, Prev Close 70.532,10; EMA(20) 70.296,61; MA(50) 68.948,33; MA(200) 91.983,97; ADX(14) 17,71, +DI 24,54, -DI 20,00; MACD(12,26,9) 83,258, 90,735, -7,477; Volume 16.881; penurunan 52% dari high Oktober menurut teks.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2036865225459130732\nGambar: /workspace/jthere-dashboard/more4/final/2036865225459130732.jpg", "link": "https://x.com/JTheretohelp1/status/2036865225459130732", "date": "26 Mar 2026, 00:58 WIB"}, {"num": "343", "label": "343", "title": "Philadelphia Semiconductor Index / SOX (Daily) - death cross MA 20/50 pertama sejak low April, lower high dan lower low mulai terbentuk", "text": "343. Philadelphia Semiconductor Index / SOX (Daily) - death cross MA 20/50 pertama sejak low April, lower high dan lower low mulai terbentuk\nWaktu posting: 14 Mar 2026, 01:26 WIB\nAnalisa: Menurutnya, untuk pertama kalinya sejak low April, sektor semikonduktor ($SOX) akan mengalami death cross MA 20/50 hari itu. Juga untuk pertama kalinya sejak low yang sama, mulai terlihat lower high dan lower low. Ia menyimpulkan bahwa bull kini punya pekerjaan rumah yang berat. Chart harian menampilkan SOX 7.618,27 dengan MA(20) 7.905,60 dan MA(50) 7.917,42 yang hampir bersilangan, serta panel kanan yang memperbesar pergerakan Maret dengan candle terakhir disorot kuning.\nData: SOX 7.618,27 (-24,91, -0,33%); Open 7.744,01, High 7.818,99, Low 7.617,98, Prev Close 7.643,17; EMA(20) 7.905,60; MA(50) 7.917,42; MACD(12,26,9) -71,792, -11,229, -60,563.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2032523692198986235\nGambar: /workspace/jthere-dashboard/more4/final/2032523692198986235.jpg", "link": "https://x.com/JTheretohelp1/status/2032523692198986235", "date": "14 Mar 2026, 01:26 WIB"}, {"num": "344", "label": "344", "title": "US Dollar Index / DXY - DXY mendekati garis tren turun jangka panjang saat kebanyakan orang bearish dollar (kutipan)", "text": "344. US Dollar Index / DXY - DXY mendekati garis tren turun jangka panjang saat kebanyakan orang bearish dollar (kutipan)\nWaktu posting: 03 Mar 2026, 10:13 WIB\nAnalisa: \"Peek a boo, I see you!\" Ia mencatat bahwa kebanyakan orang bearish terhadap dollar, tetapi chart sudah memberi sinyal bahwa ada sesuatu yang sedang terjadi. Menurutnya sangat penting mengetahui kapan Dollar akan bergerak, terutama saat kebanyakan orang tidak memperhatikannya. Chart DXY dari LSEG menunjukkan dollar melemah sejak awal 2025 dan kini bergerak naik mendekati garis tren turun jangka panjang dari puncak awal 2025, dengan moving average biru di sekitar 98,4. Posting ini mengutip posting sebelumnya.\nData: DXY 98,535; moving average biru 98,365; garis tren turun dari sekitar 110 (Jan 2025) menuju sekitar 96 (Mei 2026); low sekitar 95,6 pada awal 2026.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2028669979105591756\nGambar: /workspace/jthere-dashboard/more4/final/2028669979105591756.jpg", "link": "https://x.com/JTheretohelp1/status/2028669979105591756", "date": "03 Mar 2026, 10:13 WIB"}, {"num": "345", "label": "345", "title": "S&P 500 (1W) - pembacaan 0,66 belum elevated; elevated dimulai dari 0,75 (balasan)", "text": "345. S&P 500 (1W) - pembacaan 0,66 belum elevated; elevated dimulai dari 0,75 (balasan)\nWaktu posting: 27 Feb 2026, 00:22 WIB\nAnalisa: Balasan kepada @RyanDetrick. Menurutnya pembacaan 0,75 ke atas baru bisa dianggap elevated, sedangkan 0,66 tergolong kecil jika dibandingkan 7 tahun terakhir. CPCS hanya menunjukkan kenaikan hedge yang moderat, terutama dari institusi. Ia menambahkan overlay yang menunjukkan seperti apa pembacaan elevated, dan mencatat bahwa pembacaan ini bisa tetap elevated selama periode bearish. Chart mingguan S&P 500 menampilkan channel harga multi-tahun dengan puncak Oktober 2021, Januari 2022, Oktober 2025, dan Q1 2026 di rail atas, serta panel bawah indikator yang berada di 0,66 (\"You are here\"), di bawah garis 0,75 dengan area elevated yang diarsir merah pada 2020 dan 2022-2023.\nData: S&P 500 6.879,43 (-66,70, -0,96%); indikator 0,66; ambang elevated 0,75; Multi-Year Price Channel; label October 2021, January 2022, October 2025, Q1 2026, 2020 C19 Low, 2022 Bear Low, Oct 2023, Tarrif tantrum Low, Diagonal Support.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2027071817534353532\nGambar: /workspace/jthere-dashboard/more4/final/2027071817534353532.jpg", "link": "https://x.com/JTheretohelp1/status/2027071817534353532", "date": "27 Feb 2026, 00:22 WIB"}, {"num": "346", "label": "346", "title": "VanEck Semiconductor ETF / SMH (1D) - kemungkinan rising wedge di puncak gelombang V (balasan)", "text": "346. VanEck Semiconductor ETF / SMH (1D) - kemungkinan rising wedge di puncak gelombang V (balasan)\nWaktu posting: 26 Feb 2026, 03:30 WIB\nAnalisa: Balasan kepada @KHerriage: \"Just gonna leave this here. SMH\". Chart harian VanEck Semiconductor ETF menunjukkan hitungan gelombang dengan koreksi (A)(B)(C) di 2022, lalu gelombang I-V menanjak di sepanjang garis tren oranye. Di bagian akhir, harga membentuk rising wedge antara garis hijau bawah dan garis oranye, dengan label \"Possible Rising Wedge???\", dan gelombang V berada di dekat puncak sekitar 426.\nData: SMH 426,34 (+7,18, +1,71%); label (A)(B)(C), I, II, III, IV, V; \"Possible Rising Wedge???\"; garis tren oranye dari low 2022 (~89) ke puncak ~450.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2026756806635098599\nGambar: /workspace/jthere-dashboard/more4/final/2026756806635098599.jpg", "link": "https://x.com/JTheretohelp1/status/2026756806635098599", "date": "26 Feb 2026, 03:30 WIB"}, {"num": "347", "label": "347", "title": "SPDR S&P 500 ETF / SPY (4h) - skema distribusi Wyckoff dengan UTAD dan proyeksi turun (balasan)", "text": "347. SPDR S&P 500 ETF / SPY (4h) - skema distribusi Wyckoff dengan UTAD dan proyeksi turun (balasan)\nWaktu posting: 24 Feb 2026, 10:55 WIB\nAnalisa: Balasan kepada @market_sleuth: \"Wise man…\". Chart 4 jam SPY menampilkan skema distribusi Wyckoff: PSY, BC, AR, ST, UT di Phase A, lalu SOW in Phase B dan SOW di Phase B-D, diikuti UTAD di puncak sekitar 700 pada awal Februari 2026 dan LPSY di Phase E. Setelah UTAD, panah oranye zigzag memproyeksikan penurunan tajam menuju Maret-April. Di kanan ada inset \"Analysis of Trading Ranges\" dengan skema distribusi klasik.\nData: SPY 681,55000 (+0,27115, +0,04%); label PSY, BC, AR, ST, UT, SOW, UTAD, LPSY; Phase A-E; resistance sekitar 685-690, support sekitar 650-655; target 600.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2026143944262692941\nGambar: /workspace/jthere-dashboard/more4/final/2026143944262692941.jpg", "link": "https://x.com/JTheretohelp1/status/2026143944262692941", "date": "24 Feb 2026, 10:55 WIB"}, {"num": "348", "label": "348", "title": "Nasdaq 100 (3W) - pola classic megaphone, waspadai pembalikan (balasan)", "text": "348. Nasdaq 100 (3W) - pola classic megaphone, waspadai pembalikan (balasan)\nWaktu posting: 24 Feb 2026, 07:30 WIB\nAnalisa: Balasan kepada @TrendSpider: \"Wait for it\". Chart 3 minggu Nasdaq 100 menunjukkan pola broadening/megaphone dengan garis merah melebar: puncak 1, 2, 3 di garis atas dan lembah 1, 2 di garis bawah. Harga berada di 24.708,94 setelah menyentuh area puncak 3 dekat 25.648. Di tengah ada inset \"Classic 'megaphone'\" yang menunjukkan pola serupa berakhir dengan penurunan tajam. Panel bawah MACD dengan panah menunjuk pembalikan garis sinyal.\nData: NDX 24.708,94 (-303,68, -1,21%); high 25.648,24; label 1, 2, 3; inset Classic 'megaphone'.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2026092319544365404\nGambar: /workspace/jthere-dashboard/more4/final/2026092319544365404.jpg", "link": "https://x.com/JTheretohelp1/status/2026092319544365404", "date": "24 Feb 2026, 07:30 WIB"}, {"num": "349", "label": "349", "title": "S&P 500 (1W) - zoom out: indikator belum di level bearish, hanya terlihat begitu karena naik terus sejak April 2025 (balasan)", "text": "349. S&P 500 (1W) - zoom out: indikator belum di level bearish, hanya terlihat begitu karena naik terus sejak April 2025 (balasan)\nWaktu posting: 20 Feb 2026, 10:55 WIB\nAnalisa: Balasan kepada @Barchart: \"Zoom out\". Menurutnya kita belum mendekati level bearish; kondisi hanya terlihat seperti itu karena pasar terus naik sejak April 2025. Chart mingguan S&P 500 menampilkan Multi-Year Price Channel dengan puncak Oktober 2021, Januari 2022, Oktober 2025, dan Q1 2026 di rail atas. Panel bawah menunjukkan indikator di sekitar 0,993 (\"You are here\"), masih di bawah garis 1,226 yang diberi label \"This is elevated\".\nData: S&P 500 6.861,89 (-19,42, -0,28%); indikator 0,993; garis elevated 1,226; Multi-Year Price Channel; label October 2021, January 2022, October 2025, Q1 2026, 2020 C19 Low, 2022 Bear Low, Oct 2023, Tarrif tantrum Low, Diagonal Support.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2024694483250467286\nGambar: /workspace/jthere-dashboard/more4/final/2024694483250467286.jpg", "link": "https://x.com/JTheretohelp1/status/2024694483250467286", "date": "20 Feb 2026, 10:55 WIB"}, {"num": "350", "label": "350", "title": "Nasdaq/M2 (1M) - double top bulanan di level puncak 2000 (balasan)", "text": "350. Nasdaq/M2 (1M) - double top bulanan di level puncak 2000 (balasan)\nWaktu posting: 19 Feb 2026, 23:15 WIB\nAnalisa: Balasan kepada @great_martis: \"It does. 🐻\". Chart bulanan rasio Nasdaq terhadap M2 (jumlah uang beredar) menunjukkan rasio naik tajam hingga menyentuh garis horizontal merah di level \"2000 Top\", lalu sedikit turun, membentuk \"Double top\" dengan label \"Now\" di sisi kanan. Latar chart menampilkan wajah beruang yang mengaum.\nData: Rasio Nasdaq/M2 bulanan; garis horizontal merah menghubungkan \"2000 Top\" dan \"Now\"; label \"Double top\"; www.7thkeyfinancial.com.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2024518107704758381\nGambar: /workspace/jthere-dashboard/more4/final/2024518107704758381.jpg", "link": "https://x.com/JTheretohelp1/status/2024518107704758381", "date": "19 Feb 2026, 23:15 WIB"}, {"num": "351", "label": "351", "title": "Nasdaq Composite/Gold (2M) - rasio IXIC/Gold kembali ke posisi titik oranye terakhir, MACD bear cross (balasan)", "text": "351. Nasdaq Composite/Gold (2M) - rasio IXIC/Gold kembali ke posisi titik oranye terakhir, MACD bear cross (balasan)\nWaktu posting: 18 Feb 2026, 00:43 WIB\nAnalisa: Balasan kepada @betmore23 dan @tradingview: \"You are now where the last orange dot on the left was…\". Chart 2 bulan rasio Nasdaq Composite terhadap emas menunjukkan rasio di 4,63, kembali ke garis Fibonacci 0,236 (sekitar 5,5) tempat titik oranye di kiri (sekitar 2002) berada setelah puncak dot-com; titik oranye kanan berada di posisi sekarang. Panel MACD menunjukkan bear cross, dengan panah merah menunjuk bear cross setelah puncak 2000 dan bear cross terbaru.\nData: IXIC/GOLD 4,63 (+0,16, +3,47%); Fibonacci 1 (18,05), 0,786 (14,45), 0,618 (11,63), 0,5 (9,64), 0,382 (7,66), 0,236 (~5,5), 0 (1,23); dua titik oranye di garis 0,236; MACD (close, 12, 26, 9).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2023815591069716820\nGambar: /workspace/jthere-dashboard/more4/final/2023815591069716820.jpg", "link": "https://x.com/JTheretohelp1/status/2023815591069716820", "date": "18 Feb 2026, 00:43 WIB"}, {"num": "352", "label": "352", "title": "Dow Jones/Gold (3M) - head and shoulders rasio Dow terhadap emas, selamat datang di bear market 2026-2036 (balasan)", "text": "352. Dow Jones/Gold (3M) - head and shoulders rasio Dow terhadap emas, selamat datang di bear market 2026-2036 (balasan)\nWaktu posting: 18 Feb 2026, 00:06 WIB\nAnalisa: Balasan kepada @WatcherGuru: \"Not in real terms.\" Menurutnya, jika dihitung dalam emas, dana 401K tidak lagi punya daya beli seperti 5 tahun lalu, dan pasar saham sudah berada dalam bear market jika dihitung dalam emas. Chart 3 bulan rasio DJI/Gold menunjukkan pola head and shoulders raksasa: bahu kiri (LS) 1965/1966, kepala (HEAD) 1999/2000, dan bahu kanan (RS) dengan label \"Failure at Golden Ratio\". Garis leher berada di sekitar 0,236 (9,34), dan garis tren hijau naik dari low 1970-an. Teks di chart: jika garis ini jebol, Dow yang dihitung dalam emas akan anjlok; \"Welcome to the Bear Market of 2026-2036\"; saat rasio ini kembali ke 1, saham akan berada di harga wajar.\nData: DJI/GOLD 10,18 (+0,36, +3,71%); Fibonacci 1 (44,85), 0,786 (28,90), 0,618 (20,47), 0,5 (16,07), 0,382 (12,61), 0,236 (9,34), 0 (5,75); garis horizontal 1,00; label LS, HEAD, RS, 1973, 2008, 2026, Golds Last Peak 2011, 1980 ATH Gold (Gold to Dow ratio = 1).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2023806195874594884\nGambar: /workspace/jthere-dashboard/more4/final/2023806195874594884.jpg", "link": "https://x.com/JTheretohelp1/status/2023806195874594884", "date": "18 Feb 2026, 00:06 WIB"}, {"num": "353", "label": "353", "title": "SPDR S&P 500 ETF / SPY (4h) - SPY membentuk Wyckoff Schematic #2 klasik (balasan)", "text": "353. SPDR S&P 500 ETF / SPY (4h) - SPY membentuk Wyckoff Schematic #2 klasik (balasan)\nWaktu posting: 16 Feb 2026, 09:40 WIB\nAnalisa: Balasan kepada @PeterLBrandt: menurutnya masuk akal, karena SPY sedang membentuk Wyckoff Schematic #2 klasik. Chart 4 jam SPY sama dengan chart distribusi Wyckoff: PSY, BC, AR, ST, UT di Phase A, SOW in Phase B, lalu UTAD di puncak sekitar 700 pada awal Februari 2026 dan LPSY, diikuti panah oranye zigzag yang memproyeksikan penurunan tajam menuju Maret-April. Inset kanan menampilkan skema \"Analysis of Trading Ranges\".\nData: SPY 681,55000 (+0,27115, +0,04%); label PSY, BC, AR, ST, UT, SOW, UTAD, LPSY; Phase A-E; resistance sekitar 685-690, support sekitar 650-655; target 600.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2023225831024193718\nGambar: /workspace/jthere-dashboard/more4/final/2023225831024193718.jpg", "link": "https://x.com/JTheretohelp1/status/2023225831024193718", "date": "16 Feb 2026, 09:40 WIB"}, {"num": "354", "label": "354", "title": "Strategy / MSTR (1W) - puncak dan puncak kedua MSTR sudah dipanggil, diperkirakan jatuh di bawah $10 menuju kebangkrutan (balasan)", "text": "354. Strategy / MSTR (1W) - puncak dan puncak kedua MSTR sudah dipanggil, diperkirakan jatuh di bawah $10 menuju kebangkrutan (balasan)\nWaktu posting: 15 Feb 2026, 04:22 WIB\nAnalisa: Balasan kepada @cryptofergani. Menurutnya mereka memanggil puncak MSTR dan juga puncak kedua MSTR. Ia memperkirakan MSTR akan bounce lalu jatuh ke bawah $10 dalam perjalanannya menuju kebangkrutan. Chart mingguan MSTR menampilkan level Fibonacci retracement; harga 445,72 berada tepat di bawah 0,786 (453,37) setelah rebound dari area 0,382-0,5.\nData: MSTR 445,72 (-5,62, -1,25%); Fibonacci 1 (543,89), 0,786 (453,37), 0,618 (393,00), 0,5 (355,47), 0,382 (321,52), 0,236 (283,97), 0 (232,33); target teks di bawah $10.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2022783556561383888\nGambar: /workspace/jthere-dashboard/more4/final/2022783556561383888.jpg", "link": "https://x.com/JTheretohelp1/status/2022783556561383888", "date": "15 Feb 2026, 04:22 WIB"}, {"num": "355", "label": "355", "title": "Bitcoin (6W) - siklus Hurst: puncak 2025 di logarithmic price arc, berikutnya bear low (balasan)", "text": "355. Bitcoin (6W) - siklus Hurst: puncak 2025 di logarithmic price arc, berikutnya bear low (balasan)\nWaktu posting: 15 Feb 2026, 04:19 WIB\nAnalisa: Balasan kepada @cryptofergani: \"No\". Chart 6 minggu Bitcoin menampilkan \"Logarithmic Price Arc\" yang menghubungkan puncak siklus 2013, 2017, 2021, dan 2025 (segitiga merah). Di bawah, garis sinus kuning menandai puncak (\"Sine line = Tops\") dan garis merah menandai bear low siklus Hurst (\"Hurst cycle = Bear Lows\"), dengan segitiga putih di lembah siklus. Setelah puncak 2025, siklus berikutnya mengarah ke bear low.\nData: BTC 107.655 (+326, +0,30%); label 2013, 2017, 2021, 2025; Logarithmic Price Arc; Hurst cycle = Bear Lows; Sine line = Tops.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2022782702311674174\nGambar: /workspace/jthere-dashboard/more4/final/2022782702311674174.jpg", "link": "https://x.com/JTheretohelp1/status/2022782702311674174", "date": "15 Feb 2026, 04:19 WIB"}, {"num": "356", "label": "356", "title": "S&P 500 (Daily, terbalik) - S&P terbalik: \"saya mungkin akan membeli chart ini\"", "text": "356. S&P 500 (Daily, terbalik) - S&P terbalik: \"saya mungkin akan membeli chart ini\"\nWaktu posting: 13 Feb 2026, 23:03 WIB\nAnalisa: \"S&P Inverted 🙃\". Ia menulis bahwa ia mungkin akan membeli chart ini. Chart harian S&P 500 dari StockCharts ditampilkan terbalik (skala harga dibalik), sehingga tren naik jangka panjang tampak seperti tren turun yang terus menurun dari kiri ke kanan, dengan MA(50) dan EMA(20) serta profil volume di kiri. Dengan membalik chart, pola yang biasanya terlihat bullish tampak seperti pola bearish.\nData: SPX 6.847,16 (+0,21%, +14,40%); Open 6.834,27, High 6.864,25, Low 6.794,55, Prev Close 6.832,76; MA(50) 6.894,35; EMA(20) 6.907,86; puncak 6.907,86.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2022340958688518319\nGambar: /workspace/jthere-dashboard/more4/final/2022340958688518319.jpg", "link": "https://x.com/JTheretohelp1/status/2022340958688518319", "date": "13 Feb 2026, 23:03 WIB"}, {"num": "357", "label": "357", "title": "Technology Select Sector SPDR / XLK (1M) - bearish divergence besar di puncak rail 20 tahun setelah mencapai pengukuran Fib (balasan)", "text": "357. Technology Select Sector SPDR / XLK (1M) - bearish divergence besar di puncak rail 20 tahun setelah mencapai pengukuran Fib (balasan)\nWaktu posting: 13 Feb 2026, 00:15 WIB\nAnalisa: Balasan kepada @McClellanOsc. Ia menunjukkan bahwa QQQ dan SPY sama-sama mencatat low multi-tahun pada short interest. Selain itu, XLK memiliki bearish divergence besar di puncak rail 20 tahun setelah mencapai pengukuran Fibonacci. Ia menambahkan bahwa dasar jarang terbentuk saat dana kas manajer dana berada di rekor terendah. Ia juga meminta pembuat konten untuk mencantumkan sumber, karena karyanya berasal dari TA-nya sendiri, Optionmetrics, BofA, dan JP Morgan. Chart bulanan XLK menunjukkan channel harga 20 tahun; harga menyentuh rail atas di puncak 2021, lalu kembali ke rail atas pada 2025 (152,76) di area Fibonacci 0,786-1.\nData: XLK 142,59 (-0,76, -0,53%); 2025 = 152,76; Fibonacci 1 (152,98), 0,786 (138,35), 0,618 (121,53), 0,5 (111,63), 0,382 (101,74), 0,236, 0 (86,17); label 2006, 2007, 2009, 2015, 2021, 2025, A, B, C; 20 year price channel.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2021996554916102176\nGambar: /workspace/jthere-dashboard/more4/final/2021996554916102176.jpg", "link": "https://x.com/JTheretohelp1/status/2021996554916102176", "date": "13 Feb 2026, 00:15 WIB"}, {"num": "358", "label": "358", "title": "S&P 500 (1D) - A/D bukan satu-satunya ukuran kesehatan pasar, apalagi saat P/E S&P 30", "text": "358. S&P 500 (1D) - A/D bukan satu-satunya ukuran kesehatan pasar, apalagi saat P/E S&P 30\nWaktu posting: 11 Feb 2026, 07:23 WIB\nAnalisa: Menanggapi @RyanDetrick dan @FrankCappelleri. Ia bertanya mengapa tidak memakai indikator lain yang tidak selalu naik dan mencapai puncak bersama pasar. Menurutnya A/D penting, tetapi bukan satu-satunya hal untuk menilai kesehatan dan kekuatan teknikal pasar, terutama saat S&P diperdagangkan dengan P/E 30. Chart harian S&P 500 menampilkan Multi-Year Price Channel dengan harga mendekati rail atas di Q1 2026. Panel bawah Advance/Decline Line (ADL) menunjukkan \"A/D hits high\" pada 31 Dec '21 (sebelum bear market 2022) dan lagi pada 26 Feb '25 serta saat ini.\nData: S&P 500 C 6.941,81 (-23,01, -0,33%); Open 6.974,49, High 6.986,83, Low 6.937,53; MA Ribbon (SMA 20, 50, 100, 200) 6.925,27; ADL 1.775,20; label 21 EMA; garis vertikal 31 Dec '21 dan 26 Feb '25; Multi-Year Price Channel.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2021379460117725273\nGambar: /workspace/jthere-dashboard/more4/final/2021379460117725273.jpg", "link": "https://x.com/JTheretohelp1/status/2021379460117725273", "date": "11 Feb 2026, 07:23 WIB"}, {"num": "359", "label": "359", "title": "Dow Jones Industrial Average (1W) - DJI mendekati Fibonacci 1,618 kunci di dekat puncak channel harga linear (balasan)", "text": "359. Dow Jones Industrial Average (1W) - DJI mendekati Fibonacci 1,618 kunci di dekat puncak channel harga linear (balasan)\nWaktu posting: 11 Feb 2026, 05:42 WIB\nAnalisa: Balasan kepada @GregorianCharts: \"Excellent summation and finally someone who 'gets it'!\". Ia menambahkan bahwa, entah berpengaruh atau tidak, DJI juga sedang mendekati Fibonacci 1,618 yang kunci di dekat puncak channel harga linearnya, jadi siapkan popcorn. Chart mingguan Dow Jones menunjukkan channel harga naik; harga 50.188,14 berada tepat di bawah 1,618 (50.456,25) dan menyentuh rail atas channel, ditandai emoji popcorn. Puncak-puncak 2021 ditandai panah merah, dan low 2022 serta April 2025 ditandai panah hijau.\nData: DJI 50.188,14 (+52,27, +0,10%); Fibonacci 1,618 (50.456,25), 1 (45.093,66), 0,786 (43.236,71), 0,618 (41.778,92), 0,5 (40.755,00), 0,382 (39.731,07), 0,236 (38.464,18), 0 (36.416,33); channel harga linear.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2021354004572471764\nGambar: /workspace/jthere-dashboard/more4/final/2021354004572471764.jpg", "link": "https://x.com/JTheretohelp1/status/2021354004572471764", "date": "11 Feb 2026, 05:42 WIB"}, {"num": "360", "label": "360", "title": "Bitcoin (6h) - Wyckoff bekerja juga di puncak: distribusi Schematic #1 Bitcoin (balasan)", "text": "360. Bitcoin (6h) - Wyckoff bekerja juga di puncak: distribusi Schematic #1 Bitcoin (balasan)\nWaktu posting: 10 Feb 2026, 01:14 WIB\nAnalisa: Balasan kepada @TonySeverinoCMT: \"They work great at the top as well, lol\", sambil memuji receipt Tony. Chart 6 jam Bitcoin menampilkan skema distribusi Wyckoff: BC, ST, AR, UT di Phase A-B, lalu UTAD dan Test pada Oct 5/6 di garis resistance sekitar 124-126K, diikuti LPSY di Phase D dan SOW yang menembus support sekitar 107-110K. Setelah itu harga jatuh ke sekitar 78K pada Februari 2026, lalu rebound ke 70.514,9. Inset kanan menampilkan \"Distribution Schematic #1: Wyckoff Events and Phases\".\nData: BTC 70.514,9 (+216,1, +0,31%); label BC, ST, AR, UT, UTAD, Test, LPSY, SOW; Phase A-E; Resistance Lines ~124-126K; Support Lines ~107-112K; garis oranye \"100 BTC\" di 100.953,6; low ~78K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2020924291022454966\nGambar: /workspace/jthere-dashboard/more4/final/2020924291022454966.jpg", "link": "https://x.com/JTheretohelp1/status/2020924291022454966", "date": "10 Feb 2026, 01:14 WIB"}, {"num": "361", "label": "361", "title": "SPDR Bloomberg High Yield Bond ETF / JNK (1W) - pola harmonik bearish di puncak C, bullish berlebihan seperti Desember 2021 (balasan)", "text": "361. SPDR Bloomberg High Yield Bond ETF / JNK (1W) - pola harmonik bearish di puncak C, bullish berlebihan seperti Desember 2021 (balasan)\nWaktu posting: 07 Feb 2026, 22:19 WIB\nAnalisa: Balasan kepada @RyanDetrick: \"Enjoy that last 2%\". Menurutnya JNK hampir identik dengan aset berisiko seperti saham; investor mengejar yield lebih tinggi dari perusahaan buruk yang membayar yield tinggi karena berisiko. Terakhir kali orang se-bullish ini terhadap JNK adalah Desember 2021, dan ia mempersilakan pembaca menyimpulkan apa yang terjadi setelahnya. Chart mingguan JNK menampilkan pola harmonik dengan titik A, B, C; harga naik ke titik C di dekat Fibonacci 1 (99,03), dengan puncak ditandai. Panel bawah oscillator menunjukkan bearish divergence di puncak.\nData: JNK 97,40 (+0,34, +0,35%); Fibonacci 1 (99,03), 0,786 (91,74), 0,618 (86,40), 0,5 (83,92), 0,382 (79,41), 0,236 (75,75), 0 (69,29); titik A (~59), B (~83), C (~99); profil volume di kanan.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2020155548268728383\nGambar: /workspace/jthere-dashboard/more4/final/2020155548268728383.jpg", "link": "https://x.com/JTheretohelp1/status/2020155548268728383", "date": "07 Feb 2026, 22:19 WIB"}, {"num": "362", "label": "362", "title": "Bitcoin (1h) - hidden bullish divergence menandakan pit stop untuk bounce, sebelum jadi \"kawah berasap\"", "text": "362. Bitcoin (1h) - hidden bullish divergence menandakan pit stop untuk bounce, sebelum jadi \"kawah berasap\"\nWaktu posting: 06 Feb 2026, 08:25 WIB\nAnalisa: Menanggapi @TheMoneyWeekly. Menurutnya, sebelum semuanya selesai, Bitcoin akan menjadi kawah berasap dari harga saat ini, tetapi hidden bullish divergence ini menunjukkan bahwa ini adalah pit stop untuk bounce. Chart 1 jam Bitcoin menunjukkan harga turun dari sekitar 85K pada 30 Januari ke sekitar 60K pada 6 Februari, lalu rebound ke 64.118. Panel RSI menunjukkan low yang lebih tinggi sementara harga membuat low lebih rendah (hidden bullish divergence, garis hijau), dan panel MACD di bawah.\nData: BTC 64.118 (+1.323, +2,11%); garis merah turun dari ~76K ke ~60K; RSI hidden bullish divergence antara ~12 dan ~20; MACD sekitar -2.400.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2019583101341675950\nGambar: /workspace/jthere-dashboard/more4/final/2019583101341675950.jpg", "link": "https://x.com/JTheretohelp1/status/2019583101341675950", "date": "06 Feb 2026, 08:25 WIB"}, {"num": "363", "label": "363", "title": "Bitcoin (Daily) - bukti call puncak 2021: koreksi Irregular ABC 5-3-5", "text": "363. Bitcoin (Daily) - bukti call puncak 2021: koreksi Irregular ABC 5-3-5\nWaktu posting: 5 Feb 2026, 00:42 WIB\nAnalisa: Ia membagikan bukti (receipt) call puncak 2021-nya, saat kebanyakan orang menyebutnya badut, untuk menunjukkan bahwa mereka tidak bermain-main dengan pasar. Chart dari masa puncak 2021 menampilkan hitungan gelombang Elliott dengan \"5th Wave Top\" dan koreksi \"Irregular ABC Correction 5-3-5\" yang disorot kuning, berlabel (A), (B), (C), serta catatan \"99% of Technicians will miss this\" dan garis putus-putus horizontal di 66.990,25. Sebagai catatan tambahan, jika BTC menembus 72K, zona bull/bear akan tertembus dan rally retrace akan datang dari level yang lebih rendah.\nData: BTC/USD 1D; level garis putus-putus 66.990,25; label kanan BTCUSD 41.624,41; OHLC chart O 41.851,98, H 42.256,55, L 39.558,70, C 41.624,41 (-251,40, -0,60%); label chart: 5th Wave Top, Irregular ABC Correction 5-3-5, (A), (B), (C); level teks: 72K.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2019104180611477877\nGambar: /workspace/jthere-dashboard/more4/final/2019104180611477877.jpg", "link": "https://x.com/JTheretohelp1/status/2019104180611477877", "date": "5 Feb 2026, 00:42 WIB"}];
const SPRITES: Record<string, Spr> = {"339": {"s": "baru4_a", "x": 0.024621, "y": 0.000701, "w": 0.284564, "h": 0.26156, "ar": 0.53661, "pw": 601, "ph": 1120}, "340": {"s": "baru4_a", "x": 0.350379, "y": 0.000701, "w": 0.298769, "h": 0.26156, "ar": 0.56339, "pw": 631, "ph": 1120}, "341": {"s": "baru4_a", "x": 0.66714, "y": 0.063989, "w": 0.331439, "h": 0.134984, "ar": 1.21107, "pw": 700, "ph": 578}, "342": {"s": "baru4_a", "x": 0.00142, "y": 0.262961, "w": 0.331439, "h": 0.134984, "ar": 1.21107, "pw": 700, "ph": 578}, "343": {"s": "baru4_a", "x": 0.33428, "y": 0.282812, "w": 0.331439, "h": 0.095283, "ar": 1.71569, "pw": 700, "ph": 408}, "344": {"s": "baru4_a", "x": 0.66714, "y": 0.274872, "w": 0.331439, "h": 0.111163, "ar": 1.47059, "pw": 700, "ph": 476}, "345": {"s": "baru4_a", "x": 0.00142, "y": 0.398645, "w": 0.331439, "h": 0.076133, "ar": 2.14724, "pw": 700, "ph": 326}, "346": {"s": "baru4_a", "x": 0.33428, "y": 0.40355, "w": 0.331439, "h": 0.066324, "ar": 2.46479, "pw": 700, "ph": 284}, "347": {"s": "baru4_a", "x": 0.66714, "y": 0.39958, "w": 0.331439, "h": 0.074264, "ar": 2.20126, "pw": 700, "ph": 318}, "348": {"s": "baru4_a", "x": 0.024148, "y": 0.475479, "w": 0.285511, "h": 0.26156, "ar": 0.53839, "pw": 603, "ph": 1120}, "349": {"s": "baru4_a", "x": 0.33428, "y": 0.568426, "w": 0.331439, "h": 0.075666, "ar": 2.16049, "pw": 700, "ph": 324}, "350": {"s": "baru4_a", "x": 0.689867, "y": 0.475479, "w": 0.285511, "h": 0.26156, "ar": 0.53839, "pw": 603, "ph": 1120}, "351": {"s": "baru4_a", "x": 0.024148, "y": 0.737739, "w": 0.285511, "h": 0.26156, "ar": 0.53839, "pw": 603, "ph": 1120}, "352": {"s": "baru4_b", "x": 0.00142, "y": 0.107912, "w": 0.331439, "h": 0.087191, "ar": 2.16049, "pw": 700, "ph": 324}, "353": {"s": "baru4_b", "x": 0.33428, "y": 0.107912, "w": 0.331439, "h": 0.087191, "ar": 2.16049, "pw": 700, "ph": 324}, "354": {"s": "baru4_b", "x": 0.683712, "y": 0.000807, "w": 0.298295, "h": 0.301399, "ar": 0.5625, "pw": 630, "ph": 1120}, "355": {"s": "baru4_b", "x": 0.00947, "y": 0.303014, "w": 0.315341, "h": 0.301399, "ar": 0.59464, "pw": 666, "ph": 1120}, "356": {"s": "baru4_b", "x": 0.33428, "y": 0.405005, "w": 0.331439, "h": 0.097147, "ar": 1.93906, "pw": 700, "ph": 361}, "357": {"s": "baru4_b", "x": 0.66714, "y": 0.41577, "w": 0.331439, "h": 0.075888, "ar": 2.48227, "pw": 700, "ph": 282}, "358": {"s": "baru4_b", "x": 0.00142, "y": 0.605221, "w": 0.331439, "h": 0.091765, "ar": 2.05279, "pw": 700, "ph": 341}, "359": {"s": "baru4_b", "x": 0.33428, "y": 0.607374, "w": 0.331439, "h": 0.087191, "ar": 2.16049, "pw": 700, "ph": 324}, "360": {"s": "baru4_b", "x": 0.66714, "y": 0.607374, "w": 0.331439, "h": 0.087191, "ar": 2.16049, "pw": 700, "ph": 324}, "361": {"s": "baru4_b", "x": 0.024148, "y": 0.697793, "w": 0.285511, "h": 0.301399, "ar": 0.53839, "pw": 603, "ph": 1120}, "362": {"s": "baru4_b", "x": 0.357008, "y": 0.697793, "w": 0.285511, "h": 0.301399, "ar": 0.53839, "pw": 603, "ph": 1120}, "363": {"s": "baru4_b", "x": 0.66714, "y": 0.799247, "w": 0.331439, "h": 0.098224, "ar": 1.91781, "pw": 700, "ph": 365}};
const SHEETS: Record<string, string> = {"baru4_a": "../assets/83af4bf0325aeb659c7288fa.webp", "baru4_b": "../assets/5db4530ac4b345dd64e7206d.webp"};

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
