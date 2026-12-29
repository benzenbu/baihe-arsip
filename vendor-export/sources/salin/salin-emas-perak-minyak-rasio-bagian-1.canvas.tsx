import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Item = { num: string; label: string; title: string; text: string; link: string; date: string };
type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number; pw: number; ph: number };

const TITLE = "Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1";
const SUB = "15 blok teks siap salin-tempel dari chart @JTheretohelp1, masing-masing dengan chart aslinya. Tekan Salin untuk menyalin teks, ketuk chart untuk memperbesar.";
const SIBLINGS: { title: string; url: string; current: boolean; n: number }[] = [{"title":"Arsip salin-tempel: Bitcoin bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/c8d4e576-cbf2-47a7-b3aa-9d484bf0d5ae","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/7995f307-da1a-4b9f-a4b1-6ecc23ee0c38","current":false,"n":25},{"title":"Arsip salin-tempel: Bitcoin bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/50fa1ffe-42ab-426b-9375-b667a32447b0","current":false,"n":13},{"title":"Arsip salin-tempel: Bitcoin bagian 4","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f28100c6-f966-4d12-b577-6fd1c9292ddf","current":false,"n":13},{"title":"Arsip salin-tempel: Kripto lainnya","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/103defc0-cba0-4d4d-b6a9-9cd1cfff6c70","current":false,"n":23},{"title":"Arsip salin-tempel: Indeks saham AS bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/eb6f0089-9fd7-41a5-9d5f-347510a07ed3","current":false,"n":25},{"title":"Arsip salin-tempel: Indeks saham AS bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/3bd3c0f0-840d-4088-8f19-c0d3302cbb0b","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5846a134-16ba-4a4f-9df3-c6168859bc42","current":false,"n":21},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/f0660a45-5fa7-4d1f-b2b5-9726d9605766","current":false,"n":24},{"title":"Arsip salin-tempel: Semikonduktor & saham bagian 3","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/36621a2b-9af0-4af1-a0fb-25bdbe432273","current":false,"n":11},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/544abc3d-4697-4215-aab2-5126963dea4f","current":true,"n":15},{"title":"Arsip salin-tempel: Emas, perak, minyak & rasio bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a1bb7ee4-5594-4f01-8ab4-80a2a75d2feb","current":false,"n":20},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 1","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/a6a643c0-519f-4207-8c0c-0cb171a3500a","current":false,"n":21},{"title":"Arsip salin-tempel: Makro, obligasi, dollar & lainnya bagian 2","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/4efba44a-6dc6-465b-b019-3f0586cb9341","current":false,"n":21},{"title":"Arsip salin-tempel: Chart baru 264–288","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/ca11dc5a-2d50-40e4-bffe-3a3d52438a79","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 289–313","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/6eee3fc9-c2c6-40eb-a409-5b5d922e7b1e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 314–338","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/916ec25d-9819-4290-a16b-c88418d6d43e","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 339–363","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/5e4572f2-767f-400b-9510-6cd0280a3cb6","current":false,"n":25},{"title":"Arsip salin-tempel: Chart baru 364–388","url":"https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/9e4e6109-41f4-405d-bc63-fcbfa562cb2f","current":false,"n":25}];
const DATA: Item[] = [{"num": "R08", "label": "08", "title": "GOLD (Emas, mingguan) - Fibonacci ABC & hitungan Elliott", "text": "08. GOLD (Emas, mingguan) - Fibonacci ABC & hitungan Elliott\nWaktu posting: 23 Okt 2026, 20.27 WIB\nAnalisa: Elliott Wave (i-v, a-b-c), Fibonacci, weekly 100MA\nTarget: sekitar 3.291,45, \"Point of Control Below June 30th Low, Also equated to Fib Measurement\"\nTeks postingan: emas dalam rezim \"2-step down, 1-step up\" sampai pengukuran Fibonacci ABC besar tercapai. Support jangka pendek di weekly 100MA (garis hijau).\nNilai dashboard: tinggi (aset non-kripto)\nLink: https://x.com/JTheretohelp1/status/2113623276048273711", "link": "https://x.com/JTheretohelp1/status/2113623276048273711", "date": "23 Okt 2026, 20.27 WIB"}, {"num": "027", "label": "027", "title": "DOW/GOLD RATIO (kuartalan) - Bear Market 2026-2036", "text": "027. DOW/GOLD RATIO (kuartalan) - Bear Market 2026-2036\nWaktu posting: 11 Feb 2026, 05.56 WIB\nAnalisa: H&S jangka panjang, Fibonacci\nRasio saat chart dibuat: 9,99\nFibonacci: 1 = 44,44 | 0,786 = 19,68 | 0,618 = 10,39 | 0,5 = 6,63 | 0,382 = 4,23 | 0,236 = 2,43 | 0 = 1,00\nAnotasi: \"Key support lost, The Dow will Plummet when Priced to Gold\"; \"When this ratio hits 1 again, stocks will Be a fair value\"\nTeks postingan: \".786 Fib held • Support broken • H&S Measured move=1\"\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2021357619353620666", "link": "https://x.com/JTheretohelp1/status/2021357619353620666", "date": "11 Feb 2026, 05.56 WIB"}, {"num": "028", "label": "028", "title": "MINYAK WTI (harian) - Fib Measurement A->B->C tercapai", "text": "028. MINYAK WTI (harian) - Fib Measurement A->B->C tercapai\nWaktu posting: 11 Sep 2026, 23.36 WIB\nAnalisa: Fibonacci ABC, divergensi histogram\nHarga saat chart dibuat: 100,347\nFibonacci: 1 = 103,475 | 0,786 = 96,506 | 0,618 = 91,366 | 0,5 = 87,920 | 0,382 = 84,604 | 0,236 = 80,673 | 0 = 74,703\nTeks postingan: \"$104.84 = New Resistance\" (jangka pendek); timeframe lebih besar masih konstruktif\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2098450715911856136", "link": "https://x.com/JTheretohelp1/status/2098450715911856136", "date": "11 Sep 2026, 23.36 WIB"}, {"num": "030", "label": "030", "title": "S&P 500 / GOLD (bulanan) - Golden retrace ke 0,618", "text": "030. S&P 500 / GOLD (bulanan) - Golden retrace ke 0,618\nWaktu posting: 16 Jan 2026, 06.58 WIB\nAnalisa: Fibonacci retracement rasio\nRasio saat chart dibuat: 1,51\nFibonacci: 1 = 5,60 | 0,786 = 3,47 | 0,618 = 2,38 | 0,5 = 1,82 | 0,382 = 1,40 | 0,236 = 1,01 | 0 = 0,59\nInti: kotak putih menyorot area 0,5-0,618\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2011951033396695224", "link": "https://x.com/JTheretohelp1/status/2011951033396695224", "date": "16 Jan 2026, 06.58 WIB"}, {"num": "031", "label": "031", "title": "EMAS (Gold CFD, 1 jam) - Rising wedge jebol", "text": "031. EMAS (Gold CFD, 1 jam) - Rising wedge jebol\nWaktu posting: 7 Jan 2026, 08.17 WIB\nAnalisa: rising wedge, Fibonacci, bearish divergence\nHarga saat chart dibuat: 4.471,180\nFibonacci: 1 = 4.549,771 | 0,786 = 4.490,577 | 0,618 = 4.444,444 | 0,5 = 4.413 | 0,382 = 4.378,826 | 0 = 4.273,160\nTeks postingan: jangka panjang sangat bullish, jangka pendek koreksi; rising wedge jebol setelah back test ke 0,786\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2008709566654251339", "link": "https://x.com/JTheretohelp1/status/2008709566654251339", "date": "7 Jan 2026, 08.17 WIB"}, {"num": "034", "label": "034", "title": "RASIO BTC/GOLD (2 minggu) - Support utama hilang", "text": "034. RASIO BTC/GOLD (2 minggu) - Support utama hilang\nWaktu posting: 7 Des 2025, 02.55 WIB\nAnalisa: volume shelf, MACD 2 minggu\nData: support utama jebol, MACD bear cross dan mengancam turun di bawah garis 0. Tinggal satu volume shelf sebagai support. Dead cat bounce mungkin terjadi, tapi menurutnya tren sudah berubah.\nLink: https://x.com/JTheretohelp1/status/1997394509349453930", "link": "https://x.com/JTheretohelp1/status/1997394509349453930", "date": "7 Des 2025, 02.55 WIB"}, {"num": "036", "label": "036", "title": "EMAS (2 jam) - Kemungkinan ending diagonal", "text": "036. EMAS (2 jam) - Kemungkinan ending diagonal\nWaktu posting: 28 Nov 2025, 09.46 WIB\nAnalisa: Elliott ending diagonal, Fibonacci\nData: jangka panjang bullish, tapi ada kemungkinan ending diagonal. Terkonfirmasi kalau lower rail jebol. Invalidasi: close mingguan di atas Fib 0,786 (sekitar $4.200).\nLink: https://x.com/JTheretohelp1/status/1994236349503639683", "link": "https://x.com/JTheretohelp1/status/1994236349503639683", "date": "28 Nov 2025, 09.46 WIB"}, {"num": "046", "label": "046", "title": "GDX (ETF tambang emas, 2 minggu) - Measured move tercapai", "text": "046. GDX (ETF tambang emas, 2 minggu) - Measured move tercapai\nWaktu posting: 22 Okt 2025, 01.26 WIB\nAnalisa: measured move, sentimen\nData: GDX turun tajam. Jangka panjang bullish logam mulia, tapi saat sentimen terlalu panas dan measured move tercapai, ia mengambil sisi sebaliknya.\nLink: https://x.com/JTheretohelp1/status/1980702279528235064", "link": "https://x.com/JTheretohelp1/status/1980702279528235064", "date": "22 Okt 2025, 01.26 WIB"}, {"num": "071", "label": "071", "title": "Gold Spot (Daily) - Memantul dari MA50 dan MA100", "text": "071. Gold Spot (Daily) - Memantul dari MA50 dan MA100\nWaktu posting: 12 Mei 2026, 20:49 WIB\nAnalisa: Gold bergerak cukup tegas naik dari MA50 dan MA100. Jangka panjang penulis sangat bullish, tapi jangka pendek resistance perlu dihormati.\nData: Last 4.725,23; SMA(50) 4.769,65; SMA(100) 4.782,93; SMA(200) 4.316,43; high 4.889,36 (17 Apr 2026); low 4.351,40 (26 Mar 2026). Resistance kunci $4.800 dan $5.000.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2054197174192222271", "link": "https://x.com/JTheretohelp1/status/2054197174192222271", "date": "12 Mei 2026, 20:49 WIB"}, {"num": "090", "label": "090", "title": "Gold Miners (Weekly) - Shooting star / gravestone doji di puncak", "text": "090. Gold Miners (Weekly) - Shooting star / gravestone doji di puncak\nWaktu posting: 18 Okt 2025, 05:11 WIB\nAnalisa: Saham gold miners membentuk shooting star / gravestone doji mingguan (disorot kuning) setelah reli tajam dari sekitar 33 ke 85, sinyal potensi pembalikan di puncak.\nData: Last 77,55; MA biru 49,47; MA merah 35,32; high candle terakhir sekitar 85.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/1979309241220444311", "link": "https://x.com/JTheretohelp1/status/1979309241220444311", "date": "18 Okt 2025, 05:11 WIB"}, {"num": "099", "label": "099", "title": "Silver (Monthly) - Channel naik multi-dekade, support struktural breakout & MA20 bulanan", "text": "099. Silver (Monthly) - Channel naik multi-dekade, support struktural breakout & MA20 bulanan\nWaktu posting: 24 Jun 2026, 23:04 WIB\nAnalisa: Balasan ke @TechCharts yang setuju bahwa level ini bukan hanya titik breakout original, tetapi juga lokasi MA20 bulanan. Chart menunjukkan channel naik jangka panjang; garis horizontal \"Structural Support (Point of Original Breakout)\" sekitar 45-46, dengan harga yang baru turun tajam dari puncak di atas 100.\nData: Close 58,7270 (-16,5650 / -22,00% di chart). Support struktural / MA20 bulanan sekitar 45-46; puncak sebelumnya sekitar 120.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2069813914339017005", "link": "https://x.com/JTheretohelp1/status/2069813914339017005", "date": "24 Jun 2026, 23:04 WIB"}, {"num": "107", "label": "107", "title": "Bitcoin/Gold (Monthly) - Breakdown primary support, pergeseran struktural", "text": "107. Bitcoin/Gold (Monthly) - Breakdown primary support, pergeseran struktural\nWaktu posting: 16 Jan 2026, 07:04 WIB\nAnalisa: Selama bertahun-tahun Bitcoin hanya mengalami bear cycle siklikal dalam secular bull terhadap emas. Itu kini berubah: primary support jebol (\"Whoops\"). Pergeseran struktural ini tidak untuk dilawan dan menandakan outperform relatif akan berpihak pada emas dibanding Bitcoin untuk waktu yang cukup lama. Chart juga menandai 2021 Double Top dan penurunan sebelumnya -83%, -72%, -77%.\nData: BTCUSD/GOLD 21 (+0,23%). Double top 2021 sekitar 36-39.\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2011952709734182914", "link": "https://x.com/JTheretohelp1/status/2011952709734182914", "date": "16 Jan 2026, 07:04 WIB"}, {"num": "109", "label": "109", "title": "Bitcoin/Gold (Daily) - Bounce dari batas bawah range besar", "text": "109. Bitcoin/Gold (Daily) - Bounce dari batas bawah range besar\nWaktu posting: 14 Mar 2026, 00:08 WIB\nAnalisa: Menurut LSEG, bounce rasio BTC/GOLD terjadi dari batas bawah range besar, menyisakan banyak upside bila gerakan berlanjut; penulis setuju. Tim 7th Key tepat memanggil low. Namun ini RETRACE, bukan high baru pada rasio BTC/Gold maupun harga $.\nData: BTC/Gold 14,453. Range sekitar 12-40.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2032504164987588892", "link": "https://x.com/JTheretohelp1/status/2032504164987588892", "date": "14 Mar 2026, 00:08 WIB"}, {"num": "116", "label": "116", "title": "Rasio TNX/BTC (Weekly) - DI+ di atas DI-, tren naik rasio = bahaya bagi Bitcoin", "text": "116. Rasio TNX/BTC (Weekly) - DI+ di atas DI-, tren naik rasio = bahaya bagi Bitcoin\nWaktu posting: 15 Sep 2026, 21:30 WIB\nAnalisa: Influencer tidak memposting chart jenis ini. Bagi yang paham, Bitcoin bisa segera dalam bahaya serius untuk turun lebih jauh. DI+ mingguan berada di atas DI- (panel atas), dan rasio membuat higher high dan higher low di atas EMA20/MA50.\nData: TNX:$BTCUSD 0,00066 (+1,35%). EMA(20) 0,0007; MA(50) 0,0006; MA(200) 0,0008. ADX 21,97; +DI 40,63; -DI 34,73.\nNilai dashboard: sedang\nLink: https://x.com/JTheretohelp1/status/2099868418325303644", "link": "https://x.com/JTheretohelp1/status/2099868418325303644", "date": "15 Sep 2026, 21:30 WIB"}, {"num": "134", "label": "134", "title": "S&P 500 / Gold (Monthly) - Retracement \"GOLD\"en ke Fibonacci 0,618", "text": "134. S&P 500 / Gold (Monthly) - Retracement \"GOLD\"en ke Fibonacci 0,618\nWaktu posting: 16 Jan 2026, 06:58 WIB\nAnalisa: Retracement textbook ke level Fibonacci 0,618 pada rasio S&P vs Gold. Pasar hanya akan bergerak lebih rendah bila dihargai dalam uang riil. Gold > S&P.\nData: SPX/GOLD 1,51 (+0,18%). Fib 1 (5,60, puncak 2000); 0,786 (3,47); 0,618 (2,38); 0,5 (1,82); 0,382 (1,40); 0,236 (1,01); 0 (0,59).\nNilai dashboard: tinggi\nLink: https://x.com/JTheretohelp1/status/2011951255736738284", "link": "https://x.com/JTheretohelp1/status/2011951255736738284", "date": "16 Jan 2026, 06:58 WIB"}];
const SPRITES: Record<string, Spr> = {"R08": {"s": "logam1_a", "x": 0.00142, "y": 0.001309, "w": 0.331439, "h": 0.158446, "ar": 1.92837, "pw": 700, "ph": 363}, "027": {"s": "logam1_a", "x": 0.33428, "y": 0.001309, "w": 0.331439, "h": 0.141423, "ar": 2.16049, "pw": 700, "ph": 324}, "028": {"s": "logam1_a", "x": 0.66714, "y": 0.001309, "w": 0.331439, "h": 0.305543, "ar": 1.0, "pw": 700, "ph": 700}, "030": {"s": "logam1_a", "x": 0.00142, "y": 0.448712, "w": 0.330966, "h": 0.549978, "ar": 0.55476, "pw": 699, "ph": 1260}, "031": {"s": "logam1_a", "x": 0.333807, "y": 0.448712, "w": 0.330492, "h": 0.549978, "ar": 0.55397, "pw": 698, "ph": 1260}, "034": {"s": "logam1_a", "x": 0.00142, "y": 0.308162, "w": 0.331439, "h": 0.139241, "ar": 2.19436, "pw": 700, "ph": 319}, "036": {"s": "logam1_a", "x": 0.66572, "y": 0.448712, "w": 0.321023, "h": 0.549978, "ar": 0.5381, "pw": 678, "ph": 1260}, "046": {"s": "logam1_b", "x": 0.00142, "y": 0.001315, "w": 0.331439, "h": 0.139851, "ar": 2.19436, "pw": 700, "ph": 319}, "071": {"s": "logam1_b", "x": 0.33428, "y": 0.001315, "w": 0.331439, "h": 0.188952, "ar": 1.62413, "pw": 700, "ph": 431}, "090": {"s": "logam1_b", "x": 0.00142, "y": 0.446295, "w": 0.331439, "h": 0.353354, "ar": 0.86849, "pw": 700, "ph": 806}, "099": {"s": "logam1_b", "x": 0.66714, "y": 0.001315, "w": 0.331439, "h": 0.159141, "ar": 1.92837, "pw": 700, "ph": 363}, "107": {"s": "logam1_b", "x": 0.33428, "y": 0.446295, "w": 0.330966, "h": 0.552389, "ar": 0.55476, "pw": 699, "ph": 1260}, "109": {"s": "logam1_b", "x": 0.00142, "y": 0.191583, "w": 0.331439, "h": 0.162648, "ar": 1.88679, "pw": 700, "ph": 371}, "116": {"s": "logam1_b", "x": 0.33428, "y": 0.191583, "w": 0.331439, "h": 0.253398, "ar": 1.21107, "pw": 700, "ph": 578}, "134": {"s": "logam1_b", "x": 0.666667, "y": 0.446295, "w": 0.330966, "h": 0.552389, "ar": 0.55476, "pw": 699, "ph": 1260}};
const SHEETS: Record<string, string> = {"logam1_a": "../assets/92bf8667a80fc7c9a4901a7a.webp", "logam1_b": "../assets/57dd6fcf7267b14c8313b5ec.webp"};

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
