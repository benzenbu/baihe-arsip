import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2";
const SUB = "21 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":true,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "124", "label": "124", "title": "KOSPI (Monthly) - RSI 83 setara puncak 2007, mendekati resistance rail utama", "text": "124. KOSPI (Monthly) - RSI 83 setara puncak 2007, mendekati resistance rail utama\nWaktu posting: 18 Jan 2026, 22:41 WIB\nAnalisa: RSI KOSPI di 83 setara puncak 2007 sebelum indeks terpangkas setengah. Ini terjadi saat mendekati MAJOR resistance rail, harga kurang dari 2% dari menyentuhnya, dan mendekati ekstensi Fib 4,236 penuh dari leg terakhir. Sebelumnya rail ini diikuti penurunan -76% dan -55%.\nData: KOSPI 4.840,74 (+43,19 / +0,90%). Rail atas sekitar 5.000-6.000.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2012913216079224962", "link": "https://x.com/JTheretohelp1/status/2012913216079224962", "date": "18 Jan 2026, 22:41 WIB"}, {"num": "127", "label": "127", "title": "US Dollar Index (Monthly) - Bottom broadening wedge, uji channel multi-tahun", "text": "127. US Dollar Index (Monthly) - Bottom broadening wedge, uji channel multi-tahun\nWaktu posting: 15 Sep 2026, 01:28 WIB\nAnalisa: Penulis sama-sama bullish dollar sejak low-nya. Bottom broadening wedge dengan uji channel harga multi-tahun, ditambah semua orang bearish: setup sempurna untuk rally contrarian. Inset menunjukkan skema Bottom Broadening Wedge.\nData: DXY 99,423 (+0,33%). Support channel sekitar 96-98; resistance sekitar 100,5-104.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2099565918800040246", "link": "https://x.com/JTheretohelp1/status/2099565918800040246", "date": "15 Sep 2026, 01:28 WIB"}, {"num": "128", "label": "128", "title": "USD/JPY (Daily) - Analog intervensi April memproyeksikan kenaikan", "text": "128. USD/JPY (Daily) - Analog intervensi April memproyeksikan kenaikan\nWaktu posting: 4 Agu 2026, 20:59 WIB\nAnalisa: Perbandingan intervensi USDJPY saat ini dengan intervensi April. Bila mengikuti jalur serupa, USDJPY menuju lebih tinggi (\"They're going to need a bigger bazooka\"). Proyeksi naik dari sekitar 160 ke sekitar 165 pada akhir September. Sumber: Goldman Sachs.\nData: USDJPY aktual sekitar 160 setelah intervensi 30 Jul; proyeksi sekitar 165 pada akhir September 2026.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2084640496874385481", "link": "https://x.com/JTheretohelp1/status/2084640496874385481", "date": "4 Agu 2026, 20:59 WIB"}, {"num": "130", "label": "130", "title": "US Dollar Index (Weekly) - GMMA berbalik & broadening wedge, bottom DXY = top Bitcoin", "text": "130. US Dollar Index (Weekly) - GMMA berbalik & broadening wedge, bottom DXY = top Bitcoin\nWaktu posting: 24 Sep 2026, 07:04 WIB\nAnalisa: DXY akan terus mengejutkan banyak orang. GMMA mingguan berbalik dan reversal broadening wedge sedang berlangsung, yang akan menjadi masalah bagi bull Bitcoin. Lingkaran menandai bottom DXY yang bertepatan dengan top Bitcoin; inset menunjukkan skema Bottom Broadening Wedge di channel harga multi-tahun.\nData: DXY 101,121 (+0,01%). Channel multi-tahun sekitar 93-99 (bawah) dan 106-114 (atas); garis tren oranye di sekitar 104-106.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2102911972295532856", "link": "https://x.com/JTheretohelp1/status/2102911972295532856", "date": "24 Sep 2026, 07:04 WIB"}, {"num": "132", "label": "132", "title": "VIX (Daily) - Reset ke MA200, potensi hammer harian", "text": "132. VIX (Daily) - Reset ke MA200, potensi hammer harian\nWaktu posting: 15 Apr 2026, 00:01 WIB\nAnalisa: Saat pelaku pasar full bull, VIX sudah sepenuhnya reset dan kini bertumpu di MA200, dengan potensi candle hammer harian. Bisa jadi tidak berarti, bisa jadi berarti.\nData: Last 18,40; EMA(20) 22,96; MA(50) 22,43; MA(200) 18,17. MACD -0,992.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2044098635860775329", "link": "https://x.com/JTheretohelp1/status/2044098635860775329", "date": "15 Apr 2026, 00:01 WIB"}, {"num": "162", "label": "162", "title": "DXY / Indeks Dollar AS (1M) - bertahan di channel, ancaman tembus GMMA bulanan (balasan)", "text": "162. DXY / Indeks Dollar AS (1M) - bertahan di channel, ancaman tembus GMMA bulanan (balasan)\nWaktu posting: 24 Jun 2026, 22:09 WIB\nAnalisa: DXY bertahan di channel harga jangka panjang dan mengancam menembus pita GMMA bulanan (garis merah). Ini terjadi bersamaan dengan bull cross MACD bulanan (tidak ditampilkan). Berdasarkan struktur bottom broadening wedge, menurutnya harga akan naik lebih tinggi.\nData: DXY 101,659 (+2,75%).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2069800049752555583\nGambar: /workspace/jthere-dashboard/more/final/2069800049752555583.jpg", "link": "https://x.com/JTheretohelp1/status/2069800049752555583", "date": "24 Jun 2026, 22:09 WIB"}, {"num": "165", "label": "165", "title": "DBA / ETF pertanian (1M) - kesulitan di Fib 0,5 dengan RSI bearish divergence (balasan)", "text": "165. DBA / ETF pertanian (1M) - kesulitan di Fib 0,5 dengan RSI bearish divergence (balasan)\nWaktu posting: 2 Jun 2026, 04:30 WIB\nAnalisa: DBA juga terlihat kesulitan di Fib 0,5 yang krusial, disertai bearish divergence RSI. Ia menyukai komoditas termasuk pertanian dalam jangka panjang, tetapi jangka pendek chart lawan bicaranya jelas menunjukkan kelemahan.\nData: DBA 27,24 (-0,04%); Post 27,27; Fib 0,5 (28,40); 0,618 (31,99); 0,382 (24,81); 0,786 (37,10); 0,236 (20,37); 1 (43,61).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2061561133694128454\nGambar: /workspace/jthere-dashboard/more/final/2061561133694128454.jpg", "link": "https://x.com/JTheretohelp1/status/2061561133694128454", "date": "2 Jun 2026, 04:30 WIB"}, {"num": "180", "label": "180", "title": "XLF / sektor keuangan (1W) - rising wedge jebol, RSI divergen (balasan)", "text": "180. XLF / sektor keuangan (1W) - rising wedge jebol, RSI divergen (balasan)\nWaktu posting: 18 Feb 2026, 07:26 WIB\nAnalisa: XLF membentuk rising wedge lalu jebol ke bawah (ditandai \"Whoops\"), ditambah divergensi bearish RSI terhadap harga. Ini mengonfirmasi pandangan Peter Brandt. Disertai skema rising wedge bearish.\nData: XLF 52,19 (+1,06%); harga di chart 52,20; level horizontal sekitar 52.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2023917120644419796\nGambar: /workspace/jthere-dashboard/more/final/2023917120644419796.jpg", "link": "https://x.com/JTheretohelp1/status/2023917120644419796", "date": "18 Feb 2026, 07:26 WIB"}, {"num": "181", "label": "181", "title": "Nikkei 225 (1W) - potensi right-angled broadening top (balasan)", "text": "181. Nikkei 225 (1W) - potensi right-angled broadening top (balasan)\nWaktu posting: 17 Feb 2026, 10:51 WIB\nAnalisa: Nikkei membentuk potensi right-angled broadening top (titik A-B-C-D) dengan alas datar sekitar 30.000. Reaksi dari rail atas cukup kuat dan ditandai panah turun. Jika breakout ke atas, bullish; jika gagal, risk off.\nData: Nikkei 56.191,50 (-0,96%); alas datar broadening sekitar 30.000.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2023606228560318821\nGambar: /workspace/jthere-dashboard/more/final/2023606228560318821.jpg", "link": "https://x.com/JTheretohelp1/status/2023606228560318821", "date": "17 Feb 2026, 10:51 WIB"}, {"num": "183", "label": "183", "title": "Nikkei 225 (1W) - right-angled broadening dengan Fib di bawah 58K (balasan)", "text": "183. Nikkei 225 (1W) - right-angled broadening dengan Fib di bawah 58K (balasan)\nWaktu posting: 13 Feb 2026, 09:58 WIB\nAnalisa: Nikkei membentuk right-angled broadening (A-B-C) dengan garis tren naik oranye, dan sudah mencapai pengukuran Fib tepat di bawah 58K di rail atas (panah merah turun). RSI mingguan (tidak ditampilkan) juga divergensi bearish, jadi Nikkei mungkin segera ikut turun.\nData: Nikkei 57.228,7 (+0,49%); Fib 1 = 57.827,0; 0,786 = 51.898,8; 0,618 = 47.244,9; 0,5 = 43.976,1; 0,382 = 40.707,3; 0,236 = 36.662,8; 0 = 30.129,4.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2022143262228963708\nGambar: /workspace/jthere-dashboard/more/final/2022143262228963708.jpg", "link": "https://x.com/JTheretohelp1/status/2022143262228963708", "date": "13 Feb 2026, 09:58 WIB"}, {"num": "184", "label": "184", "title": "XLK / sektor teknologi (1W) - pengukuran Fib di puncak channel (balasan)", "text": "184. XLK / sektor teknologi (1W) - pengukuran Fib di puncak channel (balasan)\nWaktu posting: 11 Feb 2026, 09:49 WIB\nAnalisa: XLK (skala log) sudah mencapai pengukuran Fib di puncak channel harga penting yang berlaku sejak 2007. Valuasi komponennya di level ekstrem. Menurutnya, puncak biasanya muncul tepat setelah A/D mencetak high baru.\nData: XLK 142,55 (-0,56%); Fib 1 = 151,25; 0,786 = 137,34; 0,618 = 126,42; 0,382 = 111,08; 0,236 = 101,59; 0 = 86,25.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2021416242398233107\nGambar: /workspace/jthere-dashboard/more/final/2021416242398233107.jpg", "link": "https://x.com/JTheretohelp1/status/2021416242398233107", "date": "11 Feb 2026, 09:49 WIB"}, {"num": "189", "label": "189", "title": "XLE / sektor energi (1M) - MACD bulanan bull cross, tertahan Fib (balasan)", "text": "189. XLE / sektor energi (1M) - MACD bulanan bull cross, tertahan Fib (balasan)\nWaktu posting: 1 Feb 2026, 08:52 WIB\nAnalisa: MACD bulanan XLE membentuk bull cross. Di sisi harga, XLE berada di bawah garis leher pola dan panah merah menunjuk area Fib 0,382-0,5 sebagai resistance. Ada juga pola A-B-C dengan wick deviation di dasar 2020.\nData: XLE 51,05 (+1,07%); Fib 1 = 72,51; 0,786 = 64,95; 0,618 = 59,01; 0,5 = 54,84; 0,382 = 50,66; 0,236 = 45,50; 0 = 39,46.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2017778100944191986\nGambar: /workspace/jthere-dashboard/more/final/2017778100944191986.jpg", "link": "https://x.com/JTheretohelp1/status/2017778100944191986", "date": "1 Feb 2026, 08:52 WIB"}, {"num": "191", "label": "191", "title": "DXY / Indeks Dollar AS - mendekati garis tren naik jangka panjang", "text": "191. DXY / Indeks Dollar AS - mendekati garis tren naik jangka panjang\nWaktu posting: 30 Jan 2026, 20:50 WIB\nAnalisa: DXY turun mendekati garis tren naik jangka panjang yang dimulai sekitar 2021. Puncak 2022 dan titik terendah baru-baru ini ditandai kotak hijau. Menurutnya, dollar yang paling dibenci sedang memberi sinyal.\nData: DXY 96,604; garis tren naik di sekitar 96-97.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2017233958086324644\nGambar: /workspace/jthere-dashboard/more/final/2017233958086324644.jpg", "link": "https://x.com/JTheretohelp1/status/2017233958086324644", "date": "30 Jan 2026, 20:50 WIB"}, {"num": "197", "label": "197", "title": "Yield obligasi Jepang 30 tahun - breakout dari garis tren", "text": "197. Yield obligasi Jepang 30 tahun - breakout dari garis tren\nWaktu posting: 21 Jan 2026, 06:01 WIB\nAnalisa: Yield JGB 30 tahun melonjak tajam menembus garis tren naik dan resistance horizontal (kotak hijau). Menurutnya pasar obligasi Jepang sedang kacau, dan AS tidak akan kebal.\nData: Yield JGB 30 tahun 3,850%; resistance horizontal sekitar 3,50%.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2013748726301385066\nGambar: /workspace/jthere-dashboard/more/final/2013748726301385066.jpg", "link": "https://x.com/JTheretohelp1/status/2013748726301385066", "date": "21 Jan 2026, 06:01 WIB"}, {"num": "201", "label": "201", "title": "DXY / Indeks Dollar AS (4W) - bertahan di channel, sinyal pembalikan", "text": "201. DXY / Indeks Dollar AS (4W) - bertahan di channel, sinyal pembalikan\nWaktu posting: 10 Jan 2026, 12:03 WIB\nAnalisa: DXY bergerak dalam channel harga naik jangka panjang. Oval menandai titik-titik saat Bitcoin mencapai puncak (Mei 2011, Nov 2013, Jan 2017, Nov 2021). DXY baru memantul dari rail bawah. Fund manager paling bearish dalam beberapa dekade, short interest tinggi, tren jangka panjang bertahan, dan inverted hammer 2 bulanan sudah terkonfirmasi.\nData: DXY 99,137 (+0,30%).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2009853487819980960\nGambar: /workspace/jthere-dashboard/more/final/2009853487819980960.jpg", "link": "https://x.com/JTheretohelp1/status/2009853487819980960", "date": "10 Jan 2026, 12:03 WIB"}, {"num": "203", "label": "203", "title": "US 10-Year Yield - Inverse H&S di garis leher 4,20", "text": "203. US 10-Year Yield - Inverse H&S di garis leher 4,20\nWaktu posting: 9 Jan 2026, 09:08 WIB\nAnalisa: Meme \"money printer goes brrr\" dan pemangkasan suku bunga yang dianggap bullish sebenarnya tidak bullish (lihat era Dot com/GFC). Kebijakan fiskal/moneter yang sembrono dan \"can kicking\" akan membuat pasar obligasi ambruk, dan saat itu terjadi pasar saham ikut terbawa. Chart menunjukkan yield US 10 tahun membentuk pola inverse head & shoulders (S-H-S) di bawah garis leher horizontal sekitar 4,20, dengan garis tren turun dari puncak 2024 yang baru saja ditembus ke atas.\nData: Last 4,1541; garis leher sekitar 4,20; puncak yield sekitar 4,80 di akhir 2024; dasar head sekitar 3,87. Sumber: LSEG.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2009447032327676040\nGambar: /workspace/jthere-dashboard/more/final/2009447032327676040.jpg", "link": "https://x.com/JTheretohelp1/status/2009447032327676040", "date": "9 Jan 2026, 09:08 WIB"}, {"num": "209", "label": "209", "title": "Yield Obligasi Jepang 10 Tahun (Daily) - Menguji level 2%", "text": "209. Yield Obligasi Jepang 10 Tahun (Daily) - Menguji level 2%\nWaktu posting: 19 Des 2025, 11:12 WIB\nAnalisa: \"Nothing to see here, please move along...\" dengan tanda peringatan. Yield JGB 10 tahun terus naik dan menguji garis horizontal 2%, sementara oscillator stochastic di panel bawah berbalik turun dari area jenuh beli.\nData: Last 1,982%; level yang disorot 2,000%.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2001868111449100571\nGambar: /workspace/jthere-dashboard/more/final/2001868111449100571.jpg", "link": "https://x.com/JTheretohelp1/status/2001868111449100571", "date": "19 Des 2025, 11:12 WIB"}, {"num": "213", "label": "213", "title": "Hang Seng Futures (Monthly) - Distribution dome (balasan)", "text": "213. Hang Seng Futures (Monthly) - Distribution dome (balasan)\nWaktu posting: 10 Des 2025, 12:20 WIB\nAnalisa: \"Distribution in play\". Chart bulanan Hang Seng Index Futures menampilkan kubah distribusi besar sejak 1988, dengan beberapa puncak ditandai panah merah, dan harga terakhir berada di sisi kanan kubah dengan panah oranye menunjuk turun.\nData: Last 25.350.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/1998623822799581658\nGambar: /workspace/jthere-dashboard/more/final/1998623822799581658.jpg", "link": "https://x.com/JTheretohelp1/status/1998623822799581658", "date": "10 Des 2025, 12:20 WIB"}, {"num": "222", "label": "222", "title": "DXY Dollar Index - Kembali di atas MA200 (balasan)", "text": "222. DXY Dollar Index - Kembali di atas MA200 (balasan)\nWaktu posting: 22 Nov 2025, 06:20 WIB\nAnalisa: \"You sure about that???\" DXY kini kembali di atas MA200-nya, ditandai kotak hijau di titik tembus.\nData: Last 100,187; MA200 melengkung turun di sekitar 100. Sumber: LSEG.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/1992010272970866938\nGambar: /workspace/jthere-dashboard/more/final/1992010272970866938.jpg", "link": "https://x.com/JTheretohelp1/status/1992010272970866938", "date": "22 Nov 2025, 06:20 WIB"}, {"num": "258", "label": "258", "title": "VIX (12h) - VIX membentuk pola dasar membulat", "text": "258. VIX (12h) - VIX membentuk pola dasar membulat\nWaktu posting: 29 Oct 2025, 08:32 WIB\nAnalisa: Posting hanya bertuliskan \"VIX\". Chart 12 jam VIX menampilkan pola dasar membulat (rounding bottom) yang digambar dengan kurva putih dari sekitar Maret/April hingga Oktober 2025, garis horizontal leher di sekitar 19,47, dan lonjakan VIX yang menembus garis itu di sisi kanan. MA Ribbon 20/50/100/200 juga ditampilkan.\nData: VIX 16,10 (+0,30, +1,90%); garis horizontal 19,47; MA Ribbon (EMA 20, SMA 50, SMA 100, SMA 200).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/1983346074820718657\nGambar: /workspace/jthere-dashboard/more3/final/1983346074820718657.jpg", "link": "https://x.com/JTheretohelp1/status/1983346074820718657", "date": "29 Oct 2025, 08:32 WIB"}, {"num": "259", "label": "259", "title": "USD/JPY (1W) - hidden bearish divergence pada pasangan mata uang", "text": "259. USD/JPY (1W) - hidden bearish divergence pada pasangan mata uang\nWaktu posting: 28 Oct 2025, 22:48 WIB\nAnalisa: Menurutnya sebaiknya memperhatikan pasangan mata uang, terutama yang berdampak besar pada aset berisiko. Chart mingguan USD/JPY menunjukkan harga membentuk lower high setelah \"6100 Top on S&P\", sementara oscillator membentuk higher high, yaitu hidden bearish divergence. Ada inset skema hidden bearish divergence.\nData: USD/JPY 151,90 (-0,64%); garis horizontal 154,80; 6100 Top on S&P; oscillator sekitar 64.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1983199272599441610\nGambar: /workspace/jthere-dashboard/more3/final/1983199272599441610.jpg", "link": "https://x.com/JTheretohelp1/status/1983199272599441610", "date": "28 Oct 2025, 22:48 WIB"}];
const SPRITES: Record<string, Spr> = {"124": {"s": "makro2_a", "x": 0.00142, "y": 0.001029, "w": 0.331439, "h": 0.104595, "ar": 2.29508, "pw": 700, "ph": 305}, "127": {"s": "makro2_a", "x": 0.33428, "y": 0.001029, "w": 0.331439, "h": 0.240055, "ar": 1.0, "pw": 700, "ph": 700}, "128": {"s": "makro2_a", "x": 0.66714, "y": 0.001029, "w": 0.331439, "h": 0.115912, "ar": 2.07101, "pw": 700, "ph": 338}, "130": {"s": "makro2_a", "x": 0.00142, "y": 0.242112, "w": 0.331439, "h": 0.111797, "ar": 2.14724, "pw": 700, "ph": 326}, "132": {"s": "makro2_a", "x": 0.33428, "y": 0.242112, "w": 0.331439, "h": 0.198217, "ar": 1.21107, "pw": 700, "ph": 578}, "162": {"s": "makro2_a", "x": 0.66714, "y": 0.242112, "w": 0.331439, "h": 0.124486, "ar": 1.92837, "pw": 700, "ph": 363}, "165": {"s": "makro2_a", "x": 0.00142, "y": 0.441358, "w": 0.331439, "h": 0.124486, "ar": 1.92837, "pw": 700, "ph": 363}, "180": {"s": "makro2_a", "x": 0.00142, "y": 0.566872, "w": 0.321023, "h": 0.432099, "ar": 0.5381, "pw": 678, "ph": 1260}, "181": {"s": "makro2_a", "x": 0.33428, "y": 0.441358, "w": 0.331439, "h": 0.096708, "ar": 2.48227, "pw": 700, "ph": 282}, "183": {"s": "makro2_a", "x": 0.66714, "y": 0.441358, "w": 0.331439, "h": 0.111111, "ar": 2.16049, "pw": 700, "ph": 324}, "184": {"s": "makro2_b", "x": 0.001074, "y": 0.001116, "w": 0.250627, "h": 0.120581, "ar": 2.16049, "pw": 700, "ph": 324}, "189": {"s": "makro2_b", "x": 0.001074, "y": 0.529959, "w": 0.24275, "h": 0.468924, "ar": 0.5381, "pw": 678, "ph": 1260}, "191": {"s": "makro2_b", "x": 0.252775, "y": 0.001116, "w": 0.250627, "h": 0.175288, "ar": 1.4862, "pw": 700, "ph": 471}, "197": {"s": "makro2_b", "x": 0.504475, "y": 0.001116, "w": 0.250627, "h": 0.16524, "ar": 1.57658, "pw": 700, "ph": 444}, "201": {"s": "makro2_b", "x": 0.001074, "y": 0.177521, "w": 0.250627, "h": 0.092296, "ar": 2.82258, "pw": 700, "ph": 248}, "203": {"s": "makro2_b", "x": 0.252775, "y": 0.177521, "w": 0.250627, "h": 0.176777, "ar": 1.47368, "pw": 700, "ph": 475}, "209": {"s": "makro2_b", "x": 0.244898, "y": 0.529959, "w": 0.250627, "h": 0.464086, "ar": 0.56135, "pw": 700, "ph": 1247}, "213": {"s": "makro2_b", "x": 0.504475, "y": 0.177521, "w": 0.250627, "h": 0.113137, "ar": 2.30263, "pw": 700, "ph": 304}, "222": {"s": "makro2_b", "x": 0.001074, "y": 0.355415, "w": 0.250627, "h": 0.173428, "ar": 1.50215, "pw": 700, "ph": 466}, "258": {"s": "makro2_b", "x": 0.496599, "y": 0.529959, "w": 0.250627, "h": 0.451433, "ar": 0.57708, "pw": 700, "ph": 1213}, "259": {"s": "makro2_b", "x": 0.748299, "y": 0.529959, "w": 0.250627, "h": 0.456271, "ar": 0.57096, "pw": 700, "ph": 1226}};
const SHEETS: Record<string, string> = {"makro2_a": "../assets/415e33dab805c90d12985ede.webp", "makro2_b": "../assets/4f3b8b56b948dba6de16671e.webp"};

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
