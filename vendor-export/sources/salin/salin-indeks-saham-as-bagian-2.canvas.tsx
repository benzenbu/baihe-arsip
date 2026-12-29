import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Indeks saham AS bagian 2";
const SUB = "24 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":true,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "108", "label": "108", "title": "Dow Jones Transportation Index (Daily) - Reli +25% didorong short squeeze Avis", "text": "108. Dow Jones Transportation Index (Daily) - Reli +25% didorong short squeeze Avis\nWaktu posting: 19 Apr 2026, 04:33 WIB\nAnalisa: 8% dari kenaikan 25% terakhir DJT berasal dari short squeeze Avis (CAR) lebih dari 300%. Avis rugi $995M tahun lalu, tidak profit di 2026, dan menanggung utang lebih dari $26B (junk). Penulis memperingatkan hari perhitungan akan datang; gravitasi dan valuasi akan berarti seperti di setiap bubble.\nData: Last 22.422,08; high 22.562,49; average 16.119,17; low 12.470,80 (8 Apr 2025).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2045616754072719478", "link": "https://x.com/JTheretohelp1/status/2045616754072719478", "date": "19 Apr 2026, 04:33 WIB"}, {"num": "118", "label": "118", "title": "Nasdaq 100 (Daily) - Menguji MA100, resistance ribbon MA20/50", "text": "118. Nasdaq 100 (Daily) - Menguji MA100, resistance ribbon MA20/50\nWaktu posting: 30 Jul 2026, 21:03 WIB\nAnalisa: NDX merebut kembali MA100 pagi itu (setelah laporan MSFT yang bagus dan semis mulai diminati). Resistance jangka dekat tetap ribbon MA20/50 di atas. Pasar menjadi \"traders' paradise\", tetapi tren yang lebih besar perlu diingat.\nData: Last 27.969,06; EMA(20) 28.657,65; MA(50) 29.397,80; MA(100) 27.718,67. RSI 41,75. MACD -448,01 di bawah signal.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2082829346218160510", "link": "https://x.com/JTheretohelp1/status/2082829346218160510", "date": "30 Jul 2026, 21:03 WIB"}, {"num": "122", "label": "122", "title": "Dow Jones Transportation (Weekly) - Target inverse H&S tercapai, resistance trendline & divergensi bearish RSI", "text": "122. Dow Jones Transportation (Weekly) - Target inverse H&S tercapai, resistance trendline & divergensi bearish RSI\nWaktu posting: 17 Apr 2026, 05:27 WIB\nAnalisa: Gerakan inverse H&S tercapai. Setelah Avis mengalami nasib semua saham gamma squeeze sebelumnya, Transports akan merasakan penurunan. Resistance kuat di atas (trendline biru jangka panjang), reli terjadi dengan volume sangat rendah disertai divergensi bearish RSI. Terakhir kali terjadi dengan oscillator serupa: akhir 2021, lalu bear market.\nData: Last 21.812,69; EMA(20) 18.619,12; MA(50) 16.778,59; MA(200) 15.463,43. RSI 73,73.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2044905481261507057", "link": "https://x.com/JTheretohelp1/status/2044905481261507057", "date": "17 Apr 2026, 05:27 WIB"}, {"num": "126", "label": "126", "title": "Nasdaq Futures (1D) - Head & shoulders, 10 kali tertahan di Fib 0,786", "text": "126. Nasdaq Futures (1D) - Head & shoulders, 10 kali tertahan di Fib 0,786\nWaktu posting: 9 Jan 2026, 09:37 WIB\nAnalisa: Dow mencetak rekor baru, tetapi Nasdaq tidak bergerak. Nasdaq tertahan 10 kali di level retracement Fibonacci 0,786. Chart menunjukkan H&S (LS, Head, RS) dengan neckline sekitar 23.800. \"THIS REEKS OF DISTRIBUTION.\"\nData: NQ1! 25.671,00 (-0,16%). Fib 1 (26.396,75); 0,786 (25.864,00); 0,618 (25.445,75); 0,5 (25.152,00); 0,382 (24.858,25); 0,236 (24.494,75); neckline sekitar 23.800.\nNilai dashboard: sangat tinggi\nLink: https://x.com/JTheretohelp1/status/2009454444048732170", "link": "https://x.com/JTheretohelp1/status/2009454444048732170", "date": "9 Jan 2026, 09:37 WIB"}, {"num": "168", "label": "168", "title": "S&P 500 (2W) - mendekati rail atas channel paralel, OBV divergen (balasan)", "text": "168. S&P 500 (2W) - mendekati rail atas channel paralel, OBV divergen (balasan)\nWaktu posting: 21 Apr 2026, 06:13 WIB\nAnalisa: Harga sangat dekat dengan rail atas channel paralel, sementara OBV divergen dan indeks equal-weighted (QQEW, SPXEW) gagal mengonfirmasi. Jika 1,272 (7.187) dan rail tertembus, bisa jadi menarik, tetapi ia menyarankan hati-hati di sini.\nData: S&P 500 7.109,14 (-0,24%); Fib 1,272 (7.187,13); 1 (7.000,50); 0,786 (6.853,67); 0 (6.314,37).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2046366672206934290\nGambar: /workspace/jthere-dashboard/more/final/2046366672206934290.jpg", "link": "https://x.com/JTheretohelp1/status/2046366672206934290", "date": "21 Apr 2026, 06:13 WIB"}, {"num": "169", "label": "169", "title": "Dow Jones Transportation (1W) - mendekati Fib 1,618 dan target inverse H&S (balasan)", "text": "169. Dow Jones Transportation (1W) - mendekati Fib 1,618 dan target inverse H&S (balasan)\nWaktu posting: 15 Apr 2026, 10:22 WIB\nAnalisa: Fib 1,618 dan pengukuran inverse H&S sudah dekat, dan bearish divergence RSI mingguan sudah muncul.\nData: DJT 21.263,78; high 21.875,70; Fib 1,618 (21.287,53); 1 (17.893,...); 0,786 (16.717,65); 0,5 (15.146,76); 0,382 (14.498,63); 0,236 (13.696,70); 0 (12.400,44).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2044255111325626758\nGambar: /workspace/jthere-dashboard/more/final/2044255111325626758.jpg", "link": "https://x.com/JTheretohelp1/status/2044255111325626758", "date": "15 Apr 2026, 10:22 WIB"}, {"num": "170", "label": "170", "title": "S&P 500 E-mini Futures (2h) - resistance Guppy 2 jam dengan hidden bearish divergence (balasan)", "text": "170. S&P 500 E-mini Futures (2h) - resistance Guppy 2 jam dengan hidden bearish divergence (balasan)\nWaktu posting: 2 Apr 2026, 08:56 WIB\nAnalisa: Ada resistance Guppy di chart 2 jam dengan hidden bearish divergence. Menurutnya harga akan turun lebih rendah.\nData: ES 6.586,50 (-0,46%).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2039522380008075578\nGambar: /workspace/jthere-dashboard/more/final/2039522380008075578.jpg", "link": "https://x.com/JTheretohelp1/status/2039522380008075578", "date": "2 Apr 2026, 08:56 WIB"}, {"num": "171", "label": "171", "title": "IWM / Russell 2000 ETF (2W) - tertolak di Fib 1,272, pantau 21EMA mingguan (balasan)", "text": "171. IWM / Russell 2000 ETF (2W) - tertolak di Fib 1,272, pantau 21EMA mingguan (balasan)\nWaktu posting: 13 Mar 2026, 03:33 WIB\nAnalisa: Harga tertolak di Fib 1,272 dan membentuk shooting star. Perhatikan 21EMA mingguan, karena penembusannya akan mengonfirmasi puncak sebelumnya.\nData: IWM 247,46 (-2,15%); Fib 1,272 (262,95); 1 (243,09); 0,786 (227,47); 0,5 (206,60); 0,382 (197,98); 0,236 (187,33); 0 (170,10).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2032193368831230036\nGambar: /workspace/jthere-dashboard/more/final/2032193368831230036.jpg", "link": "https://x.com/JTheretohelp1/status/2032193368831230036", "date": "13 Mar 2026, 03:33 WIB"}, {"num": "173", "label": "173", "title": "Nasdaq 100 E-mini Futures (3W) - MACD 3 mingguan hampir bear cross (balasan)", "text": "173. Nasdaq 100 E-mini Futures (3W) - MACD 3 mingguan hampir bear cross (balasan)\nWaktu posting: 6 Mar 2026, 11:23 WIB\nAnalisa: Candle 3 mingguan ditutup besok, dan kecuali ada penyelamatan di akhir, ada perkembangan menarik: MACD 3 mingguan Nasdaq hampir bear cross (panah kuning). Chart juga menunjukkan double top di gelombang 5 dengan break rising bearish wedge, serta koreksi WXYXZ.\nData: NQ 25.085,50 (+0,14%); Fib 1,618 (25.785,25); 1 (22.277,75); 0,786 (21.063,25); 0,618 (20.109,75); 0,5 (19.440,00); 0,382 (18.770,25); 0,236 (17.941,75); 0 (16.602,25).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2029774961418850321\nGambar: /workspace/jthere-dashboard/more/final/2029774961418850321.jpg", "link": "https://x.com/JTheretohelp1/status/2029774961418850321", "date": "6 Mar 2026, 11:23 WIB"}, {"num": "174", "label": "174", "title": "S&P 500 (1D) - Advance/Decline line dan puncak pasar 2007 (balasan)", "text": "174. S&P 500 (1D) - Advance/Decline line dan puncak pasar 2007 (balasan)\nWaktu posting: 4 Mar 2026, 00:25 WIB\nAnalisa: Garis A/D cenderung mencapai puncak bersamaan dengan pasar, contohnya 2007. TA menunjukkan potensi breakdown indeks utama, dan oscillator akan mendahului sebelum garis A/D akhirnya turun. A/D sudah turun dari puncaknya.\nData: S&P 500 (SPCFD) 6.793,55 (-1,28%); chart pembanding 2005-2007 dengan label \"A/D ATH 2007\".\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2028884564144226524\nGambar: /workspace/jthere-dashboard/more/final/2028884564144226524.jpg", "link": "https://x.com/JTheretohelp1/status/2028884564144226524", "date": "4 Mar 2026, 00:25 WIB"}, {"num": "177", "label": "177", "title": "S&P 500 (1W) - channel multi-tahun dan BB width squeeze (balasan)", "text": "177. S&P 500 (1W) - channel multi-tahun dan BB width squeeze (balasan)\nWaktu posting: 20 Feb 2026, 03:09 WIB\nAnalisa: Ia mengingatkan bahwa chart mingguan juga memicu selloff hingga April lalu, dengan BB width dan indikator squeeze di panel bawah.\nData: S&P 500 6.848,88 (-0,47%); label October 2025, Q1 2026, diagonal support, multi-year price channel, tariff tantrum low.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2024577040943337581\nGambar: /workspace/jthere-dashboard/more/final/2024577040943337581.jpg", "link": "https://x.com/JTheretohelp1/status/2024577040943337581", "date": "20 Feb 2026, 03:09 WIB"}, {"num": "182", "label": "182", "title": "Nasdaq Composite (1W) - channel, Fib 1,618 dan 21EMA mingguan (balasan)", "text": "182. Nasdaq Composite (1W) - channel, Fib 1,618 dan 21EMA mingguan (balasan)\nWaktu posting: 15 Feb 2026, 04:57 WIB\nAnalisa: Nasdaq dalam channel naik dengan level Fib retracement. Dua puncak sebelumnya di channel ditandai silang merah, dan area koreksi ditandai elips -16% dan -28%. MACD mingguan sudah bearish. Ia menambahkan konteks weekly 21EMA.\nData: Nasdaq 22.546,67 (-0,22%); Fib 1,618 = 23.580,30; 1 = 20.227,92; 0,786 = 19.067,07; 0,618 = 18.155,04; 0,5 = 17.225,64; 0,382 = 16.825,55; 0,236 = 16.083,56; 0 = 14.803,36; koreksi sebelumnya -16% dan -28%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2022792355280007320\nGambar: /workspace/jthere-dashboard/more/final/2022792355280007320.jpg", "link": "https://x.com/JTheretohelp1/status/2022792355280007320", "date": "15 Feb 2026, 04:57 WIB"}, {"num": "186", "label": "186", "title": "S&P 400 (2W) - irregular flat menuju rail atas di 1,272 (balasan)", "text": "186. S&P 400 (2W) - irregular flat menuju rail atas di 1,272 (balasan)\nWaktu posting: 7 Feb 2026, 22:36 WIB\nAnalisa: Menurutnya indeks ini membentuk irregular flat, bukan cup and handle. Gelombang (C) sedang naik menuju rail atas channel di level 1,272. Semua puncak sebelumnya terjadi saat money flow (MFI) menurun, dan sekarang MFI juga turun (panah merah). Ia bilang tidak bijak long di sini.\nData: S&P 400 (SPCFD) 3.587,00 (+3,07%); Fib 1,272 = 3.645,73; 1 = 3.403,55; 0,786 = 3.213,01; 0,618 = 3.063,42; 0,5 = 2.958,36; 0,382 = 2.853,29; 0,236 = 2.723,30.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2020159796452757895\nGambar: /workspace/jthere-dashboard/more/final/2020159796452757895.jpg", "link": "https://x.com/JTheretohelp1/status/2020159796452757895", "date": "7 Feb 2026, 22:36 WIB"}, {"num": "193", "label": "193", "title": "S&P 500 - pola mirip awal 2025, pasar mulai lelah", "text": "193. S&P 500 - pola mirip awal 2025, pasar mulai lelah\nWaktu posting: 26 Jan 2026, 20:39 WIB\nAnalisa: Chart dari The Market Ear/LSEG dengan dua lengkungan biru yang membandingkan pola 2024-awal 2025 dan pola saat ini. Menurut komentarnya, setup sekarang mirip awal 2025: indeks naik 39% dari low April, tapi SPX hampir tidak bergerak sejak Oktober dan momentum melemah.\nData: SPX 6.893,12; indeks naik 39% dari low April (dari teks).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2015781717286461925\nGambar: /workspace/jthere-dashboard/more/final/2015781717286461925.jpg", "link": "https://x.com/JTheretohelp1/status/2015781717286461925", "date": "26 Jan 2026, 20:39 WIB"}, {"num": "202", "label": "202", "title": "IWM / Russell 2000 (2W) - rintangan ekstensi Fib 4,236 (balasan)", "text": "202. IWM / Russell 2000 (2W) - rintangan ekstensi Fib 4,236 (balasan)\nWaktu posting: 9 Jan 2026, 10:48 WIB\nAnalisa: IWM mendekati level ekstensi Fib 4,236 yang menjadi rintangan besar (panah). Jika ditembus dan bertahan beberapa minggu, sangat bullish; jika gagal, sebaliknya.\nData: IWM 258,27 (+1,09%); Fib 4,236 = 253,56; 3,618 = 221,58; 2,618 = 169,82; 1,618 = 118,07; 1 = 86,09; 0,786 = 78,01; 0,618 = 66,32; 0,5 = 60,21; 0,382 = 54,10; 0,236 = 46,55; 0 = 34,33.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2009472331585122485\nGambar: /workspace/jthere-dashboard/more/final/2009472331585122485.jpg", "link": "https://x.com/JTheretohelp1/status/2009472331585122485", "date": "9 Jan 2026, 10:48 WIB"}, {"num": "207", "label": "207", "title": "S&P 500 (Monthly) - Cup & handle, megaphone, dan hanging man", "text": "207. S&P 500 (Monthly) - Cup & handle, megaphone, dan hanging man\nWaktu posting: 21 Des 2025, 01:58 WIB\nAnalisa: Menebak pergerakan pasar dan menyerahkan masa depan finansial pada keberuntungan itu berisiko; ajakan belajar trading dengan lebih akurat. Chart bulanan menunjukkan cup & handle 2022-2023 dengan measured move ke atas, lalu pola megaphone (expanding) dan candle hanging man di puncak dekat resistance horizontal merah sekitar 6.888.\nData: Last 6.838,68 (+70,86, +1,05%); resistance horizontal sekitar 6.888,96; garis leher cup sekitar 4.900.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2002453584089436219\nGambar: /workspace/jthere-dashboard/more/final/2002453584089436219.jpg", "link": "https://x.com/JTheretohelp1/status/2002453584089436219", "date": "21 Des 2025, 01:58 WIB"}, {"num": "210", "label": "210", "title": "SPY / S&P 500 (2H) - Skema distribusi Wyckoff dengan UTAD (balasan)", "text": "210. SPY / S&P 500 (2H) - Skema distribusi Wyckoff dengan UTAD (balasan)\nWaktu posting: 19 Des 2025, 07:02 WIB\nAnalisa: Chart ini juga yang menentukan nasib Bitcoin di UTAD. Foto layar menunjukkan skema distribusi Wyckoff: PSY, BC, AR, ST, SOW in Phase B, UT, lalu UTAD dan test, diikuti LPSY, SOW, dan LPSY di Phase D menuju Phase E. Di sampingnya ada diagram \"Analyses of Trading Ranges\".\nData: Close 689,06; O 688,43; H 689,09; L 688,04.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2001805347775021507\nGambar: /workspace/jthere-dashboard/more/final/2001805347775021507.jpg", "link": "https://x.com/JTheretohelp1/status/2001805347775021507", "date": "19 Des 2025, 07:02 WIB"}, {"num": "212", "label": "212", "title": "S&P 500 (Weekly) - Analog rounding top GFC dari member", "text": "212. S&P 500 (Weekly) - Analog rounding top GFC dari member\nWaktu posting: 16 Des 2025, 08:25 WIB\nAnalisa: Chart kiriman salah satu member \"7th Key\" yang disebut punya wawasan teknikal bagus. Chart mingguan S&P 500 era GFC memperlihatkan rounding top besar, garis tren naik merah yang tertembus, garis support horizontal hijau, dan tanggal 10 Des 2007, 3 Mar 2008, 19 Mei 2008 sebelum crash.\nData: Header S&P 500 CFD: 6.860,19, close 6.816,52; garis horizontal hijau di chart GFC sekitar 1.369,92.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2000739021022982215\nGambar: /workspace/jthere-dashboard/more/final/2000739021022982215.jpg", "link": "https://x.com/JTheretohelp1/status/2000739021022982215", "date": "16 Des 2025, 08:25 WIB"}, {"num": "214", "label": "214", "title": "S&P 500 (Daily) - Pengukuran Fibonacci tercapai, mungkin new high kecil dulu (balasan)", "text": "214. S&P 500 (Daily) - Pengukuran Fibonacci tercapai, mungkin new high kecil dulu (balasan)\nWaktu posting: 7 Des 2025, 01:49 WIB\nAnalisa: Mungkin ada new high kecil sebelum turun ke kedalaman. Pengukuran pada dasarnya sudah tercapai. Terasa mirip 2021/22 dan Des/Jan 2025. Chart menandai \"6186 Top Call\", \"V-Shaped Bottom\", \"4835 Bottom Call\", titik A-B-C, dan kemungkinan double top di area 1,618 pada November-Desember.\nData: Last 6.870,39; Fib 1,618 (6.969,27); 0,786 (6.692,61); 1,272 (6.513,15); 0,5 (6.364,27); 0,382 (6.228,80); 1 (6.154,59); 0,236 (6.061,19); 0,786 (5.872,48); 0,5 (5.790,26); 0,618 (5.651,01); 0,5 (5.495,45); 0,382 (5.339,90); 0,236 (5.147,43); 6186 Top Call; 4835 Bottom Call.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1997377915466527183\nGambar: /workspace/jthere-dashboard/more/final/1997377915466527183.jpg", "link": "https://x.com/JTheretohelp1/status/1997377915466527183", "date": "7 Des 2025, 01:49 WIB"}, {"num": "221", "label": "221", "title": "S&P 500 (Weekly) - Backtest garis tren setelah breakout (balasan)", "text": "221. S&P 500 (Weekly) - Backtest garis tren setelah breakout (balasan)\nWaktu posting: 24 Nov 2025, 08:24 WIB\nAnalisa: Chart diperbaiki. Jangan kaget bila ada reflexive retrace rally dari garis tren. Seasonalitas biasanya bagus menjelang Thanksgiving, tapi siap-siap bahwa itu hanya retrace. Chart menandai \"Just a backtest of this trendline breakout?\" dengan garis tren putus biru, plus RSI mingguan dengan garis tren turun.\nData: Close 6.602,99; RSI(14) 57,23.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/1992766204130275432\nGambar: /workspace/jthere-dashboard/more/final/1992766204130275432.jpg", "link": "https://x.com/JTheretohelp1/status/1992766204130275432", "date": "24 Nov 2025, 08:24 WIB"}, {"num": "228", "label": "228", "title": "SPDR S&P 500 ETF / SPY (1D) - jalur A-B-C: turun ke OpEx lalu Santa rally sebelum tren turun berlanjut (balasan)", "text": "228. SPDR S&P 500 ETF / SPY (1D) - jalur A-B-C: turun ke OpEx lalu Santa rally sebelum tren turun berlanjut (balasan)\nWaktu posting: 10 Dec 2026, 22:37 WIB\nAnalisa: Balasan kepada John. Call John justru sesuai dengan yang ia perkirakan: ini wrong footing paling ekstrem dan menarik dari sisi Fibonacci. Jalur yang ia posting di platformnya: A = swing high terakhir, B = turun bertahap ke OpEx (retrace 0,618), C = measured move (Santa rally, jika terjadi). Garis putus-putus vertikal = OpEx minggu depan, dan A→B = B→C. Artinya akan ada rasa sakit di kedua arah sebelum tren turun berlanjut memasuki Tahun Baru. Skenario ini hanya invalid jika ada daily close di bawah awal A (swing low terakhir); jika itu terjadi, kenaikan akhir tahun menjadi kurang mungkin. Chart menandai (A), (B), (C) dengan panah merah besar turun setelah C, dan profil volume di kanan.\nData: SPY 724,75 (+0,05%); garis putus vertikal 18 Dec '26 (OpEx); Fibonacci 1 (761,18), 0,786 (749,60), 0,618 (740,54), 0,382 (727,81), 0,236 (727,98), 0,5 (713,68), 0,618 (707,23), 0,786 (698,09), 1 (686,46); pengukuran 54,07 (7,65%) dan 53,81 (7,82%); Overnight 718,20.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2131050570622345582\nGambar: /workspace/jthere-dashboard/more3/final/2131050570622345582.jpg", "link": "https://x.com/JTheretohelp1/status/2131050570622345582", "date": "10 Dec 2026, 22:37 WIB"}, {"num": "229", "label": "229", "title": "S&P 500 / SPX (Weekly) - bulls hidup dari doa dan waktu pinjaman menjelang FOMC dan OpEx", "text": "229. S&P 500 / SPX (Weekly) - bulls hidup dari doa dan waktu pinjaman menjelang FOMC dan OpEx\nWaktu posting: 9 Dec 2026, 04:35 WIB\nAnalisa: Menurutnya bulls sedang hidup dari doa dan waktu pinjaman. Dengan keputusan suku bunga FOMC besok (kemungkinan kenaikan 25 bps) dan OpEx terbesar tahun ini minggu depan, banyak pelaku pasar berisiko lengah. Pandangan teknikal 7th Key: terlepas dari kemungkinan rally akhir tahun (yang tidak pasti), pasar menghadapi risiko serius collapse setelah OpEx hingga awal 2027. Singkatnya, chart S&P tidak terlihat sehat. Chart mingguan StockCharts menampilkan EMA 26, MA 50, MA 200, ADX, dan MACD yang sudah bear cross dan menurun.\nData: SPX 7.257,08 (-0,55%), perubahan -39,99; EMA(26) 7.442,46; MA(50) 7.281,81; MA(200) 5.840,93; ADX(14) 20,79, +DI 13,74, -DI 30,95; MACD(12,26,9) -18,078, 57,507, -75,585.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2130416098210193493\nGambar: /workspace/jthere-dashboard/more3/final/2130416098210193493.jpg", "link": "https://x.com/JTheretohelp1/status/2130416098210193493", "date": "9 Dec 2026, 04:35 WIB"}, {"num": "240", "label": "240", "title": "iShares Expanded Tech-Software Sector ETF / IGV (2W, Stoch/RSI) - Exhibit A: Stochastic/RSI 2 minggu IGV (balasan)", "text": "240. iShares Expanded Tech-Software Sector ETF / IGV (2W, Stoch/RSI) - Exhibit A: Stochastic/RSI 2 minggu IGV (balasan)\nWaktu posting: 19 Nov 2026, 23:22 WIB\nAnalisa: Balasan kepada @BCBacker: \"I present to your attention, Exhibit A\", yaitu Stochastic/RSI 2 minggu dari IGV. Chart hanya menampilkan oscillator Stochastic/RSI 2 minggu, yang baru berbalik turun dari area jenuh beli di dekat 100, dengan panah merah besar ke bawah.\nData: Panel 2-Week Stochastic/RSI IGV; oscillator baru turun dari sekitar 95-100.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2123451743636013378\nGambar: /workspace/jthere-dashboard/more3/final/2123451743636013378.jpg", "link": "https://x.com/JTheretohelp1/status/2123451743636013378", "date": "19 Nov 2026, 23:22 WIB"}, {"num": "263", "label": "263", "title": "Dow Jones Industrial Average (2W) - 1929 vs sekarang, lonjakan VIX berikutnya bisa awal sesuatu yang lebih besar (balasan)", "text": "263. Dow Jones Industrial Average (2W) - 1929 vs sekarang, lonjakan VIX berikutnya bisa awal sesuatu yang lebih besar (balasan)\nWaktu posting: 12 Oct 2025, 04:45 WIB\nAnalisa: Balasan kepada @TrendSpider. Menurutnya VIX indikator yang bagus saat bull market dan saat rasa takut SEHARUSNYA dibeli, tetapi lonjakan VIX berikutnya mungkin dilihat investor cerdas sebagai awal sesuatu yang lebih besar. Pembeli dip akan segera belajar bahwa makro, fundamental, dan valuasi benar-benar penting. Chart berjudul \"Current ? 1929\" menampilkan overlay Dow saat ini (merah) dengan Dow era 1929 (putih) pada skala log, dengan penanda panah dan titik yang menyelaraskan kedua periode.\nData: Dow 45.479,61 (-878,82, -1,90%); label \"Current ? 1929\".\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/1977128540350169449\nGambar: /workspace/jthere-dashboard/more3/final/1977128540350169449.jpg", "link": "https://x.com/JTheretohelp1/status/1977128540350169449", "date": "12 Oct 2025, 04:45 WIB"}];
const SPRITES: Record<string, Spr> = {"108": {"s": "indeks2_a", "x": 0.000867, "y": 0.000877, "w": 0.202371, "h": 0.123904, "ar": 1.65094, "pw": 700, "ph": 424}, "118": {"s": "indeks2_a", "x": 0.204105, "y": 0.000877, "w": 0.202371, "h": 0.168907, "ar": 1.21107, "pw": 700, "ph": 578}, "122": {"s": "indeks2_a", "x": 0.407343, "y": 0.000877, "w": 0.202371, "h": 0.170076, "ar": 1.20275, "pw": 700, "ph": 582}, "126": {"s": "indeks2_a", "x": 0.000867, "y": 0.171829, "w": 0.202371, "h": 0.089129, "ar": 2.29508, "pw": 700, "ph": 305}, "168": {"s": "indeks2_a", "x": 0.204105, "y": 0.171829, "w": 0.202371, "h": 0.082992, "ar": 2.46479, "pw": 700, "ph": 284}, "169": {"s": "indeks2_a", "x": 0.000867, "y": 0.261835, "w": 0.202371, "h": 0.356224, "ar": 0.57424, "pw": 700, "ph": 1219}, "170": {"s": "indeks2_a", "x": 0.204105, "y": 0.261835, "w": 0.202371, "h": 0.357393, "ar": 0.57236, "pw": 700, "ph": 1223}, "171": {"s": "indeks2_a", "x": 0.407343, "y": 0.261835, "w": 0.195432, "h": 0.368206, "ar": 0.53651, "pw": 676, "ph": 1260}, "173": {"s": "indeks2_a", "x": 0.603643, "y": 0.261835, "w": 0.199191, "h": 0.368206, "ar": 0.54683, "pw": 689, "ph": 1260}, "174": {"s": "indeks2_a", "x": 0.8037, "y": 0.261835, "w": 0.195432, "h": 0.368206, "ar": 0.53651, "pw": 676, "ph": 1260}, "177": {"s": "indeks2_a", "x": 0.407343, "y": 0.171829, "w": 0.202371, "h": 0.082408, "ar": 2.48227, "pw": 700, "ph": 282}, "182": {"s": "indeks2_a", "x": 0.000867, "y": 0.630918, "w": 0.19601, "h": 0.368206, "ar": 0.5381, "pw": 678, "ph": 1260}, "186": {"s": "indeks2_b", "x": 0.00142, "y": 0.599683, "w": 0.321023, "h": 0.399366, "ar": 0.5381, "pw": 678, "ph": 1260}, "193": {"s": "indeks2_b", "x": 0.00142, "y": 0.000951, "w": 0.331439, "h": 0.155626, "ar": 1.42566, "pw": 700, "ph": 491}, "202": {"s": "indeks2_b", "x": 0.33428, "y": 0.000951, "w": 0.331439, "h": 0.096672, "ar": 2.29508, "pw": 700, "ph": 305}, "207": {"s": "indeks2_b", "x": 0.66714, "y": 0.000951, "w": 0.331439, "h": 0.096672, "ar": 2.29508, "pw": 700, "ph": 305}, "210": {"s": "indeks2_b", "x": 0.00142, "y": 0.157528, "w": 0.331439, "h": 0.111569, "ar": 1.98864, "pw": 700, "ph": 352}, "212": {"s": "indeks2_b", "x": 0.33428, "y": 0.157528, "w": 0.331439, "h": 0.107132, "ar": 2.07101, "pw": 700, "ph": 338}, "214": {"s": "indeks2_b", "x": 0.66714, "y": 0.157528, "w": 0.331439, "h": 0.101109, "ar": 2.19436, "pw": 700, "ph": 319}, "221": {"s": "indeks2_b", "x": 0.00142, "y": 0.270048, "w": 0.331439, "h": 0.129952, "ar": 1.70732, "pw": 700, "ph": 410}, "228": {"s": "indeks2_b", "x": 0.33428, "y": 0.270048, "w": 0.331439, "h": 0.103328, "ar": 2.14724, "pw": 700, "ph": 326}, "229": {"s": "indeks2_b", "x": 0.66714, "y": 0.270048, "w": 0.331439, "h": 0.212678, "ar": 1.04322, "pw": 700, "ph": 671}, "240": {"s": "indeks2_b", "x": 0.00142, "y": 0.483677, "w": 0.331439, "h": 0.115055, "ar": 1.92837, "pw": 700, "ph": 363}, "263": {"s": "indeks2_b", "x": 0.323864, "y": 0.599683, "w": 0.331439, "h": 0.398732, "ar": 0.55644, "pw": 700, "ph": 1258}};
const SHEETS: Record<string, string> = {"indeks2_a": "../assets/eec4c718765415a71d848257.webp", "indeks2_b": "../assets/60f16f30caa1167270da66ae.webp"};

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
