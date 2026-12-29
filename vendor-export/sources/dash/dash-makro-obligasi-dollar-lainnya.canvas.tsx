import { Page, Image, useState, useMemo, useEffect, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_c2":{"s":"makro_orig","x":0.0,"y":0.022432,"w":0.25,"h":0.097698,"ar":1.93353},"orig_019":{"s":"makro_orig","x":0.324219,"y":0.0,"w":0.101562,"h":0.142857,"ar":0.53719},"orig_020":{"s":"makro_orig","x":0.572656,"y":0.0,"w":0.104688,"h":0.142857,"ar":0.55372},"orig_021":{"s":"makro_orig","x":0.75,"y":0.030401,"w":0.25,"h":0.082054,"ar":2.30216},"orig_022":{"s":"makro_orig","x":0.0,"y":0.174734,"w":0.25,"h":0.079103,"ar":2.38806},"orig_026":{"s":"makro_orig","x":0.25,"y":0.149351,"w":0.25,"h":0.129575,"ar":1.45786},"orig_029":{"s":"makro_orig","x":0.5,"y":0.17621,"w":0.25,"h":0.075856,"ar":2.49027},"orig_037":{"s":"makro_orig","x":0.75,"y":0.171192,"w":0.25,"h":0.086187,"ar":2.19178},"orig_045":{"s":"makro_orig","x":0.0,"y":0.315821,"w":0.25,"h":0.082645,"ar":2.28571},"orig_049":{"s":"makro_orig","x":0.25,"y":0.308146,"w":0.25,"h":0.097698,"ar":1.93353},"orig_050":{"s":"makro_orig","x":0.5,"y":0.308146,"w":0.25,"h":0.097698,"ar":1.93353},"orig_051":{"s":"makro_orig","x":0.75,"y":0.308737,"w":0.25,"h":0.096812,"ar":1.95122},"orig_052":{"s":"makro_orig","x":0.0,"y":0.446871,"w":0.25,"h":0.106257,"ar":1.77778},"orig_057":{"s":"makro_orig","x":0.25,"y":0.457792,"w":0.25,"h":0.084416,"ar":2.23776},"orig_059":{"s":"makro_orig","x":0.5,"y":0.434179,"w":0.25,"h":0.131641,"ar":1.43498},"orig_063":{"s":"makro_orig","x":0.75,"y":0.458973,"w":0.25,"h":0.082054,"ar":2.30216},"orig_078":{"s":"makro_orig","x":0.0,"y":0.603896,"w":0.25,"h":0.077627,"ar":2.43346},"orig_087":{"s":"makro_orig","x":0.25,"y":0.588548,"w":0.25,"h":0.108619,"ar":1.73913},"orig_089":{"s":"makro_orig","x":0.5,"y":0.606257,"w":0.25,"h":0.0732,"ar":2.58065},"orig_094":{"s":"makro_orig","x":0.766016,"y":0.571429,"w":0.217969,"h":0.142857,"ar":1.15289},"orig_106":{"s":"makro_orig","x":0.0,"y":0.727863,"w":0.25,"h":0.115407,"ar":1.63683},"orig_124":{"s":"makro_orig","x":0.25,"y":0.744687,"w":0.25,"h":0.082054,"ar":2.30216},"orig_127":{"s":"makro_orig","x":0.530469,"y":0.714286,"w":0.189062,"h":0.142857,"ar":1.0},"orig_128":{"s":"makro_orig","x":0.75,"y":0.74026,"w":0.25,"h":0.090909,"ar":2.07792},"orig_130":{"s":"makro_orig","x":0.0,"y":0.884593,"w":0.25,"h":0.087662,"ar":2.15488},"orig_132":{"s":"makro_orig","x":0.260547,"y":0.857143,"w":0.228906,"h":0.142857,"ar":1.21074},"now_c2":{"s":"makro_now","x":0.0,"y":0.0,"w":0.249609,"h":0.166667,"ar":1.67277},"now_019":{"s":"makro_now","x":0.25,"y":0.0,"w":0.249609,"h":0.166667,"ar":1.67277},"now_020":{"s":"makro_now","x":0.5,"y":0.0,"w":0.249609,"h":0.166667,"ar":1.67277},"now_021":{"s":"makro_now","x":0.75,"y":0.0,"w":0.249609,"h":0.166667,"ar":1.67277},"now_022":{"s":"makro_now","x":0.0,"y":0.166667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_026":{"s":"makro_now","x":0.25,"y":0.166667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_029":{"s":"makro_now","x":0.5,"y":0.166667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_045":{"s":"makro_now","x":0.75,"y":0.166667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_049":{"s":"makro_now","x":0.0,"y":0.333333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_050":{"s":"makro_now","x":0.25,"y":0.333333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_051":{"s":"makro_now","x":0.5,"y":0.333333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_052":{"s":"makro_now","x":0.75,"y":0.333333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_057":{"s":"makro_now","x":0.0,"y":0.5,"w":0.249609,"h":0.166667,"ar":1.67277},"now_059":{"s":"makro_now","x":0.25,"y":0.5,"w":0.249609,"h":0.166667,"ar":1.67277},"now_063":{"s":"makro_now","x":0.5,"y":0.5,"w":0.249609,"h":0.166667,"ar":1.67277},"now_078":{"s":"makro_now","x":0.75,"y":0.5,"w":0.249609,"h":0.166667,"ar":1.67277},"now_087":{"s":"makro_now","x":0.0,"y":0.666667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_089":{"s":"makro_now","x":0.25,"y":0.666667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_106":{"s":"makro_now","x":0.5,"y":0.666667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_124":{"s":"makro_now","x":0.75,"y":0.666667,"w":0.249609,"h":0.166667,"ar":1.67277},"now_127":{"s":"makro_now","x":0.0,"y":0.833333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_128":{"s":"makro_now","x":0.25,"y":0.833333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_130":{"s":"makro_now","x":0.5,"y":0.833333,"w":0.249609,"h":0.166667,"ar":1.67277},"now_132":{"s":"makro_now","x":0.75,"y":0.833333,"w":0.249609,"h":0.166667,"ar":1.67277},"thumb_c2":{"s":"makro_th","x":0.0,"y":0.022706,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_019":{"s":"makro_th","x":0.32375,"y":0.0,"w":0.10125,"h":0.142857,"ar":0.53642},"thumb_020":{"s":"makro_th","x":0.5725,"y":0.0,"w":0.10375,"h":0.142857,"ar":0.54967},"thumb_021":{"s":"makro_th","x":0.75,"y":0.030274,"w":0.25,"h":0.082308,"ar":2.29885},"thumb_022":{"s":"makro_th","x":0.0,"y":0.175024,"w":0.25,"h":0.078524,"ar":2.40964},"thumb_026":{"s":"makro_th","x":0.25,"y":0.14948,"w":0.25,"h":0.129612,"ar":1.45985},"thumb_029":{"s":"makro_th","x":0.5,"y":0.17597,"w":0.25,"h":0.075686,"ar":2.5},"thumb_037":{"s":"makro_th","x":0.75,"y":0.171239,"w":0.25,"h":0.086093,"ar":2.1978},"thumb_045":{"s":"makro_th","x":0.0,"y":0.315989,"w":0.25,"h":0.082308,"ar":2.29885},"thumb_049":{"s":"makro_th","x":0.25,"y":0.30842,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_050":{"s":"makro_th","x":0.5,"y":0.30842,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_051":{"s":"makro_th","x":0.75,"y":0.30842,"w":0.25,"h":0.0965,"ar":1.96078},"thumb_052":{"s":"makro_th","x":0.0,"y":0.446547,"w":0.25,"h":0.10596,"ar":1.78571},"thumb_057":{"s":"makro_th","x":0.25,"y":0.4579,"w":0.25,"h":0.084201,"ar":2.24719},"thumb_059":{"s":"makro_th","x":0.5,"y":0.434248,"w":0.25,"h":0.131504,"ar":1.43885},"thumb_063":{"s":"makro_th","x":0.75,"y":0.458846,"w":0.25,"h":0.082308,"ar":2.29885},"thumb_078":{"s":"makro_th","x":0.0,"y":0.603595,"w":0.25,"h":0.077578,"ar":2.43902},"thumb_087":{"s":"makro_th","x":0.25,"y":0.588458,"w":0.25,"h":0.108798,"ar":1.73913},"thumb_089":{"s":"makro_th","x":0.5,"y":0.606433,"w":0.25,"h":0.072848,"ar":2.5974},"thumb_094":{"s":"makro_th","x":0.76625,"y":0.571429,"w":0.2175,"h":0.142857,"ar":1.15232},"thumb_106":{"s":"makro_th","x":0.0,"y":0.727531,"w":0.25,"h":0.115421,"ar":1.63934},"thumb_124":{"s":"makro_th","x":0.25,"y":0.74456,"w":0.25,"h":0.082308,"ar":2.29885},"thumb_127":{"s":"makro_th","x":0.53,"y":0.714286,"w":0.18875,"h":0.142857,"ar":1.0},"thumb_128":{"s":"makro_th","x":0.75,"y":0.73983,"w":0.25,"h":0.090823,"ar":2.08333},"thumb_130":{"s":"makro_th","x":0.0,"y":0.884579,"w":0.25,"h":0.087985,"ar":2.15054},"thumb_132":{"s":"makro_th","x":0.26125,"y":0.857143,"w":0.2275,"h":0.142857,"ar":1.2053}};

const SHEETS: Record<string, string> = {
  "makro_now": "../assets/78d9e37657e087f18a248484.webp",
  "makro_orig": "../assets/13a79f842bc77e058766196d.webp",
  "makro_th": "../assets/66f6cae32d668241ddbfbf42.jpg",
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

const DATA: Card[] = [{"num":"C2","group":"backup","title":"Global Dow (analogi tanduk)","wib":"2026-12-16T00:55","wibLabel":"16 Des 2026, 00:55 WIB","analisa":"Global Dow: penulis menanyakan hasil panggilannya dan menekankan bahwa 7th Key memprediksi sebelum kejadian, bukan setelahnya. Chart memperlihatkan analogi bentuk \"tanduk\" (horn) pada jangka panjang.","details":[["Data","Tidak ada level harga yang ditulis di teks postingan."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2132897361538220164","orig":"Global Dow\nHow did we do? Anyone can prognosticate about the future AFTER it occurs? We do it BEFORE it occurs. \nSource: 7th Key Financial","asset":"Lainnya","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_c2","now":{"img":"now_c2","label":"Dow Jones Global Index ^W1DOW (Yahoo Finance)","postClose":"769,5","postDate":"16 Des 26","last":"801,8","lastDate":"23 Des 26","chg":4.19,"hi":"805,6","lo":"769,6","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"049","group":"older","title":"XLK (ETF teknologi, kuartalan) - Titik infleksi kritis","wib":"2026-10-17T00:49","wibLabel":"17 Okt 2026, 00:49 WIB","analisa":"Elliott Wave","details":[["Data","menurutnya Nasdaq dan S&P 500 di titik kritis; beberapa sinyal teknikal menunjukkan puncak besar sudah terkonfirmasi atau di tahap akhir"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2111152478125232375","orig":"XLK Quarterly Chart Update: /  / We have reached a critical inflection point for both the Nasdaq and the S&P 500. Current technical data indicates a strong confluence of signals, suggesting that a major market top is either confirmed or in the final stages of formation. /  / Investors currently face a pivotal decision: align with our latest market analysis to hedge against impending shifts, or maintain current exposure and risk significant impact from anticipated volatility. /  / Having successfully identified key market cycles, I am transitioning to a defensive posture—a move supported by the bearish signals emerging on the quarterly XLK chart. For those unfamiliar, the XLK (Technology Select Sector SPDR® Fund) tracks the performance of the Technology Select Sector Index, representing the technology component of the S&P 500. /  / I invite you to subscribe to our complimentary Key Report to stay informed as these developments unfold. Please register by November 1 to secure your access to this FREE resource before it is gone. /  / Wishing you a productive and restful weekend.😊 /  / Chart Source: 7th Key Financial","asset":"Lainnya","tf":"Kuartalan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_049","now":{"img":"now_049","label":"XLK (Yahoo Finance)","postClose":"183,5","postDate":"16 Okt 26","last":"168,6","lastDate":"21 Des 26","chg":-8.11,"hi":"191,6","lo":"148,1","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"026","group":"older","title":"US 10-YEAR YIELD (kuartalan) - 10% 10-Year Yield?!","wib":"2026-10-05T22:44","wibLabel":"05 Okt 2026, 22:44 WIB","analisa":"Fibonacci retracement bull market obligasi (sumber chart: Bloomberg)","details":[["Data","61,8% retracement sekitar 9,5-10% | 38,2% retracement sekitar 5,7%"],["Teks postingan","0,382 dan 0,618 adalah target potensial yield, tapi ia tidak bilang pasti terjadi"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2107134962436911187","orig":"10% 10-Year Yield ?! /  / While I am not suggesting this will necessarily occur, the Fibonacci retracement from the most recent bond bull market—which has since transitioned into a bear market—highlights the .382 and .618 levels as potential targets for interest rates. I would like","asset":"Obligasi/yield","tf":"Kuartalan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_026","now":{"img":"now_026","label":"US 10Y yield (Yahoo Finance)","postClose":"5,31%","postDate":"5 Okt 26","last":"5,01%","lastDate":"21 Des 26","chg":-5.67,"hi":"5,36%","lo":"4,80%","events":[],"offchart":["Target 0,618 ~9,5% 9,50%","Target 0,618 ~10% 10,00%"],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"9,50%","label":"Target 0,618 ~9,5%","role":"T"},{"v":"10,00%","label":"Target 0,618 ~10%","role":"T"},{"v":"5,70%","label":"Target 0,382 ~5,7%","role":"T"}]},{"num":"050","group":"older","title":"XLF (ETF finansial, bulanan) - Rising wedge & evening star","wib":"2026-10-05T21:21","wibLabel":"05 Okt 2026, 21:21 WIB","analisa":"rising wedge, pola candle","details":[["Data","rising wedge dengan evening star bearish di close bulan sebelumnya"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2107113887757644085","orig":"Banks, XLF - Monthly /  / Jason shares intriguing data for those interested. /  / Technically, the XLF has a rising wedge and recently formed a bearish evening star on last month’s close. /  / Thanks for the analysis @jasongoepfert /  / Source: 7th🔑","asset":"Lainnya","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_050","now":{"img":"now_050","label":"XLF (Yahoo Finance)","postClose":"53,88","postDate":"5 Okt 26","last":"54,95","lastDate":"21 Des 26","chg":1.99,"hi":"60,04","lo":"52,49","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"022","group":"older","title":"CAC 40 (6 minggu) - Market Top Confirmed","wib":"2026-10-02T06:36","wibLabel":"02 Okt 2026, 06:36 WIB","analisa":"Fibonacci dari 1988 ke puncak 2000 dan low 2002, breakdown ascending wedge","details":[["Harga saat chart dibuat","7.835,32"],["Fibonacci","1 = 8.530,31 | 0,786 = 7.209,11 | 0,618 = 6.171,92 | 0,5 = 5.443,41 | 0,382 = 4.714,90 | 0,236 = 3.813,52 | 0 = 2.356,51"],["Inti","anotasi \"Breach of support\". Teks: breakdown bearish dari ascending wedge multi-tahun sudah terkonfirmasi."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2105803996074070455","orig":"CAC40 = Market Top Confirmed 🇫🇷  /  / The CAC 40 index began trading in 1988. Applying a Fibonacci measurement from its inception to the 2000 peak and back to the 2002 bear market low reaches a precise technical target for France's stock market. /  / We now have confirmation of a significant bearish breakdown from a multi-year ascending wedge pattern in the CAC 40. This trend is not isolated to France; the German DAX has also reached a pivotal technical top, indicating broader weakness across European markets. /  / Historically, both the CAC 40 and the German DAX peaked and bottomed concurrently with major U.S. indexes during the dot-com bubble and the Global Financial Crisis. Consequently, these developments in Europe may have broader global market implications. /  / To recap:  /  / • CAC 40 has officially topped / • And a high likelihood the DAX has as well /  / Feel free to keep this receipt 🧾  /  / Source: 7th Key Financial","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_022","now":{"img":"now_022","label":"CAC 40 (Yahoo Finance)","postClose":"7.897","postDate":"2 Okt 26","last":"8.222","lastDate":"21 Des 26","chg":4.11,"hi":"8.406","lo":"7.679","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"7.209","label":"Fib 0,786","role":"S"}]},{"num":"051","group":"older","title":"RUSSELL 2000 (bulanan) - Bisnis kecil melambat","wib":"2026-09-30T23:39","wibLabel":"30 Sep 2026, 23:39 WIB","analisa":"candle gravestone bulanan","details":[["Data","menurutnya Russell 2000 menunjukkan ekonomi yang lebih luas, terutama bisnis kecil, melambat tajam"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2105336778940924284","orig":"Russell 2000, Monthly /  / While much of the market’s attention remains focused on the AI trade, other areas of the market suggest the broader economy—particularly small businesses—is slowing dramatically. /  / This trend is increasingly clear on the Russell 2000 monthly price chart. /  / From a technical perspective, last month’s Gravestone Doji candlestick pattern is set to be validated at today’s close. Furthermore, we are going to get an ominous RSI/RSI MA Bear cross. The previous monthly RSI/RSI Moving Average bear cross was followed by a sharp 28% drawdown in Small Caps. /  / Please note: The Russell is not the only bearish one of the bunch: The Dow Jones Industrial Average will also confirm last month’s bearish shooting star at today’s monthly close. /  / Have a wonderful Wednesday! 😊 /  / Source: 7th Key Financial","asset":"Lainnya","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_051","now":{"img":"now_051","label":"Russell 2000 (Yahoo Finance)","postClose":"2.797","postDate":"30 Sep 26","last":"2.696","lastDate":"21 Des 26","chg":-3.62,"hi":"2.875","lo":"2.576","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"130","group":"older","title":"US Dollar Index (Weekly) - GMMA berbalik & broadening wedge, bottom DXY = top Bitcoin","wib":"2026-09-24T07:04","wibLabel":"24 Sep 2026, 07:04 WIB","analisa":"DXY akan terus mengejutkan banyak orang. GMMA mingguan berbalik dan reversal broadening wedge sedang berlangsung, yang akan menjadi masalah bagi bull Bitcoin. Lingkaran menandai bottom DXY yang bertepatan dengan top Bitcoin; inset menunjukkan skema Bottom Broadening Wedge di channel harga multi-tahun.","details":[["Data","DXY 101,121 (+0,01%). Channel multi-tahun sekitar 93-99 (bawah) dan 106-114 (atas); garis tren oranye di sekitar 104-106."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2102911972295532856","orig":"The DXY will continue to surprise many.  /  / Given weekly GMMA’s turning & a broadening wedge reversal in play, this is going to be problematic for Bitcoin Bulls.  /  / I’m telling you this as one who called the DXY low & past tops & bottoms in Bitcoin.  /  / Source: 7th Key Financial","asset":"DXY/FX","tf":"Mingguan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_130","now":{"img":"now_130","label":"DXY (Yahoo Finance)","postClose":"101,3","postDate":"24 Sep 26","last":"106,3","lastDate":"23 Des 26","chg":4.97,"hi":"106,7","lo":"100,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"094","group":"older","title":"TA Quiz (Elliott) - Pola koreksi A-B-C dengan proyeksi gelombang C","wib":"2026-09-20T04:44","wibLabel":"20 Sep 2026, 04:44 WIB","analisa":"Kuis TA: penulis meminta pembaca menebak pola yang dichart dan implikasinya, plus bonus menebak asetnya. Chart menunjukkan koreksi Elliott A-B-C dengan gelombang C dalam struktur (1)-(5) menuju resistance garis putus atas; panel bawah adalah skema dengan short entry saat breakdown dan stop-loss di atas puncak C.","details":[["Data","Tidak ada level harga terbaca (skala tanpa angka). Kunci: resistance garis putus atas gelombang C; short entry di breakdown garis putus bawah; stop-loss di atas puncak C."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2101427237408891125","orig":"TA Quiz… /  / Name the pattern I’ve charted below and its implications. /  / For bonus points, name the asset I am assigning it to.","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"tidak tersedia","img":"orig_094","now":null,"levels":[]},{"num":"029","group":"older","title":"DXY (6 minggu) - ABC di price channel","wib":"2026-09-19T00:57","wibLabel":"19 Sep 2026, 00:57 WIB","analisa":"price channel, pola ABC, Fibonacci","details":[["Harga saat chart dibuat","97,147"],["Fibonacci","0 = 110,071 | 0,236 = 108,645 | 0,382 = 104,526 | 0,5 = 102,819 | 0,618 = 101,19 | 0,786 = 98,661 | 1 = 95,554 (dilingkari di dasar)"],["Catatan","chart dibuat 31 Jan 2026. Teks: DXY berpotensi naik lagi."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2101007740244001009","orig":"DXY up 8 days in a row... /  / It is interesting to observe how these market dynamics unfold. Frankly, as I have emphasized for months since the low was identified on this feed, the DXY appears poised for further upside. The chart provided below was generated in January 2025, and the","asset":"DXY/FX","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_029","now":{"img":"now_029","label":"DXY (Yahoo Finance)","postClose":"100,2","postDate":"18 Sep 26","last":"106,3","lastDate":"23 Des 26","chg":6.09,"hi":"106,7","lo":"100,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"95,55","label":"Fib 1 (dasar)","role":"S"}]},{"num":"052","group":"older","title":"XLF (ETF finansial, 2 minggu) - Rising wedge & RSI divergence","wib":"2026-09-16T01:16","wibLabel":"16 Sep 2026, 01:16 WIB","analisa":"rising wedge, RSI bearish divergence","details":[["Data","menurutnya sektor finansial tidak bullish"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2099925316001050823","orig":"XLF, 2-Week /  / Some people will tell you Financial’s are bullish here, I’m not one of those people.  /  / Rising Wedge on RSI Bearish Divergence /  / Note: The technical analysis is mine. However, I’d like to thank @grok for formatting this chart so that context and content are not lost.","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_052","now":{"img":"now_052","label":"XLF (Yahoo Finance)","postClose":"55,93","postDate":"16 Sep 26","last":"54,95","lastDate":"21 Des 26","chg":-1.75,"hi":"60,04","lo":"52,49","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"127","group":"older","title":"US Dollar Index (Monthly) - Bottom broadening wedge, uji channel multi-tahun","wib":"2026-09-15T01:28","wibLabel":"15 Sep 2026, 01:28 WIB","analisa":"Penulis sama-sama bullish dollar sejak low-nya. Bottom broadening wedge dengan uji channel harga multi-tahun, ditambah semua orang bearish: setup sempurna untuk rally contrarian. Inset menunjukkan skema Bottom Broadening Wedge.","details":[["Data","DXY 99,423 (+0,33%). Support channel sekitar 96-98; resistance sekitar 100,5-104."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2099565918800040246","orig":"DXY /  / @forexstophunter flexing! 💪  /  / Love it, Dale!  /  / Fwiw, we are equally bullish the greenback since its lows. Bottom Broadening wedge with a test of the multiyear price channel. Add to that everyone is bearish. Perfect setup for a contrarian rally!","asset":"DXY/FX","tf":"Bulanan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_127","now":{"img":"now_127","label":"DXY (Yahoo Finance)","postClose":"99,65","postDate":"15 Sep 26","last":"106,3","lastDate":"23 Des 26","chg":6.7,"hi":"106,7","lo":"99,54","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"078","group":"older","title":"TLT / US 20-Year Bond (Weekly) - Descending triangle breakdown, pola continuation","wib":"2026-09-14T08:34","wibLabel":"14 Sep 2026, 08:34 WIB","analisa":"Satu setengah bulan kemudian, TLT menembus rail bawah yang diperingatkan dan obligasi turun cukup jauh (lingkaran merah). Descending triangle ini bukan akhir gerakan; bila terkonfirmasi, ini pola continuation dan Treasury berpotensi jauh lebih rendah.","details":[["Data","Last 80,87 (+0,09 / +0,11%); bid 80,87 / ask 80,88; overnight 80,88. Support datar (flat lower trendline) sekitar 82; breakdown di bawahnya."]],"nilai":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2099310691702227083","orig":"A month and a half later, TLT has breached the rail I warned about, and bonds have moved considerably lower. /  / However, this descending triangle is not the end of a move. If confirmed, it is a continuation pattern and Treasuries have much lower to go. /  / Source: 7th Key Financial","asset":"Obligasi/yield","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_078","now":{"img":"now_078","label":"TLT (Yahoo Finance)","postClose":"80,93","postDate":"14 Sep 26","last":"79,98","lastDate":"21 Des 26","chg":-1.17,"hi":"82,81","lo":"76,43","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"82,00","label":"Support datar ~82","role":"S"}]},{"num":"087","group":"older","title":"US 10Y Real Yield - Pola konsolidasi di puncak range","wib":"2026-08-19T21:34","wibLabel":"19 Agu 2026, 21:34 WIB","analisa":"Real rates lebih mirip pola konsolidasi daripada sesuatu yang akan berbalik turun. Penulis memperingatkan agar tidak ikut narasi bahwa berita terbaru dari Treasury akan mendorong pasar lebih tinggi.","details":[["Data","Last 2,3984%. Range konsolidasi (kotak merah) kira-kira 1,5% - 2,5%; harga saat ini di dekat batas atas range."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2090085115326083195","orig":"Real Rates look more like a consolidation pattern than anything looking to turn lower. I’d be careful jumping on the narrative that the latest news out of the Treasury carries markets higher. The level of rhetoric and misinformation is astounding. You’ve been warned ⚠️  /  / 10-year Real Yields","asset":"Obligasi/yield","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_087","now":{"img":"now_087","label":"US 10Y real yield / TIPS 10Y (FRED DFII10)","postClose":"2,35%","postDate":"19 Agu 26","last":"2,87%","lastDate":"21 Des 26","chg":22.13,"hi":"2,95%","lo":"2,32%","events":[],"offchart":["Batas bawah range 1,5% 1,50%"],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"1,50%","label":"Batas bawah range 1,5%","role":"S"},{"v":"2,50%","label":"Batas atas range 2,5%","role":"R"}]},{"num":"128","group":"older","title":"USD/JPY (Daily) - Analog intervensi April memproyeksikan kenaikan","wib":"2026-08-04T20:59","wibLabel":"04 Agu 2026, 20:59 WIB","analisa":"Perbandingan intervensi USDJPY saat ini dengan intervensi April. Bila mengikuti jalur serupa, USDJPY menuju lebih tinggi (\"They're going to need a bigger bazooka\"). Proyeksi naik dari sekitar 160 ke sekitar 165 pada akhir September. Sumber: Goldman Sachs.","details":[["Data","USDJPY aktual sekitar 160 setelah intervensi 30 Jul; proyeksi sekitar 165 pada akhir September 2026."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2084640496874385481","orig":"USDJPY /  / Since Forex intervention is on the mind of many, attached is the comparison of the current intervention in USDJPY versus the intervention in April. Should this take a similar path, USDJPY is headed higher.  /  / (They're going to need a bigger bazooka) /  / Source: Goldman Sachs","asset":"DXY/FX","tf":"Harian","bias":"Bullish","status":"masih berjalan","img":"orig_128","now":{"img":"now_128","label":"USD/JPY (Yahoo Finance)","postClose":"157,5","postDate":"4 Agu 26","last":"161,6","lastDate":"23 Des 26","chg":2.61,"hi":"162,2","lo":"152,9","events":[{"what":"target","level":"165,0","hit":null,"dir":"naik","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"165,0","label":"Proyeksi ~165 (akhir Sep 2026)","role":"T"}]},{"num":"057","group":"older","title":"KOSPI - Ascending broadening wedge","wib":"2026-07-13T11:20","wibLabel":"13 Jul 2026, 11:20 WIB","analisa":"broadening wedge, bearish divergence","details":[["Data","KOSPI turun 25% sejak peringatan bulan sebelumnya. Menurutnya KOSPI adalah barometer semikonduktor global."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2076522136148066346","orig":"How are we looking since our warning last month? ⚠️ /  / The KOSPI is now down 25%! /  / Classic ascending broadening wedge with bearish divergence. This matters, as the KOSPI is a barometer for the global semiconductor sector. /  / Too far, too fast tends to result in a very violent","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_057","now":{"img":"now_057","label":"KOSPI (Yahoo Finance)","postClose":"6.807","postDate":"13 Jul 26","last":"5.217","lastDate":"23 Des 26","chg":-23.35,"hi":"7.424","lo":"4.587","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"132","group":"older","title":"VIX (Daily) - Reset ke MA200, potensi hammer harian","wib":"2026-04-15T00:01","wibLabel":"15 Apr 2026, 00:01 WIB","analisa":"Saat pelaku pasar full bull, VIX sudah sepenuhnya reset dan kini bertumpu di MA200, dengan potensi candle hammer harian. Bisa jadi tidak berarti, bisa jadi berarti.","details":[["Data","Last 18,40; EMA(20) 22,96; MA(50) 22,43; MA(200) 18,17. MACD -0,992."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2044098635860775329","orig":"As market participants go full bull mode, the $VIX has fully reset and now rests upon its 200MA, with a potential daily hammer candle in the offing. /  / Could be nothing, could be something. /  / I guess we'll all find out soon enough…","asset":"Lainnya","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_132","now":{"img":"now_132","label":"VIX (Yahoo Finance)","postClose":"18,17","postDate":"15 Apr 26","last":"17,00","lastDate":"21 Des 26","chg":-6.44,"hi":"40,03","lo":"13,80","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"18,17","label":"MA200","role":"S"}]},{"num":"019","group":"older","title":"KOSPI (1 bulan) - KOSPI Halted","wib":"2026-02-02T16:27","wibLabel":"02 Feb 2026, 16:27 WIB","analisa":"Fibonacci ABC, gerak parabola","details":[["Harga saat chart dibuat","4.949,67"],["Fibonacci","1,618 = 5.184,21 | 1 = 4.018,89 | 0,786 = 3.615,37 | 0,618 = 3.298,59 | 0,5 = 3.076,08 | 0,382 = 2.853,58 | 0,236 = 2.578,28 | 0 = 2.133,27"],["Inti","anotasi \"-5,3% Before halted\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2018254829437538419","orig":"KOSPI Halted  /  / When a market goes parabolic, one MUST expect a violent pullback.  /  / I can take you through MANY more markets that are going to have violent moves, but I digress.  /  / Now ask yourself a question, “if an exchange gets halted, who’s going to stick around once it opens?","asset":"Lainnya","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_019","now":{"img":"now_019","label":"KOSPI (Yahoo Finance)","postClose":"4.950","postDate":"2 Feb 26","last":"5.217","lastDate":"23 Des 26","chg":5.41,"hi":"9.386","lo":"4.587","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"5.184","label":"Fib 1,618","role":"R"}]},{"num":"020","group":"older","title":"NIKKEI 225 (mingguan) - Shooting Star di 1,272","wib":"2026-01-20T10:38","wibLabel":"20 Jan 2026, 10:38 WIB","analisa":"Fibonacci, shooting star, bearish divergence","details":[["Harga saat chart dibuat","52.994"],["Fibonacci","1,272 = 53.975 | 0,786 = 51.697 | 0,618 = 50.909 | 0,5 = 50.356 | 0,382 = 49.802 | 0,236 = 49.118 | 0 = 48.011"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2013456025295220869","orig":"Nikkei- Weekly  /  / When you wish upon a star 💫  /  / Makes no difference who you are…","asset":"Lainnya","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_020","now":{"img":"now_020","label":"Nikkei 225 (Yahoo Finance)","postClose":"52.991","postDate":"20 Jan 26","last":"60.252","lastDate":"23 Des 26","chg":13.7,"hi":"72.832","lo":"50.559","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"53.975","label":"Fib 1,272","role":"R"}]},{"num":"021","group":"older","title":"DAX (mingguan) - Overshoot 1,618 di channel multi-tahun","wib":"2026-01-19T21:41","wibLabel":"19 Jan 2026, 21:41 WIB","analisa":"channel naik, Fibonacci ABC","details":[["Harga saat chart dibuat","24.990,40"],["Fibonacci","1,618 = 24.792,42 | 1 = 19.874,83 | 0,786 = 18.171,98 | 0,618 = 16.835 | 0,5 = 15.336,21 | 0,382 = 14.967,25 | 0,236 = 13.795,48"],["Inti","titik C di puncak channel"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2013260454353649901","orig":"International Markets -DAX  /  / Overshoot of the 1.618 is greeted by a kiss 😘 of the overhead multiyear price channel.  /  / Have a lovely day…","asset":"Lainnya","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_021","now":{"img":"now_021","label":"DAX (Yahoo Finance)","postClose":"24.959","postDate":"19 Jan 26","last":"25.787","lastDate":"21 Des 26","chg":3.32,"hi":"27.002","lo":"21.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"24.792","label":"Fib 1,618","role":"R"}]},{"num":"124","group":"older","title":"KOSPI (Monthly) - RSI 83 setara puncak 2007, mendekati resistance rail utama","wib":"2026-01-18T22:41","wibLabel":"18 Jan 2026, 22:41 WIB","analisa":"RSI KOSPI di 83 setara puncak 2007 sebelum indeks terpangkas setengah. Ini terjadi saat mendekati MAJOR resistance rail, harga kurang dari 2% dari menyentuhnya, dan mendekati ekstensi Fib 4,236 penuh dari leg terakhir. Sebelumnya rail ini diikuti penurunan -76% dan -55%.","details":[["Data","KOSPI 4.840,74 (+43,19 / +0,90%). Rail atas sekitar 5.000-6.000."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2012913216079224962","orig":"KOSPI -MONTHLY  /  / Kospi RSI @ 83 now equates to the peak of 2007 before the index was cut in half /  / This is happening as we near a MAJOR resistance rail with price less than 2% away from tagging & we near the full 4.236 Fib Ext. of last leg (not shown) /  / ⚪️ = RSI > 70 / 🔴 = RSI > 80","asset":"Lainnya","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_124","now":{"img":"now_124","label":"KOSPI (Yahoo Finance)","postClose":"4.841","postDate":"16 Jan 26","last":"5.217","lastDate":"23 Des 26","chg":7.78,"hi":"9.386","lo":"4.587","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"059","group":"older","title":"US 10-YEAR YIELD - Siap breakout","wib":"2026-01-17T20:46","wibLabel":"17 Jan 2026, 20:46 WIB","analisa":"breakout","details":[["Data","yield 10 tahun bersiap breakout, sementara saham tepat di bawah resistance"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2012521972383535413","orig":"Houston, prepare for liftoff… 🚀  /  / 10-year yields looking to break out!  /  / It will be interesting to see how risk assets perform as the cost of borrowing increases with equity markets right below resistance & measurements.  /  / Regardless, have a lovely weekend! 😊  /  / Source: LSEG","asset":"Obligasi/yield","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_059","now":{"img":"now_059","label":"US 10Y yield (Yahoo Finance)","postClose":"4,23%","postDate":"16 Jan 26","last":"5,01%","lastDate":"21 Des 26","chg":18.41,"hi":"5,36%","lo":"3,96%","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"106","group":"older","title":"US Dollar Index (Monthly) - Trendline multi-tahun tetap utuh","wib":"2025-12-23T23:01","wibLabel":"23 Des 2025, 23:01 WIB","analisa":"US Dollar terus menentang ekspektasi; trendline naik multi-tahun (sejak 2011) tetap utuh, dengan harga memantul di dekatnya. Sumber: Goldman Sachs/Bloomberg.","details":[["Data","DXY 98,484. Trendline naik di sekitar 96-97."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2003496232485027896","orig":"US Dollar continues to defy expectations  /  / Multi year trend line remains intact. /  / Source: Goldman Sachs/Bloomberg","asset":"DXY/FX","tf":"Bulanan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_106","now":{"img":"now_106","label":"DXY (Yahoo Finance)","postClose":"97,94","postDate":"23 Des 25","last":"106,3","lastDate":"23 Des 26","chg":8.56,"hi":"106,7","lo":"95,55","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"96,50","label":"Trendline ~96-97","role":"S"}]},{"num":"063","group":"older","title":"NIKKEI (6 jam) - Rising wedge breakdown","wib":"2025-12-11T10:18","wibLabel":"11 Des 2025, 10:18 WIB","analisa":"rising wedge","details":[["Data","bearish rising wedge textbook sedang breakdown; kripto ikut turun setelah keputusan Fed"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1998955444988162528","orig":"It’s probably nothing… /  / Nikkei /  / Friends, what you have here is a TEXTBOOK Bearish Rising Wedge breaking down.  /  / Meanwhile Crypto is tanking because somehow people thought today’s move by the Fed was “Bullish”.","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_063","now":{"img":"now_063","label":"Nikkei 225 (Yahoo Finance)","postClose":"50.149","postDate":"11 Des 25","last":"60.252","lastDate":"23 Des 26","chg":20.15,"hi":"72.832","lo":"48.644","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"089","group":"older","title":"US Dollar Index (2-Month) - Channel multi-tahun masih utuh, inverted hammer di support channel","wib":"2025-12-01T03:01","wibLabel":"01 Des 2025, 03:01 WIB","analisa":"Dollar tidak bearish menurut chart ini; channel harga multi-tahun masih sangat utuh. 7th Key mengklaim memanggil THE low saat banyak orang memperkirakan crash. Inverted hammer 2-bulanan tidak bearish; kejadian serupa ditandai Mei 2011, lalu November 2013, Januari 2017, dan November 2021 di dekat support channel.","details":[["Data","DXY 99,479 (-0,054 / -0,05%). Harga memantul dari garis bawah channel (sekitar 96-97) dan berada di bawah garis atas channel (sekitar 120+)."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/1995221569023455434","orig":"Is the Dollar really bearish? /  / Not based on this chart. Multiyear price channel very much in tact! /  / In fact, 7th Key called THE low when most people were in the camp it was going to crash & burn.  /  / TA Note 📝 : 2-Month Inverted hammers aren’t bearish. Last one that occurred in","asset":"DXY/FX","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_089","now":{"img":"now_089","label":"DXY (Yahoo Finance)","postClose":"99,41","postDate":"1 Des 25","last":"106,3","lastDate":"23 Des 26","chg":6.96,"hi":"106,7","lo":"95,55","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"96,50","label":"Support channel ~96-97","role":"S"}]},{"num":"037","group":"older","title":"LIKUIDITAS vs S&P 500 - Pasar tidak selalu ikut likuiditas","wib":"2025-11-28T01:41","wibLabel":"28 Nov 2025, 01:41 WIB","analisa":"makro, Fibonacci","details":[["Data","menurutnya velocity uang, valuasi, teknikal, dan fundamental sama pentingnya dengan likuiditas"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1994114341369442428","orig":"Liquidity 🆚 S&P /  / Contrary to popular belief, Markets aren’t always tethered to liquidity. Other factors are of equal importance: /  / • Velocity of $  / • Valuations / • Technicals  / • Fundamentals  /  / And a host of other factors, often ignored, are important to know.  /  / If liquidity is all that mattered, it would be the only chart to follow. 😉","asset":"Lainnya","tf":"Lainnya","bias":"Netral","status":"tidak tersedia","img":"orig_037","now":null,"levels":[]},{"num":"045","group":"older","title":"KRE (ETF bank regional AS) - Measured move & H&S","wib":"2025-11-04T00:10","wibLabel":"04 Nov 2025, 00:10 WIB","analisa":"measured move, head & shoulders","details":[["Data","measured move tercapai dan pola H&S sedang terbentuk"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1985394113349353923","orig":"Regional Banks (KRE) 🏦  /  / Measured move achieved, w/H&S in progress. In other words, tread lightly! /  / At 7th🔑 we do Market analysis right & shoot straight with members. If you want to learn more, click the link in my bio.  /  / -No BS / -Free trial / -Community based / -No time commitment","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_045","now":{"img":"now_045","label":"KRE (Yahoo Finance)","postClose":"59,82","postDate":"4 Nov 25","last":"60,70","lastDate":"21 Des 26","chg":1.47,"hi":"78,35","lo":"58,20","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]}];

const ASSETS = ["DXY/FX", "Obligasi/yield", "Lainnya"];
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
    <Page title="Makro, obligasi, dollar & lainnya | @JTheretohelp1" summary="Chart dollar/FX, obligasi/yield, indeks global, sektor, dan VIX dari @JTheretohelp1, lengkap dengan chart asli, chart versi harga sekarang, level kunci, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Makro, obligasi, dollar & lainnya</div>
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
