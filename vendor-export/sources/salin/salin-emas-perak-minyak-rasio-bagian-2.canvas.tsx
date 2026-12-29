import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2";
const SUB = "20 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":true,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "138", "label": "138", "title": "Rasio Bitcoin/Emas BTCUSD/GOLD (1M) - perlu flip Monthly 20MA, target akhir 10 oz per BTC (balasan)", "text": "138. Rasio Bitcoin/Emas BTCUSD/GOLD (1M) - perlu flip Monthly 20MA, target akhir 10 oz per BTC (balasan)\nWaktu posting: 31 Okt 2026, 08:56 WIB\nAnalisa: Secara teknikal rasio perlu membalik (flip) Monthly 20MA. Ia percaya gerakan terakhir adalah 10 oz emas untuk 1 BTC sebelum semuanya selesai.\nData: Rasio 20,0 (-0,72%); garis horizontal sekitar 10 (target) dan sekitar 23-24; 2021 Double Top; Primary support; penurunan -83% dan -72% ditandai di chart.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2116348675974656236\nGambar: /workspace/jthere-dashboard/more/final/2116348675974656236.jpg", "link": "https://x.com/JTheretohelp1/status/2116348675974656236", "date": "31 Okt 2026, 08:56 WIB"}, {"num": "150", "label": "150", "title": "WTI Crude Oil (1D) - support pertama 20MA, support kuat di volume shelf dan Fib 0,786 (balasan)", "text": "150. WTI Crude Oil (1D) - support pertama 20MA, support kuat di volume shelf dan Fib 0,786 (balasan)\nWaktu posting: 12 Sep 2026, 00:16 WIB\nAnalisa: Chart yang ia bagikan sebagai jawaban. Harga jatuh dari puncak; support pertama adalah 20MA, dan support kuat berada di volume shelf dan Fib 0,786.\nData: WTI 100,111 (-4,01%); Fibonacci 0 (104,780), 0,236 (98,44), 0,382 (94,716), 0,5 (91,807), 0,618 (88,908), 0,786 (85,123), 1 (80,441); First Level of Support = 20MA; Strong Support at Vol Shelf and .786 Fib.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2098460782434320446\nGambar: /workspace/jthere-dashboard/more/final/2098460782434320446.jpg", "link": "https://x.com/JTheretohelp1/status/2098460782434320446", "date": "12 Sep 2026, 00:16 WIB"}, {"num": "152", "label": "152", "title": "WTI Crude Oil (intraday) - pengukuran Fibonacci tercapai dan gap fill futures", "text": "152. WTI Crude Oil (intraday) - pengukuran Fibonacci tercapai dan gap fill futures\nWaktu posting: 13 Jul 2026, 07:56 WIB\nAnalisa: Terlepas dari isu geopolitik, minyak mencapai pengukuran Fibonacci penting dan juga mengisi gap di kontrak futures. Ditambah bullish divergence pada beberapa oscillator (terutama RSI) dan sedikit eskalasi militer di Iran, gerakan ini seharusnya tidak mengejutkan siapa pun.\nData: Chart garis intraday WTI; Hi 74.2; Lo 70.77; harga terakhir sekitar 73,8 (dibaca dari chart).\nNilai dashboard: rendah\nLink: https://x.com/JTheretohelp1/status/2076470706657751387\nGambar: /workspace/jthere-dashboard/more/final/2076470706657751387.jpg", "link": "https://x.com/JTheretohelp1/status/2076470706657751387", "date": "13 Jul 2026, 07:56 WIB"}, {"num": "154", "label": "154", "title": "Light Crude Oil Futures / CL (1D) - target downside 69/70 tercapai, MA mingguan jadi resistance", "text": "154. Light Crude Oil Futures / CL (1D) - target downside 69/70 tercapai, MA mingguan jadi resistance\nWaktu posting: 8 Jul 2026, 22:03 WIB\nAnalisa: Ia memainkannya lewat saham energi, tetapi untuk minyak beri sedikit ruang. MA mingguan penting (untuk saat ini sebagai resistance). Target downside sudah tercapai. Bahkan retrace yang layak memberi keuntungan bagus. Stop di bawah swing low terakhir.\nData: CL 71,75 (-1,75%); Fib Target = 69/70 (Acquired); Fibonacci 0,786 (78,75), 1 (69,92); Gap dan Gap Fill Complete; Hidden Bullish Divergence pada RSI; Daily MACD Bull Cross.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2074871879974740018\nGambar: /workspace/jthere-dashboard/more/final/2074871879974740018.jpg", "link": "https://x.com/JTheretohelp1/status/2074871879974740018", "date": "8 Jul 2026, 22:03 WIB"}, {"num": "157", "label": "157", "title": "Rasio Bitcoin/Emas BTCUSD/GOLD (1M) - target 10 dari pengukuran H&S (balasan)", "text": "157. Rasio Bitcoin/Emas BTCUSD/GOLD (1M) - target 10 dari pengukuran H&S (balasan)\nWaktu posting: 4 Jul 2026, 10:22 WIB\nAnalisa: Berdasarkan pengukuran TA dari H&S sebelumnya, target rasio adalah 10. Menurutnya emas dan bitcoin sama-sama punya tempat di portofolio yang terdiversifikasi.\nData: Rasio 15; target 10; garis horizontal oranye di sekitar 23 dan 35; puncak ganda 2021; primary support (garis hijau).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2073245999036793191\nGambar: /workspace/jthere-dashboard/more/final/2073245999036793191.jpg", "link": "https://x.com/JTheretohelp1/status/2073245999036793191", "date": "4 Jul 2026, 10:22 WIB"}, {"num": "159", "label": "159", "title": "Perak (2M) - cup and handle, backtest breakout lalu target di atas $165 (balasan)", "text": "159. Perak (2M) - cup and handle, backtest breakout lalu target di atas $165 (balasan)\nWaktu posting: 2 Jul 2026, 00:11 WIB\nAnalisa: Setelah lepas dari double top multi-dekade, secara teknikal wajar jika harga backtest breakout. Target downside condong ke backtest area 46-52, lalu target akhir berdasarkan pengukuran cup and handle di atas $165 (target konservatif).\nData: Perak 60,0390 (+2,61%); structural support (titik breakout asli) 50,1030 dan 49,5825; target konservatif di chart 196,6287.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2072367444111339553\nGambar: /workspace/jthere-dashboard/more/final/2072367444111339553.jpg", "link": "https://x.com/JTheretohelp1/status/2072367444111339553", "date": "2 Jul 2026, 00:11 WIB"}, {"num": "164", "label": "164", "title": "Rasio Perak/S&P 500 SILVER/SPX (1M) - tertolak di Fib 0,382, zona support awal (balasan)", "text": "164. Rasio Perak/S&P 500 SILVER/SPX (1M) - tertolak di Fib 0,382, zona support awal (balasan)\nWaktu posting: 2 Jun 2026, 04:39 WIB\nAnalisa: Jika pasar saham naik, perak ikut naik; jika saham mulai melemah, perak ikut turun. Rasio tertolak di Fib 0,382 dan ada zona support awal yang ditandai. Ia tetap menyukai perak dalam jangka panjang.\nData: SILVER/SPX 0,0098 (-0,88%); Fib 0,382 (0,0177); initial support zone 0,0092 dan 0,0082; monthly 200MA.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2061563407472771134\nGambar: /workspace/jthere-dashboard/more/final/2061563407472771134.jpg", "link": "https://x.com/JTheretohelp1/status/2061563407472771134", "date": "2 Jun 2026, 04:39 WIB"}, {"num": "188", "label": "188", "title": "Perak (1M) - tertolak dari atas channel jangka panjang (balasan)", "text": "188. Perak (1M) - tertolak dari atas channel jangka panjang (balasan)\nWaktu posting: 5 Feb 2026, 10:19 WIB\nAnalisa: Perak menembus rail atas channel jangka panjang lalu tertolak tajam (panah merah), dengan retracement Fib dari puncak. Pandangannya: jangka panjang bullish, jangka pendek bearish.\nData: Perak 76,6424 (-13,09%); Fib 0 = 122,0888; 0,236 = 96,0583; 0,382 = 79,9548; 0,5 = 66,9396; 0,618 = 53,9244; dasar channel 1 = 11,7904; level horizontal sekitar 49,21.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2019249527497322745\nGambar: /workspace/jthere-dashboard/more/final/2019249527497322745.jpg", "link": "https://x.com/JTheretohelp1/status/2019249527497322745", "date": "5 Feb 2026, 10:19 WIB"}, {"num": "192", "label": "192", "title": "Emas (1D) - tanda kelelahan pertama, shooting star", "text": "192. Emas (1D) - tanda kelelahan pertama, shooting star\nWaktu posting: 27 Jan 2026, 02:55 WIB\nAnalisa: Muncul tanda kelelahan pertama pada emas sejak reli dimulai, dengan candle harian yang berpotensi menjadi shooting star (dilingkari, dekat 5.120). Jangka panjang emas masih naik, tapi jangka pendek tidak bijak mengejar harga.\nData: Emas 5.021,695 (+0,68%); puncak shooting star sekitar 5.120.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2015876144801649021\nGambar: /workspace/jthere-dashboard/more/final/2015876144801649021.jpg", "link": "https://x.com/JTheretohelp1/status/2015876144801649021", "date": "27 Jan 2026, 02:55 WIB"}, {"num": "196", "label": "196", "title": "Perak (1D) - menembus $50 dan menuju $100", "text": "196. Perak (1D) - menembus $50 dan menuju $100\nWaktu posting: 23 Jan 2026, 08:42 WIB\nAnalisa: Butuh lebih dari 4 dekade penekanan agar perak bisa menembus dan bertahan di atas $50, tetapi kurang dari 4 bulan untuk naik dua kali lipat menuju $100. Ia bertanya apakah malam itu level $100 akan tercapai.\nData: Perak 98,6042 (+2,53%); level horizontal $50 dan $100.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2014514159971336634\nGambar: /workspace/jthere-dashboard/more/final/2014514159971336634.jpg", "link": "https://x.com/JTheretohelp1/status/2014514159971336634", "date": "23 Jan 2026, 08:42 WIB"}, {"num": "198", "label": "198", "title": "Emas vs yield Jepang 10 tahun - bergerak sangat mirip", "text": "198. Emas vs yield Jepang 10 tahun - bergerak sangat mirip\nWaktu posting: 21 Jan 2026, 01:37 WIB\nAnalisa: Chart dua sumbu menunjukkan harga emas mengikuti pergerakan yield obligasi Jepang 10 tahun dengan sangat mirip sejak 2024, dan keduanya naik tajam di awal 2026.\nData: Emas 4.720,79; yield Jepang 10 tahun 2,341%.\nNilai dashboard: rendah\nLink: https://x.com/JTheretohelp1/status/2013682256888447213\nGambar: /workspace/jthere-dashboard/more/final/2013682256888447213.jpg", "link": "https://x.com/JTheretohelp1/status/2013682256888447213", "date": "21 Jan 2026, 01:37 WIB"}, {"num": "200", "label": "200", "title": "Emas vs RSI - overbought jangka pendek", "text": "200. Emas vs RSI - overbought jangka pendek\nWaktu posting: 13 Jan 2026, 06:13 WIB\nAnalisa: Harga emas melonjak vertikal bersama RSI yang naik ke level sangat tinggi. Menurutnya emas overbought dalam jangka pendek, tetapi masih bernilai bagus dalam jangka panjang, dan kebijakan moneter sudah rusak.\nData: Emas 4.594,7081; RSI 93,8944.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2010852779984855334\nGambar: /workspace/jthere-dashboard/more/final/2010852779984855334.jpg", "link": "https://x.com/JTheretohelp1/status/2010852779984855334", "date": "13 Jan 2026, 06:13 WIB"}, {"num": "205", "label": "205", "title": "Perak (Daily) - Reli parabolik, tidak mau beli chart ini", "text": "205. Perak (Daily) - Reli parabolik, tidak mau beli chart ini\nWaktu posting: 26 Des 2025, 08:43 WIB\nAnalisa: Menjawab anggapan bahwa perak adalah \"meme coin\". Walau banyak berinvestasi di logam mulia dan percaya jangka panjang, ia sama sekali tidak mau membeli chart ini karena harganya naik vertikal/parabolik.\nData: Last 75,00875 (+3,15105, +4,39%); harga naik dari sekitar 20-an di awal 2024 ke 75.\nNilai dashboard: rendah\nLink: https://x.com/JTheretohelp1/status/2004367360103440867\nGambar: /workspace/jthere-dashboard/more/final/2004367360103440867.jpg", "link": "https://x.com/JTheretohelp1/status/2004367360103440867", "date": "26 Des 2025, 08:43 WIB"}, {"num": "206", "label": "206", "title": "Emas (3-Month) - Chart paling gila tahun ini, skala non-logaritmik", "text": "206. Emas (3-Month) - Chart paling gila tahun ini, skala non-logaritmik\nWaktu posting: 23 Des 2025, 09:29 WIB\nAnalisa: Chart emas skala non-logaritmik disebut chart paling gila tahun ini. Menurutnya, menganggap sistem keuangan baik-baik saja berarti tidak tahu apa-apa, dan chart ini akan terus naik selama badan fiskal dan moneter melanjutkan permainan uang kertasnya.\nData: Last 4.485,994; puncak 1980 sekitar 850; puncak 2011 sekitar 1.920; puncak 2025 di atas 4.400.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2003291914376974755\nGambar: /workspace/jthere-dashboard/more/final/2003291914376974755.jpg", "link": "https://x.com/JTheretohelp1/status/2003291914376974755", "date": "23 Des 2025, 09:29 WIB"}, {"num": "208", "label": "208", "title": "Dow/Gold Ratio (6-Month) - Menuju rasio 1, emas lebih unggul dari saham (balasan)", "text": "208. Dow/Gold Ratio (6-Month) - Menuju rasio 1, emas lebih unggul dari saham (balasan)\nWaktu posting: 20 Des 2025, 08:58 WIB\nAnalisa: Saat rasio Dow terhadap emas mencapai \"1\", barulah waktunya menjual emas untuk membeli saham, tidak sedetik pun sebelumnya. Untuk waktu dekat: emas lebih baik dari saham. Support sudah lama ditembus, jadi pergerakan ini sedang terjadi. Chart menandai kegagalan di golden ratio, puncak terakhir emas 2011, dan garis tren naik yang tertembus.\nData: Last 11,09; Fib 1 (44,85); 0,786 (28,90); 0,618 (20,47); 0,5 (16,07); 0,382 (12,61); 0,236 (9,34); 0 (5,75); target garis rasio 1,00.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2002196810144579674\nGambar: /workspace/jthere-dashboard/more/final/2002196810144579674.jpg", "link": "https://x.com/JTheretohelp1/status/2002196810144579674", "date": "20 Des 2025, 08:58 WIB"}, {"num": "216", "label": "216", "title": "Rasio Yield US 10 Tahun / Bitcoin (Weekly) - Breakout falling wedge di puncak Bitcoin (balasan)", "text": "216. Rasio Yield US 10 Tahun / Bitcoin (Weekly) - Breakout falling wedge di puncak Bitcoin (balasan)\nWaktu posting: 6 Des 2025, 00:26 WIB\nAnalisa: Konfluensi untuk chart orang lain. Pada rasio yield 10 tahun terhadap Bitcoin, saat rasio naik, Bitcoin turun. Breakout falling wedge bullish terjadi tepat di puncak Bitcoin. Chart juga menandai \"Beginning of Bitcoin Bear Market\" dan MACD center line cross bullish pada 2022, dengan lingkaran di kanan bawah menandai cross yang serupa sekarang.\nData: Last 0,00043 (+0,00004, +10,41%); EMA(20) 0,0004; MA(50) 0,0004; MA(200) 0,0010.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1996994555560808715\nGambar: /workspace/jthere-dashboard/more/final/1996994555560808715.jpg", "link": "https://x.com/JTheretohelp1/status/1996994555560808715", "date": "6 Des 2025, 00:26 WIB"}, {"num": "238", "label": "238", "title": "SPDR S&P Oil & Gas Exploration & Production ETF / XOP (1M) - inverted H&S, back test neckline bisa bullish (balasan)", "text": "238. SPDR S&P Oil & Gas Exploration & Production ETF / XOP (1M) - inverted H&S, back test neckline bisa bullish (balasan)\nWaktu posting: 24 Nov 2026, 23:38 WIB\nAnalisa: Balasan \"What if, Guilherme?\". Ini XOP bulanan. Oscillator masih terlihat buruk di timeframe tinggi, tetapi back test ke neckline dan MA bulanan (bersama back test shelf volume terbesar di chart) akan cukup bullish. Pengukuran inverted H&S akan membawa harga ke puncak sebelumnya (hampir 80% lebih tinggi). Chart menandai LS, Head, RS dari inverted H&S, neckline, zona RESISTANCE di atas, zona hijau \"MA's, Vol Shelf AND Neckline\", label \"Back test MA'S, Vol Shelf AND Neckline\", kotak pengukuran, dan inset skema inverted H&S dengan target.\nData: XOP 166,44 (-18,32%); pengukuran inverted H&S dan potensi double top 115,77 (76,56%); Fibonacci 0,786 (215,91), 0,382 (117,88), 0,236 (82,45); hampir 80% lebih tinggi menurut teks.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2125267737391874287\nGambar: /workspace/jthere-dashboard/more3/final/2125267737391874287.jpg", "link": "https://x.com/JTheretohelp1/status/2125267737391874287", "date": "24 Nov 2026, 23:38 WIB"}, {"num": "243", "label": "243", "title": "Emas / Gold (1D) - masih berpeluang turun lebih jauh meski ada divergensi positif kecil di RSI mingguan", "text": "243. Emas / Gold (1D) - masih berpeluang turun lebih jauh meski ada divergensi positif kecil di RSI mingguan\nWaktu posting: 16 Nov 2026, 23:03 WIB\nAnalisa: Meski ada divergensi positif kecil pada RSI mingguan, emas masih berpeluang turun lebih jauh. Komunitas 7th Key berhasil mengidentifikasi puncaknya pada Desember, tetapi banyak investor ritel terus rugi karena membeli setiap dip. Meski bounce sementara diperkirakan terjadi, mereka masih menunggu target low akhir yang diidentifikasi beberapa bulan lalu. Chart (disebut Gold-Weekly di teks, header chart 1D) menandai \"Top call\", gelombang i-v dan a-b-c / (A)(B)(C), \"Textbook B-wave Retrace\", kotak \"Fibonacci Measurement of C-Wave Low\", dan garis merah horizontal \"Point of Control Below June 30th Low, Also equated to Fib Measurement\" di sekitar 3.311 dengan target (C).\nData: Gold 3.857,73 (-0,67%); Top call; Fibonacci 1 (4.900,60), 0,786 (4.679,36), 0,618 (4.399,21), 0,5 (4.149,11), 0,382 (4.102,57), 0,236 (3.949,10), 0 (3.796,72); retrace 0,786 (4.679,36), 0,5 (3.936,88), 0,618 (3.777,88), 0,786 (3.562,52); target C 1 (3.305,87), garis 3.311,45.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2122359909652074870\nGambar: /workspace/jthere-dashboard/more3/final/2122359909652074870.jpg", "link": "https://x.com/JTheretohelp1/status/2122359909652074870", "date": "16 Nov 2026, 23:03 WIB"}, {"num": "261", "label": "261", "title": "Emas / Gold - perhatikan emas yang menembus garis tren", "text": "261. Emas / Gold - perhatikan emas yang menembus garis tren\nWaktu posting: 17 Oct 2025, 06:37 WIB\nAnalisa: Posting hanya bertuliskan \"Pay attention\". Chart emas menampilkan garis tren naik jangka panjang dan dua kotak merah: kotak pertama menyoroti lonjakan awal 2025, kotak kedua lonjakan terbaru yang menembus garis tren ke atas hingga sekitar 4.240.\nData: Gold 4.243,30; garis tren naik; dua kotak merah sorotan.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/1978968455714918553\nGambar: /workspace/jthere-dashboard/more3/final/1978968455714918553.jpg", "link": "https://x.com/JTheretohelp1/status/1978968455714918553", "date": "17 Oct 2025, 06:37 WIB"}, {"num": "262", "label": "262", "title": "S&P 500 dan Dow vs Emas (Weekly) - dalam uang riil (emas), indeks saham AS sedang bear market", "text": "262. S&P 500 dan Dow vs Emas (Weekly) - dalam uang riil (emas), indeks saham AS sedang bear market\nWaktu posting: 14 Oct 2025, 20:55 WIB\nAnalisa: \"What Bull Market?\" Jika dihitung dalam uang riil (emas), Dow Jones Industrials dan S&P 500 sedang bear market. Menurutnya Wall Street, Departemen Keuangan AS, dan The Fed adalah pesulap terbaik yang menciptakan ilusi kekayaan lewat debasement mata uang. Chart menampilkan dua rasio mingguan, S&P 500 vs Gold dan Dow vs Gold, sejak 1962, dengan garis putus-putus biru yang menunjukkan rasio turun dari area 2021-2022.\nData: S&P 500 vs Gold 1,666; Dow vs Gold 11,53; data 8 Oct 2025.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1978097339916075274\nGambar: /workspace/jthere-dashboard/more3/final/1978097339916075274.jpg", "link": "https://x.com/JTheretohelp1/status/1978097339916075274", "date": "14 Oct 2025, 20:55 WIB"}];
const SPRITES: Record<string, Spr> = {"138": {"s": "logam2_a", "x": 0.00142, "y": 0.001255, "w": 0.331439, "h": 0.151883, "ar": 1.92837, "pw": 700, "ph": 363}, "150": {"s": "logam2_a", "x": 0.33428, "y": 0.001255, "w": 0.331439, "h": 0.142678, "ar": 2.05279, "pw": 700, "ph": 341}, "152": {"s": "logam2_a", "x": 0.66714, "y": 0.001255, "w": 0.331439, "h": 0.15523, "ar": 1.88679, "pw": 700, "ph": 371}, "154": {"s": "logam2_a", "x": 0.00142, "y": 0.157741, "w": 0.331439, "h": 0.159414, "ar": 1.83727, "pw": 700, "ph": 381}, "157": {"s": "logam2_a", "x": 0.33428, "y": 0.157741, "w": 0.331439, "h": 0.136402, "ar": 2.14724, "pw": 700, "ph": 326}, "159": {"s": "logam2_a", "x": 0.66714, "y": 0.157741, "w": 0.331439, "h": 0.117155, "ar": 2.5, "pw": 700, "ph": 280}, "164": {"s": "logam2_a", "x": 0.00142, "y": 0.31841, "w": 0.331439, "h": 0.151883, "ar": 1.92837, "pw": 700, "ph": 363}, "188": {"s": "logam2_a", "x": 0.33428, "y": 0.31841, "w": 0.331439, "h": 0.135565, "ar": 2.16049, "pw": 700, "ph": 324}, "192": {"s": "logam2_a", "x": 0.00142, "y": 0.471548, "w": 0.330966, "h": 0.527197, "ar": 0.55476, "pw": 699, "ph": 1260}, "196": {"s": "logam2_a", "x": 0.66714, "y": 0.31841, "w": 0.331439, "h": 0.121339, "ar": 2.41379, "pw": 700, "ph": 290}, "198": {"s": "logam2_b", "x": 0.00142, "y": 0.001068, "w": 0.331439, "h": 0.169811, "ar": 1.46751, "pw": 700, "ph": 477}, "200": {"s": "logam2_b", "x": 0.33428, "y": 0.001068, "w": 0.331439, "h": 0.173727, "ar": 1.43443, "pw": 700, "ph": 488}, "205": {"s": "logam2_b", "x": 0.00142, "y": 0.550374, "w": 0.331439, "h": 0.44393, "ar": 0.56135, "pw": 700, "ph": 1247}, "206": {"s": "logam2_b", "x": 0.33428, "y": 0.550374, "w": 0.330966, "h": 0.448558, "ar": 0.55476, "pw": 699, "ph": 1260}, "208": {"s": "logam2_b", "x": 0.66714, "y": 0.001068, "w": 0.331439, "h": 0.10858, "ar": 2.29508, "pw": 700, "ph": 305}, "216": {"s": "logam2_b", "x": 0.00142, "y": 0.175863, "w": 0.331439, "h": 0.210751, "ar": 1.18243, "pw": 700, "ph": 592}, "238": {"s": "logam2_b", "x": 0.33428, "y": 0.175863, "w": 0.331439, "h": 0.129227, "ar": 1.92837, "pw": 700, "ph": 363}, "243": {"s": "logam2_b", "x": 0.66714, "y": 0.175863, "w": 0.331439, "h": 0.129227, "ar": 1.92837, "pw": 700, "ph": 363}, "261": {"s": "logam2_b", "x": 0.00142, "y": 0.387682, "w": 0.331439, "h": 0.11748, "ar": 2.12121, "pw": 700, "ph": 330}, "262": {"s": "logam2_b", "x": 0.33428, "y": 0.387682, "w": 0.331439, "h": 0.161623, "ar": 1.54185, "pw": 700, "ph": 454}};
const SHEETS: Record<string, string> = {"logam2_a": "../assets/7c5e8bcf52e9bc8efa4d093c.webp", "logam2_b": "../assets/efe73e930d37a42989d78737.webp"};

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
