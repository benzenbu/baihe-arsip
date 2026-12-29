import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_269":{"s":"indeks3_orig","x":0.0,"y":0.147908,"w":0.249415,"h":0.44228,"ar":1.04405},"orig_273":{"s":"indeks3_orig","x":0.250195,"y":0.147908,"w":0.249415,"h":0.44228,"ar":1.04405},"orig_296":{"s":"indeks3_orig","x":0.50039,"y":0.233766,"w":0.249415,"h":0.271284,"ar":1.70213},"orig_297":{"s":"indeks3_orig","x":0.768122,"y":0.0,"w":0.214341,"h":0.738817,"ar":0.53711},"orig_298":{"s":"indeks3_orig","x":0.0,"y":0.74026,"w":0.249415,"h":0.25974,"ar":1.77778},"orig_304":{"s":"indeks3_orig","x":0.250195,"y":0.762626,"w":0.249415,"h":0.215007,"ar":2.14765},"orig_305":{"s":"indeks3_orig","x":0.50039,"y":0.750361,"w":0.249415,"h":0.239538,"ar":1.92771},"thumb_269":{"s":"indeks3_th","x":0.0,"y":0.147465,"w":0.248139,"h":0.442396,"ar":1.04167},"thumb_273":{"s":"indeks3_th","x":0.25062,"y":0.147465,"w":0.248139,"h":0.442396,"ar":1.04167},"thumb_296":{"s":"indeks3_th","x":0.501241,"y":0.232719,"w":0.248139,"h":0.269585,"ar":1.7094},"thumb_297":{"s":"indeks3_th","x":0.769231,"y":0.0,"w":0.2134,"h":0.737327,"ar":0.5375},"thumb_298":{"s":"indeks3_th","x":0.0,"y":0.741935,"w":0.248139,"h":0.258065,"ar":1.78571},"thumb_304":{"s":"indeks3_th","x":0.25062,"y":0.762673,"w":0.248139,"h":0.214286,"ar":2.15054},"thumb_305":{"s":"indeks3_th","x":0.501241,"y":0.751152,"w":0.248139,"h":0.239631,"ar":1.92308},"now_269":{"s":"indeks3_now","x":0.0,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_273":{"s":"indeks3_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_296":{"s":"indeks3_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_297":{"s":"indeks3_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.499346,"ar":1.67277},"now_298":{"s":"indeks3_now","x":0.0,"y":0.500654,"w":0.249707,"h":0.499346,"ar":1.67277},"now_304":{"s":"indeks3_now","x":0.250098,"y":0.500654,"w":0.249707,"h":0.499346,"ar":1.67277},"now_305":{"s":"indeks3_now","x":0.500195,"y":0.500654,"w":0.249707,"h":0.499346,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "indeks3_now": "../assets/1e5c4a5a0a038177c96d8f0b.webp",
  "indeks3_orig": "../assets/3ce7f64dd429ca86d9679c8e.webp",
  "indeks3_th": "../assets/4d6d330ab130db07a99b97e8.jpg",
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
const DATA: Card[] = [{"num":"269","group":"more","title":"S&P 500 / SPX (Daily) - investor memantau MA 200 hari, tetapi pasar sedang membentuk puncak","wib":"2026-11-17T23:43","wibLabel":"17 Nov 2026, 23:43 WIB","analisa":"Menurutnya investor sedang memantau moving average 200 hari (garis merah kecil di chart) dengan penuh perhatian. Wall Street mungkin membingkai aktivitas terakhir sebagai dip yang layak dibeli, tetapi ia sudah berulang kali mencatat di X beberapa minggu terakhir bahwa pasar ini sedang membentuk puncak, dan menurutnya catatan pundit Wall Street dalam mengenali pembalikan besar jarang bisa diandalkan. Chart harian menunjukkan SPX turun dari area 7.800 dan sedang menguji MA(200) di sekitar 7.344, dengan MACD di bawah garis nol dan -DI jauh di atas +DI.","details":[["Data","SPX 7.324,04 (-92,55, -1,25%); Open 7.411,02, High 7.415,37, Low 7.288,34, Prev Close 7.416,59; EMA(20) 7.558,51; MA(50) 7.654,43; MA(200) 7.344,44; ADX(14) 17,00, +DI 19,90, -DI 37,17; MACD(12,26,9) -65,770, -47,906, -17,864."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2122732299137540525","orig":"S&P 500 \n\nInvestors are currently monitoring the 200-day moving average (the small red line in the chart below) with significant interest. While Wall Street may frame the recent activity as a dip to be bought, I have consistently noted on X over the past several weeks that this","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_269","now":{"img":"now_269","label":"S&P 500 (Yahoo Finance)","postClose":"7.341","postDate":"17 Nov 26","last":"7.378","lastDate":"23 Des 26","chg":0.52,"hi":"7.427","lo":"6.883","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"7.344","label":"MA 200 harian ~7.344","role":"S"}]},{"num":"273","group":"more","title":"S&P 500 / SPX (Daily) - pasar sedang berbalik turun dari puncak yang diidentifikasi berbulan-bulan lalu","wib":"2026-11-04T01:24","wibLabel":"4 Nov 2026, 01:24 WIB","analisa":"Menurutnya bounce dari EMA 20 mingguan mungkin terjadi, tetapi secara harian harga kehilangan cloud, MACD berbalik di bawah garis tengah, MA 20/50 bear cross, Di+ mendekati cross bearish terhadap ADX, dan resistance berada di MA 20/50 serta atas cloud Ichimoku. Meski ada rebound terakhir, bukti teknikal menunjukkan pasar berbalik turun dari puncak yang mereka identifikasi berbulan-bulan lalu, sehingga banyak investor salah posisi karena terus mengejar pasar yang terlalu mahal, terlalu berutang, dan terlalu terkonsentrasi. Chart harian menampilkan cloud Ichimoku dengan harga 7.588,21 di sekitar batas bawah cloud.","details":[["Data","SPX 7.588,21 (+46,81, +0,62%); Open 7.552,92, High 7.592,27, Low 7.545,39, Prev Close 7.541,40; EMA(20) 7.677,22; MA(50) 7.693,13; Ichimoku(9,26,52) 7.664,52, 7.676,15; ADX(14) 16,92, +DI 17,34, -DI 31,63; MACD(12,26,9) -26,284, -7,766, -18,517."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2117684344936620246","orig":"S&P (Technically Speaking)\n\n- While a bounce off of the weekly 20EMA is possible,\n- Daily is losing the Cloud\n- MACD is rolling below the Center Line\n- 20/50MA's are Bearishly Crossing \n- Di+ is nearing a bearish cross of the ADX (Top Pane)\n- Resistance = 20/50 MA's & top of Ichimoku Cloud\n\nDespite recent market rebounds, the technical evidence indicates that the market is rolling over from a peak we identified months ago. Consequently, many investors remain poorly positioned, as they continue to chase a market that is fundamentally overvalued, over-leveraged, and over-concentrated.\n\nSource:","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_273","now":{"img":"now_273","label":"S&P 500 (Yahoo Finance)","postClose":"7.689","postDate":"4 Nov 26","last":"7.378","lastDate":"23 Des 26","chg":-4.03,"hi":"7.681","lo":"6.883","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"296","group":"more","title":"S&P 500 Equal Weight vs SPY (intraday) - divergensi equal-weight dan market-weight, perhatikan semikonduktor dan Magnificent Seven","wib":"2026-10-03T03:14","wibLabel":"3 Okt 2026, 03:14 WIB","analisa":"Menurutnya pasar ditutup hijau, tetapi banyak arus berlawanan di bawah permukaan. Data tenaga kerja \"Goldilocks\" dan angka inflasi membantu menjaga saham tetap tinggi menjelang penutupan mingguan. Divergensi terlihat saat membandingkan kinerja equal-weight dengan market-weight: perdagangan AI praktis menjadi pasar secara keseluruhan, sementara sisanya tertinggal. Karena itu perhatian harus tertuju pada saham semikonduktor dan Magnificent Seven; begitu kelompok ini mencapai puncak, akan ada bukti teknikal untuk membuat call pasti atas S&P 500 dan Nasdaq, dan menurutnya kita mendekati titik itu. Chart membandingkan RSP (equal weight, merah) yang tren turun dengan SPY (hijau) yang tren naik sejak pertengahan September.","details":[["Data","Invesco S&P 500 Equal Weight ETF (RSP) 209,74001; State Street SPDR S&P 500 ETF Trust (SPY) 769,3049; garis tren putus-putus hijau naik pada SPY dan merah turun pada RSP; periode 14 Sep-2 Oct 2026."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2106115611927462395","orig":"Well, that’s a wrap! \n\nAs for the markets, we ended the day in the green, though with plenty of crosscurrents immediately beneath the surface. The \"Goldilocks\" jobs data, alongside the newly calculated inflation figures, helped keep equities lofty into the weekly close.\n\nHowever, regarding those underlying market dynamics, the divergence becomes clear when comparing equal-weight to market-weight performance. While the AI trade has effectively become the broader market, everything else is lagging. Consequently, all eyes should remain squarely focused on semiconductor stocks and the Magnificent Seven. Once these cohorts top out, it will provide the technical evidence and clarity needed to make a definitive call on both the S&P 500 and the Nasdaq. For those tracking these movements closely, we are nearing that point on both fronts.\n\nIf you have time over the weekend, I encourage you to sign up for our complimentary market reports at 7th Key Financial. Although our community is currently closed to new members, these periodic updates offer a preview of the insights available on our platform.\n\nThe link to sign up is conveniently located within my bio. \n\nHave a wonderful weekend! 😊 \n\nSource: Bloomberg","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_296","now":{"img":"now_296","label":"Rasio RSP / SPY (equal weight vs market weight), dihitung dari RSP dan SPY (Yahoo Finance)","postClose":"0,273","postDate":"2 Okt 26","last":"0,294","lastDate":"23 Des 26","chg":7.96,"hi":"0,311","lo":"0,269","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"297","group":"more","title":"Dow Jones Industrial Average (3M) - overlay 1929 vs sekarang, shooting star kuartalan di puncak","wib":"2026-10-02T12:52","wibLabel":"2 Okt 2026, 12:52 WIB","analisa":"Balasan kepada @FranciscoSGReis. Ia menjelaskan chart sebelumnya menjadi miring/terdistorsi karena grok, lalu membagikan versi aslinya; ia meminta maaf karena berupa screenshot dari ponsel. Chart 3 bulan Dow menampilkan overlay oranye pergerakan era 1929 yang digeser ke posisi sekarang, dengan label Top 1/Dot Com, Top 2/GFC, Bear Mkt Low 1 dan Bear Mkt Low 2, hitungan gelombang, serta \"Shooting Star\" di puncak saat ini yang ditandai panah ke \"Current\" dan tanda silang merah.","details":[["Data","DJI 3M 50.926,56, +20,51 (+0,04%); label Current, Shooting Star, 1929; level sumbu 77.500, 69.500, 61.500, 55.500, 50.926,56."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2105898585678282914","orig":"@FranciscoSGReis It got skewed due to grok. Here’s the original. Sorry for the screenshot, I logged off for the evening and it’s from my phone.","asset":"S&P/Nasdaq/Dow","tf":"Kuartalan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_297","now":{"img":"now_297","label":"Dow Jones (Yahoo Finance)","postClose":"51.177","postDate":"2 Okt 26","last":"50.106","lastDate":"23 Des 26","chg":-2.09,"hi":"53.711","lo":"47.514","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"298","group":"more","title":"Dow Jones Industrial Average (1M) - shooting star Agustus terkonfirmasi, shooting star September membentuk shooting star kuartalan baru","wib":"2026-09-30T08:31","wibLabel":"30 Sep 2026, 08:31 WIB","analisa":"Balasan kepada @XRPeeved. Menurutnya shooting star Agustus akan terkonfirmasi besok, dan shooting star September akan membentuk shooting star kuartalan baru. Chart bulanan Dow menampilkan candle Juli, Agustus (dengan sumbu atas panjang dan ikon bintang/bulan), dan September (badan abu-abu besar), dengan garis merah horizontal dan keterangan \"August shooting Star confirmed below This line\" di sekitar 52.729.","details":[["Data","DJI 1M 51.349,92, -131,59 (-0,26%); garis konfirmasi 52.729,07; level 51.485,00 dan 51.160,00."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2105108273238077795","orig":"@XRPeeved No, the August shooting star will confirm tomorrow. September’s shooting star will create a new quarterly shooting star. \n\nHope this helps. 😊","asset":"S&P/Nasdaq/Dow","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_298","now":{"img":"now_298","label":"Dow Jones (Yahoo Finance)","postClose":"50.906","postDate":"30 Sep 26","last":"50.106","lastDate":"23 Des 26","chg":-1.57,"hi":"53.711","lo":"47.514","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"52.729","label":"Garis konfirmasi shooting star ~52.729","role":"R"}]},{"num":"304","group":"more","title":"Invesco QQQ Trust (1D) - perbandingan struktur 2007 dengan chart Mr_Derivatives","wib":"2026-09-20T05:00","wibLabel":"20 Sep 2026, 05:00 WIB","analisa":"Balasan kepada @Mr_Derivatives: \"Here. Have a great weekend. 2007 and your chart.\" Chart harian QQQ periode Mei 2007 hingga Februari 2008 dengan inset chart milik lawan bicaranya (bertuliskan \"Tick tock...\"). Struktur 2007: penurunan yang dilingkari merah di sekitar Agustus 2007, reli tajam ke puncak sekitar 55 pada November, lalu konsolidasi dalam segitiga simetris (garis biru menyempit) di kotak hijau, sebelum breakdown ke sekitar 45 pada awal 2008. Pola di inset tampak mirip, sehingga ia menyiratkan analogi dengan kondisi 2007.","details":[["Data","QQQ 721,45 (+4,53, +0,63%) pada header chart (dibuat 19 Sep 2026); sumbu harga chart 2007 sekitar 45-59; kotak hijau konsolidasi; inset chart lawan bicara."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2101431237357215999","orig":"@Mr_Derivatives Here \n\nHave a great weekend. 2007 and your chart. 😊","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_304","now":{"img":"now_304","label":"QQQ (Yahoo Finance)","postClose":"721,5","postDate":"18 Sep 26","last":"677,3","lastDate":"23 Des 26","chg":-6.13,"hi":"762,9","lo":"606,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"305","group":"more","title":"S&P 500 Index (1D) - FED DAY: S&P di level \"make or break\" di rail bawah channel kecil","wib":"2026-09-16T21:10","wibLabel":"16 Sep 2026, 21:10 WIB","analisa":"Menjelang keputusan Fed, ia membagikan cuplikan 7th Key Report. Pasar sudah breakdown dari pola reversal signifikan, tetapi 6 dari 7 sesi terakhir ditutup merah dan oscillator timeframe rendah sangat oversold; jika Fed menaikkan suku bunga lalu memberi pernyataan dovish, bisa muncul retrace rally jangka pendek. Secara teknikal, pasar bisa back test titik breakdown awal dan tetap sangat bearish. Jika harga bertahan di area tempat S&P berhenti setelah selloff kemarin, rail bawah channel kecil bisa jadi pijakan mini rally; target awal rally ditandai dua lingkaran kecil: kuning di puncak channel kecil, dan hijau di back test sisi bawah ascending rising wedge, sekitar Fibonacci 7.860. Jika rail bawah hilang, pasar bebas turun lebih dalam. Chart harian menunjukkan Bearish Rising Wedge dengan label \"Bullish above this rail\" dan \"Bearish below this rail\", serta inset skema pola Bearish Rising Wedge (initial rally, breakdown, subsequent reversal & sell-off).","details":[["Data","SPX O 7.612,30, H 7.617,26, L 7.572,69, C 7.585,73; 1,618 (7.859,23); 0,786 (7.545,84); 0,618 (7.482,56); 0,5 (7.438,..); 0,382 (7.393,67); 0,236 (7.356,89); level teks 7.860; June 2nd Swing High; June 9th; lingkaran kuning dan hijau."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2100225888201695553","orig":"FED DAY!!! \n\nSince it is Fed Day and I will be in meetings for much of the action, I am sharing a very brief note from our 7th Key Report that is publshed everyday to community members. \n👇\n\"Markets have broken down from a significant reversal pattern. However, we have also closed red on 6 of the last 7 trading sessions with lower time frame oscillators getting deeply oversold. In other words, should the Fed hike but then give a dovish presser on future hikes to be in question, it could spark a near-term retrace rally in the market. However, I am not going to make a proclamation that this is a foregone conclusion. But it would be foolish for one to merely assume that markets can't have a short-term reprieve from the relentless selling as of late.\n\nFrom a purely technical perspective, we have discussed the idea that the market could decide to back test the original point of breakdown and still be very bearish. I think that \"middle of the road\" assessment is still in play depending on Kevin Warsh's tone after the FOMC decision.\n\nNotice where price stopped on the S&P after yesterday's selloff. (see chart)\n\nShould we hold this area into and after the Fed Rate decision, this bottom rail of the smaller channel could be a springboard for a mini rally in stocks. However, should the rail be lost, then markets are free to move lower. Initial targets of any rally are overlaid with two small circles. The first yellow one is the top of the small channel, whereas the green circle is a back test to the bottom side of the ascending rising wedge, which is consequently around the Fibonacci measurement of the 7860 level we have discussed for weeks. \n\nLastly, if the post Fed reaction from the market is a negative one, losing the bottom rail would usher in a MUCH deeper move lower. In other words, we are at \"make or break\" levels for the S&P just as The Fed is set to make their all-important rate decision. Coincidence? There are no such things!\"--7th Key Financial\n\nNOTE: I provide daily reports that cover all asset classes (Bonds, Equities, Forex, Crypto, Commodities, etc.) each and every day but wanted to share a brief snippet on the technical backdrop on the S&P given how important today's Fed decision will be to the short term moves in the market. \n\nLastly, 7th Key is NOT accepting new members at this time. However, if you want to know when the next 7th Key Financial enrollment opens, be sure to join our email list. While you wait, you'll receive a FREE bi-monthly \"Key Report\".  The link in my bio. \n\nAgain, they cost nothing but could save you a lot of stress when it comes to how you trade and invest your hard earned money in these markets! \n\nUntil the FOMC rate decision, have a wonderful and productive day out there! And as I aways close out with our own members after every livestream, \n\nBe well, Be Blessed! \n\n\n\nChart Source: 7th Key Financial","asset":"S&P/Nasdaq/Dow","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_305","now":{"img":"now_305","label":"S&P 500 (Yahoo Finance)","postClose":"7.552","postDate":"16 Sep 26","last":"7.378","lastDate":"23 Des 26","chg":-2.3,"hi":"7.845","lo":"6.883","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"7.860","label":"Target awal ~7.860","role":"T"}]}];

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
    <Page title="Indeks saham AS bagian 3 | @JTheretohelp1" summary="Chart S&P 500, Nasdaq, Dow, dan indeks saham AS lain dari @JTheretohelp1 (postingan 264–388), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN 264–388 · SEP 2026 – NOV 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Indeks saham AS bagian 3</div>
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
