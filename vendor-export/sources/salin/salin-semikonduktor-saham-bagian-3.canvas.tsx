import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Semikonduktor & saham bagian 3";
const SUB = "11 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":true,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "225", "label": "225", "title": "Strategy / MSTR (1D) - MSTR mencapai golden ratio seperti diprediksi", "text": "225. Strategy / MSTR (1D) - MSTR mencapai golden ratio seperti diprediksi\nWaktu posting: 16 Dec 2026, 01:13 WIB\nAnalisa: Update MSTR. Menurutnya, teknisi sejati memperkirakan gerakan pasar sebelum terjadi, dan itulah alasan 7th Key Financial ada. Seperti yang mereka prediksi, MSTR mencapai golden ratio-nya; banyak yang meragukan call ini, tetapi member mereka mendapat keuntungan besar dari short saham ini. Chart membandingkan struktur 2021-2022 (penurunan -64% setelah breakdown) dengan struktur saat ini, yang ditandai panah merah -67% dari area Fib 0,618 (54,95) menuju level yang lebih rendah.\nData: MSTR 57,58 (-2,49%); Fibonacci 0 (646,78), 0,236 (227,38), 0,382 (132,14), 0,5 (85,21), 0,618 (54,95), 0,786 (29,43), 1 (13,28); pengukuran penurunan sebelumnya -119,19 (-90,05%) dan -23,19 (-63,83%); target panah -67% dan -64%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2132901847832646096\nGambar: /workspace/jthere-dashboard/more3/final/2132901847832646096.jpg", "link": "https://x.com/JTheretohelp1/status/2132901847832646096", "date": "16 Dec 2026, 01:13 WIB"}, {"num": "227", "label": "227", "title": "NVIDIA / NVDA (2W) - NVDA terpangkas setengah setelah blow-off top di rail atas channel 26 tahun", "text": "227. NVIDIA / NVDA (2W) - NVDA terpangkas setengah setelah blow-off top di rail atas channel 26 tahun\nWaktu posting: 11 Dec 2026, 00:19 WIB\nAnalisa: Menurutnya tidak mengherankan jika NVDA terpangkas setengah. 7th Key memberi peringatan ke komunitasnya tepat pada minggu kompleks semikonduktor mencapai puncak, dan ia juga membagikan pengingat soal Micron dan NVDA ke follower X. Ia mencatat bahwa bounce yang didorong teknikal sedang terbentuk. Chart 2 minggu menunjukkan channel harga 26 tahun; NVDA menyentuh rail atas channel dengan tanda peringatan \"BLOW OFF TOP!\" dan Wave 5 = 200%. Panel bawah menandai beberapa bearish divergence, termasuk \"LARGEST BEARISH DIVERGENCE IN NVDA HISTORY AS TOP OF RAIL ACQUIRED\".\nData: NVDA 219,34 (+0,48%) pada chart (dibuat 17 Sep 2026); 26 Year Price Channel; Wave 5 = 200% (219,90 / 2.010,10%); pengukuran 236,25 (688.850,92%); koreksi yang ditandai -90%, -84%, -57%, -67%; 2000 Dot Com Top; 2002 Bear Market Low; October 2022 Low.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2131076267948552405\nGambar: /workspace/jthere-dashboard/more3/final/2131076267948552405.jpg", "link": "https://x.com/JTheretohelp1/status/2131076267948552405", "date": "11 Dec 2026, 00:19 WIB"}, {"num": "230", "label": "230", "title": "Strategy / MSTR (1W) - struktur Fibonacci MSTR yang disetujui (balasan)", "text": "230. Strategy / MSTR (1W) - struktur Fibonacci MSTR yang disetujui (balasan)\nWaktu posting: 9 Dec 2026, 00:24 WIB\nAnalisa: Balasan kepada @NorthstarCharts: \"Looks good to me\", disertai salam. Chart mingguan MSTR membandingkan struktur 2021-2022 (inset, penurunan -64%) dengan struktur saat ini: setelah breakdown dari area puncak, panah merah menandai potensi penurunan -67% dari Fib 0,618 (64,91) menuju level yang lebih rendah.\nData: MSTR 61,59 (-4,36%); Fibonacci 0 (649,00), 0,236 (227,89), 0,382 (132,28), 0,5 (85,22), 0,618 (64,91), 0,786 (29,36), 1 (13,23); pengukuran -494,83 (-90,05%) dan -119,19 (-90,05%); target panah -67% dan -64%.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2130352921627803792\nGambar: /workspace/jthere-dashboard/more3/final/2130352921627803792.jpg", "link": "https://x.com/JTheretohelp1/status/2130352921627803792", "date": "9 Dec 2026, 00:24 WIB"}, {"num": "233", "label": "233", "title": "Strategy / MSTR (1W) - MSTR di $66, lebih dari $100 di bawah harga saat peringatannya", "text": "233. Strategy / MSTR (1W) - MSTR di $66, lebih dari $100 di bawah harga saat peringatannya\nWaktu posting: 4 Dec 2026, 22:19 WIB\nAnalisa: Update MSTR. Saat ia membagikan peringatannya, aset ini diperdagangkan lebih dari $100 di atas harga hari itu, $66. Ia senang jika pembaca mengikuti peringatan itu dan terhindar dari saran pihak yang mendorong membeli saat itu. Chart mingguan membandingkan struktur 2021-2022 (inset, -64%) dengan struktur saat ini, dengan panah merah -67% ke bawah dari area Fib 0,618.\nData: MSTR 66,57 (-18,44%); harga saat peringatan lebih dari $100 di atas $66; Fibonacci 0 (636,42), 0,236 (223,89), 0,382 (130,40), 0,5 (84,24), 0,618 (54,42), 0,786 (29,22), 1 (13,23); target panah -67% dan -64%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2128871838008668307\nGambar: /workspace/jthere-dashboard/more3/final/2128871838008668307.jpg", "link": "https://x.com/JTheretohelp1/status/2128871838008668307", "date": "4 Dec 2026, 22:19 WIB"}, {"num": "235", "label": "235", "title": "Philadelphia Semiconductor Index / SOX (1D) - ini SOX, blow-off top sudah terjadi musim panas lalu (balasan)", "text": "235. Philadelphia Semiconductor Index / SOX (1D) - ini SOX, blow-off top sudah terjadi musim panas lalu (balasan)\nWaktu posting: 28 Nov 2026, 15:36 WIB\nAnalisa: Balasan kepada @WarrenPies dan @3F_Research. Menurutnya ini SOX, dan pasar tidak akan menuju blow-off top karena blow-off top itu sudah terjadi musim panas lalu. Chart harian SOX membandingkan pergerakan sekarang dengan periode 1998-2002 indeks semikonduktor Philadelphia. Anotasi menandai \"+335% Blow off top From Liberation Day Lows / Top Call by 7th Key Financial\", kotak \"You are here\" di awal penurunan, \"Start of Blow off top - October 1998\", \"April 2025 - Liberation Day Lows\", dan \"October 2002 (Bottom Of Bear Market)\" dengan -84%. Teks di chart berisi paralel dengan 1998-2002 dan imbauan agar bulls meredam antusiasme mereka.\nData: SOX 9.588,05 (+1.179,46, +14,02%); +335% blow off top; -84% menuju bottom Oktober 2002; April 2025 Liberation Day Lows.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2126596150023332062\nGambar: /workspace/jthere-dashboard/more3/final/2126596150023332062.jpg", "link": "https://x.com/JTheretohelp1/status/2126596150023332062", "date": "28 Nov 2026, 15:36 WIB"}, {"num": "236", "label": "236", "title": "NVIDIA / NVDA (1M, MACD) - masalahnya ada di MACD bulanan (balasan)", "text": "236. NVIDIA / NVDA (1M, MACD) - masalahnya ada di MACD bulanan (balasan)\nWaktu posting: 28 Nov 2026, 00:35 WIB\nAnalisa: Balasan kepada @TheLongInvest yang menulis tentang $NVDA \"I don't see what the issue is here\". Jawabannya: \"Here is the issue, Monthly MACD\". Chart hanya menampilkan panel MACD bulanan: garis MACD dan sinyal sudah berbalik turun dari puncak, dan histogram berubah menjadi batang merah yang dalam di sisi kanan, tanda momentum bulanan melemah.\nData: Panel MACD bulanan NVDA; histogram merah terbaru sekitar -4; garis MACD sekitar 23 dan menurun. Ticker tidak tertulis di chart maupun teks balasan; diketahui dari posting yang dibalas ($NVDA).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2126369458574991802\nGambar: /workspace/jthere-dashboard/more3/final/2126369458574991802.jpg", "link": "https://x.com/JTheretohelp1/status/2126369458574991802", "date": "28 Nov 2026, 00:35 WIB"}, {"num": "237", "label": "237", "title": "Strategy / MSTR (1D) - MSTR turun 30% lagi sejak 12 Nov, apakah Fib 0,618 bertahan?", "text": "237. Strategy / MSTR (1D) - MSTR turun 30% lagi sejak 12 Nov, apakah Fib 0,618 bertahan?\nWaktu posting: 25 Nov 2026, 02:42 WIB\nAnalisa: Update MSTR. Ia memantau ini dengan saksama; MSTR turun 30% lagi sejak 12 Nov. Mungkin ada beberapa bounce sementara (sebagian cukup besar), tetapi yang mengikuti analisanya dan short lewat MSTZ sedang untung besar: sebagian member naik lebih dari 250% di ETF dan hingga 700% dengan opsi. Yang mengikuti peringatan dan keluar di harga lebih tinggi patut diberi selamat. Untuk sisanya, tinggal dilihat apakah level Fib 0,618 benar-benar bertahan. Chart harian membandingkan struktur 2021-2022 (-64%) dengan struktur sekarang, dengan panah merah -67% dari area Fib 0,618.\nData: MSTR 78,63 (-6,84%); turun 30% lagi sejak 12 Nov; Fibonacci 0 (636,42), 0,236 (223,89), 0,382 (130,40), 0,5 (84,24), 0,618 (64,42), 0,786 (29,22), 1 (13,23); target panah -67% dan -64%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2125314109520437694\nGambar: /workspace/jthere-dashboard/more3/final/2125314109520437694.jpg", "link": "https://x.com/JTheretohelp1/status/2125314109520437694", "date": "25 Nov 2026, 02:42 WIB"}, {"num": "241", "label": "241", "title": "Strategy / MSTR (1W) - peringatan MSTR sebulan lalu terbukti, MSTR kini di bawah $100", "text": "241. Strategy / MSTR (1W) - peringatan MSTR sebulan lalu terbukti, MSTR kini di bawah $100\nWaktu posting: 17 Nov 2026, 23:26 WIB\nAnalisa: Ia sudah memperingatkan soal MSTR lebih dari sebulan lalu. Sekali lagi, banyak influencer gagal mengenali sinyal bearish di chart Strategy dan justru menyesatkan follower mereka. Dengan MSTR kini diperdagangkan di bawah $100, para influencer itu tetap untung dengan mengorbankan orang yang mempercayai arahan mereka. Chart mingguan membandingkan struktur 2021-2022 (-64%) dengan struktur sekarang; harga baru menembus ke bawah Fib 0,5, dan panah merah menandai potensi -67% dari area Fib 0,618.\nData: MSTR 98,83 (-11,46%), di bawah $100; Fibonacci 0 (636,42), 0,236 (223,89), 0,382 (130,40), 0,5 (84,24), 0,618 (64,42), 0,786 (29,22), 1 (13,23); target panah -67% dan -64%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2122728205303845152\nGambar: /workspace/jthere-dashboard/more3/final/2122728205303845152.jpg", "link": "https://x.com/JTheretohelp1/status/2122728205303845152", "date": "17 Nov 2026, 23:26 WIB"}, {"num": "242", "label": "242", "title": "NVIDIA / NVDA (1M) - setelah impuls 5 gelombang di rail channel 25 tahun dan MACD bear cross, NVDA bisa jauh lebih rendah (balasan)", "text": "242. NVIDIA / NVDA (1M) - setelah impuls 5 gelombang di rail channel 25 tahun dan MACD bear cross, NVDA bisa jauh lebih rendah (balasan)\nWaktu posting: 17 Nov 2026, 06:29 WIB\nAnalisa: Balasan kepada @patientinvestor. Menurutnya, mereka yang long setelah impuls 5 gelombang, apalagi setelah harga menyentuh rail atas channel harga 25 tahun dan memicu MACD bear cross, kemungkinan akan melihat NVDA turun jauh lebih rendah selama setahun ke depan. Selain itu (tidak ditampilkan), setiap bearish divergence RSI 2 minggu menghasilkan drawdown lebih dari 50% pada NVDA, setiap kali, dan baru saja terjadi divergence RSI terbesar dalam sejarah saham ini. Chart bulanan menunjukkan channel harga 26 tahun dengan NVDA di rail atas, gelombang I-V, Wave 5 = 200%, tanda \"BLOW OFF TOP!\", koreksi sebelumnya -90%, -84%, -57%, -67%, dan panel MACD bulanan dengan \"Monthly MACD bear Cross\".\nData: NVDA 156,14 (-23,70%); 26 Year Price Channel; pengukuran 236,25 (688.850,92%) dan 219,90 (2.010,10%); Wave 5 = 200%; Post 155,61; drawdown >50% setelah setiap divergence RSI 2 minggu (teks).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2122472125990638001\nGambar: /workspace/jthere-dashboard/more3/final/2122472125990638001.jpg", "link": "https://x.com/JTheretohelp1/status/2122472125990638001", "date": "17 Nov 2026, 06:29 WIB"}, {"num": "249", "label": "249", "title": "NVIDIA / NVDA (2W) - kekhawatiran NVDA dua bulan lalu terbukti, dari $220 ke $168", "text": "249. NVIDIA / NVDA (2W) - kekhawatiran NVDA dua bulan lalu terbukti, dari $220 ke $168\nWaktu posting: 11 Nov 2026, 06:35 WIB\nAnalisa: Sekitar dua bulan lalu ia menyoroti potensi kekhawatiran soal NVDA berdasarkan analisa teknikal. Pelaku pasar sering mengaitkan pergerakan harga dengan berita, tetapi chart biasanya menunjukkan perubahan itu jauh lebih awal. Saat chart berbicara, kita wajib mendengarkan. Harga NVDA saat diposting $220, harga penutupan hari itu $168. Chart 2 minggu (dibuat 17 Sep 2026) menunjukkan channel harga 26 tahun dengan NVDA di rail atas, tanda \"BLOW OFF TOP!\", Wave 5 = 200%, dan panel bawah dengan beberapa bearish divergence, termasuk yang terbesar dalam sejarah NVDA saat rail atas tercapai.\nData: NVDA saat diposting $220; penutupan $168; NVDA 219,34 (+0,48%) pada chart; 26 Year Price Channel; Wave 5 = 200%; koreksi -90%, -84%, -67%, -57%; October 2022 Low; 2000 Dot Com Top.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2120299275699577152\nGambar: /workspace/jthere-dashboard/more3/final/2120299275699577152.jpg", "link": "https://x.com/JTheretohelp1/status/2120299275699577152", "date": "11 Nov 2026, 06:35 WIB"}, {"num": "250", "label": "250", "title": "VanEck Semiconductor ETF / SMH (1D) - update semikonduktor, pengukuran retrace ABC tercapai", "text": "250. VanEck Semiconductor ETF / SMH (1D) - update semikonduktor, pengukuran retrace ABC tercapai\nWaktu posting: 5 Nov 2026, 21:43 WIB\nAnalisa: Update semikonduktor. Ia mengingatkan ada batasan pada arahan yang bisa ia berikan lewat media sosial, dan berterima kasih kepada mereka yang memperhatikan peringatan ini serta yang mendaftar Key Report gratis. Chart harian SMH menampilkan hitungan gelombang Elliott (I-V lalu (A)(B)(C) dan (1)-(5)), zona \"Measurement for an ABC retrace acquired\" di area puncak (C), garis MA Ribbon, dan proyeksi merah turun untuk gelombang (4) dan (5) dari III.\nData: SMH 477,83 (-26,44, -5,24%); MA Ribbon (SMA 20, 50, 100, 200) 545,41, 568,42, 575,68, 521,60; Fibonacci 1 (640,76), 0,786 (617,20), 0,236 (500,57); +19% dua kali.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2118353486215516434\nGambar: /workspace/jthere-dashboard/more3/final/2118353486215516434.jpg", "link": "https://x.com/JTheretohelp1/status/2118353486215516434", "date": "5 Nov 2026, 21:43 WIB"}];
const SPRITES: Record<string, Spr> = {"225": {"s": "saham3", "x": 0.00142, "y": 0.002045, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}, "227": {"s": "saham3", "x": 0.33428, "y": 0.002045, "w": 0.331439, "h": 0.232447, "ar": 2.05279, "pw": 700, "ph": 341}, "230": {"s": "saham3", "x": 0.66714, "y": 0.002045, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}, "233": {"s": "saham3", "x": 0.00142, "y": 0.251534, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}, "235": {"s": "saham3", "x": 0.33428, "y": 0.251534, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}, "236": {"s": "saham3", "x": 0.66714, "y": 0.251534, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}, "237": {"s": "saham3", "x": 0.00142, "y": 0.501022, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}, "241": {"s": "saham3", "x": 0.33428, "y": 0.501022, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}, "242": {"s": "saham3", "x": 0.66714, "y": 0.501022, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}, "249": {"s": "saham3", "x": 0.00142, "y": 0.750511, "w": 0.331439, "h": 0.232447, "ar": 2.05279, "pw": 700, "ph": 341}, "250": {"s": "saham3", "x": 0.33428, "y": 0.750511, "w": 0.331439, "h": 0.247444, "ar": 1.92837, "pw": 700, "ph": 363}};
const SHEETS: Record<string, string> = {"saham3": "../assets/10848d100ec2808ddbe9c1fe.webp"};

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
