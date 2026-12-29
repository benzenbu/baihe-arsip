import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Chart baru 264–288";
const SUB = "25 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":true,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "264", "label": "264", "title": "Rice Futures Chicago - harga beras menuju zona resistance kotak putus-putus setelah reli lebih dari dua kali lipat", "text": "264. Rice Futures Chicago - harga beras menuju zona resistance kotak putus-putus setelah reli lebih dari dua kali lipat\nWaktu posting: 10 Dec 2026, 02:02 WIB\nAnalisa: Ia menulis bahwa di luar AI dan kripto ada aset lain yang diam-diam memberi return kuat; posisi long Rice futures selama setahun terakhir menghasilkan lebih dari dua kali lipat. Chart harga Rice futures Chicago sejak 1990-an menunjukkan reli tajam dari sekitar 10 menuju zona resistance kotak putus-putus di sekitar 18-19,5 yang sebelumnya menahan harga pada 2008 dan 2021-2022, ditandai panah hijau.\nData: Harga beras mendekati kotak resistance ~18-19,5; puncak historis >20 (2008).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2130739824093233639\nGambar: /workspace/jthere-dashboard/more4/final/2130739824093233639.jpg", "link": "https://x.com/JTheretohelp1/status/2130739824093233639", "date": "10 Dec 2026, 02:02 WIB"}, {"num": "265", "label": "265", "title": "Philadelphia Semiconductor Index / SOX (Daily) - SOX turun lebih dari 35% sejak peringatan puncak, diperkirakan jauh lebih rendah hingga 2027", "text": "265. Philadelphia Semiconductor Index / SOX (Daily) - SOX turun lebih dari 35% sejak peringatan puncak, diperkirakan jauh lebih rendah hingga 2027\nWaktu posting: 20 Nov 2026, 02:54 WIB\nAnalisa: Menurutnya sektor semikonduktor kini turun lebih dari 35% sejak posting peringatan puncaknya empat bulan lalu, dengan titik terendah -40%. Meski ada rally retrace, ia memperkirakan semikonduktor turun jauh lebih rendah hingga 2027, dan mengkritik Wall Street yang terus menyuruh investor membeli. Posting ini mengutip analisa SOX mingguan sebelumnya. Chart harian StockCharts menunjukkan SOX jatuh tajam dari area 13.000-an pada Oktober ke sekitar 9.500, menembus MA(50) dan MA(200), dengan MACD di bawah garis nol.\nData: SOX 9.510,48 (-142,32, -1,47%); Open 9.938,33, High 10.109,88, Low 9.412,19, Prev Close 9.652,80; EMA(20) 10.301,48; MA(50) 11.404,92; MA(200) 10.317,70; ADX(14) 31,88, +DI 13,57, -DI 32,64; MACD(12,26,9) -512,523, -494,336, -18,187; Full STO %K(14,3) %D(3) 28,38, 28,30.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2123505223326949638\nGambar: /workspace/jthere-dashboard/more4/final/2123505223326949638.jpg", "link": "https://x.com/JTheretohelp1/status/2123505223326949638", "date": "20 Nov 2026, 02:54 WIB"}, {"num": "266", "label": "266", "title": "Bitcoin (Weekly) - meski bisa retrace ke resistance, posisi Bitcoin tetap bearish", "text": "266. Bitcoin (Weekly) - meski bisa retrace ke resistance, posisi Bitcoin tetap bearish\nWaktu posting: 19 Nov 2026, 22:01 WIB\nAnalisa: Menurutnya, meski berpotensi retrace ke resistance, Bitcoin tetap dalam posisi bearish: berada di bawah cloud Ichimoku mingguan dan di bawah MA 50/200 mingguan, MACD mulai berbalik turun, dan Di- di atas Di+. Tidak ada yang naik atau turun dalam garis lurus, tetapi jalur keseluruhan lebih rendah. Chart mingguan menunjukkan harga di bawah cloud merah yang melebar, candle terakhir ditandai kuning, dan MA(200) merah yang sempat jadi support kini tertembus.\nData: BTC 63.560,76 (-1.806,02, -2,76%); Open 65.366,78, High 65.578,19, Low 62.035,13, Prev Close 65.366,78; Ichimoku(9,26,52) 73.611,48, 77.841,49; MA(50) 74.468,31; MA(200) 68.187,12; ADX(14) 23,72, +DI 15,51, -DI 27,70; MACD(12,26,9) -539,055, 598,485, -1.137,540.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2123431365240836113\nGambar: /workspace/jthere-dashboard/more4/final/2123431365240836113.jpg", "link": "https://x.com/JTheretohelp1/status/2123431365240836113", "date": "19 Nov 2026, 22:01 WIB"}, {"num": "267", "label": "267", "title": "Ethereum (Weekly) - enam sinyal bearish mingguan, ETH akan lebih rendah", "text": "267. Ethereum (Weekly) - enam sinyal bearish mingguan, ETH akan lebih rendah\nWaktu posting: 18 Nov 2026, 11:09 WIB\nAnalisa: Ia mendaftar sinyal bearish ETH mingguan: Di- mingguan di atas Di+, death cross MA 50/200 mingguan, cloud Ichimoku melebar, MACD bear cross, MACD di bawah garis nol, dan struktur topping head & shoulders. Kesimpulannya, terlepas dari bounce jangka pendek, ETH akan lebih rendah. Chart mingguan menunjukkan ETH jatuh dari area 2.800 ke sekitar 1.800, di bawah MA(50), MA(200), dan cloud merah, dengan candle terakhir ditandai kuning.\nData: ETH 1.802,77 (-33,38, -1,82%); Open 1.836,16, High 1.863,05, Low 1.751,94, Prev Close 1.836,16; Ichimoku(9,26,52) 2.206,87, 2.480,17; MA(50) 2.252,39; MA(200) 2.560,33; ADX(14) 20,30, +DI 15,34, -DI 29,72; MACD(12,26,9) -41,595, 12,125, -53,721.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2122904890116907260\nGambar: /workspace/jthere-dashboard/more4/final/2122904890116907260.jpg", "link": "https://x.com/JTheretohelp1/status/2122904890116907260", "date": "18 Nov 2026, 11:09 WIB"}, {"num": "268", "label": "268", "title": "Ethereum (Weekly) - TA asli lebih baik: support siap jebol setelah bounce kecil (balasan)", "text": "268. Ethereum (Weekly) - TA asli lebih baik: support siap jebol setelah bounce kecil (balasan)\nWaktu posting: 18 Nov 2026, 11:01 WIB\nAnalisa: Balasan kepada @DrProfitCrypto. Menurutnya TA yang sesungguhnya bekerja lebih baik: ADX bearish dengan Di- mingguan di atas Di+, death cross MA 50/200 mingguan, cloud Ichimoku melebar, dan MACD mingguan baru saja bear cross. Artinya, support lawan bicaranya siap jebol setelah bounce kecil apa pun, jika ada. Chart mingguan ETH sama dengan posting ETH Weekly-nya, dengan candle terakhir ditandai kuning di sekitar 1.804.\nData: ETH 1.804,03 (-32,13, -1,75%); Open 1.836,16, High 1.863,05, Low 1.751,94, Prev Close 1.836,16; Ichimoku(9,26,52) 2.206,87, 2.480,17; MA(50) 2.252,42; MA(200) 2.560,34; ADX(14) 20,30, +DI 15,34, -DI 29,72; MACD(12,26,9) -41,496, 12,145, -53,641.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2122903011835982007\nGambar: /workspace/jthere-dashboard/more4/final/2122903011835982007.jpg", "link": "https://x.com/JTheretohelp1/status/2122903011835982007", "date": "18 Nov 2026, 11:01 WIB"}, {"num": "269", "label": "269", "title": "S&P 500 / SPX (Daily) - investor memantau MA 200 hari, tetapi pasar sedang membentuk puncak", "text": "269. S&P 500 / SPX (Daily) - investor memantau MA 200 hari, tetapi pasar sedang membentuk puncak\nWaktu posting: 17 Nov 2026, 23:43 WIB\nAnalisa: Menurutnya investor sedang memantau moving average 200 hari (garis merah kecil di chart) dengan penuh perhatian. Wall Street mungkin membingkai aktivitas terakhir sebagai dip yang layak dibeli, tetapi ia sudah berulang kali mencatat di X beberapa minggu terakhir bahwa pasar ini sedang membentuk puncak, dan menurutnya catatan pundit Wall Street dalam mengenali pembalikan besar jarang bisa diandalkan. Chart harian menunjukkan SPX turun dari area 7.800 dan sedang menguji MA(200) di sekitar 7.344, dengan MACD di bawah garis nol dan -DI jauh di atas +DI.\nData: SPX 7.324,04 (-92,55, -1,25%); Open 7.411,02, High 7.415,37, Low 7.288,34, Prev Close 7.416,59; EMA(20) 7.558,51; MA(50) 7.654,43; MA(200) 7.344,44; ADX(14) 17,00, +DI 19,90, -DI 37,17; MACD(12,26,9) -65,770, -47,906, -17,864.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2122732299137540525\nGambar: /workspace/jthere-dashboard/more4/final/2122732299137540525.jpg", "link": "https://x.com/JTheretohelp1/status/2122732299137540525", "date": "17 Nov 2026, 23:43 WIB"}, {"num": "270", "label": "270", "title": "Bitcoin (Weekly) - bounce di MA 200 mingguan mungkin, tetapi Di dan MACD memberi tantangan bearish (balasan)", "text": "270. Bitcoin (Weekly) - bounce di MA 200 mingguan mungkin, tetapi Di dan MACD memberi tantangan bearish (balasan)\nWaktu posting: 14 Nov 2026, 04:16 WIB\nAnalisa: Balasan kepada @DrProfitCrypto. Ia mengakui bounce di MA 200 mingguan mungkin terjadi dan BTC masih bertahan di MA 200 mingguan (untuk saat ini), tetapi ada tantangan teknikal lain bagi tesis bullish: Di- mingguan menyilang secara bearish, ditambah konfluensi menyilang ADX. Masalah lain, MACD mingguan sedang bear cross dan berpotensi berbalik di bawah garis tengah, yang menurutnya peristiwa teknikal yang sangat bearish. Begitu MA 200 mingguan hilang, area itu akan menjadi resistance kuat. Kombinasi cross Di-/Di+ dan MACD bear cross terakhir terjadi saat BTC di $110K. Chart mingguan menunjukkan BTC turun ke MA(200) di sekitar 67.600, dengan candle terakhir ditandai kuning.\nData: BTC 68.660,00 (-6.095,89, -8,15%); Open 74.755,89, High 75.525,15, Low 67.769,70, Prev Close 74.755,89; EMA(20) 75.874,33; MA(50) 75.066,74; MA(200) 67.589,35; ADX(14) 22,56, +DI 17,20, -DI 24,16; MACD(12,26,9) 759,555, 935,411, -175,856.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2121351581446643853\nGambar: /workspace/jthere-dashboard/more4/final/2121351581446643853.jpg", "link": "https://x.com/JTheretohelp1/status/2121351581446643853", "date": "14 Nov 2026, 04:16 WIB"}, {"num": "271", "label": "271", "title": "Indeks Dollar Bloomberg / DXY - menunggu breakout dari range harian, kejutan bagi bear dollar", "text": "271. Indeks Dollar Bloomberg / DXY - menunggu breakout dari range harian, kejutan bagi bear dollar\nWaktu posting: 11 Nov 2026, 07:22 WIB\nAnalisa: Menurutnya mereka sudah memperingatkan soal ini dan sedikit yang mendengarkan, dengan bukti posting sebelumnya yang dikutip. Kini ia menunggu breakout dari range harian, yang kemungkinan menjadi kejutan tidak menyenangkan bagi bear dollar. Jika range ini breakout, dampaknya bisa terasa pada aset yang bergerak berlawanan dengan dollar. Chart Bloomberg Dollar Spot Index menunjukkan area range yang diarsir oranye sejak pertengahan 2025, dengan harga terakhir 1.228,47 yang dilingkari hijau di dekat batas atas range.\nData: Bloomberg Dollar Spot Index 1.228,47; range harian kira-kira 1.185-1.230 (area arsiran); lingkaran hijau pada harga terakhir.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2120311261694955555\nGambar: /workspace/jthere-dashboard/more4/final/2120311261694955555.jpg", "link": "https://x.com/JTheretohelp1/status/2120311261694955555", "date": "11 Nov 2026, 07:22 WIB"}, {"num": "272", "label": "272", "title": "Ethereum (Weekly) - TA menunjukkan ETH tidak solid sebagai store of value (balasan)", "text": "272. Ethereum (Weekly) - TA menunjukkan ETH tidak solid sebagai store of value (balasan)\nWaktu posting: 11 Nov 2026, 07:04 WIB\nAnalisa: Balasan yang menyatakan bahwa TA menunjukkan tidak ada yang solid atau kuat pada ETH sebagai store of value. Chart mingguan ETH (bagian atas terpotong) menunjukkan harga 2.113,40 berada di bawah EMA(20), MA(50), dan cloud Ichimoku merah, dengan candle terakhir ditandai kuning. Panel bawah PPO memperlihatkan beberapa titik bear cross yang dilingkari biru sejak 2024, termasuk yang terbaru.\nData: ETH 2.113,40; EMA(20) 2.282,74; Ichimoku(9,26,52) 2.299,66, 2.480,17; MA(50) 2.283,10; ADX(14) 18,09, +DI 17,37, -DI 23,66; PPO(12,26,9) 0,723, 1,259, -0,536; lingkaran biru pada bear cross PPO.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2120306558253117600\nGambar: /workspace/jthere-dashboard/more4/final/2120306558253117600.jpg", "link": "https://x.com/JTheretohelp1/status/2120306558253117600", "date": "11 Nov 2026, 07:04 WIB"}, {"num": "273", "label": "273", "title": "S&P 500 / SPX (Daily) - pasar sedang berbalik turun dari puncak yang diidentifikasi berbulan-bulan lalu", "text": "273. S&P 500 / SPX (Daily) - pasar sedang berbalik turun dari puncak yang diidentifikasi berbulan-bulan lalu\nWaktu posting: 4 Nov 2026, 01:24 WIB\nAnalisa: Menurutnya bounce dari EMA 20 mingguan mungkin terjadi, tetapi secara harian harga kehilangan cloud, MACD berbalik di bawah garis tengah, MA 20/50 bear cross, Di+ mendekati cross bearish terhadap ADX, dan resistance berada di MA 20/50 serta atas cloud Ichimoku. Meski ada rebound terakhir, bukti teknikal menunjukkan pasar berbalik turun dari puncak yang mereka identifikasi berbulan-bulan lalu, sehingga banyak investor salah posisi karena terus mengejar pasar yang terlalu mahal, terlalu berutang, dan terlalu terkonsentrasi. Chart harian menampilkan cloud Ichimoku dengan harga 7.588,21 di sekitar batas bawah cloud.\nData: SPX 7.588,21 (+46,81, +0,62%); Open 7.552,92, High 7.592,27, Low 7.545,39, Prev Close 7.541,40; EMA(20) 7.677,22; MA(50) 7.693,13; Ichimoku(9,26,52) 7.664,52, 7.676,15; ADX(14) 16,92, +DI 17,34, -DI 31,63; MACD(12,26,9) -26,284, -7,766, -18,517.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2117684344936620246\nGambar: /workspace/jthere-dashboard/more4/final/2117684344936620246.jpg", "link": "https://x.com/JTheretohelp1/status/2117684344936620246", "date": "4 Nov 2026, 01:24 WIB"}, {"num": "274", "label": "274", "title": "Solana / SOL (Weekly) - bounce di MA 200 harian, tetapi chart mingguan menyarankan bounce itu tidak dipercaya (balasan)", "text": "274. Solana / SOL (Weekly) - bounce di MA 200 harian, tetapi chart mingguan menyarankan bounce itu tidak dipercaya (balasan)\nWaktu posting: 30 Oct 2026, 21:39 WIB\nAnalisa: Balasan kepada @doge88881. Menurutnya SOL akan mendapat bounce di MA 200 harian yang berada tepat di bawah harga saat ini. Namun chart mingguan menyarankan bounce itu tidak dipercaya karena garis Di- (panel atas) hampir menyilang garis Di+, bersamaan dengan MA timeframe tinggi yang hilang. Chart mingguan menunjukkan SOL 94,03 berada di bawah EMA(20) 98,04, MA(50) 96,82, dan jauh di bawah MA(200) 133,30, setelah jatuh dari area 125 pada September.\nData: SOL 94,03 (-7,27, -7,17%); Open 101,30, High 103,67, Low 92,52, Prev Close 101,30; EMA(20) 98,04; MA(50) 96,82; MA(200) 133,30; Volume 77.503.888; ADX(14) 24,32, +DI 21,51, -DI 21,46; MACD(12,26,9) 3,177, 1,372, 1,806.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2116178231325761673\nGambar: /workspace/jthere-dashboard/more4/final/2116178231325761673.jpg", "link": "https://x.com/JTheretohelp1/status/2116178231325761673", "date": "30 Oct 2026, 21:39 WIB"}, {"num": "275", "label": "275", "title": "Bitcoin (1D) - expanded flat: hidden bearish divergence mingguan dan C-Wave berhenti di Fib 1,272, akan jauh lebih rendah (balasan)", "text": "275. Bitcoin (1D) - expanded flat: hidden bearish divergence mingguan dan C-Wave berhenti di Fib 1,272, akan jauh lebih rendah (balasan)\nWaktu posting: 29 Oct 2026, 09:28 WIB\nAnalisa: Balasan kepada @KobeissiLetter. Menurutnya ini expanded flat; tanda pastinya adalah hidden bearish divergence mingguan dan berhentinya C-Wave tepat di Fib 1,272. Ia memperkirakan harga akan jauh lebih rendah. Chart harian berjudul \"Bearish Expanded Flat In a downtrend - Bitcoin\" menampilkan gelombang A-B-C dengan sub-gelombang, label \"new bottom B\", catatan \"7th Key told you we would rally here\" di low Juli, panah merah besar ke bawah dari area C, garis \"Level to gain to enter a new Bull Market\" di 1,618 (97.646,53), serta inset skema dan aturan Expanding Flat Correction.\nData: BTC O81.274,89 H81.429,31 L79.716,54 C79.871,27, -1.352,15 (-1,66%); Jan 2026 High; Fibonacci 1,618 (97.646,53), 1,382 (90.439,36), 1,236 (86.249,60), 0,786 (74.518,21), 0,618 (70.358,94), 0,5 (67.334,96), 0,382 (64.310,99), 0,236 (61.287,01), 0 (57.724,33).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2115631774118113297\nGambar: /workspace/jthere-dashboard/more4/final/2115631774118113297.jpg", "link": "https://x.com/JTheretohelp1/status/2115631774118113297", "date": "29 Oct 2026, 09:28 WIB"}, {"num": "276", "label": "276", "title": "Oracle / ORCL (1W) - ORCL turun 67%, rebound akan tertahan resistance MA mingguan; target berbasis Fib 97 (balasan)", "text": "276. Oracle / ORCL (1W) - ORCL turun 67%, rebound akan tertahan resistance MA mingguan; target berbasis Fib 97 (balasan)\nWaktu posting: 29 Oct 2026, 05:15 WIB\nAnalisa: Balasan. Menurutnya menarik bahwa pihak lain mencoba memproyeksikan tiga tahun ke depan, padahal credit default swap saat ini menunjukkan kekhawatiran yang lebih dekat. Jawboning pasar mungkin efektif jangka pendek tetapi bukan solusi permanen. Karena ORCL sudah turun 67%, rebound apa pun kemungkinan menghadapi resistance signifikan di moving average mingguan di atasnya. Target berbasis Fibonacci menurutnya 97.\nData: ORCL 1W O126,06 H148,48 L123,75 C144,54, +18,38 (+14,57%); Fib Start / Fib Retrace: 0 (251,49), 0,236 (200,85), 0,382 (174,76), 0,5 (156,18), 0,618 (139,57), 0,786 (118,93), 1 (96,99); pengukuran Fib Drop -233,26 (-67,06%); kotak \"MASSIVE WEEKLY MA RESISTANCE\"; \"97 = Fib Based Target\"; Post 141,80.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2115568165895778706\nGambar: /workspace/jthere-dashboard/more4/final/2115568165895778706.jpg", "link": "https://x.com/JTheretohelp1/status/2115568165895778706", "date": "29 Oct 2026, 05:15 WIB"}, {"num": "277", "label": "277", "title": "Bitcoin (1M) - MA 20 bulanan (basis BB bulanan) menolak harga di C-Wave 1,272 expanded flat (balasan)", "text": "277. Bitcoin (1M) - MA 20 bulanan (basis BB bulanan) menolak harga di C-Wave 1,272 expanded flat (balasan)\nWaktu posting: 28 Oct 2026, 23:04 WIB\nAnalisa: Balasan. Ia menyarankan menggambar chart bulanan dengan MA 20, yaitu garis basis Bollinger Band bulanan, yang menjadi titik penolakan pada C-Wave 1,272 Expanded Flat. Menurutnya, kembalinya harga ke atas MA mingguan sering menarik posisi long sebelum penurunan berikutnya dimulai, saat MA mingguan itu akan berperan sebagai resistance. Chart bulanan menunjukkan candle ditolak di garis putih (MA 20) yang ditandai X; inset menampilkan chart harian \"Bearish Expanded Flat In a downtrend - Bitcoin\".\nData: BTC 1M O83.588,27 H87.173,15 L79.162,65 C80.449,71, -3.138,12 (-3,75%); garis MA 20 bulanan putih dengan tanda X di candle penolakan; inset harian expanded flat dengan 1,618 (97.646,53) dan 0 (57.724,33).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2115474741393821981\nGambar: /workspace/jthere-dashboard/more4/final/2115474741393821981.jpg", "link": "https://x.com/JTheretohelp1/status/2115474741393821981", "date": "28 Oct 2026, 23:04 WIB"}, {"num": "278", "label": "278", "title": "Bitcoin (Daily) - harga kembali di bawah ribbon MA 20/50, resistance baru di 82K", "text": "278. Bitcoin (Daily) - harga kembali di bawah ribbon MA 20/50, resistance baru di 82K\nWaktu posting: 26 Oct 2026, 22:02 WIB\nAnalisa: Menurutnya harga Bitcoin kembali berada di bawah ribbon MA 20/50, Di- kembali di atas ADX, dan MACD kembali di bawah garis nol. Bounce jangka pendek mungkin terjadi, tetapi resistance baru berada di 82K. Ia juga mencatat bahwa penutupan hari Minggu menghasilkan Gravestone Doji mingguan; pola ini harus dikonfirmasi sebelum dianggap valid, tetapi tetap perlu diperhatikan. Chart harian menunjukkan BTC 80.315,36 berada sedikit di bawah EMA(20) 81.904,97 dan MA(50) 81.819,42, setelah turun dari area 86.000 pada awal Oktober.\nData: BTC 80.315,36 (+228,88, +0,29%); Open 80.086,48, High 80.488,39, Low 79.321,89, Prev Close 80.086,48; EMA(20) 81.904,97; MA(50) 81.819,42; MA(200) 72.995,65; ADX(14) 17,67, +DI 16,26, -DI 24,40; MACD(12,26,9) -409,805, -60,619, -349,186; level teks: resistance 82K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2114734453981364612\nGambar: /workspace/jthere-dashboard/more4/final/2114734453981364612.jpg", "link": "https://x.com/JTheretohelp1/status/2114734453981364612", "date": "26 Oct 2026, 22:02 WIB"}, {"num": "279", "label": "279", "title": "Bitcoin (1W) - Bitcoin tidak akan membuat high baru, tetapi low baru", "text": "279. Bitcoin (1W) - Bitcoin tidak akan membuat high baru, tetapi low baru\nWaktu posting: 25 Oct 2026, 08:47 WIB\nAnalisa: Ia menegaskan Bitcoin tidak akan membuat high baru, melainkan low baru, dan menyebut influencer di X bukan analis teknikal; ia mengklaim telah memanggil setiap puncak dan dasar. Chart mingguan menandai 2017 Top, Bullish Falling Wedge, 2018 Low, -67% Drop ke 2022 Low, 2021 Top, Bearish Rising Wedge, dan \"2025 Top Call at Golden Ratio (Taken from 2018 ->2021 Top -> 2022 Low)\". Kotak kanan atas menunjukkan \".382 Retrace to Weekly GMMA\" dengan panah merah turun, dan inset \"2021 Top Fractal to 2026 Fractal\" menunjukkan pola yang mirip.\nData: BTC 1W O81.078,50 H87.578,50 L80.047,65 C84.133,50, +3.055,00 (+4,61%); level kanan: 1,618 (125.176,53), 1,382 (116.920,65), 0,786 (111.721,85), 0,618 (95.946,81), 0,5 (86.799,76), 0,382 (81.521,14), 0,236 (73.279,40), 0 (56.896,14); Fib kiri 1 (105.287,65), 0,786 (83.090,18), 0,618 (71.069,29), 0,5 (62.622,47), 0,382 (46.770,01), 0,236 (41.451,31), 0 (27.851,34); 0 (15.467,00).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2114171888553402879\nGambar: /workspace/jthere-dashboard/more4/final/2114171888553402879.jpg", "link": "https://x.com/JTheretohelp1/status/2114171888553402879", "date": "25 Oct 2026, 08:47 WIB"}, {"num": "280", "label": "280", "title": "Solana / SOL (Weekly) - \"Sol, yes\": SOL mingguan di bawah cloud dan MA 200 (balasan)", "text": "280. Solana / SOL (Weekly) - \"Sol, yes\": SOL mingguan di bawah cloud dan MA 200 (balasan)\nWaktu posting: 25 Oct 2026, 05:48 WIB\nAnalisa: Balasan singkat kepada @flaviopyxis dan @MatthewHyland_ yang hanya berbunyi \"Sol, yes\" disertai chart. Chart mingguan Solana menunjukkan SOL 101,56 berada di bawah MA(200) 132,71 dan di bawah cloud Ichimoku merah yang lebar, setelah turun dari puncak sekitar 125 pada September. MACD masih di atas garis sinyal tetapi mulai berbalik, dan +DI 22,90 masih berada di atas -DI 19,12.\nData: SOL 101,56 (-2,52, -2,42%); Open 104,08, High 109,11, Low 98,73, Prev Close 104,08; EMA(20) 98,49; MA(50) 97,68; MA(200) 132,71; Ichimoku(9,26,52) 109,03, 92,48, 100,75, 132,71, 101,56; ADX(14) 26,18, +DI 22,90, -DI 19,12; MACD(12,26,9) 4,169, 0,925, 3,244.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2114126942660121066\nGambar: /workspace/jthere-dashboard/more4/final/2114126942660121066.jpg", "link": "https://x.com/JTheretohelp1/status/2114126942660121066", "date": "25 Oct 2026, 05:48 WIB"}, {"num": "281", "label": "281", "title": "S&P 500 vs Emas / SPX/GOLD (1M) - \"sekarang hargai dengan emas\": rasio SPX/Gold bulanan (balasan)", "text": "281. S&P 500 vs Emas / SPX/GOLD (1M) - \"sekarang hargai dengan emas\": rasio SPX/Gold bulanan (balasan)\nWaktu posting: 24 Oct 2026, 02:08 WIB\nAnalisa: Balasan singkat kepada @KobeissiLetter: \"Now price it in gold.\" Chart bulanan rasio SPX/GOLD menunjukkan rasio di sekitar 1,91, mendekati level Fibonacci 0,5 (1,82) setelah turun dari area 2,6 pada 2022, dengan beberapa moving average dan garis tren putus-putus menurun dari puncak 2022.\nData: SPX/GOLD 1,91, +0,00 (+0,25%); Fibonacci 1 (5,56), 0,786 (3,45), 0,618 (2,37), 0,5 (1,82), 0,382 (1,40), 0,236 (1,01), 0 (0,60); SELL 1,91, BUY 1,91.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2113709052869886174\nGambar: /workspace/jthere-dashboard/more4/final/2113709052869886174.jpg", "link": "https://x.com/JTheretohelp1/status/2113709052869886174", "date": "24 Oct 2026, 02:08 WIB"}, {"num": "282", "label": "282", "title": "Bitcoin (Daily) - pasar sedang membentuk puncak, termasuk Bitcoin yang tidak akan ke rekor baru", "text": "282. Bitcoin (Daily) - pasar sedang membentuk puncak, termasuk Bitcoin yang tidak akan ke rekor baru\nWaktu posting: 22 Oct 2026, 21:48 WIB\nAnalisa: Ia menyarankan membaca dua kali posting yang dilampirkan di bawah chart-nya, lalu membacanya lagi. Menurutnya pasar sedang dalam proses membentuk puncak dan pembaca harus bersiap untuk apa yang terjadi berikutnya, termasuk Bitcoin yang menurutnya tidak akan mencapai rekor baru. Chart harian Bitcoin menampilkan serangkaian pola harmonik/gelombang dengan rasio Fibonacci (misalnya 1,704, 1,167, 4,073, 0,683, 4,979) yang menghubungkan swing sejak Mei hingga Oktober; BTC 81.746,98 berada sedikit di bawah EMA(20) 82.612,41 dan di sekitar MA(50) 81.804,09, dengan MACD mendekati garis nol.\nData: BTC 81.746,98 (-2.288,84, -2,72%); Open 84.035,82, High 84.309,56, Low 81.303,43, Prev Close 84.035,82; EMA(20) 82.612,41; MA(50) 81.804,09; Retrace 5,00%; ADX(14) 18,19, +DI 20,26, -DI 20,47; MACD(12,26,9) 80,492, 254,212, -173,720; Full STO %K(14,3) %D(3) 59,40, 51,57; rasio chart antara lain 1,720, 1,090, 4,979, 0,683, 0,777, 2,324, 0,664, 1,175, 0,512, 4,073, 0,267, 1,167, 1,219, 1,704, 0,953, 0,382, 0,686, 1,629, 0,696.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2113281439378690511\nGambar: /workspace/jthere-dashboard/more4/final/2113281439378690511.jpg", "link": "https://x.com/JTheretohelp1/status/2113281439378690511", "date": "22 Oct 2026, 21:48 WIB"}, {"num": "283", "label": "283", "title": "Meta Platforms / META (1W) - rounded top dan distribusi institusional, \"total sell\" (balasan)", "text": "283. Meta Platforms / META (1W) - rounded top dan distribusi institusional, \"total sell\" (balasan)\nWaktu posting: 22 Oct 2026, 10:41 WIB\nAnalisa: Balasan kepada @Barchart. Menurutnya META naik 1% semalam di tengah insider dumping besar dan rounded top; ini total sell dan siapa pun yang membeli di sini perlu diperiksa kewarasannya. Ia menyebutnya distribusi institusional klasik. Chart mingguan menunjukkan kurva biru besar berbentuk rounded top dengan empat panah merah di puncak-puncaknya, garis horizontal di 470,22, dan keterangan \"800 days of Institutional Distribution + No Insider Buying, yet 4.5B in Sells\"; inset skema Rounding Top.\nData: META 697,52, +3,27 (+0,47%); Overnight 706,84; garis bawah 470,22; level 1.000,00, 900,00, 800,00, 640,00, 565,00, 505,00, 455,00.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2113113527741210998\nGambar: /workspace/jthere-dashboard/more4/final/2113113527741210998.jpg", "link": "https://x.com/JTheretohelp1/status/2113113527741210998", "date": "22 Oct 2026, 10:41 WIB"}, {"num": "284", "label": "284", "title": "Strategy / MSTR (1D) - Gravestone Doji di Fib 0,786 dengan fractal Mei-Juni kembar identik, MSTR anjlok separuh (balasan)", "text": "284. Strategy / MSTR (1D) - Gravestone Doji di Fib 0,786 dengan fractal Mei-Juni kembar identik, MSTR anjlok separuh (balasan)\nWaktu posting: 20 Oct 2026, 10:04 WIB\nAnalisa: Balasan kepada @Barchart. Ia menunjuk Gravestone Doji di Fib 0,786, sementara fractal Mei-Juni sebelumnya adalah kembar identik. Sejak kotak kuning itu teridentifikasi, yang juga identik dengan fractal sebelumnya, MSTR anjlok separuh. Menurutnya golden cross tidak berarti apa-apa ketika faktor teknikal lain berteriak lebih rendah. Chart harian membandingkan dua kotak hijau fractal, menandai May 11 dan June 26, penurunan -57%, serta inset pola fraktal di bawah; ada juga meme Doublemint dan gambar kembar sebagai ilustrasi \"identical twins\".\nData: MSTR 1D O153,10 H156,20 L151,70 C151,85, -0,83 (-0,54%); Fibonacci 1 (197,05), 0,786 (172,36), 0,618 (152,37), 0,5 (139,36), 0,382 (125,74), 0,236 (108,90), 0 (81,67); -57%; May 11; June 26.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2112379307075240325\nGambar: /workspace/jthere-dashboard/more4/final/2112379307075240325.jpg", "link": "https://x.com/JTheretohelp1/status/2112379307075240325", "date": "20 Oct 2026, 10:04 WIB"}, {"num": "285", "label": "285", "title": "Bitcoin (Daily) - aliran dana ritel ke ETF Bitcoin melonjak seperti saat puncak Mei, sinyal DMI/ADX bearish berulang (balasan)", "text": "285. Bitcoin (Daily) - aliran dana ritel ke ETF Bitcoin melonjak seperti saat puncak Mei, sinyal DMI/ADX bearish berulang (balasan)\nWaktu posting: 18 Oct 2026, 22:38 WIB\nAnalisa: Balasan yang menolak anggapan bahwa kondisi range saat ini adalah kapitlasi. Dengan sentimen 20:1 bullish di media sosial, menurutnya orang-orang justru kembali bullish dan \"aping in\". Aliran dana ritel ke ETF Bitcoin melonjak sebulan terakhir, mirip dinamika aliran dana saat puncak Mei sebelum Bitcoin anjlok ke 57K. Puncak aliran dana itu penting karena bertepatan persis dengan sinyal bearish pada Directional Movement Index (DMI/ADX) saat itu, dan menurutnya hal yang sama sedang terjadi sekarang. Chart harian menandai dengan lingkaran merah cross bearish DMI pada Mei dan kondisi serupa saat ini, serta area harga yang melemah di kanan chart; BTC 81.098,58 berada di bawah EMA(20) 82.501,41 dan MA(50) 81.392,91.\nData: BTC 81.098,58 (-330,83, -0,41%); Open 81.429,41, High 82.219,31, Low 81.098,58, Prev Close 81.429,41; EMA(20) 82.501,41; MA(50) 81.392,91; MA(200) 83.311,24; ADX(14) 23,03, +DI 18,52, -DI 20,45; MACD(12,26,9) -28,812, 487,291, -516,103; Full STO %K(14,3) %D(3) 22,06, 24,68; lingkaran merah pada Mei dan Oktober.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2111844408500916697\nGambar: /workspace/jthere-dashboard/more4/final/2111844408500916697.jpg", "link": "https://x.com/JTheretohelp1/status/2111844408500916697", "date": "18 Oct 2026, 22:38 WIB"}, {"num": "286", "label": "286", "title": "NVIDIA / NVDA (1W) - blow-off top sudah terjadi dari low Oktober 2022, rail atas channel 26 tahun tercapai (balasan)", "text": "286. NVIDIA / NVDA (1W) - blow-off top sudah terjadi dari low Oktober 2022, rail atas channel 26 tahun tercapai (balasan)\nWaktu posting: 16 Oct 2026, 22:50 WIB\nAnalisa: Balasan kepada NS. Menurutnya, sementara bulls terus bilang blow-off top masih diperlukan, kebanyakan tidak sadar bahwa blow-off top sudah terjadi dari low Oktober 2022. Ada bearish divergence di mana-mana (tidak ditampilkan) bersamaan dengan tercapainya puncak channel multi-tahun. Chart mingguan logaritmik menunjukkan channel harga 26 tahun; NVDA menyentuh rail atas channel dengan tanda peringatan, panah merah turun, garis \"Wave 5 = 2000%\", dan inset \"BLOW OFF TOP!\".\nData: NVDA 1W O228,73 H228,86 L212,85 C217,85, -11,43 (-4,99%); 236,2466 (688.850,92%), 219,90 (2.010,10%); 26 Year Price Channel; Wave 5 = 2000%; koreksi yang ditandai -90%, -84%, -57%, -67%; October 2022 Low; 2000 Dot Com Top; 2002 Bear Market Low.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2111122553259319528\nGambar: /workspace/jthere-dashboard/more4/final/2111122553259319528.jpg", "link": "https://x.com/JTheretohelp1/status/2111122553259319528", "date": "16 Oct 2026, 22:50 WIB"}, {"num": "287", "label": "287", "title": "Strategy / MSTR (1D) - Gravestone Doji di Fib 0,786, Fractal 1 = Fractal 2 (balasan)", "text": "287. Strategy / MSTR (1D) - Gravestone Doji di Fib 0,786, Fractal 1 = Fractal 2 (balasan)\nWaktu posting: 14 Oct 2026, 23:16 WIB\nAnalisa: Balasan yang menyindir seorang tokoh pasar: menurutnya orang itu membuat pemegang sahamnya rugi 99,99% pada puncak besar terakhir dan hanya memakai AI untuk menjebak lebih banyak orang ke Bitcoin sebelum harga turun di bawah cost basis-nya; ia juga menyebut tokoh itu sudah menjual semua saham MSTR-nya. Chart harian MSTR membandingkan Fractal 1 dan Fractal 2 (kotak hijau), menandai \"Gravestone Doji at .786 Fib\" dengan inset skema Gravestone Doji, May 11, June 26, penurunan -57%, dan inset \"Fractal 1 = Fractal 2\".\nData: MSTR 1D O149,76 H152,18 L143,87 C143,96, -8,22 (-5,40%); Fibonacci 1 (197,05), 0,786 (172,44), 0,618 (152,90), 0,5 (139,54), 0,382 (125,97), 0,236 (109,18), 0 (82,04); -57%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2110404303823208936\nGambar: /workspace/jthere-dashboard/more4/final/2110404303823208936.jpg", "link": "https://x.com/JTheretohelp1/status/2110404303823208936", "date": "14 Oct 2026, 23:16 WIB"}, {"num": "288", "label": "288", "title": "Bitcoin (1W) - complex H&S dengan hidden bearish divergence, Bitcoin dan MSTR akan jauh lebih rendah (balasan)", "text": "288. Bitcoin (1W) - complex H&S dengan hidden bearish divergence, Bitcoin dan MSTR akan jauh lebih rendah (balasan)\nWaktu posting: 13 Oct 2026, 09:14 WIB\nAnalisa: Balasan kepada @PEPECHAD42069 dan @saylor. Ia memperingatkan agar tidak terjebak oleh \"charlatan\" yang menurutnya sudah menjual MSTR-nya sementara orang lain mengikutinya seperti pemimpin kultus. Menurutnya Bitcoin dan MSTR akan jauh lebih rendah, dan ini bukan chart bullish. Chart mingguan menunjukkan complex head & shoulders: Left Shoulder 1 dan 2, Double Top = Head of H&S dengan Shooting Star Top 1 dan Top 2, High = Right Shoulder 1, Lower High = Right Shoulder 2, lalu panah merah besar ke bawah. Panel RSI menandai bearish divergence dan hidden bearish divergence dengan higher high; panel stochastic menandai puncak siklus dengan penurunan -30% dan -37% setelah stochastic berbalik.\nData: BTC 1W O83.678,67 H84.257,71 L80.946,80 C82.425,66, -1.253,01 (-1,50%); garis vertikal \"7th Key Top Call 12th Nov '24\"; -30% dan -37% After Stochastic rolled over; support horizontal sekitar 61.000-65.000.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2109829991240483018\nGambar: /workspace/jthere-dashboard/more4/final/2109829991240483018.jpg", "link": "https://x.com/JTheretohelp1/status/2109829991240483018", "date": "13 Oct 2026, 09:14 WIB"}];
const SPRITES: Record<string, Spr> = {"264": {"s": "baru1_a", "x": 0.00142, "y": 0.044437, "w": 0.331439, "h": 0.158525, "ar": 1.39165, "pw": 700, "ph": 503}, "265": {"s": "baru1_a", "x": 0.33428, "y": 0.000945, "w": 0.331439, "h": 0.245509, "ar": 0.89859, "pw": 700, "ph": 779}, "266": {"s": "baru1_a", "x": 0.66714, "y": 0.017964, "w": 0.331439, "h": 0.211472, "ar": 1.04322, "pw": 700, "ph": 671}, "267": {"s": "baru1_a", "x": 0.00142, "y": 0.2474, "w": 0.331439, "h": 0.211472, "ar": 1.04322, "pw": 700, "ph": 671}, "268": {"s": "baru1_a", "x": 0.33428, "y": 0.2474, "w": 0.331439, "h": 0.211472, "ar": 1.04322, "pw": 700, "ph": 671}, "269": {"s": "baru1_a", "x": 0.66714, "y": 0.2474, "w": 0.331439, "h": 0.211472, "ar": 1.04322, "pw": 700, "ph": 671}, "270": {"s": "baru1_a", "x": 0.00142, "y": 0.459817, "w": 0.331439, "h": 0.211472, "ar": 1.04322, "pw": 700, "ph": 671}, "271": {"s": "baru1_a", "x": 0.33428, "y": 0.500473, "w": 0.331439, "h": 0.130161, "ar": 1.69492, "pw": 700, "ph": 413}, "272": {"s": "baru1_a", "x": 0.66714, "y": 0.466751, "w": 0.331439, "h": 0.197605, "ar": 1.11643, "pw": 700, "ph": 627}, "273": {"s": "baru1_a", "x": 0.00142, "y": 0.672234, "w": 0.331439, "h": 0.211472, "ar": 1.04322, "pw": 700, "ph": 671}, "274": {"s": "baru1_a", "x": 0.33428, "y": 0.672234, "w": 0.331439, "h": 0.211472, "ar": 1.04322, "pw": 700, "ph": 671}, "275": {"s": "baru1_a", "x": 0.66714, "y": 0.720769, "w": 0.331439, "h": 0.114403, "ar": 1.92837, "pw": 700, "ph": 363}, "276": {"s": "baru1_a", "x": 0.00142, "y": 0.884652, "w": 0.331439, "h": 0.114403, "ar": 1.92837, "pw": 700, "ph": 363}, "277": {"s": "baru1_b", "x": 0.00142, "y": 0.053202, "w": 0.331439, "h": 0.123009, "ar": 1.92837, "pw": 700, "ph": 363}, "278": {"s": "baru1_b", "x": 0.33428, "y": 0.001017, "w": 0.331439, "h": 0.227381, "ar": 1.04322, "pw": 700, "ph": 671}, "279": {"s": "baru1_b", "x": 0.66714, "y": 0.049814, "w": 0.331439, "h": 0.129448, "ar": 1.83246, "pw": 700, "ph": 382}, "280": {"s": "baru1_b", "x": 0.00142, "y": 0.30532, "w": 0.331439, "h": 0.227381, "ar": 1.04322, "pw": 700, "ph": 671}, "281": {"s": "baru1_b", "x": 0.34517, "y": 0.229414, "w": 0.309659, "h": 0.379532, "ar": 0.58393, "pw": 654, "ph": 1120}, "282": {"s": "baru1_b", "x": 0.66714, "y": 0.287021, "w": 0.331439, "h": 0.263978, "ar": 0.89859, "pw": 700, "ph": 779}, "283": {"s": "baru1_b", "x": 0.00142, "y": 0.692647, "w": 0.331439, "h": 0.099627, "ar": 2.38095, "pw": 700, "ph": 294}, "284": {"s": "baru1_b", "x": 0.33428, "y": 0.680786, "w": 0.331439, "h": 0.123009, "ar": 1.92837, "pw": 700, "ph": 363}, "285": {"s": "baru1_b", "x": 0.66714, "y": 0.609963, "w": 0.331439, "h": 0.264995, "ar": 0.89514, "pw": 700, "ph": 782}, "286": {"s": "baru1_b", "x": 0.00142, "y": 0.875974, "w": 0.331439, "h": 0.123009, "ar": 1.92837, "pw": 700, "ph": 363}, "287": {"s": "baru1_b", "x": 0.33428, "y": 0.875974, "w": 0.331439, "h": 0.123009, "ar": 1.92837, "pw": 700, "ph": 363}, "288": {"s": "baru1_b", "x": 0.66714, "y": 0.875974, "w": 0.331439, "h": 0.123009, "ar": 1.92837, "pw": 700, "ph": 363}};
const SHEETS: Record<string, string> = {"baru1_a": "../assets/8aa62a9b5b5993ff2dccaf01.webp", "baru1_b": "../assets/f4fb5b83401b9fefd6905e75.webp"};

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
