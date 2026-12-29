import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_390":{"s":"logam3_orig","x":0.0,"y":0.109565,"w":0.249415,"h":0.077681,"ar":2.38806},"orig_281":{"s":"logam3_orig","x":0.258379,"y":0.0,"w":0.233048,"h":0.296812,"ar":0.58398},"orig_289":{"s":"logam3_orig","x":0.50039,"y":0.045217,"w":0.249415,"h":0.206377,"ar":0.89888},"orig_290":{"s":"logam3_orig","x":0.750585,"y":0.09913,"w":0.249415,"h":0.098551,"ar":1.88235},"orig_299":{"s":"logam3_orig","x":0.0,"y":0.386667,"w":0.249415,"h":0.118261,"ar":1.56863},"orig_302":{"s":"logam3_orig","x":0.250195,"y":0.40058,"w":0.249415,"h":0.090435,"ar":2.05128},"orig_316":{"s":"logam3_orig","x":0.517927,"y":0.297391,"w":0.214341,"h":0.296812,"ar":0.53711},"orig_324":{"s":"logam3_orig","x":0.750585,"y":0.408696,"w":0.249415,"h":0.074203,"ar":2.5},"orig_325":{"s":"logam3_orig","x":0.0,"y":0.685797,"w":0.249415,"h":0.114783,"ar":1.61616},"orig_351":{"s":"logam3_orig","x":0.267342,"y":0.594783,"w":0.214731,"h":0.296812,"ar":0.53809},"orig_352":{"s":"logam3_orig","x":0.50039,"y":0.70029,"w":0.249415,"h":0.085797,"ar":2.16216},"orig_364":{"s":"logam3_orig","x":0.763835,"y":0.594783,"w":0.222525,"h":0.296812,"ar":0.55762},"orig_378":{"s":"logam3_orig","x":0.0,"y":0.905507,"w":0.249415,"h":0.08087,"ar":2.29391},"orig_382":{"s":"logam3_orig","x":0.250195,"y":0.895072,"w":0.249415,"h":0.101739,"ar":1.82336},"orig_388":{"s":"logam3_orig","x":0.50039,"y":0.892174,"w":0.249415,"h":0.107826,"ar":1.72043},"thumb_390":{"s":"logam3_th","x":0.0,"y":0.109057,"w":0.248139,"h":0.077634,"ar":2.38095},"thumb_281":{"s":"logam3_th","x":0.258065,"y":0.0,"w":0.23201,"h":0.295749,"ar":0.58437},"thumb_289":{"s":"logam3_th","x":0.501241,"y":0.044362,"w":0.248139,"h":0.2061,"ar":0.89686},"thumb_290":{"s":"logam3_th","x":0.751861,"y":0.098891,"w":0.248139,"h":0.097967,"ar":1.88679},"thumb_299":{"s":"logam3_th","x":0.0,"y":0.386322,"w":0.248139,"h":0.118299,"ar":1.5625},"thumb_302":{"s":"logam3_th","x":0.25062,"y":0.400185,"w":0.248139,"h":0.090573,"ar":2.04082},"thumb_316":{"s":"logam3_th","x":0.51861,"y":0.297597,"w":0.2134,"h":0.295749,"ar":0.5375},"thumb_324":{"s":"logam3_th","x":0.751861,"y":0.408503,"w":0.248139,"h":0.073937,"ar":2.5},"thumb_325":{"s":"logam3_th","x":0.0,"y":0.685767,"w":0.248139,"h":0.114603,"ar":1.6129},"thumb_351":{"s":"logam3_th","x":0.26799,"y":0.595194,"w":0.2134,"h":0.295749,"ar":0.5375},"thumb_352":{"s":"logam3_th","x":0.501241,"y":0.700555,"w":0.248139,"h":0.085028,"ar":2.17391},"thumb_364":{"s":"logam3_th","x":0.765509,"y":0.595194,"w":0.220844,"h":0.295749,"ar":0.55625},"thumb_378":{"s":"logam3_th","x":0.0,"y":0.90573,"w":0.248139,"h":0.080407,"ar":2.29885},"thumb_382":{"s":"logam3_th","x":0.25062,"y":0.895564,"w":0.248139,"h":0.101664,"ar":1.81818},"thumb_388":{"s":"logam3_th","x":0.501241,"y":0.892791,"w":0.248139,"h":0.107209,"ar":1.72414},"now_390":{"s":"logam3_now","x":0.0,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_281":{"s":"logam3_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_289":{"s":"logam3_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_290":{"s":"logam3_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_299":{"s":"logam3_now","x":0.0,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_302":{"s":"logam3_now","x":0.250098,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_316":{"s":"logam3_now","x":0.500195,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_324":{"s":"logam3_now","x":0.750293,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_325":{"s":"logam3_now","x":0.0,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_351":{"s":"logam3_now","x":0.250098,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_352":{"s":"logam3_now","x":0.500195,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_364":{"s":"logam3_now","x":0.750293,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_378":{"s":"logam3_now","x":0.0,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_382":{"s":"logam3_now","x":0.250098,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_388":{"s":"logam3_now","x":0.500195,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "logam3_now": "../assets/b38c40524536f8440d5dadde.webp",
  "logam3_orig": "../assets/b9c4e9106e02901693fb2e73.webp",
  "logam3_th": "../assets/0cf4d966a11fdbc0d751b66f.webp",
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
const DATA: Card[] = [{"num":"390","group":"more","title":"WTI - Weekly - apakah falling wedge bullish baru-baru ini masih berlanjut; MA 100/200 mingguan bertahan, MA 50 mingguan jadi resistance","wib":"2026-12-23T22:45","wibLabel":"23 Des 2026, 22:45 WIB","analisa":"Ia bertanya apakah falling wedge bullish baru-baru ini masih punya tenaga, sambil merujuk postingan ZeroHedge soal data inventori minyak. Secara teknikal: MA 100/200 mingguan bertahan, MA 50 mingguan menjadi resistance, dan backtest ke wedge hampir selesai. Hilangnya MA 200 berarti bearish, sedangkan break MA 50 berarti bullish. Namun ia menambahkan bahwa apa pun hasilnya, jika harga break ke atas, itu akan menjadi gerakan besar terakhir sebelum minyak runtuh lebih rendah karena demand destruction masuk ke 2027, setidaknya menurut perkiraannya. Chart mingguan WTI (BlackBull Markets) menunjukkan falling wedge dengan garis putih menurun, puncak Shooting Star di 106,90, panah putih turun di area MA 50 mingguan, dan area support sekitar 70,94 di MA 100/200 mingguan.","details":[["Data","WTI 81,859/81,888 pada chart asli; 106,90/Shooting Star; level Fibonacci 97,73 (0,236), 91,90 (0,382), 87,19 (0,5), 82,47 (0,618), 75,77 (0,786), 67,22 (1); area support 70,94."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2135763660605632814","orig":"WTI - Weekly \n\nMakes one wonder if the recent bullish falling wedge has legs. (See attached post from ZH)\n\nTechnically Speaking:\n\n• Weekly 100/200 MA’s have held\n• Weekly 50MA = Resistance\n• Backtest to wedge near compete ✅ \n• Loss of 200MA = 🐻\n• Break of 50MA = 🐂 \n\nRegardless it it breaks up, this will be the last big move before the collapse of oil lower as demand destruction takes over into 2027. At least that is what I would expect. \n\nHave a wonderful Wednesday! 😊","asset":"Lainnya","tf":"Mingguan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_390","now":{"img":"now_390","label":"WTI Crude CL1! (Yahoo Finance)","postClose":"81,29","postDate":"23 Des 26","last":"81,19","lastDate":"24 Des 26","chg":-0.12,"hi":"81,43","lo":"80,52","events":[],"offchart":[],"note":"Postingan menyebut syarat bullish/bearish berupa break MA 50 atau hilangnya MA 200 mingguan, tanpa angka pasti."},"levels":[{"v":"106,9","label":"Puncak Shooting Star 106,90","role":"R"},{"v":"70,94","label":"Area support ~70,94 (MA 100/200 mingguan)","role":"S"}]},{"num":"281","group":"more","title":"S&P 500 vs Emas / SPX/GOLD (1M) - \"sekarang hargai dengan emas\": rasio SPX/Gold bulanan","wib":"2026-10-24T02:08","wibLabel":"24 Okt 2026, 02:08 WIB","analisa":"Balasan singkat kepada @KobeissiLetter: \"Now price it in gold.\" Chart bulanan rasio SPX/GOLD menunjukkan rasio di sekitar 1,91, mendekati level Fibonacci 0,5 (1,82) setelah turun dari area 2,6 pada 2022, dengan beberapa moving average dan garis tren putus-putus menurun dari puncak 2022.","details":[["Data","SPX/GOLD 1,91, +0,00 (+0,25%); Fibonacci 1 (5,56), 0,786 (3,45), 0,618 (2,37), 0,5 (1,82), 0,382 (1,40), 0,236 (1,01), 0 (0,60); SELL 1,91, BUY 1,91."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2113709052869886174","orig":"@KobeissiLetter Now price it in gold.","asset":"Rasio","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_281","now":{"img":"now_281","label":"Rasio S&P 500 / Gold, dihitung dari ^GSPC dan GC=F (Yahoo Finance)","postClose":"1,90","postDate":"23 Okt 26","last":"2,04","lastDate":"23 Des 26","chg":7.2,"hi":"2,10","lo":"1,77","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"1,82","label":"Fib 0,5 1,82","role":"N"}]},{"num":"289","group":"more","title":"Light Crude Oil / WTI (Daily) - uang bisa dicetak, tetapi minyak tidak; sinyal WTI mayoritas bullish","wib":"2026-10-13T02:44","wibLabel":"13 Okt 2026, 02:44 WIB","analisa":"Menurutnya pemerintah bisa mencetak uang, memengaruhi pasar dengan pernyataan, dan memberi banyak \"taco\", tetapi tidak bisa mencetak minyak atau produk olahannya. Ia menilai setup WTI bullish: garis DI+ di atas ADX (panel atas), stochastic naik (panel bawah), dan WTI di atas semua MA; MACD hampir bersilangan sehingga netral. Apa pun kebijakan moneter, intervensi, atau stimulus, prinsip ekonomi fundamental tetap berlaku. Chart harian menunjukkan WTI 93,57 di atas EMA(20) 91,99, MA(50) 89,18, dan MA(200) 80,28.","details":[["Data","WTI 93,57 (+1,72, +1,87%); Open 91,83, High 94,36, Low 89,61, Prev Close 91,85; EMA(20) 91,99; MA(50) 89,18; MA(200) 80,28; ADX(14) 17,10, +DI 22,76, -DI 14,51; MACD(12,26,9) -0,010, 0,378, -0,388; Full STO %K(14,3) %D(3) 54,22, 37,22."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2109731830744371213","orig":"You can print money, jawbone markets, and give more tacos than a Mexican restaurant on a Sunday buffet all you like. 🌮\n\nBut you can’t print oil or its refined products.\n\n• DI+ line over ADX (Top pane, Bullish)\n• Stochastic up (Bottom pane, Bullish)\n• WTI over all MAs (Bullish)\n• MACD close 🤏 (Middle pane, Neutral)\n\nRegardless of monetary policy, interventions, or stimulus, fundamental economic principles prevail.\n\nWTI, Daily (Source: 7th Key Financial)","asset":"Lainnya","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_289","now":{"img":"now_289","label":"WTI Crude CL1! (Yahoo Finance)","postClose":"94,14","postDate":"13 Okt 26","last":"80,86","lastDate":"24 Des 26","chg":-14.11,"hi":"110,5","lo":"75,57","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"290","group":"more","title":"Emas / Gold (1D) - bull jangka panjang, tetapi pasar opsi dan TA berteriak lebih rendah; rail sudah hilang","wib":"2026-10-07T22:26","wibLabel":"7 Okt 2026, 22:26 WIB","analisa":"Ia menegaskan tetap bullish emas jangka panjang, tetapi sejak puncak emas dan perak (disebut di X dan komunitas privatnya), pasar opsi dan TA berteriak lebih rendah sementara kerumunan meneriakkan \"lebih tinggi\". Praktik terbaik menurutnya: saat sentimen serakah tetapi chart... (teks terpotong). Chart harian emas menunjukkan pola A-B-C dengan gelombang Elliott i-v, April 17th Swing High, C (B), June 30th Swing Low, dan garis merah menurun dari C. Catatan \"Bulls do NOT want to lose this rail. They just lost this rail!!\" di sekitar 3.900, serta garis merah horizontal \"Point of Control Below June 30th Low, Also equated to Fib Measurement\" di sekitar 3.291.","details":[["Data","Gold O4.285,100 H4.286,200 L4.135,850 C4.150,381, -133,749 (-3,12%); Fibonacci 1 (4.900,603), 0,786 (4.678,432), 0,618 (4.511,098), 0,5 (4.397,157), 0,382 (4.286,094), 0,236 (4.152,582), 0 (3.945,431); level bawah 0,618 (3.79...) dan 0,786 (3.57...); garis Point of Control 3.291,445."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2107855041704927663","orig":"Gold\n\nAgain, I’m a long-term bull on gold, but as we’ve said since the top in gold and silver (called here on X and in my private community), the options market and TA were screaming lower while the crowd chanted “Higher.”\n\nBest practice: When sentiment is greedy but the chart and options market say “sell,” follow the latter.\n\nPrior chart, with a correction commentary: While my ABC is correct, my sub-waves on wave A are misplaced (my apologies). That said, the C-Wave target is still in play, especially with a risk off event in the general market.","asset":"Emas/perak/miner","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_290","now":{"img":"now_290","label":"Gold GC1! (Yahoo Finance)","postClose":"4.141","postDate":"7 Okt 26","last":"3.672","lastDate":"24 Des 26","chg":-11.31,"hi":"4.242","lo":"3.425","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"3.291","label":"Point of Control ~3.291","role":"S"}]},{"num":"299","group":"more","title":"WTI Crude Oil Continuous (30M) - bukti peringatan interim top, harga turun lebih dari 7% dalam sepekan","wib":"2026-09-26T03:02","wibLabel":"26 Sep 2026, 03:02 WIB","analisa":"WTI futures turun lebih dari 7% dalam sepekan; ia menunjukkan \"receipt\" peringatan interim top-nya. Chart 30 menit Crude Oil Continuous menampilkan puncak sementara yang dilingkari hijau di sekitar 96 pada 24/9, tepat di garis putus-putus oranye resistance sekitar 95,5, lalu panah merah putus-putus turun ke sekitar 92,25.","details":[["Data","CL 92,25 (-2,49%); level putus-putus ~95,5; puncak ~102 pada 16/9."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2103575915691397256","orig":"WTI futures down over 7% on the week...\n\nIt’s not like I didn’t warn those trading em’. \n\nHere my receipt of the interim top  attached. 🧾","asset":"Lainnya","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_299","now":{"img":"now_299","label":"WTI Crude CL1! (Yahoo Finance)","postClose":"92,41","postDate":"25 Sep 26","last":"80,86","lastDate":"24 Des 26","chg":-12.5,"hi":"110,5","lo":"75,57","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"302","group":"more","title":"Emas / Gold (1D) - tertahan di Fib 0,786, skenario risk-off dan dollar menguat bisa membawa emas ke 3.300","wib":"2026-09-23T23:22","wibLabel":"23 Sep 2026, 23:22 WIB","analisa":"Balasan kepada @forexstophunter dan @tradingview. Ia menyebut dirinya bull besar emas jangka panjang, tetapi jika terjadi skenario risk-off sungguhan dan dollar terus menguat, pengukurannya membawa emas turun ke 3.300 dolar. Emas tertahan di Fib 0,786, yang menurutnya bisa menjadi retrace \"B-Wave\" potensial. Chart harian emas menunjukkan pola A-B-C dengan gelombang Elliott, April 17th Swing High, c (B), June 30th Swing Low, catatan \"Bulls do NOT want to lose this rail\", garis merah menurun menuju (C) di garis kuning 3.319,178, serta profil volume di kanan.","details":[["Data","Gold O4.359,660 H4.369,260 L4.277,430 C4.284,000, -75,500 (-1,73%); Fibonacci 1 (4.900,603), 0 (4.711,538), 0,786 (4.678,432), 0,618 (4.511,098), 0,5 (4.397,157), 0,382 (4.286,094), 0,236 (4.152,582), 0,236 (4.337,700), 0,382 (4.121,433), 0,5 (3.954,546), 0,618 (3.794,417), 0,786 (3.577,559), 1 (3.319,178); target teks 3.300."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2102795806684188980","orig":"Dale, I am a massive Bull on Gold long term, but if we get a real risk off scenario and that greenback keeps pumping, the measurement takes us down to 3300 bucks. We got stuffed at the .786 Fib, which would translate into that potential \"B-Wave\" retrace. \n\nHenceforth, The white A->B->C = Fib measurement on right (not with a background). Daily MA Support is sketchy at the moment. Hope all is well, Dale!","asset":"Emas/perak/miner","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_302","now":{"img":"now_302","label":"Gold GC1! (Yahoo Finance)","postClose":"4.318","postDate":"23 Sep 26","last":"3.672","lastDate":"24 Des 26","chg":-14.96,"hi":"4.352","lo":"3.425","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"3.319","label":"Garis kuning ~3.319","role":"S"}]},{"num":"316","group":"more","title":"Natural Gas (Spot) (1D) - area Fibonacci 0,618 dan 0,786 sebagai zona perhatian untuk long","wib":"2026-07-14T21:57","wibLabel":"14 Jul 2026, 21:57 WIB","analisa":"Balasan kepada @sentimentrader yang berterima kasih atas datanya dan bercanda bahwa itu mungkin membuatnya tergoda untuk mulai layering posisi long di sini. Menurutnya Fibonacci 0,618 dan 0,786 adalah area of interest. Chart harian menunjukkan harga gas alam 2,869 dengan retracement Fibonacci dari 0 (3,347) ke 1 (2,452); lingkaran hijau di 0,618 (2,794) dan lingkaran merah di 0,786 (2,643). Panel bawah oscillator turun ke nol dengan panah hijau ke kanan.","details":[["Data","Natural Gas 2,869 (-0,011, -0,38%); Fibonacci 0 (3,347), 0,5 (2,899), 0,618 (2,794), 0,786 (2,643), 1 (2,452); lingkaran hijau 0,618 dan merah 0,786."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2077044902303576320","orig":"@sentimentrader Many thanks for this, ST. You might be tempting me to layer into a long here, lol! \n\n.618 and .786 = areas of interest. \n\nHave a great Tuesday! 😊","asset":"Lainnya","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_316","now":{"img":"now_316","label":"Natural Gas (Yahoo Finance)","postClose":"2,90","postDate":"14 Jul 26","last":"3,14","lastDate":"24 Des 26","chg":8.2,"hi":"4,10","lo":"2,50","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"2,79","label":"Fib 0,618 2,794","role":"S"},{"v":"2,64","label":"Fib 0,786 2,643","role":"S"}]},{"num":"324","group":"more","title":"Silver / XAG (1M) - perak menguji titik breakout awal $48-$50 sebagai support sebelum naik lebih kuat","wib":"2026-06-24T20:50","wibLabel":"24 Jun 2026, 20:50 WIB","analisa":"Balasan: perak akan menguji titik breakout awal ($48-$50), mengukuhkannya sebagai support, lalu bergerak lebih kuat hingga akhir dekade. Menurutnya 7th Key sudah memanggil puncaknya, cukup dengan meletakkan parallel channel dari puncak bull terakhir ke dasar bear terakhir, dan gerakannya sempurna. Chart bulanan perak menunjukkan channel paralel sejak 2000; panah merah di puncak 2011 dan puncak 2026 di rail atas channel, panah hijau di dasar 2003 dan 2020 di rail bawah. Harga 59,10 sedang turun menuju garis horizontal \"Strutrural Support (Point of Original Breakout)\" di 49,58.","details":[["Data","Silver 59,1049 (-2,4413, -3,97%); Strutrural Support (Point of Original Breakout) 49,5825; level teks $48-$50."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2069780302990385414","orig":"@PeterLBrandt Test the original point of breakout ($48-$50), firm it up as support, then we get a more robust move into the end of the decade. \n\nFwiw, we called the top at 7th key. Wasn’t really that hard. Just lay over a parallel channel from last bull top to last bear bottoms. The move was","asset":"Emas/perak/miner","tf":"Bulanan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_324","now":{"img":"now_324","label":"Silver SI1! (Yahoo Finance)","postClose":"58,05","postDate":"24 Jun 26","last":"42,71","lastDate":"24 Des 26","chg":-26.43,"hi":"71,16","lo":"40,05","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"49,58","label":"Support titik breakout awal 49,58","role":"S"}]},{"num":"325","group":"more","title":"Silver Spot (1D) - perak di bawah SMA 50/100/200, MA harian yang dulu support kini jadi resistance","wib":"2026-06-24T20:30","wibLabel":"24 Jun 2026, 20:30 WIB","analisa":"Penguatan dollar menekan logam mulia; kompleksnya di level terendah tahun ini, perak berawalan \"5\" dan emas bertahan di level psikologis $4.000. Secara teknikal, MA harian yang dulu menjadi support kini akan bertindak sebagai resistance jangka pendek. Chart Silver Spot harian menunjukkan harga 58,81 di bawah SMA 200 (69,56), SMA 100 (76,27), dan SMA 50 (73,91).","details":[["Data","Silver 58,8139; high 121,6540 (29/1/26); SMA50 73,9143; SMA100 76,2728; SMA200 69,5560."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2069775102477009086","orig":"Dollar strength is having a negative impact on precious metals. The complex now trades at its lowest level of the year. \n\nSilver now has a “5” handle, & gold is resting precariously at the psychological $4,000 level. \n\nTechnically, both metals have some work to do as the daily MA’s that once held as support will now act as near term resistance.","asset":"Emas/perak/miner","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_325","now":{"img":"now_325","label":"Silver SI1! (Yahoo Finance)","postClose":"58,05","postDate":"24 Jun 26","last":"42,71","lastDate":"24 Des 26","chg":-26.43,"hi":"71,16","lo":"40,05","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"351","group":"more","title":"Nasdaq Composite/Gold (2M) - rasio IXIC/Gold kembali ke posisi titik oranye terakhir, MACD bear cross","wib":"2026-02-18T00:43","wibLabel":"18 Feb 2026, 00:43 WIB","analisa":"Balasan kepada @betmore23 dan @tradingview: \"You are now where the last orange dot on the left was…\". Chart 2 bulan rasio Nasdaq Composite terhadap emas menunjukkan rasio di 4,63, kembali ke garis Fibonacci 0,236 (sekitar 5,5) tempat titik oranye di kiri (sekitar 2002) berada setelah puncak dot-com; titik oranye kanan berada di posisi sekarang. Panel MACD menunjukkan bear cross, dengan panah merah menunjuk bear cross setelah puncak 2000 dan bear cross terbaru.","details":[["Data","IXIC/GOLD 4,63 (+0,16, +3,47%); Fibonacci 1 (18,05), 0,786 (14,45), 0,618 (11,63), 0,5 (9,64), 0,382 (7,66), 0,236 (~5,5), 0 (1,23); dua titik oranye di garis 0,236; MACD (close, 12, 26, 9)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2023815591069716820","orig":"@betmore23 @tradingview You are now where the last orange dot on the left was…","asset":"Rasio","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_351","now":{"img":"now_351","label":"Rasio Nasdaq Composite / Gold, dihitung dari ^IXIC dan GC=F (Yahoo Finance)","postClose":"4,54","postDate":"18 Feb 26","last":"6,92","lastDate":"23 Des 26","chg":52.28,"hi":"6,99","lo":"4,10","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"5,50","label":"Fib 0,236 ~5,5","role":"N"}]},{"num":"352","group":"more","title":"Dow Jones/Gold (3M) - head and shoulders rasio Dow terhadap emas, selamat datang di bear market 2026-2036","wib":"2026-02-18T00:06","wibLabel":"18 Feb 2026, 00:06 WIB","analisa":"Balasan kepada @WatcherGuru: \"Not in real terms.\" Menurutnya, jika dihitung dalam emas, dana 401K tidak lagi punya daya beli seperti 5 tahun lalu, dan pasar saham sudah berada dalam bear market jika dihitung dalam emas. Chart 3 bulan rasio DJI/Gold menunjukkan pola head and shoulders raksasa: bahu kiri (LS) 1965/1966, kepala (HEAD) 1999/2000, dan bahu kanan (RS) dengan label \"Failure at Golden Ratio\". Garis leher berada di sekitar 0,236 (9,34), dan garis tren hijau naik dari low 1970-an. Teks di chart: jika garis ini jebol, Dow yang dihitung dalam emas akan anjlok; \"Welcome to the Bear Market of 2026-2036\"; saat rasio ini kembali ke 1, saham akan berada di harga wajar.","details":[["Data","DJI/GOLD 10,18 (+0,36, +3,71%); Fibonacci 1 (44,85), 0,786 (28,90), 0,618 (20,47), 0,5 (16,07), 0,382 (12,61), 0,236 (9,34), 0 (5,75); garis horizontal 1,00; label LS, HEAD, RS, 1973, 2008, 2026, Golds Last Peak 2011, 1980 ATH Gold (Gold to Dow ratio = 1)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2023806195874594884","orig":"@WatcherGuru Not in real terms. \n\nPriced in gold those 401K’s don’t have the purchasing power they did from just 5 years ago. \n\nAdd to that the stock market has been in a Bear when priced in gold. \n\nBut hey, the illusion is nice. 😊","asset":"Rasio","tf":"Kuartalan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_352","now":{"img":"now_352","label":"Rasio Dow/Gold, dihitung dari ^DJI dan GC=F (Yahoo Finance)","postClose":"9,91","postDate":"18 Feb 26","last":"13,85","lastDate":"23 Des 26","chg":39.67,"hi":"14,71","lo":"8,83","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"9,34","label":"Garis leher Fib 0,236 9,34","role":"N"}]},{"num":"364","group":"more","title":"Gold/Bitcoin (2W) - emas mulai decouple dari Bitcoin sejak peringatan April 2024, double bottom rasio","wib":"2026-02-05T00:00","wibLabel":"5 Feb 2026, 00:00 WIB","analisa":"Ia mengingatkan bahwa pada April 2024 ia memperingatkan emas akan mulai decouple dari Bitcoin, dan menyebutnya call yang sangat tepat waktu. Menurutnya, jika berada di 7th Key, pembaca pasti sudah tahu, dan mungkin sudah saatnya mengikuti influencer untuk hiburan dan teknisi profesional untuk analisa sungguhan. Chart 2 minggu rasio Gold/Bitcoin menunjukkan double bottom di sekitar 0,028-0,03 pada akhir 2021 dan April 2024, lalu rasio naik ke sekitar 0,042-0,05. Panel RSI menunjukkan breakout dari garis tren turun dengan panah hijau ke atas, dan panel bawah menandai \"Bitcoin Topped\".","details":[["Data","GOLD/BITCOIN 0,04237 (+0,00007, +0,17%); double bottom ~0,028; garis vertikal 25 Oct '21 dan 08 Apr '24; RSI Breakout; BTCUSD 58.476."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2019093671564513597","orig":"Warned in April 24’ that gold was about to decouple from Bitcoin. Such a timely call! ☎️ \n\nIf you were at 7th🔑, you’d have known. \n\nMaybe it’s time to consider following influencers for entertainment & professional technicians for real analysis! 🧐","asset":"Rasio","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_364","now":{"img":"now_364","label":"Rasio Gold/BTC, dihitung dari GC=F dan BTC-USD (Yahoo Finance)","postClose":"0,078","postDate":"5 Feb 26","last":"0,077","lastDate":"24 Des 26","chg":-1.07,"hi":"0,091","lo":"0,048","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"378","group":"more","title":"Bitcoin/Gold (1M) - rasio BTC/Gold jebol di bawah primary support, \"Whoopsies\"","wib":"2025-12-21T03:03","wibLabel":"21 Des 2025, 03:03 WIB","analisa":"\"Bitcoin/Gold Ratio. Whoopsies… 😅\". Chart bulanan rasio Bitcoin terhadap emas menunjukkan double top 2021, lalu rasio naik dan memantul di garis \"Primary support\" oranye yang menanjak (panah hijau, dengan penurunan sebelumnya -83%, -72%, -77%). Kini rasio turun menembus garis support tersebut, dilingkari dengan label \"Whoops 😉\". Panel MACD bulanan sudah bear cross dan histogram merah.","details":[["Data","BTCUSD/GOLD 20 (+0,10%); label 2021 Double Top; Primary support; penurunan -83%, -72%, -77%; garis vertikal 01 May '18, 01 Sep '19, 01 Jan '22, 01 Mar '25, 01 Jul '25."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2002469816494629344","orig":"Bitcoin/Gold Ratio\n\nWhoopsies… 😅","asset":"Rasio","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_378","now":{"img":"now_378","label":"Rasio BTC/Gold, dihitung dari BTC-USD dan GC=F (Yahoo Finance)","postClose":"20,08","postDate":"19 Des 25","last":"12,96","lastDate":"24 Des 26","chg":-35.45,"hi":"21,76","lo":"10,98","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"382","group":"more","title":"Emas vs S&P 500 (Monthly spread) - jika garis putus-putus hijau jebol, aset kertas akan jatuh jika dinilai dengan uang riil","wib":"2025-11-28T03:28","wibLabel":"28 Nov 2025, 03:28 WIB","analisa":"Menurutnya, ketika garis putus-putus hijau jebol, emas akan mengungkap kenyataan pahit bahwa aset kertas akan segera jatuh jika dinilai dengan uang riil, dan ia bertanya \"Got Gold?!?!\". Chart \"Gold vs. S&P500 monthly spread closes: 2013-2025\" (sumber Michael Oliver) menunjukkan spread yang turun dari sekitar 85% pada 2013 ke kisaran 40-60%, dengan garis putus-putus hijau menurun di sekitar 60-64% dan titik terakhir dilingkari tepat di garis tersebut; panah merah menandai titik rendah sekitar 42% pada 2024.","details":[["Data","Spread bulanan Emas vs S&P 500, 2013-2025; garis putus-putus hijau menurun sekitar 64% ke 60%; lingkaran pada titik terakhir di sekitar 60%; panah merah pada titik rendah sekitar 42% (2024)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1994141270508491189","orig":"When the dashed green line breaks, Gold will reveal the harsh reality that paper assets are about to fall when valued in REAL money. \n\nGot Gold?!?!\n\n(Source: Michael Oliver)","asset":"Rasio","tf":"Bulanan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_382","now":{"img":"now_382","label":"Rasio Gold / S&P 500, dihitung dari GC=F dan ^GSPC (Yahoo Finance); chart asli berupa spread bulanan Emas vs S&P 500","postClose":"0,621","postDate":"28 Nov 25","last":"0,490","lastDate":"23 Des 26","chg":-21.06,"hi":"0,813","lo":"0,476","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"0,600","label":"Garis putus-putus hijau ~60%","role":"S"}]},{"num":"388","group":"more","title":"Bitcoin / Gold (ratio) - \"Classic Adam & Eve Top\": rasio BTC/Gold menguji neckline sekitar 25","wib":"2025-11-12T05:58","wibLabel":"12 Nov 2025, 05:58 WIB","analisa":"Menulis \"Bitcoin vs Gold - Classic Adam & Top.\" Chart rasio BTC/Gold menunjukkan pola Adam & Eve: puncak \"Adam\" yang tajam sekitar 40 pada Desember 2024, lalu puncak \"Eve\" yang membulat sekitar 36,7 pada Agustus 2025. Harga terakhir 24,8895 (lingkaran merah) berada tepat di neckline putus-putus oranye sekitar 25 setelah turun tajam dari sekitar 28,7 pada Oktober. Jika neckline jebol, pola ini mengindikasikan kelanjutan penurunan rasio.","details":[["Data","BTC/Gold 24,8895; neckline sekitar 25; puncak Adam sekitar 40 (Des 2024); puncak Eve sekitar 36,7 (Agu 2025); lembah antara puncak sekitar 25,3 (Apr 2025)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1988380826820895165","orig":"Bitcoin 🆚 Gold \n\nClassic Adam & Top.","asset":"Rasio","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_388","now":{"img":"now_388","label":"Rasio BTC/Gold, dihitung dari BTC-USD dan GC=F (Yahoo Finance)","postClose":"24,13","postDate":"12 Nov 25","last":"12,96","lastDate":"24 Des 26","chg":-46.28,"hi":"25,07","lo":"10,98","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"25,00","label":"Neckline ~25","role":"N"}]}];

const ASSETS = ["Emas/perak/miner", "Lainnya", "Rasio"];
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
    <Page title="Emas, perak, minyak & rasio bagian 3 | @JTheretohelp1" summary="Chart emas, perak, minyak, gas, dan rasio dari @JTheretohelp1 (postingan 264–390), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN 264–390 · NOV 2025 – DES 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Emas, perak, minyak & rasio bagian 3</div>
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
