import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Indeks saham AS bagian 1";
const SUB = "25 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":true,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "R15", "label": "15", "title": "S&P 500 - Regression to Trend (makro)", "text": "15. S&P 500 - Regression to Trend (makro)\nWaktu posting: 17 Des 2026, 22.38 WIB\nAnalisa: regresi detrend jangka panjang dengan pita standar deviasi (sumber chart: Advisor Perspectives, per November 2026)\nPosisi terakhir: 224% di atas tren, melewati +4SD (201%)\nPuncak historis di sekitar +2SD: 95% (awal 1900-an) dan 101% (2000)\nTitik terendah historis: -59%, -68%, -63%, -62%, -62%, -31%\nNilai dashboard: sedang (bagus untuk konteks makro, tapi tidak ada target harga)\nLink: https://x.com/JTheretohelp1/status/2133587546676371769", "link": "https://x.com/JTheretohelp1/status/2133587546676371769", "date": "17 Des 2026, 22.38 WIB"}, {"num": "011", "label": "011", "title": "S&P 500 (SPX, 10 hari) - Bull Case", "text": "011. S&P 500 (SPX, 10 hari) - Bull Case\nWaktu posting: 12 Agu 2026, 00.01 WIB\nAnalisa: channel naik, dua set level Fibonacci\nHarga saat chart dibuat: 7.734,27\nSet ekstensi: 1 = 8.497,56 | 0,786 = 8.031,87 | 0,618 = 7.666,29\nSet retracement (terbaca): 7.409,51 | 7.152,73 | 7.011,03 | 6.864,02 | 6.602,54 | 6.586,48 | 6.486,19 | 6.324,06 | 6.048,58\nCatatan: beberapa label tengah tumpang tindih, jadi pasangan rasio dan angkanya kurang pasti\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2087222972855603329", "link": "https://x.com/JTheretohelp1/status/2087222972855603329", "date": "12 Agu 2026, 00.01 WIB"}, {"num": "013", "label": "013", "title": "S&P 500 (mingguan) - Moment of Truth, Fibonacci A->B->C", "text": "013. S&P 500 (mingguan) - Moment of Truth, Fibonacci A->B->C\nWaktu posting: 8 Jul 2026, 21.44 WIB\nAnalisa: pengukuran Fibonacci A->B->C\nHarga saat chart dibuat: sekitar 7.516,81\nTitik: A = low bear market 2022, B = Januari 2022, C = \"Tariff Tantrum Low\"\nFibonacci: 1 = 7.608,65 (label \"Now\") | 0,786 = 7.037,16 | 0,618 = 6.588,51 | 0,5 = 6.273,39 | 0,382 = 5.958,27 | 0,236 = 5.568,38 | 0 = 4.938,14\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2074867266768834912", "link": "https://x.com/JTheretohelp1/status/2074867266768834912", "date": "8 Jul 2026, 21.44 WIB"}, {"num": "016", "label": "016", "title": "NASDAQ 100 (US Tech 100, 1 bulan) - Channel & Fibonacci ABC", "text": "016. NASDAQ 100 (US Tech 100, 1 bulan) - Channel & Fibonacci ABC\nWaktu posting: 15 Feb 2026, 01.53 WIB\nAnalisa: channel naik, Fibonacci A (low Covid) - B (puncak 2021) - C (low 2022)\nHarga saat chart dibuat: 24.700,0\nFibonacci: 1,618 = 26.317,8 (puncak channel) | 1 = 20.249,0 | 0,786 = 18.147,5 | 0,618 = 16.497,7 | 0,5 = 15.338,7 | 0,382 = 14.190,2 | 0,236 = sekitar 12.600 (tertutup) | 0 = 10.428,9\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2022746032288014485", "link": "https://x.com/JTheretohelp1/status/2022746032288014485", "date": "15 Feb 2026, 01.53 WIB"}, {"num": "017", "label": "017", "title": "DOW JONES (DJIA, mingguan) - Tagged & rejected", "text": "017. DOW JONES (DJIA, mingguan) - Tagged & rejected\nWaktu posting: 11 Feb 2026, 22.34 WIB\nAnalisa: channel naik, Fibonacci\nHarga saat chart dibuat: 50.073,01\nFibonacci: 1,618 = 50.315,43 (dekat puncak) | 1 = 45.093,66 | 0,786 = 43.285,48 | 0,5 = 40.568,93 | 0,382 = 39.871,89 | 0,236 = 38.638,27 | 0 = 36.644,20\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2021608826445726047", "link": "https://x.com/JTheretohelp1/status/2021608826445726047", "date": "11 Feb 2026, 22.34 WIB"}, {"num": "023", "label": "023", "title": "S&P 500 (1 hari) - Bearish Rising Wedge", "text": "023. S&P 500 (1 hari) - Bearish Rising Wedge\nWaktu posting: 10 Sep 2026, 20.51 WIB\nAnalisa: rising wedge, Fibonacci\nHarga saat chart dibuat: 7.641,63\nFibonacci: 1,618 = 7.859,23 | 1 = 7.626,40 | 0,786 = 7.545,84 | 0,618 = 7.438,12 | 0,5 = 7.393,67 | 0,382 = 7.249,78 | 0,236 = 7.188,48 | 0 = tertutup, tidak terbaca\nInti: label \"Bullish above this rail\" dan \"Bearish below this rail\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2098046808031183149", "link": "https://x.com/JTheretohelp1/status/2098046808031183149", "date": "10 Sep 2026, 20.51 WIB"}, {"num": "024", "label": "024", "title": "NASDAQ FUTURES (E-mini, 1 hari) - Head & Shoulders", "text": "024. NASDAQ FUTURES (E-mini, 1 hari) - Head & Shoulders\nWaktu posting: 9 Jan 2026, 09.14 WIB\nAnalisa: H&S (LS, Head, RS), Fibonacci\nHarga saat chart dibuat: 25.650,00\nFibonacci: 1 = 26.396,75 | 0,786 = 25.864,00 | 0,618 = 25.445,75 | 0,5 = 25.152,00 | 0,382 = 24.898,25 | 0,236 = 24.494,75 | 0 = 23.907,25 (neckline)\nTeks postingan: Nasdaq \"stuffed 10 times at the .786 Fibonacci retrace level ... THIS REEKS OF DISTRIBUTION\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2009448550569271793", "link": "https://x.com/JTheretohelp1/status/2009448550569271793", "date": "9 Jan 2026, 09.14 WIB"}, {"num": "032", "label": "032", "title": "NASDAQ FUTURES (NQ) - Head & Shoulders, jangan berharap Santa rally", "text": "032. NASDAQ FUTURES (NQ) - Head & Shoulders, jangan berharap Santa rally\nWaktu posting: 16 Des 2025, 09.10 WIB\nAnalisa: pola head & shoulders\nData: menurutnya yang mengharapkan Santa rally sebaiknya menurunkan ekspektasi\nLink: https://x.com/JTheretohelp1/status/2000750371833086081", "link": "https://x.com/JTheretohelp1/status/2000750371833086081", "date": "16 Des 2025, 09.10 WIB"}, {"num": "033", "label": "033", "title": "NASDAQ (NQ) - Ditolak di Fib 0,786, hanging man", "text": "033. NASDAQ (NQ) - Ditolak di Fib 0,786, hanging man\nWaktu posting: 12 Des 2025, 07.12 WIB\nAnalisa: Fibonacci, calon right shoulder H&S\nData: Dow mencetak rekor tipis, sedangkan Nasdaq ditolak di Fib 0,786 dengan candle hanging man di puncak calon right shoulder. AVGO turun 5% after-hours.\nLink: https://x.com/JTheretohelp1/status/1999271146299228209", "link": "https://x.com/JTheretohelp1/status/1999271146299228209", "date": "12 Des 2025, 07.12 WIB"}, {"num": "038", "label": "038", "title": "S&P 500 (bulanan) - Candle puncak di Fib 1,618 / 2,618?", "text": "038. S&P 500 (bulanan) - Candle puncak di Fib 1,618 / 2,618?\nWaktu posting: 27 Nov 2025, 07.37 WIB\nAnalisa: ekstensi Fibonacci, hanging man\nData: menurutnya close bulanan Desember akan menentukan apakah terbentuk candle puncak di Fib 1,618 dan 2,618\nLink: https://x.com/JTheretohelp1/status/1993841512808108441", "link": "https://x.com/JTheretohelp1/status/1993841512808108441", "date": "27 Nov 2025, 07.37 WIB"}, {"num": "044", "label": "044", "title": "S&P 500 - Blow-off top & ekstensi Fibonacci", "text": "044. S&P 500 - Blow-off top & ekstensi Fibonacci\nWaktu posting: 5 Nov 2025, 10.05 WIB\nAnalisa: ekstensi Fibonacci, blow-off top\nData: posting ulang analisanya tanggal 18 Sep 2024 dari akun lama. Menurutnya semua aset sedang membentuk puncak.\nLink: https://x.com/JTheretohelp1/status/1985906252875018330", "link": "https://x.com/JTheretohelp1/status/1985906252875018330", "date": "5 Nov 2025, 10.05 WIB"}, {"num": "053", "label": "053", "title": "DOW JONES vs 1929 (6 minggu) - Fraktal Elliott", "text": "053. DOW JONES vs 1929 (6 minggu) - Fraktal Elliott\nWaktu posting: 11 Sep 2026, 01.42 WIB\nAnalisa: analogi 1929, Elliott Wave\nData: kelima gelombang Elliott tahun 2026 sejajar dengan analog 1929\nLink: https://x.com/JTheretohelp1/status/2098119978633375873", "link": "https://x.com/JTheretohelp1/status/2098119978633375873", "date": "11 Sep 2026, 01.42 WIB"}, {"num": "058", "label": "058", "title": "NASDAQ 100 (mingguan) - Megaphone", "text": "058. NASDAQ 100 (mingguan) - Megaphone\nWaktu posting: 14 Feb 2026, 10.46 WIB\nAnalisa: megaphone, MACD, EMA 21\nData: pola megaphone, MACD 1 dan 2 minggu bear cross, weekly 21EMA jebol\nLink: https://x.com/JTheretohelp1/status/2022517668272845236", "link": "https://x.com/JTheretohelp1/status/2022517668272845236", "date": "14 Feb 2026, 10.46 WIB"}, {"num": "066", "label": "066", "title": "Dow Jones (Quarterly) - Shooting star di Fib 1.618, fraktal 1929", "text": "066. Dow Jones (Quarterly) - Shooting star di Fib 1.618, fraktal 1929\nWaktu posting: 5 Okt 2026, 00:56 WIB\nAnalisa: Dow menutup kuartal ketiga dengan candle shooting star di level Fibonacci 1.618 yang penting. Chart 3-bulanan dibandingkan dengan analog 1929, dengan hitungan gelombang Elliott I-V.\nData: Close 50.926,66. Konfirmasi bearish bila close 31 Des 2026 berada di bawah body candle shooting star tersebut.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2106805737775055133", "link": "https://x.com/JTheretohelp1/status/2106805737775055133", "date": "5 Okt 2026, 00:56 WIB"}, {"num": "069", "label": "069", "title": "NASDAQ Composite (Daily) - Konsolidasi di dalam awan Ichimoku", "text": "069. NASDAQ Composite (Daily) - Konsolidasi di dalam awan Ichimoku\nWaktu posting: 22 Jul 2026, 00:09 WIB\nAnalisa: Setelah bear cross MA20/50, harga berkonsolidasi. DI- masih di atas DI+ dan di atas ADX (bearish). Ada pola diamond top yang sempat breakdown dan kini di-backtest (tidak ditampilkan). Harga masih di dalam awan Ichimoku dan di bawah MA penting, jadi bull dan bear masih seri sampai ada resolusi.\nData: Last 25.862,94; EMA(20) 25.911,51; MA(50) 26.134,56; Ichimoku 25.842,76 / 26.085,29. ADX 20,57; +DI 18,08; -DI 29,51.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2079614810199629911", "link": "https://x.com/JTheretohelp1/status/2079614810199629911", "date": "22 Jul 2026, 00:09 WIB"}, {"num": "073", "label": "073", "title": "Nasdaq 100 (Daily) - Bullish hammer di MA100", "text": "073. Nasdaq 100 (Daily) - Bullish hammer di MA100\nWaktu posting: 30 Jul 2026, 02:06 WIB\nAnalisa: Saat Warsh berbicara setelah FOMC tanpa perubahan suku bunga, NDX tampak membentuk candle bullish hammer di MA100. Resistance tetap di MA20/50, tetapi bounce bisa berkembang di sini, apalagi banyak sektor (misalnya semikonduktor) sudah tertekan. MACD masih bearish.\nData: Last 27.913,12; EMA(20) 28.798,78; MA(50) 29.432,73; MA(100) 27.692,62; low 27.263,03; high 27.954,91. Resistance MA20/50 di sekitar 28.800-29.430.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2082543324536115237", "link": "https://x.com/JTheretohelp1/status/2082543324536115237", "date": "30 Jul 2026, 02:06 WIB"}, {"num": "077", "label": "077", "title": "Nasdaq 100 (Daily) - Fraktal topping 2025 vs kondisi saat ini", "text": "077. Nasdaq 100 (Daily) - Fraktal topping 2025 vs kondisi saat ini\nWaktu posting: 25 Sep 2026, 02:55 WIB\nAnalisa: Perbandingan fraktal topping NDX 2025 dengan kondisi saat ini; kemiripannya dinilai mencolok. Periode 2025 adalah fase choppy sebelum koreksi cepat sekitar 15%. Ada jalur ke higher high di NDX, tetapi kemungkinan hanya kenaikan marginal dan bukan sesuatu yang layak dikejar.\nData: NDX 30.487,8 (-11,9 / -0,04%). Pola topping 2025 diikuti penurunan sekitar 15% (ditandai di chart).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2103211738065731929", "link": "https://x.com/JTheretohelp1/status/2103211738065731929", "date": "25 Sep 2026, 02:55 WIB"}, {"num": "083", "label": "083", "title": "S&P 500 (Daily) - Di bawah awan Ichimoku dan Fib 0.786", "text": "083. S&P 500 (Daily) - Di bawah awan Ichimoku dan Fib 0.786\nWaktu posting: 10 Apr 2026, 22:23 WIB\nAnalisa: Harga harian di bawah awan Ichimoku, di bawah vol node terbesar, dan nyaman di bawah Fib 0.786 (6855/6860). Bull hidup di atas item-item tersebut, bear di bawahnya. Minggu depan menjadi penentu arah berikutnya. MACD sudah bull cross.\nData: Last 6.841,22; EMA(21) 6.606,71; Ichimoku 6.587,50 / 6.665,59. Fib 0.786 6.855/6.860; JPM Collar Strike 6.840. RSI 61,41.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2042624566229393563", "link": "https://x.com/JTheretohelp1/status/2042624566229393563", "date": "10 Apr 2026, 22:23 WIB"}, {"num": "084", "label": "084", "title": "S&P 500 (Daily) - Breakdown MA jangka pendek, menguji MA200", "text": "084. S&P 500 (Daily) - Breakdown MA jangka pendek, menguji MA200\nWaktu posting: 23 Mar 2026, 22:21 WIB\nAnalisa: Saat pasar mulai berbalik, bukti pertama muncul di moving average timeframe rendah; bila pecah, perlu diperhatikan. Saat penurunan berlebihan, MA timeframe tinggi berperan sebagai support. Chart menunjukkan harga menembus SMA50 dan SMA100 (lingkaran merah) menuju SMA200.\nData: Last 6.506,48; SMAVG(50) 6.857,76; SMAVG(100) 6.836,77; SMAVG(200) 6.621,73. High 7.002,28 (28/01/26); low 6.212,69 (08/01/25).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2036101023723319439", "link": "https://x.com/JTheretohelp1/status/2036101023723319439", "date": "23 Mar 2026, 22:21 WIB"}, {"num": "085", "label": "085", "title": "S&P 500 (Daily) - Backtest rising wedge yang sudah pecah", "text": "085. S&P 500 (Daily) - Backtest rising wedge yang sudah pecah\nWaktu posting: 15 Okt 2025, 19:23 WIB\nAnalisa: Fokus pada TA, bukan emosi. Kegagalan merebut high baru menunjukkan rally saat ini adalah backtest ke rising wedge yang sudah pecah (garis channel hitam). Level yang harus bertahan = MA50. 5EMA/21SMA baru saja cross untuk pertama kali sejak low April. RSI dan MFI menunjukkan bearish divergence.\nData: Close 6.644,31; EMA(5) 6.658,24; MA(21) 6.667,99; MA(50) 6.544,44. RSI 51,47; MFI 64,21. Support kunci MA50 sekitar 6.544.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1978436663404642586", "link": "https://x.com/JTheretohelp1/status/1978436663404642586", "date": "15 Okt 2025, 19:23 WIB"}, {"num": "086", "label": "086", "title": "Dow Jones (Quarterly) - DJIA 1929 vs 2026, puncak gelombang 5 Grand Cycle", "text": "086. Dow Jones (Quarterly) - DJIA 1929 vs 2026, puncak gelombang 5 Grand Cycle\nWaktu posting: 9 Sep 2026, 22:18 WIB\nAnalisa: Overlay DJIA saat ini vs 1929 dengan hitungan Elliott (I-V). Penulis menilai ini pasar paling overvalued, over-leveraged, dan terkonsentrasi sepanjang masa, dan sedang membentuk puncak gelombang ke-5 Grand Cycle yang mirip run-up menuju cycle top 1929.\nData: DJIA 51.032,47 (13d 16h pada chart). Label gelombang I, II, III, IV, V (Current V vs 1929 V).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2097706224502354243", "link": "https://x.com/JTheretohelp1/status/2097706224502354243", "date": "9 Sep 2026, 22:18 WIB"}, {"num": "093", "label": "093", "title": "QQQ (Weekly) - Stochastic & MACD melemah, MA20 mingguan masih support", "text": "093. QQQ (Weekly) - Stochastic & MACD melemah, MA20 mingguan masih support\nWaktu posting: 2 Sep 2026, 22:55 WIB\nAnalisa: \"Feels heavy\". Stochastic mingguan rolling turun, MACD mingguan rolling turun, dan MA20 mingguan masih menjadi support (untuk saat ini).\nData: Last 708,53; EMA(20) 696,43; MA(50) 647,83; MA(200) 480,13. Stochastic %K 66,22 / %D 59,59. Support MA20 mingguan sekitar 696.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2095178822077362394", "link": "https://x.com/JTheretohelp1/status/2095178822077362394", "date": "2 Sep 2026, 22:55 WIB"}, {"num": "097", "label": "097", "title": "S&P 500 (Daily) - Death cross 20/50 MA, MACD melemah", "text": "097. S&P 500 (Daily) - Death cross 20/50 MA, MACD melemah\nWaktu posting: 29 Jul 2026, 23:23 WIB\nAnalisa: Death cross MA20/50, MACD rolling over di bawah garis tengah, dan ADX memotong garis DI+ (panel atas). Terakhir kali ketiga sinyal ini muncul bersamaan adalah akhir Februari, sebelum koreksi Maret.\nData: Last 7.345,23; EMA(20) 7.455,08; MA(50) 7.468,68; MA(200) 7.015,65. ADX 15,90; +DI 14,21; -DI 25,13. Harga di bawah EMA20 dan MA50.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2082502340754473243", "link": "https://x.com/JTheretohelp1/status/2082502340754473243", "date": "29 Jul 2026, 23:23 WIB"}, {"num": "102", "label": "102", "title": "Nasdaq 100 (Daily) - Retracement Fibonacci dari low April", "text": "102. Nasdaq 100 (Daily) - Retracement Fibonacci dari low April\nWaktu posting: 4 Jun 2026, 21:46 WIB\nAnalisa: \"I love fibs, and so does LSEG. Best bet, be careful....\" Chart Fib dari low 23.123,35 ke high 30.814,44; harga berada di area atas dekat puncak setelah reli vertikal.\nData: NDX 30.297,50. Fib 0 (30.814,44); 0,236 (28.999,35); 0,382 (27.876,45); 0,5 (26.968,90); 0,618 (26.061,35); 0,786 (24.769,25); 1 (23.123,35).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2062546452786663644", "link": "https://x.com/JTheretohelp1/status/2062546452786663644", "date": "4 Jun 2026, 21:46 WIB"}, {"num": "105", "label": "105", "title": "Nasdaq Composite (Daily) - Sentuhan rail atas channel, divergensi bearish ekstrem", "text": "105. Nasdaq Composite (Daily) - Sentuhan rail atas channel, divergensi bearish ekstrem\nWaktu posting: 3 Jan 2026, 22:43 WIB\nAnalisa: Setiap sentuhan rail atas (garis merah) menghasilkan drawdown besar: -24%, -16%, dan -28%. Pertanyaan: apakah kali ini berbeda? Dengan divergensi bearish ekstrem pada oscillator bawah, penulis meragukannya.\nData: NASDAQ Composite 23.235,63 (-6,36 / -0,03%). Rail atas sekitar 24.000-25.000; drawdown historis setelah sentuhan rail -16% s/d -28%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2007477864904409301", "link": "https://x.com/JTheretohelp1/status/2007477864904409301", "date": "3 Jan 2026, 22:43 WIB"}];
const SPRITES: Record<string, Spr> = {"R15": {"s": "indeks1_a", "x": 0.00142, "y": 0.001048, "w": 0.331439, "h": 0.177436, "ar": 1.37795, "pw": 700, "ph": 508}, "011": {"s": "indeks1_a", "x": 0.33428, "y": 0.001048, "w": 0.331439, "h": 0.113867, "ar": 2.14724, "pw": 700, "ph": 326}, "013": {"s": "indeks1_a", "x": 0.66714, "y": 0.001048, "w": 0.331439, "h": 0.135173, "ar": 1.80879, "pw": 700, "ph": 387}, "016": {"s": "indeks1_a", "x": 0.00142, "y": 0.558854, "w": 0.321023, "h": 0.440098, "ar": 0.5381, "pw": 678, "ph": 1260}, "017": {"s": "indeks1_a", "x": 0.00142, "y": 0.179532, "w": 0.331439, "h": 0.113168, "ar": 2.16049, "pw": 700, "ph": 324}, "023": {"s": "indeks1_a", "x": 0.33428, "y": 0.179532, "w": 0.331439, "h": 0.12679, "ar": 1.92837, "pw": 700, "ph": 363}, "024": {"s": "indeks1_a", "x": 0.66714, "y": 0.179532, "w": 0.331439, "h": 0.106532, "ar": 2.29508, "pw": 700, "ph": 305}, "032": {"s": "indeks1_a", "x": 0.00142, "y": 0.30737, "w": 0.331439, "h": 0.091862, "ar": 2.6616, "pw": 700, "ph": 263}, "033": {"s": "indeks1_a", "x": 0.33428, "y": 0.30737, "w": 0.331439, "h": 0.106532, "ar": 2.29508, "pw": 700, "ph": 305}, "038": {"s": "indeks1_a", "x": 0.66714, "y": 0.30737, "w": 0.331439, "h": 0.111422, "ar": 2.19436, "pw": 700, "ph": 319}, "044": {"s": "indeks1_a", "x": 0.323864, "y": 0.558854, "w": 0.331439, "h": 0.405868, "ar": 0.60241, "pw": 700, "ph": 1162}, "053": {"s": "indeks1_a", "x": 0.00142, "y": 0.419839, "w": 0.331439, "h": 0.137967, "ar": 1.77215, "pw": 700, "ph": 395}, "058": {"s": "indeks1_b", "x": 0.00142, "y": 0.659752, "w": 0.321023, "h": 0.33944, "ar": 0.5381, "pw": 678, "ph": 1260}, "066": {"s": "indeks1_b", "x": 0.00142, "y": 0.000808, "w": 0.331439, "h": 0.11153, "ar": 1.69082, "pw": 700, "ph": 414}, "069": {"s": "indeks1_b", "x": 0.33428, "y": 0.000808, "w": 0.331439, "h": 0.155711, "ar": 1.21107, "pw": 700, "ph": 578}, "073": {"s": "indeks1_b", "x": 0.66714, "y": 0.000808, "w": 0.331439, "h": 0.155711, "ar": 1.21107, "pw": 700, "ph": 578}, "077": {"s": "indeks1_b", "x": 0.00142, "y": 0.157328, "w": 0.331439, "h": 0.087284, "ar": 2.16049, "pw": 700, "ph": 324}, "083": {"s": "indeks1_b", "x": 0.33428, "y": 0.157328, "w": 0.331439, "h": 0.155711, "ar": 1.21107, "pw": 700, "ph": 578}, "084": {"s": "indeks1_b", "x": 0.66714, "y": 0.157328, "w": 0.331439, "h": 0.117726, "ar": 1.60183, "pw": 700, "ph": 437}, "085": {"s": "indeks1_b", "x": 0.00142, "y": 0.313847, "w": 0.331439, "h": 0.147091, "ar": 1.28205, "pw": 700, "ph": 546}, "086": {"s": "indeks1_b", "x": 0.33428, "y": 0.313847, "w": 0.331439, "h": 0.188578, "ar": 1.0, "pw": 700, "ph": 700}, "093": {"s": "indeks1_b", "x": 0.66714, "y": 0.313847, "w": 0.331439, "h": 0.157866, "ar": 1.19454, "pw": 700, "ph": 586}, "097": {"s": "indeks1_b", "x": 0.00142, "y": 0.503233, "w": 0.331439, "h": 0.155711, "ar": 1.21107, "pw": 700, "ph": 578}, "102": {"s": "indeks1_b", "x": 0.33428, "y": 0.503233, "w": 0.331439, "h": 0.132274, "ar": 1.42566, "pw": 700, "ph": 491}, "105": {"s": "indeks1_b", "x": 0.66714, "y": 0.503233, "w": 0.331439, "h": 0.082166, "ar": 2.29508, "pw": 700, "ph": 305}};
const SHEETS: Record<string, string> = {"indeks1_a": "../assets/7e0bdc9af1dff3f3d0d04224.webp", "indeks1_b": "../assets/fb7e6a3a0f7bb1daca0e2511.webp"};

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
