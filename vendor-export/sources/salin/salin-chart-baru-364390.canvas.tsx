import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Chart baru 364–390";
const SUB = "27 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title": "Arsip salin-tempel: Bitcoin bagian 1", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae", "current": false, "n": 25}, {"title": "Arsip salin-tempel: Bitcoin bagian 2", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38", "current": false, "n": 25}, {"title": "Arsip salin-tempel: Bitcoin bagian 3", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0", "current": false, "n": 13}, {"title": "Arsip salin-tempel: Bitcoin bagian 4", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf", "current": false, "n": 13}, {"title": "Arsip salin-tempel: Kripto lainnya", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70", "current": false, "n": 23}, {"title": "Arsip salin-tempel: Indeks saham AS bagian 1", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3", "current": false, "n": 25}, {"title": "Arsip salin-tempel: Indeks saham AS bagian 2", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b", "current": false, "n": 24}, {"title": "Arsip salin-tempel: Semikonduktor & saham bagian 1", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42", "current": false, "n": 21}, {"title": "Arsip salin-tempel: Semikonduktor & saham bagian 2", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766", "current": false, "n": 24}, {"title": "Arsip salin-tempel: Semikonduktor & saham bagian 3", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273", "current": false, "n": 11}, {"title": "Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f", "current": false, "n": 15}, {"title": "Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb", "current": false, "n": 20}, {"title": "Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a", "current": false, "n": 21}, {"title": "Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341", "current": false, "n": 21}, {"title": "Arsip salin-tempel: Chart baru 264–288", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79", "current": false, "n": 25}, {"title": "Arsip salin-tempel: Chart baru 289–313", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e", "current": false, "n": 25}, {"title": "Arsip salin-tempel: Chart baru 314–338", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e", "current": false, "n": 25}, {"title": "Arsip salin-tempel: Chart baru 339–363", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6", "current": false, "n": 25}, {"title": "Arsip salin-tempel: Chart baru 364–390", "url": "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f", "current": true, "n": 27}];
const DATA: Item[] = [{"num": "390", "label": "390", "title": "WTI - Weekly - apakah falling wedge bullish baru-baru ini masih berlanjut; MA 100/200 mingguan bertahan, MA 50 mingguan jadi resistance", "text": "390. WTI - Weekly - apakah falling wedge bullish baru-baru ini masih berlanjut; MA 100/200 mingguan bertahan, MA 50 mingguan jadi resistance\nWaktu posting: 23 Des 2026, 22:45 WIB\nAnalisa: Ia bertanya apakah falling wedge bullish baru-baru ini masih punya tenaga, sambil merujuk postingan ZeroHedge soal data inventori minyak. Secara teknikal: MA 100/200 mingguan bertahan, MA 50 mingguan menjadi resistance, dan backtest ke wedge hampir selesai. Hilangnya MA 200 berarti bearish, sedangkan break MA 50 berarti bullish. Namun ia menambahkan bahwa apa pun hasilnya, jika harga break ke atas, itu akan menjadi gerakan besar terakhir sebelum minyak runtuh lebih rendah karena demand destruction masuk ke 2027, setidaknya menurut perkiraannya. Chart mingguan WTI (BlackBull Markets) menunjukkan falling wedge dengan garis putih menurun, puncak Shooting Star di 106,90, panah putih turun di area MA 50 mingguan, dan area support sekitar 70,94 di MA 100/200 mingguan.\nData: WTI 81,859/81,888 pada chart asli; 106,90/Shooting Star; level Fibonacci 97,73 (0,236), 91,90 (0,382), 87,19 (0,5), 82,47 (0,618), 75,77 (0,786), 67,22 (1); area support 70,94.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2135763660605632814\nGambar: /workspace/jthere-all/more6/img/wti_orig.jpg", "link": "https://x.com/JTheretohelp1/status/2135763660605632814", "date": "23 Des 2026, 22:45 WIB"}, {"num": "389", "label": "389", "title": "Visa / V (Monthly) - hanging man di rail dan bearish divergence RSI bulanan, Visa seperti Mastercard sedang membentuk puncak", "text": "389. Visa / V (Monthly) - hanging man di rail dan bearish divergence RSI bulanan, Visa seperti Mastercard sedang membentuk puncak\nWaktu posting: 23 Des 2026, 01:50 WIB\nAnalisa: Ia menilai Visa, seperti Mastercard, sedang membentuk puncak. Alasannya ada dua: muncul candle hanging man tepat di rail (garis tren naik) pada chart bulanan, dan ada bearish divergence RSI bulanan, yaitu harga mencetak puncak lebih tinggi sementara RSI lebih rendah. Ia juga menulis bahwa invalidasi untuk posisi short apa pun adalah break (tembus) rail. Chart bulanan Visa Inc. (NYSE) menunjukkan channel naik sejak 2019 dengan harga 437,90 di rail atas, ditandai silang merah; tiga koreksi besar sebelumnya di dalam channel ditandai panah hijau (-38,14%, -31,27%, -21,57%). Chart ini hanya dibagikan sebagai link TradingView di dalam postingan.\nData: V 437,90 (+5,20, +1,20%) pada chart asli; hanging man di rail; Monthly Bearish Divergence pada RSI; koreksi sebelumnya -81,92 (-38,14%), -78,60 (-31,27%), -80,90 (-21,57%).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2135447968643703213\nGambar: /workspace/jthere-all/more6/img/visa_orig.png", "link": "https://x.com/JTheretohelp1/status/2135447968643703213", "date": "23 Des 2026, 01:50 WIB"}, {"num": "364", "label": "364", "title": "Gold/Bitcoin (2W) - emas mulai decouple dari Bitcoin sejak peringatan April 2024, double bottom rasio", "text": "364. Gold/Bitcoin (2W) - emas mulai decouple dari Bitcoin sejak peringatan April 2024, double bottom rasio\nWaktu posting: 05 Feb 2026, 00:00 WIB\nAnalisa: Ia mengingatkan bahwa pada April 2024 ia memperingatkan emas akan mulai decouple dari Bitcoin, dan menyebutnya call yang sangat tepat waktu. Menurutnya, jika berada di 7th Key, pembaca pasti sudah tahu, dan mungkin sudah saatnya mengikuti influencer untuk hiburan dan teknisi profesional untuk analisa sungguhan. Chart 2 minggu rasio Gold/Bitcoin menunjukkan double bottom di sekitar 0,028-0,03 pada akhir 2021 dan April 2024, lalu rasio naik ke sekitar 0,042-0,05. Panel RSI menunjukkan breakout dari garis tren turun dengan panah hijau ke atas, dan panel bawah menandai \"Bitcoin Topped\".\nData: GOLD/BITCOIN 0,04237 (+0,00007, +0,17%); double bottom ~0,028; garis vertikal 25 Oct '21 dan 08 Apr '24; RSI Breakout; BTCUSD 58.476.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2019093671564513597\nGambar: /workspace/jthere-dashboard/more4/final/2019093671564513597.jpg", "link": "https://x.com/JTheretohelp1/status/2019093671564513597", "date": "05 Feb 2026, 00:00 WIB"}, {"num": "365", "label": "365", "title": "Small cap tech vs Nasdaq 100 - small cap tech melemah dibanding NDX, perhatikan yield", "text": "365. Small cap tech vs Nasdaq 100 - small cap tech melemah dibanding NDX, perhatikan yield\nWaktu posting: 04 Feb 2026, 20:08 WIB\nAnalisa: \"Small cap tech 🆚 Nasdaq\". Menurutnya chart ini memberi banyak sinyal, kita hanya perlu mendengarkan. Praktik terbaik: perhatikan yield, karena perusahaan kecil jauh lebih sensitif terhadap biaya pinjaman yang lebih tinggi; yield naik berarti hambatan bagi small cap. Chart dari LSEG membandingkan small cap tech (oranye) dan NDX (biru). Di kotak hijau kanan, small cap tech anjlok tajam sementara NDX bertahan di dekat puncak, menunjukkan kelemahan relatif small cap tech.\nData: NDX 25.262,77; Small cap tech 7.555,31; kotak hijau menyoroti divergensi awal 2026.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2019035229613392041\nGambar: /workspace/jthere-dashboard/more4/final/2019035229613392041.jpg", "link": "https://x.com/JTheretohelp1/status/2019035229613392041", "date": "04 Feb 2026, 20:08 WIB"}, {"num": "366", "label": "366", "title": "S&P 500 / SPX (Daily) - MA 50 harian mendekat, sudah ditembus dan direbut kembali tiga kali", "text": "366. S&P 500 / SPX (Daily) - MA 50 harian mendekat, sudah ditembus dan direbut kembali tiga kali\nWaktu posting: 4 Feb 2026, 01:40 WIB\nAnalisa: Menurutnya MA 50 harian sedang mendekat. Dalam beberapa bulan terakhir SPX sudah menembus dan merebut kembali MA 50 sebanyak tiga kali, dan ia bertanya apakah kali ini akan berbeda, yang akan segera diketahui. Chart harian menunjukkan SPX 6.881,29 berada tepat di atas MA(50) 6.869,62 dan di bawah EMA(20) 6.924,65, dengan candle terakhir disorot kuning; panel atas menampilkan kinerja relatif S&P terhadap VanEck Total Stock Market ETF di -0,46%.\nData: SPX 6.881,29 (-95,15, -1,36%); Open 6.985,45, High 6.993,08, Low 6.878,85, Prev Close 6.976,44; EMA(20) 6.924,65; MA(50) 6.869,62; MA(200) 6.444,91; MACD(12,26,9) 18,668, 23,229, -4,561; relatif vs VTI -0,46%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2018756437963317724\nGambar: /workspace/jthere-dashboard/more4/final/2018756437963317724.jpg", "link": "https://x.com/JTheretohelp1/status/2018756437963317724", "date": "4 Feb 2026, 01:40 WIB"}, {"num": "367", "label": "367", "title": "NVIDIA / NVDA (1M) - struktur H&S jelek setelah menyentuh rail multi-tahun, jangan fade bearish divergence bulanan (balasan)", "text": "367. NVIDIA / NVDA (1M) - struktur H&S jelek setelah menyentuh rail multi-tahun, jangan fade bearish divergence bulanan (balasan)\nWaktu posting: 02 Feb 2026, 09:51 WIB\nAnalisa: Balasan kepada @TrendSpider. Ia menyarankan mempertimbangkan bahwa akuntansi dan pembiayaan saling silang di antara pemain AI lain sangat mencurigakan, dan NVDA memiliki struktur head and shoulders top yang jelek setelah menyentuh rail multi-tahun. Ia menambahkan: jangan fade bearish divergence bulanan. Chart bulanan NVIDIA menunjukkan channel harga multi-tahun dengan harga 191,13 di dekat rail atas, ditandai panah merah. Panel bawah oscillator menunjukkan puncak yang menurun dengan garis merah turun (bearish divergence).\nData: NVDA 191,13 (-1,38, -0,72%); channel harga multi-tahun; oscillator dengan bearish divergence.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2018155250545287375\nGambar: /workspace/jthere-dashboard/more4/final/2018155250545287375.jpg", "link": "https://x.com/JTheretohelp1/status/2018155250545287375", "date": "02 Feb 2026, 09:51 WIB"}, {"num": "368", "label": "368", "title": "Strategy / MSTR (3M) - pemegang saham MSTR diminta \"look left\", fraktal runtuhnya setelah gelembung dot-com (balasan)", "text": "368. Strategy / MSTR (3M) - pemegang saham MSTR diminta \"look left\", fraktal runtuhnya setelah gelembung dot-com (balasan)\nWaktu posting: 01 Feb 2026, 06:14 WIB\nAnalisa: Balasan kepada @Strategy dan @saylor. Ia mengatakan mereka akan insolvent, bahkan sudah insolvent, dan menyayangkan investor yang membeli perusahaan perantara alih-alih memiliki Bitcoin. Menurutnya pasokan BTC yang terpaksa dibuang MSTR ke pasar akan menekan harga Bitcoin lebih rendah. Ia menyuruh pemegang saham \"look left\", karena itulah masa depan mereka. Chart 3 bulan MSTR membandingkan struktur puncak dot-com 2000 (kiri, jatuh -99% ke 0,4202) dengan struktur saat ini (kanan) yang membentuk segitiga menyempit di area \"Two Fib Confluence\", dengan proyeksi garis putus-putus turun -90%.\nData: MSTR 149,71 (+6,52, +4,55%); Fibonacci kiri 1,618 (540,56), 1 (334,25), 0,786 (262,81), 0,618 (206,73), 0,5 (167,34), 0,382 (127,94), 0,236 (79,20), 0 (0,4202); kanan 4,236 (521,79), 3,618 (447,61), 2,618 (327,59), 1,618 (207,57), 1 (133,39), 0,786 (107,71); penurunan -99% dan -90%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2017738401391284367\nGambar: /workspace/jthere-dashboard/more4/final/2017738401391284367.jpg", "link": "https://x.com/JTheretohelp1/status/2017738401391284367", "date": "01 Feb 2026, 06:14 WIB"}, {"num": "369", "label": "369", "title": "Microsoft / MSFT (1M) - MSFT akan lebih rendah, jangan fade bear cross MACD bulanan (balasan)", "text": "369. Microsoft / MSFT (1M) - MSFT akan lebih rendah, jangan fade bear cross MACD bulanan (balasan)\nWaktu posting: 26 Jan 2026, 05:01 WIB\nAnalisa: Balasan kepada @TrendSpider: \"It's going lower\". Menurutnya jangan pernah fade bear cross MACD bulanan. Chart bulanan Microsoft menunjukkan harga 465,95 dengan gap terbuka di sekitar 400-445 yang ditandai kotak abu-abu \"GAP\", serta penurunan sebelumnya -30% dan -18%. Panel MACD bulanan menunjukkan bear cross terbaru (panah merah), dibandingkan dengan bear cross sebelumnya (panah putih) yang mendahului penurunan -30% dan -18%.\nData: MSFT 465,95 (+14,81, +3,28%); GAP ~400-445; penurunan -30% dan -18%; garis vertikal 01 Mar '22 dan 01 Nov '24; MACD bulanan bear cross.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2015545531804610675\nGambar: /workspace/jthere-dashboard/more4/final/2015545531804610675.jpg", "link": "https://x.com/JTheretohelp1/status/2015545531804610675", "date": "26 Jan 2026, 05:01 WIB"}, {"num": "370", "label": "370", "title": "Netflix / NFLX (2W) - NFLX sudah kehilangan tren timeframe tinggi dan berada dalam death spiral (balasan)", "text": "370. Netflix / NFLX (2W) - NFLX sudah kehilangan tren timeframe tinggi dan berada dalam death spiral (balasan)\nWaktu posting: 21 Jan 2026, 06:27 WIB\nAnalisa: Balasan kepada @Jake__Wujastyk: \"You're kidding, right?\". Menurutnya saham ini sudah \"matang\" selama berminggu-minggu setelah kehilangan tren timeframe tingginya, dan kini berada dalam death spiral. Puncaknya sudah tercapai. Chart 2 minggu Netflix menunjukkan garis tren naik jangka panjang yang jebol; panah merah menandai penurunan besar setelah puncak 2011, 2021, dan puncak terbaru 2025, dengan harga kini 87,26.\nData: NFLX 87,26 (-0,74, -0,84%); post 83,19; garis tren jangka panjang dari ~0,2 (2009); puncak ~5 (2011), ~100 (2021), ~130 (2025).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2013755273454772644\nGambar: /workspace/jthere-dashboard/more4/final/2013755273454772644.jpg", "link": "https://x.com/JTheretohelp1/status/2013755273454772644", "date": "21 Jan 2026, 06:27 WIB"}, {"num": "371", "label": "371", "title": "Bitcoin (Daily) - MA 50 di 90,3K wajib bertahan, jika tidak jalannya jauh ke bawah", "text": "371. Bitcoin (Daily) - MA 50 di 90,3K wajib bertahan, jika tidak jalannya jauh ke bawah\nWaktu posting: 20 Jan 2026, 21:23 WIB\nAnalisa: Menurutnya MA 50 di 90,3K adalah level yang wajib dipertahankan Bitcoin; jika tidak, jalannya jauh ke bawah. Chart harian menunjukkan BTC 90.770,60 berada sedikit di atas MA(50) 90.395,60 dan di bawah EMA(20) 92.366,21, setelah turun dari puncak Oktober di atas 125K; MA(200) berada di 106.656,39. Panel atas menunjukkan kinerja relatif BTC terhadap VanEck Total Stock Market ETF di -21,46%.\nData: BTC 90.770,60 (-1.798,84, -1,94%); Open 92.569,44, High 92.813,52, Low 90.600,67, Prev Close 92.569,44; EMA(20) 92.366,21; MA(50) 90.395,60; MA(200) 106.656,39; MACD(12,26,9) 951,219, 1.093,171, -141,952; relatif vs VTI -21,46%; level teks: 90,3K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2013618409246691714\nGambar: /workspace/jthere-dashboard/more4/final/2013618409246691714.jpg", "link": "https://x.com/JTheretohelp1/status/2013618409246691714", "date": "20 Jan 2026, 21:23 WIB"}, {"num": "372", "label": "372", "title": "Bitcoin (Daily) - rejection di MA 100, puncak sudah terjadi sejak 6 Oktober", "text": "372. Bitcoin (Daily) - rejection di MA 100, puncak sudah terjadi sejak 6 Oktober\nWaktu posting: 19 Jan 2026, 08:10 WIB\nAnalisa: Menurutnya, jaga tetap sederhana maka Anda akan lebih sering menang dan lebih jarang kalah. Pada chart harian Bitcoin, ia menyoroti rejection di MA 100 (ditandai panah merah). Sebagai catatan tambahan, puncak sudah terjadi sejak 6 Oktober. Chart menunjukkan BTC 92.655,38 turun dari MA(100) 96.175,36, di atas EMA(20) 92.542,36 dan MA(50) 90.307,95; RSI 52,08.\nData: BTC 92.655,38 (-986,71, -1,05%); Open 93.642,09, High 93.642,84, Low 92.119,72, Prev Close 93.642,09; EMA(20) 92.542,36; MA(50) 90.307,95; MA(100) 96.175,36; RSI(14) 52,08; MACD(12,26,9) 1.258,648, 1.130,031, 128,617.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2013056411001856159\nGambar: /workspace/jthere-dashboard/more4/final/2013056411001856159.jpg", "link": "https://x.com/JTheretohelp1/status/2013056411001856159", "date": "19 Jan 2026, 08:10 WIB"}, {"num": "373", "label": "373", "title": "Dow Jones Industrial Average (1D) - Dow Jones ditolak di garis tren", "text": "373. Dow Jones Industrial Average (1D) - Dow Jones ditolak di garis tren\nWaktu posting: 13 Jan 2026, 07:25 WIB\nAnalisa: \"Dow Jones 📉\". Chart harian Dow Jones menunjukkan kenaikan dari sekitar 47.800 pada pertengahan Desember 2025 ke sekitar 49.600. Di puncak, harga tertahan oleh garis tren naik berwarna putih, dengan panah merah menunjuk candle yang ditolak tepat di bawah garis tersebut.\nData: DJI 49.590,20 (+86,13, +0,17%); garis tren dari ~49.000 (17 Des) naik ke ~49.900 (16 Jan); penolakan sekitar 49.650.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2010870673262977527\nGambar: /workspace/jthere-dashboard/more4/final/2010870673262977527.jpg", "link": "https://x.com/JTheretohelp1/status/2010870673262977527", "date": "13 Jan 2026, 07:25 WIB"}, {"num": "374", "label": "374", "title": "S&P 500 (1D) - rising wedge dengan pola membulat di resistance, \"orang-orang akan segera tahu\"", "text": "374. S&P 500 (1D) - rising wedge dengan pola membulat di resistance, \"orang-orang akan segera tahu\"\nWaktu posting: 13 Jan 2026, 02:44 WIB\nAnalisa: \"People are about to find out\". Chart harian S&P 500 menunjukkan reli Desember 2025 hingga Januari 2026 di dalam rising wedge yang dibentuk dua garis merah menaik yang menyempit. Di atas wedge, busur putih menggambarkan pola puncak membulat, dan harga 6.981,15 berada di zona resistance horizontal sekitar 6.916-6.981.\nData: SPX 6.981,15 (+14,86, +0,21%); zona resistance ~6.916,21-6.981,15; low Desember ~6.510; rising wedge.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2010800098725478792\nGambar: /workspace/jthere-dashboard/more4/final/2010800098725478792.jpg", "link": "https://x.com/JTheretohelp1/status/2010800098725478792", "date": "13 Jan 2026, 02:44 WIB"}, {"num": "375", "label": "375", "title": "Nasdaq 100 (1W) - money flow anjlok di paruh kedua reli, NDX mencapai Fib 1,618 dekat puncak channel", "text": "375. Nasdaq 100 (1W) - money flow anjlok di paruh kedua reli, NDX mencapai Fib 1,618 dekat puncak channel\nWaktu posting: 09 Jan 2026, 09:25 WIB\nAnalisa: \"It's probably nothing….\". Menurutnya money flow cenderung anjlok di tahap akhir reli yang mendekati kelelahan. Pasar ini bukan hanya lelah, tetapi juga sudah mencapai Fibonacci 1,618 dan berada dekat puncak channel harga multi-tahunnya. Ia memperingatkan bulls untuk berhati-hati. Chart mingguan US Tech 100 menunjukkan channel naik dengan harga 25.507,6 mendekati 1,618 (26.849,5); dua lingkaran merah menandai area koreksi. Panel bawah money flow menunjukkan penurunan tajam (panah merah) pada paruh kedua reli.\nData: NDX 25.507,6 (+6,2, +0,02%); Fibonacci 1,618 (26.849,5), 1 (20.541,7), 0,786 (18.357,5), 0,618 (16.642,8), 0,5 (15.438,4), 0,382 (14.234,0), 0,236 (12.743,8), 0 (10.335,0); garis vertikal 02 Dec '24 dan 14 Jul '25; money flow turun dari ~90 ke ~40.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2009451329044009245\nGambar: /workspace/jthere-dashboard/more4/final/2009451329044009245.jpg", "link": "https://x.com/JTheretohelp1/status/2009451329044009245", "date": "09 Jan 2026, 09:25 WIB"}, {"num": "376", "label": "376", "title": "Bitcoin (Daily) - level kunci harian adalah MA 50, sejauh ini bertahan", "text": "376. Bitcoin (Daily) - level kunci harian adalah MA 50, sejauh ini bertahan\nWaktu posting: 8 Jan 2026, 23:05 WIB\nAnalisa: Menurutnya level kunci harian Bitcoin adalah MA 50, dan sejauh ini level itu bertahan. Chart harian menunjukkan BTC 90.638,01 berada di atas EMA(20) 90.025,56 dan MA(50) 89.198,18, tetapi jauh di bawah MA(200) 106.503,10. Panel atas menunjukkan kinerja relatif BTC terhadap VanEck Total Stock Market ETF di -28,54%.\nData: BTC 90.638,01 (-649,11, -0,71%); Open 91.287,12, High 91.578,27, Low 89.212,31, Prev Close 91.287,12; EMA(20) 90.025,56; MA(50) 89.198,18; MA(200) 106.503,10; MACD(12,26,9) 569,992, 509,992, 60,000; relatif vs VTI -28,54%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2009295369616683069\nGambar: /workspace/jthere-dashboard/more4/final/2009295369616683069.jpg", "link": "https://x.com/JTheretohelp1/status/2009295369616683069", "date": "8 Jan 2026, 23:05 WIB"}, {"num": "377", "label": "377", "title": "Monero / XMR (Daily) - koin privasi sejati, salah satu kripto yang berada dalam tren bullish sejati", "text": "377. Monero / XMR (Daily) - koin privasi sejati, salah satu kripto yang berada dalam tren bullish sejati\nWaktu posting: 8 Jan 2026, 01:31 WIB\nAnalisa: Ia menyebut Monero sebagai koin privasi sejati. Setelah sekitar 18,4 juta koin awal dirilis, 0,6 XMR ditambahkan ke setiap blok sehingga penambang selalu mendapat imbalan. Menurutnya XMR adalah salah satu dari sedikit kripto yang berada dalam tren bullish sejati, dan ia menyarankan memiliki kripto \"nyata\" daripada mengejar meme. Chart harian menunjukkan XMR 442,30 di atas EMA(20) 433,52, MA(50) 414,67, dan MA(200) 335,96, dengan kinerja relatif terhadap Vanguard Total Stock Market ETF +92,76%.\nData: XMR 442,30 (+0,81, +0,18%); Open 441,49, High 456,63, Low 439,83, Prev Close 441,49; EMA(20) 433,52; MA(50) 414,67; MA(200) 335,96; MACD(12,26,9) 4,899, 6,926, -2,026; relatif vs VTI +92,76%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2008969651410350128\nGambar: /workspace/jthere-dashboard/more4/final/2008969651410350128.jpg", "link": "https://x.com/JTheretohelp1/status/2008969651410350128", "date": "8 Jan 2026, 01:31 WIB"}, {"num": "378", "label": "378", "title": "Bitcoin/Gold (1M) - rasio BTC/Gold jebol di bawah primary support, \"Whoopsies\"", "text": "378. Bitcoin/Gold (1M) - rasio BTC/Gold jebol di bawah primary support, \"Whoopsies\"\nWaktu posting: 21 Dec 2025, 03:03 WIB\nAnalisa: \"Bitcoin/Gold Ratio. Whoopsies… 😅\". Chart bulanan rasio Bitcoin terhadap emas menunjukkan double top 2021, lalu rasio naik dan memantul di garis \"Primary support\" oranye yang menanjak (panah hijau, dengan penurunan sebelumnya -83%, -72%, -77%). Kini rasio turun menembus garis support tersebut, dilingkari dengan label \"Whoops 😉\". Panel MACD bulanan sudah bear cross dan histogram merah.\nData: BTCUSD/GOLD 20 (+0,10%); label 2021 Double Top; Primary support; penurunan -83%, -72%, -77%; garis vertikal 01 May '18, 01 Sep '19, 01 Jan '22, 01 Mar '25, 01 Jul '25.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2002469816494629344\nGambar: /workspace/jthere-dashboard/more4/final/2002469816494629344.jpg", "link": "https://x.com/JTheretohelp1/status/2002469816494629344", "date": "21 Dec 2025, 03:03 WIB"}, {"num": "379", "label": "379", "title": "Invesco QQQ Trust / QQQ (1D) - channel jebol lalu backtest dengan penolakan, oscillator menunjuk lebih rendah (balasan)", "text": "379. Invesco QQQ Trust / QQQ (1D) - channel jebol lalu backtest dengan penolakan, oscillator menunjuk lebih rendah (balasan)\nWaktu posting: 13 Dec 2025, 12:29 WIB\nAnalisa: Balasan kepada @TradeWithSpike dan @Mr_Derivatives. Ia setuju bahwa signature volume penting, tetapi tantangannya adalah channel yang jebol lalu di-backtest dengan penolakan, sementara oscillator menunjuk lebih rendah. Selain itu, kebanyakan orang percaya reli lebih tinggi sudah pasti terjadi, sehingga ia mengambil posisi kontrarian. Chart harian QQQ menunjukkan channel naik (biru) yang ditembus ke bawah, lalu harga kembali menguji bagian bawah channel dan ditolak (tanda X merah). Panel oscillator di bawah menunjukkan garis menurun, dan panel stochastic dengan panah merah besar ke bawah.\nData: QQQ 613,62 (-11,96, -1,91%); Fibonacci 1,618 (629,87), 1,272 (581,19), 0,786 (512,80), 0,618 (489,17), 0,5 (472,56), 0,382 (455,96), 0,236 (435,41), 0 (402,21); channel naik sejak Mei 2025.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1999713292042817561\nGambar: /workspace/jthere-dashboard/more4/final/1999713292042817561.jpg", "link": "https://x.com/JTheretohelp1/status/1999713292042817561", "date": "13 Dec 2025, 12:29 WIB"}, {"num": "380", "label": "380", "title": "Invesco QQQ Trust / QQQ (Daily) - triple negative divergence pada RSI adalah petunjuknya (balasan)", "text": "380. Invesco QQQ Trust / QQQ (Daily) - triple negative divergence pada RSI adalah petunjuknya (balasan)\nWaktu posting: 13 Dec 2025, 10:39 WIB\nAnalisa: Balasan kepada @Mr_Derivatives: \"Your answer lies above your price chart.\" Menurutnya triple negative divergence pada RSI adalah petunjuknya, jadi jawabannya sudah ada di chart sejak awal; ia juga meminta maaf karena mencoret chart tersebut. Chart harian QQQ milik lawan bicara menampilkan label \"Head and Shoulders?\" dan \"Inverse Head and Shoulders?\" serta komentar merah. Ia menambahkan garis merah menurun di panel RSI(14) yang menunjukkan puncak RSI yang makin rendah saat harga membuat puncak lebih tinggi.\nData: QQQ (Daily) 613,62; Open 622,08, High 623,54, Low 611,36, Close 613,62, Volume 75,14, Chg -11,96 (-1,91%); RSI(14) 47,93; garis tren turun merah di RSI.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/1999685708488003678\nGambar: /workspace/jthere-dashboard/more4/final/1999685708488003678.jpg", "link": "https://x.com/JTheretohelp1/status/1999685708488003678", "date": "13 Dec 2025, 10:39 WIB"}, {"num": "381", "label": "381", "title": "Tesla / TSLA (1D) - TSLA perlu menembus Fibonacci 0,786 (balasan)", "text": "381. Tesla / TSLA (1D) - TSLA perlu menembus Fibonacci 0,786 (balasan)\nWaktu posting: 07 Dec 2025, 06:29 WIB\nAnalisa: Balasan kepada @Barchart: \"Needs to clear the .786.\" Chart harian Tesla menunjukkan penurunan dari puncak sekitar 470 pada awal November 2025 ke sekitar 385, lalu rebound ke 455,00, tepat di level Fibonacci 0,786 (454,52) yang ditunjuk panah putih dari kanan.\nData: TSLA 455,00 (+0,47, +0,10%); Fibonacci 1 (474,03), 0,786 (454,52), 0,618 (~439), 0,5 (428,46), 0,382 (417,71), 0,236 (404,40), 0 (382,90); garis tren turun putus-putus.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/1997448298303775208\nGambar: /workspace/jthere-dashboard/more4/final/1997448298303775208.jpg", "link": "https://x.com/JTheretohelp1/status/1997448298303775208", "date": "07 Dec 2025, 06:29 WIB"}, {"num": "382", "label": "382", "title": "Emas vs S&P 500 (Monthly spread) - jika garis putus-putus hijau jebol, aset kertas akan jatuh jika dinilai dengan uang riil", "text": "382. Emas vs S&P 500 (Monthly spread) - jika garis putus-putus hijau jebol, aset kertas akan jatuh jika dinilai dengan uang riil\nWaktu posting: 28 Nov 2025, 03:28 WIB\nAnalisa: Menurutnya, ketika garis putus-putus hijau jebol, emas akan mengungkap kenyataan pahit bahwa aset kertas akan segera jatuh jika dinilai dengan uang riil, dan ia bertanya \"Got Gold?!?!\". Chart \"Gold vs. S&P500 monthly spread closes: 2013-2025\" (sumber Michael Oliver) menunjukkan spread yang turun dari sekitar 85% pada 2013 ke kisaran 40-60%, dengan garis putus-putus hijau menurun di sekitar 60-64% dan titik terakhir dilingkari tepat di garis tersebut; panah merah menandai titik rendah sekitar 42% pada 2024.\nData: Spread bulanan Emas vs S&P 500, 2013-2025; garis putus-putus hijau menurun sekitar 64% ke 60%; lingkaran pada titik terakhir di sekitar 60%; panah merah pada titik rendah sekitar 42% (2024).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1994141270508491189\nGambar: /workspace/jthere-dashboard/more4/final/1994141270508491189.jpg", "link": "https://x.com/JTheretohelp1/status/1994141270508491189", "date": "28 Nov 2025, 03:28 WIB"}, {"num": "383", "label": "383", "title": "Crypto Total Market Cap (1M) - gagal menembus ekstensi Fib 1,618 dan MACD bulanan bear cross, awal bear market kripto (balasan)", "text": "383. Crypto Total Market Cap (1M) - gagal menembus ekstensi Fib 1,618 dan MACD bulanan bear cross, awal bear market kripto (balasan)\nWaktu posting: 22 Nov 2025, 07:04 WIB\nAnalisa: Balasan kepada @GertvanLagen: \"Just going to leave this here.\" Chart bulanan total kapitalisasi pasar kripto menunjukkan level ekstensi Fibonacci 1,618 (4,27T) sebagai level yang harus ditembus bulls, tetapi gagal (\"1,618 Fib Extension is the level for Bulls to clear, & it has FAILED!!\"), ditandai lingkaran merah di puncak. Panel LMACD bulanan menunjukkan bear cross yang baru saja terpicu (\"LMACD Bear Cross has just triggered!\"), dibandingkan dengan bear cross bulanan sebelumnya pada 2018 dan November 2021 yang menandai awal bear market kripto, diikuti penurunan -88% dan -76%.\nData: Total market cap 2,87T (-777,84B, -21,31%); Open 3,65T, High 3,7T, Low 2,73T; Fibonacci 1,618 (4,27T), 1 (2,92T), 0,786 (2,45T), 0,618 (2,05T), 0,5 (1,77T), 0,382 (1,57T), 0,236 (1,25T), 0 (734,77B); Fib diambil dari top 2021 ke low 2022; garis vertikal 01 Mar '18, 01 Nov '21, 01 Oct '25; penurunan -88% dan -76%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1992021374056169972\nGambar: /workspace/jthere-dashboard/more4/final/1992021374056169972.jpg", "link": "https://x.com/JTheretohelp1/status/1992021374056169972", "date": "22 Nov 2025, 07:04 WIB"}, {"num": "384", "label": "384", "title": "S&P 500 (1W) - analisa teknikal nyata yang memanggil puncak beberapa minggu sebelum kejatuhan dimulai (balasan)", "text": "384. S&P 500 (1W) - analisa teknikal nyata yang memanggil puncak beberapa minggu sebelum kejatuhan dimulai (balasan)\nWaktu posting: 21 Nov 2025, 04:44 WIB\nAnalisa: Balasan kepada @BullTheoryio dan @AshCrypto: \"You're kidding, right!?\" Ia mendaftar: pasar paling overvalued dalam sejarah, paling terkonsentrasi dalam sejarah, leverage terbanyak dalam sejarah pasar, dan volume call terbanyak dalam sejarah. Di atas semuanya, ada analisa teknikal nyata yang memanggil puncak beberapa minggu sebelum kejatuhan dimulai. Chart mingguan S&P 500 dengan skala linear menunjukkan channel naik dari low A (akhir 2023), koreksi B, dan low C (April 2025), lalu harga mencapai puncak di rail atas channel dan Fibonacci 1 (6.921,43) yang ditandai panah merah, dengan \"Golden Ratio\" dan \"Diagonal Resistance\". Setelah itu harga turun ke 6.538,76.\nData: SPX 6.538,76 (-103,40, -1,56%); Fibonacci 1 (6.921,43), 0,786 (6.483,55), 0,618 (6.139), 0,5 (5.656,91), 0,382, 0,236 (5.358,17), 0 (4.839,10); label A, B, C; Golden Ratio; Diagonal Resistance; S&P Linear Price Scale.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1991623775243366401\nGambar: /workspace/jthere-dashboard/more4/final/1991623775243366401.jpg", "link": "https://x.com/JTheretohelp1/status/1991623775243366401", "date": "21 Nov 2025, 04:44 WIB"}, {"num": "385", "label": "385", "title": "Strategy / MSTR (dot-com) - \"look left\": MSTR anjlok 99,88% setelah gelembung dot-com (balasan)", "text": "385. Strategy / MSTR (dot-com) - \"look left\": MSTR anjlok 99,88% setelah gelembung dot-com (balasan)\nWaktu posting: 20 Nov 2025, 01:05 WIB\nAnalisa: Balasan kepada @John44132719. Menurutnya, seandainya mereka mau \"look left\" di chart: ia (Saylor) meraup untung dari para pengikutnya saat gelembung dot-com. Ia memakai kerumunan untuk keuntungannya dan menunggangi narasi apa pun untuk mengeruk domba-dombanya; kali ini narasinya adalah Bitcoin. Chart historis MSTR 1999-2005 menunjukkan harga melonjak ke puncak sekitar 334 pada 2000, tepat di Fibonacci 1 (334,25), lalu anjlok hingga -99,88% ke sekitar 0,42 pada 2002, dan pulih perlahan ke sekitar 7,34 pada 2005.\nData: Harga terakhir 7,34; Fibonacci 1,618 (540,56), 1 (334,25), 0,786 (262,81), 0,618 (206,73), 0,5 (167,34), 0,382 (127,94), 0,236 (79,20), 0 (0,4202); pengukuran -333,9187 (-99,88%), 6 bars, 84d, Vol 61,24M.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1991206123307717053\nGambar: /workspace/jthere-dashboard/more4/final/1991206123307717053.jpg", "link": "https://x.com/JTheretohelp1/status/1991206123307717053", "date": "20 Nov 2025, 01:05 WIB"}, {"num": "386", "label": "386", "title": "Small caps / iShares Russell 2000 ETF (Daily) - gagal di MA 100 pada reli singkat, masih ada gap di atasnya", "text": "386. Small caps / iShares Russell 2000 ETF (Daily) - gagal di MA 100 pada reli singkat, masih ada gap di atasnya\nWaktu posting: 20 Nov 2025, 00:40 WIB\nAnalisa: Menurutnya small caps kemarin GAGAL di MA 100 hanya dengan reli paling singkat. Meskipun ada gap di atasnya, ia meragukan orang mau menanamkan uang di indeks small cap yang lebih dari SETENGAH perusahaannya tidak untung. Chart harian menunjukkan IWM 234,24 berada tepat di MA 100 (lingkaran hijau di 234), setelah sempat turun ke sekitar 231-232 pada 18 November dan memantul. MA 50 berada jauh di atas di 243,29 dan menjadi resistance berikutnya.\nData: IWM 234,24 (+1,48, +0,64%); Open 231,31, High 235,08, Low 230,96, Vol 56.151.857; MA 50 243,29; MA 100 sekitar 234 (lingkaran); rentang 30 menit, 3 garis rata-rata bergerak.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1991199943420199100\nGambar: /workspace/jthere-dashboard/more4/final/1991199943420199100.jpg", "link": "https://x.com/JTheretohelp1/status/1991199943420199100", "date": "20 Nov 2025, 00:40 WIB"}, {"num": "387", "label": "387", "title": "Strategy / MSTR (1M) - struktur kembar MSTR: puncak 2021 dan puncak 2025, Bitcoin bear market dalam emas dan nominal (balasan)", "text": "387. Strategy / MSTR (1M) - struktur kembar MSTR: puncak 2021 dan puncak 2025, Bitcoin bear market dalam emas dan nominal (balasan)\nWaktu posting: 19 Nov 2025, 23:33 WIB\nAnalisa: Balasan kepada @NorthstarCharts dan @KinesisMonetary: \"Tell em about MSTR, NS.\" Ia setuju bahwa Bitcoin berada dalam bear market jika dihitung dalam emas maupun secara nominal. Menurutnya hanya sedikit yang memahami logika Northstar, dan ia memberi selamat kepada yang sudah memahaminya. Chart bulanan Strategy Inc menampilkan dua kotak inset dengan struktur yang mirip: puncak 2021 di sekitar 133 dan puncak 2025 \"543 ATH\" di sekitar 520, masing-masing dengan pola puncak dan garis tren. Setelah puncak 2025, garis putus-putus memproyeksikan penurunan. Panel MACD bulanan sudah bear cross dengan histogram merah.\nData: MSTR 188,07 (-18,73, -9,06%); 543 ATH; Fibonacci 4,236 (521,79), 3,618 (447,61), 2,618 (327,59), 1,618 (207,57), 1 (133,39), 0,786 (107,71), 0,618 (87,54), 0,5 (73,38), 0,382 (59,22), 0,236, 0 (13,37).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1991183088479514940\nGambar: /workspace/jthere-dashboard/more4/final/1991183088479514940.jpg", "link": "https://x.com/JTheretohelp1/status/1991183088479514940", "date": "19 Nov 2025, 23:33 WIB"}, {"num": "388", "label": "388", "title": "Bitcoin / Gold (ratio) - \"Classic Adam & Eve Top\": rasio BTC/Gold menguji neckline sekitar 25", "text": "388. Bitcoin / Gold (ratio) - \"Classic Adam & Eve Top\": rasio BTC/Gold menguji neckline sekitar 25\nWaktu posting: 12 Nov 2025, 05:58 WIB\nAnalisa: Menulis \"Bitcoin vs Gold - Classic Adam & Top.\" Chart rasio BTC/Gold menunjukkan pola Adam & Eve: puncak \"Adam\" yang tajam sekitar 40 pada Desember 2024, lalu puncak \"Eve\" yang membulat sekitar 36,7 pada Agustus 2025. Harga terakhir 24,8895 (lingkaran merah) berada tepat di neckline putus-putus oranye sekitar 25 setelah turun tajam dari sekitar 28,7 pada Oktober. Jika neckline jebol, pola ini mengindikasikan kelanjutan penurunan rasio.\nData: BTC/Gold 24,8895; neckline sekitar 25; puncak Adam sekitar 40 (Des 2024); puncak Eve sekitar 36,7 (Agu 2025); lembah antara puncak sekitar 25,3 (Apr 2025).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1988380826820895165\nGambar: /workspace/jthere-dashboard/more4/final/1988380826820895165.jpg", "link": "https://x.com/JTheretohelp1/status/1988380826820895165", "date": "12 Nov 2025, 05:58 WIB"}];
const SPRITES: Record<string, Spr> = {"390": {"s": "baru5_a", "x": 0.00142, "y": 0.081954, "w": 0.331439, "h": 0.057723, "ar": 2.38908, "pw": 700, "ph": 293}, "389": {"s": "baru5_a", "x": 0.357481, "y": 0.000591, "w": 0.284564, "h": 0.220646, "ar": 0.53661, "pw": 601, "ph": 1120}, "364": {"s": "baru5_a", "x": 0.685133, "y": 0.000591, "w": 0.295455, "h": 0.220646, "ar": 0.55714, "pw": 624, "ph": 1120}, "365": {"s": "baru5_a", "x": 0.00142, "y": 0.231481, "w": 0.331439, "h": 0.094366, "ar": 1.46138, "pw": 700, "ph": 479}, "366": {"s": "baru5_a", "x": 0.33428, "y": 0.221828, "w": 0.331439, "h": 0.113869, "ar": 1.21107, "pw": 700, "ph": 578}, "367": {"s": "baru5_a", "x": 0.66714, "y": 0.246848, "w": 0.331439, "h": 0.06383, "ar": 2.16049, "pw": 700, "ph": 324}, "368": {"s": "baru5_a", "x": 0.00142, "y": 0.414697, "w": 0.331439, "h": 0.06383, "ar": 2.16049, "pw": 700, "ph": 324}, "369": {"s": "baru5_a", "x": 0.349432, "y": 0.336288, "w": 0.301136, "h": 0.220646, "ar": 0.56786, "pw": 636, "ph": 1120}, "370": {"s": "baru5_a", "x": 0.66714, "y": 0.41647, "w": 0.331439, "h": 0.060087, "ar": 2.29508, "pw": 700, "ph": 305}, "371": {"s": "baru5_a", "x": 0.00142, "y": 0.610914, "w": 0.331439, "h": 0.113869, "ar": 1.21107, "pw": 700, "ph": 578}, "372": {"s": "baru5_a", "x": 0.33428, "y": 0.610914, "w": 0.331439, "h": 0.113869, "ar": 1.21107, "pw": 700, "ph": 578}, "373": {"s": "baru5_a", "x": 0.685606, "y": 0.557526, "w": 0.294034, "h": 0.220646, "ar": 0.55446, "pw": 621, "ph": 1120}, "374": {"s": "baru5_a", "x": 0.019886, "y": 0.778763, "w": 0.294034, "h": 0.220646, "ar": 0.55446, "pw": 621, "ph": 1120}, "375": {"s": "baru5_a", "x": 0.352746, "y": 0.778763, "w": 0.294034, "h": 0.220646, "ar": 0.55446, "pw": 621, "ph": 1120}, "376": {"s": "baru5_b", "x": 0.00142, "y": 0.000827, "w": 0.331439, "h": 0.15936, "ar": 1.21107, "pw": 700, "ph": 578}, "377": {"s": "baru5_b", "x": 0.33428, "y": 0.002757, "w": 0.331439, "h": 0.155225, "ar": 1.24334, "pw": 700, "ph": 563}, "378": {"s": "baru5_b", "x": 0.66714, "y": 0.038324, "w": 0.331439, "h": 0.084092, "ar": 2.29508, "pw": 700, "ph": 305}, "379": {"s": "baru5_b", "x": 0.016572, "y": 0.161015, "w": 0.301136, "h": 0.308795, "ar": 0.56786, "pw": 636, "ph": 1120}, "380": {"s": "baru5_b", "x": 0.33428, "y": 0.258892, "w": 0.331439, "h": 0.113041, "ar": 1.70732, "pw": 700, "ph": 410}, "381": {"s": "baru5_b", "x": 0.66714, "y": 0.271299, "w": 0.331439, "h": 0.087951, "ar": 2.19436, "pw": 700, "ph": 319}, "382": {"s": "baru5_b", "x": 0.00142, "y": 0.470637, "w": 0.331439, "h": 0.105873, "ar": 1.82292, "pw": 700, "ph": 384}, "383": {"s": "baru5_b", "x": 0.33428, "y": 0.4756, "w": 0.331439, "h": 0.095671, "ar": 2.01729, "pw": 700, "ph": 347}, "384": {"s": "baru5_b", "x": 0.66714, "y": 0.47946, "w": 0.331439, "h": 0.087951, "ar": 2.19436, "pw": 700, "ph": 319}, "385": {"s": "baru5_b", "x": 0.020833, "y": 0.577337, "w": 0.292614, "h": 0.308795, "ar": 0.55179, "pw": 618, "ph": 1120}, "386": {"s": "baru5_b", "x": 0.33428, "y": 0.680728, "w": 0.331439, "h": 0.101737, "ar": 1.89702, "pw": 700, "ph": 369}, "387": {"s": "baru5_b", "x": 0.689867, "y": 0.577337, "w": 0.285511, "h": 0.308795, "ar": 0.53839, "pw": 603, "ph": 1120}, "388": {"s": "baru5_b", "x": 0.00142, "y": 0.886959, "w": 0.331439, "h": 0.112214, "ar": 1.7199, "pw": 700, "ph": 407}};
const SHEETS: Record<string, string> = {"baru5_a": "../assets/8c79930b8b10f9d09c93053a.webp", "baru5_b": "../assets/d61053de2df4d80475bbaf98.webp"};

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
