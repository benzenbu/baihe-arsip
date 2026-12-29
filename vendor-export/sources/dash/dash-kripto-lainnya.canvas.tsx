import { Page, Image, useState, useMemo, useEffect, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_r07":{"s":"kripto_orig","x":0.0,"y":0.06405,"w":0.25,"h":0.204545,"ar":2.15488},"orig_r10":{"s":"kripto_orig","x":0.25,"y":0.052342,"w":0.25,"h":0.227961,"ar":1.93353},"orig_r11":{"s":"kripto_orig","x":0.5,"y":0.052342,"w":0.25,"h":0.227961,"ar":1.93353},"orig_r13":{"s":"kripto_orig","x":0.75,"y":0.052342,"w":0.25,"h":0.227961,"ar":1.93353},"orig_039":{"s":"kripto_orig","x":0.073047,"y":0.333333,"w":0.103906,"h":0.333333,"ar":0.54959},"orig_040":{"s":"kripto_orig","x":0.324219,"y":0.333333,"w":0.101562,"h":0.333333,"ar":0.53719},"orig_042":{"s":"kripto_orig","x":0.5,"y":0.40427,"w":0.25,"h":0.190771,"ar":2.31047},"orig_043":{"s":"kripto_orig","x":0.75,"y":0.378099,"w":0.25,"h":0.243113,"ar":1.81303},"orig_048":{"s":"kripto_orig","x":0.0,"y":0.742424,"w":0.25,"h":0.181129,"ar":2.43346},"orig_060":{"s":"kripto_orig","x":0.322656,"y":0.666667,"w":0.104688,"h":0.333333,"ar":0.55372},"orig_061":{"s":"kripto_orig","x":0.5,"y":0.737603,"w":0.25,"h":0.19146,"ar":2.30216},"now_r07":{"s":"kripto_now","x":0.0,"y":0.0,"w":0.249609,"h":0.333333,"ar":1.67277},"now_r10":{"s":"kripto_now","x":0.25,"y":0.0,"w":0.249609,"h":0.333333,"ar":1.67277},"now_r11":{"s":"kripto_now","x":0.5,"y":0.0,"w":0.249609,"h":0.333333,"ar":1.67277},"now_r13":{"s":"kripto_now","x":0.75,"y":0.0,"w":0.249609,"h":0.333333,"ar":1.67277},"now_039":{"s":"kripto_now","x":0.0,"y":0.333333,"w":0.249609,"h":0.333333,"ar":1.67277},"now_040":{"s":"kripto_now","x":0.25,"y":0.333333,"w":0.249609,"h":0.333333,"ar":1.67277},"now_042":{"s":"kripto_now","x":0.5,"y":0.333333,"w":0.249609,"h":0.333333,"ar":1.67277},"now_043":{"s":"kripto_now","x":0.75,"y":0.333333,"w":0.249609,"h":0.333333,"ar":1.67277},"now_048":{"s":"kripto_now","x":0.0,"y":0.666667,"w":0.249609,"h":0.333333,"ar":1.67277},"now_060":{"s":"kripto_now","x":0.25,"y":0.666667,"w":0.249609,"h":0.333333,"ar":1.67277},"now_061":{"s":"kripto_now","x":0.5,"y":0.666667,"w":0.249609,"h":0.333333,"ar":1.67277},"thumb_r07":{"s":"kripto_th","x":0.0,"y":0.064018,"w":0.25,"h":0.205298,"ar":2.15054},"thumb_r10":{"s":"kripto_th","x":0.25,"y":0.05298,"w":0.25,"h":0.227373,"ar":1.94175},"thumb_r11":{"s":"kripto_th","x":0.5,"y":0.05298,"w":0.25,"h":0.227373,"ar":1.94175},"thumb_r13":{"s":"kripto_th","x":0.75,"y":0.05298,"w":0.25,"h":0.227373,"ar":1.94175},"thumb_039":{"s":"kripto_th","x":0.0725,"y":0.333333,"w":0.10375,"h":0.333333,"ar":0.54967},"thumb_040":{"s":"kripto_th","x":0.32375,"y":0.333333,"w":0.10125,"h":0.333333,"ar":0.53642},"thumb_042":{"s":"kripto_th","x":0.5,"y":0.403974,"w":0.25,"h":0.189845,"ar":2.32558},"thumb_043":{"s":"kripto_th","x":0.75,"y":0.377483,"w":0.25,"h":0.242826,"ar":1.81818},"thumb_048":{"s":"kripto_th","x":0.0,"y":0.741722,"w":0.25,"h":0.181015,"ar":2.43902},"thumb_060":{"s":"kripto_th","x":0.3225,"y":0.666667,"w":0.10375,"h":0.333333,"ar":0.54967},"thumb_061":{"s":"kripto_th","x":0.5,"y":0.737307,"w":0.25,"h":0.192053,"ar":2.29885}};

const SHEETS: Record<string, string> = {
  "kripto_now": "../assets/31b104603c9c59f41d137b85.webp",
  "kripto_orig": "../assets/66e04b94e14cf1b87d032be5.webp",
  "kripto_th": "../assets/a35ca7d42adb422b4d86dac3.jpg",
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

const DATA: Card[] = [{"num":"R11","group":"recent","title":"TOTAL CRYPTO MARKET CAP (mingguan) - Head & Shoulders","wib":"2026-12-03T19:31","wibLabel":"03 Des 2026, 19:31 WIB","analisa":"head & shoulders, neckline, pengukuran Fibonacci dari puncak siklus sebelumnya","details":[["Nilai saat chart dibuat","2,97 T"],["Anotasi","\"Head @ 1.618 Fib-Measurement From Prior Cycle Bull Peak to Bear Market Low\" dan \"A break of the sloped neckline ushers Wave 3\""],["Target","sekitar 910,62 B (garis kuning)"]],"nilai":"tinggi","nilaiRaw":"sedang-tinggi","link":"https://x.com/JTheretohelp1/status/2128467255050567899","orig":"Total - Weekly \nStudy this while I’m away for the next day. 📚","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"masih berjalan","img":"orig_r11","now":{"img":"now_r11","label":"Total market cap kripto (CoinMarketCap)","postClose":"1,88 T","postDate":"3 Des 26","last":"1,68 T","lastDate":"22 Des 26","chg":-10.65,"hi":"1,83 T","lo":"1,58 T","events":[{"what":"target","level":"911 B","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"911 B","label":"Target ~910,6 B","role":"T"}]},{"num":"R07","group":"recent","title":"ETHEREUM (ETH/USD, bulanan) - Fibonacci ABC","wib":"2026-12-03T10:06","wibLabel":"03 Des 2026, 10:06 WIB","analisa":"Fibonacci A->B->C, bear cross Stoch/RSI, harga di bawah BB basis line","details":[["Harga saat chart dibuat","1.660,40"],["Fibonacci","0 = 2.813,71 | 0,236 = 2.118,10 | 0,382 = 1.776,84 | 0,5 = 1.541,64 | 0,618 = 1.337,57 | 0,786 = 1.092,75 | 1 = 844,66"],["Target","\"Fib measurement A->B->C = 844\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2128325022431457754","orig":"ETH - Monthly \n• Stoch/RSI = Bear Cross 🐻 \n• Price < BB Basis line (not shown)\n• Fib measurement A->B->C = 844\nRegardless of any short term rallies, ETH Bulls are in trouble. \nThanks for making my chart cool @grok \n(NOTE: Ai enhanced, not Ai TA)","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bearish","status":"masih berjalan","img":"orig_r07","now":{"img":"now_r07","label":"ETH/USD (Yahoo Finance)","postClose":"1.611","postDate":"3 Des 26","last":"1.519","lastDate":"23 Des 26","chg":-5.71,"hi":"1.624","lo":"1.246","events":[{"what":"target","level":"844,7","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"844,7","label":"Target Fib ABC 844","role":"T"}]},{"num":"R13","group":"recent","title":"USDT DOMINANCE (USDT.D, mingguan) - Complex H&S (chart dibalik)","wib":"2026-11-17T23:58","wibLabel":"17 Nov 2026, 23:58 WIB","analisa":"complex head & shoulders, break neckline, weekly 200MA","details":[["Nilai saat chart dibuat","8,0705%"],["Target konservatif","10,4583%"],["Target agresif","23,338%"],["Teks postingan","USDT.D \"sangat bearish jika dibalik\", artinya dominasi USDT diperkirakan naik, yang negatif untuk kripto"]],"nilai":"tinggi","nilaiRaw":"sedang-tinggi","link":"https://x.com/JTheretohelp1/status/2122736153430274458","orig":"USDT.D - Weekly \nOne last chart before I get back into afternoon meetings. For all those that think USDT.D is bearish, it is! It is VERY bearish when turned upside down!🙃\nI'd like to thank the Coin Chartist for the complex H&S example. He knows who he is. 😉\nSource: 7th Key","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_r13","now":{"img":"now_r13","label":"USDT.D = market cap USDT / total market cap kripto (CoinMarketCap)","postClose":"8,00%","postDate":"17 Nov 26","last":"10,11%","lastDate":"22 Des 26","chg":26.3,"hi":"10,88%","lo":"8,05%","events":[{"what":"target","level":"10,46%","hit":"5 Des 26","dir":"naik","weekly":false}],"offchart":["Target agresif 23,3% 23,34%"],"note":""},"levels":[{"v":"10,46%","label":"Target konservatif 10,46%","role":"T"},{"v":"23,34%","label":"Target agresif 23,3%","role":"T"}]},{"num":"R10","group":"recent","title":"TOTAL3 (market cap kripto tanpa BTC & ETH, mingguan) - Irregular Head & Shoulders","wib":"2026-11-13T05:36","wibLabel":"13 Nov 2026, 05:36 WIB","analisa":"irregular H&S, segitiga simetris, Fibonacci","details":[["Nilai saat chart dibuat","710,52 B"],["Fibonacci","0,786 = 1,08 T | 0,618 = 987,63 B | 0,5 = 921,62 B | 0,382 = 855,61 B | 0,236 = 773,94 B | 0 = 641,92 B"],["Target","sekitar 369,40 B (garis kuning)"],["Level penentu","\"Must hold line: Weekly 200MA\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2121009386776895907","orig":"TOTAL3 Weekly Update: Navigating the Market Downturn\nWe are down 20% since my last warning, which naturally leads to the question: what comes next? That all depends on one key level! \nKey technical levels to watch:\n* Weekly 200MA: This remains the critical line in the sand for","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"masih berjalan","img":"orig_r10","now":{"img":"now_r10","label":"TOTAL3 = total market cap kripto x (1 - dominasi BTC - dominasi ETH), CoinMarketCap","postClose":"702 B","postDate":"13 Nov 26","last":"584 B","lastDate":"22 Des 26","chg":-16.76,"hi":"677 B","lo":"567 B","events":[{"what":"target","level":"369 B","hit":null,"dir":"turun","weekly":false}],"offchart":["Target ~369,4 B 369 B"],"note":""},"levels":[{"v":"369 B","label":"Target ~369,4 B","role":"T"}]},{"num":"060","group":"older","title":"BTC DOMINANCE (bulanan) - Altcoin bisa outperform","wib":"2026-01-04T08:28","wibLabel":"04 Jan 2026, 08:28 WIB","analisa":"MACD bulanan","details":[["Data","monthly MACD bear cross biasanya diikuti turunnya dominasi BTC, artinya altcoin outperform"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2007625219566121034","orig":"Alts can outperform Bitcoin from here on. While this doesn’t mean outlandish targets from your favorite influencer, the charts are straightforward: /  / • Monthly MACD Bear crosses result in a decline in BTC Dominance /  / • A decline in BTC Dominance results in Alt outperformance.","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_060","now":{"img":"now_060","label":"Dominasi BTC (CoinMarketCap)","postClose":"58,49%","postDate":"4 Jan 26","last":"54,48%","lastDate":"22 Des 26","chg":-6.86,"hi":"60,73%","lo":"54,10%","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"061","group":"older","title":"ETHEREUM (bulanan) - Bump & Run Reversal","wib":"2026-01-04T00:41","wibLabel":"04 Jan 2026, 00:41 WIB","analisa":"bump & run reversal","details":[["Data","menurutnya pola textbook yang sangat bullish, apalagi setelah backtest ke titik breakout awal"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2007507591304491096","orig":"A bullish Ethereum chart… 📈  /  / It’s a textbook Bump & Run reversal pattern. /  / Friends, these are MEGA BULLISH! Especially the Bump and Run’s that “backtest” the original point of breakout.  /  / PS-Tell Tom Lee I said hello 👋  /  / 🙃","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_061","now":{"img":"now_061","label":"ETH/USD (Yahoo Finance)","postClose":"3.141","postDate":"4 Jan 26","last":"1.519","lastDate":"23 Des 26","chg":-51.64,"hi":"3.398","lo":"1.246","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"039","group":"older","title":"TOTAL3 (bulanan) - Ascending triangle & LMACD bear cross","wib":"2025-11-25T12:57","wibLabel":"25 Nov 2025, 12:57 WIB","analisa":"ascending triangle, LMACD","details":[["Data","tembus ke atas bullish, jebol ke bawah bearish. Masalahnya, LMACD sudah bear cross, dan setiap bear cross sebelumnya diikuti penurunan 80% lebih."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1993197208653775103","orig":"Total3 ES-Monthly (Alts, less stables) /  / Decisions will be made, money will be made or lost.  /  / Ascending Triangle Breaks ⬆️ = 🐂  / Ascending Triangle Breaks ⬇️ = 🐻  /  / There’s one problem for Bulls, LMACD has a bear cross. /  / ⚠️EVERY PAST LMACD BEAR CROSS RESULTED IN AN 80%+ LOSS⚠️","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_039","now":{"img":"now_039","label":"TOTAL3 = total market cap kripto x (1 - dominasi BTC - dominasi ETH), CoinMarketCap","postClose":"897 B","postDate":"25 Nov 25","last":"584 B","lastDate":"22 Des 26","chg":-34.85,"hi":"952 B","lo":"567 B","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"040","group":"older","title":"ETHEREUM (2 minggu) - Double top","wib":"2025-11-23T08:21","wibLabel":"23 Nov 2025, 08:21 WIB","analisa":"double top","details":[["Data","teks \"Mungkin bukan apa-apa... (kecuali puncak sudah terbentuk)\""]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1992403065140662695","orig":"ETH  /  / It’s probably nothing…  /  / (Well, except for a top being in and all)","asset":"ETH/kripto lain","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_040","now":{"img":"now_040","label":"ETH/USD (Yahoo Finance)","postClose":"2.802","postDate":"23 Nov 25","last":"1.519","lastDate":"23 Des 26","chg":-45.79,"hi":"3.447","lo":"1.246","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"042","group":"older","title":"ETHEREUM (3 hari) - Kemungkinan Expanded Flat top","wib":"2025-11-13T23:13","wibLabel":"13 Nov 2025, 23:13 WIB","analisa":"A-B-C, ekstensi Fibonacci","details":[["Data","support tertembus. Gerak A-B-C berhenti di Fib 1,272. Bullish hanya di atas garis kuning, bearish di bawahnya."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1989003815417475359","orig":"Ethereum 3-Day  /  / • Support has been breached ✅  / • A-B-C to 1.272 Fib capped price  / • Possible expanded flat top in place  /  / Bullish only if above yellow line, Bearish if below.  /  / Have a lovely day…","asset":"ETH/kripto lain","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_042","now":{"img":"now_042","label":"ETH/USD (Yahoo Finance)","postClose":"3.233","postDate":"13 Nov 25","last":"1.519","lastDate":"23 Des 26","chg":-53.02,"hi":"3.447","lo":"1.246","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"043","group":"older","title":"ETHEREUM (mingguan) - Zona support $3.000-$3.150","wib":"2025-11-08T01:06","wibLabel":"08 Nov 2025, 01:06 WIB","analisa":"SMA 50 dan 100 minggu","details":[["Data","bull berjuang menahan ETH di atas zona $3.000-$3.150, yaitu area SMA 100 minggu dan 50 minggu"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1986857687544394023","orig":"ETH /  / Data from Cointelegraph Markets Pro and TradingView shows that bulls are fighting to maintain the ETH price above a key support zone, as illustrated in the chart below. /  / This is the area between $3,000 and $3,150, defined by the 100-week and 50-week simple moving averages (SMAs), respectively. These trendlines have supported the price since July. / However, a drop below this level could trigger a fresh downtrend, with the first line of defense emerging from the $2,800 support level.  /  / Lower than that, the bulls might retreat to the 200-week SMA around $2,500, where they could mount a strong defense.","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_043","now":{"img":"now_043","label":"ETH/USD (Yahoo Finance)","postClose":"3.400","postDate":"8 Nov 25","last":"1.519","lastDate":"23 Des 26","chg":-55.33,"hi":"3.656","lo":"1.246","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"3.000","label":"Zona support 3.000","role":"S"},{"v":"3.150","label":"Zona support 3.150","role":"S"}]},{"num":"048","group":"older","title":"ETHEREUM (2 minggu) - Level 3.596 & 4.750","wib":"2025-10-13T00:33","wibLabel":"13 Okt 2025, 00:33 WIB","analisa":"RSI bullish divergence, Fibonacci","details":[["Data","ETH memantul dari RSI bullish divergence. Bull perlu menahan 3.596. Resistance besar di 4.750 (Fib 0,786 dari puncak sebelumnya)."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1977427444391887174","orig":"Friends, I hope you have a Super Sunday!  😊  /  / $ETH /  / ETH bounced nicely off a RSI Bullish Div (not shown) but Bulls will need to hold 3596 going into next week.  /  / Resistance = 4750 on the higher time frame, which is equivalent to the .786 Fibonacci Retrace from the prior high.","asset":"ETH/kripto lain","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_048","now":{"img":"now_048","label":"ETH/USD (Yahoo Finance)","postClose":"4.245","postDate":"13 Okt 25","last":"1.519","lastDate":"23 Des 26","chg":-64.22,"hi":"4.265","lo":"1.246","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"3.596","label":"Support 3.596","role":"S"},{"v":"4.750","label":"Resistance 4.750","role":"R"}]}];

const ASSETS = ["ETH/kripto lain"];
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
    <Page title="Kripto lainnya (ETH, total market, dominansi) | @JTheretohelp1" summary="Chart Ethereum, total market cap kripto, dan dominansi dari @JTheretohelp1, lengkap dengan chart asli, chart versi harga sekarang, level kunci, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Kripto lainnya (ETH, total market, dominansi)</div>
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
