import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_138":{"s":"logam2_orig","x":0.0,"y":0.002926,"w":0.249415,"h":0.121434,"ar":1.92771},"orig_150":{"s":"logam2_orig","x":0.250195,"y":0.006584,"w":0.249415,"h":0.114119,"ar":2.05128},"orig_152":{"s":"logam2_orig","x":0.50039,"y":0.001463,"w":0.249415,"h":0.12436,"ar":1.88235},"orig_154":{"s":"logam2_orig","x":0.750585,"y":0.0,"w":0.249415,"h":0.127286,"ar":1.83908},"orig_157":{"s":"logam2_orig","x":0.0,"y":0.134236,"w":0.249415,"h":0.108998,"ar":2.14765},"orig_159":{"s":"logam2_orig","x":0.250195,"y":0.141917,"w":0.249415,"h":0.093636,"ar":2.5},"orig_164":{"s":"logam2_orig","x":0.50039,"y":0.128018,"w":0.249415,"h":0.121434,"ar":1.92771},"orig_188":{"s":"logam2_orig","x":0.750585,"y":0.134601,"w":0.249415,"h":0.108266,"ar":2.16216},"orig_192":{"s":"logam2_orig","x":0.01403,"y":0.250183,"w":0.221356,"h":0.374543,"ar":0.55469},"orig_196":{"s":"logam2_orig","x":0.250195,"y":0.388808,"w":0.249415,"h":0.096928,"ar":2.41509},"orig_198":{"s":"logam2_orig","x":0.50039,"y":0.357718,"w":0.249415,"h":0.159473,"ar":1.46789},"orig_200":{"s":"logam2_orig","x":0.750585,"y":0.355889,"w":0.249415,"h":0.163131,"ar":1.43498},"orig_205":{"s":"logam2_orig","x":0.012471,"y":0.625457,"w":0.224084,"h":0.374543,"ar":0.56152},"orig_206":{"s":"logam2_orig","x":0.264224,"y":0.625457,"w":0.221356,"h":0.374543,"ar":0.55469},"orig_208":{"s":"logam2_orig","x":0.50039,"y":0.761522,"w":0.249415,"h":0.102048,"ar":2.29391},"orig_216":{"s":"logam2_orig","x":0.750585,"y":0.713606,"w":0.249415,"h":0.198244,"ar":1.18081},"thumb_138":{"s":"logam2_th","x":0.0,"y":0.002328,"w":0.248139,"h":0.121071,"ar":1.92308},"thumb_150":{"s":"logam2_th","x":0.25062,"y":0.005821,"w":0.248139,"h":0.114086,"ar":2.04082},"thumb_152":{"s":"logam2_th","x":0.501241,"y":0.001164,"w":0.248139,"h":0.123399,"ar":1.88679},"thumb_154":{"s":"logam2_th","x":0.751861,"y":0.0,"w":0.248139,"h":0.126892,"ar":1.83486},"thumb_157":{"s":"logam2_th","x":0.0,"y":0.135041,"w":0.248139,"h":0.108265,"ar":2.15054},"thumb_159":{"s":"logam2_th","x":0.25062,"y":0.14319,"w":0.248139,"h":0.093132,"ar":2.5},"thumb_164":{"s":"logam2_th","x":0.501241,"y":0.12922,"w":0.248139,"h":0.121071,"ar":1.92308},"thumb_188":{"s":"logam2_th","x":0.751861,"y":0.136205,"w":0.248139,"h":0.107101,"ar":2.17391},"thumb_192":{"s":"logam2_th","x":0.013648,"y":0.252619,"w":0.220844,"h":0.372526,"ar":0.55625},"thumb_196":{"s":"logam2_th","x":0.25062,"y":0.389988,"w":0.248139,"h":0.096624,"ar":2.40964},"thumb_198":{"s":"logam2_th","x":0.501241,"y":0.359721,"w":0.248139,"h":0.158324,"ar":1.47059},"thumb_200":{"s":"logam2_th","x":0.751861,"y":0.357392,"w":0.248139,"h":0.161816,"ar":1.43885},"thumb_205":{"s":"logam2_th","x":0.012407,"y":0.627474,"w":0.223325,"h":0.372526,"ar":0.5625},"thumb_206":{"s":"logam2_th","x":0.264268,"y":0.627474,"w":0.220844,"h":0.372526,"ar":0.55625},"thumb_208":{"s":"logam2_th","x":0.501241,"y":0.762515,"w":0.248139,"h":0.101281,"ar":2.29885},"thumb_216":{"s":"logam2_th","x":0.751861,"y":0.714785,"w":0.248139,"h":0.19674,"ar":1.18343},"now_138":{"s":"logam2_now","x":0.0,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_150":{"s":"logam2_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_152":{"s":"logam2_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_154":{"s":"logam2_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_157":{"s":"logam2_now","x":0.0,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_159":{"s":"logam2_now","x":0.250098,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_164":{"s":"logam2_now","x":0.500195,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_188":{"s":"logam2_now","x":0.750293,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_192":{"s":"logam2_now","x":0.0,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_196":{"s":"logam2_now","x":0.250098,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_200":{"s":"logam2_now","x":0.750293,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_205":{"s":"logam2_now","x":0.0,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_206":{"s":"logam2_now","x":0.250098,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_208":{"s":"logam2_now","x":0.500195,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"now_216":{"s":"logam2_now","x":0.750293,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"orig_238":{"s":"logam2b_orig","x":0.0,"y":0.098795,"w":0.249415,"h":0.8,"ar":1.92771},"orig_243":{"s":"logam2b_orig","x":0.250195,"y":0.098795,"w":0.249415,"h":0.8,"ar":1.92771},"orig_261":{"s":"logam2b_orig","x":0.50039,"y":0.137349,"w":0.249415,"h":0.725301,"ar":2.12625},"orig_262":{"s":"logam2b_orig","x":0.750585,"y":0.0,"w":0.249415,"h":1.0,"ar":1.54217},"thumb_238":{"s":"logam2b_th","x":0.0,"y":0.1,"w":0.248139,"h":0.8,"ar":1.92308},"thumb_243":{"s":"logam2b_th","x":0.25062,"y":0.1,"w":0.248139,"h":0.8,"ar":1.92308},"thumb_261":{"s":"logam2b_th","x":0.501241,"y":0.138462,"w":0.248139,"h":0.723077,"ar":2.12766},"thumb_262":{"s":"logam2b_th","x":0.751861,"y":0.0,"w":0.248139,"h":1.0,"ar":1.53846},"now_238":{"s":"logam2b_now","x":0.0,"y":0.0,"w":0.249707,"h":1.0,"ar":1.67277},"now_243":{"s":"logam2b_now","x":0.250098,"y":0.0,"w":0.249707,"h":1.0,"ar":1.67277},"now_261":{"s":"logam2b_now","x":0.500195,"y":0.0,"w":0.249707,"h":1.0,"ar":1.67277},"now_262":{"s":"logam2b_now","x":0.750293,"y":0.0,"w":0.249707,"h":1.0,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "logam2_now": "../assets/967f95ee612691f93335e3b2.webp",
  "logam2_orig": "../assets/cdb454d1293b2a094afc4259.webp",
  "logam2_th": "../assets/ce6ac4797334280ff94c70d1.webp",
  "logam2b_now": "../assets/c8f00532f702a75e62711ad2.webp",
  "logam2b_orig": "../assets/d49879c0a869c306a7f1c96d.webp",
  "logam2b_th": "../assets/861deb9233c650418ccf1554.webp",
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
const DATA: Card[] = [{"num":"138","group":"more","title":"Rasio Bitcoin/Emas BTCUSD/GOLD (1M) - perlu flip Monthly 20MA, target akhir 10 oz per BTC","wib":"2026-10-31T08:56","wibLabel":"31 Okt 2026, 08:56 WIB","analisa":"Secara teknikal rasio perlu membalik (flip) Monthly 20MA. Ia percaya gerakan terakhir adalah 10 oz emas untuk 1 BTC sebelum semuanya selesai.","details":[["Data","Rasio 20,0 (-0,72%); garis horizontal sekitar 10 (target) dan sekitar 23-24; 2021 Double Top; Primary support; penurunan -83% dan -72% ditandai di chart."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2116348675974656236","orig":"@AdamBLiv Technically Speaking it needs to flip the Monthly 20MA. I believe the final move is 10oz to 1BTC before she is all said and done.","asset":"Rasio","tf":"Bulanan","bias":"Bearish","status":"masih berjalan","img":"orig_138","now":{"img":"now_138","label":"Rasio BTC/Gold, dihitung dari BTC-USD dan GC=F (Yahoo Finance)","postClose":"19,80","postDate":"30 Okt 26","last":"13,06","lastDate":"23 Des 26","chg":-34.02,"hi":"20,64","lo":"10,98","events":[{"what":"target","level":"10,00","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":"Target rasio BTC/Gold = 10 oz emas per BTC."},"levels":[{"v":"10,00","label":"Target akhir 10","role":"T"}]},{"num":"150","group":"more","title":"WTI Crude Oil (1D) - support pertama 20MA, support kuat di volume shelf dan Fib 0,786","wib":"2026-09-12T00:16","wibLabel":"12 Sep 2026, 00:16 WIB","analisa":"Chart yang ia bagikan sebagai jawaban. Harga jatuh dari puncak; support pertama adalah 20MA, dan support kuat berada di volume shelf dan Fib 0,786.","details":[["Data","WTI 100,111 (-4,01%); Fibonacci 0 (104,780), 0,236 (98,44), 0,382 (94,716), 0,5 (91,807), 0,618 (88,908), 0,786 (85,123), 1 (80,441); First Level of Support = 20MA; Strong Support at Vol Shelf and .786 Fib."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2098460782434320446","orig":"@sherifohongkong Here you go, SheriffofHongKong.","asset":"Lainnya","tf":"Harian","bias":"Netral","status":"kena target","img":"orig_150","now":{"img":"now_150","label":"WTI Crude CL1! (Yahoo Finance)","postClose":"100,1","postDate":"11 Sep 26","last":"83,20","lastDate":"23 Des 26","chg":-16.84,"hi":"110,5","lo":"75,57","events":[{"what":"target","level":"Support kuat Fib 0,786 (85,12)","hit":"9 Nov 26","dir":"turun","weekly":false}],"offchart":[],"note":"Support kuat di volume shelf dan Fib 0,786 (85,12)."},"levels":[{"v":"85,12","label":"Fib 0,786 85,12","role":"S"}]},{"num":"152","group":"more","title":"WTI Crude Oil (intraday) - pengukuran Fibonacci tercapai dan gap fill futures","wib":"2026-07-13T07:56","wibLabel":"13 Jul 2026, 07:56 WIB","analisa":"Terlepas dari isu geopolitik, minyak mencapai pengukuran Fibonacci penting dan juga mengisi gap di kontrak futures. Ditambah bullish divergence pada beberapa oscillator (terutama RSI) dan sedikit eskalasi militer di Iran, gerakan ini seharusnya tidak mengejutkan siapa pun.","details":[["Data","Chart garis intraday WTI; Hi 74.2; Lo 70.77; harga terakhir sekitar 73,8 (dibaca dari chart)."]],"nilai":"rendah","nilaiRaw":"rendah","link":"https://x.com/JTheretohelp1/status/2076470706657751387","orig":"Geopolitical issues aside, oil nailed a key Fibonacci measurement and also had a gap fill on the futures contract. \n\nAdd some bullish divergence on some of the oscillators (namely the RSI) and a dash of military escalation in Iran, and this move should shock no one.","asset":"Lainnya","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_152","now":{"img":"now_152","label":"WTI Crude CL1! (Yahoo Finance)","postClose":"78,14","postDate":"13 Jul 26","last":"83,20","lastDate":"23 Des 26","chg":6.48,"hi":"110,5","lo":"74,24","events":[],"offchart":[],"note":"Chart asli intraday; data intraday minyak tidak tersedia, chart harga sekarang memakai candle harian."},"levels":[]},{"num":"154","group":"more","title":"Light Crude Oil Futures / CL (1D) - target downside 69/70 tercapai, MA mingguan jadi resistance","wib":"2026-07-08T22:03","wibLabel":"08 Jul 2026, 22:03 WIB","analisa":"Ia memainkannya lewat saham energi, tetapi untuk minyak beri sedikit ruang. MA mingguan penting (untuk saat ini sebagai resistance). Target downside sudah tercapai. Bahkan retrace yang layak memberi keuntungan bagus. Stop di bawah swing low terakhir.","details":[["Data","CL 71,75 (-1,75%); Fib Target = 69/70 (Acquired); Fibonacci 0,786 (78,75), 1 (69,92); Gap dan Gap Fill Complete; Hidden Bullish Divergence pada RSI; Daily MACD Bull Cross."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2074871879974740018","orig":"I am playing it via energy names but for oil give yourself a little breathing room. Weekly MA’s are key (for now resistance) I’ll share a quick chart from my platform so you can get an idea of what’s up. Might be blurry as I screenshot it, but the downside target was acquired. Even a decent retrace gets some good gains. Stops below last swing low. 🛑","asset":"Lainnya","tf":"Harian","bias":"Netral","status":"kena target","img":"orig_154","now":{"img":"now_154","label":"WTI Crude CL1! (Yahoo Finance)","postClose":"73,52","postDate":"8 Jul 26","last":"83,20","lastDate":"23 Des 26","chg":13.17,"hi":"110,5","lo":"70,77","events":[],"offchart":[],"note":"Postingan sendiri menyatakan target downside 69/70 sudah tercapai saat diposting."},"levels":[{"v":"69,92","label":"Target Fib 69/70","role":"T"}]},{"num":"157","group":"more","title":"Rasio Bitcoin/Emas BTCUSD/GOLD (1M) - target 10 dari pengukuran H&S","wib":"2026-07-04T10:22","wibLabel":"04 Jul 2026, 10:22 WIB","analisa":"Berdasarkan pengukuran TA dari H&S sebelumnya, target rasio adalah 10. Menurutnya emas dan bitcoin sama-sama punya tempat di portofolio yang terdiversifikasi.","details":[["Data","Rasio 15; target 10; garis horizontal oranye di sekitar 23 dan 35; puncak ganda 2021; primary support (garis hijau)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2073245999036793191","orig":"@KillaXBT Based on the TA measurement of the preceding H&S. 10 = Target 🎯 \n\nFwiw, gold and bitcoin BOTH have their place. Boomers or younger investors should appreciate the value in both, and where they should go inside a well diversified portfolio.","asset":"Rasio","tf":"Bulanan","bias":"Bearish","status":"masih berjalan","img":"orig_157","now":{"img":"now_157","label":"Rasio BTC/Gold, dihitung dari BTC-USD dan GC=F (Yahoo Finance)","postClose":"14,90","postDate":"2 Jul 26","last":"13,06","lastDate":"23 Des 26","chg":-12.35,"hi":"20,98","lo":"10,98","events":[{"what":"target","level":"10,00","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":"Target rasio BTC/Gold = 10 oz emas per BTC."},"levels":[{"v":"10,00","label":"Target 10","role":"T"}]},{"num":"159","group":"more","title":"Perak (2M) - cup and handle, backtest breakout lalu target di atas $165","wib":"2026-07-02T00:11","wibLabel":"02 Jul 2026, 00:11 WIB","analisa":"Setelah lepas dari double top multi-dekade, secara teknikal wajar jika harga backtest breakout. Target downside condong ke backtest area 46-52, lalu target akhir berdasarkan pengukuran cup and handle di atas $165 (target konservatif).","details":[["Data","Perak 60,0390 (+2,61%); structural support (titik breakout asli) 50,1030 dan 49,5825; target konservatif di chart 196,6287."]],"nilai":"sangat tinggi","nilaiRaw":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2072367444111339553","orig":"@CyclesFan When an asset breaks free from multi decade double top, technically it makes sense to backtest the breakout. Due to physical demand & shortages, the downside target favors a backtest to 46-52 range w/an eventual target based on the C&H measurement of over $165 (conservative 🎯)","asset":"Emas/perak/miner","tf":"Lainnya","bias":"Bullish","status":"kena target","img":"orig_159","now":{"img":"now_159","label":"Silver SI1! (Yahoo Finance)","postClose":"60,64","postDate":"2 Jul 26","last":"41,47","lastDate":"23 Des 26","chg":-31.62,"hi":"71,16","lo":"40,05","events":[{"what":"target","level":"Target backtest 46-52 (sisi atas 52)","hit":"29 Okt 26","dir":"turun","weekly":false},{"what":"target","level":"Target akhir cup and handle di atas $165","hit":null,"dir":"naik","weekly":false}],"offchart":[],"note":"Target downside: backtest ke area 46-52; target akhir cup and handle di atas $165."},"levels":[{"v":"50,10","label":"Structural support 50,10","role":"S"},{"v":"49,58","label":"Structural support 49,58","role":"S"},{"v":"196,6","label":"Target konservatif 196,6","role":"T"}]},{"num":"164","group":"more","title":"Rasio Perak/S&P 500 SILVER/SPX (1M) - tertolak di Fib 0,382, zona support awal","wib":"2026-06-02T04:39","wibLabel":"02 Jun 2026, 04:39 WIB","analisa":"Jika pasar saham naik, perak ikut naik; jika saham mulai melemah, perak ikut turun. Rasio tertolak di Fib 0,382 dan ada zona support awal yang ditandai. Ia tetap menyukai perak dalam jangka panjang.","details":[["Data","SILVER/SPX 0,0098 (-0,88%); Fib 0,382 (0,0177); initial support zone 0,0092 dan 0,0082; monthly 200MA."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2061563407472771134","orig":"@NorthstarCharts Stock market goes higher, Silver hitches a ride on the northbound train. \n\nStocks begin to falter here, Silver hitches a ride on the southbound train. \n\nAll aboard! \n\nSilver/SPX Ratio (MONTHLY) \n\n- Rejection at .382 Fib \n- Support Zone labeled\n\nNS, I'm a fan of Silver long term","asset":"Rasio","tf":"Bulanan","bias":"Netral","status":"kena target","img":"orig_164","now":{"img":"now_164","label":"Rasio Silver/S&P 500, dihitung dari SI=F dan ^GSPC (Yahoo Finance)","postClose":"0,010","postDate":"2 Jun 26","last":"0,006","lastDate":"21 Des 26","chg":-42.36,"hi":"0,010","lo":"0,006","events":[{"what":"target","level":"Batas bawah zona support awal (0,0082)","hit":"24 Jun 26","dir":"turun","weekly":false}],"offchart":[],"note":"Zona support awal 0,0092-0,0082; dihitung jebol bila rasio di bawah 0,0082."},"levels":[{"v":"0,018","label":"Fib 0,382 0,0177","role":"R"},{"v":"0,009","label":"Support awal 0,0092","role":"S"},{"v":"0,008","label":"Support awal 0,0082","role":"S"}]},{"num":"188","group":"more","title":"Perak (1M) - tertolak dari atas channel jangka panjang","wib":"2026-02-05T10:19","wibLabel":"05 Feb 2026, 10:19 WIB","analisa":"Perak menembus rail atas channel jangka panjang lalu tertolak tajam (panah merah), dengan retracement Fib dari puncak. Pandangannya: jangka panjang bullish, jangka pendek bearish.","details":[["Data","Perak 76,6424 (-13,09%); Fib 0 = 122,0888; 0,236 = 96,0583; 0,382 = 79,9548; 0,5 = 66,9396; 0,618 = 53,9244; dasar channel 1 = 11,7904; level horizontal sekitar 49,21."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2019249527497322745","orig":"@KobeissiLetter Think\nIt \nNot \nA\nStrange \nThing\n\nSilver long term = 🐂 \nSilver short term = 🐻 \n\nIt’s all been in the chart, dear friends.","asset":"Emas/perak/miner","tf":"Bulanan","bias":"Bearish","status":"kena target","img":"orig_188","now":{"img":"now_188","label":"Silver SI1! (Yahoo Finance)","postClose":"76,53","postDate":"5 Feb 26","last":"41,47","lastDate":"23 Des 26","chg":-45.82,"hi":"95,86","lo":"40,05","events":[{"what":"target","level":"Level ~49,21","hit":"30 Okt 26","dir":"turun","weekly":false},{"what":"target","level":"Fib 0,618 (53,92)","hit":"23 Okt 26","dir":"turun","weekly":false}],"offchart":[],"note":"Level support di bawah: Fib 0,618 (53,92) dan ~49,21."},"levels":[{"v":"49.210","label":"Level ~49,21","role":"S"},{"v":"53.924","label":"Fib 0,618 53,92","role":"S"}]},{"num":"192","group":"more","title":"Emas (1D) - tanda kelelahan pertama, shooting star","wib":"2026-01-27T02:55","wibLabel":"27 Jan 2026, 02:55 WIB","analisa":"Muncul tanda kelelahan pertama pada emas sejak reli dimulai, dengan candle harian yang berpotensi menjadi shooting star (dilingkari, dekat 5.120). Jangka panjang emas masih naik, tapi jangka pendek tidak bijak mengejar harga.","details":[["Data","Emas 5.021,695 (+0,68%); puncak shooting star sekitar 5.120."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2015876144801649021","orig":"First signs of exhaustion emerge on gold since the rally began…\n\nWe shall see how it pays out, but a shooting star in the making on the daily candle. \n\nLonger term, Gold goes higher. \n\nShorter term, it’s not wise to chase. \n\nHave a lovely day. 😊 \n\nGold Daily, Candle = 💫","asset":"Emas/perak/miner","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_192","now":{"img":"now_192","label":"Gold GC1! (Yahoo Finance)","postClose":"5.082,6","postDate":"27 Jan 26","last":"3.621,9","lastDate":"23 Des 26","chg":-28.74,"hi":"5.586,2","lo":"3.425,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"5.120,0","label":"Puncak shooting star ~5.120","role":"R"}]},{"num":"196","group":"more","title":"Perak (1D) - menembus $50 dan menuju $100","wib":"2026-01-23T08:42","wibLabel":"23 Jan 2026, 08:42 WIB","analisa":"Butuh lebih dari 4 dekade penekanan agar perak bisa menembus dan bertahan di atas $50, tetapi kurang dari 4 bulan untuk naik dua kali lipat menuju $100. Ia bertanya apakah malam itu level $100 akan tercapai.","details":[["Data","Perak 98,6042 (+2,53%); level horizontal $50 dan $100."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2014514159971336634","orig":"It took over 4 decades of suppression to crack the $50 level and hold it, it’s taken less than 4 months to double and go towards $100. \n\nWill tonight be the night?","asset":"Emas/perak/miner","tf":"Harian","bias":"Bullish","status":"kena target","img":"orig_196","now":{"img":"now_196","label":"Silver SI1! (Yahoo Finance)","postClose":"100,9","postDate":"23 Jan 26","last":"41,47","lastDate":"23 Des 26","chg":-58.92,"hi":"121,3","lo":"40,05","events":[{"what":"target","level":"Level $100","hit":"26 Jan 26","dir":"naik","weekly":false}],"offchart":[],"note":"Perak menuju $100 setelah menembus $50."},"levels":[{"v":"50,00","label":"Level $50","role":"S"},{"v":"100,0","label":"Level $100","role":"R"}]},{"num":"198","group":"more","title":"Emas vs yield Jepang 10 tahun - bergerak sangat mirip","wib":"2026-01-21T01:37","wibLabel":"21 Jan 2026, 01:37 WIB","analisa":"Chart dua sumbu menunjukkan harga emas mengikuti pergerakan yield obligasi Jepang 10 tahun dengan sangat mirip sejak 2024, dan keduanya naik tajam di awal 2026.","details":[["Data","Emas 4.720,79; yield Jepang 10 tahun 2,341%."]],"nilai":"rendah","nilaiRaw":"rendah","link":"https://x.com/JTheretohelp1/status/2013682256888447213","orig":"Gold tracking JPY 10 year yields to a tee\n\nSource: LSEG","asset":"Emas/perak/miner","tf":"Harian","bias":"Netral","status":"tidak tersedia","img":"orig_198","now":null,"levels":[]},{"num":"200","group":"more","title":"Emas vs RSI - overbought jangka pendek","wib":"2026-01-13T06:13","wibLabel":"13 Jan 2026, 06:13 WIB","analisa":"Harga emas melonjak vertikal bersama RSI yang naik ke level sangat tinggi. Menurutnya emas overbought dalam jangka pendek, tetapi masih bernilai bagus dalam jangka panjang, dan kebijakan moneter sudah rusak.","details":[["Data","Emas 4.594,7081; RSI 93,8944."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2010852779984855334","orig":"Gold, not a great look.\n\nShort term = overbought \n\nLong term = great value \n\nOur monetary policy is cooked","asset":"Emas/perak/miner","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_200","now":{"img":"now_200","label":"Gold GC1! (Yahoo Finance)","postClose":"4.599,1","postDate":"13 Jan 26","last":"3.621,9","lastDate":"23 Des 26","chg":-21.25,"hi":"5.586,2","lo":"3.425,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"205","group":"more","title":"Perak (Daily) - Reli parabolik, tidak mau beli chart ini","wib":"2025-12-26T08:43","wibLabel":"26 Des 2025, 08:43 WIB","analisa":"Menjawab anggapan bahwa perak adalah \"meme coin\". Walau banyak berinvestasi di logam mulia dan percaya jangka panjang, ia sama sekali tidak mau membeli chart ini karena harganya naik vertikal/parabolik.","details":[["Data","Last 75,00875 (+3,15105, +4,39%); harga naik dari sekitar 20-an di awal 2024 ke 75."]],"nilai":"rendah","nilaiRaw":"rendah","link":"https://x.com/JTheretohelp1/status/2004367360103440867","orig":"No, it’s not a meme coin. It’s silver. \n\nAnd while I am invested heavily in the precious metals complex and believe in them longer term, there is NO WAY I’d buy this chart. \n\nSome things are better left for others to argue over.","asset":"Emas/perak/miner","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_205","now":{"img":"now_205","label":"Silver SI1! (Yahoo Finance)","postClose":"76,49","postDate":"26 Des 25","last":"41,47","lastDate":"23 Des 26","chg":-45.79,"hi":"121,3","lo":"40,05","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"206","group":"more","title":"Emas (3-Month) - Chart paling gila tahun ini, skala non-logaritmik","wib":"2025-12-23T09:29","wibLabel":"23 Des 2025, 09:29 WIB","analisa":"Chart emas skala non-logaritmik disebut chart paling gila tahun ini. Menurutnya, menganggap sistem keuangan baik-baik saja berarti tidak tahu apa-apa, dan chart ini akan terus naik selama badan fiskal dan moneter melanjutkan permainan uang kertasnya.","details":[["Data","Last 4.485,994; puncak 1980 sekitar 850; puncak 2011 sekitar 1.920; puncak 2025 di atas 4.400."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2003291914376974755","orig":"The most insane chart of the year…\n\nGold (non logarithmic)\n\nTo suggest that things are fine within the financial system is to be blatantly ignorant. \n\nIn fact, this chart will only go higher the more that fiscal and monetary bodies continue their paper games. ♟️","asset":"Emas/perak/miner","tf":"Kuartalan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_206","now":{"img":"now_206","label":"Gold GC1! (Yahoo Finance)","postClose":"4.505,7","postDate":"23 Des 25","last":"3.621,9","lastDate":"23 Des 26","chg":-19.62,"hi":"5.586,2","lo":"3.425,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"208","group":"more","title":"Dow/Gold Ratio (6-Month) - Menuju rasio 1, emas lebih unggul dari saham","wib":"2025-12-20T08:58","wibLabel":"20 Des 2025, 08:58 WIB","analisa":"Saat rasio Dow terhadap emas mencapai \"1\", barulah waktunya menjual emas untuk membeli saham, tidak sedetik pun sebelumnya. Untuk waktu dekat: emas lebih baik dari saham. Support sudah lama ditembus, jadi pergerakan ini sedang terjadi. Chart menandai kegagalan di golden ratio, puncak terakhir emas 2011, dan garis tren naik yang tertembus.","details":[["Data","Last 11,09; Fib 1 (44,85); 0,786 (28,90); 0,618 (20,47); 0,5 (16,07); 0,382 (12,61); 0,236 (9,34); 0 (5,75); target garis rasio 1,00."]],"nilai":"sangat tinggi","nilaiRaw":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2002196810144579674","orig":"@great_martis When the Dow to Gold ratio hits “1”, that will be when it’s time to sell gold for stocks. Not a moment until. \n\nFor the foreseeable future:\n\nGold > Equities\n\nAnd yeah, support has been long since been breached, so it’s happening…","asset":"Rasio","tf":"Lainnya","bias":"Bearish","status":"masih berjalan","img":"orig_208","now":{"img":"now_208","label":"Rasio Dow/Gold, dihitung dari ^DJI dan GC=F (Yahoo Finance)","postClose":"10,97","postDate":"19 Des 25","last":"13,70","lastDate":"21 Des 26","chg":24.84,"hi":"14,71","lo":"8,70","events":[{"what":"target","level":"1,00","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":"Target rasio Dow/Gold = 1."},"levels":[{"v":"1,00","label":"Target rasio 1","role":"T"}]},{"num":"216","group":"more","title":"Rasio Yield US 10 Tahun / Bitcoin (Weekly) - Breakout falling wedge di puncak Bitcoin","wib":"2025-12-06T00:26","wibLabel":"06 Des 2025, 00:26 WIB","analisa":"Konfluensi untuk chart orang lain. Pada rasio yield 10 tahun terhadap Bitcoin, saat rasio naik, Bitcoin turun. Breakout falling wedge bullish terjadi tepat di puncak Bitcoin. Chart juga menandai \"Beginning of Bitcoin Bear Market\" dan MACD center line cross bullish pada 2022, dengan lingkaran di kanan bawah menandai cross yang serupa sekarang.","details":[["Data","Last 0,00043 (+0,00004, +10,41%); EMA(20) 0,0004; MA(50) 0,0004; MA(200) 0,0010."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1996994555560808715","orig":"@i3_invest Yes Guilherme, yes it will. Excellent work! \n\nHere’s some confluence to your wonderful chart. \n\nBitcoin/10-year yield ratio chart. \n\nWhen it goes up ⬆️, Bitcoin goes down ⬇️\n\nA beautiful falling wedge breakout happened at the literal top! \n\nKeep up the excellent analysis! 🧐","asset":"Rasio","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_216","now":{"img":"now_216","label":"Rasio TNX/BTC, dihitung dari ^TNX dan BTC-USD (Yahoo Finance)","postClose":"0,00005","postDate":"5 Des 25","last":"0,00011","lastDate":"21 Des 26","chg":140.52,"hi":"0,00012","lo":"0,00004","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"238","group":"more","title":"SPDR S&P Oil & Gas Exploration & Production ETF / XOP (1M) - inverted H&S, back test neckline bisa bullish","wib":"2026-11-24T23:38","wibLabel":"24 Nov 2026, 23:38 WIB","analisa":"Balasan \"What if, Guilherme?\". Ini XOP bulanan. Oscillator masih terlihat buruk di timeframe tinggi, tetapi back test ke neckline dan MA bulanan (bersama back test shelf volume terbesar di chart) akan cukup bullish. Pengukuran inverted H&S akan membawa harga ke puncak sebelumnya (hampir 80% lebih tinggi). Chart menandai LS, Head, RS dari inverted H&S, neckline, zona RESISTANCE di atas, zona hijau \"MA's, Vol Shelf AND Neckline\", label \"Back test MA'S, Vol Shelf AND Neckline\", kotak pengukuran, dan inset skema inverted H&S dengan target.","details":[["Data","XOP 166,44 (-18,32%); pengukuran inverted H&S dan potensi double top 115,77 (76,56%); Fibonacci 0,786 (215,91), 0,382 (117,88), 0,236 (82,45); hampir 80% lebih tinggi menurut teks."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2125267737391874287","orig":"XOP - MONTHLY \n\nWhat if, Guilherme?\n\nThis is XOP (Monthly). The oscillators still look rough on the higher time frames, but a back test to the neckline and monthly MA's (along with back testing the largest vol shelf on the chart) would be quite bullish. The inverted H&S measurement would take us to the prior top (nearly 80% higher). \n\nThings that make you go, Hmmmm. \n\nHope all is well, my friend.😊","asset":"Lainnya","tf":"Bulanan","bias":"Bullish","status":"masih berjalan","img":"orig_238","now":{"img":"now_238","label":"XOP (Yahoo Finance)","postClose":"166,3","postDate":"24 Nov 26","last":"160,5","lastDate":"21 Des 26","chg":-3.47,"hi":"178,6","lo":"151,6","events":[],"offchart":[],"note":"Target inverted H&S 267,84 belum tercapai; neckline ~150,78 masih bertahan."},"levels":[{"v":"267,8","label":"Target inverted H&S 267,84","role":"T"},{"v":"150,8","label":"Neckline ~150,78","role":"N"}]},{"num":"243","group":"more","title":"Emas / Gold (1D) - masih berpeluang turun lebih jauh meski ada divergensi positif kecil di RSI mingguan","wib":"2026-11-16T23:03","wibLabel":"16 Nov 2026, 23:03 WIB","analisa":"Meski ada divergensi positif kecil pada RSI mingguan, emas masih berpeluang turun lebih jauh. Komunitas 7th Key berhasil mengidentifikasi puncaknya pada Desember, tetapi banyak investor ritel terus rugi karena membeli setiap dip. Meski bounce sementara diperkirakan terjadi, mereka masih menunggu target low akhir yang diidentifikasi beberapa bulan lalu. Chart (disebut Gold-Weekly di teks, header chart 1D) menandai \"Top call\", gelombang i-v dan a-b-c / (A)(B)(C), \"Textbook B-wave Retrace\", kotak \"Fibonacci Measurement of C-Wave Low\", dan garis merah horizontal \"Point of Control Below June 30th Low, Also equated to Fib Measurement\" di sekitar 3.311 dengan target (C).","details":[["Data","Gold 3.857,73 (-0,67%); Top call; Fibonacci 1 (4.900,60), 0,786 (4.679,36), 0,618 (4.399,21), 0,5 (4.149,11), 0,382 (4.102,57), 0,236 (3.949,10), 0 (3.796,72); retrace 0,786 (4.679,36), 0,5 (3.936,88), 0,618 (3.777,88), 0,786 (3.562,52); target C 1 (3.305,87), garis 3.311,45."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2122359909652074870","orig":"Gold \n\nWhile there is a slight positive divergence on the weekly RSI, Gold remains poised for further downside. Our 7th Key community successfully identified the top back in December, yet many retail investors continue to suffer losses by buying every dip. Although we anticipate temporary bounces, we are still waiting to reach the final target low we identified several months ago.\n\nGold-Weekly, Source: 7th Key Financial","asset":"Emas/perak/miner","tf":"Harian","bias":"Bearish","status":"masih berjalan","img":"orig_243","now":{"img":"now_243","label":"Gold GC1! (Yahoo Finance)","postClose":"3.853","postDate":"16 Nov 26","last":"3.620","lastDate":"23 Des 26","chg":-6.06,"hi":"3.894","lo":"3.425","events":[],"offchart":[],"note":"Target gelombang C sekitar 3.306 belum tercapai."},"levels":[{"v":"3.306","label":"Target gelombang C 3.306","role":"T"}]},{"num":"261","group":"more","title":"Emas / Gold - perhatikan emas yang menembus garis tren","wib":"2025-10-17T06:37","wibLabel":"17 Okt 2025, 06:37 WIB","analisa":"Posting hanya bertuliskan \"Pay attention\". Chart emas menampilkan garis tren naik jangka panjang dan dua kotak merah: kotak pertama menyoroti lonjakan awal 2025, kotak kedua lonjakan terbaru yang menembus garis tren ke atas hingga sekitar 4.240.","details":[["Data","Gold 4.243,30; garis tren naik; dua kotak merah sorotan."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/1978968455714918553","orig":"Pay attention","asset":"Emas/perak/miner","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_261","now":{"img":"now_261","label":"Gold GC1! (Yahoo Finance)","postClose":"4.213","postDate":"17 Okt 25","last":"3.620","lastDate":"23 Des 26","chg":-14.09,"hi":"5.586","lo":"3.425","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"262","group":"more","title":"S&P 500 dan Dow vs Emas (Weekly) - dalam uang riil (emas), indeks saham AS sedang bear market","wib":"2025-10-14T20:55","wibLabel":"14 Okt 2025, 20:55 WIB","analisa":"\"What Bull Market?\" Jika dihitung dalam uang riil (emas), Dow Jones Industrials dan S&P 500 sedang bear market. Menurutnya Wall Street, Departemen Keuangan AS, dan The Fed adalah pesulap terbaik yang menciptakan ilusi kekayaan lewat debasement mata uang. Chart menampilkan dua rasio mingguan, S&P 500 vs Gold dan Dow vs Gold, sejak 1962, dengan garis putus-putus biru yang menunjukkan rasio turun dari area 2021-2022.","details":[["Data","S&P 500 vs Gold 1,666; Dow vs Gold 11,53; data 8 Oct 2025."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1978097339916075274","orig":"What Bull Market? 📈 \n\nPriced in REAL money (aka Gold), the Dow Jones Industrials & S&P500 are in a Bear Market 📉\n\nWall Street, The US Treasury, and The Fed are the best magicians ever. \n\n🎩🪄🐇 \n\nThey have created the illusion of wealth through currency debasement.","asset":"Rasio","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_262","now":{"img":"now_262","label":"Rasio S&P 500 / Gold, dihitung dari ^GSPC dan GC=F (Yahoo Finance)","postClose":"1,60","postDate":"14 Okt 25","last":"2,02","lastDate":"21 Des 26","chg":26.66,"hi":"2,10","lo":"1,23","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]}];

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
    <Page title="Emas, perak, minyak & rasio bagian 2 | @JTheretohelp1" summary="Chart emas, perak, minyak, dan rasio tambahan dari @JTheretohelp1 (postingan 135–263), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN TAMBAHAN 135–263 · OKT 2025 – NOV 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Emas, perak, minyak & rasio (bagian 2: postingan tambahan)</div>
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
