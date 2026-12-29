import { Page, Image, useState, useMemo, useEffect, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_r15":{"s":"indeks_orig","x":0.0,"y":0.002583,"w":0.25,"h":0.119835,"ar":1.37931},"orig_011":{"s":"indeks_orig","x":0.25,"y":0.024019,"w":0.25,"h":0.076705,"ar":2.15488},"orig_013":{"s":"indeks_orig","x":0.5,"y":0.016787,"w":0.25,"h":0.091167,"ar":1.81303},"orig_016":{"s":"indeks_orig","x":0.824219,"y":0.0,"w":0.101562,"h":0.125,"ar":0.53719},"orig_017":{"s":"indeks_orig","x":0.0,"y":0.149277,"w":0.25,"h":0.076188,"ar":2.16949},"orig_023":{"s":"indeks_orig","x":0.25,"y":0.144628,"w":0.25,"h":0.085486,"ar":1.93353},"orig_024":{"s":"indeks_orig","x":0.5,"y":0.151601,"w":0.25,"h":0.071798,"ar":2.30216},"orig_032":{"s":"indeks_orig","x":0.75,"y":0.156508,"w":0.25,"h":0.061983,"ar":2.66667},"orig_033":{"s":"indeks_orig","x":0.0,"y":0.276601,"w":0.25,"h":0.071798,"ar":2.30216},"orig_038":{"s":"indeks_orig","x":0.25,"y":0.274793,"w":0.25,"h":0.075155,"ar":2.19931},"orig_044":{"s":"indeks_orig","x":0.567969,"y":0.25,"w":0.113672,"h":0.125,"ar":0.60124},"orig_053":{"s":"indeks_orig","x":0.75,"y":0.265754,"w":0.25,"h":0.093233,"ar":1.77285},"orig_058":{"s":"indeks_orig","x":0.074219,"y":0.375,"w":0.101562,"h":0.125,"ar":0.53719},"orig_066":{"s":"indeks_orig","x":0.25,"y":0.388688,"w":0.25,"h":0.097624,"ar":1.69312},"orig_069":{"s":"indeks_orig","x":0.510547,"y":0.375,"w":0.228906,"h":0.125,"ar":1.21074},"orig_073":{"s":"indeks_orig","x":0.760547,"y":0.375,"w":0.228906,"h":0.125,"ar":1.21074},"orig_077":{"s":"indeks_orig","x":0.0,"y":0.524277,"w":0.25,"h":0.076188,"ar":2.16949},"orig_083":{"s":"indeks_orig","x":0.260547,"y":0.5,"w":0.228906,"h":0.125,"ar":1.21074},"orig_084":{"s":"indeks_orig","x":0.5,"y":0.510847,"w":0.25,"h":0.103048,"ar":1.60401},"orig_085":{"s":"indeks_orig","x":0.753906,"y":0.5,"w":0.242188,"h":0.125,"ar":1.28099},"orig_086":{"s":"indeks_orig","x":0.030469,"y":0.625,"w":0.189062,"h":0.125,"ar":1.0},"orig_093":{"s":"indeks_orig","x":0.262109,"y":0.625,"w":0.225781,"h":0.125,"ar":1.19421},"orig_097":{"s":"indeks_orig","x":0.510547,"y":0.625,"w":0.228906,"h":0.125,"ar":1.21074},"orig_102":{"s":"indeks_orig","x":0.75,"y":0.62939,"w":0.25,"h":0.115961,"ar":1.42539},"orig_105":{"s":"indeks_orig","x":0.0,"y":0.776601,"w":0.25,"h":0.071798,"ar":2.30216},"orig_108":{"s":"indeks_orig","x":0.25,"y":0.762397,"w":0.25,"h":0.099948,"ar":1.65375},"orig_118":{"s":"indeks_orig","x":0.510547,"y":0.75,"w":0.228906,"h":0.125,"ar":1.21074},"orig_122":{"s":"indeks_orig","x":0.761328,"y":0.75,"w":0.227344,"h":0.124742,"ar":1.20497},"orig_126":{"s":"indeks_orig","x":0.0,"y":0.901601,"w":0.25,"h":0.071798,"ar":2.30216},"now_r15":{"s":"indeks_now","x":0.0,"y":0.0,"w":0.249609,"h":0.125,"ar":1.67277},"now_011":{"s":"indeks_now","x":0.25,"y":0.0,"w":0.249609,"h":0.125,"ar":1.67277},"now_013":{"s":"indeks_now","x":0.5,"y":0.0,"w":0.249609,"h":0.125,"ar":1.67277},"now_016":{"s":"indeks_now","x":0.75,"y":0.0,"w":0.249609,"h":0.125,"ar":1.67277},"now_017":{"s":"indeks_now","x":0.0,"y":0.125,"w":0.249609,"h":0.125,"ar":1.67277},"now_023":{"s":"indeks_now","x":0.25,"y":0.125,"w":0.249609,"h":0.125,"ar":1.67277},"now_024":{"s":"indeks_now","x":0.5,"y":0.125,"w":0.249609,"h":0.125,"ar":1.67277},"now_032":{"s":"indeks_now","x":0.75,"y":0.125,"w":0.249609,"h":0.125,"ar":1.67277},"now_033":{"s":"indeks_now","x":0.0,"y":0.25,"w":0.249609,"h":0.125,"ar":1.67277},"now_038":{"s":"indeks_now","x":0.25,"y":0.25,"w":0.249609,"h":0.125,"ar":1.67277},"now_044":{"s":"indeks_now","x":0.5,"y":0.25,"w":0.249609,"h":0.125,"ar":1.67277},"now_053":{"s":"indeks_now","x":0.75,"y":0.25,"w":0.249609,"h":0.125,"ar":1.67277},"now_058":{"s":"indeks_now","x":0.0,"y":0.375,"w":0.249609,"h":0.125,"ar":1.67277},"now_066":{"s":"indeks_now","x":0.25,"y":0.375,"w":0.249609,"h":0.125,"ar":1.67277},"now_069":{"s":"indeks_now","x":0.5,"y":0.375,"w":0.249609,"h":0.125,"ar":1.67277},"now_073":{"s":"indeks_now","x":0.75,"y":0.375,"w":0.249609,"h":0.125,"ar":1.67277},"now_077":{"s":"indeks_now","x":0.0,"y":0.5,"w":0.249609,"h":0.125,"ar":1.67277},"now_083":{"s":"indeks_now","x":0.25,"y":0.5,"w":0.249609,"h":0.125,"ar":1.67277},"now_084":{"s":"indeks_now","x":0.5,"y":0.5,"w":0.249609,"h":0.125,"ar":1.67277},"now_085":{"s":"indeks_now","x":0.75,"y":0.5,"w":0.249609,"h":0.125,"ar":1.67277},"now_086":{"s":"indeks_now","x":0.0,"y":0.625,"w":0.249609,"h":0.125,"ar":1.67277},"now_093":{"s":"indeks_now","x":0.25,"y":0.625,"w":0.249609,"h":0.125,"ar":1.67277},"now_097":{"s":"indeks_now","x":0.5,"y":0.625,"w":0.249609,"h":0.125,"ar":1.67277},"now_102":{"s":"indeks_now","x":0.75,"y":0.625,"w":0.249609,"h":0.125,"ar":1.67277},"now_105":{"s":"indeks_now","x":0.0,"y":0.75,"w":0.249609,"h":0.125,"ar":1.67277},"now_108":{"s":"indeks_now","x":0.25,"y":0.75,"w":0.249609,"h":0.125,"ar":1.67277},"now_118":{"s":"indeks_now","x":0.5,"y":0.75,"w":0.249609,"h":0.125,"ar":1.67277},"now_122":{"s":"indeks_now","x":0.75,"y":0.75,"w":0.249609,"h":0.125,"ar":1.67277},"now_126":{"s":"indeks_now","x":0.0,"y":0.875,"w":0.249609,"h":0.125,"ar":1.67277},"thumb_r15":{"s":"indeks_th","x":0.0,"y":0.002483,"w":0.25,"h":0.120033,"ar":1.37931},"thumb_011":{"s":"indeks_th","x":0.25,"y":0.024007,"w":0.25,"h":0.076987,"ar":2.15054},"thumb_013":{"s":"indeks_th","x":0.5,"y":0.016556,"w":0.25,"h":0.09106,"ar":1.81818},"thumb_016":{"s":"indeks_th","x":0.82375,"y":0.0,"w":0.10125,"h":0.125,"ar":0.53642},"thumb_017":{"s":"indeks_th","x":0.0,"y":0.149007,"w":0.25,"h":0.076159,"ar":2.17391},"thumb_023":{"s":"indeks_th","x":0.25,"y":0.144868,"w":0.25,"h":0.085265,"ar":1.94175},"thumb_024":{"s":"indeks_th","x":0.5,"y":0.15149,"w":0.25,"h":0.07202,"ar":2.29885},"thumb_032":{"s":"indeks_th","x":0.75,"y":0.156457,"w":0.25,"h":0.062086,"ar":2.66667},"thumb_033":{"s":"indeks_th","x":0.0,"y":0.27649,"w":0.25,"h":0.07202,"ar":2.29885},"thumb_038":{"s":"indeks_th","x":0.25,"y":0.274834,"w":0.25,"h":0.075331,"ar":2.1978},"thumb_044":{"s":"indeks_th","x":0.56875,"y":0.25,"w":0.1125,"h":0.125,"ar":0.59603},"thumb_053":{"s":"indeks_th","x":0.75,"y":0.265728,"w":0.25,"h":0.092715,"ar":1.78571},"thumb_058":{"s":"indeks_th","x":0.07375,"y":0.375,"w":0.10125,"h":0.125,"ar":0.53642},"thumb_066":{"s":"indeks_th","x":0.25,"y":0.388245,"w":0.25,"h":0.097682,"ar":1.69492},"thumb_069":{"s":"indeks_th","x":0.51125,"y":0.375,"w":0.2275,"h":0.125,"ar":1.2053},"thumb_073":{"s":"indeks_th","x":0.76125,"y":0.375,"w":0.2275,"h":0.125,"ar":1.2053},"thumb_077":{"s":"indeks_th","x":0.0,"y":0.524007,"w":0.25,"h":0.076159,"ar":2.17391},"thumb_083":{"s":"indeks_th","x":0.26125,"y":0.5,"w":0.2275,"h":0.125,"ar":1.2053},"thumb_084":{"s":"indeks_th","x":0.5,"y":0.510762,"w":0.25,"h":0.102649,"ar":1.6129},"thumb_085":{"s":"indeks_th","x":0.75375,"y":0.5,"w":0.24125,"h":0.125,"ar":1.27815},"thumb_086":{"s":"indeks_th","x":0.03,"y":0.625,"w":0.18875,"h":0.125,"ar":1.0},"thumb_093":{"s":"indeks_th","x":0.2625,"y":0.625,"w":0.225,"h":0.125,"ar":1.19205},"thumb_097":{"s":"indeks_th","x":0.51125,"y":0.625,"w":0.2275,"h":0.125,"ar":1.2053},"thumb_102":{"s":"indeks_th","x":0.75,"y":0.629139,"w":0.25,"h":0.115894,"ar":1.42857},"thumb_105":{"s":"indeks_th","x":0.0,"y":0.77649,"w":0.25,"h":0.07202,"ar":2.29885},"thumb_108":{"s":"indeks_th","x":0.25,"y":0.762417,"w":0.25,"h":0.100166,"ar":1.65289},"thumb_118":{"s":"indeks_th","x":0.51125,"y":0.75,"w":0.2275,"h":0.125,"ar":1.2053},"thumb_122":{"s":"indeks_th","x":0.76125,"y":0.75,"w":0.22625,"h":0.125,"ar":1.19868},"thumb_126":{"s":"indeks_th","x":0.0,"y":0.90149,"w":0.25,"h":0.07202,"ar":2.29885}};

const SHEETS: Record<string, string> = {
  "indeks_now": "../assets/4575cfbd982c8c3bd723fefa.webp",
  "indeks_orig": "../assets/0e5d4ab26743196e3a5752a8.webp",
  "indeks_th": "../assets/80637cc92dcbb8a39ad96b4b.jpg",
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

const DATA: Card[] = [{"num":"R15","group":"recent","title":"S&P 500 - Regression to Trend (makro)","wib":"2026-12-17T22:38","wibLabel":"17 Des 2026, 22:38 WIB","analisa":"regresi detrend jangka panjang dengan pita standar deviasi (sumber chart: Advisor Perspectives, per November 2026)","details":[["Posisi terakhir","224% di atas tren, melewati +4SD (201%)"],["Puncak historis di sekitar +2SD","95% (awal 1900-an) dan 101% (2000)"],["Titik terendah historis","-59%, -68%, -63%, -62%, -62%, -31%"]],"nilai":"sedang","nilaiRaw":"sedang (bagus untuk konteks makro, tapi tidak ada target harga)","link":"https://x.com/JTheretohelp1/status/2133587546676371769","orig":"S&P Regression to Trend\nAccording to Jennifer Nash at Advisor Perspectives, “Historically, major peaks in the early 20th century and 2000 occurred around the +2 standard deviation range, while troughs before 2009 typically fell more than -1 standard deviation below the trend.”","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_r15","now":{"img":"now_r15","label":"S&P 500 (Yahoo Finance)","postClose":"7.197","postDate":"17 Des 26","last":"7.349","lastDate":"21 Des 26","chg":2.12,"hi":"7.367","lo":"7.181","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"066","group":"older","title":"Dow Jones (Quarterly) - Shooting star di Fib 1.618, fraktal 1929","wib":"2026-10-05T00:56","wibLabel":"05 Okt 2026, 00:56 WIB","analisa":"Dow menutup kuartal ketiga dengan candle shooting star di level Fibonacci 1.618 yang penting. Chart 3-bulanan dibandingkan dengan analog 1929, dengan hitungan gelombang Elliott I-V.","details":[["Data","Close 50.926,66. Konfirmasi bearish bila close 31 Des 2026 berada di bawah body candle shooting star tersebut."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2106805737775055133","orig":"Dow Jones Industrial Average -Quarterly /  / Last month, the Dow Jones Industrial Average closed the third quarter with an ominous shooting star candle at a key 1.618 Fibonacci level. A close below the body of this candle on December 31, 2026, would confirm the bearish candle and","asset":"S&P/Nasdaq/Dow","tf":"Kuartalan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_066","now":{"img":"now_066","label":"Dow Jones (Yahoo Finance)","postClose":"51.268","postDate":"5 Okt 26","last":"49.800","lastDate":"21 Des 26","chg":-2.86,"hi":"53.711","lo":"47.514","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"077","group":"older","title":"Nasdaq 100 (Daily) - Fraktal topping 2025 vs kondisi saat ini","wib":"2026-09-25T02:55","wibLabel":"25 Sep 2026, 02:55 WIB","analisa":"Perbandingan fraktal topping NDX 2025 dengan kondisi saat ini; kemiripannya dinilai mencolok. Periode 2025 adalah fase choppy sebelum koreksi cepat sekitar 15%. Ada jalur ke higher high di NDX, tetapi kemungkinan hanya kenaikan marginal dan bukan sesuatu yang layak dikejar.","details":[["Data","NDX 30.487,8 (-11,9 / -0,04%). Pola topping 2025 diikuti penurunan sekitar 15% (ditandai di chart)."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2103211738065731929","orig":"NDX 2025 Topping Fractal vs Current /  / While I’m not a “fractal guy,” the similarities are uncanny. If you’ll recall, that was a choppy period before a swift 15% knockback. /  / Note: There’s a path to a higher high on NDX, but given how things are progressing, it would be a marginal move as opposed to what most bulls are suggesting. And it’s certainly not guaranteed or something I’d chase!","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_077","now":{"img":"now_077","label":"Nasdaq 100 (Yahoo Finance)","postClose":"30.608","postDate":"25 Sep 26","last":"27.898","lastDate":"21 Des 26","chg":-8.85,"hi":"31.361","lo":"24.910","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"053","group":"older","title":"DOW JONES vs 1929 (6 minggu) - Fraktal Elliott","wib":"2026-09-11T01:42","wibLabel":"11 Sep 2026, 01:42 WIB","analisa":"analogi 1929, Elliott Wave","details":[["Data","kelima gelombang Elliott tahun 2026 sejajar dengan analog 1929"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2098119978633375873","orig":"Dow Jones Industrial Average  /  / Please consider this a brief follow-up regarding a recent post. / 👇  / As philosopher George Santayana noted, \"Those who do not learn history are doomed to repeat it.\" /  / In comparing the current 2026 market trends (left) with the 1929 analog (right), all five waves are now accounted for. Additionally, the chart indicates a potential Gravestone Doji forming on the quarterly candle (not shown), which is set to print in a few weeks. /  / Chart source: 7th Key Financial","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_053","now":{"img":"now_053","label":"Dow Jones (Yahoo Finance)","postClose":"52.573","postDate":"11 Sep 26","last":"49.800","lastDate":"21 Des 26","chg":-5.28,"hi":"53.711","lo":"47.514","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"023","group":"older","title":"S&P 500 (1 hari) - Bearish Rising Wedge","wib":"2026-09-10T20:51","wibLabel":"10 Sep 2026, 20:51 WIB","analisa":"rising wedge, Fibonacci","details":[["Harga saat chart dibuat","7.641,63"],["Fibonacci","1,618 = 7.859,23 | 1 = 7.626,40 | 0,786 = 7.545,84 | 0,618 = 7.438,12 | 0,5 = 7.393,67 | 0,382 = 7.249,78 | 0,236 = 7.188,48 | 0 = tertutup, tidak terbaca"],["Inti","label \"Bullish above this rail\" dan \"Bearish below this rail\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2098046808031183149","orig":"S&P - Daily /  / The S&P 500 has breached a textbook ascending rising wedge, and while many market participants may view this as a routine correction, it represents a significant breakdown of a reversal pattern in what is historically one of the most expensive markets in history.  /  / Although market tops are typically a process rather than a single event and we may observe near-term volatility and back tests, I believe those initiating fresh long positions at these levels—particularly with expectations for strong long-term returns—are assuming substantial risk. /  / Chart Source: 7th Key Finanical","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_023","now":{"img":"now_023","label":"S&P 500 (Yahoo Finance)","postClose":"7.592","postDate":"10 Sep 26","last":"7.349","lastDate":"21 Des 26","chg":-3.19,"hi":"7.845","lo":"6.883","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"7.859","label":"Fib 1,618","role":"R"}]},{"num":"086","group":"older","title":"Dow Jones (Quarterly) - DJIA 1929 vs 2026, puncak gelombang 5 Grand Cycle","wib":"2026-09-09T22:18","wibLabel":"09 Sep 2026, 22:18 WIB","analisa":"Overlay DJIA saat ini vs 1929 dengan hitungan Elliott (I-V). Penulis menilai ini pasar paling overvalued, over-leveraged, dan terkonsentrasi sepanjang masa, dan sedang membentuk puncak gelombang ke-5 Grand Cycle yang mirip run-up menuju cycle top 1929.","details":[["Data","DJIA 51.032,47 (13d 16h pada chart). Label gelombang I, II, III, IV, V (Current V vs 1929 V)."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2097706224502354243","orig":"DJIA: 1929 vs. 2026 /  / While most discuss how this time is different for markets, for once I’d concur. /  / It is the most overvalued, over-leveraged, and over-concentrated market of all time. /  / Meanwhile, we’re forming a Grand Cycle 5th-wave top eerily similar to the run-up into 1929 before its cycle top. /  / Chart source: 7th Key Financial","asset":"S&P/Nasdaq/Dow","tf":"Kuartalan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_086","now":{"img":"now_086","label":"Dow Jones (Yahoo Finance)","postClose":"52.381","postDate":"9 Sep 26","last":"49.800","lastDate":"21 Des 26","chg":-4.93,"hi":"53.711","lo":"47.514","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"093","group":"older","title":"QQQ (Weekly) - Stochastic & MACD melemah, MA20 mingguan masih support","wib":"2026-09-02T22:55","wibLabel":"02 Sep 2026, 22:55 WIB","analisa":"\"Feels heavy\". Stochastic mingguan rolling turun, MACD mingguan rolling turun, dan MA20 mingguan masih menjadi support (untuk saat ini).","details":[["Data","Last 708,53; EMA(20) 696,43; MA(50) 647,83; MA(200) 480,13. Stochastic %K 66,22 / %D 59,59. Support MA20 mingguan sekitar 696."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2095178822077362394","orig":"Feels heavy… /  / Q’s -Weekly  /  / • Stochastic rolling   / • MACD rolling  / • Weekly 20MA is support (for now…)","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_093","now":{"img":"now_093","label":"QQQ (Yahoo Finance)","postClose":"709,2","postDate":"2 Sep 26","last":"678,0","lastDate":"21 Des 26","chg":-4.41,"hi":"762,9","lo":"606,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"696,4","label":"Support MA20 mingguan ~696","role":"S"}]},{"num":"011","group":"older","title":"S&P 500 (SPX, 10 hari) - Bull Case","wib":"2026-08-12T00:01","wibLabel":"12 Agu 2026, 00:01 WIB","analisa":"channel naik, dua set level Fibonacci","details":[["Harga saat chart dibuat","7.734,27"],["Set ekstensi","1 = 8.497,56 | 0,786 = 8.031,87 | 0,618 = 7.666,29"],["Set retracement (terbaca)","7.409,51 | 7.152,73 | 7.011,03 | 6.864,02 | 6.602,54 | 6.586,48 | 6.486,19 | 6.324,06 | 6.048,58"],["Catatan","beberapa label tengah tumpang tindih, jadi pasangan rasio dan angkanya kurang pasti"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2087222972855603329","orig":"Your energy should be focused on what you’re trying to accomplish. It will happen. /  / While I’m here to “help 1”, you need to focus your mental and physical energy on what you want in life. /  / Money and profit are merely a byproduct, so make it happen. /  / 7th Key will be here for a roadmap, should you need one. 🗺️ /  /","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_011","now":{"img":"now_011","label":"S&P 500 (Yahoo Finance)","postClose":"7.748","postDate":"12 Agu 26","last":"7.349","lastDate":"21 Des 26","chg":-5.15,"hi":"7.845","lo":"6.883","events":[],"offchart":["Ekstensi 1 8.498"],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"8.498","label":"Ekstensi 1","role":"R"},{"v":"8.032","label":"Ekstensi 0,786","role":"R"}]},{"num":"118","group":"older","title":"Nasdaq 100 (Daily) - Menguji MA100, resistance ribbon MA20/50","wib":"2026-07-30T21:03","wibLabel":"30 Jul 2026, 21:03 WIB","analisa":"NDX merebut kembali MA100 pagi itu (setelah laporan MSFT yang bagus dan semis mulai diminati). Resistance jangka dekat tetap ribbon MA20/50 di atas. Pasar menjadi \"traders' paradise\", tetapi tren yang lebih besar perlu diingat.","details":[["Data","Last 27.969,06; EMA(20) 28.657,65; MA(50) 29.397,80; MA(100) 27.718,67. RSI 41,75. MACD -448,01 di bawah signal."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2082829346218160510","orig":"NDX - Daily /  / • Reclamation of the 100MA as of this morning’s price action (coming off a great MSFT report & semis finally catching a bid) /  / • Near-term resistance remains the 20/50MA ribbon overhead. /  / • This market has become a “traders’ paradise,” but remember, larger","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_118","now":{"img":"now_118","label":"Nasdaq 100 (Yahoo Finance)","postClose":"28.106","postDate":"30 Jul 26","last":"27.898","lastDate":"21 Des 26","chg":-0.74,"hi":"31.361","lo":"24.910","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"28.658","label":"Resistance EMA20","role":"R"},{"v":"29.398","label":"Resistance MA50","role":"R"}]},{"num":"073","group":"older","title":"Nasdaq 100 (Daily) - Bullish hammer di MA100","wib":"2026-07-30T02:06","wibLabel":"30 Jul 2026, 02:06 WIB","analisa":"Saat Warsh berbicara setelah FOMC tanpa perubahan suku bunga, NDX tampak membentuk candle bullish hammer di MA100. Resistance tetap di MA20/50, tetapi bounce bisa berkembang di sini, apalagi banyak sektor (misalnya semikonduktor) sudah tertekan. MACD masih bearish.","details":[["Data","Last 27.913,12; EMA(20) 28.798,78; MA(50) 29.432,73; MA(100) 27.692,62; low 27.263,03; high 27.954,91. Resistance MA20/50 di sekitar 28.800-29.430."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2082543324536115237","orig":"As Warsh is speaking post the uneventful no rate cut/raise, the Nasdaq 100 (NDX) looks to be forming a bullish hammer candle at the 100MA. 🔨  /  / Resistance remains 20/50MA, but a bounce could develop here, especially as many sectors (i.e., semiconductors) have been beaten down.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_073","now":{"img":"now_073","label":"Nasdaq 100 (Yahoo Finance)","postClose":"28.106","postDate":"30 Jul 26","last":"27.898","lastDate":"21 Des 26","chg":-0.74,"hi":"31.361","lo":"24.910","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"28.800","label":"Resistance MA20 ~28.800","role":"R"},{"v":"29.430","label":"Resistance MA50 ~29.430","role":"R"}]},{"num":"097","group":"older","title":"S&P 500 (Daily) - Death cross 20/50 MA, MACD melemah","wib":"2026-07-29T23:23","wibLabel":"29 Jul 2026, 23:23 WIB","analisa":"Death cross MA20/50, MACD rolling over di bawah garis tengah, dan ADX memotong garis DI+ (panel atas). Terakhir kali ketiga sinyal ini muncul bersamaan adalah akhir Februari, sebelum koreksi Maret.","details":[["Data","Last 7.345,23; EMA(20) 7.455,08; MA(50) 7.468,68; MA(200) 7.015,65. ADX 15,90; +DI 14,21; -DI 25,13. Harga di bawah EMA20 dan MA50."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2082502340754473243","orig":"S&P 500 Daily Technical Update /  / • 20/50 MA Death Cross / • MACD rolling over below center line / • ADX crossing the Di+ line (top panel) / • Last time all three occurred? Late February, prior to the March correction  /  / I wouldn’t envy Warsh in today’s Fed Presser. Good luck 🍀","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_097","now":{"img":"now_097","label":"S&P 500 (Yahoo Finance)","postClose":"7.316","postDate":"29 Jul 26","last":"7.349","lastDate":"21 Des 26","chg":0.45,"hi":"7.845","lo":"6.883","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"069","group":"older","title":"NASDAQ Composite (Daily) - Konsolidasi di dalam awan Ichimoku","wib":"2026-07-22T00:09","wibLabel":"22 Jul 2026, 00:09 WIB","analisa":"Setelah bear cross MA20/50, harga berkonsolidasi. DI- masih di atas DI+ dan di atas ADX (bearish). Ada pola diamond top yang sempat breakdown dan kini di-backtest (tidak ditampilkan). Harga masih di dalam awan Ichimoku dan di bawah MA penting, jadi bull dan bear masih seri sampai ada resolusi.","details":[["Data","Last 25.862,94; EMA(20) 25.911,51; MA(50) 26.134,56; Ichimoku 25.842,76 / 26.085,29. ADX 20,57; +DI 18,08; -DI 29,51."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2079614810199629911","orig":"NASDAQ Composite  /  / - Following the Bear cross of the 20/50MA's, price has consolidated / - Di- still over Di+ and over ADX (bearish) / - Not shown, but there was a sloppy diamond top pattern that had initially broke lower (currently back testing) / - Given that this is VIX Options Expiration, I am going to let price action develop here  / - For now, Bulls and Bears are at a stalemate as price remains within the Ichimoku cloud and under key MA's  / - So, while today \"feels\" bullish, the truth is, price is trading sideways until resolution occurs.  /  / Have a Terrific Tuesday!","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_069","now":{"img":"now_069","label":"Nasdaq Composite (Yahoo Finance)","postClose":"25.691","postDate":"22 Jul 26","last":"25.017","lastDate":"21 Des 26","chg":-2.62,"hi":"27.723","lo":"22.513","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"013","group":"older","title":"S&P 500 (mingguan) - Moment of Truth, Fibonacci A->B->C","wib":"2026-07-08T21:44","wibLabel":"08 Jul 2026, 21:44 WIB","analisa":"pengukuran Fibonacci A->B->C","details":[["Harga saat chart dibuat","sekitar 7.516,81"],["Titik","A = low bear market 2022, B = Januari 2022, C = \"Tariff Tantrum Low\""],["Fibonacci","1 = 7.608,65 (label \"Now\") | 0,786 = 7.037,16 | 0,618 = 6.588,51 | 0,5 = 6.273,39 | 0,382 = 5.958,27 | 0,236 = 5.568,38 | 0 = 4.938,14"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2074867266768834912","orig":"Sometimes people pay attention to my warning about markets ⚠️ /  / Sometimes, they don’t. To the former, my appreciation. To the latter, maybe you’ll heed the warnings next time. /  / Enjoy the volatility. Our members were already three steps ahead. /  / 7th Key 🔑","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_013","now":{"img":"now_013","label":"S&P 500 (Yahoo Finance)","postClose":"7.483","postDate":"8 Jul 26","last":"7.349","lastDate":"21 Des 26","chg":-1.78,"hi":"7.845","lo":"6.883","events":[],"offchart":["Fib 0 4.938"],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"7.609","label":"Fib 1","role":"R"},{"v":"4.938","label":"Fib 0","role":"S"}]},{"num":"102","group":"older","title":"Nasdaq 100 (Daily) - Retracement Fibonacci dari low April","wib":"2026-06-04T21:46","wibLabel":"04 Jun 2026, 21:46 WIB","analisa":"\"I love fibs, and so does LSEG. Best bet, be careful....\" Chart Fib dari low 23.123,35 ke high 30.814,44; harga berada di area atas dekat puncak setelah reli vertikal.","details":[["Data","NDX 30.297,50. Fib 0 (30.814,44); 0,236 (28.999,35); 0,382 (27.876,45); 0,5 (26.968,90); 0,618 (26.061,35); 0,786 (24.769,25); 1 (23.123,35)."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2062546452786663644","orig":"I love fibs, and so does LSEG. Best bet, be careful....","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_102","now":{"img":"now_102","label":"Nasdaq 100 (Yahoo Finance)","postClose":"30.408","postDate":"4 Jun 26","last":"27.898","lastDate":"21 Des 26","chg":-8.25,"hi":"31.361","lo":"24.910","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"108","group":"older","title":"Dow Jones Transportation Index (Daily) - Reli +25% didorong short squeeze Avis","wib":"2026-04-19T04:33","wibLabel":"19 Apr 2026, 04:33 WIB","analisa":"8% dari kenaikan 25% terakhir DJT berasal dari short squeeze Avis (CAR) lebih dari 300%. Avis rugi $995M tahun lalu, tidak profit di 2026, dan menanggung utang lebih dari $26B (junk). Penulis memperingatkan hari perhitungan akan datang; gravitasi dan valuasi akan berarti seperti di setiap bubble.","details":[["Data","Last 22.422,08; high 22.562,49; average 16.119,17; low 12.470,80 (8 Apr 2025)."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2045616754072719478","orig":"Dow Jones Transportation Index /  / 8% of the latest 25% move in the Dow Jones Transportation Index has come from the epic short squeeze rally of over 300% in Avis rental car stock (CAR). /  / Avis, which lost $995M last year, is unprofitable in 2026 and carries over $26B in debt (debt rated as junk by rating agencies Fitch and S&P). In layman’s terms, its enterprise value, if marked to market minus traders’ gambling, is $0. /  / Let that sink in. /  / A day of reckoning is coming for market participants who blindly buy stocks and assume markets will continue their upward trajectory. /  / Gravity and valuations will matter, as they have in every bubble in prior cycles. Best bet? Make sure you have a chair nearby when the music stops. 🫧","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_108","now":{"img":"now_108","label":"Dow Jones Transportation (Yahoo Finance)","postClose":"22.422","postDate":"17 Apr 26","last":"19.980","lastDate":"21 Des 26","chg":-10.89,"hi":"24.826","lo":"19.130","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"122","group":"older","title":"Dow Jones Transportation (Weekly) - Target inverse H&S tercapai, resistance trendline & divergensi bearish RSI","wib":"2026-04-17T05:27","wibLabel":"17 Apr 2026, 05:27 WIB","analisa":"Gerakan inverse H&S tercapai. Setelah Avis mengalami nasib semua saham gamma squeeze sebelumnya, Transports akan merasakan penurunan. Resistance kuat di atas (trendline biru jangka panjang), reli terjadi dengan volume sangat rendah disertai divergensi bearish RSI. Terakhir kali terjadi dengan oscillator serupa: akhir 2021, lalu bear market.","details":[["Data","Last 21.812,69; EMA(20) 18.619,12; MA(50) 16.778,59; MA(200) 15.463,43. RSI 73,73."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2044905481261507057","orig":"DOW JONES TRANSPORTATION INDEX /  / Inverted H&S move acquired. ✅  /  / After Avis meets its ultimate fate of every past gamma squeezed stock, Transports will feel the move lower.  /  / Due to weighting within the Index, Avis has skewed the entire performance of the Transportation Index.  /  / The issue now?  Resistance is strong overhead, and the recent rally has been on incredibly low volume accompanied by bearish divergence on the RSI.  /  / Last time such a move occurred with similar diverging oscillators? End of 2021.  /  / A bear mkt ensued immediately after. 📉  /  / Next week should prove to be quite interesting, especially as we move beyond OpEx & all of the price “pinning” we are seeing in options is removed.","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_122","now":{"img":"now_122","label":"Dow Jones Transportation (Yahoo Finance)","postClose":"22.422","postDate":"17 Apr 26","last":"19.980","lastDate":"21 Des 26","chg":-10.89,"hi":"24.826","lo":"19.130","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"083","group":"older","title":"S&P 500 (Daily) - Di bawah awan Ichimoku dan Fib 0.786","wib":"2026-04-10T22:23","wibLabel":"10 Apr 2026, 22:23 WIB","analisa":"Harga harian di bawah awan Ichimoku, di bawah vol node terbesar, dan nyaman di bawah Fib 0.786 (6855/6860). Bull hidup di atas item-item tersebut, bear di bawahnya. Minggu depan menjadi penentu arah berikutnya. MACD sudah bull cross.","details":[["Data","Last 6.841,22; EMA(21) 6.606,71; Ichimoku 6.587,50 / 6.665,59. Fib 0.786 6.855/6.860; JPM Collar Strike 6.840. RSI 61,41."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2042624566229393563","orig":"S&P 500 /  / • Daily Price under Ichimoku Cloud  / • Currently under the largest vol node  / • JPM Collar Strike-6840 / • Comfortably under .786 Fib (6855/6860) /  / Bulls live above the aforementioned items, Bears live below.  /  / Next week will be the tell as to next directional move.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_083","now":{"img":"now_083","label":"S&P 500 (Yahoo Finance)","postClose":"6.817","postDate":"10 Apr 26","last":"7.349","lastDate":"21 Des 26","chg":7.81,"hi":"7.845","lo":"6.790","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"6.855","label":"Fib 0,786","role":"R"},{"v":"6.840","label":"JPM Collar 6.840","role":"N"}]},{"num":"084","group":"older","title":"S&P 500 (Daily) - Breakdown MA jangka pendek, menguji MA200","wib":"2026-03-23T22:21","wibLabel":"23 Mar 2026, 22:21 WIB","analisa":"Saat pasar mulai berbalik, bukti pertama muncul di moving average timeframe rendah; bila pecah, perlu diperhatikan. Saat penurunan berlebihan, MA timeframe tinggi berperan sebagai support. Chart menunjukkan harga menembus SMA50 dan SMA100 (lingkaran merah) menuju SMA200.","details":[["Data","Last 6.506,48; SMAVG(50) 6.857,76; SMAVG(100) 6.836,77; SMAVG(200) 6.621,73. High 7.002,28 (28/01/26); low 6.212,69 (08/01/25)."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2036101023723319439","orig":"Moving Averages & Markets /  / When a market begins to “turn”, the first evidence is found on the lower time frame moving averages. When they break, it’s time to take note! /  / Once a move becomes excessive, the higher time frame MA’s act as a support.  /  / The ensuing rally, regardless of","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_084","now":{"img":"now_084","label":"S&P 500 (Yahoo Finance)","postClose":"6.581","postDate":"23 Mar 26","last":"7.349","lastDate":"21 Des 26","chg":11.67,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"6.622","label":"MA200","role":"S"}]},{"num":"016","group":"older","title":"NASDAQ 100 (US Tech 100, 1 bulan) - Channel & Fibonacci ABC","wib":"2026-02-15T01:53","wibLabel":"15 Feb 2026, 01:53 WIB","analisa":"channel naik, Fibonacci A (low Covid) - B (puncak 2021) - C (low 2022)","details":[["Harga saat chart dibuat","24.700,0"],["Fibonacci","1,618 = 26.317,8 (puncak channel) | 1 = 20.249,0 | 0,786 = 18.147,5 | 0,618 = 16.497,7 | 0,5 = 15.338,7 | 0,382 = 14.190,2 | 0,236 = sekitar 12.600 (tertutup) | 0 = 10.428,9"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2022746032288014485","orig":"He’s been hibernating for a long time.  /  / Nasdaq","asset":"S&P/Nasdaq/Dow","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_016","now":{"img":"now_016","label":"Nasdaq 100 (Yahoo Finance)","postClose":"24.733","postDate":"13 Feb 26","last":"27.898","lastDate":"21 Des 26","chg":12.8,"hi":"31.361","lo":"22.841","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"26.318","label":"Fib 1,618 (puncak channel)","role":"R"}]},{"num":"058","group":"older","title":"NASDAQ 100 (mingguan) - Megaphone","wib":"2026-02-14T10:46","wibLabel":"14 Feb 2026, 10:46 WIB","analisa":"megaphone, MACD, EMA 21","details":[["Data","pola megaphone, MACD 1 dan 2 minggu bear cross, weekly 21EMA jebol"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2022517668272845236","orig":"NDX  /  / • Classic Megaphone  / • Bear Cross on 1 & 2 Week MACD  / • Loss of Weekly 21EMA  /  / Bulls, you have your work cut out for you. /  / Hope everyone has a wonderful weekend!  /  / And if you’d like to be ahead of the trades we are calling, join us! (Link in bio)","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_058","now":{"img":"now_058","label":"Nasdaq 100 (Yahoo Finance)","postClose":"24.733","postDate":"13 Feb 26","last":"27.898","lastDate":"21 Des 26","chg":12.8,"hi":"31.361","lo":"22.841","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"017","group":"older","title":"DOW JONES (DJIA, mingguan) - Tagged & rejected","wib":"2026-02-11T22:34","wibLabel":"11 Feb 2026, 22:34 WIB","analisa":"channel naik, Fibonacci","details":[["Harga saat chart dibuat","50.073,01"],["Fibonacci","1,618 = 50.315,43 (dekat puncak) | 1 = 45.093,66 | 0,786 = 43.285,48 | 0,5 = 40.568,93 | 0,382 = 39.871,89 | 0,236 = 38.638,27 | 0 = 36.644,20"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2021608826445726047","orig":"So far, Tagged & rejected 🙅‍♂️  /  / DJIA  / 👇","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_017","now":{"img":"now_017","label":"Dow Jones (Yahoo Finance)","postClose":"50.121","postDate":"11 Feb 26","last":"49.800","lastDate":"21 Des 26","chg":-0.64,"hi":"54.744","lo":"45.057","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"50.315","label":"Fib 1,618","role":"R"}]},{"num":"126","group":"older","title":"Nasdaq Futures (1D) - Head & shoulders, 10 kali tertahan di Fib 0,786","wib":"2026-01-09T09:37","wibLabel":"09 Jan 2026, 09:37 WIB","analisa":"Dow mencetak rekor baru, tetapi Nasdaq tidak bergerak. Nasdaq tertahan 10 kali di level retracement Fibonacci 0,786. Chart menunjukkan H&S (LS, Head, RS) dengan neckline sekitar 23.800. \"THIS REEKS OF DISTRIBUTION.\"","details":[["Data","NQ1! 25.671,00 (-0,16%). Fib 1 (26.396,75); 0,786 (25.864,00); 0,618 (25.445,75); 0,5 (25.152,00); 0,382 (24.858,25); 0,236 (24.494,75); neckline sekitar 23.800."]],"nilai":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2009454444048732170","orig":"For the past several weeks the Dow Jones has made headlines with new highs. It’s 30 stocks.  /  / Meanwhile, the Nasdaq, has gone nowhere. /  / In fact, it’s been stuffed 10 times at the .786 Fibonacci retrace level.  /  / Bulls, you’re going to have to do better! THIS REEKS OF DISTRIBUTION.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_126","now":{"img":"now_126","label":"Nasdaq 100 futures NQ=F (Yahoo Finance)","postClose":"25.938","postDate":"9 Jan 26","last":"27.658","lastDate":"23 Des 26","chg":6.63,"hi":"31.616","lo":"22.962","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"25.864","label":"Fib 0,786","role":"R"},{"v":"23.800","label":"Neckline ~23.800","role":"S"}]},{"num":"024","group":"older","title":"NASDAQ FUTURES (E-mini, 1 hari) - Head & Shoulders","wib":"2026-01-09T09:14","wibLabel":"09 Jan 2026, 09:14 WIB","analisa":"H&S (LS, Head, RS), Fibonacci","details":[["Harga saat chart dibuat","25.650,00"],["Fibonacci","1 = 26.396,75 | 0,786 = 25.864,00 | 0,618 = 25.445,75 | 0,5 = 25.152,00 | 0,382 = 24.898,25 | 0,236 = 24.494,75 | 0 = 23.907,25 (neckline)"],["Teks postingan","Nasdaq \"stuffed 10 times at the .786 Fibonacci retrace level ... THIS REEKS OF DISTRIBUTION\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2009448550569271793","orig":"For the past several weeks the Dow Jones has made headlines with new highs. It’s 30 stocks.  /  / Meanwhile, the Nasdaq, has gone nowhere. /  / In fact, it’s been stuffed 10 times at the .786 Fibonacci retrace level.  /  / Bulls, you’re going to have to do better! THIS REEKS OF DISTRIBUTION.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_024","now":{"img":"now_024","label":"Nasdaq 100 futures NQ=F (Yahoo Finance)","postClose":"25.938","postDate":"9 Jan 26","last":"27.658","lastDate":"23 Des 26","chg":6.63,"hi":"31.616","lo":"22.962","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"25.864","label":"Fib 0,786","role":"R"},{"v":"23.907","label":"Neckline (Fib 0)","role":"S"}]},{"num":"105","group":"older","title":"Nasdaq Composite (Daily) - Sentuhan rail atas channel, divergensi bearish ekstrem","wib":"2026-01-03T22:43","wibLabel":"03 Jan 2026, 22:43 WIB","analisa":"Setiap sentuhan rail atas (garis merah) menghasilkan drawdown besar: -24%, -16%, dan -28%. Pertanyaan: apakah kali ini berbeda? Dengan divergensi bearish ekstrem pada oscillator bawah, penulis meragukannya.","details":[["Data","NASDAQ Composite 23.235,63 (-6,36 / -0,03%). Rail atas sekitar 24.000-25.000; drawdown historis setelah sentuhan rail -16% s/d -28%."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2007477864904409301","orig":"Nasdaq Composite  /  / Every touch of the rail resulted in a large drawdown. Will this time be different?  /  / With extreme bearish divergence, I doubt it…","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_105","now":{"img":"now_105","label":"Nasdaq Composite (Yahoo Finance)","postClose":"23.236","postDate":"2 Jan 26","last":"25.017","lastDate":"21 Des 26","chg":7.67,"hi":"27.723","lo":"20.690","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"032","group":"older","title":"NASDAQ FUTURES (NQ) - Head & Shoulders, jangan berharap Santa rally","wib":"2025-12-16T09:10","wibLabel":"16 Des 2025, 09:10 WIB","analisa":"pola head & shoulders","details":[["Data","menurutnya yang mengharapkan Santa rally sebaiknya menurunkan ekspektasi"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2000750371833086081","orig":"People expecting Santa, 🎅  /  / Should lower their expectations.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_032","now":{"img":"now_032","label":"Nasdaq 100 futures NQ=F (Yahoo Finance)","postClose":"25.139","postDate":"16 Des 25","last":"27.658","lastDate":"23 Des 26","chg":10.02,"hi":"31.616","lo":"22.962","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"033","group":"older","title":"NASDAQ (NQ) - Ditolak di Fib 0,786, hanging man","wib":"2025-12-12T07:12","wibLabel":"12 Des 2025, 07:12 WIB","analisa":"Fibonacci, calon right shoulder H&S","details":[["Data","Dow mencetak rekor tipis, sedangkan Nasdaq ditolak di Fib 0,786 dengan candle hanging man di puncak calon right shoulder. AVGO turun 5% after-hours."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1999271146299228209","orig":"While the Dow Jones, an index made up of 30 stocks, makes a token new high, the Nasdaq finds itself at an interesting crossroads… /  / Rejection at the .786 Fibonacci Retrace with a hanging man candle at the top of a potential right shoulder.  /  / Meanwhile $AVGO -5% in after-hours.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_033","now":{"img":"now_033","label":"Nasdaq 100 futures NQ=F (Yahoo Finance)","postClose":"25.214","postDate":"12 Des 25","last":"27.658","lastDate":"23 Des 26","chg":9.7,"hi":"31.616","lo":"22.962","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"038","group":"older","title":"S&P 500 (bulanan) - Candle puncak di Fib 1,618 / 2,618?","wib":"2025-11-27T07:37","wibLabel":"27 Nov 2025, 07:37 WIB","analisa":"ekstensi Fibonacci, hanging man","details":[["Data","menurutnya close bulanan Desember akan menentukan apakah terbentuk candle puncak di Fib 1,618 dan 2,618"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1993841512808108441","orig":"As most will be with family & friends to celebrate the Thanksgiving in the US, there will be a BIG monthly close on Friday for the S&P! /  / How December goes determines so much!  /  / Either we’re putting in a top candle at a key 1.618 & 2.618 Fib or ? 📉 📈  /  / Happy Thanksgiving! 🍽 🦃","asset":"S&P/Nasdaq/Dow","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_038","now":{"img":"now_038","label":"S&P 500 (Yahoo Finance)","postClose":"6.813","postDate":"26 Nov 25","last":"7.349","lastDate":"21 Des 26","chg":7.88,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"044","group":"older","title":"S&P 500 - Blow-off top & ekstensi Fibonacci","wib":"2025-11-05T10:05","wibLabel":"05 Nov 2025, 10:05 WIB","analisa":"ekstensi Fibonacci, blow-off top","details":[["Data","posting ulang analisanya tanggal 18 Sep 2024 dari akun lama. Menurutnya semua aset sedang membentuk puncak."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1985906252875018330","orig":"Posted Sept 18 2024 from my old X account. I feel like we did pretty good. /  / Now we see if THIS is THE top OR does Mr. Bull have something else up his sleeve.  /  / Me, I follow charts.  /  / My personal opinion: We are topping in it all.","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_044","now":{"img":"now_044","label":"S&P 500 (Yahoo Finance)","postClose":"6.796","postDate":"5 Nov 25","last":"7.349","lastDate":"21 Des 26","chg":8.13,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"085","group":"older","title":"S&P 500 (Daily) - Backtest rising wedge yang sudah pecah","wib":"2025-10-15T19:23","wibLabel":"15 Okt 2025, 19:23 WIB","analisa":"Fokus pada TA, bukan emosi. Kegagalan merebut high baru menunjukkan rally saat ini adalah backtest ke rising wedge yang sudah pecah (garis channel hitam). Level yang harus bertahan = MA50. 5EMA/21SMA baru saja cross untuk pertama kali sejak low April. RSI dan MFI menunjukkan bearish divergence.","details":[["Data","Close 6.644,31; EMA(5) 6.658,24; MA(21) 6.667,99; MA(50) 6.544,44. RSI 51,47; MFI 64,21. Support kunci MA50 sekitar 6.544."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/1978436663404642586","orig":"As mkts climb higher, 🧗‍♀️  /  / Market participants would be wise to focus on TA instead of emotions.  /  / Failure to reclaim a new high suggests the current rally is a backtest to a broken rising wedge /  / Level to hold= 50MA /  / NOTE: 5EMA/21SMA have crossed for the 1st time since April lows","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_085","now":{"img":"now_085","label":"S&P 500 (Yahoo Finance)","postClose":"6.671","postDate":"15 Okt 25","last":"7.349","lastDate":"21 Des 26","chg":10.16,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"6.544","label":"Support kunci MA50","role":"S"}]}];

const ASSETS = ["S&P/Nasdaq/Dow"];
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
    <Page title="Indeks saham AS (S&P 500, Nasdaq, Dow) | @JTheretohelp1" summary="Chart indeks saham AS dari @JTheretohelp1, lengkap dengan chart asli, chart versi harga sekarang, level kunci, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Indeks saham AS (S&P 500, Nasdaq, Dow)</div>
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
