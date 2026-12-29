import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_135":{"s":"saham2_orig","x":0.0,"y":0.0,"w":0.249415,"h":0.081412,"ar":1.92771},"orig_137":{"s":"saham2_orig","x":0.250195,"y":0.0,"w":0.249415,"h":0.081412,"ar":1.92771},"orig_145":{"s":"saham2_orig","x":0.50039,"y":0.004169,"w":0.249415,"h":0.073075,"ar":2.14765},"orig_147":{"s":"saham2_orig","x":0.750585,"y":0.004169,"w":0.249415,"h":0.073075,"ar":2.14765},"orig_149":{"s":"saham2_orig","x":0.0,"y":0.089259,"w":0.249415,"h":0.066699,"ar":2.35294},"orig_151":{"s":"saham2_orig","x":0.250195,"y":0.086072,"w":0.249415,"h":0.073075,"ar":2.14765},"orig_153":{"s":"saham2_orig","x":0.50039,"y":0.091221,"w":0.249415,"h":0.062776,"ar":2.5},"orig_155":{"s":"saham2_orig","x":0.750585,"y":0.081903,"w":0.249415,"h":0.081412,"ar":1.92771},"orig_156":{"s":"saham2_orig","x":0.0,"y":0.163806,"w":0.249415,"h":0.081412,"ar":1.92771},"orig_158":{"s":"saham2_orig","x":0.250195,"y":0.163806,"w":0.249415,"h":0.081412,"ar":1.92771},"orig_160":{"s":"saham2_orig","x":0.50039,"y":0.163806,"w":0.249415,"h":0.081412,"ar":1.92771},"orig_161":{"s":"saham2_orig","x":0.750585,"y":0.163806,"w":0.249415,"h":0.081412,"ar":1.92771},"orig_163":{"s":"saham2_orig","x":0.017537,"y":0.245709,"w":0.214341,"h":0.251103,"ar":0.53711},"orig_166":{"s":"saham2_orig","x":0.250195,"y":0.329083,"w":0.249415,"h":0.08411,"ar":1.86589},"orig_167":{"s":"saham2_orig","x":0.50039,"y":0.339382,"w":0.249415,"h":0.063512,"ar":2.47104},"orig_175":{"s":"saham2_orig","x":0.750585,"y":0.315351,"w":0.249415,"h":0.11182,"ar":1.40351},"orig_176":{"s":"saham2_orig","x":0.017147,"y":0.497303,"w":0.214731,"h":0.251103,"ar":0.53809},"orig_178":{"s":"saham2_orig","x":0.267342,"y":0.497303,"w":0.214731,"h":0.251103,"ar":0.53809},"orig_179":{"s":"saham2_orig","x":0.50039,"y":0.591221,"w":0.249415,"h":0.063266,"ar":2.48062},"orig_194":{"s":"saham2_orig","x":0.761886,"y":0.497303,"w":0.226812,"h":0.251103,"ar":0.56836},"orig_195":{"s":"saham2_orig","x":0.0,"y":0.841834,"w":0.249415,"h":0.064983,"ar":2.41509},"orig_215":{"s":"saham2_orig","x":0.267342,"y":0.748897,"w":0.215121,"h":0.251103,"ar":0.53906},"orig_217":{"s":"saham2_orig","x":0.514809,"y":0.748897,"w":0.220187,"h":0.251103,"ar":0.55176},"orig_220":{"s":"saham2_orig","x":0.765004,"y":0.748897,"w":0.220187,"h":0.251103,"ar":0.55176},"thumb_135":{"s":"saham2_th","x":0.0,"y":0.0,"w":0.248139,"h":0.081123,"ar":1.92308},"thumb_137":{"s":"saham2_th","x":0.25062,"y":0.0,"w":0.248139,"h":0.081123,"ar":1.92308},"thumb_145":{"s":"saham2_th","x":0.501241,"y":0.0039,"w":0.248139,"h":0.072543,"ar":2.15054},"thumb_147":{"s":"saham2_th","x":0.751861,"y":0.0039,"w":0.248139,"h":0.072543,"ar":2.15054},"thumb_149":{"s":"saham2_th","x":0.0,"y":0.089704,"w":0.248139,"h":0.066303,"ar":2.35294},"thumb_151":{"s":"saham2_th","x":0.25062,"y":0.086583,"w":0.248139,"h":0.072543,"ar":2.15054},"thumb_153":{"s":"saham2_th","x":0.501241,"y":0.092044,"w":0.248139,"h":0.062402,"ar":2.5},"thumb_155":{"s":"saham2_th","x":0.751861,"y":0.082683,"w":0.248139,"h":0.081123,"ar":1.92308},"thumb_156":{"s":"saham2_th","x":0.0,"y":0.165367,"w":0.248139,"h":0.081123,"ar":1.92308},"thumb_158":{"s":"saham2_th","x":0.25062,"y":0.165367,"w":0.248139,"h":0.081123,"ar":1.92308},"thumb_160":{"s":"saham2_th","x":0.501241,"y":0.165367,"w":0.248139,"h":0.081123,"ar":1.92308},"thumb_161":{"s":"saham2_th","x":0.751861,"y":0.165367,"w":0.248139,"h":0.081123,"ar":1.92308},"thumb_163":{"s":"saham2_th","x":0.01737,"y":0.24805,"w":0.2134,"h":0.24961,"ar":0.5375},"thumb_166":{"s":"saham2_th","x":0.25062,"y":0.330733,"w":0.248139,"h":0.083463,"ar":1.86916},"thumb_167":{"s":"saham2_th","x":0.501241,"y":0.340874,"w":0.248139,"h":0.063183,"ar":2.46914},"thumb_175":{"s":"saham2_th","x":0.751861,"y":0.317473,"w":0.248139,"h":0.110764,"ar":1.40845},"thumb_176":{"s":"saham2_th","x":0.01737,"y":0.49922,"w":0.2134,"h":0.24961,"ar":0.5375},"thumb_178":{"s":"saham2_th","x":0.26799,"y":0.49922,"w":0.2134,"h":0.24961,"ar":0.5375},"thumb_179":{"s":"saham2_th","x":0.501241,"y":0.592044,"w":0.248139,"h":0.063183,"ar":2.46914},"thumb_194":{"s":"saham2_th","x":0.763027,"y":0.49922,"w":0.225806,"h":0.24961,"ar":0.56875},"thumb_195":{"s":"saham2_th","x":0.0,"y":0.842434,"w":0.248139,"h":0.064743,"ar":2.40964},"thumb_215":{"s":"saham2_th","x":0.26799,"y":0.75039,"w":0.2134,"h":0.24961,"ar":0.5375},"thumb_217":{"s":"saham2_th","x":0.516129,"y":0.75039,"w":0.218362,"h":0.24961,"ar":0.55},"thumb_220":{"s":"saham2_th","x":0.766749,"y":0.75039,"w":0.218362,"h":0.24961,"ar":0.55},"now_135":{"s":"saham2_now","x":0.0,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_137":{"s":"saham2_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_145":{"s":"saham2_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_147":{"s":"saham2_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_149":{"s":"saham2_now","x":0.0,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_151":{"s":"saham2_now","x":0.250098,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_153":{"s":"saham2_now","x":0.500195,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_155":{"s":"saham2_now","x":0.750293,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_156":{"s":"saham2_now","x":0.0,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_158":{"s":"saham2_now","x":0.250098,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_160":{"s":"saham2_now","x":0.500195,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_161":{"s":"saham2_now","x":0.750293,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_163":{"s":"saham2_now","x":0.0,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_166":{"s":"saham2_now","x":0.250098,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_167":{"s":"saham2_now","x":0.500195,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_175":{"s":"saham2_now","x":0.750293,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_176":{"s":"saham2_now","x":0.0,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_178":{"s":"saham2_now","x":0.250098,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_179":{"s":"saham2_now","x":0.500195,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_194":{"s":"saham2_now","x":0.750293,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_195":{"s":"saham2_now","x":0.0,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277},"now_215":{"s":"saham2_now","x":0.250098,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277},"now_217":{"s":"saham2_now","x":0.500195,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277},"now_220":{"s":"saham2_now","x":0.750293,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "saham2_now": "../assets/f2c1b34159137050a014db48.webp",
  "saham2_orig": "../assets/0d85012bbcea0bc5d53b11ed.webp",
  "saham2_th": "../assets/9d9f114a9ca95810e1d078ba.webp",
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
const DATA: Card[] = [{"num":"135","group":"more","title":"NVIDIA / NVDA (1D) - retrace ke tembok resistance kotak merah","wib":"2026-11-19T22:10","wibLabel":"19 Nov 2026, 22:10 WIB","analisa":"Chart terbaru dari Key Report yang ia kirim sehari setelah laporan keuangan NVDA. Kotak merah = tembok resistance; menurut anotasi, kotak ini adalah overhead supply yang membuat harga menembus rata-rata bergerak 20/50/100/200 di timeframe harian dan juga 0,236-0,618 Fibonacci retrace. Jika bergerak harian rata-rata terus berbalik turun, peluang pantulan ke 7th Key bisa memudar.","details":[["Data","NVDA 155,77 (+3,19%); Fibonacci 0,786 (219,09), 0,618 (201,64), 0,5 (190,27), 0,382 (179,31), 0,236 (167,04), 0 (148,69); kotak merah resistance kira-kira 167-201; 20/50/100/200 Moving Average Ribbon Rolling Over."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2123433666139594870","orig":"@doge88881 Here is a recent chart and note from the Key Report I sent yesterday after NVDA earnings. Hope this helps. Red box = A wall of resistance","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_135","now":{"img":"now_135","label":"NVDA (Yahoo Finance)","postClose":"146,0","postDate":"19 Nov 26","last":"141,4","lastDate":"21 Des 26","chg":-3.11,"hi":"171,5","lo":"118,2","events":[{"what":"target","level":"Kotak merah resistance bawah ~167 (tujuan retrace)","hit":"23 Nov 26","dir":"naik","weekly":false}],"offchart":[],"note":"Tujuan retrace: tembok resistance kotak merah ~167-201. Dicek apakah high harian setelah posting masuk kotak."},"levels":[{"v":"167,0","label":"Kotak merah bawah ~167","role":"R"},{"v":"201,0","label":"Kotak merah atas ~201","role":"R"}]},{"num":"137","group":"more","title":"IGV / iShares Expanded Tech-Software Sector ETF (4h) - tertolak di Fib 0,886, level wajib tahan untuk bulls","wib":"2026-11-03T22:11","wibLabel":"03 Nov 2026, 22:11 WIB","analisa":"Ia memperkirakan harga lebih rendah. IGV tertolak di Fib 0,886 yang penting (tidak ditampilkan) setelah reli yang mereka tangkap. Ia sudah short dan akan menambah short jika area support ditembus, dan menurutnya itu hanya soal waktu. Chart menandai H&S besar (LS, HEAD, RS???) dan level yang wajib dipertahankan bulls.","details":[["Data","IGV 101,64 (-0,30%); level wajib tahan bulls sekitar 90 (label 90,19); garis horizontal 92,19 dan 101,64; Support Zone 76,59-78,96; double bottom di April 25' Low; pola H&S dengan hitungan Elliott (1)-(5)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2117635911844515889","orig":"@MikeAnthony422 Lower. I will share one of my saved charts. But bottom line is that we rejected at a pivotal .886 Fib (not shown) after a rally we nailed and rode. I have since been short and will get more short if my area of support is breached. And it will be, just a matter of time.","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"masih berjalan","img":"orig_137","now":{"img":"now_137","label":"IGV (Yahoo Finance)","postClose":"102,7","postDate":"3 Nov 26","last":"104,6","lastDate":"21 Des 26","chg":1.9,"hi":"106,0","lo":"90,91","events":[{"what":"target","level":"Level wajib tahan ~90 (area support yang bila ditembus menambah short)","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":"Level wajib tahan bulls ~90,19; bila ditembus ia akan menambah short."},"levels":[{"v":"90,19","label":"Level wajib tahan ~90","role":"S"},{"v":"76,59","label":"Support zone 76,59","role":"S"},{"v":"78,96","label":"Support zone 78,96","role":"S"}]},{"num":"145","group":"more","title":"IGV / iShares Expanded Tech-Software Sector ETF (1W) - right shoulder H&S, menarik jika tembus Fib 0,886","wib":"2026-10-10T02:57","wibLabel":"10 Okt 2026, 02:57 WIB","analisa":"Ia menyukai chart rasio tetapi setuju IGV terlihat sedikit overheated karena MSFT. Jika menembus 0,886, barulah menarik. Chart menandai H&S dengan LS, HEAD dan RS???, double bottom di April 25' Low.","details":[["Data","IGV 112,57 (+2,72%); Fibonacci 1 (117,06), 0,886 (112,95), 0,786 (108,56), 0,618 (101,17), 0,5 (95,99), 0,382 (90,80), 0,236 (84,38), 0 (74,01); Support Zone 73,51-76,15."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2108648090874106188","orig":"@HTTR1987 I like the ratio chart but I agree the due to MSFT they look a touch overheated. \n\nIf we break the .886 though, then it gets interesting","asset":"Lainnya","tf":"Mingguan","bias":"Netral","status":"kena target","img":"orig_145","now":{"img":"now_145","label":"IGV (Yahoo Finance)","postClose":"112,7","postDate":"9 Okt 26","last":"104,6","lastDate":"21 Des 26","chg":-7.15,"hi":"113,7","lo":"90,91","events":[{"what":"target","level":"Fib 0,886 (112,95)","hit":"12 Okt 26","dir":"naik","weekly":false}],"offchart":[],"note":"Jika menembus Fib 0,886 (112,95), barulah menarik."},"levels":[{"v":"113,0","label":"Fib 0,886 112,95","role":"R"},{"v":"73,51","label":"Support zone 73,51","role":"S"}]},{"num":"147","group":"more","title":"Tesla / TSLA (1M) - rising wedge multi-tahun jebol, potensi gravestone doji bulanan","wib":"2026-09-28T22:23","wibLabel":"28 Sep 2026, 22:23 WIB","analisa":"Jangka panjang juga tidak terlihat bagus. Jika tidak ada semacam \"Hail Mary\" sebelum akhir bulan, candle bulanan ini akan menjadi gravestone doji yang buruk setelah jebolnya rising wedge multi-tahun.","details":[["Data","TSLA 360,17 (-3,21%); Rising Wedge dengan Higher Tops dan Even Higher Bottoms; Rising Wedge Breakdown; penurunan -72% ditandai di dalam wedge."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2104592805842854396","orig":"@forexstophunter Doesn’t look good longer term either, Dale. If we don’t see some kind of “Hail Mary” before month end, this monthly candle will end up being a nasty gravestone Doji after a break of a multiyear rising wedge. Hope all is well, my friend! 😊 \n\nPS-Appreciate your Excellent work!","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_147","now":{"img":"now_147","label":"TSLA (Yahoo Finance)","postClose":"357,5","postDate":"28 Sep 26","last":"391,5","lastDate":"21 Des 26","chg":9.54,"hi":"430,5","lo":"338,1","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"149","group":"more","title":"Semtech / SMTC (2W) - hati-hati di sekitar 190, Fib 1,618 di 197","wib":"2026-09-18T07:53","wibLabel":"18 Sep 2026, 07:53 WIB","analisa":"Hati-hati di sekitar level 190 karena Fib 1,618 dari puncak 2000 ke low 2002 mulai berperan. Ini juga sejajar dengan bagian atas broadening wedge yang merupakan pola pembalikan. Tidak ditampilkan: bearish divergence pada RSI 1 minggu dan 2 minggu. 197 = 1,618.","details":[["Data","Semtech 178,19 (+6,35%); Fibonacci 1,618 (197,57), 1 (60,06), 0,786 (39,75), 0,618 (28,76), 0,5 (22,91), 0,382 (18,25), 0,236 (13,77), 0 (8,74); label \"Overnight\" 177,06."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2100750117061951535","orig":"@TrendSpider Just be careful around the 190 level as the 1.618 from the 2000 top to 2002 low comes into play. This is also in alignment with the top of a broadening wedge that is a reversal pattern. Not shown is the bearish divergence on the 1-week and 2-week RSI’s. \n\n197 = 1.618","asset":"Semikonduktor","tf":"Lainnya","bias":"Bearish","status":"kena target","img":"orig_149","now":{"img":"now_149","label":"SMTC (Yahoo Finance)","postClose":"185,0","postDate":"18 Sep 26","last":"122,7","lastDate":"21 Des 26","chg":-33.65,"hi":"202,0","lo":"78,18","events":[{"what":"target","level":"Level ~190 (Fib 1,618 di 197,57)","hit":"21 Sep 26","dir":"naik","weekly":false}],"offchart":[],"note":"Hati-hati di sekitar level 190 karena Fib 1,618 di 197,57 mulai berperan."},"levels":[{"v":"190,0","label":"Level 190","role":"R"},{"v":"197,6","label":"Fib 1,618 197,57","role":"R"}]},{"num":"151","group":"more","title":"MTUM / iShares MSCI USA Momentum Factor ETF (2W) - tertolak di Fib 1,618 dan channel multi-tahun","wib":"2026-07-20T21:53","wibLabel":"20 Jul 2026, 21:53 WIB","analisa":"Pantulan di sepanjang jalan, tentu, tetapi reli multi-bulan tidak. Momentum sudah diprediksi tepat oleh Fib dan channel multi-tahun mereka. Ditambah lagi semikonduktor/hardware punya masalah besar: hyperscaler mengalami arus kas negatif.","details":[["Data","MTUM 305,33 (+1,07%); Fibonacci 1,618 (327,84), 1 (268,08), 0,786 (247,15), 0,618 (231,15), 0,5 (219,74), 0,382 (208,33), 0,236 (194,21), 0 (171,39)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2079218117109022857","orig":"@saxena_puru Bounces along the way, sure! Multi month rally? No \n\nMomentum had been called precisely by our Fib and multi year channel. Add to that semis/hardware have a huge problem: Hyperscalers are running cash flow negative.","asset":"Lainnya","tf":"Lainnya","bias":"Bearish","status":"masih berjalan","img":"orig_151","now":{"img":"now_151","label":"MTUM, disesuaikan balik ke harga sebelum split 4:1 Nov 2026 (Yahoo Finance)","postClose":"302,6","postDate":"20 Jul 26","last":"269,3","lastDate":"21 Des 26","chg":-11.02,"hi":"326,0","lo":"235,5","events":[{"what":"invalid","level":"Fib 1,618 (327,84), area penolakan","hit":null,"dir":"naik","weekly":false}],"offchart":[],"note":"Harga tertolak di Fib 1,618 (327,84); tembus di atasnya membatalkan pandangan bearish."},"levels":[{"v":"327,8","label":"Fib 1,618 327,84","role":"R"}]},{"num":"153","group":"more","title":"NVIDIA / NVDA (2M) - di rail atas channel harga 25 tahun, bearish divergence RSI","wib":"2026-07-11T11:47","wibLabel":"11 Jul 2026, 11:47 WIB","analisa":"Jangan terlalu bersemangat, timeframe yang lebih tinggi memperingatkan investor untuk berhati-hati. Trader bebas trading selama tren naik, tetapi channel harga ini tidak akan ke mana-mana, begitu juga bearish divergence pada RSI timeframe tinggi.","details":[["Data","NVDA 210,96 (+4,03%); 25-Year Price Channel; penurunan sebelumnya -90%, -84%, -54%, -61%, -65%; bearish divergence RSI ditandai dengan garis merah menurun."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2075804055868211403","orig":"@TheProfInvestor Don’t get too excited, higher time frames are warning investors to tread with caution ⚠️ \n\nTraders are free to trade and make hay while the sun is shining, but this price channel isn’t going anywhere, nor the bearish divergence on the High time frame RSI.","asset":"Semikonduktor","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_153","now":{"img":"now_153","label":"NVDA (Yahoo Finance)","postClose":"211,0","postDate":"10 Jul 26","last":"141,4","lastDate":"21 Des 26","chg":-32.95,"hi":"243,4","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"155","group":"more","title":"Zeta Global / ZETA (1W) - bullish Adam and Eve, perlu lewati neckline dan diagonal biru","wib":"2026-07-08T02:58","wibLabel":"08 Jul 2026, 02:58 WIB","analisa":"Ia ingin harga melewati neckline biru dan diagonal biru. Kabar baiknya harga sudah di atas semua MA, jadi itu awal yang baik. Chart menampilkan pola bullish Adam and Eve dengan inset skema.","details":[["Data","ZETA 21,97 (+6,11%); Fibonacci 1 (38,33), 0,786 (29,19), 0,618 (23,57), 0 (10,73); MA Ribbon."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2074583951146893739","orig":"@TheLongInvest Get me over the blue neckline & blue diagonal. Good news is we are over all MA's. So that is a start.","asset":"Saham individu","tf":"Mingguan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_155","now":{"img":"now_155","label":"ZETA (Yahoo Finance)","postClose":"21,66","postDate":"8 Jul 26","last":"38,80","lastDate":"21 Des 26","chg":79.13,"hi":"39,34","lo":"19,07","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"156","group":"more","title":"IXG / iShares Global Financial ETF (1D) - breakout inverse H&S, target rail di atas","wib":"2026-07-07T00:48","wibLabel":"07 Jul 2026, 00:48 WIB","analisa":"Menurutnya inverse head and shoulders di IXG sangat rapi dan breakout-nya bagus. Ia punya pengukuran yang sama dengan kemungkinan overshoot ke rail merah miring di atas neckline. Ada bearish divergence (tidak ditampilkan) yang bisa jadi peringatan saat target tercapai.","details":[["Data","IXG 129,28 (+1,18%); neckline horizontal kuning sekitar 124; kepala H&S sekitar 110 (dibaca dari skala, tidak tertulis angkanya)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2074188842119110762","orig":"@TechCharts Super clean, Aksel! I have the same measurement with maybe an overshoot to a rail overhead, but suffice it to say, the breakout is nice. Note: Not shown, but there is some bearish div, but that could be merely a warning for when it acquires the target. Have a great week!","asset":"Lainnya","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_156","now":{"img":"now_156","label":"IXG (Yahoo Finance)","postClose":"129,2","postDate":"7 Jul 26","last":"122,7","lastDate":"21 Des 26","chg":-5.09,"hi":"137,0","lo":"117,1","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"124,0","label":"Neckline ~124","role":"N"}]},{"num":"158","group":"more","title":"AMD (1W) - shooting star mingguan dengan bearish divergence","wib":"2026-07-03T00:18","wibLabel":"03 Jul 2026, 00:18 WIB","analisa":"AMD mingguan membentuk shooting star saat RSI menunjukkan bearish divergence. Shooting star mingguan sebelumnya berujung penurunan 67%.","details":[["Data","AMD 512,11 (-1,82%); penurunan setelah shooting star sebelumnya -67%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2072731682529050649","orig":"@spotgamma Just going to leave this here for those trading em' SpotGamma! FWIW, last weekly shooting star resulted in a nasty 67% bludgeoning. \n\nHave a wonderful & safe 4th, SG! 🗽\n\nKeep up the amazing work you put out! Excellent, as always! \n\nAMD-Weekly Shooting Star on Bearish Divergence","asset":"Semikonduktor","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_158","now":{"img":"now_158","label":"AMD (Yahoo Finance)","postClose":"517,8","postDate":"2 Jul 26","last":"504,9","lastDate":"21 Des 26","chg":-2.49,"hi":"658,5","lo":"370,4","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"160","group":"more","title":"SOXX (1M) - channel bulanan, RSI paling overbought sejak 2000","wib":"2026-07-01T21:04","wibLabel":"01 Jul 2026, 21:04 WIB","analisa":"Ia menambahkan channel bulanan sebagai konfluensi. Ada hitungan alternatif gelombang 5 jika terjadi lonjakan ekstrem, tetapi karena RSI paling overbought sejak 2000 dan sentimen sangat euforia, ia melihat resistance di area ini.","details":[["Data","SOXX 617,82 (-3,58%); level 3,618 (477,78); garis hijau alternate count = 4,236 Fib GFC low 968,41; label \"V. ???\"."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2072320568171405324","orig":"@gsmferrari Excellent chart. Add this monthly channel to add some confluence to your work. I am allowing for an alternate 5th in case of any ridiculous move, but thus far the RSI being the most overbought since 2000, and sentiment at fervor pitch, I like the wall here.","asset":"Semikonduktor","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_160","now":{"img":"now_160","label":"SOXX, disesuaikan balik ke harga sebelum split 3:1 Nov 2026 (Yahoo Finance)","postClose":"599,7","postDate":"1 Jul 26","last":"442,6","lastDate":"21 Des 26","chg":-26.2,"hi":"608,1","lo":"354,5","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"477,8","label":"Level 3,618 477,78","role":"S"}]},{"num":"161","group":"more","title":"SOXX (1M) - body candle bulanan masuk kembali ke channel, RSI ekstrem dot-com","wib":"2026-06-25T21:55","wibLabel":"25 Jun 2026, 21:55 WIB","analisa":"Body candle bulanan SOXX mulai masuk kembali ke channel tren jangka panjang, sementara RSI berada di level ekstrem era dot-com. Ia memberi hitungan alternatif jika terjadi kejutan yang sejalan dengan Fib 4,236 dari dasar GFC.","details":[["Data","SOXX 618,59 (+8,70%); level 3,618 (478,72); garis 479,86; alternate count = 4,236 Fib GFC low 968,41; label \"V. ???\"."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2070158890541420856","orig":"@i3_invest I like it Guilherme! FWIW, the MONTHLY candle body is slipping back into its longer term trend channel as the RSI (you already have labeled) is at dot com extremes. I gave an alternate count based on any shenanigans that aligns with the 4.236 Fib from the GFC low.\n\nSOXX-Monthly","asset":"Semikonduktor","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_161","now":{"img":"now_161","label":"SOXX, disesuaikan balik ke harga sebelum split 3:1 Nov 2026 (Yahoo Finance)","postClose":"625,2","postDate":"25 Jun 26","last":"442,6","lastDate":"21 Des 26","chg":-29.21,"hi":"644,9","lo":"354,5","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"478,7","label":"Level 3,618 478,72","role":"S"}]},{"num":"163","group":"more","title":"Prudential plc (1M) - pertahankan kotak hijau MA 20/50 bulanan","wib":"2026-06-08T05:12","wibLabel":"08 Jun 2026, 05:12 WIB","analisa":"Menurutnya kotak hijau tidak boleh hilang karena di sana ada MA 20 dan 50 bulanan. Turun di bawah area itu menjadi sinyal penurunan lebih lanjut. Chart juga menunjukkan garis tren turun dengan beberapa tanda X merah di puncak, hidden bearish divergence RSI, dan panah merah di MACD.","details":[["Data","Prudential 950,6 GBX (-2,48%)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2063745917371465812","orig":"@MrAmerica2025 Wouldn’t want to lose the green rectangle. Both the Monthly 20/50MA’s are there. Anything under that would be a signal for further downside","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_163","now":{"img":"now_163","label":"Prudential plc PRU.L dalam pence/GBX (Yahoo Finance)","postClose":"953,2","postDate":"8 Jun 26","last":"955,0","lastDate":"23 Des 26","chg":0.19,"hi":"1.137,5","lo":"867,4","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"166","group":"more","title":"SOX / Semikonduktor (1W) - RSI mingguan tertinggi sejak puncak dot-com","wib":"2026-05-15T21:28","wibLabel":"15 Mei 2026, 21:28 WIB","analisa":"RSI mingguan SOX hanya pernah lebih tinggi satu kali sebelumnya, yaitu di puncak mania dot-com. Menurutnya banyak yang akan bilang \"kali ini berbeda\", padahal tidak.","details":[["Data","SOX 12.073,78 (+2,53%); RSI 14 mingguan 86,3570; puncak RSI sekitar 2000 ditandai 88,3570."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2055294376604058016","orig":"Any under 40 won't appreciate this chart. \n\nWeekly RSI in SOX had only reached higher once before: At the peak of the dot-com mania.\n\nHowever, most will continue to say \"this time is different\".  It isn't. \n\nSource: LSEG Workspace","asset":"Semikonduktor","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_166","now":{"img":"now_166","label":"SOX (Yahoo Finance)","postClose":"11.588","postDate":"15 Mei 26","last":"10.126","lastDate":"21 Des 26","chg":-12.62,"hi":"14.655","lo":"8.129,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"167","group":"more","title":"SOX / Semikonduktor (1W) - uji rail atas channel paralel dan Fib 1,618","wib":"2026-04-21T10:39","wibLabel":"21 Apr 2026, 10:39 WIB","analisa":"Ia tertarik melihat reaksi SOX terhadap channel harga paralel yang berusia lebih dari satu setengah dekade, bersamaan dengan Fib 1,618 dari high dan low struktural terakhir.","details":[["Data","SOX 9.599,21 (+0,45%); Fib 1,618 (9.850,32); 1 (7.411,50); 0,786 (6.566,98); 0,618 (5.904,00); 0,5 (5.438,34); 0,382 (4.972,67); 0,236 (4.396,51); 0 (3.465,18)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2046433691614806174","orig":"@neilksethi Will be really interested in seeing how $SOX react to its parallel price channel that dates back over a decade and a half. That along with the 1.618 Fib from the last structural high & low. Someone grab the popcorn! 🍿 \n\nHope all is well Neil & many thanks for the data point! 😊","asset":"Semikonduktor","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_167","now":{"img":"now_167","label":"SOX (Yahoo Finance)","postClose":"9.647,2","postDate":"21 Apr 26","last":"10.126","lastDate":"21 Des 26","chg":4.96,"hi":"14.655","lo":"8.129,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"9.850,3","label":"Fib 1,618 9.850","role":"R"}]},{"num":"175","group":"more","title":"EWY / iShares MSCI South Korea (1W) - RSI mingguan \"off the charts\"","wib":"2026-02-26T23:29","wibLabel":"26 Feb 2026, 23:29 WIB","analisa":"Ia menyarankan mengambil sebagian keuntungan karena RSI sudah \"off the charts\".","details":[["Data","EWY 148,96 (-4,99%); RSI 14 mingguan 89,2861."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2027058422433087734","orig":"@i3_invest Just harvest some juicy gains, Guilherme. That RSI is “off the charts” lol. Hope you are doing well!","asset":"Lainnya","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_175","now":{"img":"now_175","label":"EWY (Yahoo Finance)","postClose":"150,4","postDate":"26 Feb 26","last":"127,4","lastDate":"21 Des 26","chg":-15.29,"hi":"220,9","lo":"114,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"176","group":"more","title":"Alphabet / GOOG (1W) - puncak di Fib 1,618, wedge jebol dan target tercapai","wib":"2026-02-20T04:11","wibLabel":"20 Feb 2026, 04:11 WIB","analisa":"Menurutnya mereka sudah menandai puncak saat harga menyentuh Fib 1,618 beberapa hari sebelumnya, dan posisi short mencetak untung. Sekarang harga hanya menembus support di bawahnya. Wedge yang jebol, pengukuran yang tercapai, dan divergence besar menjadi peringatannya.","details":[["Data","GOOG 303,55 (-0,13%); Fib 1 (268,37); 0,5 (205,14); 0 (141,91); 1,618 sekitar 346,5 (angka terpotong sebagian)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2024592649978560876","orig":"@Barchart Yeah, we called that at the top when it hit the 1.618 many days before. Shorts printing. Now it’s simply breaking lower supports. People can buy expensive stocks if they choose to. I wouldn’t. \n\nBroken wedge, measurement achieved and epic divergence were the warning ⚠️","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_176","now":{"img":"now_176","label":"GOOG (Yahoo Finance)","postClose":"314,9","postDate":"20 Feb 26","last":"285,9","lastDate":"21 Des 26","chg":-9.22,"hi":"404,5","lo":"255,8","events":[],"offchart":[],"note":"Postingan sendiri menyatakan pengukuran/target sudah tercapai saat diposting."},"levels":[{"v":"346,5","label":"Fib 1,618 ~346,5","role":"R"}]},{"num":"178","group":"more","title":"XRT / SPDR S&P Retail ETF (1D) - potensi death cross 20/50MA","wib":"2026-02-18T11:02","wibLabel":"18 Feb 2026, 11:02 WIB","analisa":"Pergerakan lesu, tetapi ada potensi death cross 20/50MA dengan MACD mendekati garis nol. Kejadian serupa terakhir membuat XRT turun 10%. Bagi bull, masih ada volume shelf yang menahan harga untuk saat ini.","details":[["Data","XRT 87,40 (-0,50%)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2023971365611622497","orig":"@MikeZaccardi @StockCharts Listless for sure, but a possible death cross incoming on the 20/50MA with a MACD drifting close to the “0 line”. \n\nLast such occurrence saw XRT lose 10%. \n\nFor bulls, there is still a volume shelf holding price up (for now)","asset":"Lainnya","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_178","now":{"img":"now_178","label":"XRT (Yahoo Finance)","postClose":"88,06","postDate":"18 Feb 26","last":"84,45","lastDate":"21 Des 26","chg":-4.1,"hi":"94,93","lo":"77,86","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"179","group":"more","title":"Semikonduktor / SOX (1W) - harga jauh di atas weekly 200MA","wib":"2026-02-18T10:47","wibLabel":"18 Feb 2026, 10:47 WIB","analisa":"SOX berada jauh di atas weekly 200MA (garis putih) setelah reli panjang sejak 2016. Menurutnya, cepat atau lambat semikonduktor akan turun mendekati weekly 200MA-nya. Ada garis tren naik kecil berwarna hijau di puncak.","details":[["Data","SOX 8.136,04 (+1,57%); weekly 200MA di bawah harga (nilainya tidak tertulis di chart)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2023967691350888454","orig":"@B2Balzer Eventually semis catch down to their weekly 200MA. 😊","asset":"Semikonduktor","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_179","now":{"img":"now_179","label":"SOX (Yahoo Finance)","postClose":"8.214,3","postDate":"18 Feb 26","last":"10.126","lastDate":"21 Des 26","chg":23.27,"hi":"14.655","lo":"7.084,1","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"194","group":"more","title":"Alphabet / GOOGL (1W) - target cup and handle tercapai, tanda puncak","wib":"2026-01-26T05:09","wibLabel":"26 Jan 2026, 05:09 WIB","analisa":"Target pengukuran cup and handle sudah tercapai dan muncul shooting star mingguan yang belum tertembus. MACD mingguan melemah, histogram divergen, dan RSI bearish divergence. P/E 32. Kesimpulannya, keuntungan besar sudah didapat.","details":[["Data","GOOGL 328,43 (-0,73%); puncak shooting star 331,24; pengukuran C&H 310,00; P/E 32."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2015547481891717585","orig":"@TrendSpider • C&H Measurement acquired\n\n• Berkshire bought BEFORE the breakout!\n\n• Bearish Div on RSI\n\n• Weekly MACD heavy \n\n• Histograms diverging from price \n\n• Shooting star on weekly hasn’t been breached since it printed \n\n• P/E = 32\n\n• Translation: The💰has already been made.","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_194","now":{"img":"now_194","label":"GOOGL (Yahoo Finance)","postClose":"333,3","postDate":"26 Jan 26","last":"290,2","lastDate":"21 Des 26","chg":-12.93,"hi":"408,6","lo":"259,0","events":[],"offchart":[],"note":"Postingan sendiri menyatakan target pengukuran cup and handle sudah tercapai saat diposting."},"levels":[{"v":"310,0","label":"Pengukuran C&H 310","role":"T"},{"v":"331,2","label":"Puncak shooting star 331,24","role":"R"}]},{"num":"195","group":"more","title":"IREN (1D) - tertahan Fib 0,618 dan resistance diagonal","wib":"2026-01-25T09:26","wibLabel":"25 Jan 2026, 09:26 WIB","analisa":"IREN memantul dari support (panah hijau) lalu naik mengikuti garis tren, tetapi tertahan di level Fib 0,618 dan garis resistance diagonal (tanda X merah).","details":[["Data","IREN 56,68 (+8,46%); Fib 1 = 77,57; 0,786 = 67,98; 0,236 = 43,33 (level 0,618, 0,5 dan 0,382 tidak terbaca jelas di chart)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2015249891547648501","orig":"@TrendSpider Except the .618 Fibonacci level and the diagonal resistance.","asset":"Saham individu","tf":"Harian","bias":"Netral","status":"invalidasi","img":"orig_195","now":{"img":"now_195","label":"IREN (Yahoo Finance)","postClose":"56,68","postDate":"23 Jan 26","last":"13,50","lastDate":"21 Des 26","chg":-76.18,"hi":"70,71","lo":"11,07","events":[{"what":"invalid","level":"Fib 0,786 (67,98)","hit":"27 Mei 26","dir":"naik","weekly":false}],"offchart":[],"note":"Harga tertahan di Fib 0,618 dan resistance diagonal; level Fib berikutnya di atas 0,786 (67,98)."},"levels":[{"v":"67,98","label":"Fib 0,786 67,98","role":"R"},{"v":"77,57","label":"Fib 1 77,57","role":"R"}]},{"num":"215","group":"more","title":"SOXX Semikonduktor (Weekly) - Pengukuran Fibonacci tercapai, possible irregular flat","wib":"2025-12-07T01:41","wibLabel":"07 Des 2025, 01:41 WIB","analisa":"Pengukuran Fibonacci tercapai. Kemungkinan irregular flat, dengan inset diagram irregular flat. Harga sudah melewati level 0,786 dan mendekati puncak (C) sebelumnya.","details":[["Data","Last 309,40; Fib 1 (314,56); 0,786 (278,87); 0,618 (250,85); 0,5 (231,17); 0,382 (211,48); 0,236 (187,13); 0 (147,77)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1997375901160362475","orig":"@great_martis Fibonacci Measurement achieved 🎯 \n\nPossible Irregular Flat\n\nSend it with haste.","asset":"Semikonduktor","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_215","now":{"img":"now_215","label":"SOXX, disesuaikan balik ke harga sebelum split 3:1 Nov 2026 (Yahoo Finance)","postClose":"309,4","postDate":"5 Des 25","last":"442,6","lastDate":"21 Des 26","chg":43.04,"hi":"655,9","lo":"284,4","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"314,6","label":"Fib 1 314,56","role":"R"},{"v":"278,9","label":"Fib 0,786 278,87","role":"S"}]},{"num":"217","group":"more","title":"Alphabet / GOOGL (3-Week) - Menyentuh Fib 3.618, setup bersih","wib":"2025-12-03T00:42","wibLabel":"03 Des 2025, 00:42 WIB","analisa":"Harga memang tepat mengenai Fib 3.618, tetapi masih dipantau. Setup trade dinilai cukup bersih. Level berikutnya di atas adalah 4,236 yang diberi tanda tanya.","details":[["Data","Last 315,30; Fib 4,236 (375,55); 3,618 (332,93); 1,618 (195,02); 1 (152,41); 0,786 (137,65); 0,618 (126,07); 0,5 (117,93); 0,382 (109,80); 0,236 (99,73); 0 (83,46)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1995911406579834973","orig":"@i3_invest It did nail the 3.618 Fib. But watching closely. I think the trade set up is rather clean 🧼","asset":"Saham individu","tf":"Lainnya","bias":"Netral","status":"kena target","img":"orig_217","now":{"img":"now_217","label":"GOOGL (Yahoo Finance)","postClose":"319,6","postDate":"3 Des 25","last":"290,2","lastDate":"21 Des 26","chg":-9.22,"hi":"408,6","lo":"259,0","events":[{"what":"target","level":"Level berikutnya Fib 4,236 (375,55)","hit":"30 Apr 26","dir":"naik","weekly":false}],"offchart":[],"note":"Level berikutnya di atas adalah Fib 4,236 (375,55)."},"levels":[{"v":"332,9","label":"Fib 3,618 332,93","role":"R"},{"v":"375,6","label":"Fib 4,236 375,55","role":"R"}]},{"num":"220","group":"more","title":"SOXX Semikonduktor (Weekly) - Potential irregular flat, pantau weekly MACD","wib":"2025-11-30T06:47","wibLabel":"30 Nov 2025, 06:47 WIB","analisa":"Potential irregular flat, lebih pendek dari measured move. Fib dimulai dari titik \"A\" ke puncak 2024 lalu ke low April. Pantau weekly MACD; jika cross, bisa jadi menarik. MACD mingguan mendekati cross.","details":[["Data","Last 296,74; Fib 1 (314,56); 0,786 (278,87); 0,618 (250,85); 0,5 (231,17); 0,382 (211,48); 0,236 (187,13); 0 (147,77)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1994916247902065072","orig":"@SwingTraderQ Speaking of Semi’s, here you go ST. \n\nPotential Irregular Flat. Shorter the measured move. I started the Fib from where my “A” is at to the 2024 top to the April low. \n\nKeep your eyes on the weekly MACD. Should it cross, things could get spicy 🌶️ \n\nKeep up the excellent work! 👏","asset":"Semikonduktor","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_220","now":{"img":"now_220","label":"SOXX, disesuaikan balik ke harga sebelum split 3:1 Nov 2026 (Yahoo Finance)","postClose":"296,7","postDate":"28 Nov 25","last":"442,6","lastDate":"21 Des 26","chg":49.14,"hi":"655,9","lo":"284,4","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"314,6","label":"Fib 1 314,56","role":"R"},{"v":"278,9","label":"Fib 0,786 278,87","role":"S"}]}];

const ASSETS = ["Lainnya", "Saham individu", "Semikonduktor"];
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
    <Page title="Semikonduktor & saham bagian 2 | @JTheretohelp1" summary="Chart semikonduktor dan saham individu tambahan dari @JTheretohelp1 (postingan 135–224), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN TAMBAHAN 135–224 · NOV 2025 – NOV 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Semikonduktor & saham (bagian 2: postingan tambahan)</div>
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
