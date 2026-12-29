import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_266":{"s":"btc4_orig","x":0.0,"y":0.0,"w":0.249415,"h":0.133872,"ar":1.04405},"orig_270":{"s":"btc4_orig","x":0.250195,"y":0.0,"w":0.249415,"h":0.133872,"ar":1.04405},"orig_277":{"s":"btc4_orig","x":0.50039,"y":0.030574,"w":0.249415,"h":0.072505,"ar":1.92771},"orig_278":{"s":"btc4_orig","x":0.750585,"y":0.0,"w":0.249415,"h":0.133872,"ar":1.04405},"orig_279":{"s":"btc4_orig","x":0.0,"y":0.173837,"w":0.249415,"h":0.076436,"ar":1.82857},"orig_282":{"s":"btc4_orig","x":0.250195,"y":0.134309,"w":0.249415,"h":0.155492,"ar":0.89888},"orig_288":{"s":"btc4_orig","x":0.50039,"y":0.175803,"w":0.249415,"h":0.072505,"ar":1.92771},"orig_291":{"s":"btc4_orig","x":0.750585,"y":0.179297,"w":0.249415,"h":0.065516,"ar":2.13333},"orig_294":{"s":"btc4_orig","x":0.0,"y":0.33064,"w":0.249415,"h":0.06508,"ar":2.14765},"orig_300":{"s":"btc4_orig","x":0.250195,"y":0.33064,"w":0.249415,"h":0.06508,"ar":2.14765},"orig_303":{"s":"btc4_orig","x":0.50039,"y":0.290238,"w":0.249415,"h":0.145883,"ar":0.95808},"orig_307":{"s":"btc4_orig","x":0.750585,"y":0.331295,"w":0.249415,"h":0.063769,"ar":2.19178},"orig_315":{"s":"btc4_orig","x":0.0,"y":0.491155,"w":0.249415,"h":0.114217,"ar":1.22371},"orig_317":{"s":"btc4_orig","x":0.250195,"y":0.50142,"w":0.249415,"h":0.093689,"ar":1.49184},"orig_342":{"s":"btc4_orig","x":0.50039,"y":0.490718,"w":0.249415,"h":0.115309,"ar":1.21212},"orig_355":{"s":"btc4_orig","x":0.75643,"y":0.436558,"w":0.237334,"h":0.22363,"ar":0.59473},"orig_360":{"s":"btc4_orig","x":0.0,"y":0.740118,"w":0.249415,"h":0.064643,"ar":2.16216},"orig_362":{"s":"btc4_orig","x":0.267342,"y":0.660625,"w":0.214731,"h":0.22363,"ar":0.53809},"orig_363":{"s":"btc4_orig","x":0.50039,"y":0.735969,"w":0.249415,"h":0.072942,"ar":1.91617},"orig_371":{"s":"btc4_orig","x":0.750585,"y":0.714785,"w":0.249415,"h":0.115309,"ar":1.21212},"orig_372":{"s":"btc4_orig","x":0.0,"y":0.884691,"w":0.249415,"h":0.115309,"ar":1.21212},"orig_376":{"s":"btc4_orig","x":0.250195,"y":0.884691,"w":0.249415,"h":0.115309,"ar":1.21212},"thumb_266":{"s":"btc4_th","x":0.0,"y":0.0,"w":0.248139,"h":0.133426,"ar":1.04167},"thumb_270":{"s":"btc4_th","x":0.25062,"y":0.0,"w":0.248139,"h":0.133426,"ar":1.04167},"thumb_277":{"s":"btc4_th","x":0.501241,"y":0.030577,"w":0.248139,"h":0.072272,"ar":1.92308},"thumb_278":{"s":"btc4_th","x":0.751861,"y":0.0,"w":0.248139,"h":0.133426,"ar":1.04167},"thumb_279":{"s":"btc4_th","x":0.0,"y":0.174427,"w":0.248139,"h":0.075747,"ar":1.83486},"thumb_282":{"s":"btc4_th","x":0.25062,"y":0.134816,"w":0.248139,"h":0.154969,"ar":0.89686},"thumb_288":{"s":"btc4_th","x":0.501241,"y":0.175817,"w":0.248139,"h":0.072272,"ar":1.92308},"thumb_291":{"s":"btc4_th","x":0.751861,"y":0.179291,"w":0.248139,"h":0.065323,"ar":2.12766},"thumb_294":{"s":"btc4_th","x":0.0,"y":0.33148,"w":0.248139,"h":0.064628,"ar":2.15054},"thumb_300":{"s":"btc4_th","x":0.25062,"y":0.33148,"w":0.248139,"h":0.064628,"ar":2.15054},"thumb_303":{"s":"btc4_th","x":0.501241,"y":0.291174,"w":0.248139,"h":0.14524,"ar":0.95694},"thumb_307":{"s":"btc4_th","x":0.751861,"y":0.332175,"w":0.248139,"h":0.063238,"ar":2.1978},"thumb_315":{"s":"btc4_th","x":0.0,"y":0.492008,"w":0.248139,"h":0.113273,"ar":1.22699},"thumb_317":{"s":"btc4_th","x":0.25062,"y":0.502432,"w":0.248139,"h":0.09312,"ar":1.49254},"thumb_342":{"s":"btc4_th","x":0.501241,"y":0.491313,"w":0.248139,"h":0.114663,"ar":1.21212},"thumb_355":{"s":"btc4_th","x":0.758065,"y":0.437804,"w":0.235732,"h":0.222377,"ar":0.59375},"thumb_360":{"s":"btc4_th","x":0.0,"y":0.740792,"w":0.248139,"h":0.063933,"ar":2.17391},"thumb_362":{"s":"btc4_th","x":0.26799,"y":0.661571,"w":0.2134,"h":0.222377,"ar":0.5375},"thumb_363":{"s":"btc4_th","x":0.501241,"y":0.736623,"w":0.248139,"h":0.072272,"ar":1.92308},"thumb_371":{"s":"btc4_th","x":0.751861,"y":0.71508,"w":0.248139,"h":0.114663,"ar":1.21212},"thumb_372":{"s":"btc4_th","x":0.0,"y":0.885337,"w":0.248139,"h":0.114663,"ar":1.21212},"thumb_376":{"s":"btc4_th","x":0.25062,"y":0.885337,"w":0.248139,"h":0.114663,"ar":1.21212},"now_266":{"s":"btc4_now","x":0.0,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_270":{"s":"btc4_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_277":{"s":"btc4_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_278":{"s":"btc4_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.166304,"ar":1.67277},"now_279":{"s":"btc4_now","x":0.0,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_282":{"s":"btc4_now","x":0.250098,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_288":{"s":"btc4_now","x":0.500195,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_291":{"s":"btc4_now","x":0.750293,"y":0.166739,"w":0.249707,"h":0.166304,"ar":1.67277},"now_294":{"s":"btc4_now","x":0.0,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_300":{"s":"btc4_now","x":0.250098,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_303":{"s":"btc4_now","x":0.500195,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_307":{"s":"btc4_now","x":0.750293,"y":0.333478,"w":0.249707,"h":0.166304,"ar":1.67277},"now_315":{"s":"btc4_now","x":0.0,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_317":{"s":"btc4_now","x":0.250098,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_342":{"s":"btc4_now","x":0.500195,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_355":{"s":"btc4_now","x":0.750293,"y":0.500218,"w":0.249707,"h":0.166304,"ar":1.67277},"now_360":{"s":"btc4_now","x":0.0,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_362":{"s":"btc4_now","x":0.250098,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_363":{"s":"btc4_now","x":0.500195,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_371":{"s":"btc4_now","x":0.750293,"y":0.666957,"w":0.249707,"h":0.166304,"ar":1.67277},"now_372":{"s":"btc4_now","x":0.0,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277},"now_376":{"s":"btc4_now","x":0.250098,"y":0.833696,"w":0.249707,"h":0.166304,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "btc4_now": "../assets/898dd76c520c0b87ad4140a1.webp",
  "btc4_orig": "../assets/f92b6b686dbe1091366a2339.webp",
  "btc4_th": "../assets/86f47618b47a9c8d86132d8f.jpg",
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
const DATA: Card[] = [{"num":"266","group":"more","title":"Bitcoin (Weekly) - meski bisa retrace ke resistance, posisi Bitcoin tetap bearish","wib":"2026-11-19T22:01","wibLabel":"19 Nov 2026, 22:01 WIB","analisa":"Menurutnya, meski berpotensi retrace ke resistance, Bitcoin tetap dalam posisi bearish: berada di bawah cloud Ichimoku mingguan dan di bawah MA 50/200 mingguan, MACD mulai berbalik turun, dan Di- di atas Di+. Tidak ada yang naik atau turun dalam garis lurus, tetapi jalur keseluruhan lebih rendah. Chart mingguan menunjukkan harga di bawah cloud merah yang melebar, candle terakhir ditandai kuning, dan MA(200) merah yang sempat jadi support kini tertembus.","details":[["Data","BTC 63.560,76 (-1.806,02, -2,76%); Open 65.366,78, High 65.578,19, Low 62.035,13, Prev Close 65.366,78; Ichimoku(9,26,52) 73.611,48, 77.841,49; MA(50) 74.468,31; MA(200) 68.187,12; ADX(14) 23,72, +DI 15,51, -DI 27,70; MACD(12,26,9) -539,055, 598,485, -1.137,540."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2123431365240836113","orig":"Bitcoin-Weekly\n\nIn spite of a potential retrace into resistance, Bitcoin remains in a bearish posture. \n\n- Under weekly Ichimoku cloud\n- Under Weekly 50MA/200MA \n- MACD rolling over\n- Di- over Di+\n\nAgain, nothing goes up or down in a straight line but the overall path is lower.","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_266","now":{"img":"now_266","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"61.902","postDate":"19 Nov 26","last":"47.600","lastDate":"24 Des 26","chg":-23.1,"hi":"64.478","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"270","group":"more","title":"Bitcoin (Weekly) - bounce di MA 200 mingguan mungkin, tetapi Di dan MACD memberi tantangan bearish","wib":"2026-11-14T04:16","wibLabel":"14 Nov 2026, 04:16 WIB","analisa":"Balasan kepada @DrProfitCrypto. Ia mengakui bounce di MA 200 mingguan mungkin terjadi dan BTC masih bertahan di MA 200 mingguan (untuk saat ini), tetapi ada tantangan teknikal lain bagi tesis bullish: Di- mingguan menyilang secara bearish, ditambah konfluensi menyilang ADX. Masalah lain, MACD mingguan sedang bear cross dan berpotensi berbalik di bawah garis tengah, yang menurutnya peristiwa teknikal yang sangat bearish. Begitu MA 200 mingguan hilang, area itu akan menjadi resistance kuat. Kombinasi cross Di-/Di+ dan MACD bear cross terakhir terjadi saat BTC di $110K. Chart mingguan menunjukkan BTC turun ke MA(200) di sekitar 67.600, dengan candle terakhir ditandai kuning.","details":[["Data","BTC 68.660,00 (-6.095,89, -8,15%); Open 74.755,89, High 75.525,15, Low 67.769,70, Prev Close 74.755,89; EMA(20) 75.874,33; MA(50) 75.066,74; MA(200) 67.589,35; ADX(14) 22,56, +DI 17,20, -DI 24,16; MACD(12,26,9) 759,555, 935,411, -175,856."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2121351581446643853","orig":"While a bounce at the weekly 200MA is possible, there are a host of other technical challenges for your bullish thesis to consider…\n\nLet me be genuinely nice here, not to troll, but to explain: \n👇 \nWhile it is true we have held the weekly 200MA (for now), we have a weekly Di- crossing bullishly over the Di- line (with the added confluence of it crossing the ADX). This is bearish on its own right. \n\nBut adding to the bulls problem is the weekly MACD is bear crossing and potentially rolling over below the center line. This would be a massively bearish technical event. \n\nIn other words: Once the weekly 200MA is lost—and it will be—that will become a formidable area of resistance instead of support.\n\nFor reference: The last time we got the combination of a Di-/Di+ AND a MACD bear cross together?\n👇 \nWhen BTC was at $110.\n\nAgain, just trying to be helpful. Hope it works out for you! 😊","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_270","now":{"img":"now_270","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"64.128","postDate":"14 Nov 26","last":"47.600","lastDate":"24 Des 26","chg":-25.77,"hi":"66.055","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"67.589","label":"MA 200 mingguan ~67.589","role":"S"}]},{"num":"277","group":"more","title":"Bitcoin (1M) - MA 20 bulanan (basis BB bulanan) menolak harga di C-Wave 1,272 expanded flat","wib":"2026-10-28T23:04","wibLabel":"28 Okt 2026, 23:04 WIB","analisa":"Balasan. Ia menyarankan menggambar chart bulanan dengan MA 20, yaitu garis basis Bollinger Band bulanan, yang menjadi titik penolakan pada C-Wave 1,272 Expanded Flat. Menurutnya, kembalinya harga ke atas MA mingguan sering menarik posisi long sebelum penurunan berikutnya dimulai, saat MA mingguan itu akan berperan sebagai resistance. Chart bulanan menunjukkan candle ditolak di garis putih (MA 20) yang ditandai X; inset menampilkan chart harian \"Bearish Expanded Flat In a downtrend - Bitcoin\".","details":[["Data","BTC 1M O83.588,27 H87.173,15 L79.162,65 C80.449,71, -3.138,12 (-3,75%); garis MA 20 bulanan putih dengan tanda X di candle penolakan; inset harian expanded flat dengan 1,618 (97.646,53) dan 0 (57.724,33)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2115474741393821981","orig":"@twocryptodogs Please draw a monthly chart with a 20MA. This serves as the basis line of the Monthly BB, which was the point of rejection at our C-Wave 1.272 Expanded Flat.\n\nThe move back over the weekly MAs often attracts long positions before the next downward move begins, at which point the","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_277","now":{"img":"now_277","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"81.268","postDate":"28 Okt 26","last":"47.600","lastDate":"24 Des 26","chg":-41.43,"hi":"81.890","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"278","group":"more","title":"Bitcoin (Daily) - harga kembali di bawah ribbon MA 20/50, resistance baru di 82K","wib":"2026-10-26T22:02","wibLabel":"26 Okt 2026, 22:02 WIB","analisa":"Menurutnya harga Bitcoin kembali berada di bawah ribbon MA 20/50, Di- kembali di atas ADX, dan MACD kembali di bawah garis nol. Bounce jangka pendek mungkin terjadi, tetapi resistance baru berada di 82K. Ia juga mencatat bahwa penutupan hari Minggu menghasilkan Gravestone Doji mingguan; pola ini harus dikonfirmasi sebelum dianggap valid, tetapi tetap perlu diperhatikan. Chart harian menunjukkan BTC 80.315,36 berada sedikit di bawah EMA(20) 81.904,97 dan MA(50) 81.819,42, setelah turun dari area 86.000 pada awal Oktober.","details":[["Data","BTC 80.315,36 (+228,88, +0,29%); Open 80.086,48, High 80.488,39, Low 79.321,89, Prev Close 80.086,48; EMA(20) 81.904,97; MA(50) 81.819,42; MA(200) 72.995,65; ADX(14) 17,67, +DI 16,26, -DI 24,40; MACD(12,26,9) -409,805, -60,619, -349,186; level teks: resistance 82K."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2114734453981364612","orig":"Bitcoin - Daily \n\n• Price back below 20/50MA Ribbon\n• Di- back over ADX \n• MACD back under “0-line”\n• While a near term bounce is possible, the new resistance is at 82K\n\nNotable, Sunday’s close produced a weekly Gravestone Doji. These must be confirmed before they can be","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_278","now":{"img":"now_278","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"80.007","postDate":"26 Okt 26","last":"47.600","lastDate":"24 Des 26","chg":-40.5,"hi":"81.890","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"82.000","label":"Resistance baru 82K","role":"R"}]},{"num":"279","group":"more","title":"Bitcoin (1W) - Bitcoin tidak akan membuat high baru, tetapi low baru","wib":"2026-10-25T08:47","wibLabel":"25 Okt 2026, 08:47 WIB","analisa":"Ia menegaskan Bitcoin tidak akan membuat high baru, melainkan low baru, dan menyebut influencer di X bukan analis teknikal; ia mengklaim telah memanggil setiap puncak dan dasar. Chart mingguan menandai 2017 Top, Bullish Falling Wedge, 2018 Low, -67% Drop ke 2022 Low, 2021 Top, Bearish Rising Wedge, dan \"2025 Top Call at Golden Ratio (Taken from 2018 ->2021 Top -> 2022 Low)\". Kotak kanan atas menunjukkan \".382 Retrace to Weekly GMMA\" dengan panah merah turun, dan inset \"2021 Top Fractal to 2026 Fractal\" menunjukkan pola yang mirip.","details":[["Data","BTC 1W O81.078,50 H87.578,50 L80.047,65 C84.133,50, +3.055,00 (+4,61%); level kanan: 1,618 (125.176,53), 1,382 (116.920,65), 0,786 (111.721,85), 0,618 (95.946,81), 0,5 (86.799,76), 0,382 (81.521,14), 0,236 (73.279,40), 0 (56.896,14); Fib kiri 1 (105.287,65), 0,786 (83.090,18), 0,618 (71.069,29), 0,5 (62.622,47), 0,382 (46.770,01), 0,236 (41.451,31), 0 (27.851,34); 0 (15.467,00)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2114171888553402879","orig":"LET ME SPELL IT OUT FOR YOU!\n\nBITCOIN WILL NOT MAKE A NEW HIGH. IT WILL MAKE A NEW LOW!\n\nALL INFLUENCERS ON X ARE NOT TECHNICAL ANALYSTS. \n\nI HAVE CALLED EVERY TOP AND BOTTOM & ALL WHO DECIDE TO CHALLENGE ME, PLEASE INVITE ME TO YOUR SHILL ZONE, AS I WILL CRUSH YOU!\n\nHave a great","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_279","now":{"img":"now_279","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"80.024","postDate":"25 Okt 26","last":"47.600","lastDate":"24 Des 26","chg":-40.52,"hi":"81.890","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"282","group":"more","title":"Bitcoin (Daily) - pasar sedang membentuk puncak, termasuk Bitcoin yang tidak akan ke rekor baru","wib":"2026-10-22T21:48","wibLabel":"22 Okt 2026, 21:48 WIB","analisa":"Ia menyarankan membaca dua kali posting yang dilampirkan di bawah chart-nya, lalu membacanya lagi. Menurutnya pasar sedang dalam proses membentuk puncak dan pembaca harus bersiap untuk apa yang terjadi berikutnya, termasuk Bitcoin yang menurutnya tidak akan mencapai rekor baru. Chart harian Bitcoin menampilkan serangkaian pola harmonik/gelombang dengan rasio Fibonacci (misalnya 1,704, 1,167, 4,073, 0,683, 4,979) yang menghubungkan swing sejak Mei hingga Oktober; BTC 81.746,98 berada sedikit di bawah EMA(20) 82.612,41 dan di sekitar MA(50) 81.804,09, dengan MACD mendekati garis nol.","details":[["Data","BTC 81.746,98 (-2.288,84, -2,72%); Open 84.035,82, High 84.309,56, Low 81.303,43, Prev Close 84.035,82; EMA(20) 82.612,41; MA(50) 81.804,09; Retrace 5,00%; ADX(14) 18,19, +DI 20,26, -DI 20,47; MACD(12,26,9) 80,492, 254,212, -173,720; Full STO %K(14,3) %D(3) 59,40, 51,57; rasio chart antara lain 1,720, 1,090, 4,979, 0,683, 0,777, 2,324, 0,664, 1,175, 0,512, 4,073, 0,267, 1,167, 1,219, 1,704, 0,953, 0,382, 0,686, 1,629, 0,696."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2113281439378690511","orig":"Although I’m traveling today, it might benefit you to read my attached post under my chart twice (then read it again).\n\nPS-Markets are in the process of topping. Be prepared for what comes next. This includes Bitcoin. (Which isn’t going to new highs)\n\nHave a terrific Thursday! 😊","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_282","now":{"img":"now_282","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"81.312","postDate":"22 Okt 26","last":"47.600","lastDate":"24 Des 26","chg":-41.46,"hi":"81.956","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"288","group":"more","title":"Bitcoin (1W) - complex H&S dengan hidden bearish divergence, Bitcoin dan MSTR akan jauh lebih rendah","wib":"2026-10-13T09:14","wibLabel":"13 Okt 2026, 09:14 WIB","analisa":"Balasan kepada @PEPECHAD42069 dan @saylor. Ia memperingatkan agar tidak terjebak oleh \"charlatan\" yang menurutnya sudah menjual MSTR-nya sementara orang lain mengikutinya seperti pemimpin kultus. Menurutnya Bitcoin dan MSTR akan jauh lebih rendah, dan ini bukan chart bullish. Chart mingguan menunjukkan complex head & shoulders: Left Shoulder 1 dan 2, Double Top = Head of H&S dengan Shooting Star Top 1 dan Top 2, High = Right Shoulder 1, Lower High = Right Shoulder 2, lalu panah merah besar ke bawah. Panel RSI menandai bearish divergence dan hidden bearish divergence dengan higher high; panel stochastic menandai puncak siklus dengan penurunan -30% dan -37% setelah stochastic berbalik.","details":[["Data","BTC 1W O83.678,67 H84.257,71 L80.946,80 C82.425,66, -1.253,01 (-1,50%); garis vertikal \"7th Key Top Call 12th Nov '24\"; -30% dan -37% After Stochastic rolled over; support horizontal sekitar 61.000-65.000."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2109829991240483018","orig":"@PEPECHAD42069 @saylor Don't get burned by a charlatan. I am just trying to help folks, even those that mock. Just remember he sold his MSTR bags and others follow him like a cult leader. Meanwhile Bitcoin & MSTR are going MUCH lower. Anyways, figured I'd help any who care to know. Not a bullish chart","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_288","now":{"img":"now_288","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"83.095","postDate":"13 Okt 26","last":"47.600","lastDate":"24 Des 26","chg":-42.72,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"61.000","label":"Batas bawah support ~61.000","role":"S"},{"v":"65.000","label":"Batas atas support ~65.000","role":"S"}]},{"num":"291","group":"more","title":"Bitcoin (2W) - roadmap siklus dari call sebelumnya: Log Growth Arc, puncak dan dasar siklus Hurst","wib":"2026-10-07T21:39","wibLabel":"7 Okt 2026, 21:39 WIB","analisa":"Balasan kepada @MBurntingz. Ia menjelaskan telah menghapus akun lamanya sehingga tidak ada referensi, lalu membagikan roadmap dari call sebelumnya sebagai bukti, dengan timestamp sebagai receipt. Chart 2 minggu Bitcoin menampilkan Log Growth Arc putih di atas, penanda Cycle Top (2013, 2017, 2021, 2025) dan Cycle Low, serta gelombang sinus siklus Hurst di bawah dengan puncak siklus dan HCL (Hurst Cycle Low); jarak antar siklus sekitar 1491 dan 1400 hari. Legenda: Sine Line = Cycle Tops, Hurst Cycle = Cycle Lows.","details":[["Data","BTC 2W 117.477, -4.218 (-3,47%) (chart dibuat 10 Oct 2026 18:41 UTC; harga di header 117.477 tampaknya dari chart lama); Cycle Top 2013, 2017, 2021, 2025; tanggal penanda 25 Nov '13, 05 Jan '16, 04 Dec '17, 03 Dec '18, 11 Oct '21, 24 Oct '22, 27 Oct '25; 1491 Days, 1400 Days, 1400 Days."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2107843369808359743","orig":"No worries. I totally understand. Plus, I did delete my old account, so no reference. But to be transparent, here is the road map from that prior call. The time stamp is there for my receipt. I honestly left X because I just got tired of the toxicity. Not from you, just in general. I am now back to see if I can help a few since I am quite suspicious of large influencers who continue to wreck their followers. \n\nBTC road map at the top.","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_291","now":{"img":"now_291","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"83.276","postDate":"7 Okt 26","last":"47.600","lastDate":"24 Des 26","chg":-42.84,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"294","group":"more","title":"Bitcoin (2W) - chart siklus asli 2 minggu: Log Growth Arc dan siklus Hurst 1400 hari","wib":"2026-10-07T04:51","wibLabel":"7 Okt 2026, 04:51 WIB","analisa":"Balasan kepada @Shokovanila dan lainnya. Ia mengakui mungkin ada typo saat menggambar chart dan meminta maaf karena chart kurang bagus, hanya tersimpan di ponselnya. Chart 2 minggu Bitcoin menampilkan Log Growth Arc oranye yang menghubungkan Cycle Top 2013, 2017, 2021, dan 2025, Cycle Low, serta gelombang siklus Hurst di bawah dengan Cycle Top dan HCL berjarak 1400 hari. Legenda: Sine Line = Cycle Tops, Hurst Cycle = Cycle Lows.","details":[["Data","BTC 2W 85.581, -175 (-0,20%); tanggal penanda 25 Nov '13, 05 Jan '16, 04 Dec '17, 03 Dec '18, 11 Oct '21, 24 Oct '22, 29 Sep '26; 1400 Days."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2107589667231298014","orig":"@Shokovanila @vinnydif @JupiterFL11 @grok Could’ve been a typo on my end @Shokovanila. I have been known to do that when I am drawing my charts. Plus the “9” key is awfully close to the “0” key on my computer, lol 😂\n\nSorry for the bad chart; it’s just one saved on my phone. Hope this helps","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_294","now":{"img":"now_294","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"83.276","postDate":"7 Okt 26","last":"47.600","lastDate":"24 Des 26","chg":-42.84,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"300","group":"more","title":"Bitcoin (1D) - expanded flat textbook: target antara ekstensi 1,236 dan 1,382 gelombang A, invalidasi hanya di $97.000","wib":"2026-09-25T02:44","wibLabel":"25 Sep 2026, 02:44 WIB","analisa":"Balasan. Dengan pengalaman lebih dari 20 tahun sebagai teknisi pasar, ia menjelaskan bahwa sub-gelombang B kecil dari impuls yang lebih besar bisa disesuaikan dengan urutan Fibonacci, dan garis basis Bollinger Band bulanan sudah ditolak. Sebagai expanded flat textbook, pola ini menargetkan area antara ekstensi 1,236 dan 1,382 gelombang A. Satu-satunya titik invalidasi adalah $97.000, yang akan melampaui tinggi maksimum gelombang C pada pengukuran Fib 1,618. Chart harian berjudul \"Potential Expanded Flat - Bitcoin\" menampilkan gelombang A-B-C, garis hijau naik ke C (5), serta inset skema expanded flat \"In a downtrend\".","details":[["Data","BTC 84.521,35, +316,81 (+0,38%); Fibonacci 1,382 (89.303,63), 1,236 (85.970,87), 1 (80.583,68), 0,786 (75.698,68), 0,618 (71.863,73), 0,5 (67.420,13), 0,382 (64.976,54), 0 (57.756,59); target teks 1,236-1,382; invalidasi $97.000."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2103208996442128554","orig":"With over 20 years of experience as a market technician, I would like to offer some clarity regarding the technical analysis. If the focus is primarily on the smaller count provided as a mere reference, the smaller sub B wave of the larger impulse can be adjusted using Fibonacci sequencing. Additionally, the basis line of the monthly Bollinger Band has been rejected.\n\nAs a textbook expanded flat, this pattern targets between the 1.236 and 1.382 extension of wave A. The only invalidation point is at $97,000, which would exceed the maximum allowed height of wave C at a 1.618 Fib measurement. Based on technical definitions and my track record with Bitcoin's market cycles—including the recent $30,000 move—this structure fits the criteria of an expanded flat.\n\nAgain, not trying to be a jerk. But it’s insulting to a person who does this for a living as opposed to many who simply are influencers that aren’t true technicians.","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_300","now":{"img":"now_300","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"84.035","postDate":"25 Sep 26","last":"47.600","lastDate":"24 Des 26","chg":-43.36,"hi":"87.146","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"97.000","label":"Invalidasi $97.000","role":"I"}]},{"num":"303","group":"more","title":"Bitcoin (1D) - polanya flat dalam bear market yang berlanjut: Bitcoin crash dulu sebelum naik","wib":"2026-09-20T10:08","wibLabel":"20 Sep 2026, 10:08 WIB","analisa":"Ia menjelaskan polanya adalah Bitcoin, yaitu flat dalam bear market yang sedang berlangsung. Setelah bertahun-tahun memanggil puncak dan dasar, ia kembali mengatakan influencer lain salah: Bitcoin crash dulu sebelum naik. Chart harian bertema terang menunjukkan struktur A-B-C dengan sub-gelombang; bagian bawah adalah skema flat A [a][b][c], B [ii]-[v], C [i]-[v] dengan garis stop-loss di atas C, titik short entry saat harga turun kembali menembus garis bawah, dan panah turun, berlabel \"Bear market\".","details":[["Data","BTC 81.670,43, +894,94 (+0,73%) (chart dibuat 18 Sep 2026 16:12 UTC); label A (C), B, C (5), (1)-(4); skema stop-loss dan Short entry."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2101508875425894786","orig":"Here, let me help you.\n\nThe pattern is Bitcoin; it is a flat in an ongoing bear market.\n\nAfter calling tops and bottoms for years, I am here once again to tell you that your brilliant influencers are all wrong.\n\nBitcoin crashes before it rises.\n\nG'day and goodnight.","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_303","now":{"img":"now_303","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"81.143","postDate":"20 Sep 26","last":"47.600","lastDate":"24 Des 26","chg":-41.34,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"307","group":"more","title":"Bitcoin / USD (2W) - sine line dan siklus Hurst menandai setiap puncak dan dasar Bitcoin sejak 2011","wib":"2026-09-15T23:30","wibLabel":"15 Sep 2026, 23:30 WIB","analisa":"Balasan kepada Peter Brandt (@PeterLBrandt): menurutnya sine line dan siklus Hurst cukup prediktif untuk Bitcoin dan telah tepat menandai setiap puncak dan dasar sejak 2011. Chart 2 minggu menampilkan Log Growth Arc di atas puncak siklus 2013, 2017, 2021, dan 2025, dengan cycle low di antaranya. Panel bawah berisi gelombang: Sine Line = Cycle Tops (titik merah) dan Hearst (Hurst) Cycle = Cycle Lows (panah hijau), dengan tanggal 25 Nov '13, 08 Jan '15, 18 Dec '17, 03 Dec '18, 08 Nov '21, dan proyeksi berikutnya 10 Nov '25.","details":[["Data","BTCUSD 108.929 (+101, +0,09%) pada chart (dibuat 31 Aug 2025); Log Growth Arc; Cycle Top 2013, 2017, 2021, 2025; tanggal siklus 25 Nov '13, 08 Jan '15, 18 Dec '17, 03 Dec '18, 08 Nov '21, 10 Nov '25."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2099898657315131781","orig":"@PeterLBrandt They have been fairly predictive with Bitcoin, Peter. Sine line and Hurst cycles have nailed every top and bottom for this one since 2011. Hoping all is well. 😊","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_307","now":{"img":"now_307","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"75.613","postDate":"15 Sep 26","last":"47.600","lastDate":"24 Des 26","chg":-37.05,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"315","group":"more","title":"Bitcoin (Daily) - Bitcoin bertahan saat saham turun; base case bertahan selama 57,8K belum ditembus","wib":"2026-07-18T01:25","wibLabel":"18 Jul 2026, 01:25 WIB","analisa":"Menurutnya, saat pasar saham turun, Bitcoin justru bertahan, dan seperti disebut di banyak posting, ini berpotensi membuat trader bearish salah langkah. Meski sinyal Di- hilang (kembali di atas ADX), Bitcoin masih diperdagangkan di atas MA 20/50 yang penting. Selama 57,8K belum ditembus, base case-nya tetap berlaku, yaitu rally countertrend dari swing low. Chart harian menunjukkan BTC 63.956,75 berada di atas EMA(20) 63.349,75 dan MA(50) 63.718,27, tetapi di bawah MA(200) 73.286,48.","details":[["Data","BTC 63.956,75 (+173,74, +0,27%); Open 63.783,01, High 64.194,17, Low 62.474,94, Prev Close 63.783,01; EMA(20) 63.349,75; MA(50) 63.718,27; MA(200) 73.286,48; ADX(14) 23,51, +DI 14,83, -DI 26,47; MACD(12,26,9) 100,973, -244,316, 345,288; level teks: 57,8K."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2078184445266235395","orig":"As equity markets fall, Bitcoin is actually hanging in there! As mentioned in many posts, this has the potential to wrong foot bearish traders.  While we lost the Di- (back over ADX), Bitcoin still trades over the key 20/50MA’s. Until I see 57.8K taken out, my base case remains.","asset":"BTC","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_315","now":{"img":"now_315","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"64.797","postDate":"18 Jul 26","last":"47.600","lastDate":"24 Des 26","chg":-26.54,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"57.800","label":"Level 57,8K","role":"S"}]},{"num":"317","group":"more","title":"Bitcoin (Daily) - base case rally countertrend, potensi inverted H&S, invalidasi di bawah 57,8K","wib":"2026-07-14T21:28","wibLabel":"14 Jul 2026, 21:28 WIB","analisa":"Update Bitcoin harian. Base case tidak berubah: ia masih melihat rally countertrend dari swing low, dengan potensi inverted head & shoulders yang sedang terbentuk. Jika harga menembus MA 20/50, bull mengambil kendali; jika 57,8K hilang, ia salah dan harga akan lebih rendah. Chart harian menunjukkan BTC 63.756,57 berada di atas EMA(20) 62.959,69 tetapi sedikit di bawah MA(50) 64.318,88, dan jauh di bawah MA(200) 73.632,23.","details":[["Data","BTC 63.756,57 (+1.489,30, +2,39%); Open 62.267,27, High 64.114,16, Low 62.205,86, Prev Close 62.267,27; EMA(20) 62.959,69; MA(50) 64.318,88; MA(200) 73.632,23; MACD(12,26,9) -177,668, -569,696, 392,028; level teks: 57,8K."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2077037548254204013","orig":"Bitcoin Update - Daily\n\n• Base case hasn’t changed; still see a countertrend rally from swing low  \n• Potential inverted H&S forming  \n• Break 20MA/50MA, bulls take control  \n• Lose 57.8K, I’m wrong & we go lower  \n\nHave a terrific Tuesday! 😊","asset":"BTC","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_317","now":{"img":"now_317","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"64.956","postDate":"14 Jul 26","last":"47.600","lastDate":"24 Des 26","chg":-26.72,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"57.800","label":"Invalidasi 57,8K","role":"I"}]},{"num":"342","group":"more","title":"Bitcoin (Daily) - chart harian rusak secara struktural dan teknikal, low terakhir masih jauh (A530)","wib":"2026-03-26T00:58","wibLabel":"26 Mar 2026, 00:58 WIB","analisa":"Ia menyebut chart harian Bitcoin ini sederhana, tetapi rusak secara struktural dan teknikal. Menurutnya 7th Key memanggil puncaknya, lalu Bitcoin turun 52% dari high Oktober. Terlepas dari pump jangka pendek apa pun, low terakhir masih jauh. Ia juga menyindir influencer besar yang terus-menerus salah. Chart harian StockCharts menunjukkan BTC jatuh dari sekitar 126K pada Oktober 2025 ke sekitar 60K pada Februari 2026, lalu rebound ke sekitar 70,8K, tetapi masih jauh di bawah MA(200) di sekitar 92K. MACD baru saja bear cross.","details":[["Data","BTC 70.833,91 (+0,43%, +301,80); Open 70.532,10, High 72.021,21, Low 70.378,93, Prev Close 70.532,10; EMA(20) 70.296,61; MA(50) 68.948,33; MA(200) 91.983,97; ADX(14) 17,71, +DI 24,54, -DI 20,00; MACD(12,26,9) 83,258, 90,735, -7,477; Volume 16.881; penurunan 52% dari high Oktober menurut teks."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2036865225459130732","orig":"Bitcoin \n\nJust a simple daily chart that’s structurally & technically broken. \n\n7th 🔑 called THE top & Bitcoin subsequently fell 52% from the October high. Regardless of ANY short term pumps, THE low is far from in. \n\n(Meanwhile large influencers continue to be dead wrong. 😑)","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_342","now":{"img":"now_342","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"68.792","postDate":"26 Mar 26","last":"47.600","lastDate":"24 Des 26","chg":-30.81,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"355","group":"more","title":"Bitcoin (6W) - siklus Hurst: puncak 2025 di logarithmic price arc, berikutnya bear low","wib":"2026-02-15T04:19","wibLabel":"15 Feb 2026, 04:19 WIB","analisa":"Balasan kepada @cryptofergani: \"No\". Chart 6 minggu Bitcoin menampilkan \"Logarithmic Price Arc\" yang menghubungkan puncak siklus 2013, 2017, 2021, dan 2025 (segitiga merah). Di bawah, garis sinus kuning menandai puncak (\"Sine line = Tops\") dan garis merah menandai bear low siklus Hurst (\"Hurst cycle = Bear Lows\"), dengan segitiga putih di lembah siklus. Setelah puncak 2025, siklus berikutnya mengarah ke bear low.","details":[["Data","BTC 107.655 (+326, +0,30%); label 2013, 2017, 2021, 2025; Logarithmic Price Arc; Hurst cycle = Bear Lows; Sine line = Tops."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2022782702311674174","orig":"@cryptofergani No","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_355","now":{"img":"now_355","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"68.788","postDate":"15 Feb 26","last":"47.600","lastDate":"24 Des 26","chg":-30.8,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"360","group":"more","title":"Bitcoin (6h) - Wyckoff bekerja juga di puncak: distribusi Schematic #1 Bitcoin","wib":"2026-02-10T01:14","wibLabel":"10 Feb 2026, 01:14 WIB","analisa":"Balasan kepada @TonySeverinoCMT: \"They work great at the top as well, lol\", sambil memuji receipt Tony. Chart 6 jam Bitcoin menampilkan skema distribusi Wyckoff: BC, ST, AR, UT di Phase A-B, lalu UTAD dan Test pada Oct 5/6 di garis resistance sekitar 124-126K, diikuti LPSY di Phase D dan SOW yang menembus support sekitar 107-110K. Setelah itu harga jatuh ke sekitar 78K pada Februari 2026, lalu rebound ke 70.514,9. Inset kanan menampilkan \"Distribution Schematic #1: Wyckoff Events and Phases\".","details":[["Data","BTC 70.514,9 (+216,1, +0,31%); label BC, ST, AR, UT, UTAD, Test, LPSY, SOW; Phase A-E; Resistance Lines ~124-126K; Support Lines ~107-112K; garis oranye \"100 BTC\" di 100.953,6; low ~78K."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2020924291022454966","orig":"@TonySeverinoCMT They work great at the top as well, lol 😂 \n\nHoping all is well your way Tony! \n\nPS-Excellent receipt you have there!🧾","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_360","now":{"img":"now_360","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"68.794","postDate":"10 Feb 26","last":"47.600","lastDate":"24 Des 26","chg":-30.81,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"125.000","label":"Resistance ~124-126K","role":"R"},{"v":"108.000","label":"Support ~107-110K","role":"S"}]},{"num":"362","group":"more","title":"Bitcoin (1h) - hidden bullish divergence menandakan pit stop untuk bounce, sebelum jadi \"kawah berasap\"","wib":"2026-02-06T08:25","wibLabel":"6 Feb 2026, 08:25 WIB","analisa":"Menanggapi @TheMoneyWeekly. Menurutnya, sebelum semuanya selesai, Bitcoin akan menjadi kawah berasap dari harga saat ini, tetapi hidden bullish divergence ini menunjukkan bahwa ini adalah pit stop untuk bounce. Chart 1 jam Bitcoin menunjukkan harga turun dari sekitar 85K pada 30 Januari ke sekitar 60K pada 6 Februari, lalu rebound ke 64.118. Panel RSI menunjukkan low yang lebih tinggi sementara harga membuat low lebih rendah (hidden bullish divergence, garis hijau), dan panel MACD di bawah.","details":[["Data","BTC 64.118 (+1.323, +2,11%); garis merah turun dari ~76K ke ~60K; RSI hidden bullish divergence antara ~12 dan ~20; MACD sekitar -2.400."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2019583101341675950","orig":"@TheMoneyWeekly Before it’s all said and done Bitcoin will be a smoldering crater of its current price but this hidden bullish divergence suggests this is our pit stop to bounce","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_362","now":{"img":"now_362","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"70.555","postDate":"6 Feb 26","last":"47.600","lastDate":"24 Des 26","chg":-32.53,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"363","group":"more","title":"Bitcoin (Daily) - bukti call puncak 2021: koreksi Irregular ABC 5-3-5","wib":"2026-02-05T00:42","wibLabel":"5 Feb 2026, 00:42 WIB","analisa":"Ia membagikan bukti (receipt) call puncak 2021-nya, saat kebanyakan orang menyebutnya badut, untuk menunjukkan bahwa mereka tidak bermain-main dengan pasar. Chart dari masa puncak 2021 menampilkan hitungan gelombang Elliott dengan \"5th Wave Top\" dan koreksi \"Irregular ABC Correction 5-3-5\" yang disorot kuning, berlabel (A), (B), (C), serta catatan \"99% of Technicians will miss this\" dan garis putus-putus horizontal di 66.990,25. Sebagai catatan tambahan, jika BTC menembus 72K, zona bull/bear akan tertembus dan rally retrace akan datang dari level yang lebih rendah.","details":[["Data","BTC/USD 1D; level garis putus-putus 66.990,25; label kanan BTCUSD 41.624,41; OHLC chart O 41.851,98, H 42.256,55, L 39.558,70, C 41.624,41 (-251,40, -0,60%); label chart: 5th Wave Top, Irregular ABC Correction 5-3-5, (A), (B), (C); level teks: 72K."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2019104180611477877","orig":"2021 top call. ☎️ \n\nMost called me a clown. 🤡 \n\nBut here’s the receipt 🧾 \n\nWant to make sure people understand we don’t play games with markets, we win at them! \n\nPS-If $BTC breaks 72K then the bull/bear zone will be breached & retrace rally comes from lower level\n\nHave a","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_363","now":{"img":"now_363","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"62.702","postDate":"5 Feb 26","last":"47.600","lastDate":"24 Des 26","chg":-24.09,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"66.990","label":"Garis putus-putus 66.990","role":"N"},{"v":"72.000","label":"Level 72K","role":"R"}]},{"num":"371","group":"more","title":"Bitcoin (Daily) - MA 50 di 90,3K wajib bertahan, jika tidak jalannya jauh ke bawah","wib":"2026-01-20T21:23","wibLabel":"20 Jan 2026, 21:23 WIB","analisa":"Menurutnya MA 50 di 90,3K adalah level yang wajib dipertahankan Bitcoin; jika tidak, jalannya jauh ke bawah. Chart harian menunjukkan BTC 90.770,60 berada sedikit di atas MA(50) 90.395,60 dan di bawah EMA(20) 92.366,21, setelah turun dari puncak Oktober di atas 125K; MA(200) berada di 106.656,39. Panel atas menunjukkan kinerja relatif BTC terhadap VanEck Total Stock Market ETF di -21,46%.","details":[["Data","BTC 90.770,60 (-1.798,84, -1,94%); Open 92.569,44, High 92.813,52, Low 90.600,67, Prev Close 92.569,44; EMA(20) 92.366,21; MA(50) 90.395,60; MA(200) 106.656,39; MACD(12,26,9) 951,219, 1.093,171, -141,952; relatif vs VTI -21,46%; level teks: 90,3K."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2013618409246691714","orig":"The 50MA @ 90.3K is a must hold for Bitcoin… \n\nOtherwise, it’s a long way down.","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_371","now":{"img":"now_371","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"88.311","postDate":"20 Jan 26","last":"47.600","lastDate":"24 Des 26","chg":-46.1,"hi":"91.100","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"90.300","label":"MA 50 90,3K","role":"S"}]},{"num":"372","group":"more","title":"Bitcoin (Daily) - rejection di MA 100, puncak sudah terjadi sejak 6 Oktober","wib":"2026-01-19T08:10","wibLabel":"19 Jan 2026, 08:10 WIB","analisa":"Menurutnya, jaga tetap sederhana maka Anda akan lebih sering menang dan lebih jarang kalah. Pada chart harian Bitcoin, ia menyoroti rejection di MA 100 (ditandai panah merah). Sebagai catatan tambahan, puncak sudah terjadi sejak 6 Oktober. Chart menunjukkan BTC 92.655,38 turun dari MA(100) 96.175,36, di atas EMA(20) 92.542,36 dan MA(50) 90.307,95; RSI 52,08.","details":[["Data","BTC 92.655,38 (-986,71, -1,05%); Open 93.642,09, High 93.642,84, Low 92.119,72, Prev Close 93.642,09; EMA(20) 92.542,36; MA(50) 90.307,95; MA(100) 96.175,36; RSI(14) 52,08; MACD(12,26,9) 1.258,648, 1.130,031, 128,617."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2013056411001856159","orig":"Keep it simple and you’ll win more and lose less… 😊 \n\nBitcoin - Daily \n\nRejection at the 100MA 🙅‍♂️ \n\nPS-The tops been in since October 6th","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_372","now":{"img":"now_372","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"92.554","postDate":"19 Jan 26","last":"47.600","lastDate":"24 Des 26","chg":-48.57,"hi":"92.798","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"376","group":"more","title":"Bitcoin (Daily) - level kunci harian adalah MA 50, sejauh ini bertahan","wib":"2026-01-08T23:05","wibLabel":"8 Jan 2026, 23:05 WIB","analisa":"Menurutnya level kunci harian Bitcoin adalah MA 50, dan sejauh ini level itu bertahan. Chart harian menunjukkan BTC 90.638,01 berada di atas EMA(20) 90.025,56 dan MA(50) 89.198,18, tetapi jauh di bawah MA(200) 106.503,10. Panel atas menunjukkan kinerja relatif BTC terhadap VanEck Total Stock Market ETF di -28,54%.","details":[["Data","BTC 90.638,01 (-649,11, -0,71%); Open 91.287,12, High 91.578,27, Low 89.212,31, Prev Close 91.287,12; EMA(20) 90.025,56; MA(50) 89.198,18; MA(200) 106.503,10; MACD(12,26,9) 569,992, 509,992, 60,000; relatif vs VTI -28,54%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2009295369616683069","orig":"Bitcoin\n\n🔑 Key level Daily = 50MA 🔑 \n\nSo far, she’s holding.","asset":"BTC","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_376","now":{"img":"now_376","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"91.027","postDate":"8 Jan 26","last":"47.600","lastDate":"24 Des 26","chg":-47.71,"hi":"97.861","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"89.198","label":"MA 50 ~89.198","role":"S"}]}];

const ASSETS = ["BTC"];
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
    <Page title="Bitcoin bagian 4 | @JTheretohelp1" summary="Chart Bitcoin dari @JTheretohelp1 (postingan 264–388), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN 264–388 · JAN 2026 – NOV 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Bitcoin bagian 4</div>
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
