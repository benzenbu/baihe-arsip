import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_267":{"s":"kripto3_orig","x":0.0,"y":0.0,"w":0.249415,"h":0.313075,"ar":1.04405},"orig_268":{"s":"kripto3_orig","x":0.250195,"y":0.0,"w":0.249415,"h":0.313075,"ar":1.04405},"orig_272":{"s":"kripto3_orig","x":0.50039,"y":0.010215,"w":0.249415,"h":0.292646,"ar":1.11693},"orig_274":{"s":"kripto3_orig","x":0.750585,"y":0.0,"w":0.249415,"h":0.313075,"ar":1.04405},"orig_280":{"s":"kripto3_orig","x":0.0,"y":0.418795,"w":0.249415,"h":0.313075,"ar":1.04405},"orig_295":{"s":"kripto3_orig","x":0.250195,"y":0.490807,"w":0.249415,"h":0.169561,"ar":1.92771},"orig_310":{"s":"kripto3_orig","x":0.517147,"y":0.314096,"w":0.215511,"h":0.522983,"ar":0.54004},"orig_377":{"s":"kripto3_orig","x":0.750585,"y":0.44382,"w":0.249415,"h":0.263023,"ar":1.24272},"orig_383":{"s":"kripto3_orig","x":0.0,"y":0.8381,"w":0.249415,"h":0.1619,"ar":2.01893},"thumb_267":{"s":"kripto3_th","x":0.0,"y":0.0,"w":0.248139,"h":0.312195,"ar":1.04167},"thumb_268":{"s":"kripto3_th","x":0.25062,"y":0.0,"w":0.248139,"h":0.312195,"ar":1.04167},"thumb_272":{"s":"kripto3_th","x":0.501241,"y":0.009756,"w":0.248139,"h":0.291057,"ar":1.11732},"thumb_274":{"s":"kripto3_th","x":0.751861,"y":0.0,"w":0.248139,"h":0.312195,"ar":1.04167},"thumb_280":{"s":"kripto3_th","x":0.0,"y":0.419512,"w":0.248139,"h":0.312195,"ar":1.04167},"thumb_295":{"s":"kripto3_th","x":0.25062,"y":0.491057,"w":0.248139,"h":0.169106,"ar":1.92308},"thumb_310":{"s":"kripto3_th","x":0.51737,"y":0.315447,"w":0.21464,"h":0.520325,"ar":0.54063},"thumb_377":{"s":"kripto3_th","x":0.751861,"y":0.443902,"w":0.248139,"h":0.261789,"ar":1.24224},"thumb_383":{"s":"kripto3_th","x":0.0,"y":0.839024,"w":0.248139,"h":0.160976,"ar":2.0202},"now_267":{"s":"kripto3_now","x":0.0,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_268":{"s":"kripto3_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_272":{"s":"kripto3_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_274":{"s":"kripto3_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_280":{"s":"kripto3_now","x":0.0,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_295":{"s":"kripto3_now","x":0.250098,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_310":{"s":"kripto3_now","x":0.500195,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_377":{"s":"kripto3_now","x":0.750293,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_383":{"s":"kripto3_now","x":0.0,"y":0.667247,"w":0.249707,"h":0.332753,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "kripto3_now": "../assets/c162d0073fbc7c9476260829.webp",
  "kripto3_orig": "../assets/e3061a27eeadaf4269b64a1e.webp",
  "kripto3_th": "../assets/ff2d2c8125f9cd1778e7dd5e.jpg",
};

function ChartImg({ name, alt, mode, boxH }: { name: string; alt: string; mode: "cover" | "contain"; boxH?: number }) {
  const m = SPRITES[name];
  const ref = useRef<HTMLDivElement | null>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || vis) return;
    if (typeof IntersectionObserver === "undefined") { setVis(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setVis(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, [vis]);
  if (!m) return null;
  const ar = m.ar;
  const inner = vis ? (
    <div style={{ position: "absolute", width: (100 / m.w) + "%", left: (-m.x / m.w * 100) + "%", top: (-m.y / m.h * 100) + "%" }}>
      <Image src={SHEETS[m.s]} alt={alt} width="100%" />
    </div>
  ) : null;
  if (mode === "contain") {
    return <div ref={ref} style={{ position: "relative", width: "100%", aspectRatio: String(ar), overflow: "hidden", background: "#ffffff" }}>{inner}</div>;
  }
  const H = boxH ?? 70;
  return (
    <div ref={ref} style={{ position: "relative", width: "100%", height: H, overflow: "hidden", background: "#ffffff" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative", width: "100%", aspectRatio: String(ar), overflow: "hidden", flex: "0 0 auto" }}>{inner}</div>
      </div>
    </div>
  );
}
const DATA: Card[] = [{"num":"267","group":"more","title":"Ethereum (Weekly) - enam sinyal bearish mingguan, ETH akan lebih rendah","wib":"2026-11-18T11:09","wibLabel":"18 Nov 2026, 11:09 WIB","analisa":"Ia mendaftar sinyal bearish ETH mingguan: Di- mingguan di atas Di+, death cross MA 50/200 mingguan, cloud Ichimoku melebar, MACD bear cross, MACD di bawah garis nol, dan struktur topping head & shoulders. Kesimpulannya, terlepas dari bounce jangka pendek, ETH akan lebih rendah. Chart mingguan menunjukkan ETH jatuh dari area 2.800 ke sekitar 1.800, di bawah MA(50), MA(200), dan cloud merah, dengan candle terakhir ditandai kuning.","details":[["Data","ETH 1.802,77 (-33,38, -1,82%); Open 1.836,16, High 1.863,05, Low 1.751,94, Prev Close 1.836,16; Ichimoku(9,26,52) 2.206,87, 2.480,17; MA(50) 2.252,39; MA(200) 2.560,33; ADX(14) 20,30, +DI 15,34, -DI 29,72; MACD(12,26,9) -41,595, 12,125, -53,721."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2122904890116907260","orig":"ETH Weekly\n\n• Weekly Di- over Di+ = 🐻 \n• Death cross (Weekly 50/200 MA) =🐻 \n• Ichimoku Cloud expanding = 🐻 \n• MACD bear cross = 🐻 \n• MACD below “0-line” = 🐻 \n• H&S topping structure = 🐻 \n\nTranslation: Regardless of any short term bounce, ETH is going lower.","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_267","now":{"img":"now_267","label":"ETH/USD (Yahoo Finance)","postClose":"1.775","postDate":"18 Nov 26","last":"1.540","lastDate":"24 Des 26","chg":-13.24,"hi":"1.842","lo":"1.246","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"268","group":"more","title":"Ethereum (Weekly) - TA asli lebih baik: support siap jebol setelah bounce kecil","wib":"2026-11-18T11:01","wibLabel":"18 Nov 2026, 11:01 WIB","analisa":"Balasan kepada @DrProfitCrypto. Menurutnya TA yang sesungguhnya bekerja lebih baik: ADX bearish dengan Di- mingguan di atas Di+, death cross MA 50/200 mingguan, cloud Ichimoku melebar, dan MACD mingguan baru saja bear cross. Artinya, support lawan bicaranya siap jebol setelah bounce kecil apa pun, jika ada. Chart mingguan ETH sama dengan posting ETH Weekly-nya, dengan candle terakhir ditandai kuning di sekitar 1.804.","details":[["Data","ETH 1.804,03 (-32,13, -1,75%); Open 1.836,16, High 1.863,05, Low 1.751,94, Prev Close 1.836,16; Ichimoku(9,26,52) 2.206,87, 2.480,17; MA(50) 2.252,42; MA(200) 2.560,34; ADX(14) 20,30, +DI 15,34, -DI 29,72; MACD(12,26,9) -41,496, 12,145, -53,641."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2122903011835982007","orig":"@DrProfitCrypto Real TA works better: \n\n• ADX bearish with Weekly Di- over Di+\n• Death cross of weekly 50/200 MA\n• Ichimoku Cloud is expanding \n• Weekly MACD just had a bear cross\n\nTranslation: Your support is getting ready to break after whatever meager bounce it gets, if any.","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_268","now":{"img":"now_268","label":"ETH/USD (Yahoo Finance)","postClose":"1.775","postDate":"18 Nov 26","last":"1.540","lastDate":"24 Des 26","chg":-13.24,"hi":"1.842","lo":"1.246","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"272","group":"more","title":"Ethereum (Weekly) - TA menunjukkan ETH tidak solid sebagai store of value","wib":"2026-11-11T07:04","wibLabel":"11 Nov 2026, 07:04 WIB","analisa":"Balasan yang menyatakan bahwa TA menunjukkan tidak ada yang solid atau kuat pada ETH sebagai store of value. Chart mingguan ETH (bagian atas terpotong) menunjukkan harga 2.113,40 berada di bawah EMA(20), MA(50), dan cloud Ichimoku merah, dengan candle terakhir ditandai kuning. Panel bawah PPO memperlihatkan beberapa titik bear cross yang dilingkari biru sejak 2024, termasuk yang terbaru.","details":[["Data","ETH 2.113,40; EMA(20) 2.282,74; Ichimoku(9,26,52) 2.299,66, 2.480,17; MA(50) 2.283,10; ADX(14) 18,09, +DI 17,37, -DI 23,66; PPO(12,26,9) 0,723, 1,259, -0,536; lingkaran biru pada bear cross PPO."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2120306558253117600","orig":"The TA suggests there is NOTHING solid or sound about ETH being a store of value.","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_272","now":{"img":"now_272","label":"ETH/USD (Yahoo Finance)","postClose":"2.056","postDate":"11 Nov 26","last":"1.540","lastDate":"24 Des 26","chg":-25.1,"hi":"2.063","lo":"1.246","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"274","group":"more","title":"Solana / SOL (Weekly) - bounce di MA 200 harian, tetapi chart mingguan menyarankan bounce itu tidak dipercaya","wib":"2026-10-30T21:39","wibLabel":"30 Okt 2026, 21:39 WIB","analisa":"Balasan kepada @doge88881. Menurutnya SOL akan mendapat bounce di MA 200 harian yang berada tepat di bawah harga saat ini. Namun chart mingguan menyarankan bounce itu tidak dipercaya karena garis Di- (panel atas) hampir menyilang garis Di+, bersamaan dengan MA timeframe tinggi yang hilang. Chart mingguan menunjukkan SOL 94,03 berada di bawah EMA(20) 98,04, MA(50) 96,82, dan jauh di bawah MA(200) 133,30, setelah jatuh dari area 125 pada September.","details":[["Data","SOL 94,03 (-7,27, -7,17%); Open 101,30, High 103,67, Low 92,52, Prev Close 101,30; EMA(20) 98,04; MA(50) 96,82; MA(200) 133,30; Volume 77.503.888; ADX(14) 24,32, +DI 21,51, -DI 21,46; MACD(12,26,9) 3,177, 1,372, 1,806."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2116178231325761673","orig":"There’s only one King. King Jesus. But you seemed nice enough, so here ya go.\n\n• SOL will get a bounce at the daily 200MA immediately under current prices. \n\n• However, the weekly chart suggests that bounce shouldn’t be trusted as the Di- line (top pane) is close to crossing the Di+ line. This is all occurring as HTF MA’s are being lost \n\nHave a great weekend! 😊","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_274","now":{"img":"now_274","label":"SOL/USD (Yahoo Finance)","postClose":"96,22","postDate":"30 Okt 26","last":"59,50","lastDate":"24 Des 26","chg":-38.16,"hi":"97,70","lo":"53,00","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"280","group":"more","title":"Solana / SOL (Weekly) - \"Sol, yes\": SOL mingguan di bawah cloud dan MA 200","wib":"2026-10-25T05:48","wibLabel":"25 Okt 2026, 05:48 WIB","analisa":"Balasan singkat kepada @flaviopyxis dan @MatthewHyland_ yang hanya berbunyi \"Sol, yes\" disertai chart. Chart mingguan Solana menunjukkan SOL 101,56 berada di bawah MA(200) 132,71 dan di bawah cloud Ichimoku merah yang lebar, setelah turun dari puncak sekitar 125 pada September. MACD masih di atas garis sinyal tetapi mulai berbalik, dan +DI 22,90 masih berada di atas -DI 19,12.","details":[["Data","SOL 101,56 (-2,52, -2,42%); Open 104,08, High 109,11, Low 98,73, Prev Close 104,08; EMA(20) 98,49; MA(50) 97,68; MA(200) 132,71; Ichimoku(9,26,52) 109,03, 92,48, 100,75, 132,71, 101,56; ADX(14) 26,18, +DI 22,90, -DI 19,12; MACD(12,26,9) 4,169, 0,925, 3,244."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2114126942660121066","orig":"@flaviopyxis @MatthewHyland_ Sol, yes","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_280","now":{"img":"now_280","label":"SOL/USD (Yahoo Finance)","postClose":"101,2","postDate":"25 Okt 26","last":"59,50","lastDate":"24 Des 26","chg":-41.22,"hi":"103,5","lo":"53,00","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"295","group":"more","title":"USDT Dominance (1D) - dominasi USDT turun ke Fib 0,786 dengan divergensi pada indikator bawah","wib":"2026-10-05T23:05","wibLabel":"5 Okt 2026, 23:05 WIB","analisa":"Balasan kepada @mrs_btc_ dan @AGratefulApe: \"Please use the TA.\" Chart harian Market Cap USDT Dominance menunjukkan dominasi naik tajam dari akhir 2025 ke puncak sekitar 9,4% pada Juni 2026 lalu turun ke sekitar 6,4%, mendekati Fib 0,786 (6,334%), dengan panah putih turun. Panel indikator bawah menunjukkan pola divergensi yang membentuk segitiga kecil.","details":[["Data","USDT.D O6,317% H6,408% L6,277% C6,402%, +0,086 (+1,36%); Fibonacci 0 (9,378%), 0,236 (8,335%), 0,382 (7,750%), 0,5 (7,306%), 0,618 (6,888%), 0,786 (6,334%), 0,886 (6,026%), 1 (5,692%)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2107140074345205911","orig":"@mrs_btc_ @AGratefulApe Please use the TA.","asset":"ETH/kripto lain","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_295","now":{"img":"now_295","label":"Dominasi USDT, dihitung dari market cap USDT dan total market cap kripto (CoinMarketCap)","postClose":"6,26","postDate":"5 Okt 26","last":"10,15","lastDate":"22 Des 26","chg":61.95,"hi":"10,76","lo":"6,30","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"6,33","label":"Fib 0,786 6,334%","role":"S"}]},{"num":"310","group":"more","title":"Crypto Total Market Cap Excluding BTC (2W) - potensi bull cross MACD 2 minggu, target sebelumnya kena golden ratio 1,618","wib":"2026-09-11T03:03","wibLabel":"11 Sep 2026, 03:03 WIB","analisa":"Ia memiliki beberapa altcoin kapitalisasi besar untuk relative outperformance, tetapi mengakui bahwa jika pasar berbalik turun, kripto akan tertekan. Meski begitu, ada potensi bull cross MACD 2 minggu (panah merah di bawah). Target-target di chart adalah dua call puncak terakhir mereka; yang terakhir tepat mengenai golden ratio (1,618). Chart 2 minggu TOTAL3 menunjukkan kapitalisasi altcoin sekitar 756 miliar USD, dengan Fibonacci diukur dari titik breakout, level 1 di 921,06 miliar dan 1,618 di 1,2 triliun yang ditandai ikon target.","details":[["Data","TOTAL3 756,12B (-13,02B, -1,69%); 1,618 (1,2T); 1 (921,06B); 0,786 (824,06B); 0,618 (766,94B); Measurement taken from Point of Breakout; panel RSI dan MACD dengan panah merah."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2098140450028683335","orig":"I own a few larger cap Alt coins for some relative outperformance but have to be honest: If markets roll then crypto would be challenged. \n\nThat said, we do have a potential 2-week Bull cross on the MACD (see red arrow at bottom). Fwiw, those targets were our last two top calls. The last one nailed the golden ratio (1.618) 🎯","asset":"ETH/kripto lain","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_310","now":{"img":"now_310","label":"TOTAL3, market cap kripto tanpa BTC & ETH (CoinMarketCap)","postClose":"1.07 T","postDate":"11 Sep 26","last":"788 B","lastDate":"23 Des 26","chg":-26.33,"hi":"1.20 T","lo":"738 B","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"1.20 T","label":"Fib 1,618 ~1,2T","role":"T"}]},{"num":"377","group":"more","title":"Monero / XMR (Daily) - koin privasi sejati, salah satu kripto yang berada dalam tren bullish sejati","wib":"2026-01-08T01:31","wibLabel":"8 Jan 2026, 01:31 WIB","analisa":"Ia menyebut Monero sebagai koin privasi sejati. Setelah sekitar 18,4 juta koin awal dirilis, 0,6 XMR ditambahkan ke setiap blok sehingga penambang selalu mendapat imbalan. Menurutnya XMR adalah salah satu dari sedikit kripto yang berada dalam tren bullish sejati, dan ia menyarankan memiliki kripto \"nyata\" daripada mengejar meme. Chart harian menunjukkan XMR 442,30 di atas EMA(20) 433,52, MA(50) 414,67, dan MA(200) 335,96, dengan kinerja relatif terhadap Vanguard Total Stock Market ETF +92,76%.","details":[["Data","XMR 442,30 (+0,81, +0,18%); Open 441,49, High 456,63, Low 439,83, Prev Close 441,49; EMA(20) 433,52; MA(50) 414,67; MA(200) 335,96; MACD(12,26,9) 4,899, 6,926, -2,026; relatif vs VTI +92,76%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2008969651410350128","orig":"$XMR - Monero\n\n• The True Privacy Coin\n\n• After initial ~18.4M coins were released, 0.6 XMR is added to each block, ensuring miners are always rewarded\n\n• One of only a few Cryptocurrencies that are in a true Bullish Trend\n\nFeel free to chase memes, or\n\nOwn REAL crypto.","asset":"ETH/kripto lain","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_377","now":{"img":"now_377","label":"XMR/USD (Yahoo Finance)","postClose":"451,8","postDate":"8 Jan 26","last":"373,6","lastDate":"24 Des 26","chg":-17.31,"hi":"798,9","lo":"240,4","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"383","group":"more","title":"Crypto Total Market Cap (1M) - gagal menembus ekstensi Fib 1,618 dan MACD bulanan bear cross, awal bear market kripto","wib":"2025-11-22T07:04","wibLabel":"22 Nov 2025, 07:04 WIB","analisa":"Balasan kepada @GertvanLagen: \"Just going to leave this here.\" Chart bulanan total kapitalisasi pasar kripto menunjukkan level ekstensi Fibonacci 1,618 (4,27T) sebagai level yang harus ditembus bulls, tetapi gagal (\"1,618 Fib Extension is the level for Bulls to clear, & it has FAILED!!\"), ditandai lingkaran merah di puncak. Panel LMACD bulanan menunjukkan bear cross yang baru saja terpicu (\"LMACD Bear Cross has just triggered!\"), dibandingkan dengan bear cross bulanan sebelumnya pada 2018 dan November 2021 yang menandai awal bear market kripto, diikuti penurunan -88% dan -76%.","details":[["Data","Total market cap 2,87T (-777,84B, -21,31%); Open 3,65T, High 3,7T, Low 2,73T; Fibonacci 1,618 (4,27T), 1 (2,92T), 0,786 (2,45T), 0,618 (2,05T), 0,5 (1,77T), 0,382 (1,57T), 0,236 (1,25T), 0 (734,77B); Fib diambil dari top 2021 ke low 2022; garis vertikal 01 Mar '18, 01 Nov '21, 01 Oct '25; penurunan -88% dan -76%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1992021374056169972","orig":"@GertvanLagen Just going to leave this here.","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_383","now":{"img":"now_383","label":"Total market cap kripto (CoinMarketCap)","postClose":"2.90 T","postDate":"22 Nov 25","last":"1.75 T","lastDate":"23 Des 26","chg":-39.62,"hi":"3.28 T","lo":"1.60 T","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"4.27 T","label":"Fib 1,618 4,27 T","role":"R"}]}];

const ASSETS = ["ETH/kripto lain"];
const TFS = ["Harian", "Mingguan", "Bulanan", "Kuartalan", "Lainnya"];
const NILAI = ["sangat tinggi", "tinggi", "sedang", "rendah", "belum dinilai"];
const BIAS = ["Bullish", "Bearish", "Netral"];
const STATUS = ["kena target", "invalidasi", "masih berjalan", "tidak bisa dinilai", "tidak tersedia"];
const PAGE = 20;

const ASSET_COLOR: Record<string, string> = {
  "BTC": "#f7931a", "ETH/kripto lain": "#627eea", "S&P/Nasdaq/Dow": "#2563eb", "Semikonduktor": "#7c3aed",
  "Emas/perak/miner": "#ca8a04", "DXY/FX": "#0d9488", "Obligasi/yield": "#475569", "Saham individu": "#db2777",
  "Rasio": "#0891b2", "Lainnya": "#64748b",
};
const ASSET_SHORT: Record<string, string> = {
  "BTC": "BTC", "ETH/kripto lain": "CRYPTO", "S&P/Nasdaq/Dow": "IDX", "Semikonduktor": "SEMI",
  "Emas/perak/miner": "GOLD", "DXY/FX": "FX", "Obligasi/yield": "BOND", "Saham individu": "STOCK",
  "Rasio": "RATIO", "Lainnya": "LAIN",
};

const BIAS_STYLE: Record<string, CSSProperties> = {
  "Bullish": { background: "#dcfce7", color: "#166534", border: "1px solid #86efac" },
  "Bearish": { background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5" },
  "Netral": { background: "#fef3c7", color: "#92400e", border: "1px solid #fcd34d" },
};
const NILAI_STYLE: Record<string, CSSProperties> = {
  "sangat tinggi": { background: "#ede9fe", color: "#5b21b6", border: "1px solid #c4b5fd" },
  "tinggi": { background: "#dbeafe", color: "#1e40af", border: "1px solid #93c5fd" },
  "sedang": { background: "#f1f5f9", color: "#475569", border: "1px solid #cbd5e1" },
  "rendah": { background: "#f8fafc", color: "#64748b", border: "1px solid #e2e8f0" },
  "belum dinilai": { background: "#ffffff", color: "#64748b", border: "1px dashed #cbd5e1" },
};
const STATUS_STYLE: Record<string, CSSProperties> = {
  "kena target": { background: "#059669", color: "#ffffff", border: "1px solid #059669" },
  "invalidasi": { background: "#e11d48", color: "#ffffff", border: "1px solid #e11d48" },
  "masih berjalan": { background: "#e0f2fe", color: "#075985", border: "1px solid #7dd3fc" },
  "tidak bisa dinilai": { background: "#f8fafc", color: "#64748b", border: "1px solid #e2e8f0" },
  "tidak tersedia": { background: "#f8fafc", color: "#94a3b8", border: "1px dashed #cbd5e1" },
};
const STATUS_LABEL: Record<string, string> = {
  "kena target": "Kena target", "invalidasi": "Invalidasi", "masih berjalan": "Masih berjalan",
  "tidak bisa dinilai": "Tidak bisa dinilai", "tidak tersedia": "Data harga tidak tersedia",
};
const ROLE_COLOR: Record<string, string> = { T: "#7c3aed", S: "#059669", R: "#e11d48", I: "#ea580c", N: "#64748b" };
const ROLE_NAME: Record<string, string> = { T: "Target", S: "Support", R: "Resistance", I: "Invalidasi", N: "Level" };

const pill: CSSProperties = { display: "inline-flex", alignItems: "center", borderRadius: 999, padding: "2px 8px", fontSize: 11, fontWeight: 600, lineHeight: 1.5, whiteSpace: "nowrap" };
const cardBox: CSSProperties = { background: "#ffffff", borderRadius: 16, boxShadow: "0 1px 2px rgba(15,23,42,0.06), 0 6px 18px rgba(15,23,42,0.06)", border: "1px solid #e8edf5" };

function pct(v: number): string {
  const s = Math.abs(v).toFixed(1).replace(".", ",");
  return (v > 0 ? "+" : v < 0 ? "−" : "") + s + "%";
}

function Pill({ text, style }: { text: string; style: CSSProperties }) {
  return <span style={{ ...pill, ...style }}>{text}</span>;
}

function AssetIcon({ asset, size }: { asset: string; size: number }) {
  const c = ASSET_COLOR[asset] ?? "#64748b";
  return (
    <span style={{ width: size, height: size, borderRadius: size / 3, background: c + "1a", color: c, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.28, fontWeight: 800, letterSpacing: 0.2, flex: "0 0 auto", border: "1px solid " + c + "40" }}>
      {ASSET_SHORT[asset] ?? "?"}
    </span>
  );
}

function Chip({ label, active, onClick, color }: { label: string; active: boolean; onClick: () => void; color?: string }) {
  const c = color ?? "#4338ca";
  return (
    <button type="button" onClick={onClick} style={{ ...pill, cursor: "pointer", padding: "5px 11px", fontSize: 12, background: active ? c : "#ffffff", color: active ? "#ffffff" : "#334155", border: "1px solid " + (active ? c : "#d8e0ec"), boxShadow: active ? "0 2px 6px " + c + "40" : "none", transition: "all .15s" }}>
      {label}
    </button>
  );
}

function FilterRow({ title, options, value, onChange, counts, colors }: { title: string; options: string[]; value: string; onChange: (v: string) => void; counts: Record<string, number>; colors?: Record<string, string> }) {
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 6 }}>{title}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        <Chip label={"Semua (" + Object.values(counts).reduce((a, b) => a + b, 0) + ")"} active={value === "Semua"} onClick={() => onChange("Semua")} />
        {options.filter((o) => (counts[o] ?? 0) > 0).map((o) => (
          <Chip key={o} label={o.charAt(0).toUpperCase() + o.slice(1) + " (" + (counts[o] ?? 0) + ")"} active={value === o} onClick={() => onChange(value === o ? "Semua" : o)} color={colors ? colors[o] : undefined} />
        ))}
      </div>
    </div>
  );
}

function MonthBars({ items }: { items: Card[] }) {
  const months: string[] = [];
  let y = 2025, m = 10;
  while (y < 2026 || (y === 2026 && m <= 12)) {
    months.push(y + "-" + String(m).padStart(2, "0"));
    m += 1; if (m > 12) { m = 1; y += 1; }
  }
  const names = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const counts = months.map((k) => items.filter((c) => c.wib.slice(0, 7) === k).length);
  const max = Math.max(1, ...counts);
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 90 }}>
        {counts.map((v, i) => (
          <div key={months[i]} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
            <div style={{ fontSize: 10, color: "#475569", marginBottom: 2 }}>{v > 0 ? v : ""}</div>
            <div style={{ width: "100%", height: Math.max(2, (v / max) * 64), borderRadius: "5px 5px 2px 2px", background: "linear-gradient(180deg, #6366f1, #3b82f6)" }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
        {months.map((k) => (
          <div key={k} style={{ flex: 1, textAlign: "center", fontSize: 9, color: "#64748b", lineHeight: 1.1 }}>
            {names[parseInt(k.slice(5), 10) - 1]}<br />{k.slice(2, 4)}
          </div>
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ c, onOpen }: { c: Card; onOpen: () => void }) {
  const parts = c.title.split(" - ");
  const head = parts[0];
  const sub = parts.slice(1).join(" - ");
  return (
    <button type="button" onClick={onOpen} className="jt-card" style={{ ...cardBox, display: "flex", gap: 10, padding: 10, textAlign: "left", cursor: "pointer", width: "100%", alignItems: "stretch" }}>
      <div style={{ width: 92, height: 70, borderRadius: 10, overflow: "hidden", background: "#f1f5f9", flex: "0 0 auto", border: "1px solid #e8edf5", display: "flex", alignItems: "center" }}>
        <ChartImg name={"thumb_" + c.num.toLowerCase()} alt={"Thumbnail chart " + c.num} mode="contain" />
      </div>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: "#4338ca", background: "#eef2ff", borderRadius: 6, padding: "1px 6px" }}>{c.num}</span>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: "#0f172a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{head}</span>
        </div>
        <div style={{ fontSize: 12.5, color: "#334155", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{sub || c.analisa}</div>
        <div style={{ fontSize: 11, color: "#64748b" }}>{c.wibLabel}{c.now ? "  ·  " : ""}{c.now ? <span style={{ color: c.now.chg > 0 ? "#059669" : c.now.chg < 0 ? "#e11d48" : "#64748b", fontWeight: 700 }}>{pct(c.now.chg)}</span> : null}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          <Pill text={c.nilai === "belum dinilai" ? "Belum dinilai" : "Nilai: " + c.nilai} style={NILAI_STYLE[c.nilai]} />
          <Pill text={STATUS_LABEL[c.status]} style={STATUS_STYLE[c.status]} />
          <Pill text={c.bias} style={BIAS_STYLE[c.bias]} />
        </div>
      </div>
    </button>
  );
}

function ZoomChart({ name, alt, bg }: { name: string; alt: string; bg: string }) {
  const [big, setBig] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setBig(!big)} aria-label={big ? "Perkecil chart" : "Perbesar chart"} style={{ display: "block", width: "100%", padding: 0, borderRadius: 12, overflowX: big ? "auto" : "hidden", overflowY: "hidden", border: "1px solid #e8edf5", background: bg, cursor: big ? "zoom-out" : "zoom-in", textAlign: "left" }}>
        <div style={{ width: big ? "240%" : "100%", transition: "width .25s ease" }}>
          <ChartImg name={name} alt={alt} mode="contain" />
        </div>
      </button>
      {big ? <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>Geser ke samping untuk melihat bagian lain · ketuk chart untuk memperkecil</div> : null}
    </div>
  );
}

function DetailView({ c, onBack, onPrev, onNext }: { c: Card; onBack: () => void; onPrev: (() => void) | null; onNext: (() => void) | null }) {
  const now = c.now;
  const evText = (e: Ev) => (e.what === "target" ? "Target" : "Invalidasi") + " " + e.level + " (" + (e.weekly ? "close mingguan " : "") + e.dir + ")" + (e.hit ? ": tersentuh " + e.hit : ": belum tersentuh");
  return (
    <div className="jt-detail" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <button type="button" onClick={onBack} style={{ ...pill, cursor: "pointer", padding: "7px 12px", fontSize: 13, background: "#ffffff", color: "#1e293b", border: "1px solid #d8e0ec" }}>← Kembali ke daftar</button>
        <div style={{ display: "flex", gap: 6 }}>
          {onPrev ? <button type="button" onClick={onPrev} style={{ ...pill, cursor: "pointer", padding: "7px 12px", fontSize: 13, background: "#ffffff", color: "#1e293b", border: "1px solid #d8e0ec" }}>‹ Sebelumnya</button> : null}
          {onNext ? <button type="button" onClick={onNext} style={{ ...pill, cursor: "pointer", padding: "7px 12px", fontSize: 13, background: "#ffffff", color: "#1e293b", border: "1px solid #d8e0ec" }}>Berikutnya ›</button> : null}
        </div>
      </div>

      <div style={{ ...cardBox, overflow: "hidden" }}>
        <div style={{ padding: "14px 14px 10px", background: "linear-gradient(135deg, #eef2ff 0%, #f8fafc 100%)", borderBottom: "1px solid #e8edf5" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <AssetIcon asset={c.asset} size={40} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: "#4338ca" }}>{c.num} · {c.asset} · {c.tf}</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: "#0f172a", lineHeight: 1.3, marginTop: 2 }}>{c.title}</div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>Diposting {c.wibLabel}</div>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 10 }}>
            <Pill text={c.nilai === "belum dinilai" ? "Nilai: belum dinilai" : "Nilai: " + c.nilai} style={NILAI_STYLE[c.nilai]} />
            <Pill text={STATUS_LABEL[c.status]} style={STATUS_STYLE[c.status]} />
            <Pill text={"Bias: " + c.bias} style={BIAS_STYLE[c.bias]} />
          </div>
        </div>

        <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#334155", marginBottom: 6 }}>Chart asli dari postingan <span style={{ fontWeight: 500, color: "#94a3b8" }}>(ketuk untuk memperbesar)</span></div>
            <ZoomChart name={c.img} alt={"Chart asli " + c.num + ": " + c.title} bg="#f8fafc" />
          </div>

          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#334155", marginBottom: 6 }}>Chart versi harga sekarang <span style={{ fontWeight: 500, color: "#94a3b8" }}>(ketuk untuk memperbesar)</span></div>
            {now ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <ZoomChart name={now.img} alt={"Chart harga " + c.num + " dari sebelum posting sampai 23 Des 2026"} bg="#ffffff" />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }}>
                  <div style={{ background: "#f8fafc", borderRadius: 10, padding: "8px 6px", textAlign: "center", border: "1px solid #eef2f7" }}>
                    <div style={{ fontSize: 10, color: "#64748b" }}>Saat posting ({now.postDate})</div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>{now.postClose}</div>
                  </div>
                  <div style={{ background: "#f8fafc", borderRadius: 10, padding: "8px 6px", textAlign: "center", border: "1px solid #eef2f7" }}>
                    <div style={{ fontSize: 10, color: "#64748b" }}>Terakhir ({now.lastDate})</div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: "#0f172a" }}>{now.last}</div>
                  </div>
                  <div style={{ background: "#f8fafc", borderRadius: 10, padding: "8px 6px", textAlign: "center", border: "1px solid #eef2f7" }}>
                    <div style={{ fontSize: 10, color: "#64748b" }}>Sejak posting</div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: now.chg > 0 ? "#059669" : now.chg < 0 ? "#e11d48" : "#0f172a" }}>{pct(now.chg)}</div>
                  </div>
                </div>
                <div style={{ fontSize: 11.5, color: "#64748b", lineHeight: 1.45 }}>
                  Sumber: {now.label}. Harga saat posting = close harian pada tanggal posting (WIB) atau hari bursa terakhir sebelumnya. Tertinggi setelah posting: {now.hi ?? "-"}; terendah: {now.lo ?? "-"}.
                </div>
                {now.events.length > 0 ? (
                  <div style={{ fontSize: 12, color: "#334155", background: "#f8fafc", borderRadius: 10, padding: "8px 10px", border: "1px solid #eef2f7" }}>
                    <div style={{ fontWeight: 700, marginBottom: 3 }}>Pengecekan status</div>
                    {now.events.map((e, i) => <div key={i}>• {evText(e)}</div>)}
                    {now.note ? <div style={{ marginTop: 3, color: "#64748b" }}>{now.note}</div> : null}
                  </div>
                ) : (
                  <div style={{ fontSize: 12, color: "#64748b" }}>{c.status === "tidak bisa dinilai" ? "Status: tidak bisa dinilai. " : "Status: " + STATUS_LABEL[c.status] + ". "}{now.note}</div>
                )}
                {now.offchart.length > 0 ? <div style={{ fontSize: 11.5, color: "#64748b" }}>Level di luar rentang chart: {now.offchart.join("; ")}.</div> : null}
              </div>
            ) : (
              <div style={{ borderRadius: 12, border: "1px dashed #cbd5e1", padding: 18, textAlign: "center", color: "#64748b", background: "#f8fafc", fontSize: 13 }}>
                Data harga terkini tidak tersedia{c.num === "329" ? " (indeks GS US High Beta Momentum tidak tersedia dari sumber data gratis)" : c.num === "339" ? " (data historis yield US 2 tahun tidak tersedia)" : c.num === "365" ? " (data perbandingan small cap tech vs Nasdaq 100 tidak tersedia)" : c.num === "146" ? " (seri OTHERS, total market cap kripto tanpa 10 besar, tidak tersedia dari sumber gratis)" : c.num === "198" ? " (chart membandingkan emas dengan yield Jepang 10 tahun pada dua sumbu; data gabungan tidak tersedia)" : ""}.
              </div>
            )}
          </div>

          {c.levels.length > 0 ? (
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#334155", marginBottom: 6 }}>Level kunci yang digambar</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {c.levels.map((l, i) => (
                  <span key={i} style={{ ...pill, background: "#ffffff", border: "1px solid " + ROLE_COLOR[l.role] + "66", color: "#1e293b", gap: 5 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: ROLE_COLOR[l.role], display: "inline-block" }} />
                    {l.label}: {l.v}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#334155", marginBottom: 4 }}>Analisa</div>
            <div style={{ fontSize: 13.5, color: "#1e293b", lineHeight: 1.55 }}>{c.analisa}</div>
          </div>

          {c.details.length > 0 ? (
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#334155", marginBottom: 6 }}>Level & data dari chart/postingan</div>
              <div style={{ borderRadius: 12, border: "1px solid #e8edf5", overflow: "hidden" }}>
                {c.details.map(([k, v], i) => (
                  <div key={i} style={{ padding: "8px 10px", background: i % 2 === 0 ? "#f8fafc" : "#ffffff", borderTop: i === 0 ? "none" : "1px solid #eef2f7" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#6366f1" }}>{k}</div>
                    <div style={{ fontSize: 12.5, color: "#1e293b", lineHeight: 1.5 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {c.orig ? (
            <details style={{ borderRadius: 12, border: "1px solid #e8edf5", padding: "8px 10px", background: "#ffffff" }}>
              <summary style={{ cursor: "pointer", fontSize: 12, fontWeight: 700, color: "#475569" }}>Teks asli postingan (English)</summary>
              <div style={{ whiteSpace: "pre-wrap", fontSize: 12.5, color: "#334155", lineHeight: 1.5, marginTop: 6 }}>{c.orig}</div>
            </details>
          ) : null}

          <a href={c.link} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "10px 14px", borderRadius: 12, background: "linear-gradient(135deg, #2563eb, #4f46e5)", color: "#ffffff", fontWeight: 700, fontSize: 13.5, textDecoration: "none", boxShadow: "0 4px 12px rgba(67,56,202,0.25)" }}>
            Buka postingan di X ↗
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [q, setQ] = useState("");
  const [asset, setAsset] = useState("Semua");
  const [tf, setTf] = useState("Semua");
  const [nilai, setNilai] = useState("Semua");
  const [bias, setBias] = useState("Semua");
  const [status, setStatus] = useState("Semua");
  const [sort, setSort] = useState<"baru" | "lama">("baru");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(true);

  const filtered = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 0);
    const list = DATA.filter((c) => {
      if (asset !== "Semua" && c.asset !== asset) return false;
      if (tf !== "Semua" && c.tf !== tf) return false;
      if (nilai !== "Semua" && c.nilai !== nilai) return false;
      if (bias !== "Semua" && c.bias !== bias) return false;
      if (status !== "Semua" && c.status !== status) return false;
      if (terms.length > 0) {
        const hay = (c.num + " " + c.title + " " + c.analisa + " " + c.details.map((d) => d[0] + " " + d[1]).join(" ") + " " + c.asset + " " + c.orig).toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
    list.sort((a, b) => (sort === "baru" ? b.wib.localeCompare(a.wib) : a.wib.localeCompare(b.wib)));
    return list;
  }, [q, asset, tf, nilai, bias, status, sort]);

  useEffect(() => { setShown(PAGE); }, [q, asset, tf, nilai, bias, status, sort]);

  const count = (key: "asset" | "tf" | "nilai" | "bias" | "status") => {
    const r: Record<string, number> = {};
    for (const c of DATA) r[c[key]] = (r[c[key]] ?? 0) + 1;
    return r;
  };
  const stats = {
    total: DATA.length,
    assets: new Set(DATA.map((c) => c.asset)).size,
    hit: DATA.filter((c) => c.status === "kena target").length,
    inv: DATA.filter((c) => c.status === "invalidasi").length,
    run: DATA.filter((c) => c.status === "masih berjalan").length,
    na: DATA.filter((c) => c.status === "tidak bisa dinilai").length,
    nodata: DATA.filter((c) => c.status === "tidak tersedia").length,
  };
  const top = DATA.filter((c) => c.nilai === "sangat tinggi").sort((a, b) => b.wib.localeCompare(a.wib));
  const active = [asset, tf, nilai, bias, status].filter((v) => v !== "Semua").length + (q ? 1 : 0);
  const reset = () => { setQ(""); setAsset("Semua"); setTf("Semua"); setNilai("Semua"); setBias("Semua"); setStatus("Semua"); };
  const openIdx = open ? filtered.findIndex((c) => c.num === open) : -1;
  const openCard = open ? DATA.find((c) => c.num === open) ?? null : null;

  const openDetail = (n: string) => { setOpen(n); if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <Page title="Kripto lainnya bagian 3 | @JTheretohelp1" summary="Chart Ethereum, Solana, Monero, total market cap kripto, dan kripto lain dari @JTheretohelp1 (postingan 264–388), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
      <style>{
        ".jt-card{transition:transform .18s ease, box-shadow .18s ease}.jt-card:hover{transform:translateY(-2px);box-shadow:0 4px 8px rgba(15,23,42,.08),0 12px 26px rgba(15,23,42,.10)}" +
        ".jt-detail{animation:jtIn .28s ease both}.jt-list{animation:jtFade .25s ease both}" +
        "@keyframes jtIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes jtFade{from{opacity:0}to{opacity:1}}" +
        ".jt-scroll{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}.jt-scroll::-webkit-scrollbar{height:6px}.jt-scroll::-webkit-scrollbar-thumb{background:#c7d2fe;border-radius:3px}" +
        ".jt-input{width:100%;box-sizing:border-box;border:1px solid #d8e0ec;border-radius:12px;padding:10px 12px 10px 36px;font-size:14px;background:#ffffff;color:#0f172a;outline:none}.jt-input:focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,.15)}"
      }</style>

      {openCard ? (
        <DetailView
          c={openCard}
          onBack={() => setOpen(null)}
          onPrev={openIdx > 0 ? () => openDetail(filtered[openIdx - 1].num) : null}
          onNext={openIdx >= 0 && openIdx < filtered.length - 1 ? () => openDetail(filtered[openIdx + 1].num) : null}
        />
      ) : (
        <div className="jt-list" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ borderRadius: 20, padding: "18px 16px", color: "#ffffff", background: "linear-gradient(135deg, #1d4ed8 0%, #4338ca 55%, #6d28d9 100%)", boxShadow: "0 10px 30px rgba(67,56,202,0.28)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -40, top: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.10)" }} />
            <div style={{ position: "absolute", right: 40, bottom: -60, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN 264–388 · NOV 2025 – NOV 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Kripto lainnya bagian 3</div>
            <div style={{ fontSize: 12.5, opacity: 0.92, marginTop: 6, lineHeight: 1.45, maxWidth: 640 }}>
              Akun X analis teknikal dengan sekitar 13.658 pengikut, pendiri 7th Key Financial. Isinya chart Bitcoin, kripto, indeks saham, semikonduktor, emas, dollar, dan obligasi, banyak memakai Fibonacci, Elliott Wave, dan moving average.
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(96px, 1fr))", gap: 8, marginTop: 14 }}>
              {[
                [String(stats.total), "Total chart"],
                [String(stats.assets), "Kelompok aset"],
                [String(stats.hit), "Kena target"],
                [String(stats.inv), "Invalidasi"],
                [String(stats.run), "Masih berjalan"],
              ].map(([v, l]) => (
                <div key={l} style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.22)", borderRadius: 14, padding: "8px 10px", backdropFilter: "blur(4px)" }}>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>{v}</div>
                  <div style={{ fontSize: 11, opacity: 0.92 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ ...cardBox, padding: 14 }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", fontSize: 15 }}>⌕</span>
              <input className="jt-input" type="text" value={q} placeholder="Cari aset, pola, level… (mis. H&S, 0,786, MA200)" onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, gap: 8, flexWrap: "wrap" }}>
              <button type="button" onClick={() => setFiltersOpen(!filtersOpen)} style={{ ...pill, cursor: "pointer", padding: "6px 12px", fontSize: 12, background: "#eef2ff", color: "#4338ca", border: "1px solid #c7d2fe" }}>
                {filtersOpen ? "Sembunyikan filter" : "Tampilkan filter"}{active > 0 ? " · " + active + " aktif" : ""}
              </button>
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ fontSize: 11, color: "#64748b", fontWeight: 700 }}>URUTKAN</span>
                <Chip label="Terbaru" active={sort === "baru"} onClick={() => setSort("baru")} />
                <Chip label="Terlama" active={sort === "lama"} onClick={() => setSort("lama")} />
              </div>
            </div>
            {filtersOpen ? (
              <div>
                <FilterRow title="Timeframe" options={TFS} value={tf} onChange={setTf} counts={count("tf")} />
                <FilterRow title="Nilai dashboard" options={NILAI} value={nilai} onChange={setNilai} counts={count("nilai")} colors={{ "sangat tinggi": "#7c3aed", "tinggi": "#2563eb", "sedang": "#64748b", "belum dinilai": "#94a3b8" }} />
                <FilterRow title="Bias" options={BIAS} value={bias} onChange={setBias} counts={count("bias")} colors={{ "Bullish": "#16a34a", "Bearish": "#dc2626", "Netral": "#d97706" }} />
                <FilterRow title="Status harga" options={STATUS} value={status} onChange={setStatus} counts={count("status")} colors={{ "kena target": "#059669", "invalidasi": "#e11d48", "masih berjalan": "#0284c7", "tidak bisa dinilai": "#64748b", "tidak tersedia": "#94a3b8" }} />
                {active > 0 ? <button type="button" onClick={reset} style={{ ...pill, cursor: "pointer", marginTop: 10, padding: "5px 11px", fontSize: 12, background: "#ffffff", color: "#e11d48", border: "1px solid #fecdd3" }}>Reset semua filter</button> : null}
              </div>
            ) : null}
          </div>

          {top.length > 0 ? (
          <div style={{ ...cardBox, padding: "14px 12px 8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0 4px" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>★ Top picks <span style={{ fontWeight: 500, color: "#64748b", fontSize: 12 }}>nilai sangat tinggi</span></div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>geser →</div>
            </div>
            <div className="jt-scroll" style={{ marginTop: 8 }}>
              {top.map((c) => (
                <button key={c.num} type="button" onClick={() => openDetail(c.num)} className="jt-card" style={{ ...cardBox, scrollSnapAlign: "start", flex: "0 0 168px", padding: 8, cursor: "pointer", textAlign: "left", border: "1px solid #ddd6fe" }}>
                  <div style={{ height: 92, borderRadius: 10, overflow: "hidden", background: "#f1f5f9", display: "flex", alignItems: "center" }}>
                    <ChartImg name={"thumb_" + c.num.toLowerCase()} alt={"Thumbnail " + c.num} mode="contain" />
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#7c3aed", marginTop: 6 }}>{c.num} · {c.asset}</div>
                  <div style={{ fontSize: 12, color: "#1e293b", lineHeight: 1.3, marginTop: 2, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{c.title.split(" - ").slice(1).join(" - ") || c.title}</div>
                  <div style={{ marginTop: 6 }}><Pill text={STATUS_LABEL[c.status]} style={STATUS_STYLE[c.status]} /></div>
                </button>
              ))}
            </div>
          </div>

          ) : null}

          <div style={{ ...cardBox, padding: 14 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#0f172a", marginBottom: 8 }}>Jumlah chart per bulan</div>
            <MonthBars items={DATA} />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0 4px 8px" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>Semua chart</div>
              <div style={{ fontSize: 12, color: "#64748b" }}>{filtered.length} dari {DATA.length} chart</div>
            </div>
            {filtered.length > 0 ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 10 }}>
                {filtered.slice(0, shown).map((c) => <SummaryCard key={c.num} c={c} onOpen={() => openDetail(c.num)} />)}
              </div>
            ) : (
              <div style={{ ...cardBox, padding: 20, textAlign: "center", color: "#64748b", fontSize: 13 }}>
                Tidak ada chart yang cocok dengan filter ini.
                <div style={{ marginTop: 8 }}><button type="button" onClick={reset} style={{ ...pill, cursor: "pointer", padding: "6px 12px", background: "#eef2ff", color: "#4338ca", border: "1px solid #c7d2fe" }}>Reset filter</button></div>
              </div>
            )}
            {shown < filtered.length ? (
              <div style={{ display: "flex", justifyContent: "center", marginTop: 12 }}>
                <button type="button" onClick={() => setShown(shown + PAGE)} style={{ cursor: "pointer", padding: "11px 20px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #2563eb, #4f46e5)", color: "#ffffff", fontWeight: 700, fontSize: 14, boxShadow: "0 4px 12px rgba(67,56,202,0.25)" }}>
                  Tampilkan lebih banyak ({filtered.length - shown} lagi)
                </button>
              </div>
            ) : null}
          </div>

          <div style={{ fontSize: 11.5, color: "#64748b", lineHeight: 1.5, padding: "0 4px" }}>
            Catatan: bias dan nilai dashboard disimpulkan dari isi postingan dan catatan analisa. Status dihitung hanya dari data harga: "kena target"/"invalidasi" bila level target atau invalidasi yang disebut postingan tersentuh setelah posting, "masih berjalan" bila belum, dan "tidak bisa dinilai" bila postingan tidak menyebut target, invalidasi, atau level kunci berupa angka. Harga per 23 Des 2026 (saham/indeks AS: close 21 Des 2026).
          </div>
        </div>
      )}
    </Page>
  );
}
