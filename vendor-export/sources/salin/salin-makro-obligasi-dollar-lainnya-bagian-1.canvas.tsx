import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1";
const SUB = "21 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":true,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "C2", "label": "CADANGAN B", "title": "Global Dow (analogi tanduk)", "text": "CADANGAN B. Global Dow (analogi tanduk)\nWaktu posting: 16 Des 2026, 00.55 WIB\nLink: https://x.com/JTheretohelp1/status/2132897361538220164", "link": "https://x.com/JTheretohelp1/status/2132897361538220164", "date": "16 Des 2026, 00.55 WIB"}, {"num": "019", "label": "019", "title": "KOSPI (1 bulan) - KOSPI Halted", "text": "019. KOSPI (1 bulan) - KOSPI Halted\nWaktu posting: 2 Feb 2026, 16.27 WIB\nAnalisa: Fibonacci ABC, gerak parabola\nHarga saat chart dibuat: 4.949,67\nFibonacci: 1,618 = 5.184,21 | 1 = 4.018,89 | 0,786 = 3.615,37 | 0,618 = 3.298,59 | 0,5 = 3.076,08 | 0,382 = 2.853,58 | 0,236 = 2.578,28 | 0 = 2.133,27\nInti: anotasi \"-5,3% Before halted\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2018254829437538419", "link": "https://x.com/JTheretohelp1/status/2018254829437538419", "date": "2 Feb 2026, 16.27 WIB"}, {"num": "020", "label": "020", "title": "NIKKEI 225 (mingguan) - Shooting Star di 1,272", "text": "020. NIKKEI 225 (mingguan) - Shooting Star di 1,272\nWaktu posting: 20 Jan 2026, 10.38 WIB\nAnalisa: Fibonacci, shooting star, bearish divergence\nHarga saat chart dibuat: 52.994\nFibonacci: 1,272 = 53.975 | 0,786 = 51.697 | 0,618 = 50.909 | 0,5 = 50.356 | 0,382 = 49.802 | 0,236 = 49.118 | 0 = 48.011\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2013456025295220869", "link": "https://x.com/JTheretohelp1/status/2013456025295220869", "date": "20 Jan 2026, 10.38 WIB"}, {"num": "021", "label": "021", "title": "DAX (mingguan) - Overshoot 1,618 di channel multi-tahun", "text": "021. DAX (mingguan) - Overshoot 1,618 di channel multi-tahun\nWaktu posting: 19 Jan 2026, 21.41 WIB\nAnalisa: channel naik, Fibonacci ABC\nHarga saat chart dibuat: 24.990,40\nFibonacci: 1,618 = 24.792,42 | 1 = 19.874,83 | 0,786 = 18.171,98 | 0,618 = 16.835 | 0,5 = 15.336,21 | 0,382 = 14.967,25 | 0,236 = 13.795,48\nInti: titik C di puncak channel\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2013260454353649901", "link": "https://x.com/JTheretohelp1/status/2013260454353649901", "date": "19 Jan 2026, 21.41 WIB"}, {"num": "022", "label": "022", "title": "CAC 40 (6 minggu) - Market Top Confirmed", "text": "022. CAC 40 (6 minggu) - Market Top Confirmed\nWaktu posting: 2 Okt 2026, 06.36 WIB\nAnalisa: Fibonacci dari 1988 ke puncak 2000 dan low 2002, breakdown ascending wedge\nHarga saat chart dibuat: 7.835,32\nFibonacci: 1 = 8.530,31 | 0,786 = 7.209,11 | 0,618 = 6.171,92 | 0,5 = 5.443,41 | 0,382 = 4.714,90 | 0,236 = 3.813,52 | 0 = 2.356,51\nInti: anotasi \"Breach of support\". Teks: breakdown bearish dari ascending wedge multi-tahun sudah terkonfirmasi.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2105803996074070455", "link": "https://x.com/JTheretohelp1/status/2105803996074070455", "date": "2 Okt 2026, 06.36 WIB"}, {"num": "026", "label": "026", "title": "US 10-YEAR YIELD (kuartalan) - 10% 10-Year Yield?!", "text": "026. US 10-YEAR YIELD (kuartalan) - 10% 10-Year Yield?!\nWaktu posting: 5 Okt 2026, 22.44 WIB\nAnalisa: Fibonacci retracement bull market obligasi (sumber chart: Bloomberg)\nData: 61,8% retracement sekitar 9,5-10% | 38,2% retracement sekitar 5,7%\nTeks postingan: 0,382 dan 0,618 adalah target potensial yield, tapi ia tidak bilang pasti terjadi\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2107134962436911187", "link": "https://x.com/JTheretohelp1/status/2107134962436911187", "date": "5 Okt 2026, 22.44 WIB"}, {"num": "029", "label": "029", "title": "DXY (6 minggu) - ABC di price channel", "text": "029. DXY (6 minggu) - ABC di price channel\nWaktu posting: 19 Sep 2026, 00.57 WIB\nAnalisa: price channel, pola ABC, Fibonacci\nHarga saat chart dibuat: 97,147\nFibonacci: 0 = 110,071 | 0,236 = 108,645 | 0,382 = 104,526 | 0,5 = 102,819 | 0,618 = 101,19 | 0,786 = 98,661 | 1 = 95,554 (dilingkari di dasar)\nCatatan: chart dibuat 31 Jan 2026. Teks: DXY berpotensi naik lagi.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2101007740244001009", "link": "https://x.com/JTheretohelp1/status/2101007740244001009", "date": "19 Sep 2026, 00.57 WIB"}, {"num": "037", "label": "037", "title": "LIKUIDITAS vs S&P 500 - Pasar tidak selalu ikut likuiditas", "text": "037. LIKUIDITAS vs S&P 500 - Pasar tidak selalu ikut likuiditas\nWaktu posting: 28 Nov 2025, 01.41 WIB\nAnalisa: makro, Fibonacci\nData: menurutnya velocity uang, valuasi, teknikal, dan fundamental sama pentingnya dengan likuiditas\nLink: https://x.com/JTheretohelp1/status/1994114341369442428", "link": "https://x.com/JTheretohelp1/status/1994114341369442428", "date": "28 Nov 2025, 01.41 WIB"}, {"num": "045", "label": "045", "title": "KRE (ETF bank regional AS) - Measured move & H&S", "text": "045. KRE (ETF bank regional AS) - Measured move & H&S\nWaktu posting: 4 Nov 2025, 00.10 WIB\nAnalisa: measured move, head & shoulders\nData: measured move tercapai dan pola H&S sedang terbentuk\nLink: https://x.com/JTheretohelp1/status/1985394113349353923", "link": "https://x.com/JTheretohelp1/status/1985394113349353923", "date": "4 Nov 2025, 00.10 WIB"}, {"num": "049", "label": "049", "title": "XLK (ETF teknologi, kuartalan) - Titik infleksi kritis", "text": "049. XLK (ETF teknologi, kuartalan) - Titik infleksi kritis\nWaktu posting: 17 Okt 2026, 00.49 WIB\nAnalisa: Elliott Wave\nData: menurutnya Nasdaq dan S&P 500 di titik kritis; beberapa sinyal teknikal menunjukkan puncak besar sudah terkonfirmasi atau di tahap akhir\nLink: https://x.com/JTheretohelp1/status/2111152478125232375", "link": "https://x.com/JTheretohelp1/status/2111152478125232375", "date": "17 Okt 2026, 00.49 WIB"}, {"num": "050", "label": "050", "title": "XLF (ETF finansial, bulanan) - Rising wedge & evening star", "text": "050. XLF (ETF finansial, bulanan) - Rising wedge & evening star\nWaktu posting: 5 Okt 2026, 21.21 WIB\nAnalisa: rising wedge, pola candle\nData: rising wedge dengan evening star bearish di close bulan sebelumnya\nLink: https://x.com/JTheretohelp1/status/2107113887757644085", "link": "https://x.com/JTheretohelp1/status/2107113887757644085", "date": "5 Okt 2026, 21.21 WIB"}, {"num": "051", "label": "051", "title": "RUSSELL 2000 (bulanan) - Bisnis kecil melambat", "text": "051. RUSSELL 2000 (bulanan) - Bisnis kecil melambat\nWaktu posting: 30 Sep 2026, 23.39 WIB\nAnalisa: candle gravestone bulanan\nData: menurutnya Russell 2000 menunjukkan ekonomi yang lebih luas, terutama bisnis kecil, melambat tajam\nLink: https://x.com/JTheretohelp1/status/2105336778940924284", "link": "https://x.com/JTheretohelp1/status/2105336778940924284", "date": "30 Sep 2026, 23.39 WIB"}, {"num": "052", "label": "052", "title": "XLF (ETF finansial, 2 minggu) - Rising wedge & RSI divergence", "text": "052. XLF (ETF finansial, 2 minggu) - Rising wedge & RSI divergence\nWaktu posting: 16 Sep 2026, 01.16 WIB\nAnalisa: rising wedge, RSI bearish divergence\nData: menurutnya sektor finansial tidak bullish\nLink: https://x.com/JTheretohelp1/status/2099925316001050823", "link": "https://x.com/JTheretohelp1/status/2099925316001050823", "date": "16 Sep 2026, 01.16 WIB"}, {"num": "057", "label": "057", "title": "KOSPI - Ascending broadening wedge", "text": "057. KOSPI - Ascending broadening wedge\nWaktu posting: 13 Jul 2026, 11.20 WIB\nAnalisa: broadening wedge, bearish divergence\nData: KOSPI turun 25% sejak peringatan bulan sebelumnya. Menurutnya KOSPI adalah barometer semikonduktor global.\nLink: https://x.com/JTheretohelp1/status/2076522136148066346", "link": "https://x.com/JTheretohelp1/status/2076522136148066346", "date": "13 Jul 2026, 11.20 WIB"}, {"num": "059", "label": "059", "title": "US 10-YEAR YIELD - Siap breakout", "text": "059. US 10-YEAR YIELD - Siap breakout\nWaktu posting: 17 Jan 2026, 20.46 WIB\nAnalisa: breakout\nData: yield 10 tahun bersiap breakout, sementara saham tepat di bawah resistance\nLink: https://x.com/JTheretohelp1/status/2012521972383535413", "link": "https://x.com/JTheretohelp1/status/2012521972383535413", "date": "17 Jan 2026, 20.46 WIB"}, {"num": "063", "label": "063", "title": "NIKKEI (6 jam) - Rising wedge breakdown", "text": "063. NIKKEI (6 jam) - Rising wedge breakdown\nWaktu posting: 11 Des 2025, 10.18 WIB\nAnalisa: rising wedge\nData: bearish rising wedge textbook sedang breakdown; kripto ikut turun setelah keputusan Fed\nLink: https://x.com/JTheretohelp1/status/1998955444988162528", "link": "https://x.com/JTheretohelp1/status/1998955444988162528", "date": "11 Des 2025, 10.18 WIB"}, {"num": "078", "label": "078", "title": "TLT / US 20-Year Bond (Weekly) - Descending triangle breakdown, pola continuation", "text": "078. TLT / US 20-Year Bond (Weekly) - Descending triangle breakdown, pola continuation\nWaktu posting: 14 Sep 2026, 08:34 WIB\nAnalisa: Satu setengah bulan kemudian, TLT menembus rail bawah yang diperingatkan dan obligasi turun cukup jauh (lingkaran merah). Descending triangle ini bukan akhir gerakan; bila terkonfirmasi, ini pola continuation dan Treasury berpotensi jauh lebih rendah.\nData: Last 80,87 (+0,09 / +0,11%); bid 80,87 / ask 80,88; overnight 80,88. Support datar (flat lower trendline) sekitar 82; breakdown di bawahnya.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2099310691702227083", "link": "https://x.com/JTheretohelp1/status/2099310691702227083", "date": "14 Sep 2026, 08:34 WIB"}, {"num": "087", "label": "087", "title": "US 10Y Real Yield - Pola konsolidasi di puncak range", "text": "087. US 10Y Real Yield - Pola konsolidasi di puncak range\nWaktu posting: 19 Agu 2026, 21:34 WIB\nAnalisa: Real rates lebih mirip pola konsolidasi daripada sesuatu yang akan berbalik turun. Penulis memperingatkan agar tidak ikut narasi bahwa berita terbaru dari Treasury akan mendorong pasar lebih tinggi.\nData: Last 2,3984%. Range konsolidasi (kotak merah) kira-kira 1,5% - 2,5%; harga saat ini di dekat batas atas range.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2090085115326083195", "link": "https://x.com/JTheretohelp1/status/2090085115326083195", "date": "19 Agu 2026, 21:34 WIB"}, {"num": "089", "label": "089", "title": "US Dollar Index (2-Month) - Channel multi-tahun masih utuh, inverted hammer di support channel", "text": "089. US Dollar Index (2-Month) - Channel multi-tahun masih utuh, inverted hammer di support channel\nWaktu posting: 1 Des 2025, 03:01 WIB\nAnalisa: Dollar tidak bearish menurut chart ini; channel harga multi-tahun masih sangat utuh. 7th Key mengklaim memanggil THE low saat banyak orang memperkirakan crash. Inverted hammer 2-bulanan tidak bearish; kejadian serupa ditandai Mei 2011, lalu November 2013, Januari 2017, dan November 2021 di dekat support channel.\nData: DXY 99,479 (-0,054 / -0,05%). Harga memantul dari garis bawah channel (sekitar 96-97) dan berada di bawah garis atas channel (sekitar 120+).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1995221569023455434", "link": "https://x.com/JTheretohelp1/status/1995221569023455434", "date": "1 Des 2025, 03:01 WIB"}, {"num": "094", "label": "094", "title": "TA Quiz (Elliott) - Pola koreksi A-B-C dengan proyeksi gelombang C", "text": "094. TA Quiz (Elliott) - Pola koreksi A-B-C dengan proyeksi gelombang C\nWaktu posting: 20 Sep 2026, 04:44 WIB\nAnalisa: Kuis TA: penulis meminta pembaca menebak pola yang dichart dan implikasinya, plus bonus menebak asetnya. Chart menunjukkan koreksi Elliott A-B-C dengan gelombang C dalam struktur (1)-(5) menuju resistance garis putus atas; panel bawah adalah skema dengan short entry saat breakdown dan stop-loss di atas puncak C.\nData: Tidak ada level harga terbaca (skala tanpa angka). Kunci: resistance garis putus atas gelombang C; short entry di breakdown garis putus bawah; stop-loss di atas puncak C.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2101427237408891125", "link": "https://x.com/JTheretohelp1/status/2101427237408891125", "date": "20 Sep 2026, 04:44 WIB"}, {"num": "106", "label": "106", "title": "US Dollar Index (Monthly) - Trendline multi-tahun tetap utuh", "text": "106. US Dollar Index (Monthly) - Trendline multi-tahun tetap utuh\nWaktu posting: 23 Des 2025, 23:01 WIB\nAnalisa: US Dollar terus menentang ekspektasi; trendline naik multi-tahun (sejak 2011) tetap utuh, dengan harga memantul di dekatnya. Sumber: Goldman Sachs/Bloomberg.\nData: DXY 98,484. Trendline naik di sekitar 96-97.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2003496232485027896", "link": "https://x.com/JTheretohelp1/status/2003496232485027896", "date": "23 Des 2025, 23:01 WIB"}];
const SPRITES: Record<string, Spr> = {"C2": {"s": "makro1_a", "x": 0.00142, "y": 0.001209, "w": 0.331439, "h": 0.146253, "ar": 1.92837, "pw": 700, "ph": 363}, "019": {"s": "makro1_a", "x": 0.00142, "y": 0.491136, "w": 0.321023, "h": 0.507655, "ar": 0.5381, "pw": 678, "ph": 1260}, "020": {"s": "makro1_a", "x": 0.323864, "y": 0.491136, "w": 0.330966, "h": 0.507655, "ar": 0.55476, "pw": 699, "ph": 1260}, "021": {"s": "makro1_a", "x": 0.33428, "y": 0.001209, "w": 0.331439, "h": 0.122885, "ar": 2.29508, "pw": 700, "ph": 305}, "022": {"s": "makro1_a", "x": 0.66714, "y": 0.001209, "w": 0.331439, "h": 0.118453, "ar": 2.38095, "pw": 700, "ph": 294}, "026": {"s": "makro1_a", "x": 0.00142, "y": 0.14867, "w": 0.331439, "h": 0.193795, "ar": 1.4553, "pw": 700, "ph": 481}, "029": {"s": "makro1_a", "x": 0.33428, "y": 0.14867, "w": 0.331439, "h": 0.113618, "ar": 2.48227, "pw": 700, "ph": 282}, "037": {"s": "makro1_a", "x": 0.66714, "y": 0.14867, "w": 0.331439, "h": 0.128928, "ar": 2.1875, "pw": 700, "ph": 320}, "045": {"s": "makro1_a", "x": 0.00142, "y": 0.343674, "w": 0.331439, "h": 0.123691, "ar": 2.28013, "pw": 700, "ph": 307}, "049": {"s": "makro1_a", "x": 0.33428, "y": 0.343674, "w": 0.331439, "h": 0.146253, "ar": 1.92837, "pw": 700, "ph": 363}, "050": {"s": "makro1_b", "x": 0.00142, "y": 0.001573, "w": 0.331439, "h": 0.190351, "ar": 1.92837, "pw": 700, "ph": 363}, "051": {"s": "makro1_b", "x": 0.33428, "y": 0.001573, "w": 0.331439, "h": 0.188254, "ar": 1.94986, "pw": 700, "ph": 359}, "052": {"s": "makro1_b", "x": 0.66714, "y": 0.001573, "w": 0.331439, "h": 0.206607, "ar": 1.77665, "pw": 700, "ph": 394}, "057": {"s": "makro1_b", "x": 0.00142, "y": 0.209754, "w": 0.331439, "h": 0.164132, "ar": 2.23642, "pw": 700, "ph": 313}, "059": {"s": "makro1_b", "x": 0.33428, "y": 0.209754, "w": 0.331439, "h": 0.255899, "ar": 1.43443, "pw": 700, "ph": 488}, "063": {"s": "makro1_b", "x": 0.66714, "y": 0.209754, "w": 0.331439, "h": 0.159937, "ar": 2.29508, "pw": 700, "ph": 305}, "078": {"s": "makro1_b", "x": 0.00142, "y": 0.467226, "w": 0.331439, "h": 0.151023, "ar": 2.43056, "pw": 700, "ph": 288}, "087": {"s": "makro1_b", "x": 0.33428, "y": 0.467226, "w": 0.331439, "h": 0.211327, "ar": 1.73697, "pw": 700, "ph": 403}, "089": {"s": "makro1_b", "x": 0.66714, "y": 0.467226, "w": 0.331439, "h": 0.142108, "ar": 2.58303, "pw": 700, "ph": 271}, "094": {"s": "makro1_b", "x": 0.00142, "y": 0.680126, "w": 0.331439, "h": 0.318301, "ar": 1.15321, "pw": 700, "ph": 607}, "106": {"s": "makro1_b", "x": 0.33428, "y": 0.680126, "w": 0.331439, "h": 0.224436, "ar": 1.63551, "pw": 700, "ph": 428}};
const SHEETS: Record<string, string> = {"makro1_a": "../assets/8b95c35c4c43dfb34177e849.webp", "makro1_b": "../assets/e0880977f8aa77046419be51.webp"};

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
