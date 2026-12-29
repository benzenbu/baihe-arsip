import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_136":{"s":"kripto2_orig","x":0.017537,"y":0.0,"w":0.214341,"h":0.499512,"ar":0.53711},"orig_146":{"s":"kripto2_orig","x":0.250195,"y":0.16878,"w":0.249415,"h":0.161951,"ar":1.92771},"orig_190":{"s":"kripto2_orig","x":0.50039,"y":0.177561,"w":0.249415,"h":0.14439,"ar":2.16216},"orig_199":{"s":"kripto2_orig","x":0.764614,"y":0.0,"w":0.220966,"h":0.499512,"ar":0.55371},"orig_204":{"s":"kripto2_orig","x":0.01403,"y":0.500488,"w":0.221356,"h":0.499512,"ar":0.55469},"orig_218":{"s":"kripto2_orig","x":0.250195,"y":0.682439,"w":0.249415,"h":0.13561,"ar":2.30216},"orig_224":{"s":"kripto2_orig","x":0.50039,"y":0.682439,"w":0.249415,"h":0.13561,"ar":2.30216},"thumb_136":{"s":"kripto2_th","x":0.01737,"y":0.0,"w":0.2134,"h":0.498442,"ar":0.5375},"thumb_146":{"s":"kripto2_th","x":0.25062,"y":0.168224,"w":0.248139,"h":0.161994,"ar":1.92308},"thumb_190":{"s":"kripto2_th","x":0.501241,"y":0.17757,"w":0.248139,"h":0.143302,"ar":2.17391},"thumb_199":{"s":"kripto2_th","x":0.765509,"y":0.0,"w":0.219603,"h":0.498442,"ar":0.55312},"thumb_204":{"s":"kripto2_th","x":0.013648,"y":0.501558,"w":0.220844,"h":0.498442,"ar":0.55625},"thumb_218":{"s":"kripto2_th","x":0.25062,"y":0.682243,"w":0.248139,"h":0.135514,"ar":2.29885},"thumb_224":{"s":"kripto2_th","x":0.501241,"y":0.682243,"w":0.248139,"h":0.135514,"ar":2.29885},"now_136":{"s":"kripto2_now","x":0.0,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_190":{"s":"kripto2_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_199":{"s":"kripto2_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_204":{"s":"kripto2_now","x":0.0,"y":0.500654,"w":0.249707,"h":0.499346,"ar":1.67277},"now_218":{"s":"kripto2_now","x":0.250098,"y":0.500654,"w":0.249707,"h":0.499346,"ar":1.67277},"now_224":{"s":"kripto2_now","x":0.500195,"y":0.500654,"w":0.249707,"h":0.499346,"ar":1.67277},"orig_234":{"s":"kripto2b_orig","x":0.0,"y":0.266324,"w":0.249415,"h":0.218635,"ar":2.14765},"orig_239":{"s":"kripto2b_orig","x":0.263055,"y":0.0,"w":0.223694,"h":0.751284,"ar":0.56055},"orig_247":{"s":"kripto2b_orig","x":0.50039,"y":0.244314,"w":0.249415,"h":0.261922,"ar":1.79272},"orig_254":{"s":"kripto2b_orig","x":0.750585,"y":0.294204,"w":0.249415,"h":0.162876,"ar":2.88288},"orig_255":{"s":"kripto2b_orig","x":0.0,"y":0.752751,"w":0.249415,"h":0.247249,"ar":1.89911},"thumb_234":{"s":"kripto2b_th","x":0.0,"y":0.264637,"w":0.248139,"h":0.217799,"ar":2.15054},"thumb_239":{"s":"kripto2b_th","x":0.263027,"y":0.0,"w":0.222084,"h":0.749415,"ar":0.55937},"thumb_247":{"s":"kripto2b_th","x":0.501241,"y":0.24356,"w":0.248139,"h":0.259953,"ar":1.8018},"thumb_254":{"s":"kripto2b_th","x":0.751861,"y":0.29274,"w":0.248139,"h":0.161593,"ar":2.89855},"thumb_255":{"s":"kripto2b_th","x":0.0,"y":0.754098,"w":0.248139,"h":0.245902,"ar":1.90476},"now_234":{"s":"kripto2b_now","x":0.0,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_239":{"s":"kripto2b_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_247":{"s":"kripto2b_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_254":{"s":"kripto2b_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_255":{"s":"kripto2b_now","x":0.0,"y":0.500654,"w":0.249707,"h":0.499346,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "kripto2_now": "../assets/bd15910e2fbacbdc960f9180.webp",
  "kripto2_orig": "../assets/06403a902022a0c7c28d9d73.webp",
  "kripto2_th": "../assets/1abc85ef48b3a81cceb952b8.webp",
  "kripto2b_now": "../assets/5858455659d139cbad804921.webp",
  "kripto2b_orig": "../assets/ae5b736ac799edd71dc1f3b2.webp",
  "kripto2b_th": "../assets/d40a1ad59171a566b3c82ced.webp",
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
const DATA: Card[] = [{"num":"136","group":"more","title":"Total Crypto Market Cap / TOTAL (1W) - low 2022 tercapai tepat di area target","wib":"2026-11-17T02:45","wibLabel":"17 Nov 2026, 02:45 WIB","analisa":"Menurutnya pengukuran ini bekerja tepat di areanya: low 2022 tercapai sebelum dasar terbentuk. Ia punya roadmap TOTAL yang lebih detail di platformnya, tetapi membagikan chart ini untuk menunjukkan bahwa target puncak 2021 dan low 2022 tercapai.","details":[["Data","TOTAL 2,17 T (-0,89%); Fibonacci 1,618 (4,26 T), 1 (2,91 T), 0,786 (2,45 T), 0,618, 0,5 (1,82 T), 0,382 (1,50 T), 0,236, 0 (730,71 B); level yang ditandai 1,16 T, 910,82 B dan 739,86 B; target di area low 2022."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2122415861403357212","orig":"Here, it worked out to the precise area. I have a more detailed TOTAL roadmap that we use on our platform but just sharing this so you can see that 2022 low was hit before the low was established. Hope this helps. Sorry for it being a screen shot as I’m on a call. \n\n2021 top and 2022 low target 🎯","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_136","now":{"img":"now_136","label":"Total market cap kripto (CoinMarketCap)","postClose":"2.19T","postDate":"17 Nov 26","last":"1.75T","lastDate":"23 Des 26","chg":-20.09,"hi":"2.20T","lo":"1.60T","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"1.16T","label":"Level 1,16 T","role":"N"},{"v":"910.8B","label":"Level 910,82 B","role":"N"},{"v":"739.9B","label":"Level 739,86 B","role":"N"}]},{"num":"146","group":"more","title":"OTHERS / Crypto Total Market Cap Excluding Top 10 (1W) - perlu lewati Fib 0,382-0,5 untuk ekspansi","wib":"2026-10-07T01:07","wibLabel":"07 Okt 2026, 01:07 WIB","analisa":"Ia hanya memiliki koin berkapitalisasi besar, tetapi menyarankan mengikuti chart OTHERS sebagai penanda kelompok itu. Untuk ekspansi OTHERS, pelaku pasar sangat perlu melewati Fib 0,382-0,5, yang juga merupakan area gagalnya retrace siklus terakhir. Ada hidden bearish divergence pada RSI.","details":[["Data","OTHERS 248,04 B (+0,26%); Fibonacci kiri 1 (497,44 B), 0,786 (441,92 B), 0,618 (397,23 B), 0,5 (366,81 B), 0,382 (336,97 B), 0 (236,17 B); kanan 1 (455,96 B), 0,786 (390,46 B), 0,618 (345,80 B), 0,382 (266,81 B), 0,236 (227,56 B); garis merah horizontal sekitar 180 B."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2107533306883342774","orig":"@alexapopa111 To be honest, I only own the larger cap coins. That said, I'd follow the OTHERS chart as its the tell for that sub group. For expansion on OTHERS, market participants desperately need to get over the .382 - .5 Fib. This is consequently where the last cycle retrace failed.","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Netral","status":"tidak tersedia","img":"orig_146","now":null,"levels":[{"v":"336970000000.0","label":"Fib 0,382 ~337 B","role":"R"},{"v":"366810000000.0","label":"Fib 0,5 ~367 B","role":"R"},{"v":"180000000000.0","label":"Garis merah ~180 B","role":"S"}]},{"num":"190","group":"more","title":"Litecoin (2W) - struktur lemah, mungkin pantul di sekitar $51","wib":"2026-02-01T01:52","wibLabel":"01 Feb 2026, 01:52 WIB","analisa":"Litecoin membentuk pola A-B-C dan sudah jatuh di bawah sebagian besar level Fib. Mungkin ada pantulan di sekitar $51 berdasarkan pengukuran ekstensi Fib. Secara struktur tampilannya kurang bagus, dan target $30 dari Northstar bisa saja tepat.","details":[["Data","LTC 57,77 (-11,64%); Fib 0 = 135,90; 0,236 = 115,96; 0,382 = 103,63; 0,5 = 93,66; 0,618 = 83,69; 0,786 = 69,50; 1 = 51,42; ekstensi 1 = 51,42 ditandai target."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2017672446606815638","orig":"@NorthstarCharts 😬 \n\nFwiw, maybe a bounce around $51 based off the fib based extension measurement. But suffice it to say, it’s not a great look for Litecoin (structurally speaking), \n\nYour $30 call might just be on target! 🎯 \n\nHope all is well across the pond, NS! 😊","asset":"ETH/kripto lain","tf":"Lainnya","bias":"Bearish","status":"kena target","img":"orig_190","now":{"img":"now_190","label":"LTC/USD (Yahoo Finance)","postClose":"58,48","postDate":"1 Feb 26","last":"41,97","lastDate":"23 Des 26","chg":-28.24,"hi":"74,91","lo":"31,29","events":[{"what":"target","level":"Target pantulan ~51,42","hit":"5 Feb 26","dir":"turun","weekly":false},{"what":"target","level":"Target $30 (dari Northstar)","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":"Pantulan mungkin di sekitar $51 (ekstensi Fib 51,42); target $30 dari Northstar bisa tepat."},"levels":[{"v":"51,42","label":"Target pantulan ~51,42","role":"S"}]},{"num":"199","group":"more","title":"Ethereum (1W) - terjepit support dan resistance","wib":"2026-01-19T10:02","wibLabel":"19 Jan 2026, 10:02 WIB","analisa":"ETH terjepit antara resistance (panah merah) dan support (panah hijau). Jika support jebol, ETH bisa anjlok ke 200MA (garis merah); jika resistance ditembus, masih ada peluang. Menurutnya seluruh kripto terlihat mencurigakan saat ini. RSI mingguan di bawah 50 dan stochastic mulai naik.","details":[["Data","ETH 3.204,79 (-2,38%); 200MA (garis merah) sekitar 2.450."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2013084667646214196","orig":"@jagsons8 Resistance = Red Arrow \nSupport = Green Arrow\n\nBreak the support, ETH takes a nose dive to the 200MA (red line) \n\nBreaks the resistance, it has a chance. \n\nFrankly, all of crypto looks suspicious at the moment","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_199","now":{"img":"now_199","label":"ETH/USD (Yahoo Finance)","postClose":"3.186,6","postDate":"19 Jan 26","last":"1.526,3","lastDate":"23 Des 26","chg":-52.1,"hi":"3.197,4","lo":"1.245,5","events":[{"what":"target","level":"200MA ~2.450","hit":"31 Jan 26","dir":"turun","weekly":false}],"offchart":[],"note":"Jika support jebol, ETH bisa anjlok ke 200MA (~2.450)."},"levels":[{"v":"2.450,0","label":"200MA ~2.450","role":"S"}]},{"num":"204","group":"more","title":"Ethereum (Monthly) - Bear cross LMACD bulanan selalu jadi puncak","wib":"2026-01-04T00:24","wibLabel":"04 Jan 2026, 00:24 WIB","analisa":"Sarankan memakai oscillator bulanan dan jangan mendengarkan \"moon boys\". Bear cross LMACD bulanan tidak boleh dianggap main-main. Chart menunjukkan bear cross bulanan pada Des 2021 diikuti penurunan -77% dan bear cross Jan 2025 diikuti -60%, dengan bear cross baru yang mulai terbentuk di kanan chart. Oscillator di panel tengah juga menukik turun.","details":[["Data","Last 3.105,61; penurunan setelah bear cross sebelumnya -77% dan -60%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2007503432266240332","orig":"@MaxCrypto Sure. Use your monthly oscillators and quit listening to moon boys who have shilled for over a year losing their followers BIG MONEY. \n\nDon’t play around with Monthly LMACD Bear crosses.","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_204","now":{"img":"now_204","label":"ETH/USD (Yahoo Finance)","postClose":"3.140,7","postDate":"4 Jan 26","last":"1.526,3","lastDate":"23 Des 26","chg":-51.4,"hi":"3.397,9","lo":"1.245,5","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"218","group":"more","title":"Total Crypto Market Cap (Monthly) - Tertahan di Fib 1.618, MACD bear cross","wib":"2025-12-01T08:54","wibLabel":"01 Des 2025, 08:54 WIB","analisa":"Monthly MACD bear cross tidak boleh dianggap main-main, ditambah harga tertahan di ekstensi Fibonacci 1,618 yang penting. Chart menandai dua MACD bear cross, Fib diambil dari 21' Top ke 22' low.","details":[["Data","Last 2,93T; Fib 1,618 (4,28T); 1 (2,92T); 0,786 (2,45T); 0,618 (2,08T); 0,5 (1,82T); 0,382 (1,56T); 0,236 (1,24T)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1995310478092804285","orig":"@elliotrades They should’ve be since it’s not happening. \n\nMonthly MACD Bear cross aren’t something that you play around with. Add to that you got stuffed at a key 1.618 Fibonacci Extension.","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_218","now":{"img":"now_218","label":"Total market cap kripto (CoinMarketCap)","postClose":"3.07T","postDate":"1 Des 25","last":"1.75T","lastDate":"23 Des 26","chg":-42.9,"hi":"3.28T","lo":"1.60T","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"4.28T","label":"Fib 1,618 4,28 T","role":"R"}]},{"num":"224","group":"more","title":"Ethereum (Monthly) - Breakdown dari tren setelah expanded flat top di Fib 1.272","wib":"2025-11-14T01:22","wibLabel":"14 Nov 2025, 01:22 WIB","analisa":"Ethereum sedang breakdown dari garis tren setelah textbook expanded flat top di Fib 1,272. Ini terjadi bersamaan dengan oscillator yang berbalik turun di semua timeframe.","details":[["Data","Last 3.234,56; Fib 1,272 (4.875,65); 1 (4.126,82); 0,786 (3.537,68); 0,618 (3.075,17); 0,5 (2.750,31); 0,382 (2.425,45); 0,236 (2.023,51); 0 (1.373,80)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1989036050811887701","orig":"@HenrikZeberg Ethereum is literally breaking down from trend after a text book Expanded flat top at the 1.272 Fib. \n\nThis is all happening with oscillators rolling over on ALL time frames. \n\nPlease be careful with what you say to your audience. \n\nFew people do real TA anymore. Oh well. \n🙄","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_224","now":{"img":"now_224","label":"ETH/USD (Yahoo Finance)","postClose":"3.103,8","postDate":"14 Nov 25","last":"1.526,3","lastDate":"23 Des 26","chg":-50.83,"hi":"3.446,6","lo":"1.245,5","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"234","group":"more","title":"Ethereum (1M) - target Fibonacci A-B-C dan bear cross Stoch/RSI bulanan","wib":"2026-12-03T09:59","wibLabel":"3 Des 2026, 09:59 WIB","analisa":"Balasan kepada @CelalKucuker dan @ethereum. Ia merangkum: A->B->C = target Fibonacci, dan Stoch/RSI (Monthly) = bear cross. Ia menyarankan berhati-hati karena target lawan bicaranya di ETH ada di bawah. Chart bulanan menandai titik A, B, C dengan zona target merah, serta panel Stoch/RSI dengan lingkaran di titik-titik yang bertepatan dengan tanggal 01 Mar '24, 01 Jan '25, 01 Oct '25, dan 01 Nov '26.","details":[["Data","ETH 1.660,40 (+0,82%); Fibonacci 0 (2.813,71), 0,382 (1.776,84), 0,5 (1.541,64), 0,618 (1.327,87), 0,786 (1.092,75), 1 (844,66); tanggal siklus 01 Mar '24, 01 Jan '25, 01 Oct '25, 01 Nov '26."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2128323210941010301","orig":"@CelalKucuker @ethereum • A->B->C = Fibonacci Target \n• Stoch/RSI (Monthly) = Bear Cross\n\nBe careful \n\nYour target on ETH is below 🎯","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Bearish","status":"kena target","img":"orig_234","now":{"img":"now_234","label":"ETH/USD (Yahoo Finance)","postClose":"1.611","postDate":"3 Des 26","last":"1.520","lastDate":"23 Des 26","chg":-5.65,"hi":"1.624","lo":"1.246","events":[],"offchart":[],"note":"Zona target Fibonacci A-B-C: Fib 0,618 (1.327,87) sudah tersentuh setelah posting."},"levels":[{"v":"1.328","label":"Fib 0,618 1.327,87","role":"S"},{"v":"844,7","label":"Fib 1 844,66","role":"T"}]},{"num":"239","group":"more","title":"XRP (3M, MACD) - MACD kuartalan, XRP akan jauh lebih rendah","wib":"2026-11-20T09:30","wibLabel":"20 Nov 2026, 09:30 WIB","analisa":"Balasan kepada @Cryptollica. Ia menyajikan MACD KUARTALAN dan menyarankan untuk mempelajarinya agar terhindar dari banyak sakit hati. Menurutnya XRP akan JAUH lebih rendah. Chart hanya menampilkan panel MACD kuartalan: garis MACD sudah turun tajam dari puncak 2025 dan histogram baru saja berubah merah di bawah nol.","details":[["Data","Panel MACD kuartalan XRP; garis MACD turun dari sekitar 0,47 ke sekitar 0,28; histogram merah sekitar -0,04."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2123604958784229714","orig":"@Cryptollica This is a QUARTERLY MACD. Study it, and you will save yourself a lot of heartache. \n\nXRP is going MUCH lower","asset":"ETH/kripto lain","tf":"Kuartalan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_239","now":{"img":"now_239","label":"XRP/USD (Yahoo Finance)","postClose":"0,910","postDate":"20 Nov 26","last":"0,772","lastDate":"23 Des 26","chg":-15.18,"hi":"1,02","lo":"0,684","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"247","group":"more","title":"Ondo (1W) - MACD bear cross mingguan dengan retrace 0,618 ke gelombang 4 ABC","wib":"2026-11-13T12:13","wibLabel":"13 Nov 2026, 12:13 WIB","analisa":"Balasan kepada @DrProfitCrypto. Menurutnya orang yang mengikuti call akun itu akan kembali dirugikan. Ini bukan troll, melainkan peringatan bagi siapa pun yang mengikuti pihak yang tidak memakai TA sungguhan. Ada MACD bear cross mingguan dengan retrace 0,618 yang textbook ke gelombang 4 ABC, sementara harga berada di bawah semua MA kunci. Chart mingguan Ondo menandai gelombang (1)(2)(3), garis tren turun merah, level Fibonacci, dan panel MACD dengan lingkaran \"Weekly MACD Bear Cross\".","details":[["Data","Ondo 0,33296 (-0,01973, -5,59%); Fibonacci 1 (1,16732), 0,786 (0,80263), 0,618 (0,59815), 0,5 (0,48653), 0,382 (0,39574), 0,236 (0,30650), 0 (0,20278)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2121109246838522049","orig":"@DrProfitCrypto You are going to once again hurt people following your calls. This isn’t a troll; it’s a warning to anyone following those who aren’t using real TA. There is a weekly MACD bear cross with a textbook .618 into an ABC 4th wave retrace as price is under all key MAs.","asset":"ETH/kripto lain","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_247","now":{"img":"now_247","label":"ONDO/USD (Yahoo Finance)","postClose":"0,338","postDate":"13 Nov 26","last":"0,156","lastDate":"23 Des 26","chg":-53.8,"hi":"0,340","lo":"0,141","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"254","group":"more","title":"Monero / XMR (1M) - Monero hanya 15% di bawah all-time high saat koin lain tertekan","wib":"2026-10-30T12:17","wibLabel":"30 Okt 2026, 12:17 WIB","analisa":"Menurutnya Monero termasuk sedikit kripto yang tetap setia pada akarnya karena fitur privasinya yang unik. Sementara sebagian besar koin, termasuk Bitcoin, tertekan, Monero hanya 15% di bawah all-time high-nya. Chart bulanan XMRUSD menampilkan harga dengan moving average dan panel oscillator Stochastic/RSI di bawah.","details":[["Data","XMR sekitar 595,89 (+7,40% 1 bulan); 15% di bawah all-time high menurut teks; label Buy/Sell di chart."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2116036756273316299","orig":"$XMR\n\nMonero is one of a small group of cryptocurrencies that remain true to their roots, due to its unique privacy features.\n\nNotably, while most coins—including Bitcoin—have been throttled, Monero is just 15% below its all-time high.","asset":"ETH/kripto lain","tf":"Bulanan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_254","now":{"img":"now_254","label":"XMR/USD (Yahoo Finance)","postClose":"587,2","postDate":"30 Okt 26","last":"354,7","lastDate":"23 Des 26","chg":-39.59,"hi":"646,5","lo":"240,4","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"255","group":"more","title":"Total Crypto Market Cap excl. BTC & ETH / TOTAL3 (2W) - resistance bertahan tepat di swing high pivotal","wib":"2026-10-30T04:05","wibLabel":"30 Okt 2026, 04:05 WIB","analisa":"Soal TOTAL3, ia baru saja merealisasikan keuntungan setelah analisa detail yang ia bagikan secara publik tiga minggu lalu saat pasar mencapai level pivotal. Seperti yang diamati, resistance bertahan sesuai antisipasi, dan itu adalah swing high pivotal yang PRESISI. Chart 2 minggu berjudul \"TOTAL3 2-WEEK\" menampilkan pola \"Complex Irregular Head & Shoulder\" dengan LS, LS2, Head, RS, RS2, neckline, breakdown, \"Backtest to Broken Neckline\" di sekitar RS2 yang dilingkari, target Fibonacci 1,618, dan inset skema complex H&S.","details":[["Data","TOTAL3 842,57 B (-2,65%); Head = Precise 1,618 Fibonacci Target with 5-wave Impulse to Target (Called to the week by 7th Key Financial); Fibonacci 1,618 (1,2T), 1 (934,52 B), 0,786 (821,28 B), 0,618 (745,22 B), 0,5 (692,65 B), 0,382 (639,99 B), 0,236 (575,91 B), 0 (467,82 B); backtest neckline 0,786 (981,18 B), 0,618 (850,97 B), 0,5 (796,14 B)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2115912880227000629","orig":"TOTAL3 \n\nRegarding TOTAL3, I have recently realized gains following the detailed analysis I shared publicly three weeks ago when the market reached a pivotal level. As observed, the resistance held as anticipated. For what it is worth, it was the PRECISE pivotal swing high!\n\nIf you would like to what happens next and prospective updates, please refer to the instructions provided at the bottom of the attached post.\n\nHave a Terrific Thursday! 😊","asset":"ETH/kripto lain","tf":"Lainnya","bias":"Bearish","status":"masih berjalan","img":"orig_255","now":{"img":"now_255","label":"TOTAL3, market cap kripto tanpa BTC & ETH (CoinMarketCap)","postClose":"773 B","postDate":"30 Okt 26","last":"584 B","lastDate":"22 Des 26","chg":-24.37,"hi":"781 B","lo":"567 B","events":[],"offchart":[],"note":"Target H&S sekitar 389 B belum tercapai."},"levels":[{"v":"389 B","label":"Target H&S 389,46 B","role":"T"}]}];

const ASSETS = ["ETH/kripto lain"];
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
    <Page title="Kripto lainnya bagian 2 | @JTheretohelp1" summary="Chart Ethereum, total market cap kripto, Litecoin, dan kripto lain dari @JTheretohelp1 (postingan 135–263), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN TAMBAHAN 135–263 · NOV 2025 – DES 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Kripto lainnya (bagian 2: postingan tambahan)</div>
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
