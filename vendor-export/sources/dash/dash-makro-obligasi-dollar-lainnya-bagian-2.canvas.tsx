import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_162":{"s":"makro2_orig","x":0.0,"y":0.098744,"w":0.249415,"h":0.094749,"ar":1.92771},"orig_165":{"s":"makro2_orig","x":0.250195,"y":0.098744,"w":0.249415,"h":0.094749,"ar":1.92771},"orig_180":{"s":"makro2_orig","x":0.517537,"y":0.0,"w":0.214731,"h":0.292237,"ar":0.53809},"orig_181":{"s":"makro2_orig","x":0.750585,"y":0.109304,"w":0.249415,"h":0.07363,"ar":2.48062},"orig_183":{"s":"makro2_orig","x":0.0,"y":0.396689,"w":0.249415,"h":0.084475,"ar":2.16216},"orig_184":{"s":"makro2_orig","x":0.250195,"y":0.396689,"w":0.249415,"h":0.084475,"ar":2.16216},"orig_189":{"s":"makro2_orig","x":0.517537,"y":0.292808,"w":0.214731,"h":0.292237,"ar":0.53809},"orig_191":{"s":"makro2_orig","x":0.750585,"y":0.377283,"w":0.249415,"h":0.123002,"ar":1.48492},"orig_197":{"s":"makro2_orig","x":0.0,"y":0.673801,"w":0.249415,"h":0.115868,"ar":1.57635},"orig_201":{"s":"makro2_orig","x":0.250195,"y":0.699201,"w":0.249415,"h":0.064783,"ar":2.81938},"orig_203":{"s":"makro2_orig","x":0.50039,"y":0.669521,"w":0.249415,"h":0.124144,"ar":1.47126},"orig_209":{"s":"makro2_orig","x":0.763055,"y":0.585616,"w":0.224084,"h":0.292237,"ar":0.56152},"orig_213":{"s":"makro2_orig","x":0.0,"y":0.899543,"w":0.249415,"h":0.079338,"ar":2.30216},"orig_222":{"s":"makro2_orig","x":0.250195,"y":0.878425,"w":0.249415,"h":0.121575,"ar":1.50235},"thumb_162":{"s":"makro2_th","x":0.0,"y":0.098271,"w":0.248139,"h":0.094631,"ar":1.92308},"thumb_165":{"s":"makro2_th","x":0.25062,"y":0.098271,"w":0.248139,"h":0.094631,"ar":1.92308},"thumb_180":{"s":"makro2_th","x":0.51861,"y":0.0,"w":0.2134,"h":0.291174,"ar":0.5375},"thumb_181":{"s":"makro2_th","x":0.751861,"y":0.10828,"w":0.248139,"h":0.073703,"ar":2.46914},"thumb_183":{"s":"makro2_th","x":0.0,"y":0.396724,"w":0.248139,"h":0.083712,"ar":2.17391},"thumb_184":{"s":"makro2_th","x":0.25062,"y":0.396724,"w":0.248139,"h":0.083712,"ar":2.17391},"thumb_189":{"s":"makro2_th","x":0.51861,"y":0.292994,"w":0.2134,"h":0.291174,"ar":0.5375},"thumb_191":{"s":"makro2_th","x":0.751861,"y":0.376706,"w":0.248139,"h":0.122839,"ar":1.48148},"thumb_197":{"s":"makro2_th","x":0.0,"y":0.673339,"w":0.248139,"h":0.11556,"ar":1.5748},"thumb_201":{"s":"makro2_th","x":0.25062,"y":0.698817,"w":0.248139,"h":0.064604,"ar":2.8169},"thumb_203":{"s":"makro2_th","x":0.501241,"y":0.6697,"w":0.248139,"h":0.123749,"ar":1.47059},"thumb_209":{"s":"makro2_th","x":0.764268,"y":0.585987,"w":0.223325,"h":0.291174,"ar":0.5625},"thumb_213":{"s":"makro2_th","x":0.0,"y":0.899909,"w":0.248139,"h":0.079163,"ar":2.29885},"thumb_222":{"s":"makro2_th","x":0.25062,"y":0.878981,"w":0.248139,"h":0.121019,"ar":1.50376},"now_162":{"s":"makro2_now","x":0.0,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_165":{"s":"makro2_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_180":{"s":"makro2_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_181":{"s":"makro2_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_183":{"s":"makro2_now","x":0.0,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_184":{"s":"makro2_now","x":0.250098,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_189":{"s":"makro2_now","x":0.500195,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_191":{"s":"makro2_now","x":0.750293,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_197":{"s":"makro2_now","x":0.0,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_201":{"s":"makro2_now","x":0.250098,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_203":{"s":"makro2_now","x":0.500195,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_209":{"s":"makro2_now","x":0.750293,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_213":{"s":"makro2_now","x":0.0,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_222":{"s":"makro2_now","x":0.250098,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"orig_258":{"s":"makro2b_orig","x":0.018721,"y":0.0,"w":0.460998,"h":1.0,"ar":0.57715},"orig_259":{"s":"makro2b_orig","x":0.521841,"y":0.0,"w":0.456318,"h":1.0,"ar":0.57129},"thumb_258":{"s":"makro2b_th","x":0.017413,"y":0.0,"w":0.460199,"h":1.0,"ar":0.57812},"thumb_259":{"s":"makro2b_th","x":0.522388,"y":0.0,"w":0.455224,"h":1.0,"ar":0.57188},"now_258":{"s":"makro2b_now","x":0.0,"y":0.0,"w":0.499609,"h":1.0,"ar":1.67277},"now_259":{"s":"makro2b_now","x":0.500391,"y":0.0,"w":0.499609,"h":1.0,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "makro2_now": "../assets/8d23d263a9eaffae7ca5b5a4.webp",
  "makro2_orig": "../assets/8d3fd2c9c2460843c9a38342.webp",
  "makro2_th": "../assets/f8807db2987ba36306dd34c1.webp",
  "makro2b_now": "../assets/294e52b3ea2542c0dd571f75.webp",
  "makro2b_orig": "../assets/cbc322cd7d5d96a382e98be3.webp",
  "makro2b_th": "../assets/dc09f32497850308ebc0c957.webp",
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
const DATA: Card[] = [{"num":"162","group":"more","title":"DXY / Indeks Dollar AS (1M) - bertahan di channel, ancaman tembus GMMA bulanan","wib":"2026-06-24T22:09","wibLabel":"24 Jun 2026, 22:09 WIB","analisa":"DXY bertahan di channel harga jangka panjang dan mengancam menembus pita GMMA bulanan (garis merah). Ini terjadi bersamaan dengan bull cross MACD bulanan (tidak ditampilkan). Berdasarkan struktur bottom broadening wedge, menurutnya harga akan naik lebih tinggi.","details":[["Data","DXY 101,659 (+2,75%)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2069800049752555583","orig":"@LanceRoberts Lance, technically speaking, the DXY has held a longer price channel and is threatening to break over the Monthly GMMA band (red lines). \n\nThis is all happening on a monthly MACD Bull cross (not shown). Based on the broadening wedge bottoming strutcure, higher we shall go!","asset":"DXY/FX","tf":"Bulanan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_162","now":{"img":"now_162","label":"DXY (Yahoo Finance)","postClose":"101,6","postDate":"24 Jun 26","last":"106,3","lastDate":"23 Des 26","chg":4.59,"hi":"106,7","lo":"98,56","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"165","group":"more","title":"DBA / ETF pertanian (1M) - kesulitan di Fib 0,5 dengan RSI bearish divergence","wib":"2026-06-02T04:30","wibLabel":"02 Jun 2026, 04:30 WIB","analisa":"DBA juga terlihat kesulitan di Fib 0,5 yang krusial, disertai bearish divergence RSI. Ia menyukai komoditas termasuk pertanian dalam jangka panjang, tetapi jangka pendek chart lawan bicaranya jelas menunjukkan kelemahan.","details":[["Data","DBA 27,24 (-0,04%); Post 27,27; Fib 0,5 (28,40); 0,618 (31,99); 0,382 (24,81); 0,786 (37,10); 0,236 (20,37); 1 (43,61)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2061561133694128454","orig":"@PeterLBrandt DBA also showing some struggles at the pivotal .5 Fib on RSI bearish divergence. \n\nI am a huge fan of commodities longer term, including Ag. But in the short run your chart is coming across loud and clear. \n\nHope you have a lovely week, Peter. 😊\n\nDBA MONTHLY","asset":"Lainnya","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_165","now":{"img":"now_165","label":"DBA (Yahoo Finance)","postClose":"27,12","postDate":"2 Jun 26","last":"25,78","lastDate":"21 Des 26","chg":-4.94,"hi":"29,52","lo":"25,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"28,40","label":"Fib 0,5 28,40","role":"R"}]},{"num":"180","group":"more","title":"XLF / sektor keuangan (1W) - rising wedge jebol, RSI divergen","wib":"2026-02-18T07:26","wibLabel":"18 Feb 2026, 07:26 WIB","analisa":"XLF membentuk rising wedge lalu jebol ke bawah (ditandai \"Whoops\"), ditambah divergensi bearish RSI terhadap harga. Ini mengonfirmasi pandangan Peter Brandt. Disertai skema rising wedge bearish.","details":[["Data","XLF 52,19 (+1,06%); harga di chart 52,20; level horizontal sekitar 52."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2023917120644419796","orig":"@PeterLBrandt Makes sense & I like the old school style, Peter. While I know you don’t use oscillators as much, the confluence of the RSI diverging helps drive your point home. 🏠 \n\nAdd to that a nasty break of a rising wedge 😬","asset":"Lainnya","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_180","now":{"img":"now_180","label":"XLF (Yahoo Finance)","postClose":"52,59","postDate":"18 Feb 26","last":"54,95","lastDate":"21 Des 26","chg":4.49,"hi":"60,04","lo":"47,67","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"52,00","label":"Level ~52","role":"N"}]},{"num":"181","group":"more","title":"Nikkei 225 (1W) - potensi right-angled broadening top","wib":"2026-02-17T10:51","wibLabel":"17 Feb 2026, 10:51 WIB","analisa":"Nikkei membentuk potensi right-angled broadening top (titik A-B-C-D) dengan alas datar sekitar 30.000. Reaksi dari rail atas cukup kuat dan ditandai panah turun. Jika breakout ke atas, bullish; jika gagal, risk off.","details":[["Data","Nikkei 56.191,50 (-0,96%); alas datar broadening sekitar 30.000."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2023606228560318821","orig":"@JC_ParetsX Nikkei has a potential right angled broadening top. Reaction was quite strong off the upper rail on the linear price chart. If it breaks out, it’s bullish. Failure = risk off\n\nAs for the other Asian indexes, there is some meat on the bone but the Kospi is only a handful of names.","asset":"Lainnya","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_181","now":{"img":"now_181","label":"Nikkei 225 (Yahoo Finance)","postClose":"56.566","postDate":"17 Feb 26","last":"60.197","lastDate":"23 Des 26","chg":6.42,"hi":"72.832","lo":"50.559","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"30.000","label":"Alas broadening ~30.000","role":"S"}]},{"num":"183","group":"more","title":"Nikkei 225 (1W) - right-angled broadening dengan Fib di bawah 58K","wib":"2026-02-13T09:58","wibLabel":"13 Feb 2026, 09:58 WIB","analisa":"Nikkei membentuk right-angled broadening (A-B-C) dengan garis tren naik oranye, dan sudah mencapai pengukuran Fib tepat di bawah 58K di rail atas (panah merah turun). RSI mingguan (tidak ditampilkan) juga divergensi bearish, jadi Nikkei mungkin segera ikut turun.","details":[["Data","Nikkei 57.228,7 (+0,49%); Fib 1 = 57.827,0; 0,786 = 51.898,8; 0,618 = 47.244,9; 0,5 = 43.976,1; 0,382 = 40.707,3; 0,236 = 36.662,8; 0 = 30.129,4."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2022143262228963708","orig":"@TriggerTrades Nikkei might be joining the party soon. \n\nRight angled broadening pattern with a Fib measurement under 58K acquired. Not shown, but equally important, bearish divergence on the RSI (weekly).","asset":"Lainnya","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_183","now":{"img":"now_183","label":"Nikkei 225 (Yahoo Finance)","postClose":"56.942","postDate":"13 Feb 26","last":"60.197","lastDate":"23 Des 26","chg":5.72,"hi":"72.832","lo":"50.559","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"57.827","label":"Fib 1 57.827","role":"R"}]},{"num":"184","group":"more","title":"XLK / sektor teknologi (1W) - pengukuran Fib di puncak channel","wib":"2026-02-11T09:49","wibLabel":"11 Feb 2026, 09:49 WIB","analisa":"XLK (skala log) sudah mencapai pengukuran Fib di puncak channel harga penting yang berlaku sejak 2007. Valuasi komponennya di level ekstrem. Menurutnya, puncak biasanya muncul tepat setelah A/D mencetak high baru.","details":[["Data","XLK 142,55 (-0,56%); Fib 1 = 151,25; 0,786 = 137,34; 0,618 = 126,42; 0,382 = 111,08; 0,236 = 101,59; 0 = 86,25."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2021416242398233107","orig":"@FrankCappelleri Speaking of XLK, it’s hit a fib measurement at the top of an important price channel. This is happening as the valuations of most of the components within the basket are at nose bleed levels. While I respect the A/D advance, tops tend to come on the heels of new A/D highs.","asset":"Lainnya","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_184","now":{"img":"now_184","label":"XLK (Yahoo Finance)","postClose":"143,0","postDate":"11 Feb 26","last":"168,6","lastDate":"21 Des 26","chg":17.92,"hi":"203,2","lo":"126,7","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"151,2","label":"Fib 1 151,25","role":"R"}]},{"num":"189","group":"more","title":"XLE / sektor energi (1M) - MACD bulanan bull cross, tertahan Fib","wib":"2026-02-01T08:52","wibLabel":"01 Feb 2026, 08:52 WIB","analisa":"MACD bulanan XLE membentuk bull cross. Di sisi harga, XLE berada di bawah garis leher pola dan panah merah menunjuk area Fib 0,382-0,5 sebagai resistance. Ada juga pola A-B-C dengan wick deviation di dasar 2020.","details":[["Data","XLE 51,05 (+1,07%); Fib 1 = 72,51; 0,786 = 64,95; 0,618 = 59,01; 0,5 = 54,84; 0,382 = 50,66; 0,236 = 45,50; 0 = 39,46."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2017778100944191986","orig":"@TrendSpider This I can get on board with! \n\nMACD monthly bull cross in full effect!\n\nFibs lead the way…","asset":"Lainnya","tf":"Bulanan","bias":"Bullish","status":"kena target","img":"orig_189","now":{"img":"now_189","label":"XLE (Yahoo Finance)","postClose":"51,05","postDate":"30 Jan 26","last":"60,55","lastDate":"21 Des 26","chg":18.61,"hi":"70,15","lo":"49,77","events":[{"what":"target","level":"Resistance Fib 0,5 (54,84)","hit":"11 Feb 26","dir":"naik","weekly":false}],"offchart":[],"note":"Area Fib 0,382-0,5 (50,66-54,84) sebagai resistance; dihitung tertembus bila di atas 54,84."},"levels":[{"v":"50.660","label":"Fib 0,382 50,66","role":"R"},{"v":"54.840","label":"Fib 0,5 54,84","role":"R"}]},{"num":"191","group":"more","title":"DXY / Indeks Dollar AS - mendekati garis tren naik jangka panjang","wib":"2026-01-30T20:50","wibLabel":"30 Jan 2026, 20:50 WIB","analisa":"DXY turun mendekati garis tren naik jangka panjang yang dimulai sekitar 2021. Puncak 2022 dan titik terendah baru-baru ini ditandai kotak hijau. Menurutnya, dollar yang paling dibenci sedang memberi sinyal.","details":[["Data","DXY 96,604; garis tren naik di sekitar 96-97."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2017233958086324644","orig":"The dollar. \n\nThe most hated currency on planet earth is telling you something. \n\nThe real question 🙋‍♂️ \n\nIs anyone listening? \n\nHave a lovely day. \n\nSource: LSEG","asset":"DXY/FX","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_191","now":{"img":"now_191","label":"DXY (Yahoo Finance)","postClose":"96,99","postDate":"30 Jan 26","last":"106,3","lastDate":"23 Des 26","chg":9.58,"hi":"106,7","lo":"96,49","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"197","group":"more","title":"Yield obligasi Jepang 30 tahun - breakout dari garis tren","wib":"2026-01-21T06:01","wibLabel":"21 Jan 2026, 06:01 WIB","analisa":"Yield JGB 30 tahun melonjak tajam menembus garis tren naik dan resistance horizontal (kotak hijau). Menurutnya pasar obligasi Jepang sedang kacau, dan AS tidak akan kebal.","details":[["Data","Yield JGB 30 tahun 3,850%; resistance horizontal sekitar 3,50%."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2013748726301385066","orig":"Not a meme coin, rather a chart of the Japanese 30 year bond yield.\n\nThe wheels are literally coming off the bus in Japan’s Bond market. 🚌 \n\nPS-The US won’t be immune. \n\nSource: LSEG","asset":"Obligasi/yield","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_197","now":{"img":"now_197","label":"Yield JGB 30 tahun, close harian (Kementerian Keuangan Jepang/MOF)","postClose":"3,65","postDate":"21 Jan 26","last":"4,00","lastDate":"22 Des 26","chg":9.62,"hi":"4,17","lo":"3,29","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"3,50","label":"Resistance ~3,50%","role":"R"}]},{"num":"201","group":"more","title":"DXY / Indeks Dollar AS (4W) - bertahan di channel, sinyal pembalikan","wib":"2026-01-10T12:03","wibLabel":"10 Jan 2026, 12:03 WIB","analisa":"DXY bergerak dalam channel harga naik jangka panjang. Oval menandai titik-titik saat Bitcoin mencapai puncak (Mei 2011, Nov 2013, Jan 2017, Nov 2021). DXY baru memantul dari rail bawah. Fund manager paling bearish dalam beberapa dekade, short interest tinggi, tren jangka panjang bertahan, dan inverted hammer 2 bulanan sudah terkonfirmasi.","details":[["Data","DXY 99,137 (+0,30%)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2009853487819980960","orig":"People aren’t prepared…\n\nDXY 4-Week\n\n• Ovals overlaid at prior Bitcoin tops\n• Fund Managers most bearish in decades \n• Short interest high\n• Long term trend holding \n• 2-Month Inverted Hammer (not shown) confirmed ✅ \n\nWait for it!","asset":"DXY/FX","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_201","now":{"img":"now_201","label":"DXY (Yahoo Finance)","postClose":"99,13","postDate":"9 Jan 26","last":"106,3","lastDate":"23 Des 26","chg":7.21,"hi":"106,7","lo":"95,55","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"203","group":"more","title":"US 10-Year Yield - Inverse H&S di garis leher 4,20","wib":"2026-01-09T09:08","wibLabel":"09 Jan 2026, 09:08 WIB","analisa":"Meme \"money printer goes brrr\" dan pemangkasan suku bunga yang dianggap bullish sebenarnya tidak bullish (lihat era Dot com/GFC). Kebijakan fiskal/moneter yang sembrono dan \"can kicking\" akan membuat pasar obligasi ambruk, dan saat itu terjadi pasar saham ikut terbawa. Chart menunjukkan yield US 10 tahun membentuk pola inverse head & shoulders (S-H-S) di bawah garis leher horizontal sekitar 4,20, dengan garis tren turun dari puncak 2024 yang baru saja ditembus ke atas.","details":[["Data","Last 4,1541; garis leher sekitar 4,20; puncak yield sekitar 4,80 di akhir 2024; dasar head sekitar 3,87. Sumber: LSEG."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2009447032327676040","orig":"Money printer goes “brrrr” is a popular meme. And rate cuts that many portend to be bullish, aren’t. (See Dot com/GFC)\n\nThe reckless fiscal/monetary policies & “can kicking” will cause the bond market to implode & when it does, will take the stock market with it.📉 \n\nSource: LSEG","asset":"Obligasi/yield","tf":"Harian","bias":"Bullish","status":"kena target","img":"orig_203","now":{"img":"now_203","label":"US10Y yield (Yahoo Finance)","postClose":"4,17%","postDate":"9 Jan 26","last":"5,01%","lastDate":"21 Des 26","chg":20.12,"hi":"5,36%","lo":"3,96%","events":[{"what":"target","level":"Garis leher inverse H&S ~4,20%","hit":"12 Jan 26","dir":"naik","weekly":false}],"offchart":[],"note":"Yield membentuk inverse H&S di bawah garis leher ~4,20%."},"levels":[{"v":"4,20%","label":"Garis leher 4,20","role":"R"}]},{"num":"209","group":"more","title":"Yield Obligasi Jepang 10 Tahun (Daily) - Menguji level 2%","wib":"2025-12-19T11:12","wibLabel":"19 Des 2025, 11:12 WIB","analisa":"\"Nothing to see here, please move along...\" dengan tanda peringatan. Yield JGB 10 tahun terus naik dan menguji garis horizontal 2%, sementara oscillator stochastic di panel bawah berbalik turun dari area jenuh beli.","details":[["Data","Last 1,982%; level yang disorot 2,000%."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2001868111449100571","orig":"Nothing to see here, please move along…\n\nJapanese 10-year bond yield\n⚠️","asset":"Obligasi/yield","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_209","now":{"img":"now_209","label":"Yield JGB 10 tahun, close harian (Kementerian Keuangan Jepang/MOF)","postClose":"2,02","postDate":"19 Des 25","last":"2,75","lastDate":"22 Des 26","chg":36.27,"hi":"3,11","lo":"2,04","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"2,00","label":"Level 2%","role":"R"}]},{"num":"213","group":"more","title":"Hang Seng Futures (Monthly) - Distribution dome","wib":"2025-12-10T12:20","wibLabel":"10 Des 2025, 12:20 WIB","analisa":"\"Distribution in play\". Chart bulanan Hang Seng Index Futures menampilkan kubah distribusi besar sejak 1988, dengan beberapa puncak ditandai panah merah, dan harga terakhir berada di sisi kanan kubah dengan panah oranye menunjuk turun.","details":[["Data","Last 25.350."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/1998623822799581658","orig":"@great_martis Here ya’ go TGM. Keep up the excellent work! And enjoy those long walks… 😊 \n\nDistribution in play…","asset":"Lainnya","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_213","now":{"img":"now_213","label":"Hang Seng Index ^HSI (Yahoo Finance), pengganti futures Hang Seng","postClose":"25.541","postDate":"10 Des 25","last":"22.593","lastDate":"23 Des 26","chg":-11.54,"hi":"28.056","lo":"21.714","events":[],"offchart":[],"note":"Futures Hang Seng tidak tersedia; dipakai indeks Hang Seng (^HSI)."},"levels":[]},{"num":"222","group":"more","title":"DXY Dollar Index - Kembali di atas MA200","wib":"2025-11-22T06:20","wibLabel":"22 Nov 2025, 06:20 WIB","analisa":"\"You sure about that???\" DXY kini kembali di atas MA200-nya, ditandai kotak hijau di titik tembus.","details":[["Data","Last 100,187; MA200 melengkung turun di sekitar 100. Sumber: LSEG."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/1992010272970866938","orig":"@sheslee @HenrikZeberg @Kylechasse You sure about that ???\n\nDXY now back over its 200MA\n\n(Source: LSEG)","asset":"DXY/FX","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_222","now":{"img":"now_222","label":"DXY (Yahoo Finance)","postClose":"100,2","postDate":"21 Nov 25","last":"106,3","lastDate":"23 Des 26","chg":6.09,"hi":"106,7","lo":"95,55","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"258","group":"more","title":"VIX (12h) - VIX membentuk pola dasar membulat","wib":"2025-10-29T08:32","wibLabel":"29 Okt 2025, 08:32 WIB","analisa":"Posting hanya bertuliskan \"VIX\". Chart 12 jam VIX menampilkan pola dasar membulat (rounding bottom) yang digambar dengan kurva putih dari sekitar Maret/April hingga Oktober 2025, garis horizontal leher di sekitar 19,47, dan lonjakan VIX yang menembus garis itu di sisi kanan. MA Ribbon 20/50/100/200 juga ditampilkan.","details":[["Data","VIX 16,10 (+0,30, +1,90%); garis horizontal 19,47; MA Ribbon (EMA 20, SMA 50, SMA 100, SMA 200)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/1983346074820718657","orig":"VIX","asset":"Lainnya","tf":"Lainnya","bias":"Bullish","status":"kena target","img":"orig_258","now":{"img":"now_258","label":"VIX (Yahoo Finance)","postClose":"16,92","postDate":"29 Okt 25","last":"17,27","lastDate":"23 Des 26","chg":2.07,"hi":"40,03","lo":"13,38","events":[],"offchart":[],"note":"Garis leher dasar membulat (~19,47) sudah ditembus ke atas."},"levels":[{"v":"19,47","label":"Garis leher ~19,47","role":"R"}]},{"num":"259","group":"more","title":"USD/JPY (1W) - hidden bearish divergence pada pasangan mata uang","wib":"2025-10-28T22:48","wibLabel":"28 Okt 2025, 22:48 WIB","analisa":"Menurutnya sebaiknya memperhatikan pasangan mata uang, terutama yang berdampak besar pada aset berisiko. Chart mingguan USD/JPY menunjukkan harga membentuk lower high setelah \"6100 Top on S&P\", sementara oscillator membentuk higher high, yaitu hidden bearish divergence. Ada inset skema hidden bearish divergence.","details":[["Data","USD/JPY 151,90 (-0,64%); garis horizontal 154,80; 6100 Top on S&P; oscillator sekitar 64."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1983199272599441610","orig":"One would be wise to pay attention to currency pairs, especially those that have a meaningful impact on risk assets. 😉 \n\nUSD/JPY Weekly","asset":"DXY/FX","tf":"Mingguan","bias":"Bearish","status":"invalidasi","img":"orig_259","now":{"img":"now_259","label":"USD/JPY (Yahoo Finance)","postClose":"152,7","postDate":"28 Okt 25","last":"161,8","lastDate":"23 Des 26","chg":5.94,"hi":"164,0","lo":"151,5","events":[],"offchart":[],"note":"Garis 154,80 ditembus ke atas setelah posting, membatalkan hidden bearish divergence."},"levels":[{"v":"154,8","label":"Garis 154,80","role":"R"}]}];

const ASSETS = ["DXY/FX", "Lainnya", "Obligasi/yield"];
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
    <Page title="Makro, obligasi, dollar & lainnya bagian 2 | @JTheretohelp1" summary="Chart dollar, obligasi, yield, dan indeks lain tambahan dari @JTheretohelp1 (postingan 135–263), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN TAMBAHAN 135–263 · OKT 2025 – JUN 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Makro, obligasi, dollar & lainnya (bagian 2: postingan tambahan)</div>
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
