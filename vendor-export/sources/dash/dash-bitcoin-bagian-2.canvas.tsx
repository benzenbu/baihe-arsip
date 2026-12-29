import { Page, Image, useState, useMemo, useEffect, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_055":{"s":"btc2_orig","x":0.009766,"y":0.0,"w":0.230078,"h":0.142562,"ar":1.21946},"orig_119":{"s":"btc2_orig","x":0.267188,"y":0.0,"w":0.215625,"h":0.142857,"ar":1.1405},"orig_076":{"s":"btc2_orig","x":0.510547,"y":0.0,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_072":{"s":"btc2_orig","x":0.764062,"y":0.0,"w":0.221875,"h":0.142857,"ar":1.17355},"orig_098":{"s":"btc2_orig","x":0.010547,"y":0.142857,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_100":{"s":"btc2_orig","x":0.260547,"y":0.142857,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_074":{"s":"btc2_orig","x":0.510547,"y":0.142857,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_081":{"s":"btc2_orig","x":0.760547,"y":0.142857,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_103":{"s":"btc2_orig","x":0.010547,"y":0.285714,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_121":{"s":"btc2_orig","x":0.25,"y":0.295159,"w":0.25,"h":0.123967,"ar":1.52381},"orig_075":{"s":"btc2_orig","x":0.510547,"y":0.285714,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_006":{"s":"btc2_orig","x":0.75,"y":0.313164,"w":0.25,"h":0.087662,"ar":2.15488},"orig_007":{"s":"btc2_orig","x":0.074219,"y":0.428571,"w":0.101562,"h":0.142857,"ar":0.53719},"orig_008":{"s":"btc2_orig","x":0.324219,"y":0.428571,"w":0.101562,"h":0.142857,"ar":0.53719},"orig_104":{"s":"btc2_orig","x":0.5,"y":0.434475,"w":0.25,"h":0.130756,"ar":1.4447},"orig_082":{"s":"btc2_orig","x":0.75,"y":0.462515,"w":0.25,"h":0.07497,"ar":2.51969},"orig_133":{"s":"btc2_orig","x":0.071484,"y":0.571429,"w":0.107031,"h":0.142857,"ar":0.56612},"orig_123":{"s":"btc2_orig","x":0.321484,"y":0.571429,"w":0.107031,"h":0.142857,"ar":0.56612},"orig_009":{"s":"btc2_orig","x":0.5,"y":0.60183,"w":0.25,"h":0.082054,"ar":2.30216},"orig_125":{"s":"btc2_orig","x":0.822656,"y":0.571429,"w":0.104688,"h":0.142857,"ar":0.55372},"orig_088":{"s":"btc2_orig","x":0.0,"y":0.744687,"w":0.25,"h":0.082054,"ar":2.30216},"orig_062":{"s":"btc2_orig","x":0.25,"y":0.735242,"w":0.25,"h":0.100945,"ar":1.87135},"orig_035":{"s":"btc2_orig","x":0.5,"y":0.749115,"w":0.25,"h":0.0732,"ar":2.58065},"orig_064":{"s":"btc2_orig","x":0.824219,"y":0.714286,"w":0.101562,"h":0.142857,"ar":0.53719},"orig_047":{"s":"btc2_orig","x":0.021875,"y":0.857143,"w":0.205859,"h":0.142857,"ar":1.08884},"now_055":{"s":"btc2_now","x":0.0,"y":0.0,"w":0.249609,"h":0.142857,"ar":1.67277},"now_119":{"s":"btc2_now","x":0.25,"y":0.0,"w":0.249609,"h":0.142857,"ar":1.67277},"now_076":{"s":"btc2_now","x":0.5,"y":0.0,"w":0.249609,"h":0.142857,"ar":1.67277},"now_072":{"s":"btc2_now","x":0.75,"y":0.0,"w":0.249609,"h":0.142857,"ar":1.67277},"now_098":{"s":"btc2_now","x":0.0,"y":0.142857,"w":0.249609,"h":0.142857,"ar":1.67277},"now_100":{"s":"btc2_now","x":0.25,"y":0.142857,"w":0.249609,"h":0.142857,"ar":1.67277},"now_074":{"s":"btc2_now","x":0.5,"y":0.142857,"w":0.249609,"h":0.142857,"ar":1.67277},"now_081":{"s":"btc2_now","x":0.75,"y":0.142857,"w":0.249609,"h":0.142857,"ar":1.67277},"now_103":{"s":"btc2_now","x":0.0,"y":0.285714,"w":0.249609,"h":0.142857,"ar":1.67277},"now_121":{"s":"btc2_now","x":0.25,"y":0.285714,"w":0.249609,"h":0.142857,"ar":1.67277},"now_075":{"s":"btc2_now","x":0.5,"y":0.285714,"w":0.249609,"h":0.142857,"ar":1.67277},"now_006":{"s":"btc2_now","x":0.75,"y":0.285714,"w":0.249609,"h":0.142857,"ar":1.67277},"now_007":{"s":"btc2_now","x":0.0,"y":0.428571,"w":0.249609,"h":0.142857,"ar":1.67277},"now_008":{"s":"btc2_now","x":0.25,"y":0.428571,"w":0.249609,"h":0.142857,"ar":1.67277},"now_104":{"s":"btc2_now","x":0.5,"y":0.428571,"w":0.249609,"h":0.142857,"ar":1.67277},"now_082":{"s":"btc2_now","x":0.75,"y":0.428571,"w":0.249609,"h":0.142857,"ar":1.67277},"now_133":{"s":"btc2_now","x":0.0,"y":0.571429,"w":0.249609,"h":0.142857,"ar":1.67277},"now_123":{"s":"btc2_now","x":0.25,"y":0.571429,"w":0.249609,"h":0.142857,"ar":1.67277},"now_009":{"s":"btc2_now","x":0.5,"y":0.571429,"w":0.249609,"h":0.142857,"ar":1.67277},"now_125":{"s":"btc2_now","x":0.75,"y":0.571429,"w":0.249609,"h":0.142857,"ar":1.67277},"now_088":{"s":"btc2_now","x":0.0,"y":0.714286,"w":0.249609,"h":0.142857,"ar":1.67277},"now_062":{"s":"btc2_now","x":0.25,"y":0.714286,"w":0.249609,"h":0.142857,"ar":1.67277},"now_035":{"s":"btc2_now","x":0.5,"y":0.714286,"w":0.249609,"h":0.142857,"ar":1.67277},"now_064":{"s":"btc2_now","x":0.75,"y":0.714286,"w":0.249609,"h":0.142857,"ar":1.67277},"now_047":{"s":"btc2_now","x":0.0,"y":0.857143,"w":0.249609,"h":0.142857,"ar":1.67277},"thumb_055":{"s":"btc2_th","x":0.01,"y":0.0,"w":0.22875,"h":0.142857,"ar":1.21192},"thumb_119":{"s":"btc2_th","x":0.2675,"y":0.0,"w":0.215,"h":0.142857,"ar":1.13907},"thumb_076":{"s":"btc2_th","x":0.51125,"y":0.0,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_072":{"s":"btc2_th","x":0.76375,"y":0.0,"w":0.22125,"h":0.142857,"ar":1.17219},"thumb_098":{"s":"btc2_th","x":0.01125,"y":0.142857,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_100":{"s":"btc2_th","x":0.26125,"y":0.142857,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_074":{"s":"btc2_th","x":0.51125,"y":0.142857,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_081":{"s":"btc2_th","x":0.76125,"y":0.142857,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_103":{"s":"btc2_th","x":0.01125,"y":0.285714,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_121":{"s":"btc2_th","x":0.25,"y":0.295175,"w":0.25,"h":0.123936,"ar":1.52672},"thumb_075":{"s":"btc2_th","x":0.51125,"y":0.285714,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_006":{"s":"btc2_th","x":0.75,"y":0.31315,"w":0.25,"h":0.087039,"ar":2.17391},"thumb_007":{"s":"btc2_th","x":0.07375,"y":0.428571,"w":0.10125,"h":0.142857,"ar":0.53642},"thumb_008":{"s":"btc2_th","x":0.32375,"y":0.428571,"w":0.10125,"h":0.142857,"ar":0.53642},"thumb_104":{"s":"btc2_th","x":0.5,"y":0.434248,"w":0.25,"h":0.130558,"ar":1.44928},"thumb_082":{"s":"btc2_th","x":0.75,"y":0.46263,"w":0.25,"h":0.07474,"ar":2.53165},"thumb_133":{"s":"btc2_th","x":0.07125,"y":0.571429,"w":0.10625,"h":0.142857,"ar":0.56291},"thumb_123":{"s":"btc2_th","x":0.32125,"y":0.571429,"w":0.10625,"h":0.142857,"ar":0.56291},"thumb_009":{"s":"btc2_th","x":0.5,"y":0.601703,"w":0.25,"h":0.082308,"ar":2.29885},"thumb_125":{"s":"btc2_th","x":0.8225,"y":0.571429,"w":0.10375,"h":0.142857,"ar":0.54967},"thumb_088":{"s":"btc2_th","x":0.0,"y":0.74456,"w":0.25,"h":0.082308,"ar":2.29885},"thumb_062":{"s":"btc2_th","x":0.25,"y":0.735099,"w":0.25,"h":0.100284,"ar":1.88679},"thumb_035":{"s":"btc2_th","x":0.5,"y":0.74929,"w":0.25,"h":0.072848,"ar":2.5974},"thumb_064":{"s":"btc2_th","x":0.82375,"y":0.714286,"w":0.10125,"h":0.142857,"ar":0.53642},"thumb_047":{"s":"btc2_th","x":0.0225,"y":0.857143,"w":0.205,"h":0.142857,"ar":1.08609}};

const SHEETS: Record<string, string> = {
  "btc2_now": "../assets/f49956eda3b84dab451c6d9f.webp",
  "btc2_orig": "../assets/6586e7c7f808cde2e8ebad80.webp",
  "btc2_th": "../assets/7e19033983bbf8446a03a485.jpg",
};

function ChartImg({ name, alt, mode, boxH }: { name: string; alt: string; mode: "cover" | "contain"; boxH?: number }) {
  const m = SPRITES[name];
  if (!m) return null;
  const ar = m.ar;
  const inner = (
    <div style={{ position: "absolute", width: (100 / m.w) + "%", left: (-m.x / m.w * 100) + "%", top: (-m.y / m.h * 100) + "%" }}>
      <Image src={SHEETS[m.s]} alt={alt} width="100%" />
    </div>
  );
  if (mode === "contain") {
    return <div style={{ position: "relative", width: "100%", aspectRatio: String(ar), overflow: "hidden", background: "#ffffff" }}>{inner}</div>;
  }
  const H = boxH ?? 70;
  return (
    <div style={{ position: "relative", width: "100%", height: H, overflow: "hidden", background: "#ffffff" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative", width: "100%", aspectRatio: String(ar), overflow: "hidden", flex: "0 0 auto" }}>{inner}</div>
      </div>
    </div>
  );
}

const DATA: Card[] = [{"num":"055","group":"older","title":"BITCOIN (mingguan) - Weekly 200MA direbut kembali","wib":"2026-07-19T04:19","wibLabel":"19 Jul 2026, 04:19 WIB","analisa":"DMI, MACD, falling wedge","details":[["Data","DI- membuat lower high dan DI+ higher low (bullish divergence), MACD higher low, weekly 200MA direbut kembali, dan backtest breakout falling wedge"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2078590427456741476","orig":"Bitcoin Weekly Update /  / • DI- Lower High, red line at top panel (Bullish Divergence)   / • DI+ Higher Low, green line at top panel (Bullish Divergence)   / • MACD Higher Low (Bullish)   / • Reclamation of weekly 200MA (Bullish)   / • Backtest to breakout of falling wedge (Bullish)","asset":"BTC","tf":"Mingguan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_055","now":{"img":"now_055","label":"BTC/USD (Yahoo Finance)","postClose":"64.691","postDate":"19 Jul 26","last":"47.101","lastDate":"23 Des 26","chg":-27.19,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"119","group":"older","title":"Bitcoin (Daily) - Kembali di atas MA50, potensi inverse H&S","wib":"2026-07-15T21:32","wibLabel":"15 Jul 2026, 21:32 WIB","analisa":"Harga kembali di atas MA50 (bullish), DI- ditolak dari ADX (bullish), inverse H&S (berpotensi bullish), sentimen buruk (contrarian bullish), MACD akan memotong garis tengah (bullish). Bila menembus rail merah/hijau atas (sekitar 67K), lebih bullish.","details":[["Data","Last 65.185,66; EMA(20) 63.278,14; MA(50) 64.130,45; MA(200) 73.525,22. ADX 23,47; +DI 16,55; -DI 21,64. Range 62K-67K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2077400909579972855","orig":"Bitcoin Update /  / • Price back over 50MA (bullish) / • Di- rejected off ADX (bullish) / • Inverse H&S (potentially bullish) / • Sentiment sour  (contrarian bullish) / • MACD to cross center line (bullish)  / • Get over top red/green rail, more bullish /  / PS-how about that KOSPI call! 📞","asset":"BTC","tf":"Harian","bias":"Bullish","status":"kena target","img":"orig_119","now":{"img":"now_119","label":"BTC/USD (Yahoo Finance)","postClose":"64.712","postDate":"15 Jul 26","last":"47.101","lastDate":"23 Des 26","chg":-27.22,"hi":"87.364","lo":"40.864","events":[{"what":"target","level":"67.000","hit":"19 Agu 26","dir":"naik","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"67.000","label":"Rail atas ~67K","role":"R"},{"v":"62.000","label":"Batas bawah range ~62K","role":"S"}]},{"num":"076","group":"older","title":"Bitcoin (Weekly) - Countertrend rally: DI- cross kembali di bawah ADX, bullish engulfing di MA200","wib":"2026-07-09T22:42","wibLabel":"09 Jul 2026, 22:42 WIB","analisa":"Penulis tetap menilai countertrend rally sedang dimuat untuk Bitcoin karena DI- kembali memotong ke bawah ADX (merah di bawah hitam, panel atas); kejadian terakhir mengirim Bitcoin dari 63K ke 82K. Harga juga merebut kembali MA200 mingguan setelah bullish engulfing. Rally ini hanya countertrend dalam bear market, bukan dasar sesungguhnya, karena siklus Hurst baru bottom akhir tahun.","details":[["Data","Last 63.063,47; EMA(20) 71.073,43; MA(50) 87.492,77; MA(200) 62.871,07. ADX 30,51; +DI 12,74; -DI 28,64. Invalidasi: kehilangan low Juni 57,8K atau close beberapa candle mingguan di bawah MA200 mingguan."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2075244235817726325","orig":"Bitcoin - Weekly /  / I stand by prior statement that a countertrend rally is loading for Bitcoin. The TA behind the call is due to the Di- crossing back under the ADX (red under black, see top of chart). The last such occurrence sent Bitcoin from 63K to 82K.  /  / One other technical feature is the reclamation of the weekly 200MA after printing a bullish engulfing candle from the prior weeks close.  /  / Any rally would be a COUNTERTREND rally in an ongoing Bear market, and not THE low. I can validate that statement based on the Hurst cycle that doesn't bottom until later this year. (FWIW, all sine lines and hurst cycles have called each and every Bitcoin top and bottom. Not conjecture, fact. I have placed that chart here on many occasions but will spare you the repetitiveness).  /  / The invalidation to a near term Bitcoin rally is simple:  /  / 1) Lose the June low at 57.8K or  / 2) close a couple weekly candles BELOW the weekly 200MA /  / Should either occur, then my thesis is wrong and we go lower, considerably lower.  /  / For now, I am willing to state for the record I think it is higher first, lower later. /  / I would also like to add that my TA partner in charting, @TonySeverinoCMT has laid out a similar thesis based on a potential Double Zig-Zag (W-X-Y) that has the potential to have Bitcoin see an \"8- handle\" before its resumption to lower levels. That is all for now... /  / Have a terrific Thursday!","asset":"BTC","tf":"Mingguan","bias":"Bullish","status":"invalidasi","img":"orig_076","now":{"img":"now_076","label":"BTC/USD (Yahoo Finance)","postClose":"63.193","postDate":"9 Jul 26","last":"47.101","lastDate":"23 Des 26","chg":-25.47,"hi":"87.364","lo":"40.864","events":[{"what":"invalid","level":"57.800","hit":"20 Nov 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"57.800","label":"Invalidasi 57,8K","role":"I"},{"v":"62.871","label":"MA200 mingguan","role":"S"}]},{"num":"072","group":"older","title":"Bitcoin (Daily) - Bullish divergence RSI, short term bullish","wib":"2026-07-07T04:20","wibLabel":"07 Jul 2026, 04:20 WIB","analisa":"Bullish divergence pada RSI harian, MACD bull cross (masih di bawah garis 0), harga di atas MA20 (hijau) dan di bawah MA50. Jangka pendek bullish, tapi dasar yang bertahan diperkirakan baru terbentuk sekitar Oktober.","details":[["Data","Last 64.299,84; EMA(20) 62.535,09; MA(50) 66.499,89. Resistance mingguan MA20 di 71,2K (tidak ditampilkan). Garis horizontal di chart sekitar 74.000, 64.000 dan 62.000."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2074241986798698680","orig":"Bitcoin /  / • Daily Bull Div (Daily RSI)   / • MACD Bull Cross (still under 0-line)   / • Over 20MA (green line), under 50MA   / • Resistance: Not shown, but it's the weekly 20MA (71.2K) /  / Translation: Short term bullish. Longer term, a durable low doesn’t come into play until October.","asset":"BTC","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_072","now":{"img":"now_072","label":"BTC/USD (Yahoo Finance)","postClose":"63.297","postDate":"7 Jul 26","last":"47.101","lastDate":"23 Des 26","chg":-25.59,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"71.200","label":"Resistance MA20 mingguan 71,2K","role":"R"}]},{"num":"098","group":"older","title":"Bitcoin (Weekly) - Candle mingguan close di bawah MA200, retrace Fib","wib":"2026-06-29T07:46","wibLabel":"29 Jun 2026, 07:46 WIB","analisa":"Candle mingguan Bitcoin close di bawah MA200 mingguan. Terlepas dari kemungkinan bounce, chart ini dinilai \"sick\". Chart memuat retracement/zigzag Fibonacci (label 0,62; 0,565; 1,326; 2,801; 1,317; 3,006; 0,171; 1,135).","details":[["Data","Last 59.258,02; MA(50) 88.534,29; MA(200) 62.642,21. Low 58.915,12. ADX 29,88; +DI 13,16; -DI 31,10."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2071394784875253935","orig":"⚠️Bitcoin weekly candle closes below its weekly 200MA…⚠️  /  / Bounces notwithstanding, this is a sick chart… 🤒","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_098","now":{"img":"now_098","label":"BTC/USD (Yahoo Finance)","postClose":"60.138","postDate":"29 Jun 26","last":"47.101","lastDate":"23 Des 26","chg":-21.68,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"62.642","label":"MA200 mingguan","role":"S"}]},{"num":"100","group":"older","title":"Bitcoin (Daily) - Di bawah semua MA, DMI/ADX bearish","wib":"2026-06-24T21:25","wibLabel":"24 Jun 2026, 21:25 WIB","analisa":"Tidak ada yang bullish pada Bitcoin sejak panggilan puncak di 126K. Analisis siklus menunjukkan dasar yang bertahan sekitar kuartal keempat. Bitcoin berada di bawah semua MA, indikator DMI/ADX tetap bearish (atas chart), dan harga di bawah awan Ichimoku.","details":[["Data","Last 60.907,88; EMA(20) 64.650,39; MA(50) 71.073,78; Ichimoku 65.281,31 / 70.972,82. ADX 34,08; +DI 16,35; -DI 29,80."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2069789126291804583","orig":"BITCOIN - Daily /  / There has been nothing bullish about Bitcoin since our top call at 126K. Cycle analysis suggests a durable low sometime in the fourth quarter. /  / Traders should be mindful that Bitcoin is under all MAs. The DMI/ADX indicator remains bearish (top of chart), and the","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_100","now":{"img":"now_100","label":"BTC/USD (Yahoo Finance)","postClose":"60.995","postDate":"24 Jun 26","last":"47.101","lastDate":"23 Des 26","chg":-22.78,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"074","group":"older","title":"Bitcoin (Weekly) - DI- mengancam cross di atas ADX, harga di bawah semua MA kunci","wib":"2026-06-02T20:04","wibLabel":"02 Jun 2026, 20:04 WIB","analisa":"Bitcoin mengancam DI- cross di atas garis ADX (panel atas). Ini terjadi saat harga diperdagangkan di bawah semua MA kunci (EMA20, MA200). Support di $65K lalu $60K; kehilangan $60K bisa mendorong Bitcoin ke area 49K-52K.","details":[["Data","Last 68.951,27; EMA(20) 76.896,27; MA(200) 92.774,41. ADX 25,74; +DI 15,65; -DI 25,67. Support $65K & $60K; target turun 49K-52K bila $60K hilang."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2061796125955272723","orig":"One. Sick. Chart. 🤒  /  / Bitcoin is now threatening a Di- cross over the ADX line (white line at top).  /  / This is happening as price trades below all key MA’s.  /  / Support = $65K & $60K, respectively.  /  / A loss of the latter could send Bitcoin barreling into towards the 49K-52K area.","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_074","now":{"img":"now_074","label":"BTC/USD (Yahoo Finance)","postClose":"66.704","postDate":"2 Jun 26","last":"47.101","lastDate":"23 Des 26","chg":-29.39,"hi":"87.364","lo":"40.864","events":[{"what":"target","level":"49.000","hit":"4 Des 26","dir":"turun","weekly":false},{"what":"target","level":"52.000","hit":"3 Des 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"65.000","label":"Support 65K","role":"S"},{"v":"60.000","label":"Support 60K","role":"S"},{"v":"49.000","label":"Target turun 49K","role":"T"},{"v":"52.000","label":"Target turun 52K","role":"T"}]},{"num":"081","group":"older","title":"Bitcoin (Daily) - Support MA50, resistance MA200","wib":"2026-05-22T22:02","wibLabel":"22 Mei 2026, 22:02 WIB","analisa":"\"Crypto bros\" telah pergi. Support = MA50 (garis biru), resistance = MA200 (garis merah). Sirene peringatan berbunyi karena MACD mendekati garis tengah dan mengancam cross. Dana panas crypto dinilai beralih ke saham space dan semikonduktor.","details":[["Data","Last 76.702,76; EMA(20) 78.231,55; MA(50) 76.412,90; MA(200) 80.799,29. ADX 19,96; +DI 17,77; -DI 16,06."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2057839601834700987","orig":"\"Crypto bros\" have left the building... /  / Support = 50MA (blue line) / Resistance = 200MA (red line) /  / Warning sirens are flashing though.. /  / MACD is near the center line & threatening a cross.  /  / All I can gather is that crypto's once hot money is chasing space names and semis.","asset":"BTC","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_081","now":{"img":"now_081","label":"BTC/USD (Yahoo Finance)","postClose":"75.488","postDate":"22 Mei 26","last":"47.101","lastDate":"23 Des 26","chg":-37.61,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"76.413","label":"Support MA50","role":"S"},{"v":"80.799","label":"Resistance MA200","role":"R"}]},{"num":"103","group":"older","title":"Bitcoin (Daily) - Menguji MA200: breakout ke $87K-$90K atau gagal dan kembali ke $60K","wib":"2026-05-12T23:47","wibLabel":"12 Mei 2026, 23:47 WIB","analisa":"Chart yang mudah dibaca. Nasib Bitcoin sederhana: bila menembus garis merah (MA200), bergerak ke $87K-$90K. Bila gagal di sini, retest MA yang lebih kecil; bila kehilangan itu juga, kembali ke $60K dalam waktu singkat. MACD terlihat mencurigakan.","details":[["Data","Last 80.366,48; EMA(20) 79.026,62; MA(50) 74.386,72; MA(200) 82.438,94. RSI 58,93. Target naik $87K-$90K; target turun $60K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2054241982516453702","orig":"Bitcoin-Daily  /  / If there were an easy chart to read, it’s this one.  /  / Bitcoins fate is simple, break the red line (200MA), it moves to $87K-$90K.  /  / If it fails here, it retests the smaller MA’s. If it loses those, we revisit $60K in short order.  /  / NOTE: The MACD looks suspect  /  / Have a great day… 😊","asset":"BTC","tf":"Harian","bias":"Netral","status":"kena target","img":"orig_103","now":{"img":"now_103","label":"BTC/USD (Yahoo Finance)","postClose":"80.477","postDate":"12 Mei 26","last":"47.101","lastDate":"23 Des 26","chg":-41.47,"hi":"87.364","lo":"40.864","events":[{"what":"target","level":"87.000","hit":"21 Sep 26","dir":"naik","weekly":false},{"what":"target","level":"60.000","hit":"5 Jun 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"82.439","label":"MA200","role":"R"},{"v":"87.000","label":"Target naik 87K","role":"T"},{"v":"90.000","label":"Target naik 90K","role":"T"},{"v":"60.000","label":"Target turun 60K","role":"T"}]},{"num":"121","group":"older","title":"Bitcoin (Daily) - Menuju MA200, level kunci 83.340","wib":"2026-05-06T03:25","wibLabel":"06 Mei 2026, 03:25 WIB","analisa":"Bitcoin tampak akan bertemu garis kuning kecil: MA200 semakin dekat. 83.340 adalah level yang harus ditembus.","details":[["Data","Last 81.273,81; SMAVG(50) 72.940,16; SMAVG(100) 72.067,11; SMAVG(200) 83.440,05. High 97.922,39 (14 Jan 2026); low 60.033,01 (6 Feb 2026). Level 83.340."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2051760152559178168","orig":"Bitcoin Daily /  / Bitcoin looks like it has a date with a little yellow line… 200MA coming in hot.  /  / 83340 is the level to best.  /  / Maybe “Crypto Bros” can make a deal with the “Semi Bros” and come to some kind of formal agreement to share the love. 💕","asset":"BTC","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_121","now":{"img":"now_121","label":"BTC/USD (Yahoo Finance)","postClose":"81.428","postDate":"6 Mei 26","last":"47.101","lastDate":"23 Des 26","chg":-42.16,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"83.340","label":"Level 83.340","role":"R"}]},{"num":"075","group":"older","title":"Bitcoin (Weekly) - $76K & 21SMA sebagai resistance, harga terjebak di P-SAR","wib":"2026-04-20T05:17","wibLabel":"20 Apr 2026, 05:17 WIB","analisa":"$76K dan 21SMA mingguan (garis hijau) adalah resistance (sampai tertembus). Ada wick di atas $76K, tetapi 21SMA mingguan menahan harga. Harga masih tertanam di shading P-SAR merah, yang disebut penulis sebagai quicksand bagi harga.","details":[["Data","Last 73.881,13; MA(21) 78.275,09; MA(50) 96.803,18; SAR(0.02,0.2) 84.952,80. Resistance $76K / 21SMA sekitar 78,3K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2045990180641767844","orig":"Bitcoin Weekly /  / One last chart for $BTC Traders  / 👇  / $76K & 21SMA (green line) = Resistance (until it’s not)  /  / While we had a wick above $76K, the Weekly 21SMA has contained price. Lastly, price remains embedded in the P-SAR (red shading). This is quicksand for price.","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_075","now":{"img":"now_075","label":"BTC/USD (Yahoo Finance)","postClose":"75.873","postDate":"20 Apr 26","last":"47.101","lastDate":"23 Des 26","chg":-37.92,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"76.000","label":"Resistance 76K","role":"R"},{"v":"78.275","label":"Resistance 21SMA ~78,3K","role":"R"}]},{"num":"006","group":"older","title":"BITCOIN (BTC/USD, 1 hari) - POC & Golden Ratio","wib":"2026-02-16T01:17","wibLabel":"16 Feb 2026, 01:17 WIB","analisa":"Fibonacci, Point of Control volume, skenario bull/bear","details":[["Harga saat chart dibuat","77.792,14"],["POC","96.438,05 (\"Most Important Line on Price Chart = POC\")"],["Fibonacci","1 = 126.946,16 | 0,786 = 116.216,40 | 0,618 = 108.578,00 | 0,5 = 103.713,06 | 0,382 = 97.848,07 | 0,236 = 91.480,00 | 0 = 78.480,00"],["Legenda","hijau = bull market berlanjut jika close di atas garis hijau; kuning = \"Extreme Fear turns to Greed at Golden Ratio\"; merah = gagal tembus berarti retrace standar dan bisa turun lagi"]],"nilai":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2023099341695783055","orig":"A Bitcoin chart shared with our community BEFORE the retrace. When you have a road map, it helps you profit instead of guess work & following clueless influencers that have been dead wrong on Bitcoin since the top. Don’t follow marketers, follow real analysis & win!  /  / 7th 🔑","asset":"BTC","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_006","now":{"img":"now_006","label":"BTC/USD (Yahoo Finance)","postClose":"68.843","postDate":"16 Feb 26","last":"47.101","lastDate":"23 Des 26","chg":-31.58,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"96.438","label":"POC","role":"R"}]},{"num":"007","group":"older","title":"BITCOIN (BTC/USD, 1 hari) - Hammer di pengukuran Fibonacci","wib":"2026-02-06T08:11","wibLabel":"06 Feb 2026, 08:11 WIB","analisa":"Fibonacci retracement, candle hammer","details":[["Harga saat chart dibuat","63.981,93"],["Fibonacci","0 = 98.050,16 | 0,236 = 88.088,36 | 0,382 = 82.439,08 | 0,5 = 78.139,07 | 0,618 = 74.063,35 | 0,786 = 68.624,70 | 1 = 62.271,34 (dilingkari di dasar)"],["Teks postingan","\"Bitcoin low = $60,001 ... next support = 60K ... Hammer candle forming at key fib measurement\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2019579785907957793","orig":"Bitcoin low = $60,001 (read post BEFORE it occurred. And I quote, losing support zone, next support = 60K) /  / Then I tell folks we’d bounce here. Well…. / 👇  / • Hammer candle forming at key fib measurement   /  / Consider joining us at 7th🔑 & KNOW where the turns are BEFORE the crowd!","asset":"BTC","tf":"Harian","bias":"Netral","status":"kena target","img":"orig_007","now":{"img":"now_007","label":"BTC/USD (Yahoo Finance)","postClose":"70.555","postDate":"6 Feb 26","last":"47.101","lastDate":"23 Des 26","chg":-33.24,"hi":"87.364","lo":"40.864","events":[{"what":"target","level":"60.000","hit":"5 Jun 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"60.000","label":"Support berikutnya 60K","role":"S"},{"v":"62.271","label":"Fib 1","role":"S"}]},{"num":"008","group":"older","title":"BITCOIN (BTC/USD, 1 minggu) - Reaksi di ekstensi Fibonacci ABC","wib":"2026-02-06T04:01","wibLabel":"06 Feb 2026, 04:01 WIB","analisa":"pola ABC, ekstensi Fibonacci","details":[["Harga saat chart dibuat","63.680,62"],["Fibonacci","0 = 97.757,51 | 0,236 = 87.893,19 | 0,382 = 82.295,67 | 0,5 = 78.033,22 | 0,618 = 73.991,53 | 0,786 = 68.595,80 | 1 = 62.288,64 (target di dasar)"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2019516656398340225","orig":"Bitcoin  /  / Reaction precisely on the fib extension measurement 📏","asset":"BTC","tf":"Mingguan","bias":"Netral","status":"kena target","img":"orig_008","now":{"img":"now_008","label":"BTC/USD (Yahoo Finance)","postClose":"70.555","postDate":"6 Feb 26","last":"47.101","lastDate":"23 Des 26","chg":-33.24,"hi":"87.364","lo":"40.864","events":[{"what":"target","level":"62.289","hit":"4 Jun 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"62.289","label":"Target Fib 1","role":"T"}]},{"num":"104","group":"older","title":"Bitcoin - MA100 jebol, MA200 berikutnya","wib":"2026-02-05T23:17","wibLabel":"05 Feb 2026, 23:17 WIB","analisa":"MA100 (ungu) sudah ditinggalkan dan harga menembusnya ke bawah; MA200 (putih) berikutnya. Di bear market sebelumnya, Bitcoin turun ke MA200 lalu diperdagangkan di bawah MA200 selama berminggu-minggu sebelum bottoming. Namun, bila pasar tradisional masuk secular bear, kali ini mungkin berbeda. Sumber: LSEG.","details":[["Data","Harga 70.698,80; MA100 87.319,28; MA200 58.059,69."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2019445252273152318","orig":"Bitcoin - MA’s  /  / • 100MA Bye bye 👋  / • 200MA incoming  /  / In prior bear markets, Bitcoin went to its 200MA & then went on to trade below its 200MA for weeks before bottoming. /  / However, if traditional markets slip into a secular bear, this time might be different.  /  / Source: LSEG","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_104","now":{"img":"now_104","label":"BTC/USD (Yahoo Finance)","postClose":"62.702","postDate":"5 Feb 26","last":"47.101","lastDate":"23 Des 26","chg":-24.88,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"58.060","label":"MA200","role":"S"}]},{"num":"082","group":"older","title":"Bitcoin (Monthly) - Siklus Hurst/sine line, cycle top 2013-2025","wib":"2026-02-04T09:17","wibLabel":"04 Feb 2026, 09:17 WIB","analisa":"Panggilan puncak BTC yang diprediksi Mei 2025 lewat analisis siklus. Garis sine/siklus Hurst sebagai panduan, oscillator sebagai konfirmasi. Chart menandai cycle top 2013, 2017, 2021, dan 2025 dengan panah turun setelahnya dan cycle low di garis merah bawah.","details":[["Data","BTCUSD 102.758,89 (bulanan, -498,23 / -0,48%). Puncak siklus ditandai 2013, 2017, 2021, 2025; dasar siklus berikutnya diproyeksikan sekitar 2026-2027."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2018871437029703828","orig":"BTC top call predicted in May 25’ via cycle analysis. 🧐  /  / Sine Line/Hurst Cycles are there to guide, Oscillators to confirm. Cycles are a part of life & markets. Heed them & you’ll win more & lose less. /  / A revised chart was later released Oct. 25’ to our 7th key members showing","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_082","now":{"img":"now_082","label":"BTC/USD (Yahoo Finance)","postClose":"73.020","postDate":"4 Feb 26","last":"47.101","lastDate":"23 Des 26","chg":-35.5,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"133","group":"older","title":"Bitcoin (6-Week) - Tiga kondisi bearish selaras: di bawah P-SAR, MACD bear cross, divergensi RSI","wib":"2026-01-25T07:46","wibLabel":"25 Jan 2026, 07:46 WIB","analisa":"Terakhir kali 3 kondisi ini selaras di chart 6-minggu, BTC turun 60%. BTC < P-SAR, MACD bear cross, dan divergensi bearish RSI. Ketiganya hadir sekarang.","details":[["Data","BTC/USD 89.225,0 (-2,44%). Sinyal sebelumnya 18 Jun 2018 dan 28 Mar 2022."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2015224846041367018","orig":"One more for the weekend warriors!  /  / The last time these 3 conditions were aligned on the 6-week chart, $BTC dropped 60%. /  / • BTC < P-SAR  / • MACD 🐻 Cross / • RSI Bearish Div  /  / ‼️ALL 3 ARE PRESENT NOW‼️  /  / Stay vigilant! And quit listening to influencers who keep losing you money!","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_133","now":{"img":"now_133","label":"BTC/USD (Yahoo Finance)","postClose":"86.572","postDate":"25 Jan 26","last":"47.101","lastDate":"23 Des 26","chg":-45.59,"hi":"90.439","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"123","group":"older","title":"Bitcoin (Monthly) - Stochastic bulanan di bawah 20 = bear market, breakdown trendline 10 tahun","wib":"2026-01-25T06:51","wibLabel":"25 Jan 2026, 06:51 WIB","analisa":"Stochastic harus dipakai dalam konteks. Stochastic BULANAN menunjukkan Bitcoin TIDAK berada dalam bull market. Saat Stochastic bulanan turun di bawah 20, Anda berada di bear market. Chart menandai bear market sebelumnya dan breakdown trendline 10 tahun (\"Whoops\").","details":[["Data","BTC/USD 89.175,8 (-0,36%). Stochastic bulanan 13,90 / 10,08."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2015210856959639820","orig":"When influencers share a Stochastic, make sure it’s used in context. The MONTHLY Stochastic suggests Bitcoin is NOT in a bull market.  /  / Any using cherry picked indicators aren’t technicians, they’re engagement farmers. When the MONTHLY Stoch goes sub 20, you’re in a Bear. Period.","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_123","now":{"img":"now_123","label":"BTC/USD (Yahoo Finance)","postClose":"86.572","postDate":"25 Jan 26","last":"47.101","lastDate":"23 Des 26","chg":-45.59,"hi":"90.439","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"009","group":"older","title":"BITCOIN (BTC/USD, 1 hari) - Top Call di Log Growth Arc","wib":"2026-01-22T00:06","wibLabel":"22 Jan 2026, 00:06 WIB","analisa":"Log Growth Arc, sine line, potensi H&S besar","details":[["Harga saat chart dibuat","87.739,28"],["Data","1 = 126.848,47 di puncak \"Top Call\" | 0,382 = 98.110,49 | 0,236 = 91.321,26 (level lain tertutup lengkung). Zona \"Bull/Bear Zone\" sekitar 74.500-80.500."],["Teks postingan","zona Bull/Bear berfungsi sebagai neckline; tembus ke bawah mengukuhkan tren bearish; harga ditolak di 0,382"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2014021904156221726","orig":"Bitcoin Daily  /  / • Top call made at 7th Key at the tag of the Log Growth Arc that coincided with a Sine line top. /  / • Potential larger H&S in play, Bull/Bear Supply zone acting as the neckline (a move below cements the Bearish trend) /  / • Rejection of the .382 /  / • Stay vigilant","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_009","now":{"img":"now_009","label":"BTC/USD (Yahoo Finance)","postClose":"89.462","postDate":"22 Jan 26","last":"47.101","lastDate":"23 Des 26","chg":-47.35,"hi":"91.100","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"74.500","label":"Bull/Bear zone bawah ~74,5K","role":"S"},{"v":"80.500","label":"Bull/Bear zone atas ~80,5K","role":"R"}]},{"num":"125","group":"older","title":"Bitcoin Futures (2-Week) - RSI 2-minggu di bawah 50 = bear market","wib":"2026-01-18T05:57","wibLabel":"18 Jan 2026, 05:57 WIB","analisa":"Pengingat: RSI 2-minggu > 50 = bull; < 50 = bear. Terlepas dari bounce terbaru, RSI 2-minggu < 50. Bila kembali di atas 50 dan merebut tren, oke; sampai saat itu hindari influencer \"up only\".","details":[["Data","BTC CME Futures 91.290 (-0,13%). RSI 2-minggu di bawah 50 (zona merah)."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2012660600262819960","orig":"A friendly reminder… / 👇  / • When 2-week RSI > 50 = 🐂  /  / • When 2-week RSI < 50 = 🐻  /  / Regardless of the recent bounce, the 2-week RSI is < 50 /  / Should it get back over 50 & reclaim trend, ok. But until then, avoid “up only” influencers who lose you money! /  / Have a lovely day! 😊","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_125","now":{"img":"now_125","label":"Bitcoin Futures CME (Yahoo Finance)","postClose":"95.665","postDate":"16 Jan 26","last":"47.160","lastDate":"23 Des 26","chg":-50.7,"hi":"95.600","lo":"44.035","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"088","group":"older","title":"Bitcoin (Monthly) - Bear cross MACD bulanan & candle Desember di bawah trendline 10 tahun","wib":"2025-12-21T02:41","wibLabel":"21 Des 2025, 02:41 WIB","analisa":"Setiap bear cross MACD bulanan menghasilkan bear market untuk Bitcoin. Kali ini candle Desember tercetak DI BAWAH trendline 10 tahun Bitcoin. Terlepas dari retrace rally, 6 Oktober adalah THE top untuk Bitcoin.","details":[["Data","BTC/USD 88.200,1 (+94,9 / +0,11% di chart). Titik bear market ditandai 2018, 2022, dan 2025/26; \"Whoops\" menandai breakdown di bawah trendline 10 tahun."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2002464505901822101","orig":"BITCOIN /  / Every Monthly MACD Bear cross resulted in a Bear market for Bitcoin.  /  / Every. Single. One. /  / The greater issue this time?  / 👇 / The December candle is now printing BELOW Bitcoin’s decade long trend-line.   /  / Retrace rallies notwithstanding, Oct. 6th was THE top for Bitcoin.","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_088","now":{"img":"now_088","label":"BTC/USD (Yahoo Finance)","postClose":"88.622","postDate":"21 Des 25","last":"47.101","lastDate":"23 Des 26","chg":-46.85,"hi":"97.861","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"062","group":"older","title":"BITCOIN (harian) - 2021 vs 2025, channel","wib":"2025-12-16T08:35","wibLabel":"16 Des 2025, 08:35 WIB","analisa":"channel, Fibonacci retracement","details":[["Data","chart dari Vinny. Tidak ada pantulan sampai harga keluar dari channel, lalu Fibonacci retrace ditarik. Petunjuknya: 0,382 kemungkinan besar."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2000741470660083801","orig":"Bitcoin 2021 🆚 2025 /  / (From, Vinny) /  / His statement, “we don’t bounce until we get out of the channel. Then we will drag a Fibonacci retrace tool to determine where the retrace will go. Hint: the .382 seems likely) /  / Excellent work, Vinny! 👏 👏 👏","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_062","now":{"img":"now_062","label":"BTC/USD (Yahoo Finance)","postClose":"87.844","postDate":"16 Des 25","last":"47.101","lastDate":"23 Des 26","chg":-46.38,"hi":"97.861","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"035","group":"older","title":"BITCOIN (mingguan) - Cup & Handle terpenuhi","wib":"2025-12-01T10:14","wibLabel":"01 Des 2025, 10:14 WIB","analisa":"cup & handle, volume shelf","details":[["Data","target cup & handle tercapai. Support utama di area 80K dan puncak Maret 2024, bertepatan dengan volume shelf besar."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1995330631992307948","orig":"Linear Price target was relayed to our community months ago, but this Cup & Handle pattern has played out.  /  / For primary support look to the 80K area & also the March 2024 peak. This also coincides with a primary volume shelf.  /  / But quit listening to those who will get you rekt.","asset":"BTC","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_035","now":{"img":"now_035","label":"BTC/USD (Yahoo Finance)","postClose":"86.322","postDate":"1 Des 25","last":"47.101","lastDate":"23 Des 26","chg":-45.44,"hi":"97.861","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"80.000","label":"Support utama ~80K","role":"S"}]},{"num":"064","group":"older","title":"BITCOIN (bulanan) - Monthly MACD bear cross","wib":"2025-11-30T03:06","wibLabel":"30 Nov 2025, 03:06 WIB","analisa":"MACD bulanan, rising wedge","details":[["Data","monthly MACD akan bear cross. Bear cross bulanan terakhir terjadi setelah puncak 2021 di $69K, lalu BTC jatuh ke $15K."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1994860585192755352","orig":"Bitcoin -Monthly  /  / In one day this chart will print and it will reveal one of the most significant technical signals for Bitcoin.  /  / The Monthly MACD will print a Bear cross.  /  / The last Monthly Bear cross occurred immediately after the 2021 $69,000 cycle high. It then fell to $15K. A drop of over 70%.  /  / Oh, and a Bearish rising wedge has been decisively broken. Bounces notwithstanding, the top is in.  /  / Influencers telling you that Bitcoin is going to $250K are dead wrong!😑","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_064","now":{"img":"now_064","label":"BTC/USD (Yahoo Finance)","postClose":"90.394","postDate":"30 Nov 25","last":"47.101","lastDate":"23 Des 26","chg":-47.89,"hi":"97.861","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"047","group":"older","title":"BITCOIN (harian) - Resistance 117K & 121K","wib":"2025-10-14T22:08","wibLabel":"14 Okt 2025, 22:08 WIB","analisa":"POC volume shelf, Ichimoku cloud","details":[["Data","resistance jangka pendek 117K (POC volume shelf besar dan Ichimoku cloud), lalu area 121K. Support di low flash crash hari Jumat. Osilator timeframe besar masih lemah."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1978115580210151824","orig":"Bitcoin /  / 117K = Near term resistance, followed by the 121K area.  /  / 117K being the POC of the larger volume shelf & the Ichimoku cloud.  /  / Traders should note that the high time frame oscillators for Bitcoin remain weak. (Not shown) /  / Support = “Flash crash low” from Friday.","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_047","now":{"img":"now_047","label":"BTC/USD (Yahoo Finance)","postClose":"113.119","postDate":"14 Okt 25","last":"47.101","lastDate":"23 Des 26","chg":-58.36,"hi":"116.273","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"117.000","label":"Resistance 117K","role":"R"},{"v":"121.000","label":"Resistance 121K","role":"R"}]}];

const ASSETS = ["BTC"];
const TFS = ["Harian", "Mingguan", "Bulanan", "Kuartalan", "Lainnya"];
const NILAI = ["sangat tinggi", "tinggi", "sedang", "belum dinilai"];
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
                  <div style={{ fontSize: 12, color: "#64748b" }}>Status: tidak bisa dinilai. {now.note}</div>
                )}
                {now.offchart.length > 0 ? <div style={{ fontSize: 11.5, color: "#64748b" }}>Level di luar rentang chart: {now.offchart.join("; ")}.</div> : null}
              </div>
            ) : (
              <div style={{ borderRadius: 12, border: "1px dashed #cbd5e1", padding: 18, textAlign: "center", color: "#64748b", background: "#f8fafc", fontSize: 13 }}>
                Data harga tidak tersedia{c.num === "094" ? " (aset pada kuis TA tidak diketahui)" : c.num === "037" ? " (seri likuiditas tidak tersedia dari sumber gratis)" : ""}.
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
    <Page title="Bitcoin (bagian 2: lebih lama) | @JTheretohelp1" summary="Chart Bitcoin @JTheretohelp1, bagian 2 dari 2 (postingan lebih lama), lengkap dengan chart asli, chart versi harga sekarang, level kunci, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>ARSIP CHART · OKT 2025 – DES 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Bitcoin (bagian 2: lebih lama)</div>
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
            Catatan: bias dan nilai dashboard disimpulkan dari isi postingan dan catatan analisa. Postingan 032–064 serta cadangan C1–C3 tidak pernah diberi nilai, jadi ditandai "belum dinilai". Status dihitung hanya dari data harga: "kena target"/"invalidasi" bila level target atau invalidasi yang disebut postingan tersentuh setelah posting, "masih berjalan" bila belum, dan "tidak bisa dinilai" bila postingan tidak menyebut target/invalidasi berupa angka. Harga per 23 Des 2026 (saham/indeks AS: close 21 Des 2026).
          </div>
        </div>
      )}
    </Page>
  );
}
