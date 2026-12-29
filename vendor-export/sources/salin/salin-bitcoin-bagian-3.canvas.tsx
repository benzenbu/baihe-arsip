import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Bitcoin bagian 3";
const SUB = "13 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":true,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "139", "label": "139", "title": "Bitcoin (2W) - Gartley Pattern, gelombang 3 kembali ke 0,382 (balasan)", "text": "139. Bitcoin (2W) - Gartley Pattern, gelombang 3 kembali ke 0,382 (balasan)\nWaktu posting: 30 Okt 2026, 05:00 WIB\nAnalisa: Ia melihat alasan mereka long di 58K, tetapi gelombang 3 kini kembali ke 0,382 yang merupakan titik terminasi Expanded Flat. Selain itu (tidak ditampilkan) banyak momentum bearish yang berbalik turun, misalnya Stochastic mingguan, yang sulit dibalikkan. Panel bawah: HTF Momentum Waning at GMMA & .382 Fib.\nData: BTC 79.005,01 (-1,30%); Fibonacci 0 (126.047,50), 0,786 (110.773,66), 0,618 (99.396,11), 0,5 (91.404,74), 0,382 (83.413,37), 0,236 (73.525,74); titik 2 di 0,786 (79.207,61) dan titik 0 bawah 1 (15.691,40); 0,382 / 0,754 / 0,609 / 0,754 ditandai pada pola.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2115926777444860278\nGambar: /workspace/jthere-dashboard/more/final/2115926777444860278.jpg", "link": "https://x.com/JTheretohelp1/status/2115926777444860278", "date": "30 Okt 2026, 05:00 WIB"}, {"num": "140", "label": "140", "title": "Bitcoin (1W) - Weekly Gartley Pattern dengan kriteria ketat Fibonacci (balasan)", "text": "140. Bitcoin (1W) - Weekly Gartley Pattern dengan kriteria ketat Fibonacci (balasan)\nWaktu posting: 30 Okt 2026, 04:52 WIB\nAnalisa: Gartley punya kepatuhan ketat pada Fibonacci, dan salah satu kriterianya adalah gelombang ke-3. Ia mungkin tergoda pada 0,618 yang lebih tinggi jika bukan karena banyak data teknikal lain yang sangat sulit diabaikan.\nData: BTC 78.947,25 (-1,37%); Fibonacci 1 (125.855,70), 0,786 (111.294,70), 0,5 (91.834,68), 0,382 (83.805,72), 0,236 (73.871,59), 1 (57.813,67); 0,387 / 0,609 / 0,754 ditandai pada pola.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2115924873281221103\nGambar: /workspace/jthere-dashboard/more/final/2115924873281221103.jpg", "link": "https://x.com/JTheretohelp1/status/2115924873281221103", "date": "30 Okt 2026, 04:52 WIB"}, {"num": "141", "label": "141", "title": "Bitcoin (1W) - Megaphone Pattern dengan Gaussian Channel (balasan)", "text": "141. Bitcoin (1W) - Megaphone Pattern dengan Gaussian Channel (balasan)\nWaktu posting: 30 Okt 2026, 03:33 WIB\nAnalisa: Ia menulis \"Watch and learn\". Chart menunjukkan Bitcoin Megaphone Pattern mingguan (skala harga linear dengan Gaussian Channel), dengan puncak 2017, 2021 dan 2025 di rail atas serta low di rail bawah, dan panah kuning ke bawah menuju rail bawah megaphone.\nData: BTC 65.127,85 (-1,43%) (label di chart); puncak 2017, 2021, 2025; rail atas 122.097,81; inset \"The megaphone pattern - simplified\".\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2115904843625730380\nGambar: /workspace/jthere-dashboard/more/final/2115904843625730380.jpg", "link": "https://x.com/JTheretohelp1/status/2115904843625730380", "date": "30 Okt 2026, 03:33 WIB"}, {"num": "142", "label": "142", "title": "Bitcoin CME Futures (1W) - hidden bearish divergence, invalidasi di atas high Januari (balasan)", "text": "142. Bitcoin CME Futures (1W) - hidden bearish divergence, invalidasi di atas high Januari (balasan)\nWaktu posting: 29 Okt 2026, 00:44 WIB\nAnalisa: Chart mingguan futures sebagai referensi, yang menurutnya juga berlaku di spot. Untuk membatalkan hidden bearish divergence, harga Bitcoin perlu melewati high Januari, yang juga merupakan 1,618 dari Expanded Flat yang ia bahas sebelumnya. Jika lewat, itu sangat bullish. Namun ia melihat Bitcoin kesulitan saat pasar tradisional mulai membentuk puncak.\nData: BTC futures 80.835 (-0,76%); anotasi Hidden Bearish Divergence (HIGH, HH); Bull Market / Bear Market; Primary Trend; volume profile di kanan.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2115500068463604055\nGambar: /workspace/jthere-dashboard/more/final/2115500068463604055.jpg", "link": "https://x.com/JTheretohelp1/status/2115500068463604055", "date": "29 Okt 2026, 00:44 WIB"}, {"num": "143", "label": "143", "title": "Bitcoin (1W) - complex H&S dengan double top, stochastic mingguan rolling over (balasan)", "text": "143. Bitcoin (1W) - complex H&S dengan double top, stochastic mingguan rolling over (balasan)\nWaktu posting: 28 Okt 2026, 21:44 WIB\nAnalisa: Chart mingguan kompleks H&S: Left Shoulder 1 dan 2, Double Top = Head of H&S dengan Gravestone Doji Top 2, High = Right Shoulder 1, Lower High = Right Shoulder 2. Garis vertikal putus-putus merah menandai garis stochastic yang memuncak di siklus bearish, dan stochastic mingguan sedang rolling over. Jika Major Support Zone hilang, bearish.\nData: BTC 80.482,88 (+0,54%); Major Support Zone sekitar 57.500-65.500; puncak sekitar 120.000-126.000.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2115454723293884783\nGambar: /workspace/jthere-dashboard/more/final/2115454723293884783.jpg", "link": "https://x.com/JTheretohelp1/status/2115454723293884783", "date": "28 Okt 2026, 21:44 WIB"}, {"num": "144", "label": "144", "title": "Bitcoin (1D) - complex H&S, expanded flat berakhir tepat di Fib 1,272 (balasan)", "text": "144. Bitcoin (1D) - complex H&S, expanded flat berakhir tepat di Fib 1,272 (balasan)\nWaktu posting: 24 Okt 2026, 22:19 WIB\nAnalisa: Menurutnya harga akan jauh lebih rendah. Ada expanded flat yang berakhir tepat di Fib 1,272 dan hidden bearish divergence besar di chart mingguan. Ini analisanya sebelum harga mulai anjlok. Chart harian menunjukkan complex H&S dengan bearish divergence dan hidden bearish divergence pada RSI dan stochastic. Hanya gambar pertama yang dipakai.\nData: BTC 82.855,79 (-4,22%); Double Top = Head of H&S dengan Shooting Star Top 1 dan Top 2; Left Shoulder 1 dan 2; Lower High = Right Shoulder 2; garis vertikal 7th Key Top Call 12th Nov '24.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2114014039026102593\nGambar: /workspace/jthere-dashboard/more/final/2114014039026102593.jpg", "link": "https://x.com/JTheretohelp1/status/2114014039026102593", "date": "24 Okt 2026, 22:19 WIB"}, {"num": "148", "label": "148", "title": "Bitcoin (1M) - basis line Bollinger Band bulanan jadi kunci, low belum terbentuk (balasan)", "text": "148. Bitcoin (1M) - basis line Bollinger Band bulanan jadi kunci, low belum terbentuk (balasan)\nWaktu posting: 19 Sep 2026, 00:39 WIB\nAnalisa: Tidak, artinya target sedikit lebih tinggi jika menembus 82.815. Ia berpendapat THE low masih belum terbentuk (bisa berubah dengan TA), tetapi untuk sekarang garis Basis dari BB bulanan sangat penting. Panah merah menunjuk garis Basis.\nData: BTC 80.633,82 (+2,27%); Fibonacci 0 (126.303,00), 0,236 (100.164,61), 0,382 (83.994,25), 0,5 (70.925,05), 0,618 (57.855,86), 0,786 (47.248,87), 1 (15.547,11); October 2025 High; Low at Golden Ratio; 2022 Low; level yang disebut 82.815.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2101003308592693352\nGambar: /workspace/jthere-dashboard/more/final/2101003308592693352.jpg", "link": "https://x.com/JTheretohelp1/status/2101003308592693352", "date": "19 Sep 2026, 00:39 WIB"}, {"num": "172", "label": "172", "title": "Bitcoin (1M) - siklus Hurst 1 bulan, puncak 2025 dan dasar siklus berikutnya (balasan)", "text": "172. Bitcoin (1M) - siklus Hurst 1 bulan, puncak 2025 dan dasar siklus berikutnya (balasan)\nWaktu posting: 6 Mar 2026, 23:19 WIB\nAnalisa: Menurutnya chart siklus Hurst miliknya, yang pernah menandai puncak dan dasar siklus sebelumnya, menunjukkan chart lawan bicara keliru. Siklus Hurst bukan sesuatu yang layak dilawan.\nData: BTC 96.478,98; puncak ditandai 2013, 2017, 2021, 2025; cycle low; garis hijau 9.722,98 dan garis merah 9,08 pada panel siklus.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2029955085883613464\nGambar: /workspace/jthere-dashboard/more/final/2029955085883613464.jpg", "link": "https://x.com/JTheretohelp1/status/2029955085883613464", "date": "6 Mar 2026, 23:19 WIB"}, {"num": "185", "label": "185", "title": "Bitcoin (1M) - tren 10 tahun jebol, stochastic bulanan (balasan)", "text": "185. Bitcoin (1M) - tren 10 tahun jebol, stochastic bulanan (balasan)\nWaktu posting: 11 Feb 2026, 09:21 WIB\nAnalisa: Bitcoin menembus garis tren naik 10 tahun (ditandai \"Whoops\"), sama seperti di puncak siklus sebelumnya yang diikuti bear market. Stochastic bulanan baru keluar dari area jenuh beli. Ia yakin harga akan di bawah $70K pada November 2026, dan stochastic/RSI bulanan menunjukkan penurunan yang lebih lama.\nData: BTC 68.972,4 (+0,27%); target dari teks: di bawah $70K pada November 2026.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2021409307888320753\nGambar: /workspace/jthere-dashboard/more/final/2021409307888320753.jpg", "link": "https://x.com/JTheretohelp1/status/2021409307888320753", "date": "11 Feb 2026, 09:21 WIB"}, {"num": "187", "label": "187", "title": "Bitcoin (1D) - retrace rally menuju 80K setelah anjlok (balasan)", "text": "187. Bitcoin (1D) - retrace rally menuju 80K setelah anjlok (balasan)\nWaktu posting: 6 Feb 2026, 04:34 WIB\nAnalisa: Setelah anjlok, Bitcoin biasanya mengalami retrace rally sebesar 0,5 sampai 0,786 Fib dari leg turun pertama. Jika memantul, targetnya sekitar 80K, apalagi karena itu bekas lantai harga. Chart menunjukkan hitungan gelombang (1)-(5) dengan proyeksi turun lanjutan ke gelombang (5).\nData: BTC 63.661,34 (+0,21%); Fib 1,618 = 120.474,92; 1 = 98.225,41; 0,786 = 90.520,88; 0,618 = 84.472,47; 0,5 = 80.224,18; 0,382 = 75.975,89; 0,236 = 70.119,53; 0 = 62.222,96; target retrace dari teks sekitar 80K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2019524949539733780\nGambar: /workspace/jthere-dashboard/more/final/2019524949539733780.jpg", "link": "https://x.com/JTheretohelp1/status/2019524949539733780", "date": "6 Feb 2026, 04:34 WIB"}, {"num": "211", "label": "211", "title": "Bitcoin (Weekly) - Top 3 dan retrace rally sebelum turun (balasan)", "text": "211. Bitcoin (Weekly) - Top 3 dan retrace rally sebelum turun (balasan)\nWaktu posting: 18 Des 2025, 07:26 WIB\nAnalisa: Retrace memang terjadi, lalu setelah itu rasa sakit yang sebenarnya. Pantau MA dan ingat MACD bulanan sudah berbalik turun; setiap kali MACD bear cross, itu adalah puncak. Chart membandingkan siklus 2021 (Top 1-3, retrace rally, lalu -63% setelah weekly MACD center line cross) dengan siklus sekarang yang membentuk Top 3 di bawah MA.\nData: Last 86.310,0; penurunan siklus sebelumnya -63% setelah weekly MACD center line cross; tanggal pembanding 07 Feb '22 dan 22 Dec '25.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2001449011706732903\nGambar: /workspace/jthere-dashboard/more/final/2001449011706732903.jpg", "link": "https://x.com/JTheretohelp1/status/2001449011706732903", "date": "18 Des 2025, 07:26 WIB"}, {"num": "219", "label": "219", "title": "Bitcoin (6H) - Roadmap distribusi Wyckoff sudah berjalan, menunggu reaksi di resistance (balasan)", "text": "219. Bitcoin (6H) - Roadmap distribusi Wyckoff sudah berjalan, menunggu reaksi di resistance (balasan)\nWaktu posting: 30 Nov 2025, 12:03 WIB\nAnalisa: Roadmap biasanya dibiarkan terpasang sampai pergerakannya selesai. Roadmap ini berjalan dengan baik. Sekarang menunggu reaksi di area resistance. Chart menunjukkan skema distribusi Wyckoff (PSY, BC, ST, UT, AR, UTAD test 5/6 Okt, LPSY, SOW), cup di kiri, dan harga sudah turun di bawah garis 100.951,6 dan 97.796,5 menuju Phase E.\nData: Last 90.859,1; Resistance Lines sekitar 122.000; Support Lines sekitar 106.000-110.000; garis horizontal 100.951,6 dan 97.796,5.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/1994995646320071054\nGambar: /workspace/jthere-dashboard/more/final/1994995646320071054.jpg", "link": "https://x.com/JTheretohelp1/status/1994995646320071054", "date": "30 Nov 2025, 12:03 WIB"}, {"num": "223", "label": "223", "title": "Bitcoin (2-Week) - Siklus log growth arc: puncak Bitcoin sudah terjadi (balasan)", "text": "223. Bitcoin (2-Week) - Siklus log growth arc: puncak Bitcoin sudah terjadi (balasan)\nWaktu posting: 21 Nov 2025, 05:41 WIB\nAnalisa: Siapkan diri untuk retrace rally yang memancing orang masuk kembali, lalu dasar yang sebenarnya jebol. Manfaatkan retrace itu untuk pindah ke aset aman, atau short. Kesimpulannya: puncak Bitcoin sudah terjadi. Chart menandai cycle top 2013, 2017, 2021, 2025 di sepanjang log growth arc, dengan sine line untuk cycle tops dan Hearst cycle untuk cycle lows (HCL), jarak 1491, 1400, dan 1400 hari.\nData: Last 87.741; cycle top 27 Oct '25; cycle low sebelumnya 24 Oct '22.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1991637980122083529\nGambar: /workspace/jthere-dashboard/more/final/1991637980122083529.jpg", "link": "https://x.com/JTheretohelp1/status/1991637980122083529", "date": "21 Nov 2025, 05:41 WIB"}];
const SPRITES: Record<string, Spr> = {"139": {"s": "btc3", "x": 0.00142, "y": 0.001062, "w": 0.331439, "h": 0.12845, "ar": 1.92837, "pw": 700, "ph": 363}, "140": {"s": "btc3", "x": 0.33428, "y": 0.001062, "w": 0.331439, "h": 0.12845, "ar": 1.92837, "pw": 700, "ph": 363}, "141": {"s": "btc3", "x": 0.66714, "y": 0.001062, "w": 0.331439, "h": 0.185775, "ar": 1.33333, "pw": 700, "ph": 525}, "142": {"s": "btc3", "x": 0.00142, "y": 0.187898, "w": 0.331439, "h": 0.12845, "ar": 1.92837, "pw": 700, "ph": 363}, "143": {"s": "btc3", "x": 0.33428, "y": 0.187898, "w": 0.331439, "h": 0.12845, "ar": 1.92837, "pw": 700, "ph": 363}, "144": {"s": "btc3", "x": 0.66714, "y": 0.187898, "w": 0.331439, "h": 0.122081, "ar": 2.02899, "pw": 700, "ph": 345}, "148": {"s": "btc3", "x": 0.00142, "y": 0.31741, "w": 0.331439, "h": 0.120665, "ar": 2.05279, "pw": 700, "ph": 341}, "172": {"s": "btc3", "x": 0.33428, "y": 0.31741, "w": 0.331439, "h": 0.084572, "ar": 2.92887, "pw": 700, "ph": 239}, "185": {"s": "btc3", "x": 0.00142, "y": 0.553079, "w": 0.321023, "h": 0.44586, "ar": 0.5381, "pw": 678, "ph": 1260}, "187": {"s": "btc3", "x": 0.323864, "y": 0.553079, "w": 0.321023, "h": 0.44586, "ar": 0.5381, "pw": 678, "ph": 1260}, "211": {"s": "btc3", "x": 0.66714, "y": 0.31741, "w": 0.331439, "h": 0.107926, "ar": 2.29508, "pw": 700, "ph": 305}, "219": {"s": "btc3", "x": 0.00142, "y": 0.439137, "w": 0.331439, "h": 0.107573, "ar": 2.30263, "pw": 700, "ph": 304}, "223": {"s": "btc3", "x": 0.33428, "y": 0.439137, "w": 0.331439, "h": 0.11288, "ar": 2.19436, "pw": 700, "ph": 319}};
const SHEETS: Record<string, string> = {"btc3": "../assets/6dd021adc0c4298e5d071dbb.webp"};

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
