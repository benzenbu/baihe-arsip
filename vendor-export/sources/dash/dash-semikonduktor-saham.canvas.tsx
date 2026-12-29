import { Page, Image, useState, useMemo, useEffect, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_r06":{"s":"saham_orig","x":0.0,"y":0.037534,"w":0.25,"h":0.091598,"ar":2.40602},"orig_r09":{"s":"saham_orig","x":0.25,"y":0.032025,"w":0.25,"h":0.102273,"ar":2.15488},"orig_r14":{"s":"saham_orig","x":0.5,"y":0.038223,"w":0.25,"h":0.09022,"ar":2.44275},"orig_c1":{"s":"saham_orig","x":0.75,"y":0.026171,"w":0.25,"h":0.113981,"ar":1.93353},"orig_010":{"s":"saham_orig","x":0.0,"y":0.192837,"w":0.25,"h":0.113981,"ar":1.93353},"orig_012":{"s":"saham_orig","x":0.314844,"y":0.166667,"w":0.120313,"h":0.166667,"ar":0.63636},"orig_014":{"s":"saham_orig","x":0.5,"y":0.199036,"w":0.25,"h":0.101584,"ar":2.16949},"orig_015":{"s":"saham_orig","x":0.824219,"y":0.166667,"w":0.101562,"h":0.166667,"ar":0.53719},"orig_018":{"s":"saham_orig","x":0.074219,"y":0.333333,"w":0.101562,"h":0.166667,"ar":0.53719},"orig_025":{"s":"saham_orig","x":0.322656,"y":0.333333,"w":0.104688,"h":0.166667,"ar":0.55372},"orig_041":{"s":"saham_orig","x":0.5,"y":0.341942,"w":0.25,"h":0.149105,"ar":1.47806},"orig_056":{"s":"saham_orig","x":0.75,"y":0.353994,"w":0.25,"h":0.125344,"ar":1.75824},"orig_065":{"s":"saham_orig","x":0.028906,"y":0.5,"w":0.192188,"h":0.166667,"ar":1.01653},"orig_068":{"s":"saham_orig","x":0.259375,"y":0.5,"w":0.230859,"h":0.166667,"ar":1.22107},"orig_070":{"s":"saham_orig","x":0.510547,"y":0.5,"w":0.228906,"h":0.166667,"ar":1.21074},"orig_079":{"s":"saham_orig","x":0.75,"y":0.524449,"w":0.25,"h":0.117769,"ar":1.87135},"orig_080":{"s":"saham_orig","x":0.010547,"y":0.666667,"w":0.228906,"h":0.166667,"ar":1.21074},"orig_101":{"s":"saham_orig","x":0.25,"y":0.692837,"w":0.25,"h":0.113981,"ar":1.93353},"orig_110":{"s":"saham_orig","x":0.5,"y":0.689394,"w":0.25,"h":0.121212,"ar":1.81818},"orig_120":{"s":"saham_orig","x":0.7625,"y":0.666667,"w":0.225,"h":0.166667,"ar":1.19008},"orig_131":{"s":"saham_orig","x":0.0,"y":0.859504,"w":0.25,"h":0.113981,"ar":1.93353},"now_r06":{"s":"saham_now","x":0.0,"y":0.0,"w":0.249609,"h":0.166667,"ar":1.67277},"now_r09":{"s":"saham_now","x":0.25,"y":0.0,"w":0.249609,"h":0.166667,"ar":1.67277},"now_r14":{"s":"saham_now","x":0.5,"y":0.0,"w":0.249609,"h":0.166667,"ar":1.67277},"now_c1":{"s":"saham_now","x":0.75,"y":0.0,"w":0.249609,"h":0.166667,"ar":1.67277},"now_010":{"s":"saham_now","x":0.0,"y":0.166667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_012":{"s":"saham_now","x":0.25,"y":0.166667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_014":{"s":"saham_now","x":0.5,"y":0.166667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_015":{"s":"saham_now","x":0.75,"y":0.166667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_018":{"s":"saham_now","x":0.0,"y":0.333333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_025":{"s":"saham_now","x":0.25,"y":0.333333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_041":{"s":"saham_now","x":0.5,"y":0.333333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_056":{"s":"saham_now","x":0.75,"y":0.333333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_065":{"s":"saham_now","x":0.0,"y":0.5,"w":0.249609,"h":0.166667,"ar":1.67277},"now_068":{"s":"saham_now","x":0.25,"y":0.5,"w":0.249609,"h":0.166667,"ar":1.67277},"now_070":{"s":"saham_now","x":0.5,"y":0.5,"w":0.249609,"h":0.166667,"ar":1.67277},"now_079":{"s":"saham_now","x":0.75,"y":0.5,"w":0.249609,"h":0.166667,"ar":1.67277},"now_080":{"s":"saham_now","x":0.0,"y":0.666667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_101":{"s":"saham_now","x":0.25,"y":0.666667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_110":{"s":"saham_now","x":0.5,"y":0.666667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_120":{"s":"saham_now","x":0.75,"y":0.666667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_131":{"s":"saham_now","x":0.0,"y":0.833333,"w":0.249609,"h":0.166667,"ar":1.67277},"thumb_r06":{"s":"saham_th","x":0.0,"y":0.037528,"w":0.25,"h":0.091611,"ar":2.40964},"thumb_r09":{"s":"saham_th","x":0.25,"y":0.032009,"w":0.25,"h":0.102649,"ar":2.15054},"thumb_r14":{"s":"saham_th","x":0.5,"y":0.037528,"w":0.25,"h":0.090508,"ar":2.43902},"thumb_c1":{"s":"saham_th","x":0.75,"y":0.02649,"w":0.25,"h":0.113687,"ar":1.94175},"thumb_010":{"s":"saham_th","x":0.0,"y":0.193157,"w":0.25,"h":0.113687,"ar":1.94175},"thumb_012":{"s":"saham_th","x":0.315,"y":0.166667,"w":0.12,"h":0.166667,"ar":0.63576},"thumb_014":{"s":"saham_th","x":0.5,"y":0.198675,"w":0.25,"h":0.101545,"ar":2.17391},"thumb_015":{"s":"saham_th","x":0.82375,"y":0.166667,"w":0.10125,"h":0.166667,"ar":0.53642},"thumb_018":{"s":"saham_th","x":0.07375,"y":0.333333,"w":0.10125,"h":0.166667,"ar":0.53642},"thumb_025":{"s":"saham_th","x":0.3225,"y":0.333333,"w":0.10375,"h":0.166667,"ar":0.54967},"thumb_041":{"s":"saham_th","x":0.5,"y":0.342163,"w":0.25,"h":0.149007,"ar":1.48148},"thumb_056":{"s":"saham_th","x":0.75,"y":0.354305,"w":0.25,"h":0.124724,"ar":1.76991},"thumb_065":{"s":"saham_th","x":0.02875,"y":0.5,"w":0.19125,"h":0.166667,"ar":1.01325},"thumb_068":{"s":"saham_th","x":0.26,"y":0.5,"w":0.23,"h":0.166667,"ar":1.21854},"thumb_070":{"s":"saham_th","x":0.51125,"y":0.5,"w":0.2275,"h":0.166667,"ar":1.2053},"thumb_079":{"s":"saham_th","x":0.75,"y":0.524283,"w":0.25,"h":0.118102,"ar":1.86916},"thumb_080":{"s":"saham_th","x":0.01125,"y":0.666667,"w":0.2275,"h":0.166667,"ar":1.2053},"thumb_101":{"s":"saham_th","x":0.25,"y":0.693157,"w":0.25,"h":0.113687,"ar":1.94175},"thumb_110":{"s":"saham_th","x":0.5,"y":0.688742,"w":0.25,"h":0.121413,"ar":1.81818},"thumb_120":{"s":"saham_th","x":0.7625,"y":0.666667,"w":0.22375,"h":0.166667,"ar":1.18543},"thumb_131":{"s":"saham_th","x":0.0,"y":0.859823,"w":0.25,"h":0.113687,"ar":1.94175}};

const SHEETS: Record<string, string> = {
  "saham_now": "../assets/db17cca4326702fb01b2bdf7.webp",
  "saham_orig": "../assets/8e22193468b1947fd2095e93.webp",
  "saham_th": "../assets/394121da0116b234d7c8e506.jpg",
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

const DATA: Card[] = [{"num":"C1","group":"backup","title":"NVDA vs S&P 500 2022 (analogi)","wib":"2026-12-22T22:01","wibLabel":"22 Des 2026, 22:01 WIB","analisa":"Analogi NVDA vs S&P 500 sepanjang bear market 2022: menurut penulis, S&P 500 mencerminkan pergerakan NVDA hampir tick-for-tick. Penulis menyarankan melihat NVDA untuk membaca langkah pasar berikutnya.","details":[["Data","Overlay NVDA (biru) vs S&P 500 (putih) selama 2022, area bear market disorot merah. Tidak ada level harga yang ditulis."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2135390276155847081","orig":"NVDA vs S&P 500 - 2022\nIf you are curious about the market's next move, look no further than NVDA. As shown in the attached chart, the S&P 500 mirrored NVDA’s price action almost tick-for-tick throughout the 2022 bear market. For my full analysis on where NVDA—and the broader","asset":"Saham individu","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_c1","now":{"img":"now_c1","label":"NVDA (Yahoo Finance)","postClose":"141,4","postDate":"21 Des 26","last":"141,4","lastDate":"21 Des 26","chg":0.0,"hi":null,"lo":null,"events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"R06","group":"recent","title":"MSTR (Strategy Inc., mingguan) - Level 0,618","wib":"2026-11-13T09:34","wibLabel":"13 Nov 2026, 09:34 WIB","analisa":"Fibonacci retracement, analogi dengan penurunan 2022","details":[["Harga saat chart dibuat","114,41"],["Fibonacci","0 = 536,42 | 0,236 = 423,89 | 0,382 = 354,40 | 0,5 = 284,24 | 0,618 = 54,42 | 0,786 = 29,22 | 1 = 13,23"],["Proyeksi","turun sekitar -67% ke 0,618 (54,42), dibandingkan -64% di siklus sebelumnya"],["Teks postingan","\"holders will be LUCKY if it holds the .618\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2121069222084194653","orig":"$MSTR holders will be LUCKY 🍀 \nIf it holds the .618\nG’night\nSource: 7th Key Financial","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_r06","now":{"img":"now_r06","label":"MSTR (Yahoo Finance)","postClose":"111,6","postDate":"13 Nov 26","last":"57,98","lastDate":"21 Des 26","chg":-48.06,"hi":"105,8","lo":"51,65","events":[{"what":"target","level":"54,42","hit":"16 Des 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"54,42","label":"Fib 0,618","role":"S"}]},{"num":"R09","group":"recent","title":"COIN (Coinbase, mingguan) - Complex Top / Head & Shoulders","wib":"2026-11-05T09:36","wibLabel":"05 Nov 2026, 09:36 WIB","analisa":"complex head & shoulders, Fibonacci","details":[["Harga saat chart dibuat","151,50"],["Fibonacci","0 = 442,33 | 0,236 = 337,16 | 0,382 = 261,27 | 0,5 = 218,09 | 0,618 = 66,42 | 0,786 = 55,48 | 1 = 31,53"],["Target","sekitar 45,89"],["Teks postingan","\"If you like Coinbase at 150, you are going to love it at 45!\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2118170452778537457","orig":"COIN - Weekly \nIf you like Coinbase at 150, you are going to love it at 45!\nHave a lovely evening. 😊 \nSource:","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"masih berjalan","img":"orig_r09","now":{"img":"now_r09","label":"COIN (Yahoo Finance)","postClose":"136,8","postDate":"5 Nov 26","last":"96,83","lastDate":"21 Des 26","chg":-29.23,"hi":"139,8","lo":"84,70","events":[{"what":"target","level":"45,89","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"45,89","label":"Target ~45,89","role":"T"}]},{"num":"R14","group":"recent","title":"SOX (Philadelphia Semiconductor Index, harian) - Elliott Wave & 200MA","wib":"2026-10-24T00:54","wibLabel":"24 Okt 2026, 00:54 WIB","analisa":"hitungan Elliott (1)-(5) dan a-b-c, Fibonacci, 200MA, pola candle","details":[["Nilai saat chart dibuat","10.801,08"],["Fibonacci","1 = 13.374,48 | 0,786 = 12.880,01"],["Support utama","sekitar 10.650, \"The most important support line on the SOX. Lose this, Wave 3 lower commences.\""],["Resistance baru","sekitar 11.500-12.300"],["Anotasi","\"Shooting Star at Precise Fibonacci Measurement\""],["Teks postingan","kalau rebound, terjadi di sekitar 200MA. Kalau 200MA jebol, support berikutnya di \"1-wave low\"."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2113690538729758910","orig":"$SOX - Technical Setup\nIf semis bounce (and that’s all it will be), it will do so here around the 200MA.\nA possible inverted hammer is notable at the 200MA. If the 200MA is lost, all bets are off and market participants look to the “1-wave low” for next support. \nMe personally? I believe the Semiconductor sector has long since topped where we said it did here on X and live within our 7th Key Platform.\nThis being the last post of the day for me, I will leave you with two things: \n• Be sure to sign up for our complimentary “Key Report” today or over the weekend. It’s a powerful, easy to read market report that will keep you up to speed on ALL markets. (link in bio)\n• Have a weekend as wonderful as you are! And remember, markets aren’t all there is in life. Be sure to unplug and recharge your life batteries. It will go well with you! 🔌 \nHave a relaxing weekend!\n$SOX, Daily-7th Key Financial","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_r14","now":{"img":"now_r14","label":"SOX (Yahoo Finance)","postClose":"10.779","postDate":"23 Okt 26","last":"10.126","lastDate":"21 Des 26","chg":-6.07,"hi":"11.731","lo":"8.129","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"10.650","label":"Support utama ~10.650","role":"S"}]},{"num":"065","group":"older","title":"MSTR (Weekly) - Death cross mingguan, harga di bawah MA50 & MA200","wib":"2026-10-20T10:22","wibLabel":"20 Okt 2026, 10:22 WIB","analisa":"Death cross textbook saat MA50 mingguan memotong ke bawah MA200 mingguan, dengan harga di bawah keduanya. Ada hidden bearish divergence pada DMI/ADX (panel atas) dan awan Ichimoku di atas harga. Momentum Stoch/RSI juga menurun (tidak ditampilkan).","details":[["Data","Last 136,02; MA(50) 141,33; MA(200) 166,54; death cross ditandai lingkaran merah di sekitar 170-an. ADX 21,20; +DI 22,76; -DI 18,06."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2112383903277179112","orig":"MSTR /  / Weekly Death Cross > Daily Golden Cross /  / Textbook death cross with weekly 50MA crossing under weekly 200MA (price under both). /  / Hidden bearish divergence on DMI/ADX (top panel) with Ichimoku cloud overhead. Not shown, but falling momentum on Stoch/RSI. /  / Have a great week.","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_065","now":{"img":"now_065","label":"MSTR (Yahoo Finance)","postClose":"142,7","postDate":"20 Okt 26","last":"57,98","lastDate":"21 Des 26","chg":-59.38,"hi":"155,7","lo":"51,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"141,3","label":"MA50","role":"N"},{"v":"166,5","label":"MA200","role":"N"}]},{"num":"010","group":"older","title":"SMH (VanEck Semiconductor ETF, 1 hari) - Fibonacci Measurement Acquired","wib":"2026-10-19T23:23","wibLabel":"19 Okt 2026, 23:23 WIB","analisa":"Elliott (i-v, 1-5), cup & handle, Fibonacci","details":[["Harga saat chart dibuat","600,48"],["Fibonacci","1 = 641,09 | 0,786 = 617,50 | 0,618 = 599,99 | 0,5 = 582,32 | 0,382 = 560,78 | 0 = 538,07"],["Inti","label \"Fibonacci Measurement Acquired\" di 641,09. Teks: top semikonduktor sudah terbentuk sejak Juni; kalau support sekarang jebol, penurunannya besar."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2112218143498150194","orig":"Dip buyers in tech stocks, especially semiconductors, are likely to become trapped longs. Once current support levels break, this will result in a massive move lower. /  / As noted in prior posts, the top for the $SOX has been in place since we called it in June. (Ignore my “?”","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_010","now":{"img":"now_010","label":"SMH (Yahoo Finance)","postClose":"548,5","postDate":"19 Okt 26","last":"465,9","lastDate":"21 Des 26","chg":-15.05,"hi":"571,0","lo":"393,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"641,1","label":"Fib 1 (measurement)","role":"R"},{"v":"538,1","label":"Fib 0","role":"S"}]},{"num":"110","group":"older","title":"Netflix / NFLX (Daily) - Rising wedge bearish setahun lalu, retracement Fibonacci","wib":"2026-10-18T19:52","wibLabel":"18 Okt 2026, 19:52 WIB","analisa":"Setahun sebelumnya penulis membagikan analisa \"TA Matters\" yang menyorot textbook bearish rising wedge NFLX yang mencapai target golden ratio (1,618 Fibonacci), menyiratkan puncak sudah terbentuk. Chart saat ini menunjukkan NFLX turun dari puncak sekitar 134 ke area 70.","details":[["Data","Fib 0% (133,913); 23,6% (106,236); 38,2% (89,114); 50% (75,225); 61,8% (61,436); 76,4% (44,314); 100% (16,637). Harga sekitar 70, dekat Fib 50%."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2111802513619873829","orig":"NFLX: October 2025 vs October 2026 /  / One year ago this week, I shared a chart analysis for NFLX titled \"TA Matters,\" highlighting a textbook bearish rising wedge that had reached its golden ratio (1.618 Fibonacci) target. The post implied the top was in based on technical","asset":"Saham individu","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_110","now":{"img":"now_110","label":"NFLX (Yahoo Finance)","postClose":"70,53","postDate":"16 Okt 26","last":"63,07","lastDate":"21 Des 26","chg":-10.58,"hi":"70,66","lo":"56,56","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"131","group":"older","title":"DTCR / Data Center & Digital Infrastructure ETF (Weekly) - Target cup and handle tercapai, risiko kehilangan volume shelf","wib":"2026-09-14T09:21","wibLabel":"14 Sep 2026, 09:21 WIB","analisa":"Menambah konfluensi pada analisa @great_martis. Pengukuran pola cup and handle tercapai (\"Target Acquired\"). Harga dekat kehilangan volume shelf terbesar dan sudah lama kehilangan MA20 mingguan.","details":[["Data","Last 31,94. Target minimum sekitar 31,9; MA20 mingguan 28,26; Overnight 27,91. Fib handle: 0 (18,90), 0,5 (15,35), 0,618 (14,35), 0,786 (12,92), 1 (11,10). Backtest breakout sekitar 18,9."]],"nilai":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2099322656449257886","orig":"Data Center & Digital Infrastructure ETF /  / To add some confluence to @great_martis work. The measurement on cup and handle pattern was achieved. Lastly, we are close to losing the largest volume shelf & have long since lost the Weekly 20MA.  /  / DTCR-Weekly, 7th Key Financial","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"masih berjalan","img":"orig_131","now":{"img":"now_131","label":"DTCR (Yahoo Finance)","postClose":"27,22","postDate":"14 Sep 26","last":"25,06","lastDate":"21 Des 26","chg":-7.94,"hi":"28,88","lo":"22,13","events":[{"what":"target","level":"18,90","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"31,90","label":"Target minimum ~31,9 (tercapai saat posting)","role":"T"},{"v":"18,90","label":"Backtest breakout ~18,9","role":"S"}]},{"num":"068","group":"older","title":"SOX Semikonduktor (Daily) - Ujian MA50 dan resistance horizontal","wib":"2026-08-05T04:19","wibLabel":"05 Agu 2026, 04:19 WIB","analisa":"Setelah memperingatkan puncak semikonduktor, momen penentu rebound sektor ini mendekat. MA50 harian dan resistance horizontal menjadi ujian utama. Gagal di MA50 berarti rebound ini hanya rally retrace.","details":[["Data","Last 12.179,26; EMA(20) 11.930,76; MA(50) 12.733,16; MA(200) 9.284,00; resistance horizontal garis putus merah sekitar 12.700-12.750."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2084751008123727872","orig":"SOX - Daily Update /  / After calling the top of semis, as posted here and within our 7th Key community, the moment of truth is fast approaching on this hot sector's rebound. /  / The daily 50MA and horizontal resistance will be THE test. /  / Failure at the 50MA = This was a retrace rally","asset":"Semikonduktor","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_068","now":{"img":"now_068","label":"SOX (Yahoo Finance)","postClose":"12.009","postDate":"5 Agu 26","last":"10.126","lastDate":"21 Des 26","chg":-15.68,"hi":"13.350","lo":"8.129","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"12.733","label":"MA50","role":"R"},{"v":"12.700","label":"Resistance ~12.700","role":"R"}]},{"num":"079","group":"older","title":"Tesla (Monthly) - Rising wedge breakdown & MACD bear cross bulanan","wib":"2026-07-23T20:27","wibLabel":"23 Jul 2026, 20:27 WIB","analisa":"Rising wedge bulanan dengan higher tops dan even higher bottoms; setelah laporan earnings/guidance, wedge tertembus secara tegas (Rising Wedge Breakdown). MACD bulanan bear cross; pada bear cross MACD bulanan sebelumnya, TSLA kehilangan lebih dari 70%.","details":[["Data","Last sekitar 323,61 (+10,25 / +3,28% di chart). Garis wedge atas sekitar 450-an. Referensi historis: penurunan >70% setelah bear cross MACD bulanan terakhir."]],"nilai":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2080283789813567659","orig":"TSLA - Monthly  /  / • Monthly rising wedge  / • After earning/guidance wedge decisively breached / • Monthly MACD Bear cross / • Last MACD Bear cross, TSLA lost over 70%  /  / Will this time be different? I guess we will all find out!","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_079","now":{"img":"now_079","label":"TSLA (Yahoo Finance)","postClose":"319,7","postDate":"23 Jul 26","last":"391,5","lastDate":"21 Des 26","chg":22.47,"hi":"430,5","lo":"297,4","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"056","group":"older","title":"MICRON (MU, harian) - Turun 25% sejak peringatan","wib":"2026-07-13T23:52","wibLabel":"13 Jul 2026, 23:52 WIB","analisa":"resistance rail, bearish divergence","details":[["Data","MU turun 25% sejak peringatan sebelumnya. Menurutnya, ambil profit saat harga menyentuh resistance dengan bearish divergence. Semikonduktor masih lemah."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2076711296783843577","orig":"Micron Update /  / MU down 25% from this timely post urging caution! ⚠️  /  / When price meets resistance on bearish divergence you take profit. Period.  /  / While a bounce from oversold conditions is possible, traders would be wise to still tread carefully in semis. They are still technically challenged.  /  / My MU chart/commentary posted 6/25/2026","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_056","now":{"img":"now_056","label":"MU (Yahoo Finance)","postClose":"937,0","postDate":"13 Jul 26","last":"800,0","lastDate":"21 Des 26","chg":-14.62,"hi":"1.109","lo":"548,1","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"080","group":"older","title":"SOXX (Daily) - MA50 dipertahankan, bear cross 20/50, doji","wib":"2026-07-10T00:44","wibLabel":"10 Jul 2026, 00:44 WIB","analisa":"MA50 dipertahankan (bullish), tetapi ada bear cross 20/50 (bearish); harga kembali di atas MA20 dan membentuk doji/spinning top (indecision). Gap masih tersisa di bawah candle ATH. Terlalu dini menyebut THE top, tetapi terlalu mahal/terlalu stretched. Penulis menutup sebagian besar short di MA50.","details":[["Data","Last 590,59; EMA(20) 586,97; MA(50) 555,39; TEMA(20) 580,35. ADX 17,24; +DI 25,06; -DI 32,88. Support MA50 sekitar 555."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2075274911401038197","orig":"Semi Update (SOXX - Daily) /  / Wild price action all around! 🤪 /  / • 50MA defended (bullish) / • Bear cross of 20/50 (bearish) / • Price back over 20MA / • Doji/spinning top forming (neutral/indecision) / • Gap remains below ATH candle /  / Too early to call THE top but too expensive/stretched too long. /  / Me?  /  / A mere spectator after making money and covering the lion's share of my shorts yesterday at the 50MA.  /  / Will I redeploy shorts?  /  / Sure, if the charts tell me to. For now, much more interested in other sectors and single names that have been underappreciated and underowned. 7th Key, you already know those sectors and names.  /  / Happy trading!","asset":"Semikonduktor","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_080","now":{"img":"now_080","label":"SOXX, disesuaikan balik ke harga sebelum split 3:1 Nov 2026 (Yahoo Finance)","postClose":"581,3","postDate":"10 Jul 26","last":"442,6","lastDate":"21 Des 26","chg":-23.87,"hi":"596,4","lo":"354,5","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"555,0","label":"Support MA50 ~555","role":"S"}]},{"num":"012","group":"older","title":"MSTR (Strategy Inc., 1 bulan) - Sinyal jual bulanan","wib":"2026-07-08T23:46","wibLabel":"08 Jul 2026, 23:46 WIB","analisa":"ekstensi Fibonacci, perbandingan struktur 2021-2022 vs 2025","details":[["Harga saat chart dibuat","269,51"],["Level","4,236 = 521,79 | 3,618 = 447,61 | 2,618 = 327,59 | 1,618 = 207,57 | 1 = 133,39 | 0,786 = 107,71 | 0,618 = 87,54 | 0,5 = 73,38 | 0,382 = 59,22 | 0,236 = 47 | 0 = 13,37"],["Catatan","chart aslinya dibuat 1 Nov 2025 (tertulis di gambar)"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2074897878267371573","orig":"Strategy - Receipts 🧾  /  / Some listened, they avoided calamity & loss. Some took it a step further & shorted MSTR with us & minted a ton of money.💰  /  / To those who didn’t, I hope next time a monthly chart triggers a sell signal, you’ll heed its warning ⚠️  /  / Chart: 7th 🔑 on 11/25","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_012","now":{"img":"now_012","label":"MSTR (Yahoo Finance)","postClose":"93,87","postDate":"8 Jul 26","last":"57,98","lastDate":"21 Des 26","chg":-38.23,"hi":"171,2","lo":"51,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"070","group":"older","title":"SOXX (Daily) - Berjuang di MA50","wib":"2026-07-07T21:08","wibLabel":"07 Jul 2026, 21:08 WIB","analisa":"Setelah puncak semikonduktor tertebak, SOXX kesulitan di MA50. SOXX perlu mempertahankan MA50 (garis ungu/biru) atau menghadapi penurunan lebih dalam ke zona support lebih rendah. Penulis menilai semikonduktor sangat overbought dan menjadi trade paling crowded.","details":[["Data","Last 545,92; EMA(20) 588,63; MA(50) 550,55; MA(200) 379,01. Harga 545,92 sudah sedikit di bawah MA50 550,55."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2074495659177115750","orig":"Semiconductor Update… /  / We nailed the top, now $SOXX (semi ETF) is struggling at its 50MA. SOXX needs to defend its 50MA (purple line) or face a deeper drawdown into a lower support zone.  /  / Me? I think semis are incredibly overbought & the most crowded trade on the Street, hence why I shorted them at THE top.","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_070","now":{"img":"now_070","label":"SOXX, disesuaikan balik ke harga sebelum split 3:1 Nov 2026 (Yahoo Finance)","postClose":"551,7","postDate":"7 Jul 26","last":"442,6","lastDate":"21 Des 26","chg":-19.78,"hi":"596,4","lo":"354,5","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"550,5","label":"MA50","role":"S"}]},{"num":"120","group":"older","title":"SOX / Philadelphia Semiconductor (Weekly) - DI+ memotong di bawah ADX, rail atas sebagai resistance","wib":"2026-06-30T05:03","wibLabel":"30 Jun 2026, 05:03 WIB","analisa":"DI+ mingguan (hijau) memotong kembali di bawah ADX (hitam), menandakan momentum beli melemah. Rail atas channel naik jangka panjang menjadi resistance. Harga berada di dekat puncak channel setelah reli parabola.","details":[["Data","Last 13.709,66; EMA(20) 11.092,90; MA(50) 8.249,06; MA(200) 5.148,07. ADX 41,04; +DI 36,02; -DI 11,44."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2071716111284855180","orig":"Philadelphia Semi Index - SOX (Weekly) /  / TA: currently the $SOX has a weekly Di+ line (green line) crossing back under the ADX (black line).  /  / When a DI+ moves under the ADX, it indicates buying momentum is weakening.  /  / Lastly, overhead rail is resistance for any keeping score.","asset":"Semikonduktor","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_120","now":{"img":"now_120","label":"SOX (Yahoo Finance)","postClose":"14.247","postDate":"30 Jun 26","last":"10.126","lastDate":"21 Des 26","chg":-28.93,"hi":"13.844","lo":"8.129","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"101","group":"older","title":"Wendy's (Monthly) - Double top bulanan","wib":"2026-06-23T10:25","wibLabel":"23 Jun 2026, 10:25 WIB","analisa":"WEN membentuk double top pada chart bulanan (garis merah di sekitar 20-21) dan mulai turun. Penulis mengaitkannya dengan konsumen kelas bawah & menengah yang kehabisan dana untuk fast food.","details":[["Data","WEN 6,37 (-0,13 / -1,93% di chart). Resistance double top sekitar 20-21."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2069260578309202266","orig":"The same company that asked us \"Where's the Beef?\", is unfortunately one that comes with a double top.  /  / Let's face it, fast food is for the the lower & middle class consumer. Sadly, both groups are tapping out as they don't have extra money to spend on Fast Food. Let's hope they spend what they do have on some veggies, especially considering the only thing going down faster than this fast food joints stock is the health of Americans.","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_101","now":{"img":"now_101","label":"WEN (Yahoo Finance)","postClose":"6,26","postDate":"23 Jun 26","last":"9,70","lastDate":"21 Des 26","chg":54.95,"hi":"9,89","lo":"5,94","events":[],"offchart":["Resistance double top ~20-21 20,50"],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"20,50","label":"Resistance double top ~20-21","role":"R"}]},{"num":"014","group":"older","title":"SOXX (iShares Semiconductor ETF, 1 minggu) - Target 4,236 Fib","wib":"2026-06-03T20:15","wibLabel":"03 Jun 2026, 20:15 WIB","analisa":"ekstensi Fibonacci, MA Ribbon","details":[["Harga saat chart dibuat","605,02"],["Level","4,272 = 659,62 | 2 = 387,68 | 1,272 = 300,54 | 1 = 267,98 | 0,786 = 242,37 | 0,618 = 215,13 | 0,5 = 194,01 | 0,382 = 176,53 | 0 = 148,29"],["Teks postingan","\"When do semi's top? When we hit the 4.236 Fib\""],["Catatan","chart menulis 4,272, teks menulis 4,236"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2062161167007502767","orig":"From one of our 7th Key Friends, Vinny D! 🙌  /  / When do semi’s top? 🙋‍♂️  /  / When we hit the 4.236 Fib /  / Wait for it !","asset":"Semikonduktor","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_014","now":{"img":"now_014","label":"SOXX, disesuaikan balik ke harga sebelum split 3:1 Nov 2026 (Yahoo Finance)","postClose":"615,7","postDate":"3 Jun 26","last":"442,6","lastDate":"21 Des 26","chg":-28.12,"hi":"655,9","lo":"354,5","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"659,6","label":"Level 4,272","role":"R"}]},{"num":"015","group":"older","title":"AMZN (Amazon, 1 bulan) - Fibonacci & bear cross MACD","wib":"2026-02-18T05:03","wibLabel":"18 Feb 2026, 05:03 WIB","analisa":"Fibonacci retracement, dua bear cross MACD (Agu 2021 dan Des 2025)","details":[["Harga saat chart dibuat","201,15"],["Fibonacci","1,618 = 255,51 | 1 = 189,05 | 0,786 = 166,04 | 0,618 = 147,97 | 0,5 = 135,28 | 0,382 = 122,59 | 0,236 = 106,89 | 0 = 81,51"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2023881077946020177","orig":"Smart man….","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_015","now":{"img":"now_015","label":"AMZN (Yahoo Finance)","postClose":"204,8","postDate":"18 Feb 26","last":"269,6","lastDate":"21 Des 26","chg":31.66,"hi":"287,2","lo":"199,1","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"018","group":"older","title":"AMD (1 hari) - Pola M / Double Top","wib":"2026-02-04T05:31","wibLabel":"04 Feb 2026, 05:31 WIB","analisa":"double top (pola M), neckline, Fibonacci","details":[["Harga saat chart dibuat","242,11"],["Fibonacci","1,272 = 269,15 (garis puncak ganda) | 1 = 228,02 | 0,786 = 195,66 | 0,618 = 170,25 | 0,5 = 152,41 | 0,382 = 134,57 | 0,236 = 112,49"],["Inti","inset menjelaskan pola M dengan neckline dan titik breakout"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2018814753112793513","orig":"a “M” d  /  / Wonder if this is trying to tell us something? 🤔","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_018","now":{"img":"now_018","label":"AMD (Yahoo Finance)","postClose":"200,2","postDate":"4 Feb 26","last":"504,9","lastDate":"21 Des 26","chg":152.23,"hi":"658,5","lo":"188,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"269,1","label":"Fib 1,272 (puncak ganda)","role":"R"}]},{"num":"025","group":"older","title":"SOX (Philadelphia Semiconductor, 1 hari) - Measured move tercapai","wib":"2026-01-16T01:03","wibLabel":"16 Jan 2026, 01:03 WIB","analisa":"Fibonacci retracement / measured move","details":[["Harga saat chart dibuat","7.971,40"],["Fibonacci","1 = 7.997,80 | 0,786 = 7.716,26 | 0,618 = 7.495,23 | 0,5 = 7.333,99 | 0,382 = sekitar 7.184 | 0,236 = 6.992,58 | 0 = 6.682,17"],["Inti","label \"Up 30% since Thanksgiving\", tanda \"?\" di puncak"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2011861771896934704","orig":"Keep an eye on $SOX. After a 30% ride since Thanksgiving, a measured move has been achieved. Wild times!","asset":"Semikonduktor","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_025","now":{"img":"now_025","label":"SOX (Yahoo Finance)","postClose":"7.927","postDate":"16 Jan 26","last":"10.126","lastDate":"21 Des 26","chg":27.73,"hi":"14.655","lo":"7.084","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"7.998","label":"Fib 1","role":"R"}]},{"num":"041","group":"older","title":"NVDA - Level kunci $180","wib":"2025-11-17T22:58","wibLabel":"17 Nov 2025, 22:58 WIB","analisa":"Fibonacci, support","details":[["Data","$180 adalah level utama karena harga beberapa kali memantul di sana, dan itu level Fibonacci besar pertama"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1990449480534233286","orig":"NVDA's $180 is THE level to watch. We have bounced on it several times, and note this is the first big Fibonacci level. /  / Have a great Monday! /  / Source: LSEG","asset":"Semikonduktor","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_041","now":{"img":"now_041","label":"NVDA (Yahoo Finance)","postClose":"186,6","postDate":"17 Nov 25","last":"141,4","lastDate":"21 Des 26","chg":-24.2,"hi":"243,4","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"180,0","label":"Level kunci 180","role":"S"}]}];

const ASSETS = ["Semikonduktor", "Saham individu"];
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
    <Page title="Semikonduktor & saham individu | @JTheretohelp1" summary="Chart semikonduktor dan saham individu dari @JTheretohelp1, lengkap dengan chart asli, chart versi harga sekarang, level kunci, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Semikonduktor & saham individu</div>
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
                <FilterRow title="Aset" options={ASSETS} value={asset} onChange={setAsset} counts={count("asset")} colors={ASSET_COLOR} />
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
