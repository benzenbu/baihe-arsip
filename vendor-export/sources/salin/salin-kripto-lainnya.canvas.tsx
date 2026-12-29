import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Kripto lainnya";
const SUB = "23 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":true,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "R07", "label": "07", "title": "ETHEREUM (ETH/USD, bulanan) - Fibonacci ABC", "text": "07. ETHEREUM (ETH/USD, bulanan) - Fibonacci ABC\nWaktu posting: 3 Des 2026, 10.06 WIB\nAnalisa: Fibonacci A->B->C, bear cross Stoch/RSI, harga di bawah BB basis line\nHarga saat chart dibuat: 1.660,40\nFibonacci: 0 = 2.813,71 | 0,236 = 2.118,10 | 0,382 = 1.776,84 | 0,5 = 1.541,64 | 0,618 = 1.337,57 | 0,786 = 1.092,75 | 1 = 844,66\nTarget: \"Fib measurement A->B->C = 844\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2128325022431457754", "link": "https://x.com/JTheretohelp1/status/2128325022431457754", "date": "3 Des 2026, 10.06 WIB"}, {"num": "R10", "label": "10", "title": "TOTAL3 (market cap kripto tanpa BTC & ETH, mingguan) - Irregular Head & Shoulders", "text": "10. TOTAL3 (market cap kripto tanpa BTC & ETH, mingguan) - Irregular Head & Shoulders\nWaktu posting: 13 Nov 2026, 05.36 WIB\nAnalisa: irregular H&S, segitiga simetris, Fibonacci\nNilai saat chart dibuat: 710,52 B\nFibonacci: 0,786 = 1,08 T | 0,618 = 987,63 B | 0,5 = 921,62 B | 0,382 = 855,61 B | 0,236 = 773,94 B | 0 = 641,92 B\nTarget: sekitar 369,40 B (garis kuning)\nLevel penentu: \"Must hold line: Weekly 200MA\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2121009386776895907", "link": "https://x.com/JTheretohelp1/status/2121009386776895907", "date": "13 Nov 2026, 05.36 WIB"}, {"num": "R11", "label": "11", "title": "TOTAL CRYPTO MARKET CAP (mingguan) - Head & Shoulders", "text": "11. TOTAL CRYPTO MARKET CAP (mingguan) - Head & Shoulders\nWaktu posting: 3 Des 2026, 19.31 WIB\nAnalisa: head & shoulders, neckline, pengukuran Fibonacci dari puncak siklus sebelumnya\nNilai saat chart dibuat: 2,97 T\nAnotasi: \"Head @ 1.618 Fib-Measurement From Prior Cycle Bull Peak to Bear Market Low\" dan \"A break of the sloped neckline ushers Wave 3\"\nTarget: sekitar 910,62 B (garis kuning)\nNilai dashboard: sedang-tinggi\nLink: https://x.com/JTheretohelp1/status/2128467255050567899", "link": "https://x.com/JTheretohelp1/status/2128467255050567899", "date": "3 Des 2026, 19.31 WIB"}, {"num": "R13", "label": "13", "title": "USDT DOMINANCE (USDT.D, mingguan) - Complex H&S (chart dibalik)", "text": "13. USDT DOMINANCE (USDT.D, mingguan) - Complex H&S (chart dibalik)\nWaktu posting: 17 Nov 2026, 23.58 WIB\nAnalisa: complex head & shoulders, break neckline, weekly 200MA\nNilai saat chart dibuat: 8,0705%\nTarget konservatif: 10,4583%\nTarget agresif: 23,338%\nTeks postingan: USDT.D \"sangat bearish jika dibalik\", artinya dominasi USDT diperkirakan naik, yang negatif untuk kripto\nNilai dashboard: sedang-tinggi\nLink: https://x.com/JTheretohelp1/status/2122736153430274458", "link": "https://x.com/JTheretohelp1/status/2122736153430274458", "date": "17 Nov 2026, 23.58 WIB"}, {"num": "039", "label": "039", "title": "TOTAL3 (bulanan) - Ascending triangle & LMACD bear cross", "text": "039. TOTAL3 (bulanan) - Ascending triangle & LMACD bear cross\nWaktu posting: 25 Nov 2025, 12.57 WIB\nAnalisa: ascending triangle, LMACD\nData: tembus ke atas bullish, jebol ke bawah bearish. Masalahnya, LMACD sudah bear cross, dan setiap bear cross sebelumnya diikuti penurunan 80% lebih.\nLink: https://x.com/JTheretohelp1/status/1993197208653775103", "link": "https://x.com/JTheretohelp1/status/1993197208653775103", "date": "25 Nov 2025, 12.57 WIB"}, {"num": "040", "label": "040", "title": "ETHEREUM (2 minggu) - Double top", "text": "040. ETHEREUM (2 minggu) - Double top\nWaktu posting: 23 Nov 2025, 08.21 WIB\nAnalisa: double top\nData: teks \"Mungkin bukan apa-apa... (kecuali puncak sudah terbentuk)\"\nLink: https://x.com/JTheretohelp1/status/1992403065140662695", "link": "https://x.com/JTheretohelp1/status/1992403065140662695", "date": "23 Nov 2025, 08.21 WIB"}, {"num": "042", "label": "042", "title": "ETHEREUM (3 hari) - Kemungkinan Expanded Flat top", "text": "042. ETHEREUM (3 hari) - Kemungkinan Expanded Flat top\nWaktu posting: 13 Nov 2025, 23.13 WIB\nAnalisa: A-B-C, ekstensi Fibonacci\nData: support tertembus. Gerak A-B-C berhenti di Fib 1,272. Bullish hanya di atas garis kuning, bearish di bawahnya.\nLink: https://x.com/JTheretohelp1/status/1989003815417475359", "link": "https://x.com/JTheretohelp1/status/1989003815417475359", "date": "13 Nov 2025, 23.13 WIB"}, {"num": "043", "label": "043", "title": "ETHEREUM (mingguan) - Zona support $3.000-$3.150", "text": "043. ETHEREUM (mingguan) - Zona support $3.000-$3.150\nWaktu posting: 8 Nov 2025, 01.06 WIB\nAnalisa: SMA 50 dan 100 minggu\nData: bull berjuang menahan ETH di atas zona $3.000-$3.150, yaitu area SMA 100 minggu dan 50 minggu\nLink: https://x.com/JTheretohelp1/status/1986857687544394023", "link": "https://x.com/JTheretohelp1/status/1986857687544394023", "date": "8 Nov 2025, 01.06 WIB"}, {"num": "048", "label": "048", "title": "ETHEREUM (2 minggu) - Level 3.596 & 4.750", "text": "048. ETHEREUM (2 minggu) - Level 3.596 & 4.750\nWaktu posting: 13 Okt 2025, 00.33 WIB\nAnalisa: RSI bullish divergence, Fibonacci\nData: ETH memantul dari RSI bullish divergence. Bull perlu menahan 3.596. Resistance besar di 4.750 (Fib 0,786 dari puncak sebelumnya).\nLink: https://x.com/JTheretohelp1/status/1977427444391887174", "link": "https://x.com/JTheretohelp1/status/1977427444391887174", "date": "13 Okt 2025, 00.33 WIB"}, {"num": "060", "label": "060", "title": "BTC DOMINANCE (bulanan) - Altcoin bisa outperform", "text": "060. BTC DOMINANCE (bulanan) - Altcoin bisa outperform\nWaktu posting: 4 Jan 2026, 08.28 WIB\nAnalisa: MACD bulanan\nData: monthly MACD bear cross biasanya diikuti turunnya dominasi BTC, artinya altcoin outperform\nLink: https://x.com/JTheretohelp1/status/2007625219566121034", "link": "https://x.com/JTheretohelp1/status/2007625219566121034", "date": "4 Jan 2026, 08.28 WIB"}, {"num": "061", "label": "061", "title": "ETHEREUM (bulanan) - Bump & Run Reversal", "text": "061. ETHEREUM (bulanan) - Bump & Run Reversal\nWaktu posting: 4 Jan 2026, 00.41 WIB\nAnalisa: bump & run reversal\nData: menurutnya pola textbook yang sangat bullish, apalagi setelah backtest ke titik breakout awal\nLink: https://x.com/JTheretohelp1/status/2007507591304491096", "link": "https://x.com/JTheretohelp1/status/2007507591304491096", "date": "4 Jan 2026, 00.41 WIB"}, {"num": "136", "label": "136", "title": "Total Crypto Market Cap / TOTAL (1W) - low 2022 tercapai tepat di area target (balasan)", "text": "136. Total Crypto Market Cap / TOTAL (1W) - low 2022 tercapai tepat di area target (balasan)\nWaktu posting: 17 Nov 2026, 02:45 WIB\nAnalisa: Menurutnya pengukuran ini bekerja tepat di areanya: low 2022 tercapai sebelum dasar terbentuk. Ia punya roadmap TOTAL yang lebih detail di platformnya, tetapi membagikan chart ini untuk menunjukkan bahwa target puncak 2021 dan low 2022 tercapai.\nData: TOTAL 2,17 T (-0,89%); Fibonacci 1,618 (4,26 T), 1 (2,91 T), 0,786 (2,45 T), 0,618, 0,5 (1,82 T), 0,382 (1,50 T), 0,236, 0 (730,71 B); level yang ditandai 1,16 T, 910,82 B dan 739,86 B; target di area low 2022.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2122415861403357212\nGambar: /workspace/jthere-dashboard/more/final/2122415861403357212.jpg", "link": "https://x.com/JTheretohelp1/status/2122415861403357212", "date": "17 Nov 2026, 02:45 WIB"}, {"num": "146", "label": "146", "title": "OTHERS / Crypto Total Market Cap Excluding Top 10 (1W) - perlu lewati Fib 0,382-0,5 untuk ekspansi (balasan)", "text": "146. OTHERS / Crypto Total Market Cap Excluding Top 10 (1W) - perlu lewati Fib 0,382-0,5 untuk ekspansi (balasan)\nWaktu posting: 7 Okt 2026, 01:07 WIB\nAnalisa: Ia hanya memiliki koin berkapitalisasi besar, tetapi menyarankan mengikuti chart OTHERS sebagai penanda kelompok itu. Untuk ekspansi OTHERS, pelaku pasar sangat perlu melewati Fib 0,382-0,5, yang juga merupakan area gagalnya retrace siklus terakhir. Ada hidden bearish divergence pada RSI.\nData: OTHERS 248,04 B (+0,26%); Fibonacci kiri 1 (497,44 B), 0,786 (441,92 B), 0,618 (397,23 B), 0,5 (366,81 B), 0,382 (336,97 B), 0 (236,17 B); kanan 1 (455,96 B), 0,786 (390,46 B), 0,618 (345,80 B), 0,382 (266,81 B), 0,236 (227,56 B); garis merah horizontal sekitar 180 B.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2107533306883342774\nGambar: /workspace/jthere-dashboard/more/final/2107533306883342774.jpg", "link": "https://x.com/JTheretohelp1/status/2107533306883342774", "date": "7 Okt 2026, 01:07 WIB"}, {"num": "190", "label": "190", "title": "Litecoin (2W) - struktur lemah, mungkin pantul di sekitar $51 (balasan)", "text": "190. Litecoin (2W) - struktur lemah, mungkin pantul di sekitar $51 (balasan)\nWaktu posting: 1 Feb 2026, 01:52 WIB\nAnalisa: Litecoin membentuk pola A-B-C dan sudah jatuh di bawah sebagian besar level Fib. Mungkin ada pantulan di sekitar $51 berdasarkan pengukuran ekstensi Fib. Secara struktur tampilannya kurang bagus, dan target $30 dari Northstar bisa saja tepat.\nData: LTC 57,77 (-11,64%); Fib 0 = 135,90; 0,236 = 115,96; 0,382 = 103,63; 0,5 = 93,66; 0,618 = 83,69; 0,786 = 69,50; 1 = 51,42; ekstensi 1 = 51,42 ditandai target.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2017672446606815638\nGambar: /workspace/jthere-dashboard/more/final/2017672446606815638.jpg", "link": "https://x.com/JTheretohelp1/status/2017672446606815638", "date": "1 Feb 2026, 01:52 WIB"}, {"num": "199", "label": "199", "title": "Ethereum (1W) - terjepit support dan resistance (balasan)", "text": "199. Ethereum (1W) - terjepit support dan resistance (balasan)\nWaktu posting: 19 Jan 2026, 10:02 WIB\nAnalisa: ETH terjepit antara resistance (panah merah) dan support (panah hijau). Jika support jebol, ETH bisa anjlok ke 200MA (garis merah); jika resistance ditembus, masih ada peluang. Menurutnya seluruh kripto terlihat mencurigakan saat ini. RSI mingguan di bawah 50 dan stochastic mulai naik.\nData: ETH 3.204,79 (-2,38%); 200MA (garis merah) sekitar 2.450.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2013084667646214196\nGambar: /workspace/jthere-dashboard/more/final/2013084667646214196.jpg", "link": "https://x.com/JTheretohelp1/status/2013084667646214196", "date": "19 Jan 2026, 10:02 WIB"}, {"num": "204", "label": "204", "title": "Ethereum (Monthly) - Bear cross LMACD bulanan selalu jadi puncak (balasan)", "text": "204. Ethereum (Monthly) - Bear cross LMACD bulanan selalu jadi puncak (balasan)\nWaktu posting: 4 Jan 2026, 00:24 WIB\nAnalisa: Sarankan memakai oscillator bulanan dan jangan mendengarkan \"moon boys\". Bear cross LMACD bulanan tidak boleh dianggap main-main. Chart menunjukkan bear cross bulanan pada Des 2021 diikuti penurunan -77% dan bear cross Jan 2025 diikuti -60%, dengan bear cross baru yang mulai terbentuk di kanan chart. Oscillator di panel tengah juga menukik turun.\nData: Last 3.105,61; penurunan setelah bear cross sebelumnya -77% dan -60%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2007503432266240332\nGambar: /workspace/jthere-dashboard/more/final/2007503432266240332.jpg", "link": "https://x.com/JTheretohelp1/status/2007503432266240332", "date": "4 Jan 2026, 00:24 WIB"}, {"num": "218", "label": "218", "title": "Total Crypto Market Cap (Monthly) - Tertahan di Fib 1.618, MACD bear cross (balasan)", "text": "218. Total Crypto Market Cap (Monthly) - Tertahan di Fib 1.618, MACD bear cross (balasan)\nWaktu posting: 1 Des 2025, 08:54 WIB\nAnalisa: Monthly MACD bear cross tidak boleh dianggap main-main, ditambah harga tertahan di ekstensi Fibonacci 1,618 yang penting. Chart menandai dua MACD bear cross, Fib diambil dari 21' Top ke 22' low.\nData: Last 2,93T; Fib 1,618 (4,28T); 1 (2,92T); 0,786 (2,45T); 0,618 (2,08T); 0,5 (1,82T); 0,382 (1,56T); 0,236 (1,24T).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1995310478092804285\nGambar: /workspace/jthere-dashboard/more/final/1995310478092804285.jpg", "link": "https://x.com/JTheretohelp1/status/1995310478092804285", "date": "1 Des 2025, 08:54 WIB"}, {"num": "224", "label": "224", "title": "Ethereum (Monthly) - Breakdown dari tren setelah expanded flat top di Fib 1.272 (balasan)", "text": "224. Ethereum (Monthly) - Breakdown dari tren setelah expanded flat top di Fib 1.272 (balasan)\nWaktu posting: 14 Nov 2025, 01:22 WIB\nAnalisa: Ethereum sedang breakdown dari garis tren setelah textbook expanded flat top di Fib 1,272. Ini terjadi bersamaan dengan oscillator yang berbalik turun di semua timeframe.\nData: Last 3.234,56; Fib 1,272 (4.875,65); 1 (4.126,82); 0,786 (3.537,68); 0,618 (3.075,17); 0,5 (2.750,31); 0,382 (2.425,45); 0,236 (2.023,51); 0 (1.373,80).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1989036050811887701\nGambar: /workspace/jthere-dashboard/more/final/1989036050811887701.jpg", "link": "https://x.com/JTheretohelp1/status/1989036050811887701", "date": "14 Nov 2025, 01:22 WIB"}, {"num": "234", "label": "234", "title": "Ethereum (1M) - target Fibonacci A-B-C dan bear cross Stoch/RSI bulanan (balasan)", "text": "234. Ethereum (1M) - target Fibonacci A-B-C dan bear cross Stoch/RSI bulanan (balasan)\nWaktu posting: 3 Dec 2026, 09:59 WIB\nAnalisa: Balasan kepada @CelalKucuker dan @ethereum. Ia merangkum: A->B->C = target Fibonacci, dan Stoch/RSI (Monthly) = bear cross. Ia menyarankan berhati-hati karena target lawan bicaranya di ETH ada di bawah. Chart bulanan menandai titik A, B, C dengan zona target merah, serta panel Stoch/RSI dengan lingkaran di titik-titik yang bertepatan dengan tanggal 01 Mar '24, 01 Jan '25, 01 Oct '25, dan 01 Nov '26.\nData: ETH 1.660,40 (+0,82%); Fibonacci 0 (2.813,71), 0,382 (1.776,84), 0,5 (1.541,64), 0,618 (1.327,87), 0,786 (1.092,75), 1 (844,66); tanggal siklus 01 Mar '24, 01 Jan '25, 01 Oct '25, 01 Nov '26.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2128323210941010301\nGambar: /workspace/jthere-dashboard/more3/final/2128323210941010301.jpg", "link": "https://x.com/JTheretohelp1/status/2128323210941010301", "date": "3 Dec 2026, 09:59 WIB"}, {"num": "239", "label": "239", "title": "XRP (3M, MACD) - MACD kuartalan, XRP akan jauh lebih rendah (balasan)", "text": "239. XRP (3M, MACD) - MACD kuartalan, XRP akan jauh lebih rendah (balasan)\nWaktu posting: 20 Nov 2026, 09:30 WIB\nAnalisa: Balasan kepada @Cryptollica. Ia menyajikan MACD KUARTALAN dan menyarankan untuk mempelajarinya agar terhindar dari banyak sakit hati. Menurutnya XRP akan JAUH lebih rendah. Chart hanya menampilkan panel MACD kuartalan: garis MACD sudah turun tajam dari puncak 2025 dan histogram baru saja berubah merah di bawah nol.\nData: Panel MACD kuartalan XRP; garis MACD turun dari sekitar 0,47 ke sekitar 0,28; histogram merah sekitar -0,04.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2123604958784229714\nGambar: /workspace/jthere-dashboard/more3/final/2123604958784229714.jpg", "link": "https://x.com/JTheretohelp1/status/2123604958784229714", "date": "20 Nov 2026, 09:30 WIB"}, {"num": "247", "label": "247", "title": "Ondo (1W) - MACD bear cross mingguan dengan retrace 0,618 ke gelombang 4 ABC (balasan)", "text": "247. Ondo (1W) - MACD bear cross mingguan dengan retrace 0,618 ke gelombang 4 ABC (balasan)\nWaktu posting: 13 Nov 2026, 12:13 WIB\nAnalisa: Balasan kepada @DrProfitCrypto. Menurutnya orang yang mengikuti call akun itu akan kembali dirugikan. Ini bukan troll, melainkan peringatan bagi siapa pun yang mengikuti pihak yang tidak memakai TA sungguhan. Ada MACD bear cross mingguan dengan retrace 0,618 yang textbook ke gelombang 4 ABC, sementara harga berada di bawah semua MA kunci. Chart mingguan Ondo menandai gelombang (1)(2)(3), garis tren turun merah, level Fibonacci, dan panel MACD dengan lingkaran \"Weekly MACD Bear Cross\".\nData: Ondo 0,33296 (-0,01973, -5,59%); Fibonacci 1 (1,16732), 0,786 (0,80263), 0,618 (0,59815), 0,5 (0,48653), 0,382 (0,39574), 0,236 (0,30650), 0 (0,20278).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2121109246838522049\nGambar: /workspace/jthere-dashboard/more3/final/2121109246838522049.jpg", "link": "https://x.com/JTheretohelp1/status/2121109246838522049", "date": "13 Nov 2026, 12:13 WIB"}, {"num": "254", "label": "254", "title": "Monero / XMR (1M) - Monero hanya 15% di bawah all-time high saat koin lain tertekan", "text": "254. Monero / XMR (1M) - Monero hanya 15% di bawah all-time high saat koin lain tertekan\nWaktu posting: 30 Oct 2026, 12:17 WIB\nAnalisa: Menurutnya Monero termasuk sedikit kripto yang tetap setia pada akarnya karena fitur privasinya yang unik. Sementara sebagian besar koin, termasuk Bitcoin, tertekan, Monero hanya 15% di bawah all-time high-nya. Chart bulanan XMRUSD menampilkan harga dengan moving average dan panel oscillator Stochastic/RSI di bawah.\nData: XMR sekitar 595,89 (+7,40% 1 bulan); 15% di bawah all-time high menurut teks; label Buy/Sell di chart.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2116036756273316299\nGambar: /workspace/jthere-dashboard/more3/final/2116036756273316299.jpg", "link": "https://x.com/JTheretohelp1/status/2116036756273316299", "date": "30 Oct 2026, 12:17 WIB"}, {"num": "255", "label": "255", "title": "Total Crypto Market Cap excl. BTC & ETH / TOTAL3 (2W) - resistance bertahan tepat di swing high pivotal", "text": "255. Total Crypto Market Cap excl. BTC & ETH / TOTAL3 (2W) - resistance bertahan tepat di swing high pivotal\nWaktu posting: 30 Oct 2026, 04:05 WIB\nAnalisa: Soal TOTAL3, ia baru saja merealisasikan keuntungan setelah analisa detail yang ia bagikan secara publik tiga minggu lalu saat pasar mencapai level pivotal. Seperti yang diamati, resistance bertahan sesuai antisipasi, dan itu adalah swing high pivotal yang PRESISI. Chart 2 minggu berjudul \"TOTAL3 2-WEEK\" menampilkan pola \"Complex Irregular Head & Shoulder\" dengan LS, LS2, Head, RS, RS2, neckline, breakdown, \"Backtest to Broken Neckline\" di sekitar RS2 yang dilingkari, target Fibonacci 1,618, dan inset skema complex H&S.\nData: TOTAL3 842,57 B (-2,65%); Head = Precise 1,618 Fibonacci Target with 5-wave Impulse to Target (Called to the week by 7th Key Financial); Fibonacci 1,618 (1,2T), 1 (934,52 B), 0,786 (821,28 B), 0,618 (745,22 B), 0,5 (692,65 B), 0,382 (639,99 B), 0,236 (575,91 B), 0 (467,82 B); backtest neckline 0,786 (981,18 B), 0,618 (850,97 B), 0,5 (796,14 B).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2115912880227000629\nGambar: /workspace/jthere-dashboard/more3/final/2115912880227000629.jpg", "link": "https://x.com/JTheretohelp1/status/2115912880227000629", "date": "30 Oct 2026, 04:05 WIB"}];
const SPRITES: Record<string, Spr> = {"R07": {"s": "kripto1_a", "x": 0.00142, "y": 0.001288, "w": 0.331439, "h": 0.139914, "ar": 2.14724, "pw": 700, "ph": 326}, "R10": {"s": "kripto1_a", "x": 0.33428, "y": 0.001288, "w": 0.331439, "h": 0.155794, "ar": 1.92837, "pw": 700, "ph": 363}, "R11": {"s": "kripto1_a", "x": 0.66714, "y": 0.001288, "w": 0.331439, "h": 0.155794, "ar": 1.92837, "pw": 700, "ph": 363}, "R13": {"s": "kripto1_a", "x": 0.00142, "y": 0.158369, "w": 0.331439, "h": 0.155794, "ar": 1.92837, "pw": 700, "ph": 363}, "039": {"s": "kripto1_a", "x": 0.00142, "y": 0.45794, "w": 0.328598, "h": 0.540773, "ar": 0.55079, "pw": 694, "ph": 1260}, "040": {"s": "kripto1_a", "x": 0.331439, "y": 0.45794, "w": 0.321023, "h": 0.540773, "ar": 0.5381, "pw": 678, "ph": 1260}, "042": {"s": "kripto1_a", "x": 0.33428, "y": 0.158369, "w": 0.331439, "h": 0.130472, "ar": 2.30263, "pw": 700, "ph": 304}, "043": {"s": "kripto1_a", "x": 0.66714, "y": 0.158369, "w": 0.331439, "h": 0.166094, "ar": 1.80879, "pw": 700, "ph": 387}, "048": {"s": "kripto1_a", "x": 0.00142, "y": 0.325751, "w": 0.331439, "h": 0.123605, "ar": 2.43056, "pw": 700, "ph": 288}, "060": {"s": "kripto1_a", "x": 0.653883, "y": 0.45794, "w": 0.330966, "h": 0.540773, "ar": 0.55476, "pw": 699, "ph": 1260}, "061": {"s": "kripto1_a", "x": 0.33428, "y": 0.325751, "w": 0.331439, "h": 0.130901, "ar": 2.29508, "pw": 700, "ph": 305}, "136": {"s": "kripto1_b", "x": 0.001076, "y": 0.473091, "w": 0.242468, "h": 0.525657, "ar": 0.53651, "pw": 676, "ph": 1260}, "146": {"s": "kripto1_b", "x": 0.001076, "y": 0.001252, "w": 0.251076, "h": 0.151439, "ar": 1.92837, "pw": 700, "ph": 363}, "190": {"s": "kripto1_b", "x": 0.253228, "y": 0.001252, "w": 0.251076, "h": 0.135169, "ar": 2.16049, "pw": 700, "ph": 324}, "199": {"s": "kripto1_b", "x": 0.24462, "y": 0.473091, "w": 0.250359, "h": 0.525657, "ar": 0.55397, "pw": 698, "ph": 1260}, "204": {"s": "kripto1_b", "x": 0.496055, "y": 0.473091, "w": 0.250717, "h": 0.525657, "ar": 0.55476, "pw": 699, "ph": 1260}, "218": {"s": "kripto1_b", "x": 0.50538, "y": 0.001252, "w": 0.251076, "h": 0.126825, "ar": 2.30263, "pw": 700, "ph": 304}, "224": {"s": "kripto1_b", "x": 0.001076, "y": 0.153942, "w": 0.251076, "h": 0.126825, "ar": 2.30263, "pw": 700, "ph": 304}, "234": {"s": "kripto1_b", "x": 0.253228, "y": 0.153942, "w": 0.251076, "h": 0.136003, "ar": 2.14724, "pw": 700, "ph": 326}, "239": {"s": "kripto1_b", "x": 0.747848, "y": 0.473091, "w": 0.251076, "h": 0.521068, "ar": 0.56045, "pw": 700, "ph": 1249}, "247": {"s": "kripto1_b", "x": 0.50538, "y": 0.153942, "w": 0.251076, "h": 0.162703, "ar": 1.79487, "pw": 700, "ph": 390}, "254": {"s": "kripto1_b", "x": 0.001076, "y": 0.317897, "w": 0.251076, "h": 0.101377, "ar": 2.88066, "pw": 700, "ph": 243}, "255": {"s": "kripto1_b", "x": 0.253228, "y": 0.317897, "w": 0.251076, "h": 0.153942, "ar": 1.89702, "pw": 700, "ph": 369}};
const SHEETS: Record<string, string> = {"kripto1_a": "../assets/4693e4ebc1dfb8860097a1a3.webp", "kripto1_b": "../assets/cadee72166a320331df36378.webp"};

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
