import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Chart baru 289–313";
const SUB = "25 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":false,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":true,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "289", "label": "289", "title": "Light Crude Oil / WTI (Daily) - uang bisa dicetak, tetapi minyak tidak; sinyal WTI mayoritas bullish", "text": "289. Light Crude Oil / WTI (Daily) - uang bisa dicetak, tetapi minyak tidak; sinyal WTI mayoritas bullish\nWaktu posting: 13 Oct 2026, 02:44 WIB\nAnalisa: Menurutnya pemerintah bisa mencetak uang, memengaruhi pasar dengan pernyataan, dan memberi banyak \"taco\", tetapi tidak bisa mencetak minyak atau produk olahannya. Ia menilai setup WTI bullish: garis DI+ di atas ADX (panel atas), stochastic naik (panel bawah), dan WTI di atas semua MA; MACD hampir bersilangan sehingga netral. Apa pun kebijakan moneter, intervensi, atau stimulus, prinsip ekonomi fundamental tetap berlaku. Chart harian menunjukkan WTI 93,57 di atas EMA(20) 91,99, MA(50) 89,18, dan MA(200) 80,28.\nData: WTI 93,57 (+1,72, +1,87%); Open 91,83, High 94,36, Low 89,61, Prev Close 91,85; EMA(20) 91,99; MA(50) 89,18; MA(200) 80,28; ADX(14) 17,10, +DI 22,76, -DI 14,51; MACD(12,26,9) -0,010, 0,378, -0,388; Full STO %K(14,3) %D(3) 54,22, 37,22.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2109731830744371213\nGambar: /workspace/jthere-dashboard/more4/final/2109731830744371213.jpg", "link": "https://x.com/JTheretohelp1/status/2109731830744371213", "date": "13 Oct 2026, 02:44 WIB"}, {"num": "290", "label": "290", "title": "Emas / Gold (1D) - bull jangka panjang, tetapi pasar opsi dan TA berteriak lebih rendah; rail sudah hilang", "text": "290. Emas / Gold (1D) - bull jangka panjang, tetapi pasar opsi dan TA berteriak lebih rendah; rail sudah hilang\nWaktu posting: 7 Oct 2026, 22:26 WIB\nAnalisa: Ia menegaskan tetap bullish emas jangka panjang, tetapi sejak puncak emas dan perak (disebut di X dan komunitas privatnya), pasar opsi dan TA berteriak lebih rendah sementara kerumunan meneriakkan \"lebih tinggi\". Praktik terbaik menurutnya: saat sentimen serakah tetapi chart... (teks terpotong). Chart harian emas menunjukkan pola A-B-C dengan gelombang Elliott i-v, April 17th Swing High, C (B), June 30th Swing Low, dan garis merah menurun dari C. Catatan \"Bulls do NOT want to lose this rail. They just lost this rail!!\" di sekitar 3.900, serta garis merah horizontal \"Point of Control Below June 30th Low, Also equated to Fib Measurement\" di sekitar 3.291.\nData: Gold O4.285,100 H4.286,200 L4.135,850 C4.150,381, -133,749 (-3,12%); Fibonacci 1 (4.900,603), 0,786 (4.678,432), 0,618 (4.511,098), 0,5 (4.397,157), 0,382 (4.286,094), 0,236 (4.152,582), 0 (3.945,431); level bawah 0,618 (3.79...) dan 0,786 (3.57...); garis Point of Control 3.291,445.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2107855041704927663\nGambar: /workspace/jthere-dashboard/more4/final/2107855041704927663.jpg", "link": "https://x.com/JTheretohelp1/status/2107855041704927663", "date": "7 Oct 2026, 22:26 WIB"}, {"num": "291", "label": "291", "title": "Bitcoin (2W) - roadmap siklus dari call sebelumnya: Log Growth Arc, puncak dan dasar siklus Hurst (balasan)", "text": "291. Bitcoin (2W) - roadmap siklus dari call sebelumnya: Log Growth Arc, puncak dan dasar siklus Hurst (balasan)\nWaktu posting: 7 Oct 2026, 21:39 WIB\nAnalisa: Balasan kepada @MBurntingz. Ia menjelaskan telah menghapus akun lamanya sehingga tidak ada referensi, lalu membagikan roadmap dari call sebelumnya sebagai bukti, dengan timestamp sebagai receipt. Chart 2 minggu Bitcoin menampilkan Log Growth Arc putih di atas, penanda Cycle Top (2013, 2017, 2021, 2025) dan Cycle Low, serta gelombang sinus siklus Hurst di bawah dengan puncak siklus dan HCL (Hurst Cycle Low); jarak antar siklus sekitar 1491 dan 1400 hari. Legenda: Sine Line = Cycle Tops, Hurst Cycle = Cycle Lows.\nData: BTC 2W 117.477, -4.218 (-3,47%) (chart dibuat 10 Oct 2026 18:41 UTC; harga di header 117.477 tampaknya dari chart lama); Cycle Top 2013, 2017, 2021, 2025; tanggal penanda 25 Nov '13, 05 Jan '16, 04 Dec '17, 03 Dec '18, 11 Oct '21, 24 Oct '22, 27 Oct '25; 1491 Days, 1400 Days, 1400 Days.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2107843369808359743\nGambar: /workspace/jthere-dashboard/more4/final/2107843369808359743.jpg", "link": "https://x.com/JTheretohelp1/status/2107843369808359743", "date": "7 Oct 2026, 21:39 WIB"}, {"num": "292", "label": "292", "title": "VanEck Semiconductor ETF / SMH (1D) - naik ke Fib 0,786 atau 0,886 akan mendorong Nasdaq dan S&P ke target lebih tinggi (balasan)", "text": "292. VanEck Semiconductor ETF / SMH (1D) - naik ke Fib 0,786 atau 0,886 akan mendorong Nasdaq dan S&P ke target lebih tinggi (balasan)\nWaktu posting: 7 Oct 2026, 06:41 WIB\nAnalisa: Balasan singkat kepada @FinanceLancelot: \"Time will tell!\" Chart harian SMH menunjukkan hitungan gelombang Elliott dengan pola hijau dan merah, label (V???) di puncak kiri dan II? di kanan atas. Anotasi: \"A move to the .786 Fib or .886 sends the Nasdaq & S&P to higher targets\", dengan panah merah ke 1 (673,45) dan panah kuning ke 0,886 (654,31); target di kanan ditandai lingkaran.\nData: SMH 632,50, -1,40 (-0,22%); Fibonacci 1 (673,45), 0,886 (654,31), 0,786 (617,27), 0,618 (608,71), 0,618 (599,41), 0,382 (575,20), 0,382 (568,71), 0,236 (560,72), 0,236 (543,96), 0 (538,07), 0 (503,96); Post 633,50; pengukuran +19%.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2107617281123467598\nGambar: /workspace/jthere-dashboard/more4/final/2107617281123467598.jpg", "link": "https://x.com/JTheretohelp1/status/2107617281123467598", "date": "7 Oct 2026, 06:41 WIB"}, {"num": "293", "label": "293", "title": "Philadelphia Semiconductor Index / SOX (1D) - SOX harian dengan gelombang Elliott, mendekati Fib 0,786 (balasan)", "text": "293. Philadelphia Semiconductor Index / SOX (1D) - SOX harian dengan gelombang Elliott, mendekati Fib 0,786 (balasan)\nWaktu posting: 7 Oct 2026, 04:54 WIB\nAnalisa: Balasan kepada @great_martis: \"Here, I'll add another log to your fire\", dengan chart SOX harian. Chart menunjukkan hitungan gelombang Elliott (1)-(5) turun lalu (A)-(B)-(C) naik, dengan SOX naik mendekati area C di sekitar Fib 0,786 (13.645,25), yang dilingkari merah.\nData: SOX 1D O13.200,97 H13.649,98 L13.218,20 C13.262,19, -70,05 (-0,52%); Fibonacci 1 (14.674,36), 0,786 (13.645,25), 0,618 (12.888,19), 0,786 (12.894,80), 0,618 (12.501,90), 0,5 (12.081,68), 0,382 (11.895,08), 0,236 (11.518,47), 0 (11.042,84), 0 (10.447,20).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2107590406800368108\nGambar: /workspace/jthere-dashboard/more4/final/2107590406800368108.jpg", "link": "https://x.com/JTheretohelp1/status/2107590406800368108", "date": "7 Oct 2026, 04:54 WIB"}, {"num": "294", "label": "294", "title": "Bitcoin (2W) - chart siklus asli 2 minggu: Log Growth Arc dan siklus Hurst 1400 hari (balasan)", "text": "294. Bitcoin (2W) - chart siklus asli 2 minggu: Log Growth Arc dan siklus Hurst 1400 hari (balasan)\nWaktu posting: 7 Oct 2026, 04:51 WIB\nAnalisa: Balasan kepada @Shokovanila dan lainnya. Ia mengakui mungkin ada typo saat menggambar chart dan meminta maaf karena chart kurang bagus, hanya tersimpan di ponselnya. Chart 2 minggu Bitcoin menampilkan Log Growth Arc oranye yang menghubungkan Cycle Top 2013, 2017, 2021, dan 2025, Cycle Low, serta gelombang siklus Hurst di bawah dengan Cycle Top dan HCL berjarak 1400 hari. Legenda: Sine Line = Cycle Tops, Hurst Cycle = Cycle Lows.\nData: BTC 2W 85.581, -175 (-0,20%); tanggal penanda 25 Nov '13, 05 Jan '16, 04 Dec '17, 03 Dec '18, 11 Oct '21, 24 Oct '22, 29 Sep '26; 1400 Days.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2107589667231298014\nGambar: /workspace/jthere-dashboard/more4/final/2107589667231298014.jpg", "link": "https://x.com/JTheretohelp1/status/2107589667231298014", "date": "7 Oct 2026, 04:51 WIB"}, {"num": "295", "label": "295", "title": "USDT Dominance (1D) - dominasi USDT turun ke Fib 0,786 dengan divergensi pada indikator bawah (balasan)", "text": "295. USDT Dominance (1D) - dominasi USDT turun ke Fib 0,786 dengan divergensi pada indikator bawah (balasan)\nWaktu posting: 5 Oct 2026, 23:05 WIB\nAnalisa: Balasan kepada @mrs_btc_ dan @AGratefulApe: \"Please use the TA.\" Chart harian Market Cap USDT Dominance menunjukkan dominasi naik tajam dari akhir 2025 ke puncak sekitar 9,4% pada Juni 2026 lalu turun ke sekitar 6,4%, mendekati Fib 0,786 (6,334%), dengan panah putih turun. Panel indikator bawah menunjukkan pola divergensi yang membentuk segitiga kecil.\nData: USDT.D O6,317% H6,408% L6,277% C6,402%, +0,086 (+1,36%); Fibonacci 0 (9,378%), 0,236 (8,335%), 0,382 (7,750%), 0,5 (7,306%), 0,618 (6,888%), 0,786 (6,334%), 0,886 (6,026%), 1 (5,692%).\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2107140074345205911\nGambar: /workspace/jthere-dashboard/more4/final/2107140074345205911.jpg", "link": "https://x.com/JTheretohelp1/status/2107140074345205911", "date": "5 Oct 2026, 23:05 WIB"}, {"num": "296", "label": "296", "title": "S&P 500 Equal Weight vs SPY (intraday) - divergensi equal-weight dan market-weight, perhatikan semikonduktor dan Magnificent Seven", "text": "296. S&P 500 Equal Weight vs SPY (intraday) - divergensi equal-weight dan market-weight, perhatikan semikonduktor dan Magnificent Seven\nWaktu posting: 3 Oct 2026, 03:14 WIB\nAnalisa: Menurutnya pasar ditutup hijau, tetapi banyak arus berlawanan di bawah permukaan. Data tenaga kerja \"Goldilocks\" dan angka inflasi membantu menjaga saham tetap tinggi menjelang penutupan mingguan. Divergensi terlihat saat membandingkan kinerja equal-weight dengan market-weight: perdagangan AI praktis menjadi pasar secara keseluruhan, sementara sisanya tertinggal. Karena itu perhatian harus tertuju pada saham semikonduktor dan Magnificent Seven; begitu kelompok ini mencapai puncak, akan ada bukti teknikal untuk membuat call pasti atas S&P 500 dan Nasdaq, dan menurutnya kita mendekati titik itu. Chart membandingkan RSP (equal weight, merah) yang tren turun dengan SPY (hijau) yang tren naik sejak pertengahan September.\nData: Invesco S&P 500 Equal Weight ETF (RSP) 209,74001; State Street SPDR S&P 500 ETF Trust (SPY) 769,3049; garis tren putus-putus hijau naik pada SPY dan merah turun pada RSP; periode 14 Sep-2 Oct 2026.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2106115611927462395\nGambar: /workspace/jthere-dashboard/more4/final/2106115611927462395.jpg", "link": "https://x.com/JTheretohelp1/status/2106115611927462395", "date": "3 Oct 2026, 03:14 WIB"}, {"num": "297", "label": "297", "title": "Dow Jones Industrial Average (3M) - overlay 1929 vs sekarang, shooting star kuartalan di puncak (balasan)", "text": "297. Dow Jones Industrial Average (3M) - overlay 1929 vs sekarang, shooting star kuartalan di puncak (balasan)\nWaktu posting: 2 Oct 2026, 12:52 WIB\nAnalisa: Balasan kepada @FranciscoSGReis. Ia menjelaskan chart sebelumnya menjadi miring/terdistorsi karena grok, lalu membagikan versi aslinya; ia meminta maaf karena berupa screenshot dari ponsel. Chart 3 bulan Dow menampilkan overlay oranye pergerakan era 1929 yang digeser ke posisi sekarang, dengan label Top 1/Dot Com, Top 2/GFC, Bear Mkt Low 1 dan Bear Mkt Low 2, hitungan gelombang, serta \"Shooting Star\" di puncak saat ini yang ditandai panah ke \"Current\" dan tanda silang merah.\nData: DJI 3M 50.926,56, +20,51 (+0,04%); label Current, Shooting Star, 1929; level sumbu 77.500, 69.500, 61.500, 55.500, 50.926,56.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2105898585678282914\nGambar: /workspace/jthere-dashboard/more4/final/2105898585678282914.jpg", "link": "https://x.com/JTheretohelp1/status/2105898585678282914", "date": "2 Oct 2026, 12:52 WIB"}, {"num": "298", "label": "298", "title": "Dow Jones Industrial Average (1M) - shooting star Agustus terkonfirmasi, shooting star September membentuk shooting star kuartalan baru (balasan)", "text": "298. Dow Jones Industrial Average (1M) - shooting star Agustus terkonfirmasi, shooting star September membentuk shooting star kuartalan baru (balasan)\nWaktu posting: 30 Sep 2026, 08:31 WIB\nAnalisa: Balasan kepada @XRPeeved. Menurutnya shooting star Agustus akan terkonfirmasi besok, dan shooting star September akan membentuk shooting star kuartalan baru. Chart bulanan Dow menampilkan candle Juli, Agustus (dengan sumbu atas panjang dan ikon bintang/bulan), dan September (badan abu-abu besar), dengan garis merah horizontal dan keterangan \"August shooting Star confirmed below This line\" di sekitar 52.729.\nData: DJI 1M 51.349,92, -131,59 (-0,26%); garis konfirmasi 52.729,07; level 51.485,00 dan 51.160,00.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2105108273238077795\nGambar: /workspace/jthere-dashboard/more4/final/2105108273238077795.jpg", "link": "https://x.com/JTheretohelp1/status/2105108273238077795", "date": "30 Sep 2026, 08:31 WIB"}, {"num": "299", "label": "299", "title": "WTI Crude Oil Continuous (30M) - bukti peringatan interim top, harga turun lebih dari 7% dalam sepekan", "text": "299. WTI Crude Oil Continuous (30M) - bukti peringatan interim top, harga turun lebih dari 7% dalam sepekan\nWaktu posting: 26 Sep 2026, 03:02 WIB\nAnalisa: WTI futures turun lebih dari 7% dalam sepekan; ia menunjukkan \"receipt\" peringatan interim top-nya. Chart 30 menit Crude Oil Continuous menampilkan puncak sementara yang dilingkari hijau di sekitar 96 pada 24/9, tepat di garis putus-putus oranye resistance sekitar 95,5, lalu panah merah putus-putus turun ke sekitar 92,25.\nData: CL 92,25 (-2,49%); level putus-putus ~95,5; puncak ~102 pada 16/9.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2103575915691397256\nGambar: /workspace/jthere-dashboard/more4/final/2103575915691397256.jpg", "link": "https://x.com/JTheretohelp1/status/2103575915691397256", "date": "26 Sep 2026, 03:02 WIB"}, {"num": "300", "label": "300", "title": "Bitcoin (1D) - expanded flat textbook: target antara ekstensi 1,236 dan 1,382 gelombang A, invalidasi hanya di $97.000 (balasan)", "text": "300. Bitcoin (1D) - expanded flat textbook: target antara ekstensi 1,236 dan 1,382 gelombang A, invalidasi hanya di $97.000 (balasan)\nWaktu posting: 25 Sep 2026, 02:44 WIB\nAnalisa: Balasan. Dengan pengalaman lebih dari 20 tahun sebagai teknisi pasar, ia menjelaskan bahwa sub-gelombang B kecil dari impuls yang lebih besar bisa disesuaikan dengan urutan Fibonacci, dan garis basis Bollinger Band bulanan sudah ditolak. Sebagai expanded flat textbook, pola ini menargetkan area antara ekstensi 1,236 dan 1,382 gelombang A. Satu-satunya titik invalidasi adalah $97.000, yang akan melampaui tinggi maksimum gelombang C pada pengukuran Fib 1,618. Chart harian berjudul \"Potential Expanded Flat - Bitcoin\" menampilkan gelombang A-B-C, garis hijau naik ke C (5), serta inset skema expanded flat \"In a downtrend\".\nData: BTC 84.521,35, +316,81 (+0,38%); Fibonacci 1,382 (89.303,63), 1,236 (85.970,87), 1 (80.583,68), 0,786 (75.698,68), 0,618 (71.863,73), 0,5 (67.420,13), 0,382 (64.976,54), 0 (57.756,59); target teks 1,236-1,382; invalidasi $97.000.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2103208996442128554\nGambar: /workspace/jthere-dashboard/more4/final/2103208996442128554.jpg", "link": "https://x.com/JTheretohelp1/status/2103208996442128554", "date": "25 Sep 2026, 02:44 WIB"}, {"num": "301", "label": "301", "title": "US Dollar Index / DXY vs imbal hasil 10 tahun (2W) - divergensi bisa ditutup dengan risk-off besar saat dollar menyusul (balasan)", "text": "301. US Dollar Index / DXY vs imbal hasil 10 tahun (2W) - divergensi bisa ditutup dengan risk-off besar saat dollar menyusul (balasan)\nWaktu posting: 24 Sep 2026, 06:48 WIB\nAnalisa: Balasan. Menurutnya sejak low 2020 ada korelasi yang cukup baik antara imbal hasil dan dollar: garis biru = imbal hasil 10 tahun, garis putih = DXY. Lingkaran hijau bisa diabaikan karena hanya puncak BTC. Divergensi itu bisa tertutup dalam risk-off besar saat dollar menyusul dan imbal hasil turun. Chart 2 minggu DXY menunjukkan Multi-Year Price Channel menaik, label Bottom, lingkaran hijau, panah putih, area hijau besar, serta inset skema \"Bottom Broadening Wedge\".\nData: DXY 2W 101,143, +0,029 (+0,03%); Multi-Year Price Channel; Bottom Broadening Wedge.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2102908077158654259\nGambar: /workspace/jthere-dashboard/more4/final/2102908077158654259.jpg", "link": "https://x.com/JTheretohelp1/status/2102908077158654259", "date": "24 Sep 2026, 06:48 WIB"}, {"num": "302", "label": "302", "title": "Emas / Gold (1D) - tertahan di Fib 0,786, skenario risk-off dan dollar menguat bisa membawa emas ke 3.300 (balasan)", "text": "302. Emas / Gold (1D) - tertahan di Fib 0,786, skenario risk-off dan dollar menguat bisa membawa emas ke 3.300 (balasan)\nWaktu posting: 23 Sep 2026, 23:22 WIB\nAnalisa: Balasan kepada @forexstophunter dan @tradingview. Ia menyebut dirinya bull besar emas jangka panjang, tetapi jika terjadi skenario risk-off sungguhan dan dollar terus menguat, pengukurannya membawa emas turun ke 3.300 dolar. Emas tertahan di Fib 0,786, yang menurutnya bisa menjadi retrace \"B-Wave\" potensial. Chart harian emas menunjukkan pola A-B-C dengan gelombang Elliott, April 17th Swing High, c (B), June 30th Swing Low, catatan \"Bulls do NOT want to lose this rail\", garis merah menurun menuju (C) di garis kuning 3.319,178, serta profil volume di kanan.\nData: Gold O4.359,660 H4.369,260 L4.277,430 C4.284,000, -75,500 (-1,73%); Fibonacci 1 (4.900,603), 0 (4.711,538), 0,786 (4.678,432), 0,618 (4.511,098), 0,5 (4.397,157), 0,382 (4.286,094), 0,236 (4.152,582), 0,236 (4.337,700), 0,382 (4.121,433), 0,5 (3.954,546), 0,618 (3.794,417), 0,786 (3.577,559), 1 (3.319,178); target teks 3.300.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2102795806684188980\nGambar: /workspace/jthere-dashboard/more4/final/2102795806684188980.jpg", "link": "https://x.com/JTheretohelp1/status/2102795806684188980", "date": "23 Sep 2026, 23:22 WIB"}, {"num": "303", "label": "303", "title": "Bitcoin (1D) - polanya flat dalam bear market yang berlanjut: Bitcoin crash dulu sebelum naik", "text": "303. Bitcoin (1D) - polanya flat dalam bear market yang berlanjut: Bitcoin crash dulu sebelum naik\nWaktu posting: 20 Sep 2026, 10:08 WIB\nAnalisa: Ia menjelaskan polanya adalah Bitcoin, yaitu flat dalam bear market yang sedang berlangsung. Setelah bertahun-tahun memanggil puncak dan dasar, ia kembali mengatakan influencer lain salah: Bitcoin crash dulu sebelum naik. Chart harian bertema terang menunjukkan struktur A-B-C dengan sub-gelombang; bagian bawah adalah skema flat A [a][b][c], B [ii]-[v], C [i]-[v] dengan garis stop-loss di atas C, titik short entry saat harga turun kembali menembus garis bawah, dan panah turun, berlabel \"Bear market\".\nData: BTC 81.670,43, +894,94 (+0,73%) (chart dibuat 18 Sep 2026 16:12 UTC); label A (C), B, C (5), (1)-(4); skema stop-loss dan Short entry.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2101508875425894786\nGambar: /workspace/jthere-dashboard/more4/final/2101508875425894786.jpg", "link": "https://x.com/JTheretohelp1/status/2101508875425894786", "date": "20 Sep 2026, 10:08 WIB"}, {"num": "304", "label": "304", "title": "Invesco QQQ Trust (1D) - perbandingan struktur 2007 dengan chart Mr_Derivatives (balasan)", "text": "304. Invesco QQQ Trust (1D) - perbandingan struktur 2007 dengan chart Mr_Derivatives (balasan)\nWaktu posting: 20 Sep 2026, 05:00 WIB\nAnalisa: Balasan kepada @Mr_Derivatives: \"Here. Have a great weekend. 2007 and your chart.\" Chart harian QQQ periode Mei 2007 hingga Februari 2008 dengan inset chart milik lawan bicaranya (bertuliskan \"Tick tock...\"). Struktur 2007: penurunan yang dilingkari merah di sekitar Agustus 2007, reli tajam ke puncak sekitar 55 pada November, lalu konsolidasi dalam segitiga simetris (garis biru menyempit) di kotak hijau, sebelum breakdown ke sekitar 45 pada awal 2008. Pola di inset tampak mirip, sehingga ia menyiratkan analogi dengan kondisi 2007.\nData: QQQ 721,45 (+4,53, +0,63%) pada header chart (dibuat 19 Sep 2026); sumbu harga chart 2007 sekitar 45-59; kotak hijau konsolidasi; inset chart lawan bicara.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2101431237357215999\nGambar: /workspace/jthere-dashboard/more4/final/2101431237357215999.jpg", "link": "https://x.com/JTheretohelp1/status/2101431237357215999", "date": "20 Sep 2026, 05:00 WIB"}, {"num": "305", "label": "305", "title": "S&P 500 Index (1D) - FED DAY: S&P di level \"make or break\" di rail bawah channel kecil", "text": "305. S&P 500 Index (1D) - FED DAY: S&P di level \"make or break\" di rail bawah channel kecil\nWaktu posting: 16 Sep 2026, 21:10 WIB\nAnalisa: Menjelang keputusan Fed, ia membagikan cuplikan 7th Key Report. Pasar sudah breakdown dari pola reversal signifikan, tetapi 6 dari 7 sesi terakhir ditutup merah dan oscillator timeframe rendah sangat oversold; jika Fed menaikkan suku bunga lalu memberi pernyataan dovish, bisa muncul retrace rally jangka pendek. Secara teknikal, pasar bisa back test titik breakdown awal dan tetap sangat bearish. Jika harga bertahan di area tempat S&P berhenti setelah selloff kemarin, rail bawah channel kecil bisa jadi pijakan mini rally; target awal rally ditandai dua lingkaran kecil: kuning di puncak channel kecil, dan hijau di back test sisi bawah ascending rising wedge, sekitar Fibonacci 7.860. Jika rail bawah hilang, pasar bebas turun lebih dalam. Chart harian menunjukkan Bearish Rising Wedge dengan label \"Bullish above this rail\" dan \"Bearish below this rail\", serta inset skema pola Bearish Rising Wedge (initial rally, breakdown, subsequent reversal & sell-off).\nData: SPX O 7.612,30, H 7.617,26, L 7.572,69, C 7.585,73; 1,618 (7.859,23); 0,786 (7.545,84); 0,618 (7.482,56); 0,5 (7.438,..); 0,382 (7.393,67); 0,236 (7.356,89); level teks 7.860; June 2nd Swing High; June 9th; lingkaran kuning dan hijau.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2100225888201695553\nGambar: /workspace/jthere-dashboard/more4/final/2100225888201695553.jpg", "link": "https://x.com/JTheretohelp1/status/2100225888201695553", "date": "16 Sep 2026, 21:10 WIB"}, {"num": "306", "label": "306", "title": "US 10-Year Treasury Yield (2D) - puncak gelombang 3 di sekitar 5,01%, lalu gelombang 5 ke 5,20-5,23% (balasan)", "text": "306. US 10-Year Treasury Yield (2D) - puncak gelombang 3 di sekitar 5,01%, lalu gelombang 5 ke 5,20-5,23% (balasan)\nWaktu posting: 16 Sep 2026, 01:52 WIB\nAnalisa: Balasan yang menjelaskan interpretasinya: dengan posisi short tinggi dan oscillator stretched, kenaikan suku bunga akan membuat obligasi jangka panjang rally (yield turun). Ia memperkirakan puncak gelombang ketiga di sekitar daily high hari itu (5,01%) sebelum retrace ke low gelombang keempat (target ke ribbon MA 20/50), lalu gelombang kelima yang menembus resistance yang ia overlay menuju sekitar 5,20-5,23%, berdasarkan target Fibonacci. Jika 5,01% ditembus dan bertahan dengan candle mingguan, gelombang 3 belum selesai dan yield langsung menuju 5,2%. Chart 2 hari menunjukkan yield naik tajam sepanjang 2026 lewat garis tren kuning, mendekati garis merah resistance horizontal sekitar 5,01; panah merah menandai low November 2025, puncak sebelumnya, dan resistance di kanan.\nData: US10Y O 4,98, H 5,01, L 4,95, C 5,00 (+0,02, +0,42%); resistance horizontal ~5,01; level teks 5,01%, 5,20-5,23%, 5,2%.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2099934473181622319\nGambar: /workspace/jthere-dashboard/more4/final/2099934473181622319.jpg", "link": "https://x.com/JTheretohelp1/status/2099934473181622319", "date": "16 Sep 2026, 01:52 WIB"}, {"num": "307", "label": "307", "title": "Bitcoin / USD (2W) - sine line dan siklus Hurst menandai setiap puncak dan dasar Bitcoin sejak 2011 (balasan)", "text": "307. Bitcoin / USD (2W) - sine line dan siklus Hurst menandai setiap puncak dan dasar Bitcoin sejak 2011 (balasan)\nWaktu posting: 15 Sep 2026, 23:30 WIB\nAnalisa: Balasan kepada Peter Brandt (@PeterLBrandt): menurutnya sine line dan siklus Hurst cukup prediktif untuk Bitcoin dan telah tepat menandai setiap puncak dan dasar sejak 2011. Chart 2 minggu menampilkan Log Growth Arc di atas puncak siklus 2013, 2017, 2021, dan 2025, dengan cycle low di antaranya. Panel bawah berisi gelombang: Sine Line = Cycle Tops (titik merah) dan Hearst (Hurst) Cycle = Cycle Lows (panah hijau), dengan tanggal 25 Nov '13, 08 Jan '15, 18 Dec '17, 03 Dec '18, 08 Nov '21, dan proyeksi berikutnya 10 Nov '25.\nData: BTCUSD 108.929 (+101, +0,09%) pada chart (dibuat 31 Aug 2025); Log Growth Arc; Cycle Top 2013, 2017, 2021, 2025; tanggal siklus 25 Nov '13, 08 Jan '15, 18 Dec '17, 03 Dec '18, 08 Nov '21, 10 Nov '25.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2099898657315131781\nGambar: /workspace/jthere-dashboard/more4/final/2099898657315131781.jpg", "link": "https://x.com/JTheretohelp1/status/2099898657315131781", "date": "15 Sep 2026, 23:30 WIB"}, {"num": "308", "label": "308", "title": "US Dollar Index / DXY (1M) - versi chart yang lebih jelas: bottom broadening wedge di DXY bulanan (balasan)", "text": "308. US Dollar Index / DXY (1M) - versi chart yang lebih jelas: bottom broadening wedge di DXY bulanan (balasan)\nWaktu posting: 15 Sep 2026, 01:31 WIB\nAnalisa: Balasan kepada @grok yang berterima kasih karena membuat chart-nya lebih mudah dibaca. Chart bulanan DXY sejak 2022 menunjukkan channel menaik besar (garis putih) dan struktur wedge yang melebar ke bawah (garis oranye) sejak 2023, dengan inset skema \"Bottom Broadening Wedge\". Panah merah menandai puncak di garis atas wedge, panah hijau menandai dasar di garis bawah, dan panah putih di kanan menunjuk area sekitar 96 di garis bawah channel besar.\nData: DXY 99,423 (+0,329, +0,33%); channel menaik; garis wedge oranye; inset Bottom Broadening Wedge.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2099566710709723637\nGambar: /workspace/jthere-dashboard/more4/final/2099566710709723637.jpg", "link": "https://x.com/JTheretohelp1/status/2099566710709723637", "date": "15 Sep 2026, 01:31 WIB"}, {"num": "309", "label": "309", "title": "Apple / AAPL (1D) - short di rail, long di MA harian; bulls harus menembus channel multi-tahun (balasan)", "text": "309. Apple / AAPL (1D) - short di rail, long di MA harian; bulls harus menembus channel multi-tahun (balasan)\nWaktu posting: 11 Sep 2026, 23:16 WIB\nAnalisa: Balasan kepada @HTTR1987 tentang tampilan zoomed in versus zoomed out. Menurutnya mereka short di rail, tetapi long di MA harian. Untuk saat ini, bulls HARUS menembus channel multi-tahun untuk kenaikan lebih lanjut. Ia mencatat adanya bearish divergence karena harga harian tepat mengenai retrace Fibonacci 0,786. Chart harian menunjukkan AAPL di 334,69 tepat di level 0,786 (334,61), di bawah garis atas channel biru yang menurun dari bendera kotak-kotak di sekitar 345-350, dengan garis putus-putus turun.\nData: AAPL 334,69 (+8,12, +2,49%); Fibonacci 1 (344,59), 0,786 (334,61), 0,618 (326,97), 0,5 (324,71), 0,382 (316,54), 0,236 (310,26), 0 (300,36); garis atas channel.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2098445519982927921\nGambar: /workspace/jthere-dashboard/more4/final/2098445519982927921.jpg", "link": "https://x.com/JTheretohelp1/status/2098445519982927921", "date": "11 Sep 2026, 23:16 WIB"}, {"num": "310", "label": "310", "title": "Crypto Total Market Cap Excluding BTC (2W) - potensi bull cross MACD 2 minggu, target sebelumnya kena golden ratio 1,618 (balasan)", "text": "310. Crypto Total Market Cap Excluding BTC (2W) - potensi bull cross MACD 2 minggu, target sebelumnya kena golden ratio 1,618 (balasan)\nWaktu posting: 11 Sep 2026, 03:03 WIB\nAnalisa: Ia memiliki beberapa altcoin kapitalisasi besar untuk relative outperformance, tetapi mengakui bahwa jika pasar berbalik turun, kripto akan tertekan. Meski begitu, ada potensi bull cross MACD 2 minggu (panah merah di bawah). Target-target di chart adalah dua call puncak terakhir mereka; yang terakhir tepat mengenai golden ratio (1,618). Chart 2 minggu TOTAL3 menunjukkan kapitalisasi altcoin sekitar 756 miliar USD, dengan Fibonacci diukur dari titik breakout, level 1 di 921,06 miliar dan 1,618 di 1,2 triliun yang ditandai ikon target.\nData: TOTAL3 756,12B (-13,02B, -1,69%); 1,618 (1,2T); 1 (921,06B); 0,786 (824,06B); 0,618 (766,94B); Measurement taken from Point of Breakout; panel RSI dan MACD dengan panah merah.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2098140450028683335\nGambar: /workspace/jthere-dashboard/more4/final/2098140450028683335.jpg", "link": "https://x.com/JTheretohelp1/status/2098140450028683335", "date": "11 Sep 2026, 03:03 WIB"}, {"num": "311", "label": "311", "title": "Walmart / WMT (1D) - WMT jebol di bawah DMA 50, 100, dan 200, hari terburuk sejak 2022", "text": "311. Walmart / WMT (1D) - WMT jebol di bawah DMA 50, 100, dan 200, hari terburuk sejak 2022\nWaktu posting: 21 Aug 2026, 03:07 WIB\nAnalisa: Ia meminta pembaca mengecek tanggal posting aslinya saat memperingatkan soal WMT. Chart harian Walmart menunjukkan harga anjlok di bawah moving average 50, 100, dan 200 hari, dengan panel Rate of Change menandai hari terburuk sejak 2022. (balasan/kutipan)\nData: WMT last price 103,23; SMA 50/100/200 di atas harga.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2090531139454632263\nGambar: /workspace/jthere-dashboard/more4/final/2090531139454632263.jpg", "link": "https://x.com/JTheretohelp1/status/2090531139454632263", "date": "21 Aug 2026, 03:07 WIB"}, {"num": "312", "label": "312", "title": "US 30-Year Treasury Yield (Weekly) - yield 30 tahun sedang breakout, makin memberatkan peminjam", "text": "312. US 30-Year Treasury Yield (Weekly) - yield 30 tahun sedang breakout, makin memberatkan peminjam\nWaktu posting: 3 Aug 2026, 22:10 WIB\nAnalisa: Menurutnya yield 30 tahun sedang breakout. Sementara bull saham memainkan \"taco trade\" ke-47 dalam jangka pendek, yield menjadi makin memberatkan bagi peminjam, termasuk biaya pinjaman Pemerintah Federal. Chart mingguan menunjukkan yield 5,28 menembus garis horizontal merah di area puncak sebelumnya, dengan kotak biru menyoroti kenaikan tajam terbaru; yield berada di atas EMA(20) 5,00 dan MA(50) 4,86.\nData: US 30-Year Treasury Yield 5,28 (+0,12, +2,27%); Open 5,16, High 5,28, Low 5,09, Prev Close 5,16; EMA(20) 5,00; MA(50) 4,86; MA(200) 4,47; ADX(14) 20,54, +DI 28,13, -DI 11,94; MACD(12,26,9) 0,078, 0,055, 0,023; kotak biru pada breakout.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2084295886583001219\nGambar: /workspace/jthere-dashboard/more4/final/2084295886583001219.jpg", "link": "https://x.com/JTheretohelp1/status/2084295886583001219", "date": "3 Aug 2026, 22:10 WIB"}, {"num": "313", "label": "313", "title": "Apple / AAPL (Weekly) - Hanging Man dan divergensi bearish RSI mingguan menjelang earnings (balasan)", "text": "313. Apple / AAPL (Weekly) - Hanging Man dan divergensi bearish RSI mingguan menjelang earnings (balasan)\nWaktu posting: 25 Jul 2026, 06:17 WIB\nAnalisa: Balasan kepada @FrankCappelleri yang memuji chart-nya. Menurutnya, minggu ditutup dengan Hanging Man dan lower high pada RSI mingguan (divergensi bearish). Earnings tentu bisa mengubah keadaan, tetapi jika ia memiliki AAPL, ia ingin terlindungi (hedge) dengan baik menjelang earnings minggu depan. Chart mingguan menunjukkan AAPL 333,02 di dekat puncak sekitar 333,82, jauh di atas EMA(20) 295,65 dan MA(50) 270,31, dengan RSI 69,07 yang membentuk puncak lebih rendah.\nData: AAPL 333,02 (-0,72, -0,22%); Open 333,51, High 334,37, Low 319,35, Prev Close 333,74; EMA(20) 295,65; MA(50) 270,31; MA(200) 209,59; RSI(14) 69,07; MACD(12,26,9) 16,517, 12,862, 3,654; Next Earnings 2026-07-30; level tertinggi chart 333,82.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2080794434065555849\nGambar: /workspace/jthere-dashboard/more4/final/2080794434065555849.jpg", "link": "https://x.com/JTheretohelp1/status/2080794434065555849", "date": "25 Jul 2026, 06:17 WIB"}];
const SPRITES: Record<string, Spr> = {"289": {"s": "baru2_a", "x": 0.00142, "y": 0.000979, "w": 0.331439, "h": 0.254326, "ar": 0.89859, "pw": 700, "ph": 779}, "290": {"s": "baru2_a", "x": 0.33428, "y": 0.067254, "w": 0.331439, "h": 0.12145, "ar": 1.88172, "pw": 700, "ph": 372}, "291": {"s": "baru2_a", "x": 0.66714, "y": 0.074437, "w": 0.331439, "h": 0.107085, "ar": 2.13415, "pw": 700, "ph": 328}, "292": {"s": "baru2_a", "x": 0.00142, "y": 0.263794, "w": 0.331439, "h": 0.106432, "ar": 2.14724, "pw": 700, "ph": 326}, "293": {"s": "baru2_a", "x": 0.33428, "y": 0.256285, "w": 0.331439, "h": 0.121776, "ar": 1.87668, "pw": 700, "ph": 373}, "294": {"s": "baru2_a", "x": 0.66714, "y": 0.263794, "w": 0.331439, "h": 0.106432, "ar": 2.14724, "pw": 700, "ph": 326}, "295": {"s": "baru2_a", "x": 0.00142, "y": 0.502449, "w": 0.331439, "h": 0.118511, "ar": 1.92837, "pw": 700, "ph": 363}, "296": {"s": "baru2_a", "x": 0.33428, "y": 0.494613, "w": 0.331439, "h": 0.134182, "ar": 1.70316, "pw": 700, "ph": 411}, "297": {"s": "baru2_a", "x": 0.690341, "y": 0.37904, "w": 0.284564, "h": 0.365655, "ar": 0.53661, "pw": 601, "ph": 1120}, "298": {"s": "baru2_a", "x": 0.00142, "y": 0.754163, "w": 0.331439, "h": 0.128632, "ar": 1.77665, "pw": 700, "ph": 394}, "299": {"s": "baru2_a", "x": 0.33428, "y": 0.745674, "w": 0.331439, "h": 0.145935, "ar": 1.566, "pw": 700, "ph": 447}, "300": {"s": "baru2_a", "x": 0.66714, "y": 0.765263, "w": 0.331439, "h": 0.106432, "ar": 2.14724, "pw": 700, "ph": 326}, "301": {"s": "baru2_a", "x": 0.00142, "y": 0.892589, "w": 0.331439, "h": 0.106432, "ar": 2.14724, "pw": 700, "ph": 326}, "302": {"s": "baru2_b", "x": 0.00142, "y": 0.069982, "w": 0.331439, "h": 0.121137, "ar": 2.05279, "pw": 700, "ph": 341}, "303": {"s": "baru2_b", "x": 0.33428, "y": 0.001066, "w": 0.331439, "h": 0.259325, "ar": 0.9589, "pw": 700, "ph": 730}, "304": {"s": "baru2_b", "x": 0.66714, "y": 0.072824, "w": 0.331439, "h": 0.115808, "ar": 2.14724, "pw": 700, "ph": 326}, "305": {"s": "baru2_b", "x": 0.00142, "y": 0.261456, "w": 0.331439, "h": 0.128952, "ar": 1.92837, "pw": 700, "ph": 363}, "306": {"s": "baru2_b", "x": 0.33428, "y": 0.262167, "w": 0.331439, "h": 0.127176, "ar": 1.95531, "pw": 700, "ph": 358}, "307": {"s": "baru2_b", "x": 0.66714, "y": 0.269272, "w": 0.331439, "h": 0.113321, "ar": 2.19436, "pw": 700, "ph": 319}, "308": {"s": "baru2_b", "x": 0.017519, "y": 0.391474, "w": 0.299242, "h": 0.397869, "ar": 0.56429, "pw": 632, "ph": 1120}, "309": {"s": "baru2_b", "x": 0.357481, "y": 0.391474, "w": 0.284564, "h": 0.397869, "ar": 0.53661, "pw": 601, "ph": 1120}, "310": {"s": "baru2_b", "x": 0.689394, "y": 0.391474, "w": 0.286458, "h": 0.397869, "ar": 0.54018, "pw": 605, "ph": 1120}, "311": {"s": "baru2_b", "x": 0.00142, "y": 0.830195, "w": 0.331439, "h": 0.128952, "ar": 1.92837, "pw": 700, "ph": 363}, "312": {"s": "baru2_b", "x": 0.33428, "y": 0.791119, "w": 0.331439, "h": 0.207105, "ar": 1.20069, "pw": 700, "ph": 583}, "313": {"s": "baru2_b", "x": 0.66714, "y": 0.790409, "w": 0.331439, "h": 0.208526, "ar": 1.1925, "pw": 700, "ph": 587}};
const SHEETS: Record<string, string> = {"baru2_a": "../assets/ef95f9607c765d93ee3bc62a.webp", "baru2_b": "../assets/c24840f258a478b621cce55b.webp"};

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
