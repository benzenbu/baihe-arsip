import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Bitcoin bagian 1";
const SUB = "25 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":true,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "R01", "label": "01", "title": "BITCOIN (BTC/USD, 2-mingguan) - Target Gartley & Fibonacci ABC", "text": "01. BITCOIN (BTC/USD, 2-mingguan) - Target Gartley & Fibonacci ABC\nWaktu posting: 7 Des 2026, 12.54 WIB\nAnalisa: pengukuran Fibonacci A->B->C, 2-week 200SMA\nHarga saat chart dibuat: 47.690\nFibonacci: 0 = 87.752,84 | 0,236 = 73.086,19 | 0,382 = 65.267,80 | 0,5 = 59.564,30 | 0,618 = 54.359,20 | 0,786 = 47.723,54 | 1 = 40.430,66\nInti: harga berhenti di area 0,786 (47.723). Teks postingan: \"2-Week 200SMA held\", \"Fib measurement hit (A->B->C)\", \"Gartley pattern target achieved\", \"Will this be the ultimate low? No.\"\nCatatan: pola Gartley-nya tidak digambar di chart, hanya disebut di teks.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2129816899517083684", "link": "https://x.com/JTheretohelp1/status/2129816899517083684", "date": "7 Des 2026, 12.54 WIB"}, {"num": "R02", "label": "02", "title": "BITCOIN (BTC/USD, 4 jam) - Zona Fibonacci & AB = BC", "text": "02. BITCOIN (BTC/USD, 4 jam) - Zona Fibonacci & AB = BC\nWaktu posting: 12 Des 2026, 00.48 WIB\nAnalisa: zona Fibonacci 0,5-0,786 sebagai support, pola AB = BC\nHarga saat chart dibuat: 46.402,7\nRetracement: 0 = 51.135,9 | 0,236 = 48.462,7 | 0,382 = 46.879,5 | 0,5 = 45.637,7 | 0,618 = 44.428,9 | 0,786 = 42.762,8 | 1 = 40.730,8\nProyeksi naik: 0 = 45.582,5 | 0,236 = 48.118,1 | 0,382 = 49.756,9 | 0,5 = 51.122,1 | 0,618 = 52.524,8 | 0,786 = 54.588,4 | 1 = 57.354,9\nLabel pengukuran (C): +11.797,2 (+25,88%)\nTeks postingan: pengukuran Fibonacci = 57K, zona supply = 60K, rally ke 57K-60K sebelum turun lagi. Hanya break di bawah 40K yang membatalkan.\nNilai dashboard: sangat tinggi (support, target, dan invalidasi jelas)\nLink: https://x.com/JTheretohelp1/status/2131446040196698516", "link": "https://x.com/JTheretohelp1/status/2131446040196698516", "date": "12 Des 2026, 00.48 WIB"}, {"num": "R03", "label": "03", "title": "BITCOIN (BTC/USD, 4 jam) - Update retrace", "text": "03. BITCOIN (BTC/USD, 4 jam) - Update retrace\nWaktu posting: 19 Des 2026, 01.42 WIB\nAnalisa: Fibonacci retracement, pengukuran A->B->C, zona resistance\nHarga saat chart dibuat: 45.347,0\nRetracement: 0 = 50.969,8 | 0,236 = 48.345,9 | 0,382 = 46.789,5 | 0,5 = 45.568,9 | 0,618 = 44.380,2 | 0,786 = 42.741,1 | 1 = 40.740,5\nProyeksi: 0,236 = 44.794,7 | 0,382 = 46.296,4 | 0,5 = 47.510,1 | 0,618 = 48.723,8 | 0,786 = 50.451,8 | 1 = 52.652,9\nResistance 1 sekitar 47.300, resistance 2 sekitar 60.000\nTeks postingan: target Fibonacci 53.000, zona retrace maksimum 57.000-60.000, invalidasi jika break tegas di bawah 40.000\nNilai dashboard: sangat tinggi (update terbaru)\nLink: https://x.com/JTheretohelp1/status/2133996387327152278", "link": "https://x.com/JTheretohelp1/status/2133996387327152278", "date": "19 Des 2026, 01.42 WIB"}, {"num": "R04", "label": "04", "title": "BITCOIN (BTC/USD, 1 jam) - Roadmap", "text": "04. BITCOIN (BTC/USD, 1 jam) - Roadmap\nWaktu posting: 17 Des 2026, 22.04 WIB\nAnalisa: pola ABC, Fibonacci retracement, proyeksi target\nHarga saat chart dibuat: 42.774,4\nRetracement: 0 = 51.187,4 | 0,236 = 48.444,9 | 0,382 = 46.867,6 | 0,5 = 45.630,5 | 0,618 = 44.426,0 | 0,786 = 42.765,8 | 1 = 40.740,5\nProyeksi: 0,236 = 45.088,5 | 0,382 = 46.582,2 | 0,5 = 47.795,9 | 0,618 = 49.009,6 | 0,786 = 50.737,6\nLabel pengukuran (C): +10.332,4 (+24,24%)\nAda kotak lampu lalu lintas (hijau/kuning/merah) yang artinya tidak dijelaskan. Teks postingan hanya \"Roadmap given for FREE!\"\nCatatan: resolusi gambarnya kecil.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2133579085335175470", "link": "https://x.com/JTheretohelp1/status/2133579085335175470", "date": "17 Des 2026, 22.04 WIB"}, {"num": "R05", "label": "05", "title": "BITCOIN (BTC/USD, mingguan) - Elliott Wave Expanded Flat", "text": "05. BITCOIN (BTC/USD, mingguan) - Elliott Wave Expanded Flat\nWaktu posting: 14 Nov 2026, 22.10 WIB\nAnalisa: Expanded Flat (koreksi 3-3-5), ekstensi Fibonacci\nHarga saat chart dibuat: 84.583,50\nLevel: 1,618 = 95.196,67 | 1,382 = 89.725,38 | 1,236 = 86.340,60 | 1 = 80.865,31 | 0,786 = 75.908,05 | 0,618 = 72.013,24 | 0,5 = 69.277,59 | 0,382 = 66.541,95 | 0 = 57.685,87\nInvalidasi: \"ONLY A MOVE OVER THE 1.618 INVALIDATES THIS PATTERN\"\nAnotasi: \"Low called by 7th Key Financial, we rallied $30K\". Teks postingan mengklaim memanggil top 126K, low 57K, rally 30K, dan top 87K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2121621704434716911", "link": "https://x.com/JTheretohelp1/status/2121621704434716911", "date": "14 Nov 2026, 22.10 WIB"}, {"num": "R12", "label": "12", "title": "BITCOIN (BTC/USD, bulanan) - Head & Shoulders", "text": "12. BITCOIN (BTC/USD, bulanan) - Head & Shoulders\nWaktu posting: 1 Des 2026, 22.08 WIB\nAnalisa: head & shoulders, monthly 50MA, penolakan ganda di monthly 20MA (BB basis line)\nHarga saat chart dibuat: 77.155,67\nNeckline: sekitar 58.000\nTarget: sekitar 27.026,68\nTeks postingan: BTC kehilangan monthly 50MA dan ditolak dua kali di BB basis line bulanan. Outlook jangka panjang tetap bearish.\nNilai dashboard: sedang-tinggi\nLink: https://x.com/JTheretohelp1/status/2127782004863177113", "link": "https://x.com/JTheretohelp1/status/2127782004863177113", "date": "1 Des 2026, 22.08 WIB"}, {"num": "C3", "label": "CADANGAN C", "title": "Bitcoin, skema distribusi Wyckoff", "text": "CADANGAN C. Bitcoin, skema distribusi Wyckoff\nWaktu posting: 15 Nov 2026, 00.25 WIB\nLink: https://x.com/JTheretohelp1/status/2121655850641031347", "link": "https://x.com/JTheretohelp1/status/2121655850641031347", "date": "15 Nov 2026, 00.25 WIB"}, {"num": "001", "label": "001", "title": "BITCOIN (BTC/USD, 4 jam) - Tag GMMA & Fibonacci retracement", "text": "001. BITCOIN (BTC/USD, 4 jam) - Tag GMMA & Fibonacci retracement\nWaktu posting: 12 Okt 2026, 19.10 WIB\nAnalisa: Fibonacci retracement + Guppy Multiple Moving Average (GMMA)\nHarga saat chart dibuat: 83.814,5\nFibonacci: 1 = 86.661,6 | 0,786 = 85.308,3 | 0,618 = 84.246,0 | 0,5 = 83.499,8 | 0,382 = 82.753,6 | 0,236 = 81.330,3 | 0 = 80.337,9\nInti: panah merah menandai penolakan di area 0,5-0,618\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2109617600602714519", "link": "https://x.com/JTheretohelp1/status/2109617600602714519", "date": "12 Okt 2026, 19.10 WIB"}, {"num": "002", "label": "002", "title": "BITCOIN (BTC/USD, 1 hari) - Potential Expanded Flat", "text": "002. BITCOIN (BTC/USD, 1 hari) - Potential Expanded Flat\nWaktu posting: 8 Okt 2026, 21.23 WIB\nAnalisa: koreksi Expanded Flat (gelombang 1-5), ekstensi Fibonacci\nHarga saat chart dibuat: 83.941,15\nLevel: 1,618 = 97.277,02 | 1,382 = 90.154,31 | 1,236 = 86.611,50 | 1 = 79.713,65 | 0,786 = 73.740,43 | 0,236 = sekitar 62.319 (kurang jelas) | 0 = 57.756,59\nGaris 97.303,11: \"Level to gain to enter a new Bull M.\" / \"1.618 = Under January High\"\nTeks postingan: \"C-Wave high hasn't been eclipsed, so expanded flat remains in play. Invalidation only above 97K (1.618 Fib); validation below 74K (4th wave low).\"\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2108201582214996350", "link": "https://x.com/JTheretohelp1/status/2108201582214996350", "date": "8 Okt 2026, 21.23 WIB"}, {"num": "003", "label": "003", "title": "BITCOIN (BTC/USD, 3 hari) - Fraktal 2021/2022 vs 2026", "text": "003. BITCOIN (BTC/USD, 3 hari) - Fraktal 2021/2022 vs 2026\nWaktu posting: 7 Okt 2026, 19.41 WIB\nAnalisa: perbandingan struktur retrace 2021/2022 vs 2026, hidden bearish divergence\nData: dulu -52% lalu \"+48% Rally\"; sekarang -54% lalu \"+50% Rally\"\nFib inset kiri: 1 = 88.644,21 | 0,786 = 81.853,10 | 0,618 = 78.705,36 | 0,5 = 76.387,4 | 0,382 = 74.068,91 | 0,236 = 71.755,10 | 0 = 67.978,00\nFib inset kanan: 1 = 114.359,39 | 0,786 = 103.022 | 0,618 = 96.874,46 | 0,5 = 92.927,42 | 0,382 = 88.997,89 | 0,236 = 84.290,48 | 0 = 77.648,90\nTeks postingan: 7th Key menangkap peluang bullish di 58K yang naik ke 87K\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2107813525913485592", "link": "https://x.com/JTheretohelp1/status/2107813525913485592", "date": "7 Okt 2026, 19.41 WIB"}, {"num": "004", "label": "004", "title": "BITCOIN (BTC/USD, 3 hari) - 2021 Top/Retrace vs sekarang", "text": "004. BITCOIN (BTC/USD, 3 hari) - 2021 Top/Retrace vs sekarang\nWaktu posting: 1 Okt 2026, 07.37 WIB\nAnalisa: Fibonacci retracement dari top, analogi top 2021 dan retrace 2022\nHarga saat chart dibuat: 83.427,77\nFibonacci: 1 = 126.084,41 | 0,786 = sekitar 106.650 (kurang jelas) | 0,618 = 93.531 | 0,5 = 85.288,85 | 0,382 = 77.772 | 0,236 = 69.383 | 0 = 57.692,97\nInti: tanda X di puncak lalu panah merah ke bawah\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2105457123123708117", "link": "https://x.com/JTheretohelp1/status/2105457123123708117", "date": "1 Okt 2026, 07.37 WIB"}, {"num": "005", "label": "005", "title": "BITCOIN (BTC/USD, 1 hari) - Fib dari swing high Januari ke swing low Juli", "text": "005. BITCOIN (BTC/USD, 1 hari) - Fib dari swing high Januari ke swing low Juli\nWaktu posting: 22 Sep 2026, 21.11 WIB\nAnalisa: Fibonacci retracement, bearish divergence\nHarga saat chart dibuat: 86.148,65\nFibonacci: 1 = 97.913,27 | 0,786 = 87.418,70 | 0,618 = 79.974,38 | 0,5 = 75.127,92 | 0,382 = 70.575,17 | 0,236 = 65.322,11 | 0 = 57.644,95\nInti: tanda X di dekat 0,786. Teks: level 2,618 sejajar dengan 0,786 dari swing high terakhir; bagi bull, level yang harus direbut tetap Monthly BB.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2102400293124088180", "link": "https://x.com/JTheretohelp1/status/2102400293124088180", "date": "22 Sep 2026, 21.11 WIB"}, {"num": "054", "label": "054", "title": "BITCOIN (2 minggu) - Siklus Sine & Hurst", "text": "054. BITCOIN (2 minggu) - Siklus Sine & Hurst\nWaktu posting: 7 Agu 2026, 22.36 WIB\nAnalisa: siklus Sine Line dan Hurst\nData: chart dibagikan ulang untuk menjelaskan analisa siklus\nLink: https://x.com/JTheretohelp1/status/2085751857775882299", "link": "https://x.com/JTheretohelp1/status/2085751857775882299", "date": "7 Agu 2026, 22.36 WIB"}, {"num": "067", "label": "067", "title": "Bitcoin (Daily) - Kembali di bawah ribbon MA20/50", "text": "067. Bitcoin (Daily) - Kembali di bawah ribbon MA20/50\nWaktu posting: 14 Agu 2026, 21:08 WIB\nAnalisa: Harga kembali di bawah ribbon MA 20/50, DI- sudah melewati DI+ (panel atas), dan MACD harian mulai berbalik turun. Bagi bull, menjaga harga di atas support horizontal adalah kunci. Masih mungkin terbentuk inverted H&S.\nData: Last 62.590,59; EMA(20) 63.882,23; MA(50) 63.446,41; MA(200) 69.507,73; support horizontal sekitar 61.000. ADX 12,76; +DI 14,37; -DI 22,76.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2088266564340523349", "link": "https://x.com/JTheretohelp1/status/2088266564340523349", "date": "14 Agu 2026, 21:08 WIB"}, {"num": "091", "label": "091", "title": "Bitcoin (Daily) - DI- cross DI+, analog swing high Mei", "text": "091. Bitcoin (Daily) - DI- cross DI+, analog swing high Mei\nWaktu posting: 18 Okt 2026, 21:59 WIB\nAnalisa: Harga saat ini berada di posisi yang sama relatif terhadap moving average harian seperti bulan Mei saat swing high terakhir, ketika DI- memotong DI+ (sinyal bearish bagi harga). Lingkaran merah menandai area Mei dan saat ini.\nData: Last 81.098,58; EMA(20) 82.501,41; MA(50) 81.392,91; MA(20) 83.311,24. ADX 23,03; +DI 18,52; -DI 20,45. Support MA50 sekitar 81,4K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2111834555283865676", "link": "https://x.com/JTheretohelp1/status/2111834555283865676", "date": "18 Okt 2026, 21:59 WIB"}, {"num": "092", "label": "092", "title": "Bitcoin (Daily) - Mempertahankan MA50, DI- cross di atas DI+", "text": "092. Bitcoin (Daily) - Mempertahankan MA50, DI- cross di atas DI+\nWaktu posting: 15 Okt 2026, 21:39 WIB\nAnalisa: Bitcoin mempertahankan MA50 (untuk saat ini), tetapi DI- kembali memotong di atas DI+ (panel atas: DI- merah, DI+ hijau). Bila kondisi ADX/DI bertahan, tekanan pada harga signifikan. Cross DI- di atas DI+ terakhir terjadi awal Mei; saat itu Bitcoin bertahan di MA50 beberapa hari sebelum bobot oscillator memecah harga di bawah MA kunci.\nData: Last 81.028,13; EMA(20) 82.799,92; MA(50) 81.215,76; MA(200) 72.286,71. ADX 26,67; +DI 18,56; -DI 24,08. Support kunci MA50 sekitar 81,2K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2110742462113141010", "link": "https://x.com/JTheretohelp1/status/2110742462113141010", "date": "15 Okt 2026, 21:39 WIB"}, {"num": "095", "label": "095", "title": "Bitcoin (Daily) - Panggilan sebelumnya berjalan, bull perhatikan MA200", "text": "095. Bitcoin (Daily) - Panggilan sebelumnya berjalan, bull perhatikan MA200\nWaktu posting: 20 Agu 2026, 01:31 WIB\nAnalisa: Panggilan yang diposting beberapa minggu sebelumnya sedang berjalan setelah kepanikan Bessent. Bull diminta memperhatikan MA200. Harga naik +5,49% dan berada di atas EMA20/MA50, tetapi MA200 masih jauh di atas.\nData: Last 68.236,80; EMA(20) 64.307,46; MA(50) 63.956,11; MA(200) 68.997,80 (resistance). ADX 14,98; +DI 36,18; -DI 13,92.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2090144753560006664", "link": "https://x.com/JTheretohelp1/status/2090144753560006664", "date": "20 Agu 2026, 01:31 WIB"}, {"num": "096", "label": "096", "title": "Bitcoin (Daily) - Inverted H&S klasik, momentum harian berbalik naik", "text": "096. Bitcoin (Daily) - Inverted H&S klasik, momentum harian berbalik naik\nWaktu posting: 4 Agu 2026, 01:07 WIB\nAnalisa: Bukan panggilan dasar siklus yang bertahan (itu diperkirakan akhir tahun), tetapi sebagian besar bear berisiko salah langkah bila menekan short di sini. Ada inverted H&S klasik sementara momentum harian (Stochastic/RSI) mulai berbalik naik.\nData: Last 63.829,44; EMA(20) 63.952,25; MA(50) 63.314,54; MA(200) 70.974,67. ADX 15,34; +DI 17,45; -DI 23,54. Low sekitar 58K (awal Juli).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2084340277825638612", "link": "https://x.com/JTheretohelp1/status/2084340277825638612", "date": "4 Agu 2026, 01:07 WIB"}, {"num": "111", "label": "111", "title": "Bitcoin (Weekly) - Golden cross diabaikan, sinyal mingguan lebih bearish", "text": "111. Bitcoin (Weekly) - Golden cross diabaikan, sinyal mingguan lebih bearish\nWaktu posting: 16 Okt 2026, 22:41 WIB\nAnalisa: Trader pemula fokus pada Golden cross MA20/50 yang akan datang, tetapi aspek teknis mingguan jauh lebih bearish: DI- memecah di bawah ADX, hidden divergence bearish pada histogram, awan Ichimoku di atas harga. Juga disebut: puncak C-wave Expanded Flat tertahan di 1,272, resistance GMMA, Gaussian Channel bearish, penolakan basis line BB bulanan, fraktal 2021/2022 vs 2026 identik. Jalur berikutnya untuk Bitcoin = lebih rendah.\nData: Last 81.742,05; EMA(20) 76.291,48; MA(50) 76.548,45; Ichimoku 73.775,84 / 87.067,63. ADX 26,59; +DI 23,68; -DI 15,46.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2111120248472555700", "link": "https://x.com/JTheretohelp1/status/2111120248472555700", "date": "16 Okt 2026, 22:41 WIB"}, {"num": "112", "label": "112", "title": "Bitcoin (Daily) - DMI/MACD bearish: bull harus tembus 88K, bear harus pecah 82K", "text": "112. Bitcoin (Daily) - DMI/MACD bearish: bull harus tembus 88K, bear harus pecah 82K\nWaktu posting: 1 Okt 2026, 22:07 WIB\nAnalisa: MACD bear cross (bull perlu mempertahankan garis 0), DI- divergen naik terhadap harga, DI+ divergen turun, DI+ kini di bawah ADX (bearish cross), dan C-wave high Expanded Flat tertahan. Sisi positif bull: harga di atas semua MA harian. Yang terjadi lebih dulu menentukan arah: bull tembus & tahan 88K, bear pecah 82K (MA20). Penulis condong ke skenario bearish.\nData: Last 84.036,02. ADX 41,65; +DI 31,14; -DI 14,48. Level kunci 88K (resistance) dan 82K / MA20 (support).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2105676028626534843", "link": "https://x.com/JTheretohelp1/status/2105676028626534843", "date": "1 Okt 2026, 22:07 WIB"}, {"num": "113", "label": "113", "title": "Bitcoin (Daily) - Close hanging man di Fib 0,786 & upper resistance rail", "text": "113. Bitcoin (Daily) - Close hanging man di Fib 0,786 & upper resistance rail\nWaktu posting: 23 Sep 2026, 07:23 WIB\nAnalisa: Close Bitcoin membentuk candle hanging man, terbentuk di retracement Fibonacci 0,786, setelah sehari sebelumnya menyentuh upper resistance rail (rail tetap penting). RSI harian menunjukkan divergensi bearish.\nData: Last 86.159,51; EMA(20) 80.114,43; MA(50) 74.568,48; MA(200) 70.774,01. RSI(14) 72,23. High 86.178,95.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2102554332751151289", "link": "https://x.com/JTheretohelp1/status/2102554332751151289", "date": "23 Sep 2026, 07:23 WIB"}, {"num": "114", "label": "114", "title": "Bitcoin (Daily) - Fib 0,786 dari swing high Januari = ekstensi 2,618, divergensi bearish", "text": "114. Bitcoin (Daily) - Fib 0,786 dari swing high Januari = ekstensi 2,618, divergensi bearish\nWaktu posting: 22 Sep 2026, 21:09 WIB\nAnalisa: Penulis mengapresiasi kerja Fib @vinnydif; level 2,618 ini juga sejajar dengan Fib 0,786 dari swing high terakhir (Januari). Harga menyentuh level ini (ditandai X) dengan divergensi bearish pada oscillator. Bagi bull, level yang harus direbut tetap Monthly BB.\nData: BTC/USD 86.140,32. Fib dari January Swing High 1 (97.913,27): 0,786 (87.418,70); 0,618 (79.974,38); 0,5 (75.127,92); 0,382 (70.576,17); 0,236 (66.322,11); 0 (57.644,95) di July Swing Low.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2102399967520321965", "link": "https://x.com/JTheretohelp1/status/2102399967520321965", "date": "22 Sep 2026, 21:09 WIB"}, {"num": "115", "label": "115", "title": "Bitcoin (Daily) - Reaksi di MA20 bulanan, C-wave Expanded Flat", "text": "115. Bitcoin (Daily) - Reaksi di MA20 bulanan, C-wave Expanded Flat\nWaktu posting: 22 Sep 2026, 06:31 WIB\nAnalisa: Bitcoin bereaksi dari MA20 bulanan dan tetap di bawah MA100 mingguan. Dua MA penting ini berpadu dalam formasi textbook C-wave Expanded Flat, dengan gelombang (1)-(5) di gelombang C. Chart menyertakan skema Expanding Flat Correction. Invalidation pola bearish ini adalah monthly close di atas level tertentu (teks terpotong).\nData: BTC/USD 86.554,77 (-0,43%). Level 86.554,77 ditandai; garis putus gelombang C di sekitar 80K dan 85K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2102178967390203981", "link": "https://x.com/JTheretohelp1/status/2102178967390203981", "date": "22 Sep 2026, 06:31 WIB"}, {"num": "117", "label": "117", "title": "Bitcoin (Daily) - Target awal $70K di MA200 selama 57,8K tidak hilang", "text": "117. Bitcoin (Daily) - Target awal $70K di MA200 selama 57,8K tidak hilang\nWaktu posting: 5 Agu 2026, 20:51 WIB\nAnalisa: \"Did I stutter???\" Bitcoin akan bergerak. Target awal, selama 57,8K tidak hilang, adalah $70K di MA200 (garis merah). Target lebih tinggi ada, tetapi satu langkah dulu.\nData: Last 64.108,96; EMA(20) 63.948,04; MA(50) 63.232,57; MA(200) 70.660,51. Stochastic 38,06 / 30,54. Target $70K; invalidation 57,8K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2085000851312021665", "link": "https://x.com/JTheretohelp1/status/2085000851312021665", "date": "5 Agu 2026, 20:51 WIB"}, {"num": "129", "label": "129", "title": "Bitcoin (Weekly) - Bull menghadapi headwind: DI- di bawah ADX, stochastic overbought, resistance awan 87,5K", "text": "129. Bitcoin (Weekly) - Bull menghadapi headwind: DI- di bawah ADX, stochastic overbought, resistance awan 87,5K\nWaktu posting: 7 Okt 2026, 00:35 WIB\nAnalisa: Berdasarkan chart mingguan, bull menghadapi headwind signifikan: DI- kembali di bawah ADX, fast stochastic overbought, hidden bearish divergence pada RSI, dan puncak awan turun ke 87,5K (juga level 1,272 Expanded Flat).\nData: Last 85.693,75; BB 53.456,67 - 73.716,42 - 88.976,17; Ichimoku 73.723,70 / 87.067,63. ADX 27,62; +DI 26,40; -DI 13,72. Fast Stoch 93,70 / 93,72. Resistance 87,5K.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2107525243619160187", "link": "https://x.com/JTheretohelp1/status/2107525243619160187", "date": "7 Okt 2026, 00:35 WIB"}];
const SPRITES: Record<string, Spr> = {"R01": {"s": "btc1_a", "x": 0.00142, "y": 0.001609, "w": 0.331439, "h": 0.372118, "ar": 1.00865, "pw": 700, "ph": 694}, "R02": {"s": "btc1_a", "x": 0.33428, "y": 0.001609, "w": 0.331439, "h": 0.194638, "ar": 1.92837, "pw": 700, "ph": 363}, "R03": {"s": "btc1_a", "x": 0.66714, "y": 0.001609, "w": 0.331439, "h": 0.194638, "ar": 1.92837, "pw": 700, "ph": 363}, "R04": {"s": "btc1_a", "x": 0.00142, "y": 0.375335, "w": 0.331439, "h": 0.197319, "ar": 1.90217, "pw": 700, "ph": 368}, "R05": {"s": "btc1_a", "x": 0.33428, "y": 0.375335, "w": 0.331439, "h": 0.194638, "ar": 1.92837, "pw": 700, "ph": 363}, "R12": {"s": "btc1_a", "x": 0.66714, "y": 0.375335, "w": 0.331439, "h": 0.194638, "ar": 1.92837, "pw": 700, "ph": 363}, "C3": {"s": "btc1_a", "x": 0.00142, "y": 0.574263, "w": 0.331439, "h": 0.194638, "ar": 1.92837, "pw": 700, "ph": 363}, "001": {"s": "btc1_a", "x": 0.33428, "y": 0.574263, "w": 0.331439, "h": 0.21126, "ar": 1.77665, "pw": 700, "ph": 394}, "002": {"s": "btc1_a", "x": 0.66714, "y": 0.574263, "w": 0.331439, "h": 0.141555, "ar": 2.65152, "pw": 700, "ph": 264}, "003": {"s": "btc1_a", "x": 0.00142, "y": 0.787131, "w": 0.331439, "h": 0.194638, "ar": 1.92837, "pw": 700, "ph": 363}, "004": {"s": "btc1_a", "x": 0.33428, "y": 0.787131, "w": 0.331439, "h": 0.21126, "ar": 1.77665, "pw": 700, "ph": 394}, "005": {"s": "btc1_a", "x": 0.66714, "y": 0.787131, "w": 0.331439, "h": 0.21126, "ar": 1.77665, "pw": 700, "ph": 394}, "054": {"s": "btc1_b", "x": 0.00142, "y": 0.000897, "w": 0.331439, "h": 0.090882, "ar": 2.30263, "pw": 700, "ph": 304}, "067": {"s": "btc1_b", "x": 0.33428, "y": 0.000897, "w": 0.331439, "h": 0.174589, "ar": 1.19863, "pw": 700, "ph": 584}, "091": {"s": "btc1_b", "x": 0.00142, "y": 0.765321, "w": 0.331439, "h": 0.233782, "ar": 0.89514, "pw": 700, "ph": 782}, "092": {"s": "btc1_b", "x": 0.33428, "y": 0.765321, "w": 0.331439, "h": 0.232885, "ar": 0.89859, "pw": 700, "ph": 779}, "095": {"s": "btc1_b", "x": 0.66714, "y": 0.000897, "w": 0.331439, "h": 0.172795, "ar": 1.21107, "pw": 700, "ph": 578}, "096": {"s": "btc1_b", "x": 0.00142, "y": 0.176383, "w": 0.331439, "h": 0.205082, "ar": 1.02041, "pw": 700, "ph": 686}, "111": {"s": "btc1_b", "x": 0.33428, "y": 0.176383, "w": 0.331439, "h": 0.200598, "ar": 1.04322, "pw": 700, "ph": 671}, "112": {"s": "btc1_b", "x": 0.66714, "y": 0.176383, "w": 0.331439, "h": 0.200598, "ar": 1.04322, "pw": 700, "ph": 671}, "113": {"s": "btc1_b", "x": 0.00142, "y": 0.382362, "w": 0.331439, "h": 0.206876, "ar": 1.01156, "pw": 700, "ph": 692}, "114": {"s": "btc1_b", "x": 0.33428, "y": 0.382362, "w": 0.331439, "h": 0.115994, "ar": 1.80412, "pw": 700, "ph": 388}, "115": {"s": "btc1_b", "x": 0.66714, "y": 0.382362, "w": 0.331439, "h": 0.113901, "ar": 1.83727, "pw": 700, "ph": 381}, "117": {"s": "btc1_b", "x": 0.00142, "y": 0.590135, "w": 0.331439, "h": 0.172795, "ar": 1.21107, "pw": 700, "ph": 578}, "129": {"s": "btc1_b", "x": 0.33428, "y": 0.590135, "w": 0.331439, "h": 0.17429, "ar": 1.20069, "pw": 700, "ph": 583}};
const SHEETS: Record<string, string> = {"btc1_a": "../assets/a593521029ba4ba0c698133c.webp", "btc1_b": "../assets/7d9817916238d979cf915dc4.webp"};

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
