import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_168":{"s":"indeks2_orig","x":0.0,"y":0.110628,"w":0.249415,"h":0.075007,"ar":2.47104},"orig_169":{"s":"indeks2_orig","x":0.260327,"y":0.0,"w":0.22915,"h":0.296554,"ar":0.57422},"orig_170":{"s":"indeks2_orig","x":0.510912,"y":0.0,"w":0.228371,"h":0.296554,"ar":0.57227},"orig_171":{"s":"indeks2_orig","x":0.768122,"y":0.0,"w":0.214341,"h":0.296554,"ar":0.53711},"orig_173":{"s":"indeks2_orig","x":0.015588,"y":0.297133,"w":0.218239,"h":0.296554,"ar":0.54688},"orig_174":{"s":"indeks2_orig","x":0.267732,"y":0.297133,"w":0.214341,"h":0.296554,"ar":0.53711},"orig_177":{"s":"indeks2_orig","x":0.50039,"y":0.408051,"w":0.249415,"h":0.074718,"ar":2.48062},"orig_182":{"s":"indeks2_orig","x":0.767732,"y":0.297133,"w":0.214731,"h":0.296554,"ar":0.53809},"orig_186":{"s":"indeks2_orig","x":0.017147,"y":0.594266,"w":0.214731,"h":0.296554,"ar":0.53809},"orig_193":{"s":"indeks2_orig","x":0.250195,"y":0.677382,"w":0.249415,"h":0.130032,"ar":1.42539},"orig_202":{"s":"indeks2_orig","x":0.50039,"y":0.701998,"w":0.249415,"h":0.080799,"ar":2.29391},"orig_207":{"s":"indeks2_orig","x":0.750585,"y":0.701998,"w":0.249415,"h":0.080799,"ar":2.29391},"orig_210":{"s":"indeks2_orig","x":0.0,"y":0.898928,"w":0.249415,"h":0.093252,"ar":1.98758},"orig_212":{"s":"indeks2_orig","x":0.250195,"y":0.900956,"w":0.249415,"h":0.089487,"ar":2.0712},"orig_214":{"s":"indeks2_orig","x":0.50039,"y":0.903562,"w":0.249415,"h":0.084275,"ar":2.19931},"orig_221":{"s":"indeks2_orig","x":0.750585,"y":0.891399,"w":0.249415,"h":0.108601,"ar":1.70667},"thumb_168":{"s":"indeks2_th","x":0.0,"y":0.10988,"w":0.248139,"h":0.074792,"ar":2.46914},"thumb_169":{"s":"indeks2_th","x":0.260546,"y":0.0,"w":0.228288,"h":0.295476,"ar":0.575},"thumb_170":{"s":"indeks2_th","x":0.511166,"y":0.0,"w":0.227047,"h":0.295476,"ar":0.57188},"thumb_171":{"s":"indeks2_th","x":0.769231,"y":0.0,"w":0.2134,"h":0.295476,"ar":0.5375},"thumb_173":{"s":"indeks2_th","x":0.014888,"y":0.297322,"w":0.217122,"h":0.295476,"ar":0.54688},"thumb_174":{"s":"indeks2_th","x":0.26799,"y":0.297322,"w":0.2134,"h":0.295476,"ar":0.5375},"thumb_177":{"s":"indeks2_th","x":0.501241,"y":0.407202,"w":0.248139,"h":0.074792,"ar":2.46914},"thumb_182":{"s":"indeks2_th","x":0.769231,"y":0.297322,"w":0.2134,"h":0.295476,"ar":0.5375},"thumb_186":{"s":"indeks2_th","x":0.01737,"y":0.594645,"w":0.2134,"h":0.295476,"ar":0.5375},"thumb_193":{"s":"indeks2_th","x":0.25062,"y":0.677747,"w":0.248139,"h":0.129271,"ar":1.42857},"thumb_202":{"s":"indeks2_th","x":0.501241,"y":0.701754,"w":0.248139,"h":0.080332,"ar":2.29885},"thumb_207":{"s":"indeks2_th","x":0.751861,"y":0.701754,"w":0.248139,"h":0.080332,"ar":2.29885},"thumb_210":{"s":"indeks2_th","x":0.0,"y":0.899354,"w":0.248139,"h":0.093259,"ar":1.9802},"thumb_212":{"s":"indeks2_th","x":0.25062,"y":0.9012,"w":0.248139,"h":0.088643,"ar":2.08333},"thumb_214":{"s":"indeks2_th","x":0.501241,"y":0.90397,"w":0.248139,"h":0.084026,"ar":2.1978},"thumb_221":{"s":"indeks2_th","x":0.751861,"y":0.891967,"w":0.248139,"h":0.108033,"ar":1.7094},"now_168":{"s":"indeks2_now","x":0.0,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_169":{"s":"indeks2_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_170":{"s":"indeks2_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_171":{"s":"indeks2_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_173":{"s":"indeks2_now","x":0.0,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_174":{"s":"indeks2_now","x":0.250098,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_177":{"s":"indeks2_now","x":0.500195,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_182":{"s":"indeks2_now","x":0.750293,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_186":{"s":"indeks2_now","x":0.0,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_193":{"s":"indeks2_now","x":0.250098,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_202":{"s":"indeks2_now","x":0.500195,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_207":{"s":"indeks2_now","x":0.750293,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_210":{"s":"indeks2_now","x":0.0,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_212":{"s":"indeks2_now","x":0.250098,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_214":{"s":"indeks2_now","x":0.500195,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_221":{"s":"indeks2_now","x":0.750293,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"orig_228":{"s":"indeks2b_orig","x":0.0,"y":0.354492,"w":0.249415,"h":0.291016,"ar":2.14765},"orig_229":{"s":"indeks2b_orig","x":0.250195,"y":0.200195,"w":0.249415,"h":0.598633,"ar":1.04405},"orig_240":{"s":"indeks2b_orig","x":0.50039,"y":0.337891,"w":0.249415,"h":0.324219,"ar":1.92771},"orig_263":{"s":"indeks2b_orig","x":0.764224,"y":0.0,"w":0.222136,"h":1.0,"ar":0.55664},"thumb_228":{"s":"indeks2b_th","x":0.0,"y":0.353125,"w":0.248139,"h":0.290625,"ar":2.15054},"thumb_229":{"s":"indeks2b_th","x":0.25062,"y":0.2,"w":0.248139,"h":0.6,"ar":1.04167},"thumb_240":{"s":"indeks2b_th","x":0.501241,"y":0.3375,"w":0.248139,"h":0.325,"ar":1.92308},"thumb_263":{"s":"indeks2b_th","x":0.765509,"y":0.0,"w":0.220844,"h":1.0,"ar":0.55625},"now_228":{"s":"indeks2b_now","x":0.0,"y":0.0,"w":0.249707,"h":1.0,"ar":1.67277},"now_229":{"s":"indeks2b_now","x":0.250098,"y":0.0,"w":0.249707,"h":1.0,"ar":1.67277},"now_240":{"s":"indeks2b_now","x":0.500195,"y":0.0,"w":0.249707,"h":1.0,"ar":1.67277},"now_263":{"s":"indeks2b_now","x":0.750293,"y":0.0,"w":0.249707,"h":1.0,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "indeks2_now": "../assets/0bdad90f78c46dba47e273fc.webp",
  "indeks2_orig": "../assets/c62975dc13cbf943c1f73cc6.webp",
  "indeks2_th": "../assets/23c23ee8d7170c56e61b9198.webp",
  "indeks2b_now": "../assets/fc520a98d2074fefc6aa5008.webp",
  "indeks2b_orig": "../assets/8609a9f4122eecaa23ecd906.webp",
  "indeks2b_th": "../assets/2f97ccf467f9be7c67f0f39b.webp",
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
const DATA: Card[] = [{"num":"168","group":"more","title":"S&P 500 (2W) - mendekati rail atas channel paralel, OBV divergen","wib":"2026-04-21T06:13","wibLabel":"21 Apr 2026, 06:13 WIB","analisa":"Harga sangat dekat dengan rail atas channel paralel, sementara OBV divergen dan indeks equal-weighted (QQEW, SPXEW) gagal mengonfirmasi. Jika 1,272 (7.187) dan rail tertembus, bisa jadi menarik, tetapi ia menyarankan hati-hati di sini.","details":[["Data","S&P 500 7.109,14 (-0,24%); Fib 1,272 (7.187,13); 1 (7.000,50); 0,786 (6.853,67); 0 (6.314,37)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2046366672206934290","orig":"@WalterDeemer @FrankCappelleri We’re getting awfully close to the top of a parallel channel rail, Walter. This is happening as OBV are diverging & equal weighted indexes have failed to confirm (QQEW, SPXEW). But should the 1.272 (7187) & rail break it could get interesting. Me? I’d be careful here until we","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"invalidasi","img":"orig_168","now":{"img":"now_168","label":"S&P 500 (Yahoo Finance)","postClose":"7.064,0","postDate":"21 Apr 26","last":"7.349,2","lastDate":"21 Des 26","chg":4.04,"hi":"7.844,5","lo":"6.882,7","events":[{"what":"invalid","level":"Fib 1,272 (7.187) dan rail atas channel","hit":"30 Apr 26","dir":"naik","weekly":false}],"offchart":[],"note":"Bila Fib 1,272 (7.187) dan rail tertembus, bisa jadi menarik (pandangan hati-hati batal)."},"levels":[{"v":"7.187,1","label":"Fib 1,272 7.187","role":"R"}]},{"num":"169","group":"more","title":"Dow Jones Transportation (1W) - mendekati Fib 1,618 dan target inverse H&S","wib":"2026-04-15T10:22","wibLabel":"15 Apr 2026, 10:22 WIB","analisa":"Fib 1,618 dan pengukuran inverse H&S sudah dekat, dan bearish divergence RSI mingguan sudah muncul.","details":[["Data","DJT 21.263,78; high 21.875,70; Fib 1,618 (21.287,53); 1 (17.893,...); 0,786 (16.717,65); 0,5 (15.146,76); 0,382 (14.498,63); 0,236 (13.696,70); 0 (12.400,44)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2044255111325626758","orig":"@great_martis DJT Weekly 🤏 \n\n• 1.618 Fib incoming \n• Inverse H&S Measurement incoming 📏 \n• Weekly Bearish Divergence on RSI ✅ \n\nClose, really close.","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_169","now":{"img":"now_169","label":"Dow Jones Transportation (Yahoo Finance)","postClose":"20.948","postDate":"15 Apr 26","last":"19.980","lastDate":"21 Des 26","chg":-4.62,"hi":"24.826","lo":"19.130","events":[{"what":"target","level":"Fib 1,618 (21.288) / target inverse H&S","hit":"16 Apr 26","dir":"naik","weekly":false}],"offchart":[],"note":"Harga mendekati Fib 1,618 (21.288) dan target pengukuran inverse H&S."},"levels":[{"v":"21.288","label":"Fib 1,618 21.288","role":"R"}]},{"num":"170","group":"more","title":"S&P 500 E-mini Futures (2h) - resistance Guppy 2 jam dengan hidden bearish divergence","wib":"2026-04-02T08:56","wibLabel":"02 Apr 2026, 08:56 WIB","analisa":"Ada resistance Guppy di chart 2 jam dengan hidden bearish divergence. Menurutnya harga akan turun lebih rendah.","details":[["Data","ES 6.586,50 (-0,46%)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2039522380008075578","orig":"@FrankCappelleri No sir. \n\n2-hour guppy resistance with hidden bearish divergence. \n\nLower we shall go. \n\nHope all is well, Frank.","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_170","now":{"img":"now_170","label":"S&P 500 Futures ES1! (Yahoo Finance)","postClose":"6.622,2","postDate":"2 Apr 26","last":"7.390,8","lastDate":"23 Des 26","chg":11.6,"hi":"7.897,5","lo":"6.567,0","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"171","group":"more","title":"IWM / Russell 2000 ETF (2W) - tertolak di Fib 1,272, pantau 21EMA mingguan","wib":"2026-03-13T03:33","wibLabel":"13 Mar 2026, 03:33 WIB","analisa":"Harga tertolak di Fib 1,272 dan membentuk shooting star. Perhatikan 21EMA mingguan, karena penembusannya akan mengonfirmasi puncak sebelumnya.","details":[["Data","IWM 247,46 (-2,15%); Fib 1,272 (262,95); 1 (243,09); 0,786 (227,47); 0,5 (206,60); 0,382 (197,98); 0,236 (187,33); 0 (170,10)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2032193368831230036","orig":"@toucan456 It rejected at the 1.272. So, keep your eyes on the weekly 21EMA. That would confirm the prior top.","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_171","now":{"img":"now_171","label":"IWM (Yahoo Finance)","postClose":"246,6","postDate":"13 Mar 26","last":"267,6","lastDate":"21 Des 26","chg":8.52,"hi":"305,2","lo":"238,7","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"262,9","label":"Fib 1,272 262,95","role":"R"},{"v":"243,1","label":"Fib 1 243,09","role":"S"}]},{"num":"173","group":"more","title":"Nasdaq 100 E-mini Futures (3W) - MACD 3 mingguan hampir bear cross","wib":"2026-03-06T11:23","wibLabel":"06 Mar 2026, 11:23 WIB","analisa":"Candle 3 mingguan ditutup besok, dan kecuali ada penyelamatan di akhir, ada perkembangan menarik: MACD 3 mingguan Nasdaq hampir bear cross (panah kuning). Chart juga menunjukkan double top di gelombang 5 dengan break rising bearish wedge, serta koreksi WXYXZ.","details":[["Data","NQ 25.085,50 (+0,14%); Fib 1,618 (25.785,25); 1 (22.277,75); 0,786 (21.063,25); 0,618 (20.109,75); 0,5 (19.440,00); 0,382 (18.770,25); 0,236 (17.941,75); 0 (16.602,25)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2029774961418850321","orig":"@TonySeverinoCMT We are, Tony. The 3-week candle closes tomorrow. And barring a stick save, some interesting developments are happening. \n\nThe 3-week MACD is about to Bear cross on Nasdaq. Yellow arrows for emphasis. Sorry it’s a screenshot, I just logged off my computer 🖥️ \n\nHope all is well!","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_173","now":{"img":"now_173","label":"Nasdaq Futures NQ1! (Yahoo Finance)","postClose":"24.670","postDate":"6 Mar 26","last":"27.798","lastDate":"23 Des 26","chg":12.68,"hi":"31.616","lo":"22.962","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"25.785","label":"Fib 1,618 25.785","role":"R"}]},{"num":"174","group":"more","title":"S&P 500 (1D) - Advance/Decline line dan puncak pasar 2007","wib":"2026-03-04T00:25","wibLabel":"04 Mar 2026, 00:25 WIB","analisa":"Garis A/D cenderung mencapai puncak bersamaan dengan pasar, contohnya 2007. TA menunjukkan potensi breakdown indeks utama, dan oscillator akan mendahului sebelum garis A/D akhirnya turun. A/D sudah turun dari puncaknya.","details":[["Data","S&P 500 (SPCFD) 6.793,55 (-1,28%); chart pembanding 2005-2007 dengan label \"A/D ATH 2007\"."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2028884564144226524","orig":"@kurtsaltrichter A/D tends to peak at the same time as markets do. \n\nCase in point: 2007\n\nThe TA is suggesting a breakdown in the major indices though and the oscillators will lead before the A/D line finally breaks lower. Fwiw, A/D is down from its peak as of today’s print. Hope this helps.","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_174","now":{"img":"now_174","label":"S&P 500 (Yahoo Finance)","postClose":"6.869,5","postDate":"4 Mar 26","last":"7.349,2","lastDate":"21 Des 26","chg":6.98,"hi":"7.844,5","lo":"6.316,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"177","group":"more","title":"S&P 500 (1W) - channel multi-tahun dan BB width squeeze","wib":"2026-02-20T03:09","wibLabel":"20 Feb 2026, 03:09 WIB","analisa":"Ia mengingatkan bahwa chart mingguan juga memicu selloff hingga April lalu, dengan BB width dan indikator squeeze di panel bawah.","details":[["Data","S&P 500 6.848,88 (-0,47%); label October 2025, Q1 2026, diagonal support, multi-year price channel, tariff tantrum low."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2024577040943337581","orig":"@Mr_Derivatives Don’t forget the weekly also triggered the selloff into last April. \n\nBB width with squeeze indicator below\n👇","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_177","now":{"img":"now_177","label":"S&P 500 (Yahoo Finance)","postClose":"6.909,5","postDate":"20 Feb 26","last":"7.349,2","lastDate":"21 Des 26","chg":6.36,"hi":"7.844,5","lo":"6.316,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"182","group":"more","title":"Nasdaq Composite (1W) - channel, Fib 1,618 dan 21EMA mingguan","wib":"2026-02-15T04:57","wibLabel":"15 Feb 2026, 04:57 WIB","analisa":"Nasdaq dalam channel naik dengan level Fib retracement. Dua puncak sebelumnya di channel ditandai silang merah, dan area koreksi ditandai elips -16% dan -28%. MACD mingguan sudah bearish. Ia menambahkan konteks weekly 21EMA.","details":[["Data","Nasdaq 22.546,67 (-0,22%); Fib 1,618 = 23.580,30; 1 = 20.227,92; 0,786 = 19.067,07; 0,618 = 18.155,04; 0,5 = 17.225,64; 0,382 = 16.825,55; 0,236 = 16.083,56; 0 = 14.803,36; koreksi sebelumnya -16% dan -28%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2022792355280007320","orig":"@GRichM77 @TriggerTrades I was merely detailing the technical aspects of what had happened, but here is one of the Nasdaq with the weekly 21EMA for your reference.","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_182","now":{"img":"now_182","label":"Nasdaq Composite (Yahoo Finance)","postClose":"22.547","postDate":"13 Feb 26","last":"25.017","lastDate":"21 Des 26","chg":10.96,"hi":"27.723","lo":"20.690","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"23.580","label":"Fib 1,618 23.580","role":"R"}]},{"num":"186","group":"more","title":"S&P 400 (2W) - irregular flat menuju rail atas di 1,272","wib":"2026-02-07T22:36","wibLabel":"07 Feb 2026, 22:36 WIB","analisa":"Menurutnya indeks ini membentuk irregular flat, bukan cup and handle. Gelombang (C) sedang naik menuju rail atas channel di level 1,272. Semua puncak sebelumnya terjadi saat money flow (MFI) menurun, dan sekarang MFI juga turun (panah merah). Ia bilang tidak bijak long di sini.","details":[["Data","S&P 400 (SPCFD) 3.587,00 (+3,07%); Fib 1,272 = 3.645,73; 1 = 3.403,55; 0,786 = 3.213,01; 0,618 = 3.063,42; 0,5 = 2.958,36; 0,382 = 2.853,29; 0,236 = 2.723,30."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2020159796452757895","orig":"Just a little more to go! \n\nOnce you tag the upper rail at the 1.272 you get a text book irregular flat. That is NOT a cup and handle as a “V shaped” handle isn’t even close to how one forms. Furthermore, you will find that all prior tops came on the heels of falling money flow (MFI). Good luck longing here. The big money has already come and gone. Retail will be the bag holders next.","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"kena target","img":"orig_186","now":{"img":"now_186","label":"S&P 400 (Yahoo Finance)","postClose":"3.587,0","postDate":"6 Feb 26","last":"3.573,5","lastDate":"21 Des 26","chg":-0.38,"hi":"3.929,0","lo":"3.272,2","events":[{"what":"target","level":"Rail atas channel di Fib 1,272 (3.646)","hit":"17 Apr 26","dir":"naik","weekly":false}],"offchart":[],"note":"Gelombang (C) menuju rail atas channel di Fib 1,272 (3.646)."},"levels":[{"v":"3.645,7","label":"Fib 1,272 3.646","role":"R"}]},{"num":"193","group":"more","title":"S&P 500 - pola mirip awal 2025, pasar mulai lelah","wib":"2026-01-26T20:39","wibLabel":"26 Jan 2026, 20:39 WIB","analisa":"Chart dari The Market Ear/LSEG dengan dua lengkungan biru yang membandingkan pola 2024-awal 2025 dan pola saat ini. Menurut komentarnya, setup sekarang mirip awal 2025: indeks naik 39% dari low April, tapi SPX hampir tidak bergerak sejak Oktober dan momentum melemah.","details":[["Data","SPX 6.893,12; indeks naik 39% dari low April (dari teks)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2015781717286461925","orig":"Interesting look 👀 \n\nCommentary/chart from The Mkt Ear/LSEG\n👇 \n“Today, the setup looks uncomfortably similar to early 25’: the index is up 39% from April lows, yet SPX has done little since October. Momentum isn’t great, & the Mkt is starting to feel tired beneath the surface”","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_193","now":{"img":"now_193","label":"S&P 500 (Yahoo Finance)","postClose":"6.950,2","postDate":"26 Jan 26","last":"7.349,2","lastDate":"21 Des 26","chg":5.74,"hi":"7.844,5","lo":"6.316,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"202","group":"more","title":"IWM / Russell 2000 (2W) - rintangan ekstensi Fib 4,236","wib":"2026-01-09T10:48","wibLabel":"09 Jan 2026, 10:48 WIB","analisa":"IWM mendekati level ekstensi Fib 4,236 yang menjadi rintangan besar (panah). Jika ditembus dan bertahan beberapa minggu, sangat bullish; jika gagal, sebaliknya.","details":[["Data","IWM 258,27 (+1,09%); Fib 4,236 = 253,56; 3,618 = 221,58; 2,618 = 169,82; 1,618 = 118,07; 1 = 86,09; 0,786 = 78,01; 0,618 = 66,32; 0,5 = 60,21; 0,382 = 54,10; 0,236 = 46,55; 0 = 34,33."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2009472331585122485","orig":"@NEOHSportsFan Bob, here’s the 2 week Fib extension. The level IWM/Russell 2000 needs to clear is quite the hurdle as it’s the full 4.236 Fibonacci measurement. \n\nIf it breaks, and holds for a couple of weeks, it’s wildly bullish. But if it fails, the opposite is the case.","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Netral","status":"kena target","img":"orig_202","now":{"img":"now_202","label":"IWM (Yahoo Finance)","postClose":"260,2","postDate":"9 Jan 26","last":"267,6","lastDate":"21 Des 26","chg":2.83,"hi":"305,2","lo":"238,7","events":[{"what":"target","level":"Ekstensi Fib 4,236 (253,56), close mingguan","hit":"30 Jan 26","dir":"naik","weekly":true}],"offchart":[],"note":"Jika Fib 4,236 (253,56) ditembus dan bertahan beberapa minggu, sangat bullish; jika gagal, sebaliknya."},"levels":[{"v":"253,6","label":"Fib 4,236 253,56","role":"R"}]},{"num":"207","group":"more","title":"S&P 500 (Monthly) - Cup & handle, megaphone, dan hanging man","wib":"2025-12-21T01:58","wibLabel":"21 Des 2025, 01:58 WIB","analisa":"Menebak pergerakan pasar dan menyerahkan masa depan finansial pada keberuntungan itu berisiko; ajakan belajar trading dengan lebih akurat. Chart bulanan menunjukkan cup & handle 2022-2023 dengan measured move ke atas, lalu pola megaphone (expanding) dan candle hanging man di puncak dekat resistance horizontal merah sekitar 6.888.","details":[["Data","Last 6.838,68 (+70,86, +1,05%); resistance horizontal sekitar 6.888,96; garis leher cup sekitar 4.900."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2002453584089436219","orig":"S&P Monthly \n\nQuick guessing at market moves and leaving your financial future to chance. \n\nThis Holiday season decide to start investing in yourself and LEARN how to trade markets with greater accuracy.","asset":"S&P/Nasdaq/Dow","tf":"Bulanan","bias":"Bearish","status":"invalidasi","img":"orig_207","now":{"img":"now_207","label":"S&P 500 (Yahoo Finance)","postClose":"6.834,5","postDate":"19 Des 25","last":"7.349,2","lastDate":"21 Des 26","chg":7.53,"hi":"7.844,5","lo":"6.316,9","events":[{"what":"invalid","level":"Resistance horizontal ~6.889","hit":"23 Des 25","dir":"naik","weekly":false}],"offchart":[],"note":"Hanging man di puncak dekat resistance horizontal ~6.889; tembus di atasnya membatalkan sinyal puncak."},"levels":[{"v":"6.889,0","label":"Resistance ~6.889","role":"R"}]},{"num":"210","group":"more","title":"SPY / S&P 500 (2H) - Skema distribusi Wyckoff dengan UTAD","wib":"2025-12-19T07:02","wibLabel":"19 Des 2025, 07:02 WIB","analisa":"Chart ini juga yang menentukan nasib Bitcoin di UTAD. Foto layar menunjukkan skema distribusi Wyckoff: PSY, BC, AR, ST, SOW in Phase B, UT, lalu UTAD dan test, diikuti LPSY, SOW, dan LPSY di Phase D menuju Phase E. Di sampingnya ada diagram \"Analyses of Trading Ranges\".","details":[["Data","Close 689,06; O 688,43; H 689,09; L 688,04."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2001805347775021507","orig":"@TheMoneyWeekly You mean this one that also determined Bitcoins fate at the UTAD","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_210","now":{"img":"now_210","label":"SPY (Yahoo Finance)","postClose":"680,6","postDate":"19 Des 25","last":"731,5","lastDate":"21 Des 26","chg":7.48,"hi":"781,6","lo":"629,3","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"212","group":"more","title":"S&P 500 (Weekly) - Analog rounding top GFC dari member","wib":"2025-12-16T08:25","wibLabel":"16 Des 2025, 08:25 WIB","analisa":"Chart kiriman salah satu member \"7th Key\" yang disebut punya wawasan teknikal bagus. Chart mingguan S&P 500 era GFC memperlihatkan rounding top besar, garis tren naik merah yang tertembus, garis support horizontal hijau, dan tanggal 10 Des 2007, 3 Mar 2008, 19 Mei 2008 sebelum crash.","details":[["Data","Header S&P 500 CFD: 6.860,19, close 6.816,52; garis horizontal hijau di chart GFC sekitar 1.369,92."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2000739021022982215","orig":"From one of our 7th Key Members 🔑 \n\nWho has great technical insight in his own right…\n\nThanks, Vinny 🙏","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_212","now":{"img":"now_212","label":"S&P 500 (Yahoo Finance)","postClose":"6.800,3","postDate":"16 Des 25","last":"7.349,2","lastDate":"21 Des 26","chg":8.07,"hi":"7.844,5","lo":"6.316,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"214","group":"more","title":"S&P 500 (Daily) - Pengukuran Fibonacci tercapai, mungkin new high kecil dulu","wib":"2025-12-07T01:49","wibLabel":"07 Des 2025, 01:49 WIB","analisa":"Mungkin ada new high kecil sebelum turun ke kedalaman. Pengukuran pada dasarnya sudah tercapai. Terasa mirip 2021/22 dan Des/Jan 2025. Chart menandai \"6186 Top Call\", \"V-Shaped Bottom\", \"4835 Bottom Call\", titik A-B-C, dan kemungkinan double top di area 1,618 pada November-Desember.","details":[["Data","Last 6.870,39; Fib 1,618 (6.969,27); 0,786 (6.692,61); 1,272 (6.513,15); 0,5 (6.364,27); 0,382 (6.228,80); 1 (6.154,59); 0,236 (6.061,19); 0,786 (5.872,48); 0,5 (5.790,26); 0,618 (5.651,01); 0,5 (5.495,45); 0,382 (5.339,90); 0,236 (5.147,43); 6186 Top Call; 4835 Bottom Call."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1997377915466527183","orig":"@themarketear Nah. Maybe a token new high before we plumb the depths of the abyss. \n\nMeasurements essentially achieved. Feels a lot like 2021/22 and Dec/Jan 2025. Time will tell. \n\nAll that said, appreciate your work. It’s refreshingly good. 😊","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_214","now":{"img":"now_214","label":"S&P 500 (Yahoo Finance)","postClose":"6.870,4","postDate":"5 Des 25","last":"7.349,2","lastDate":"21 Des 26","chg":6.97,"hi":"7.844,5","lo":"6.316,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"6.969,3","label":"Fib 1,618 6.969","role":"R"}]},{"num":"221","group":"more","title":"S&P 500 (Weekly) - Backtest garis tren setelah breakout","wib":"2025-11-24T08:24","wibLabel":"24 Nov 2025, 08:24 WIB","analisa":"Chart diperbaiki. Jangan kaget bila ada reflexive retrace rally dari garis tren. Seasonalitas biasanya bagus menjelang Thanksgiving, tapi siap-siap bahwa itu hanya retrace. Chart menandai \"Just a backtest of this trendline breakout?\" dengan garis tren putus biru, plus RSI mingguan dengan garis tren turun.","details":[["Data","Close 6.602,99; RSI(14) 57,23."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/1992766204130275432","orig":"@Mr_Derivatives Fixed it. But to your point, don’t be surprised by a reflexive retrace rally off of your trend line. Seasonality is generally good going into Thanksgiving. Just be prepared for it to be a retrace. \n\nPS-your observation is a good one though","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_221","now":{"img":"now_221","label":"S&P 500 (Yahoo Finance)","postClose":"6.705,1","postDate":"24 Nov 25","last":"7.349,2","lastDate":"21 Des 26","chg":9.61,"hi":"7.844,5","lo":"6.316,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"228","group":"more","title":"SPDR S&P 500 ETF / SPY (1D) - jalur A-B-C: turun ke OpEx lalu Santa rally sebelum tren turun berlanjut","wib":"2026-12-10T22:37","wibLabel":"10 Des 2026, 22:37 WIB","analisa":"Balasan kepada John. Call John justru sesuai dengan yang ia perkirakan: ini wrong footing paling ekstrem dan menarik dari sisi Fibonacci. Jalur yang ia posting di platformnya: A = swing high terakhir, B = turun bertahap ke OpEx (retrace 0,618), C = measured move (Santa rally, jika terjadi). Garis putus-putus vertikal = OpEx minggu depan, dan A→B = B→C. Artinya akan ada rasa sakit di kedua arah sebelum tren turun berlanjut memasuki Tahun Baru. Skenario ini hanya invalid jika ada daily close di bawah awal A (swing low terakhir); jika itu terjadi, kenaikan akhir tahun menjadi kurang mungkin. Chart menandai (A), (B), (C) dengan panah merah besar turun setelah C, dan profil volume di kanan.","details":[["Data","SPY 724,75 (+0,05%); garis putus vertikal 18 Dec '26 (OpEx); Fibonacci 1 (761,18), 0,786 (749,60), 0,618 (740,54), 0,382 (727,81), 0,236 (727,98), 0,5 (713,68), 0,618 (707,23), 0,786 (698,09), 1 (686,46); pengukuran 54,07 (7,65%) dan 53,81 (7,82%); Overnight 718,20."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2131050570622345582","orig":"John, hope you are having a wonderful December and ready for Santa. As for your call, it is actually what I am expecting. \n\nIt is the ultimate in wrong footing. Plus, it is lovely from a Fibonacci perspective. I put this on my own platform earlier today: \n\nPath = A->B->C\n\nWhere A = Last Swing High\n\nWhere B = Grind down into OpEx (.618 Retrace)\n\nWhere C = Measured Move (Santa Rally, IF it occurs)\n\nNOTE: Vertical Dashed Line = OpEx Next Week\n\nA→B = B→C\n\nThis would mean PAIN in BOTH directions before a resumption of trend lower as we head into the New Year.\n\nINVALIDATED ONLY WITH A DAILY CLOSE UNDER START OF A, LAST SWING LOW. IF THAT OCCURS, END OF YEAR MOVE HIGHER BECOMES LESS LIKELY.\n\nHave a Great Christmas, John!","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"masih berjalan","img":"orig_228","now":{"img":"now_228","label":"SPY (Yahoo Finance)","postClose":"703,5","postDate":"10 Des 26","last":"731,5","lastDate":"21 Des 26","chg":3.98,"hi":"733,5","lo":"687,8","events":[],"offchart":[],"note":"Skenario batal bila ada daily close di bawah awal A; belum terjadi."},"levels":[{"v":"686,5","label":"Fib 1 686,46","role":"I"}]},{"num":"229","group":"more","title":"S&P 500 / SPX (Weekly) - bulls hidup dari doa dan waktu pinjaman menjelang FOMC dan OpEx","wib":"2026-12-09T04:35","wibLabel":"9 Des 2026, 04:35 WIB","analisa":"Menurutnya bulls sedang hidup dari doa dan waktu pinjaman. Dengan keputusan suku bunga FOMC besok (kemungkinan kenaikan 25 bps) dan OpEx terbesar tahun ini minggu depan, banyak pelaku pasar berisiko lengah. Pandangan teknikal 7th Key: terlepas dari kemungkinan rally akhir tahun (yang tidak pasti), pasar menghadapi risiko serius collapse setelah OpEx hingga awal 2027. Singkatnya, chart S&P tidak terlihat sehat. Chart mingguan StockCharts menampilkan EMA 26, MA 50, MA 200, ADX, dan MACD yang sudah bear cross dan menurun.","details":[["Data","SPX 7.257,08 (-0,55%), perubahan -39,99; EMA(26) 7.442,46; MA(50) 7.281,81; MA(200) 5.840,93; ADX(14) 20,79, +DI 13,74, -DI 30,95; MACD(12,26,9) -18,078, 57,507, -75,585."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2130416098210193493","orig":"S&P - Weekly\n\nBulls are living on a prayer and borrowed time. With tomorrow’s FOMC rate decision (likely a 25 bps hike) and the year’s largest OpEx next week, many market participants risk being caught off guard.\n\n7th Key’s technical take: Regardless of any potential year-end rally (which isn’t assured), markets face serious risk of collapse after OpEx into early 2027.\n\nTo put it simply for the non-technical investor: the S&P is not looking like a healthy chart.","asset":"S&P/Nasdaq/Dow","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_229","now":{"img":"now_229","label":"S&P 500 (Yahoo Finance)","postClose":"7.258","postDate":"9 Des 26","last":"7.349","lastDate":"21 Des 26","chg":1.26,"hi":"7.367","lo":"6.886","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"240","group":"more","title":"iShares Expanded Tech-Software Sector ETF / IGV (2W, Stoch/RSI) - Exhibit A: Stochastic/RSI 2 minggu IGV","wib":"2026-11-19T23:22","wibLabel":"19 Nov 2026, 23:22 WIB","analisa":"Balasan kepada @BCBacker: \"I present to your attention, Exhibit A\", yaitu Stochastic/RSI 2 minggu dari IGV. Chart hanya menampilkan oscillator Stochastic/RSI 2 minggu, yang baru berbalik turun dari area jenuh beli di dekat 100, dengan panah merah besar ke bawah.","details":[["Data","Panel 2-Week Stochastic/RSI IGV; oscillator baru turun dari sekitar 95-100."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2123451743636013378","orig":"@BCBacker I present to your attention, Exhibit A\n\n2-week Stochastic/RSI of IGV","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_240","now":{"img":"now_240","label":"IGV (Yahoo Finance)","postClose":"96,10","postDate":"19 Nov 26","last":"104,6","lastDate":"21 Des 26","chg":8.86,"hi":"106,0","lo":"90,91","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"263","group":"more","title":"Dow Jones Industrial Average (2W) - 1929 vs sekarang, lonjakan VIX berikutnya bisa awal sesuatu yang lebih besar","wib":"2025-10-12T04:45","wibLabel":"12 Okt 2025, 04:45 WIB","analisa":"Balasan kepada @TrendSpider. Menurutnya VIX indikator yang bagus saat bull market dan saat rasa takut SEHARUSNYA dibeli, tetapi lonjakan VIX berikutnya mungkin dilihat investor cerdas sebagai awal sesuatu yang lebih besar. Pembeli dip akan segera belajar bahwa makro, fundamental, dan valuasi benar-benar penting. Chart berjudul \"Current ? 1929\" menampilkan overlay Dow saat ini (merah) dengan Dow era 1929 (putih) pada skala log, dengan penanda panah dan titik yang menyelaraskan kedua periode.","details":[["Data","Dow 45.479,61 (-878,82, -1,90%); label \"Current ? 1929\"."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1977128540350169449","orig":"@TrendSpider VIX is great indicator when you are in a bull & when fear SHOULD be bought, but the next VIX spike might be viewed by smart investors as the beginning of something more. \n\nDip buyers will learn soon enough that macro, fundamentals, & valuations actually matter. \n\n1929 🆚 Now\n👇","asset":"S&P/Nasdaq/Dow","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_263","now":{"img":"now_263","label":"Dow Jones (Yahoo Finance)","postClose":"45.480","postDate":"10 Okt 25","last":"49.800","lastDate":"21 Des 26","chg":9.5,"hi":"54.744","lo":"45.057","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]}];

const ASSETS = ["Lainnya", "S&P/Nasdaq/Dow"];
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
                Data harga tidak tersedia{c.num === "146" ? " (seri OTHERS, total market cap kripto tanpa 10 besar, tidak tersedia dari sumber gratis)" : c.num === "198" ? " (chart membandingkan emas dengan yield Jepang 10 tahun pada dua sumbu; data gabungan tidak tersedia)" : ""}.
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
    <Page title="Indeks saham AS bagian 2 | @JTheretohelp1" summary="Chart S&P 500, Nasdaq, Dow, dan Russell 2000 tambahan dari @JTheretohelp1 (postingan 135–263), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN TAMBAHAN 135–263 · OKT 2025 – DES 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Indeks saham AS (bagian 2: postingan tambahan)</div>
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
