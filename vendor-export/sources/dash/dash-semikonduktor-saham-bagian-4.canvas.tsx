import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_265":{"s":"saham4_orig","x":0.0,"y":0.0,"w":0.249415,"h":0.159355,"ar":0.89888},"orig_276":{"s":"saham4_orig","x":0.250195,"y":0.042525,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_283":{"s":"saham4_orig","x":0.50039,"y":0.049463,"w":0.249415,"h":0.060206,"ar":2.37918},"orig_284":{"s":"saham4_orig","x":0.750585,"y":0.042525,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_286":{"s":"saham4_orig","x":0.0,"y":0.160922,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_287":{"s":"saham4_orig","x":0.250195,"y":0.160922,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_292":{"s":"saham4_orig","x":0.50039,"y":0.164727,"w":0.249415,"h":0.066697,"ar":2.14765},"orig_293":{"s":"saham4_orig","x":0.750585,"y":0.159803,"w":0.249415,"h":0.076544,"ar":1.87135},"orig_309":{"s":"saham4_orig","x":0.017537,"y":0.236795,"w":0.214341,"h":0.229185,"ar":0.53711},"orig_311":{"s":"saham4_orig","x":0.250195,"y":0.314235,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_313":{"s":"saham4_orig","x":0.50039,"y":0.291406,"w":0.249415,"h":0.119964,"ar":1.19403},"orig_314":{"s":"saham4_orig","x":0.750585,"y":0.304163,"w":0.249415,"h":0.094449,"ar":1.51659},"orig_319":{"s":"saham4_orig","x":0.0,"y":0.466428,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_321":{"s":"saham4_orig","x":0.250195,"y":0.466428,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_323":{"s":"saham4_orig","x":0.50039,"y":0.470457,"w":0.249415,"h":0.066249,"ar":2.16216},"orig_326":{"s":"saham4_orig","x":0.750585,"y":0.470233,"w":0.249415,"h":0.066697,"ar":2.14765},"orig_327":{"s":"saham4_orig","x":0.0,"y":0.618621,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_328":{"s":"saham4_orig","x":0.263445,"y":0.541182,"w":0.222915,"h":0.229185,"ar":0.55859},"orig_333":{"s":"saham4_orig","x":0.50039,"y":0.618621,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_334":{"s":"saham4_orig","x":0.750585,"y":0.618621,"w":0.249415,"h":0.074306,"ar":1.92771},"orig_335":{"s":"saham4_orig","x":0.01325,"y":0.770815,"w":0.222915,"h":0.229185,"ar":0.55859},"orig_343":{"s":"saham4_orig","x":0.250195,"y":0.843554,"w":0.249415,"h":0.083483,"ar":1.71582},"orig_346":{"s":"saham4_orig","x":0.50039,"y":0.856312,"w":0.249415,"h":0.057968,"ar":2.47104},"thumb_265":{"s":"saham4_th","x":0.0,"y":0.0,"w":0.248139,"h":0.158832,"ar":0.89686},"thumb_276":{"s":"saham4_th","x":0.25062,"y":0.042023,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_283":{"s":"saham4_th","x":0.501241,"y":0.049145,"w":0.248139,"h":0.059829,"ar":2.38095},"thumb_284":{"s":"saham4_th","x":0.751861,"y":0.042023,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_286":{"s":"saham4_th","x":0.0,"y":0.160969,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_287":{"s":"saham4_th","x":0.25062,"y":0.160969,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_292":{"s":"saham4_th","x":0.501241,"y":0.165242,"w":0.248139,"h":0.066239,"ar":2.15054},"thumb_293":{"s":"saham4_th","x":0.751861,"y":0.160256,"w":0.248139,"h":0.076211,"ar":1.86916},"thumb_309":{"s":"saham4_th","x":0.01737,"y":0.237892,"w":0.2134,"h":0.22792,"ar":0.5375},"thumb_311":{"s":"saham4_th","x":0.25062,"y":0.314815,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_313":{"s":"saham4_th","x":0.501241,"y":0.292023,"w":0.248139,"h":0.119658,"ar":1.19048},"thumb_314":{"s":"saham4_th","x":0.751861,"y":0.304843,"w":0.248139,"h":0.094017,"ar":1.51515},"thumb_319":{"s":"saham4_th","x":0.0,"y":0.467236,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_321":{"s":"saham4_th","x":0.25062,"y":0.467236,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_323":{"s":"saham4_th","x":0.501241,"y":0.470798,"w":0.248139,"h":0.066239,"ar":2.15054},"thumb_326":{"s":"saham4_th","x":0.751861,"y":0.470798,"w":0.248139,"h":0.066239,"ar":2.15054},"thumb_327":{"s":"saham4_th","x":0.0,"y":0.619658,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_328":{"s":"saham4_th","x":0.263027,"y":0.542735,"w":0.222084,"h":0.22792,"ar":0.55937},"thumb_333":{"s":"saham4_th","x":0.501241,"y":0.619658,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_334":{"s":"saham4_th","x":0.751861,"y":0.619658,"w":0.248139,"h":0.074074,"ar":1.92308},"thumb_335":{"s":"saham4_th","x":0.012407,"y":0.77208,"w":0.222084,"h":0.22792,"ar":0.55937},"thumb_343":{"s":"saham4_th","x":0.25062,"y":0.844729,"w":0.248139,"h":0.082621,"ar":1.72414},"thumb_346":{"s":"saham4_th","x":0.501241,"y":0.856838,"w":0.248139,"h":0.057692,"ar":2.46914},"now_265":{"s":"saham4_now","x":0.0,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_276":{"s":"saham4_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_283":{"s":"saham4_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_284":{"s":"saham4_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_286":{"s":"saham4_now","x":0.0,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_287":{"s":"saham4_now","x":0.250098,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_292":{"s":"saham4_now","x":0.500195,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_293":{"s":"saham4_now","x":0.750293,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_309":{"s":"saham4_now","x":0.0,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_311":{"s":"saham4_now","x":0.250098,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_313":{"s":"saham4_now","x":0.500195,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_314":{"s":"saham4_now","x":0.750293,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_319":{"s":"saham4_now","x":0.0,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_321":{"s":"saham4_now","x":0.250098,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_323":{"s":"saham4_now","x":0.500195,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_326":{"s":"saham4_now","x":0.750293,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_327":{"s":"saham4_now","x":0.0,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_328":{"s":"saham4_now","x":0.250098,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_333":{"s":"saham4_now","x":0.500195,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_334":{"s":"saham4_now","x":0.750293,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_335":{"s":"saham4_now","x":0.0,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277},"now_343":{"s":"saham4_now","x":0.250098,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277},"now_346":{"s":"saham4_now","x":0.500195,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "saham4_now": "../assets/e004b3d56f255eee093adafd.webp",
  "saham4_orig": "../assets/9b47f83a6b118a4aa22382b6.webp",
  "saham4_th": "../assets/3f629e273e7ea7ed6b9f88f1.webp",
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
const DATA: Card[] = [{"num":"265","group":"more","title":"Philadelphia Semiconductor Index / SOX (Daily) - SOX turun lebih dari 35% sejak peringatan puncak, diperkirakan jauh lebih rendah hingga 2027","wib":"2026-11-20T02:54","wibLabel":"20 Nov 2026, 02:54 WIB","analisa":"Menurutnya sektor semikonduktor kini turun lebih dari 35% sejak posting peringatan puncaknya empat bulan lalu, dengan titik terendah -40%. Meski ada rally retrace, ia memperkirakan semikonduktor turun jauh lebih rendah hingga 2027, dan mengkritik Wall Street yang terus menyuruh investor membeli. Posting ini mengutip analisa SOX mingguan sebelumnya. Chart harian StockCharts menunjukkan SOX jatuh tajam dari area 13.000-an pada Oktober ke sekitar 9.500, menembus MA(50) dan MA(200), dengan MACD di bawah garis nol.","details":[["Data","SOX 9.510,48 (-142,32, -1,47%); Open 9.938,33, High 10.109,88, Low 9.412,19, Prev Close 9.652,80; EMA(20) 10.301,48; MA(50) 11.404,92; MA(200) 10.317,70; ADX(14) 31,88, +DI 13,57, -DI 32,64; MACD(12,26,9) -512,523, -494,336, -18,187; Full STO %K(14,3) %D(3) 28,38, 28,30."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2123505223326949638","orig":"The semiconductor sector is now down over 35% since my warning top post four months ago, reaching a trough low of -40%.\n\nDespite any retrace rallies, I expect semiconductors to drop much lower into 2027. \n\nWhile Wall Street continues to tell investors to buy, I strongly advise","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_265","now":{"img":"now_265","label":"SOX (Yahoo Finance)","postClose":"8.409","postDate":"20 Nov 26","last":"9.831","lastDate":"23 Des 26","chg":16.92,"hi":"10.211","lo":"8.129","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"276","group":"more","title":"Oracle / ORCL (1W) - ORCL turun 67%, rebound akan tertahan resistance MA mingguan; target berbasis Fib 97","wib":"2026-10-29T05:15","wibLabel":"29 Okt 2026, 05:15 WIB","analisa":"Balasan. Menurutnya menarik bahwa pihak lain mencoba memproyeksikan tiga tahun ke depan, padahal credit default swap saat ini menunjukkan kekhawatiran yang lebih dekat. Jawboning pasar mungkin efektif jangka pendek tetapi bukan solusi permanen. Karena ORCL sudah turun 67%, rebound apa pun kemungkinan menghadapi resistance signifikan di moving average mingguan di atasnya. Target berbasis Fibonacci menurutnya 97.","details":[["Data","ORCL 1W O126,06 H148,48 L123,75 C144,54, +18,38 (+14,57%); Fib Start / Fib Retrace: 0 (251,49), 0,236 (200,85), 0,382 (174,76), 0,5 (156,18), 0,618 (139,57), 0,786 (118,93), 1 (96,99); pengukuran Fib Drop -233,26 (-67,06%); kotak \"MASSIVE WEEKLY MA RESISTANCE\"; \"97 = Fib Based Target\"; Post 141,80."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2115568165895778706","orig":"It is interesting that they are attempting to project three years into the future, particularly when current credit default swaps suggest more immediate concerns. While market jawboning may be effective in the short term, it is clearly not a permanent solution. Furthermore, given that ORCL is down 67%, any potential market rebound will likely encounter significant resistance at the overhead weekly moving averages. FWIW, the fib based target is 97. Good luck chasing this one Bulls!","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_276","now":{"img":"now_276","label":"ORCL (Yahoo Finance)","postClose":"139,6","postDate":"29 Okt 26","last":"117,8","lastDate":"23 Des 26","chg":-15.58,"hi":"135,2","lo":"92,27","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"96,99","label":"Target berbasis Fib 97","role":"T"}]},{"num":"283","group":"more","title":"Meta Platforms / META (1W) - rounded top dan distribusi institusional, \"total sell\"","wib":"2026-10-22T10:41","wibLabel":"22 Okt 2026, 10:41 WIB","analisa":"Balasan kepada @Barchart. Menurutnya META naik 1% semalam di tengah insider dumping besar dan rounded top; ini total sell dan siapa pun yang membeli di sini perlu diperiksa kewarasannya. Ia menyebutnya distribusi institusional klasik. Chart mingguan menunjukkan kurva biru besar berbentuk rounded top dengan empat panah merah di puncak-puncaknya, garis horizontal di 470,22, dan keterangan \"800 days of Institutional Distribution + No Insider Buying, yet 4.5B in Sells\"; inset skema Rounding Top.","details":[["Data","META 697,52, +3,27 (+0,47%); Overnight 706,84; garis bawah 470,22; level 1.000,00, 900,00, 800,00, 640,00, 565,00, 505,00, 455,00."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2113113527741210998","orig":"@Barchart It’s up 1% overnight with massive insider dumping and a rounded top. This is a total sell and anyone buying here needs to have their head examined. This is classic institutional distribution.","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_283","now":{"img":"now_283","label":"META (Yahoo Finance)","postClose":"648,8","postDate":"22 Okt 26","last":"730,2","lastDate":"23 Des 26","chg":12.54,"hi":"737,0","lo":"558,7","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"470,2","label":"Garis bawah 470,22","role":"S"}]},{"num":"284","group":"more","title":"Strategy / MSTR (1D) - Gravestone Doji di Fib 0,786 dengan fractal Mei-Juni kembar identik, MSTR anjlok separuh","wib":"2026-10-20T10:04","wibLabel":"20 Okt 2026, 10:04 WIB","analisa":"Balasan kepada @Barchart. Ia menunjuk Gravestone Doji di Fib 0,786, sementara fractal Mei-Juni sebelumnya adalah kembar identik. Sejak kotak kuning itu teridentifikasi, yang juga identik dengan fractal sebelumnya, MSTR anjlok separuh. Menurutnya golden cross tidak berarti apa-apa ketika faktor teknikal lain berteriak lebih rendah. Chart harian membandingkan dua kotak hijau fractal, menandai May 11 dan June 26, penurunan -57%, serta inset pola fraktal di bawah; ada juga meme Doublemint dan gambar kembar sebagai ilustrasi \"identical twins\".","details":[["Data","MSTR 1D O153,10 H156,20 L151,70 C151,85, -0,83 (-0,54%); Fibonacci 1 (197,05), 0,786 (172,36), 0,618 (152,37), 0,5 (139,36), 0,382 (125,74), 0,236 (108,90), 0 (81,67); -57%; May 11; June 26."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2112379307075240325","orig":"@Barchart Gravestone Doji at the .786 Fib with the prior May-June Fractal being identical twins 👯 \n\nSince this yellow box was identified, also being identical to the prior fractal, MSTR collapses by half. Golden cross doesn’t do it when other technical factors are screaming lower.","asset":"Saham individu","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_284","now":{"img":"now_284","label":"MSTR (Yahoo Finance)","postClose":"142,7","postDate":"20 Okt 26","last":"61,41","lastDate":"23 Des 26","chg":-56.97,"hi":"155,7","lo":"51,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"172,4","label":"Fib 0,786 172,36","role":"R"}]},{"num":"286","group":"more","title":"NVIDIA / NVDA (1W) - blow-off top sudah terjadi dari low Oktober 2022, rail atas channel 26 tahun tercapai","wib":"2026-10-16T22:50","wibLabel":"16 Okt 2026, 22:50 WIB","analisa":"Balasan kepada NS. Menurutnya, sementara bulls terus bilang blow-off top masih diperlukan, kebanyakan tidak sadar bahwa blow-off top sudah terjadi dari low Oktober 2022. Ada bearish divergence di mana-mana (tidak ditampilkan) bersamaan dengan tercapainya puncak channel multi-tahun. Chart mingguan logaritmik menunjukkan channel harga 26 tahun; NVDA menyentuh rail atas channel dengan tanda peringatan, panah merah turun, garis \"Wave 5 = 2000%\", dan inset \"BLOW OFF TOP!\".","details":[["Data","NVDA 1W O228,73 H228,86 L212,85 C217,85, -11,43 (-4,99%); 236,2466 (688.850,92%), 219,90 (2.010,10%); 26 Year Price Channel; Wave 5 = 2000%; koreksi yang ditandai -90%, -84%, -57%, -67%; October 2022 Low; 2000 Dot Com Top; 2002 Bear Market Low."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2111122553259319528","orig":"@NorthstarCharts Yes, NS! After Bulls keep suggesting a blow off top is necessary, most are oblivious we got one off the Oct 2022 low. Meanwhile there's bearish divergence all over the place (not shown) at the same time the top of a multi year channel has been achieved. Hope all is well, my","asset":"Semikonduktor","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_286","now":{"img":"now_286","label":"NVDA (Yahoo Finance)","postClose":"214,1","postDate":"16 Okt 26","last":"140,8","lastDate":"23 Des 26","chg":-34.24,"hi":"222,2","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"287","group":"more","title":"Strategy / MSTR (1D) - Gravestone Doji di Fib 0,786, Fractal 1 = Fractal 2","wib":"2026-10-14T23:16","wibLabel":"14 Okt 2026, 23:16 WIB","analisa":"Balasan yang menyindir seorang tokoh pasar: menurutnya orang itu membuat pemegang sahamnya rugi 99,99% pada puncak besar terakhir dan hanya memakai AI untuk menjebak lebih banyak orang ke Bitcoin sebelum harga turun di bawah cost basis-nya; ia juga menyebut tokoh itu sudah menjual semua saham MSTR-nya. Chart harian MSTR membandingkan Fractal 1 dan Fractal 2 (kotak hijau), menandai \"Gravestone Doji at .786 Fib\" dengan inset skema Gravestone Doji, May 11, June 26, penurunan -57%, dan inset \"Fractal 1 = Fractal 2\".","details":[["Data","MSTR 1D O149,76 H152,18 L143,87 C143,96, -8,22 (-5,40%); Fibonacci 1 (197,05), 0,786 (172,44), 0,618 (152,90), 0,5 (139,54), 0,382 (125,97), 0,236 (109,18), 0 (82,04); -57%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2110404303823208936","orig":"This you? FWIW, this man lost his shareholders 99.99% during the last major top. He is merely using AI to fleece more sheep into Bitcoin before it sinks below his cost basis. It is sad. But I would expect no less from someone that has sold all of his own MSTR shares and not bought any in the last few years.","asset":"Saham individu","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_287","now":{"img":"now_287","label":"MSTR (Yahoo Finance)","postClose":"143,2","postDate":"14 Okt 26","last":"61,41","lastDate":"23 Des 26","chg":-57.13,"hi":"155,7","lo":"51,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"172,4","label":"Fib 0,786 172,36","role":"R"}]},{"num":"292","group":"more","title":"VanEck Semiconductor ETF / SMH (1D) - naik ke Fib 0,786 atau 0,886 akan mendorong Nasdaq dan S&P ke target lebih tinggi","wib":"2026-10-07T06:41","wibLabel":"7 Okt 2026, 06:41 WIB","analisa":"Balasan singkat kepada @FinanceLancelot: \"Time will tell!\" Chart harian SMH menunjukkan hitungan gelombang Elliott dengan pola hijau dan merah, label (V???) di puncak kiri dan II? di kanan atas. Anotasi: \"A move to the .786 Fib or .886 sends the Nasdaq & S&P to higher targets\", dengan panah merah ke 1 (673,45) dan panah kuning ke 0,886 (654,31); target di kanan ditandai lingkaran.","details":[["Data","SMH 632,50, -1,40 (-0,22%); Fibonacci 1 (673,45), 0,886 (654,31), 0,786 (617,27), 0,618 (608,71), 0,618 (599,41), 0,382 (575,20), 0,382 (568,71), 0,236 (560,72), 0,236 (543,96), 0 (538,07), 0 (503,96); Post 633,50; pengukuran +19%."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2107617281123467598","orig":"@FinanceLancelot Time will tell! 😉","asset":"Semikonduktor","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_292","now":{"img":"now_292","label":"SMH (Yahoo Finance)","postClose":"625,0","postDate":"7 Okt 26","last":"451,7","lastDate":"23 Des 26","chg":-27.73,"hi":"623,1","lo":"393,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"654,3","label":"Fib 0,886 654,31","role":"R"},{"v":"673,5","label":"Fib 1 673,45","role":"T"}]},{"num":"293","group":"more","title":"Philadelphia Semiconductor Index / SOX (1D) - SOX harian dengan gelombang Elliott, mendekati Fib 0,786","wib":"2026-10-07T04:54","wibLabel":"7 Okt 2026, 04:54 WIB","analisa":"Balasan kepada @great_martis: \"Here, I'll add another log to your fire\", dengan chart SOX harian. Chart menunjukkan hitungan gelombang Elliott (1)-(5) turun lalu (A)-(B)-(C) naik, dengan SOX naik mendekati area C di sekitar Fib 0,786 (13.645,25), yang dilingkari merah.","details":[["Data","SOX 1D O13.200,97 H13.649,98 L13.218,20 C13.262,19, -70,05 (-0,52%); Fibonacci 1 (14.674,36), 0,786 (13.645,25), 0,618 (12.888,19), 0,786 (12.894,80), 0,618 (12.501,90), 0,5 (12.081,68), 0,382 (11.895,08), 0,236 (11.518,47), 0 (11.042,84), 0 (10.447,20)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2107590406800368108","orig":"@great_martis Here, I’ll add another log to your fire, TGM 🔥 🪵 \n\nSOX, Daily","asset":"Semikonduktor","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_293","now":{"img":"now_293","label":"SOX (Yahoo Finance)","postClose":"13.066","postDate":"7 Okt 26","last":"9.831","lastDate":"23 Des 26","chg":-24.76,"hi":"12.997","lo":"8.129","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"13.645","label":"Fib 0,786 13.645,25","role":"R"}]},{"num":"309","group":"more","title":"Apple / AAPL (1D) - short di rail, long di MA harian; bulls harus menembus channel multi-tahun","wib":"2026-09-11T23:16","wibLabel":"11 Sep 2026, 23:16 WIB","analisa":"Balasan kepada @HTTR1987 tentang tampilan zoomed in versus zoomed out. Menurutnya mereka short di rail, tetapi long di MA harian. Untuk saat ini, bulls HARUS menembus channel multi-tahun untuk kenaikan lebih lanjut. Ia mencatat adanya bearish divergence karena harga harian tepat mengenai retrace Fibonacci 0,786. Chart harian menunjukkan AAPL di 334,69 tepat di level 0,786 (334,61), di bawah garis atas channel biru yang menurun dari bendera kotak-kotak di sekitar 345-350, dengan garis putus-putus turun.","details":[["Data","AAPL 334,69 (+8,12, +2,49%); Fibonacci 1 (344,59), 0,786 (334,61), 0,618 (326,97), 0,5 (324,71), 0,382 (316,54), 0,236 (310,26), 0 (300,36); garis atas channel."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2098445519982927921","orig":"@HTTR1987 Zoomed in versus zoomed out \n\nWe shorted the rail, but longed the daily MA. For now, bulls MUST break the multi year channel for further upside. Notable is we do have bearish divergence as the daily nailed the .786 Fib retrace","asset":"Saham individu","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_309","now":{"img":"now_309","label":"AAPL (Yahoo Finance)","postClose":"332,3","postDate":"11 Sep 26","last":"342,4","lastDate":"23 Des 26","chg":3.06,"hi":"360,8","lo":"323,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"334,6","label":"Fib 0,786 334,61","role":"R"}]},{"num":"311","group":"more","title":"Walmart / WMT (1D) - WMT jebol di bawah DMA 50, 100, dan 200, hari terburuk sejak 2022","wib":"2026-08-21T03:07","wibLabel":"21 Agu 2026, 03:07 WIB","analisa":"Ia meminta pembaca mengecek tanggal posting aslinya saat memperingatkan soal WMT. Chart harian Walmart menunjukkan harga anjlok di bawah moving average 50, 100, dan 200 hari, dengan panel Rate of Change menandai hari terburuk sejak 2022. (balasan/kutipan; gambar sama dengan C218)","details":[["Data","WMT last price 103,23; SMA 50/100/200 di atas harga."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2090531139454632263","orig":"Check the date of my original post when I warned about WMT!\n\nThen check this…\n\nQuit losing and start making money, 7th Key Financial\n👇\nWalmart’s worst day in four years!","asset":"Saham individu","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_311","now":{"img":"now_311","label":"WMT (Yahoo Finance)","postClose":"103,7","postDate":"21 Agu 26","last":"123,3","lastDate":"23 Des 26","chg":18.95,"hi":"133,2","lo":"102,3","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"313","group":"more","title":"Apple / AAPL (Weekly) - Hanging Man dan divergensi bearish RSI mingguan menjelang earnings","wib":"2026-07-25T06:17","wibLabel":"25 Jul 2026, 06:17 WIB","analisa":"Balasan kepada @FrankCappelleri yang memuji chart-nya. Menurutnya, minggu ditutup dengan Hanging Man dan lower high pada RSI mingguan (divergensi bearish). Earnings tentu bisa mengubah keadaan, tetapi jika ia memiliki AAPL, ia ingin terlindungi (hedge) dengan baik menjelang earnings minggu depan. Chart mingguan menunjukkan AAPL 333,02 di dekat puncak sekitar 333,82, jauh di atas EMA(20) 295,65 dan MA(50) 270,31, dengan RSI 69,07 yang membentuk puncak lebih rendah.","details":[["Data","AAPL 333,02 (-0,72, -0,22%); Open 333,51, High 334,37, Low 319,35, Prev Close 333,74; EMA(20) 295,65; MA(50) 270,31; MA(200) 209,59; RSI(14) 69,07; MACD(12,26,9) 16,517, 12,862, 3,654; Next Earnings 2026-07-30; level tertinggi chart 333,82."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2080794434065555849","orig":"@FrankCappelleri Love the chart! \n\nFwiw, we closed the week with a Hanging man & a lower high on the weekly RSI (bearish divergence). \n\nEarnings can certainly change things, but if I owned AAPL, I’d like to be properly hedged going into earnings next week. \n\nHave a wonderful weekend, Frank! 😊","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_313","now":{"img":"now_313","label":"AAPL (Yahoo Finance)","postClose":"333,0","postDate":"24 Jul 26","last":"342,4","lastDate":"23 Des 26","chg":2.83,"hi":"360,8","lo":"300,0","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"314","group":"more","title":"Magnificent 7 Price Return Index (1D) - Mag7 turun hampir 5%, kembali di bawah semua moving average kunci","wib":"2026-07-24T03:28","wibLabel":"24 Jul 2026, 03:28 WIB","analisa":"Saham Mag7 turun hampir 5% dipicu anjloknya GOOGL (kapitalisasi Mag7 berkurang hampir $800 miliar), penurunan harian terburuk sejak April 2025. Secara teknikal, indeks kembali di bawah semua moving average kunci: chart Bloomberg Magnificent 7 Price Return Index menunjukkan harga 31.295,66 di bawah SMA 50 (33.025), SMA 100 (32.070), dan SMA 200 (31.949), dilingkari merah; panel bawah Rate of Change -4,63%.","details":[["Data","Last 31.295,66; high 35.201,23 (14/5/26); SMA50 33.025,15; SMA100 32.070,32; SMA200 31.948,79; ROC -4,6258."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2080389593795346699","orig":"Magnificent Mess\n\nMag7 stocks down almost 5% on the back of GOOGL's plunge (the Mag7 stocks lost almost $800 Billion in market cap today)...Zerohedge\n\nThis made today’s drop the worse daily loss since April 2025. \n\nOn a technical note, back below all key Moving Averages.","asset":"Saham individu","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_314","now":{"img":"now_314","label":"MAGS, ETF Roundhill Magnificent Seven (Yahoo Finance), pengganti Magnificent 7 Price Return Index","postClose":"63,15","postDate":"24 Jul 26","last":"67,43","lastDate":"23 Des 26","chg":6.78,"hi":"74,78","lo":"61,09","events":[],"offchart":[],"note":"Chart asli memakai Magnificent 7 Price Return Index; chart harga sekarang memakai ETF MAGS sebagai pengganti."},"levels":[]},{"num":"319","group":"more","title":"Roundhill Magnificent Seven ETF (1W) - DJI diam-diam memasukkan 5 dari 7 saham MAG7 ke sektor \"Industrials\"","wib":"2026-07-03T00:02","wibLabel":"3 Jul 2026, 00:02 WIB","analisa":"Balasan kepada George Gammon (@GeorgeGammon): ada gerakan diam-diam di DJI, yaitu 5 dari 7 nama MAG7 kini ditempatkan dalam sektor \"Industrials\". Ia sulit menerima justifikasi langkah itu, tetapi menduga ini cara menyamarkan masalah mendasar yang sudah diketahui di pasar. Chart mingguan Roundhill Magnificent Seven ETF menunjukkan pola higher high, sementara RSI di panel bawah membentuk lower high (garis merah menurun) di sekitar garis vertikal 27 Jan '25 dan 26 May '26, tanda bearish divergence; penurunan setelah divergence sebelumnya masing-masing -30% dan -18%.","details":[["Data","ETF MAG7 O 62,50, H 66,37, L 62,44, C 64,86 (+3,26, +5,29%); Higher High; -30% dan -18%; garis vertikal 27 Jan '25 dan 26 May '26; panel RSI."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2072727736607531409","orig":"@GeorgeGammon George, a sneaky little move has occurred in the DJI. They just placed 5 of the 7 MAG7 names within the \"Industrials\", lol. \n\nWhile I have a hard time with the justification of the move, could be a way to commonage the underlying issues we all know are evident in these markets:","asset":"Saham individu","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_319","now":{"img":"now_319","label":"MAGS, ETF Roundhill Magnificent Seven (Yahoo Finance), pengganti Magnificent 7 Price Return Index","postClose":"65,10","postDate":"2 Jul 26","last":"67,43","lastDate":"23 Des 26","chg":3.58,"hi":"74,78","lo":"61,09","events":[],"offchart":[],"note":"Chart asli memakai Roundhill Magnificent Seven ETF (MAGS)."},"levels":[]},{"num":"321","group":"more","title":"Alphabet / GOOGL (1M) - Gravestone Doji bulanan tepat di target Fibonacci 4,236","wib":"2026-06-25T00:00","wibLabel":"25 Jun 2026, 00:00 WIB","analisa":"Balasan kepada @ThierryBorgeat: \"Perfect timing... lol\", tepat setelah Gravestone Doji bulanan di target Fibonacci 4,236. Chart bulanan GOOGL menunjukkan reli panjang dari low 2022 hingga high sekitar 378, lalu candle bulanan dengan sumbu atas panjang yang ditandai \"Full 4,236 Fib Measurement Acquired with Gravestone Doji\" di level 4,236 (376,97). Kotak penjelasan menyebut Gravestone Doji sebagai pola reversal bearish signifikan yang biasanya muncul di puncak tren naik.","details":[["Data","GOOGL O 376,52, H 378,56, L 340,20, C 349,45 (-30,89, -8,12%); 4,236 (376,97); 1,618 (195,45); 1 (152,60); 0,786 (137,76); 0,618 (126,11); 0,5 (117,93); 0,382 (109,74); 0,236 (99,62); 0 (83,26)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2069828081141821921","orig":"@ThierryBorgeat Perfect timing... lol \n\nRight after a monthly Gravestone Doji at the 4.236 Fibonacci target.","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_321","now":{"img":"now_321","label":"GOOGL (Yahoo Finance)","postClose":"343,7","postDate":"25 Jun 26","last":"289,4","lastDate":"23 Des 26","chg":-15.8,"hi":"384,5","lo":"259,0","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"377,0","label":"Fib 4,236 376,97","role":"T"}]},{"num":"323","group":"more","title":"Biotech - biotech terlihat siap, breakout bisa sedang dimulai","wib":"2026-06-24T22:19","wibLabel":"24 Jun 2026, 22:19 WIB","analisa":"Balasan kepada @ThierryBorgeat dari arvy: biotech terlihat primed, dan ia melihat chart ini lebih awal dari \"Bespoke\"; breakout bisa sedang dimulai. Chart harian sektor biotech (sumber Bespoke) menunjukkan harga naik dari sekitar 125 pada pertengahan 2025 ke area 175, bergerak menyamping sejak akhir 2025 di atas 50-DMA dan 200-DMA, lalu candle terakhir mendekati garis resistance horizontal sekitar 180.","details":[["Data","Skala harga 115-185; 50-DMA sekitar 170; 200-DMA sekitar 165; resistance horizontal ~180; periode 6/25 hingga 6/26."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2069802702670831801","orig":"@ThierryBorgeat Biotech looking primed, Thierry from arvy! Saw this earlier from \"Bespoke\" and the breakout could be commencing!","asset":"Saham individu","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_323","now":{"img":"now_323","label":"IBB, iShares Biotechnology ETF (Yahoo Finance), pengganti indeks biotech pada chart asli","postClose":"181,5","postDate":"24 Jun 26","last":"221,5","lastDate":"23 Des 26","chg":22.0,"hi":"229,9","lo":"182,0","events":[],"offchart":[],"note":"Chart asli adalah chart sektor biotech dari Bespoke; chart harga sekarang memakai ETF IBB sebagai pengganti."},"levels":[]},{"num":"326","group":"more","title":"Walmart / WMT (1W) - break bearish rising wedge saat valuasi Walmart paling mahal dalam sejarah","wib":"2026-06-23T09:37","wibLabel":"23 Jun 2026, 09:37 WIB","analisa":"Balasan kepada @Barchart: \"Here I enhanced your post.\" Menurutnya terjadi break bearish rising wedge saat saham ini mencapai valuasi paling mahal dalam sejarah. Chart mingguan Walmart menampilkan wedge naik dengan label \"Bearish Rising Wedge\", \"+260% since the 2022 Lows\", \"This isn't a meme coin, It is Walmart. It now has a P/E of 49!\", dan panah \"Whoopsie!!!\" di tepi kanan wedge, serta dokumen Form 4 (laporan perubahan kepemilikan insider) di overlay.","details":[["Data","WMT 117,18 pada chart; +260% sejak low 2022; P/E 49; 2022 Bear Low sekitar 39; Form 4 SEC."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2069248522457677866","orig":"@Barchart Here I enhanced your post. Bearish rising wedge break as it hit its most overvalued in history.","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_326","now":{"img":"now_326","label":"WMT (Yahoo Finance)","postClose":"119,4","postDate":"23 Jun 26","last":"123,3","lastDate":"23 Des 26","chg":3.29,"hi":"133,2","lo":"102,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"327","group":"more","title":"Alphabet / GOOGL (1M) - Gravestone Doji Mei yang buruk, secara teknikal sudah jelas","wib":"2026-06-23T05:33","wibLabel":"23 Jun 2026, 05:33 WIB","analisa":"Balasan kepada @ThierryBorgeat: tidak membantu bahwa Mei menghasilkan Gravestone Doji yang buruk. Secara teknikal, tulisannya sudah jelas di dinding. Chart bulanan GOOGL menunjukkan reli dari sekitar 85 pada 2023 ke puncak sekitar 400, dengan candle Mei bertanda panah putih dan inset penjelasan Gravestone Doji (long upper shadow, bearish candlestick).","details":[["Data","GOOGL O 376,52, H 378,56, L 341,72, C 349,08 (-30,66, -8,05%); Post 348,33; Pre 349,66; Gravestone Doji Mei."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2069187079666290772","orig":"@ThierryBorgeat It doesn't help that May produced a nasty Gravestone Doji. Technically speaking the writing is on the wall.","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_327","now":{"img":"now_327","label":"GOOGL (Yahoo Finance)","postClose":"346,1","postDate":"23 Jun 26","last":"289,4","lastDate":"23 Des 26","chg":-16.38,"hi":"384,5","lo":"259,0","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"328","group":"more","title":"Philadelphia Semiconductor Index / SOX (2W) - shooting star di candle 2 minggu terakhir, waspadai close di bawah garis kuning","wib":"2026-06-11T00:37","wibLabel":"11 Jun 2026, 00:37 WIB","analisa":"Balasan kepada @FinanceLancelot: dengan shooting star pada candle 2 minggu terakhir, ia menilai lawan bicaranya tepat sasaran. Jika SOX close di bawah garis kuning kecil yang ia tempatkan di screenshot sebelum Jumat depan, \"Bearish Bugaloo Bandits\" akan menurunkannya. Chart 2 minggu SOX menampilkan shooting star dengan sumbu atas panjang hingga sekitar 14.600, lalu candle berikutnya dengan sumbu bawah panjang; garis kuning di sekitar 12.216 tepat di bawah harga 12.241.","details":[["Data","SOX 12.241,01; 12.216,25; Shooting Star; garis kuning ~12.216; high sumbu ~14.600."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2064763867952009704","orig":"@FinanceLancelot With a shooting star on the last 2-week candle, I’d say you are over the target! 💫 \n\nClose under that small yellow line, I’ve placed on my screenshot below by next Friday, the “Bearish Bugaloo Bandits” take her down!\n\nSOX","asset":"Semikonduktor","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_328","now":{"img":"now_328","label":"SOX (Yahoo Finance)","postClose":"13.171","postDate":"11 Jun 26","last":"9.831","lastDate":"23 Des 26","chg":-25.36,"hi":"14.655","lo":"8.129","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"12.216","label":"Garis kuning ~12.216","role":"S"}]},{"num":"333","group":"more","title":"NVIDIA / NVDA (2W) - shooting star 2 minggu di rail atas channel harga 25 tahun","wib":"2026-05-21T22:17","wibLabel":"21 Mei 2026, 22:17 WIB","analisa":"Balasan kepada @petrakov47 dan @TradingLogica: \"I guess you'll find out the hard way.\" Ia menegaskan tidak akan membiarkan penghinaan memenuhi feed-nya yang berisi intel gratis. Chart log 2 minggu NVDA menunjukkan channel harga 25 tahun; harga berada di rail atas channel dengan label \"2-week shooting star\" dan panah merah. Penurunan besar sebelumnya di dalam channel ditandai -90%, -84%, -54%, -61%, dan -65%.","details":[["Data","NVDA O 214,04, H 236,54, L 213,89, C 219,27 (+4,07, +1,89%); 25 Year Price Channel; 2-week shooting star; -90%, -84%, -54%, -61%, -65%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2057480848706851319","orig":"@petrakov47 @TradingLogica I guess you'll find out the hard way. \n\nI'm a nice guy. But I don't swear or throw insults. If you choose to, I'll block you. This feed is for intel that I give away for free. If you don't agree with it, that's fine. But I will not now or ever let jerks litter my feed. Good day","asset":"Semikonduktor","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_333","now":{"img":"now_333","label":"NVDA (Yahoo Finance)","postClose":"219,5","postDate":"21 Mei 26","last":"140,8","lastDate":"23 Des 26","chg":-35.85,"hi":"243,4","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"334","group":"more","title":"Walmart / WMT (1M) - bearish rising wedge Walmart, MACD bulanan terancam bear cross","wib":"2026-05-21T21:47","wibLabel":"21 Mei 2026, 21:47 WIB","analisa":"Balasan kepada John (@market_sleuth): \"Here you go, John\", disertai salam. Chart bulanan Walmart menampilkan bearish rising wedge dengan label \"+260% since the 2022 Lows\" dan \"This isn't a meme coin, It is Walmart. It now has a P/E of 49!\". Panel MACD bertuliskan \"MACD threatening a MONTHLY Bear Cross\", dan panel RSI menunjukkan \"Massive Bearish Divergence\" dengan harga naik tetapi RSI membentuk lower high.","details":[["Data","WMT O 131,96, H 125,16 (sic), L 120,55, C 121,23 (-10,45, -7,94%); 121,23; +260% sejak low 2022; P/E 49."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2057473351942095307","orig":"@market_sleuth Here you go, John. Hope you are having a terrific Thursday!","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_334","now":{"img":"now_334","label":"WMT (Yahoo Finance)","postClose":"121,3","postDate":"21 Mei 26","last":"123,3","lastDate":"23 Des 26","chg":1.66,"hi":"133,2","lo":"102,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"335","group":"more","title":"Philadelphia Semiconductor Index / SOX (2W) - fractal SOX tidak sama: titik awal berada di dasar setelah collapse 77%","wib":"2026-05-12T07:55","wibLabel":"12 Mei 2026, 07:55 WIB","analisa":"Balasan kepada @Marlin_Capital: \"One problem…\" Menurutnya lawan bicara mengecualikan kenaikan 1300% yang mendahului gerakan saat ini dari fractal-nya. Panah hijau miliknya mewakili waktu dan amplitudo yang sama, tetapi jika diambil dari titik yang dipakai lawan bicara, SOX berada di DASAR setelah collapse 77%. Dengan kata lain, TIDAK SAMA. Chart 2 minggu SOX menunjukkan harga 12.081 dengan overlay garis biru dari periode sebelumnya yang dimulai di sekitar 2.100 (garis merah, panah hijau), sementara SOX saat ini baru saja melonjak vertikal.","details":[["Data","SOX 12.081,04; garis merah ~2.100 dengan panah hijau; overlay biru; level teks 1300% dan 77%."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2054002452504994054","orig":"@Marlin_Capital One problem…\n\nYou are excluding the 1300% that has preceded the current move excluded from your fractal \n\nMy green arrow represents the same time with the same amplitude. However, taken from, where you did, $SOX was at a BOTTOM after a 77% collapse.\n\nIn other words, NOT THE SAME","asset":"Semikonduktor","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_335","now":{"img":"now_335","label":"SOX (Yahoo Finance)","postClose":"11.717","postDate":"12 Mei 26","last":"9.831","lastDate":"23 Des 26","chg":-16.1,"hi":"14.655","lo":"8.129","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"343","group":"more","title":"Philadelphia Semiconductor Index / SOX (Daily) - death cross MA 20/50 pertama sejak low April, lower high dan lower low mulai terbentuk","wib":"2026-03-14T01:26","wibLabel":"14 Mar 2026, 01:26 WIB","analisa":"Menurutnya, untuk pertama kalinya sejak low April, sektor semikonduktor ($SOX) akan mengalami death cross MA 20/50 hari itu. Juga untuk pertama kalinya sejak low yang sama, mulai terlihat lower high dan lower low. Ia menyimpulkan bahwa bull kini punya pekerjaan rumah yang berat. Chart harian menampilkan SOX 7.618,27 dengan MA(20) 7.905,60 dan MA(50) 7.917,42 yang hampir bersilangan, serta panel kanan yang memperbesar pergerakan Maret dengan candle terakhir disorot kuning.","details":[["Data","SOX 7.618,27 (-24,91, -0,33%); Open 7.744,01, High 7.818,99, Low 7.617,98, Prev Close 7.643,17; EMA(20) 7.905,60; MA(50) 7.917,42; MACD(12,26,9) -71,792, -11,229, -60,563."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2032523692198986235","orig":"For the 1st time since the April lows, the Semiconductor Sector ($SOX) will get a Death Cross of the 20/50MA’s today. And for the 1st time since those same lows, we’re witnessing lower highs & lower lows develop. \n\nBulls, you have your work now cut out for you. \n\nGood luck! 🍀","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_343","now":{"img":"now_343","label":"SOX (Yahoo Finance)","postClose":"7.647","postDate":"13 Mar 26","last":"9.831","lastDate":"23 Des 26","chg":28.57,"hi":"14.655","lo":"7.084","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"346","group":"more","title":"VanEck Semiconductor ETF / SMH (1D) - kemungkinan rising wedge di puncak gelombang V","wib":"2026-02-26T03:30","wibLabel":"26 Feb 2026, 03:30 WIB","analisa":"Balasan kepada @KHerriage: \"Just gonna leave this here. SMH\". Chart harian VanEck Semiconductor ETF menunjukkan hitungan gelombang dengan koreksi (A)(B)(C) di 2022, lalu gelombang I-V menanjak di sepanjang garis tren oranye. Di bagian akhir, harga membentuk rising wedge antara garis hijau bawah dan garis oranye, dengan label \"Possible Rising Wedge???\", dan gelombang V berada di dekat puncak sekitar 426.","details":[["Data","SMH 426,34 (+7,18, +1,71%); label (A)(B)(C), I, II, III, IV, V; \"Possible Rising Wedge???\"; garis tren oranye dari low 2022 (~89) ke puncak ~450."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2026756806635098599","orig":"@KHerriage Just gonna leave this here. \n\nSMH","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_346","now":{"img":"now_346","label":"SMH (Yahoo Finance)","postClose":"412,0","postDate":"26 Feb 26","last":"451,7","lastDate":"23 Des 26","chg":9.63,"hi":"671,8","lo":"359,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]}];

const ASSETS = ["Saham individu", "Semikonduktor"];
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
    <Page title="Semikonduktor & saham bagian 4 | @JTheretohelp1" summary="Chart semikonduktor dan saham individu dari @JTheretohelp1 (postingan 264–388), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN 264–388 · FEB 2026 – NOV 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Semikonduktor & saham bagian 4</div>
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
