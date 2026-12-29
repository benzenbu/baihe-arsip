import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_330":{"s":"indeks4_orig","x":0.0,"y":0.076667,"w":0.249415,"h":0.073565,"ar":1.92771},"orig_331":{"s":"indeks4_orig","x":0.267732,"y":0.0,"w":0.214341,"h":0.2269,"ar":0.53711},"orig_332":{"s":"indeks4_orig","x":0.50039,"y":0.052737,"w":0.249415,"h":0.121205,"ar":1.17002},"orig_336":{"s":"indeks4_orig","x":0.750585,"y":0.067583,"w":0.249415,"h":0.091735,"ar":1.54589},"orig_337":{"s":"indeks4_orig","x":0.0,"y":0.237093,"w":0.249415,"h":0.097275,"ar":1.45786},"orig_338":{"s":"indeks4_orig","x":0.250195,"y":0.251274,"w":0.249415,"h":0.068912,"ar":2.05788},"orig_341":{"s":"indeks4_orig","x":0.50039,"y":0.227343,"w":0.249415,"h":0.116995,"ar":1.21212},"orig_345":{"s":"indeks4_orig","x":0.750585,"y":0.252825,"w":0.249415,"h":0.066031,"ar":2.14765},"orig_347":{"s":"indeks4_orig","x":0.0,"y":0.426102,"w":0.249415,"h":0.064259,"ar":2.2069},"orig_348":{"s":"indeks4_orig","x":0.267342,"y":0.344782,"w":0.214731,"h":0.2269,"ar":0.53809},"orig_349":{"s":"indeks4_orig","x":0.50039,"y":0.425438,"w":0.249415,"h":0.065588,"ar":2.16216},"orig_353":{"s":"indeks4_orig","x":0.750585,"y":0.425438,"w":0.249415,"h":0.065588,"ar":2.16216},"orig_356":{"s":"indeks4_orig","x":0.0,"y":0.594062,"w":0.249415,"h":0.073122,"ar":1.93939},"orig_358":{"s":"indeks4_orig","x":0.250195,"y":0.596056,"w":0.249415,"h":0.069134,"ar":2.05128},"orig_359":{"s":"indeks4_orig","x":0.50039,"y":0.597828,"w":0.249415,"h":0.065588,"ar":2.16216},"orig_366":{"s":"indeks4_orig","x":0.750585,"y":0.572125,"w":0.249415,"h":0.116995,"ar":1.21212},"orig_373":{"s":"indeks4_orig","x":0.01403,"y":0.689563,"w":0.221356,"h":0.2269,"ar":0.55469},"orig_374":{"s":"indeks4_orig","x":0.264224,"y":0.689563,"w":0.221356,"h":0.2269,"ar":0.55469},"orig_375":{"s":"indeks4_orig","x":0.514419,"y":0.689563,"w":0.221356,"h":0.2269,"ar":0.55469},"orig_379":{"s":"indeks4_orig","x":0.761886,"y":0.689563,"w":0.226812,"h":0.2269,"ar":0.56836},"orig_380":{"s":"indeks4_orig","x":0.0,"y":0.916907,"w":0.249415,"h":0.083093,"ar":1.70667},"orig_384":{"s":"indeks4_orig","x":0.250195,"y":0.926213,"w":0.249415,"h":0.06448,"ar":2.19931},"orig_386":{"s":"indeks4_orig","x":0.50039,"y":0.921117,"w":0.249415,"h":0.074673,"ar":1.89911},"thumb_330":{"s":"indeks4_th","x":0.0,"y":0.076217,"w":0.248139,"h":0.073394,"ar":1.92308},"thumb_331":{"s":"indeks4_th","x":0.26799,"y":0.0,"w":0.2134,"h":0.225829,"ar":0.5375},"thumb_332":{"s":"indeks4_th","x":0.501241,"y":0.052223,"w":0.248139,"h":0.120677,"ar":1.16959},"thumb_336":{"s":"indeks4_th","x":0.751861,"y":0.067043,"w":0.248139,"h":0.091037,"ar":1.55039},"thumb_337":{"s":"indeks4_th","x":0.0,"y":0.237121,"w":0.248139,"h":0.096683,"ar":1.45985},"thumb_338":{"s":"indeks4_th","x":0.25062,"y":0.251235,"w":0.248139,"h":0.068454,"ar":2.06186},"thumb_341":{"s":"indeks4_th","x":0.501241,"y":0.227241,"w":0.248139,"h":0.116443,"ar":1.21212},"thumb_345":{"s":"indeks4_th","x":0.751861,"y":0.252646,"w":0.248139,"h":0.065632,"ar":2.15054},"thumb_347":{"s":"indeks4_th","x":0.0,"y":0.425547,"w":0.248139,"h":0.06422,"ar":2.1978},"thumb_348":{"s":"indeks4_th","x":0.26799,"y":0.345095,"w":0.2134,"h":0.225829,"ar":0.5375},"thumb_349":{"s":"indeks4_th","x":0.501241,"y":0.425547,"w":0.248139,"h":0.064926,"ar":2.17391},"thumb_353":{"s":"indeks4_th","x":0.751861,"y":0.425547,"w":0.248139,"h":0.064926,"ar":2.17391},"thumb_356":{"s":"indeks4_th","x":0.0,"y":0.594213,"w":0.248139,"h":0.072689,"ar":1.94175},"thumb_358":{"s":"indeks4_th","x":0.25062,"y":0.595625,"w":0.248139,"h":0.06916,"ar":2.04082},"thumb_359":{"s":"indeks4_th","x":0.501241,"y":0.597742,"w":0.248139,"h":0.064926,"ar":2.17391},"thumb_366":{"s":"indeks4_th","x":0.751861,"y":0.572336,"w":0.248139,"h":0.116443,"ar":1.21212},"thumb_373":{"s":"indeks4_th","x":0.013648,"y":0.690191,"w":0.220844,"h":0.225829,"ar":0.55625},"thumb_374":{"s":"indeks4_th","x":0.264268,"y":0.690191,"w":0.220844,"h":0.225829,"ar":0.55625},"thumb_375":{"s":"indeks4_th","x":0.514888,"y":0.690191,"w":0.220844,"h":0.225829,"ar":0.55625},"thumb_379":{"s":"indeks4_th","x":0.763027,"y":0.690191,"w":0.225806,"h":0.225829,"ar":0.56875},"thumb_380":{"s":"indeks4_th","x":0.0,"y":0.917431,"w":0.248139,"h":0.082569,"ar":1.7094},"thumb_384":{"s":"indeks4_th","x":0.25062,"y":0.926606,"w":0.248139,"h":0.06422,"ar":2.1978},"thumb_386":{"s":"indeks4_th","x":0.501241,"y":0.921665,"w":0.248139,"h":0.0741,"ar":1.90476},"now_330":{"s":"indeks4_now","x":0.0,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_331":{"s":"indeks4_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_332":{"s":"indeks4_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_336":{"s":"indeks4_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_337":{"s":"indeks4_now","x":0.0,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_338":{"s":"indeks4_now","x":0.250098,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_341":{"s":"indeks4_now","x":0.500195,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_345":{"s":"indeks4_now","x":0.750293,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_347":{"s":"indeks4_now","x":0.0,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_348":{"s":"indeks4_now","x":0.250098,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_349":{"s":"indeks4_now","x":0.500195,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_353":{"s":"indeks4_now","x":0.750293,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_356":{"s":"indeks4_now","x":0.0,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_358":{"s":"indeks4_now","x":0.250098,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_359":{"s":"indeks4_now","x":0.500195,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_366":{"s":"indeks4_now","x":0.750293,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_373":{"s":"indeks4_now","x":0.0,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_374":{"s":"indeks4_now","x":0.250098,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_375":{"s":"indeks4_now","x":0.500195,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_379":{"s":"indeks4_now","x":0.750293,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_380":{"s":"indeks4_now","x":0.0,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277},"now_384":{"s":"indeks4_now","x":0.250098,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277},"now_386":{"s":"indeks4_now","x":0.500195,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "indeks4_now": "../assets/8ba74332bcb39260c8deba4c.webp",
  "indeks4_orig": "../assets/c70b8493457d714e5c702747.webp",
  "indeks4_th": "../assets/80a0b7a71f52ea8c747ee756.webp",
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
const DATA: Card[] = [{"num":"330","group":"more","title":"S&P 500 Index (1D) - S&P Moment of Truth Incoming, Fibonacci A-B-C","wib":"2026-06-02T21:36","wibLabel":"2 Jun 2026, 21:36 WIB","analisa":"Balasan kepada @i3_invest (Guilherme): \"Looks good to me\", disertai salam. Chart harian S&P 500 berjudul \"S&P Moment of Truth Incoming\" dengan Fibonacci yang diukur dari A->B->C: A di sekitar 3.500 (2022), B di puncak Februari 2025, dan C di Tarrif (Tariff) Tantrum Low April 2025. Harga kini sekitar 7.603 mendekati puncak Oktober 2025 dan area \"Now\", dengan garis hijau putus-putus naik ke kanan atas kotak Fibonacci.","details":[["Data","SPX O 7.595,40, H 7.603,72, L 7.582,99, C 7.603,23 (+3,28, +0,04%); 1 (7.608,65); 0,786 (7.037,16); 0,618 (6.589,29); 0,5 (6.273,39); 0,382 (5.958,27); 0,236 (5.568,38); 0 (4.938,14); October 2025; February 2025; Tarrif Tantrum Low."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2061819178105889085","orig":"@i3_invest Looks good to me, Guilherme. Hope all is well, my friend!","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_330","now":{"img":"now_330","label":"S&P 500 (Yahoo Finance)","postClose":"7.610","postDate":"2 Jun 26","last":"7.378","lastDate":"23 Des 26","chg":-3.04,"hi":"7.845","lo":"6.883","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"331","group":"more","title":"Dow Jones Industrial Average (6W) - perbandingan Dow awal 1900-an hingga 1929 dengan 2000-2026","wib":"2026-05-30T09:38","wibLabel":"30 Mei 2026, 09:38 WIB","analisa":"Balasan kepada @ThierryBorgeat: meski korelasi yang dibagikan luar biasa, ada korelasi lama lain yang sama kuat. Menurutnya kelemahan perbandingan puncak 1997-2000 dengan sekarang adalah valuasi 1997 belum semahal dalam sejarah, dan utang negara maupun pribadi masih sebagian kecil dari beban saat ini. Sebagai perbandingan yang lebih selaras, ia menampilkan Dow Jones dari awal 1900-an hingga 1929 (garis putih) yang ditumpangkan pada 2000-2026 (garis biru/ungu), dengan label gelombang Elliott (I-V), Top, Top 2, Bear Mkt Low 1/2, serta \"Current\" dan \"1929\" di kanan atas dengan tanda ? (merah) dan centang.","details":[["Data","DJIA 51.032,47 (+363,49, +0,72%); Top 1/Dot Com; Top 2/GFC; Bear Mkt Low 1; Bear Mkt Low 2; gelombang I-V; label Current dan 1929."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2060551468801757402","orig":"@ThierryBorgeat While the correlations are remarkable, other older correlations are equally as  strong. My example of my work is given below. \n\nThe challenge of the 1997-2000 top comparison with today, is that in 1997 valuations were not already at their most expensive in history. Add to that","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_331","now":{"img":"now_331","label":"Dow Jones (Yahoo Finance)","postClose":"51.032","postDate":"29 Mei 26","last":"50.106","lastDate":"23 Des 26","chg":-1.81,"hi":"54.744","lo":"47.514","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"332","group":"more","title":"S&P 500 Index (1D) - bull market berakhir di kabar baik, kenaikan sempit menuju puncak","wib":"2026-05-24T06:35","wibLabel":"24 Mei 2026, 06:35 WIB","analisa":"Ia menulis bahwa bull market berakhir di kabar baik dan bear market berakhir di kabar buruk, tetapi orang tetap bertaruh bahwa kali ini berbeda, padahal tidak. Chart dari Elliott Wave International berjudul \"A Narrow Advance to the High\" menampilkan S&P 500 harian di 7.473 dengan hitungan gelombang Elliott hingga gelombang (5) di puncak. Panel bawah \"Total Combined Number of New Highs vs New Lows on the NYSE and NASDAQ\" menunjukkan garis menurun (ditandai garis merah) saat indeks naik, tanda breadth yang menyempit.","details":[["Data","SPX 7.473,47; high skala 7.750; gelombang (1)-(5) dan a-b-c; panel new highs vs new lows -250 hingga 750."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2058331127425704399","orig":"Bull markets end on great news\n\nBear markets end on bad news \n\nBut at the end of the day, idiots \n\nStill gamble on the idea that this \n\nTime it is different, it is not…….\n\nEnjoy the view, because when \n\nThe clouds roll in, the idiots in \n\nCommand will not be able to \n\nSave you.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_332","now":{"img":"now_332","label":"S&P 500 (Yahoo Finance)","postClose":"7.473","postDate":"22 Mei 26","last":"7.378","lastDate":"23 Des 26","chg":-1.27,"hi":"7.845","lo":"6.883","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"336","group":"more","title":"Dow Jones Industrial Average (intraday 06 Mei 2026) - \"Like, what the heck?\": Dow dua kali ditolak di 50.000 lalu turun ke 49.903","wib":"2026-05-07T08:08","wibLabel":"7 Mei 2026, 08:08 WIB","analisa":"Postingan singkat \"Dow Jones Industrial Average - Like, what the heck?\" disertai chart. Chart candlestick intraday 6 Mei 2026 menunjukkan Dow dua kali menembus garis 50.000 (lingkaran hijau) tetapi langsung ditolak: pertama sekitar 12:20, kedua sekitar 12:50 saat menyentuh high 50.011,53. Setelah penolakan kedua, harga turun tajam ke harga terakhir 49.903,11. Garis putus-putus oranye di 50.000 bertindak sebagai resistance.","details":[["Data","Dow 49.903,11; High 50.011,53 (05/06 12:51); Average 49.944,34; Low 49.866,22 (05/06 11:48); level chart: 50.000."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2052193885959397426","orig":"Dow Jones Industrial Average \n\nLike, what the heck?","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_336","now":{"img":"now_336","label":"Dow Jones (Yahoo Finance)","postClose":"49.597","postDate":"7 Mei 26","last":"50.106","lastDate":"23 Des 26","chg":1.03,"hi":"54.744","lo":"47.514","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"50.000","label":"Level 50.000","role":"R"}]},{"num":"337","group":"more","title":"NASDAQ 100 / NDX - NDX \"up against the wall\" di rail atas channel","wib":"2026-05-06T23:06","wibLabel":"6 Mei 2026, 23:06 WIB","analisa":"\"NASDAQ 100. Up against the wall…\" Chart NDX dari LSEG menunjukkan indeks bergerak dalam channel naik (garis biru) sejak 2023, dengan garis merah moving average. Setelah jatuh ke sekitar 23.000 awal 2026, NDX melonjak vertikal ke 28.494, tepat menyentuh rail atas channel di sekitar 28.500-29.000.","details":[["Data","NDX 28.494,50; MA merah 25.170,19; rail atas channel; skala 12.000-30.000."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2052057321170182414","orig":"NASDAQ 100\n\nUp against the wall…\n\nNDX courtesy of LSEG","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_337","now":{"img":"now_337","label":"Nasdaq 100 (Yahoo Finance)","postClose":"28.599","postDate":"6 Mei 26","last":"27.865","lastDate":"23 Des 26","chg":-2.57,"hi":"31.361","lo":"24.910","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"338","group":"more","title":"S&P 500 Fractal - 2003-2007 vs 2022-2026, saluran harga multi-tahun","wib":"2026-04-26T08:12","wibLabel":"26 Apr 2026, 08:12 WIB","analisa":"Ia menegaskan bahwa ini karyanya sendiri dan akan menegurnya jika beredar di X atau media sosial lain, serta menyarankan memakainya untuk memahami apa yang sedang terjadi. Chart membandingkan fraktal S&P 500 periode 2003-2007 (bawah) dengan 2022-2026 (atas) di dalam \"Multi-Year Price Channel\". Pada chart atas ditandai 2022 Bear Low, puncak Oktober 2025, puncak November, dan \"Tariff Tantrum Low\", dengan proyeksi puncak sekitar 2007 lalu penurunan; pada fraktal bawah terlihat struktur serupa yang berujung pada puncak 2007.","details":[["Data","S&P 500 Index 12h; label chart: Multi-Year Price Channel, 2022 Bear Low, Oct 2023, October 2025, Nov, 2007 Top, Tariff Tantrum Low, 2003-2007 Fractal; periode perbandingan 2003-2007 vs 2022-2026."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2048208459611386038","orig":"‼️ THIS IS MY WORK ‼️ \n\nIf I see it circulating on X, or any social media platform, I will call it out. Don’t copy my work. But use it to make sure you understand what is happening.\n\n2003-2007 🆚 2022-2026\n\nS&P 500 Fractals","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_338","now":{"img":"now_338","label":"S&P 500 (Yahoo Finance)","postClose":"7.165","postDate":"24 Apr 26","last":"7.378","lastDate":"23 Des 26","chg":2.98,"hi":"7.845","lo":"6.883","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"341","group":"more","title":"S&P 500 / SPX (Weekly) - money flow dan volume melemah, MA 21 terus jadi resistance","wib":"2026-04-09T00:35","wibLabel":"9 Apr 2026, 00:35 WIB","analisa":"Menurutnya, dengan situasi geopolitik yang rapuh, Money Flow (panel atas) yang terus menurun, volume yang terus melemah, dan MA 21 (garis hijau) yang terus berperan sebagai resistance, sebaiknya berhati-hati. \"Taco\" hanyalah meme, tetapi untung dan rugi uang sangat nyata. Chart mingguan S&P menunjukkan SPX 6.773,95 berada sedikit di bawah MA(21) 6.794,99 setelah beberapa minggu penurunan tajam pada Maret, dengan area pergerakan terakhir disorot kuning; CMF turun dari sekitar 0,30 ke 0,023 dan sempat negatif.","details":[["Data","SPX 6.773,95 (+191,26, +2,91%); Open 6.587,66, High 6.793,50, Low 6.534,55, Prev Close 6.582,69; MA(21) 6.794,99; CMF(20) 0,023; MACD(12,26,9) 11,882, 66,013, -54,131; sorotan kuning di sisi kanan."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2041933067451850913","orig":"With the fragility of the geopolitical situation as it is, Money Flow (top) continuing to decline, volume continuing to weaken & 21MA (green line) continuing to act as resistance, I’d be careful. \n\nTacos are a meme, but making money & losing money are very real. 🌮\n\nWeekly S&P","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_341","now":{"img":"now_341","label":"S&P 500 (Yahoo Finance)","postClose":"6.825","postDate":"9 Apr 26","last":"7.378","lastDate":"23 Des 26","chg":8.11,"hi":"7.845","lo":"6.790","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"345","group":"more","title":"S&P 500 (1W) - pembacaan 0,66 belum elevated; elevated dimulai dari 0,75","wib":"2026-02-27T00:22","wibLabel":"27 Feb 2026, 00:22 WIB","analisa":"Balasan kepada @RyanDetrick. Menurutnya pembacaan 0,75 ke atas baru bisa dianggap elevated, sedangkan 0,66 tergolong kecil jika dibandingkan 7 tahun terakhir. CPCS hanya menunjukkan kenaikan hedge yang moderat, terutama dari institusi. Ia menambahkan overlay yang menunjukkan seperti apa pembacaan elevated, dan mencatat bahwa pembacaan ini bisa tetap elevated selama periode bearish. Chart mingguan S&P 500 menampilkan channel harga multi-tahun dengan puncak Oktober 2021, Januari 2022, Oktober 2025, dan Q1 2026 di rail atas, serta panel bawah indikator yang berada di 0,66 (\"You are here\"), di bawah garis 0,75 dengan area elevated yang diarsir merah pada 2020 dan 2022-2023.","details":[["Data","S&P 500 6.879,43 (-66,70, -0,96%); indikator 0,66; ambang elevated 0,75; Multi-Year Price Channel; label October 2021, January 2022, October 2025, Q1 2026, 2020 C19 Low, 2022 Bear Low, Oct 2023, Tarrif tantrum Low, Diagonal Support."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2027071817534353532","orig":"@RyanDetrick I’d consider .75+ as elevated. A .66 reading is quite small considering the last 7 years. \n\nCPCS only shows a modest uptick in hedges, predominantly placed by institutions. I’ve overlaid what an elevated reading looks like. These can stay elevated during bearish periods as well.","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_345","now":{"img":"now_345","label":"S&P 500 (Yahoo Finance)","postClose":"6.879","postDate":"27 Feb 26","last":"7.378","lastDate":"23 Des 26","chg":7.26,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"347","group":"more","title":"SPDR S&P 500 ETF / SPY (4h) - skema distribusi Wyckoff dengan UTAD dan proyeksi turun","wib":"2026-02-24T10:55","wibLabel":"24 Feb 2026, 10:55 WIB","analisa":"Balasan kepada @market_sleuth: \"Wise man…\". Chart 4 jam SPY menampilkan skema distribusi Wyckoff: PSY, BC, AR, ST, UT di Phase A, lalu SOW in Phase B dan SOW di Phase B-D, diikuti UTAD di puncak sekitar 700 pada awal Februari 2026 dan LPSY di Phase E. Setelah UTAD, panah oranye zigzag memproyeksikan penurunan tajam menuju Maret-April. Di kanan ada inset \"Analysis of Trading Ranges\" dengan skema distribusi klasik.","details":[["Data","SPY 681,55000 (+0,27115, +0,04%); label PSY, BC, AR, ST, UT, SOW, UTAD, LPSY; Phase A-E; resistance sekitar 685-690, support sekitar 650-655; target 600."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2026143944262692941","orig":"@market_sleuth Wise man…","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_347","now":{"img":"now_347","label":"SPY (Yahoo Finance)","postClose":"687,3","postDate":"24 Feb 26","last":"734,4","lastDate":"23 Des 26","chg":6.85,"hi":"781,6","lo":"629,3","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"600,0","label":"Target 600","role":"T"}]},{"num":"348","group":"more","title":"Nasdaq 100 (3W) - pola classic megaphone, waspadai pembalikan","wib":"2026-02-24T07:30","wibLabel":"24 Feb 2026, 07:30 WIB","analisa":"Balasan kepada @TrendSpider: \"Wait for it\". Chart 3 minggu Nasdaq 100 menunjukkan pola broadening/megaphone dengan garis merah melebar: puncak 1, 2, 3 di garis atas dan lembah 1, 2 di garis bawah. Harga berada di 24.708,94 setelah menyentuh area puncak 3 dekat 25.648. Di tengah ada inset \"Classic 'megaphone'\" yang menunjukkan pola serupa berakhir dengan penurunan tajam. Panel bawah MACD dengan panah menunjuk pembalikan garis sinyal.","details":[["Data","NDX 24.708,94 (-303,68, -1,21%); high 25.648,24; label 1, 2, 3; inset Classic 'megaphone'."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2026092319544365404","orig":"@TrendSpider Wait for it","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_348","now":{"img":"now_348","label":"Nasdaq 100 (Yahoo Finance)","postClose":"24.977","postDate":"24 Feb 26","last":"27.865","lastDate":"23 Des 26","chg":11.56,"hi":"31.361","lo":"22.841","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"349","group":"more","title":"S&P 500 (1W) - zoom out: indikator belum di level bearish, hanya terlihat begitu karena naik terus sejak April 2025","wib":"2026-02-20T10:55","wibLabel":"20 Feb 2026, 10:55 WIB","analisa":"Balasan kepada @Barchart: \"Zoom out\". Menurutnya kita belum mendekati level bearish; kondisi hanya terlihat seperti itu karena pasar terus naik sejak April 2025. Chart mingguan S&P 500 menampilkan Multi-Year Price Channel dengan puncak Oktober 2021, Januari 2022, Oktober 2025, dan Q1 2026 di rail atas. Panel bawah menunjukkan indikator di sekitar 0,993 (\"You are here\"), masih di bawah garis 1,226 yang diberi label \"This is elevated\".","details":[["Data","S&P 500 6.861,89 (-19,42, -0,28%); indikator 0,993; garis elevated 1,226; Multi-Year Price Channel; label October 2021, January 2022, October 2025, Q1 2026, 2020 C19 Low, 2022 Bear Low, Oct 2023, Tarrif tantrum Low, Diagonal Support."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2024694483250467286","orig":"@Barchart Zoom out \n\nWe aren’t near bearish levels, it only looks like that because we’ve been up only since April 2025.","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_349","now":{"img":"now_349","label":"S&P 500 (Yahoo Finance)","postClose":"6.910","postDate":"20 Feb 26","last":"7.378","lastDate":"23 Des 26","chg":6.79,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"353","group":"more","title":"SPDR S&P 500 ETF / SPY (4h) - SPY membentuk Wyckoff Schematic #2 klasik","wib":"2026-02-16T09:40","wibLabel":"16 Feb 2026, 09:40 WIB","analisa":"Balasan kepada @PeterLBrandt: menurutnya masuk akal, karena SPY sedang membentuk Wyckoff Schematic #2 klasik. Chart 4 jam SPY sama dengan chart distribusi Wyckoff: PSY, BC, AR, ST, UT di Phase A, SOW in Phase B, lalu UTAD di puncak sekitar 700 pada awal Februari 2026 dan LPSY, diikuti panah oranye zigzag yang memproyeksikan penurunan tajam menuju Maret-April. Inset kanan menampilkan skema \"Analysis of Trading Ranges\".","details":[["Data","SPY 681,55000 (+0,27115, +0,04%); label PSY, BC, AR, ST, UT, SOW, UTAD, LPSY; Phase A-E; resistance sekitar 685-690, support sekitar 650-655; target 600."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2023225831024193718","orig":"@PeterLBrandt Makes sense, as the Spiders 🕷️(SPY) has a classic Wyckoff Schematic #2 in place.","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_353","now":{"img":"now_353","label":"SPY (Yahoo Finance)","postClose":"681,8","postDate":"13 Feb 26","last":"734,4","lastDate":"23 Des 26","chg":7.73,"hi":"781,6","lo":"629,3","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"600,0","label":"Target 600","role":"T"}]},{"num":"356","group":"more","title":"S&P 500 (Daily, terbalik) - S&P terbalik: \"saya mungkin akan membeli chart ini\"","wib":"2026-02-13T23:03","wibLabel":"13 Feb 2026, 23:03 WIB","analisa":"\"S&P Inverted 🙃\". Ia menulis bahwa ia mungkin akan membeli chart ini. Chart harian S&P 500 dari StockCharts ditampilkan terbalik (skala harga dibalik), sehingga tren naik jangka panjang tampak seperti tren turun yang terus menurun dari kiri ke kanan, dengan MA(50) dan EMA(20) serta profil volume di kiri. Dengan membalik chart, pola yang biasanya terlihat bullish tampak seperti pola bearish.","details":[["Data","SPX 6.847,16 (+0,21%, +14,40%); Open 6.834,27, High 6.864,25, Low 6.794,55, Prev Close 6.832,76; MA(50) 6.894,35; EMA(20) 6.907,86; puncak 6.907,86."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2022340958688518319","orig":"S&P Inverted 🙃 \n\nI’d probably buy this chart. 📈","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_356","now":{"img":"now_356","label":"S&P 500 (Yahoo Finance)","postClose":"6.836","postDate":"13 Feb 26","last":"7.378","lastDate":"23 Des 26","chg":7.93,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"358","group":"more","title":"S&P 500 (1D) - A/D bukan satu-satunya ukuran kesehatan pasar, apalagi saat P/E S&P 30","wib":"2026-02-11T07:23","wibLabel":"11 Feb 2026, 07:23 WIB","analisa":"Menanggapi @RyanDetrick dan @FrankCappelleri. Ia bertanya mengapa tidak memakai indikator lain yang tidak selalu naik dan mencapai puncak bersama pasar. Menurutnya A/D penting, tetapi bukan satu-satunya hal untuk menilai kesehatan dan kekuatan teknikal pasar, terutama saat S&P diperdagangkan dengan P/E 30. Chart harian S&P 500 menampilkan Multi-Year Price Channel dengan harga mendekati rail atas di Q1 2026. Panel bawah Advance/Decline Line (ADL) menunjukkan \"A/D hits high\" pada 31 Dec '21 (sebelum bear market 2022) dan lagi pada 26 Feb '25 serta saat ini.","details":[["Data","S&P 500 C 6.941,81 (-23,01, -0,33%); Open 6.974,49, High 6.986,83, Low 6.937,53; MA Ribbon (SMA 20, 50, 100, 200) 6.925,27; ADL 1.775,20; label 21 EMA; garis vertikal 31 Dec '21 dan 26 Feb '25; Multi-Year Price Channel."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2021379460117725273","orig":"@RyanDetrick @FrankCappelleri Why not use another indictor that doesn't always rise and top with the market? \n\nA/D, while important is NOT the only thing to assume the health and technical strength of the market, and that is especially true with the S&P trades with a P/E of 30!","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_358","now":{"img":"now_358","label":"S&P 500 (Yahoo Finance)","postClose":"6.941","postDate":"11 Feb 26","last":"7.378","lastDate":"23 Des 26","chg":6.3,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"359","group":"more","title":"Dow Jones Industrial Average (1W) - DJI mendekati Fibonacci 1,618 kunci di dekat puncak channel harga linear","wib":"2026-02-11T05:42","wibLabel":"11 Feb 2026, 05:42 WIB","analisa":"Balasan kepada @GregorianCharts: \"Excellent summation and finally someone who 'gets it'!\". Ia menambahkan bahwa, entah berpengaruh atau tidak, DJI juga sedang mendekati Fibonacci 1,618 yang kunci di dekat puncak channel harga linearnya, jadi siapkan popcorn. Chart mingguan Dow Jones menunjukkan channel harga naik; harga 50.188,14 berada tepat di bawah 1,618 (50.456,25) dan menyentuh rail atas channel, ditandai emoji popcorn. Puncak-puncak 2021 ditandai panah merah, dan low 2022 serta April 2025 ditandai panah hijau.","details":[["Data","DJI 50.188,14 (+52,27, +0,10%); Fibonacci 1,618 (50.456,25), 1 (45.093,66), 0,786 (43.236,71), 0,618 (41.778,92), 0,5 (40.755,00), 0,382 (39.731,07), 0,236 (38.464,18), 0 (36.416,33); channel harga linear."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2021354004572471764","orig":"@GregorianCharts Excellent summation and finally someone who “gets it”! 👏 👏 👏 \n\nPS-while it might or might not matter, the DJI is also approaching a key 1.618 near the top of its linear price channel. So, someone butter the popcorn 🍿","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_359","now":{"img":"now_359","label":"Dow Jones (Yahoo Finance)","postClose":"50.121","postDate":"11 Feb 26","last":"50.106","lastDate":"23 Des 26","chg":-0.03,"hi":"54.744","lo":"45.057","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"50.456","label":"Fib 1,618 50.456,25","role":"R"}]},{"num":"366","group":"more","title":"S&P 500 / SPX (Daily) - MA 50 harian mendekat, sudah ditembus dan direbut kembali tiga kali","wib":"2026-02-04T01:40","wibLabel":"4 Feb 2026, 01:40 WIB","analisa":"Menurutnya MA 50 harian sedang mendekat. Dalam beberapa bulan terakhir SPX sudah menembus dan merebut kembali MA 50 sebanyak tiga kali, dan ia bertanya apakah kali ini akan berbeda, yang akan segera diketahui. Chart harian menunjukkan SPX 6.881,29 berada tepat di atas MA(50) 6.869,62 dan di bawah EMA(20) 6.924,65, dengan candle terakhir disorot kuning; panel atas menampilkan kinerja relatif S&P terhadap VanEck Total Stock Market ETF di -0,46%.","details":[["Data","SPX 6.881,29 (-95,15, -1,36%); Open 6.985,45, High 6.993,08, Low 6.878,85, Prev Close 6.976,44; EMA(20) 6.924,65; MA(50) 6.869,62; MA(200) 6.444,91; MACD(12,26,9) 18,668, 23,229, -4,561; relatif vs VTI -0,46%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2018756437963317724","orig":"Daily 50MA incoming… \n\nShe’s broken and reclaimed it three times in the past few months. Will this time be different? I guess we will all find out soon enough.\n\n$SPX","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_366","now":{"img":"now_366","label":"S&P 500 (Yahoo Finance)","postClose":"6.883","postDate":"4 Feb 26","last":"7.378","lastDate":"23 Des 26","chg":7.2,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"373","group":"more","title":"Dow Jones Industrial Average (1D) - Dow Jones ditolak di garis tren","wib":"2026-01-13T07:25","wibLabel":"13 Jan 2026, 07:25 WIB","analisa":"\"Dow Jones 📉\". Chart harian Dow Jones menunjukkan kenaikan dari sekitar 47.800 pada pertengahan Desember 2025 ke sekitar 49.600. Di puncak, harga tertahan oleh garis tren naik berwarna putih, dengan panah merah menunjuk candle yang ditolak tepat di bawah garis tersebut.","details":[["Data","DJI 49.590,20 (+86,13, +0,17%); garis tren dari ~49.000 (17 Des) naik ke ~49.900 (16 Jan); penolakan sekitar 49.650."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2010870673262977527","orig":"Dow Jones 📉","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_373","now":{"img":"now_373","label":"Dow Jones (Yahoo Finance)","postClose":"49.192","postDate":"13 Jan 26","last":"50.106","lastDate":"23 Des 26","chg":1.86,"hi":"54.744","lo":"45.057","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"374","group":"more","title":"S&P 500 (1D) - rising wedge dengan pola membulat di resistance, \"orang-orang akan segera tahu\"","wib":"2026-01-13T02:44","wibLabel":"13 Jan 2026, 02:44 WIB","analisa":"\"People are about to find out\". Chart harian S&P 500 menunjukkan reli Desember 2025 hingga Januari 2026 di dalam rising wedge yang dibentuk dua garis merah menaik yang menyempit. Di atas wedge, busur putih menggambarkan pola puncak membulat, dan harga 6.981,15 berada di zona resistance horizontal sekitar 6.916-6.981.","details":[["Data","SPX 6.981,15 (+14,86, +0,21%); zona resistance ~6.916,21-6.981,15; low Desember ~6.510; rising wedge."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2010800098725478792","orig":"People are about to find out","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_374","now":{"img":"now_374","label":"S&P 500 (Yahoo Finance)","postClose":"6.964","postDate":"13 Jan 26","last":"7.378","lastDate":"23 Des 26","chg":5.96,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"6.916","label":"Batas bawah zona resistance ~6.916","role":"R"},{"v":"6.981","label":"Batas atas zona resistance ~6.981","role":"R"}]},{"num":"375","group":"more","title":"Nasdaq 100 (1W) - money flow anjlok di paruh kedua reli, NDX mencapai Fib 1,618 dekat puncak channel","wib":"2026-01-09T09:25","wibLabel":"9 Jan 2026, 09:25 WIB","analisa":"\"It's probably nothing….\". Menurutnya money flow cenderung anjlok di tahap akhir reli yang mendekati kelelahan. Pasar ini bukan hanya lelah, tetapi juga sudah mencapai Fibonacci 1,618 dan berada dekat puncak channel harga multi-tahunnya. Ia memperingatkan bulls untuk berhati-hati. Chart mingguan US Tech 100 menunjukkan channel naik dengan harga 25.507,6 mendekati 1,618 (26.849,5); dua lingkaran merah menandai area koreksi. Panel bawah money flow menunjukkan penurunan tajam (panah merah) pada paruh kedua reli.","details":[["Data","NDX 25.507,6 (+6,2, +0,02%); Fibonacci 1,618 (26.849,5), 1 (20.541,7), 0,786 (18.357,5), 0,618 (16.642,8), 0,5 (15.438,4), 0,382 (14.234,0), 0,236 (12.743,8), 0 (10.335,0); garis vertikal 02 Dec '24 dan 14 Jul '25; money flow turun dari ~90 ke ~40."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2009451329044009245","orig":"It’s probably nothing….\n\nMoney flow tends to fall off a cliff towards the latent stages of a rally nearing exhaustion. \n\nThis market is not only tired, it’s achieved its 1.618 Fib & near the top of its multiyear price channel. \n\nBulls, tread carefully.","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_375","now":{"img":"now_375","label":"Nasdaq 100 (Yahoo Finance)","postClose":"25.766","postDate":"9 Jan 26","last":"27.865","lastDate":"23 Des 26","chg":8.15,"hi":"31.361","lo":"22.841","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"26.850","label":"Fib 1,618 26.849,5","role":"R"}]},{"num":"379","group":"more","title":"Invesco QQQ Trust / QQQ (1D) - channel jebol lalu backtest dengan penolakan, oscillator menunjuk lebih rendah","wib":"2025-12-13T12:29","wibLabel":"13 Des 2025, 12:29 WIB","analisa":"Balasan kepada @TradeWithSpike dan @Mr_Derivatives. Ia setuju bahwa signature volume penting, tetapi tantangannya adalah channel yang jebol lalu di-backtest dengan penolakan, sementara oscillator menunjuk lebih rendah. Selain itu, kebanyakan orang percaya reli lebih tinggi sudah pasti terjadi, sehingga ia mengambil posisi kontrarian. Chart harian QQQ menunjukkan channel naik (biru) yang ditembus ke bawah, lalu harga kembali menguji bagian bawah channel dan ditolak (tanda X merah). Panel oscillator di bawah menunjukkan garis menurun, dan panel stochastic dengan panah merah besar ke bawah.","details":[["Data","QQQ 613,62 (-11,96, -1,91%); Fibonacci 1,618 (629,87), 1,272 (581,19), 0,786 (512,80), 0,618 (489,17), 0,5 (472,56), 0,382 (455,96), 0,236 (435,41), 0 (402,21); channel naik sejak Mei 2025."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1999713292042817561","orig":"@TradeWithSpike @Mr_Derivatives Hey Spike, all’s well my friend. Volume signatures are important, but my challenge is the break of the channel & backtest w/rejection. That as oscillators are pointing lower. Add to that, most people believe a rally higher is a foregone conclusion. I take the contrarian play here","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_379","now":{"img":"now_379","label":"QQQ (Yahoo Finance)","postClose":"613,6","postDate":"12 Des 25","last":"677,3","lastDate":"23 Des 26","chg":10.37,"hi":"762,9","lo":"555,6","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"380","group":"more","title":"Invesco QQQ Trust / QQQ (Daily) - triple negative divergence pada RSI adalah petunjuknya","wib":"2025-12-13T10:39","wibLabel":"13 Des 2025, 10:39 WIB","analisa":"Balasan kepada @Mr_Derivatives: \"Your answer lies above your price chart.\" Menurutnya triple negative divergence pada RSI adalah petunjuknya, jadi jawabannya sudah ada di chart sejak awal; ia juga meminta maaf karena mencoret chart tersebut. Chart harian QQQ milik lawan bicara menampilkan label \"Head and Shoulders?\" dan \"Inverse Head and Shoulders?\" serta komentar merah. Ia menambahkan garis merah menurun di panel RSI(14) yang menunjukkan puncak RSI yang makin rendah saat harga membuat puncak lebih tinggi.","details":[["Data","QQQ (Daily) 613,62; Open 622,08, High 623,54, Low 611,36, Close 613,62, Volume 75,14, Chg -11,96 (-1,91%); RSI(14) 47,93; garis tren turun merah di RSI."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/1999685708488003678","orig":"@Mr_Derivatives Your answer lies above your price chart. \n\nTriple negative divergence on the RSI is the tell.  \n\nSo, your answer was on the chart the entire time! 😊 \n\nPS-sorry I drew on your chart.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_380","now":{"img":"now_380","label":"QQQ (Yahoo Finance)","postClose":"613,6","postDate":"12 Des 25","last":"677,3","lastDate":"23 Des 26","chg":10.37,"hi":"762,9","lo":"555,6","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"384","group":"more","title":"S&P 500 (1W) - analisa teknikal nyata yang memanggil puncak beberapa minggu sebelum kejatuhan dimulai","wib":"2025-11-21T04:44","wibLabel":"21 Nov 2025, 04:44 WIB","analisa":"Balasan kepada @BullTheoryio dan @AshCrypto: \"You're kidding, right!?\" Ia mendaftar: pasar paling overvalued dalam sejarah, paling terkonsentrasi dalam sejarah, leverage terbanyak dalam sejarah pasar, dan volume call terbanyak dalam sejarah. Di atas semuanya, ada analisa teknikal nyata yang memanggil puncak beberapa minggu sebelum kejatuhan dimulai. Chart mingguan S&P 500 dengan skala linear menunjukkan channel naik dari low A (akhir 2023), koreksi B, dan low C (April 2025), lalu harga mencapai puncak di rail atas channel dan Fibonacci 1 (6.921,43) yang ditandai panah merah, dengan \"Golden Ratio\" dan \"Diagonal Resistance\". Setelah itu harga turun ke 6.538,76.","details":[["Data","SPX 6.538,76 (-103,40, -1,56%); Fibonacci 1 (6.921,43), 0,786 (6.483,55), 0,618 (6.139), 0,5 (5.656,91), 0,382, 0,236 (5.358,17), 0 (4.839,10); label A, B, C; Golden Ratio; Diagonal Resistance; S&P Linear Price Scale."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1991623775243366401","orig":"@BullTheoryio @AshCrypto You’re kidding, right!? \n\n• Most overvalued market in history \n• Most concentrated market in history \n• Most leverage in market history \n• Most Call Volume in history \n\n‼️ AND TO TOP IT ALL OFF REAL TECHNICAL ANALYSIS THAT CALLED THE TOP WEEKS BEFORE ANY CARNAGE BEGAN. ‼️","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_384","now":{"img":"now_384","label":"S&P 500 (Yahoo Finance)","postClose":"6.603","postDate":"21 Nov 25","last":"7.378","lastDate":"23 Des 26","chg":11.74,"hi":"7.845","lo":"6.317","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"6.921","label":"Fib 1 6.921,43","role":"R"}]},{"num":"386","group":"more","title":"Small caps / iShares Russell 2000 ETF (Daily) - gagal di MA 100 pada reli singkat, masih ada gap di atasnya","wib":"2025-11-20T00:40","wibLabel":"20 Nov 2025, 00:40 WIB","analisa":"Menurutnya small caps kemarin GAGAL di MA 100 hanya dengan reli paling singkat. Meskipun ada gap di atasnya, ia meragukan orang mau menanamkan uang di indeks small cap yang lebih dari SETENGAH perusahaannya tidak untung. Chart harian menunjukkan IWM 234,24 berada tepat di MA 100 (lingkaran hijau di 234), setelah sempat turun ke sekitar 231-232 pada 18 November dan memantul. MA 50 berada jauh di atas di 243,29 dan menjadi resistance berikutnya.","details":[["Data","IWM 234,24 (+1,48, +0,64%); Open 231,31, High 235,08, Low 230,96, Vol 56.151.857; MA 50 243,29; MA 100 sekitar 234 (lingkaran); rentang 30 menit, 3 garis rata-rata bergerak."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1991199943420199100","orig":"Small caps yesterday FAILED at their 100MA yesterday on the briefest of rallies. \n\nWhile there are gaps overhead, who would invest their hard earned money in a small cap index that has more than HALF of the companies within it not even profitable? Asking for a friend…","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_386","now":{"img":"now_386","label":"IWM (Yahoo Finance)","postClose":"229,1","postDate":"20 Nov 25","last":"266,8","lastDate":"23 Des 26","chg":16.44,"hi":"305,2","lo":"229,6","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"234,0","label":"MA 100 ~234","role":"R"}]}];

const ASSETS = ["S&P/Nasdaq/Dow"];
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
    <Page title="Indeks saham AS bagian 4 | @JTheretohelp1" summary="Chart S&P 500, Nasdaq, Dow, Russell 2000, dan indeks saham AS lain dari @JTheretohelp1 (postingan 264–388), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN 264–388 · NOV 2025 – JUN 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Indeks saham AS bagian 4</div>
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
