import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_264":{"s":"makro3_orig","x":0.0,"y":0.0,"w":0.249415,"h":0.115636,"ar":1.3913},"orig_271":{"s":"makro3_orig","x":0.250195,"y":0.010307,"w":0.249415,"h":0.095023,"ar":1.69312},"orig_301":{"s":"makro3_orig","x":0.50039,"y":0.020362,"w":0.249415,"h":0.074912,"ar":2.14765},"orig_306":{"s":"makro3_orig","x":0.750585,"y":0.016591,"w":0.249415,"h":0.082453,"ar":1.95122},"orig_308":{"s":"makro3_orig","x":0.012081,"y":0.116139,"w":0.225253,"h":0.257416,"ar":0.56445},"orig_312":{"s":"makro3_orig","x":0.250195,"y":0.177728,"w":0.249415,"h":0.133987,"ar":1.20075},"orig_318":{"s":"makro3_orig","x":0.50039,"y":0.203369,"w":0.249415,"h":0.082956,"ar":1.93939},"orig_320":{"s":"makro3_orig","x":0.750585,"y":0.211916,"w":0.249415,"h":0.065862,"ar":2.44275},"orig_322":{"s":"makro3_orig","x":0.0,"y":0.461036,"w":0.249415,"h":0.083459,"ar":1.92771},"orig_329":{"s":"makro3_orig","x":0.250195,"y":0.453746,"w":0.249415,"h":0.097788,"ar":1.64524},"orig_339":{"s":"makro3_orig","x":0.517927,"y":0.374057,"w":0.214341,"h":0.257416,"ar":0.53711},"orig_340":{"s":"makro3_orig","x":0.762666,"y":0.374057,"w":0.224864,"h":0.257416,"ar":0.56348},"orig_344":{"s":"makro3_orig","x":0.0,"y":0.705882,"w":0.249415,"h":0.109351,"ar":1.47126},"orig_350":{"s":"makro3_orig","x":0.267342,"y":0.631976,"w":0.214731,"h":0.257416,"ar":0.53809},"orig_357":{"s":"makro3_orig","x":0.50039,"y":0.728255,"w":0.249415,"h":0.064857,"ar":2.48062},"orig_361":{"s":"makro3_orig","x":0.767732,"y":0.631976,"w":0.214731,"h":0.257416,"ar":0.53809},"orig_365":{"s":"makro3_orig","x":0.0,"y":0.889894,"w":0.249415,"h":0.110106,"ar":1.46119},"thumb_264":{"s":"makro3_th","x":0.0,"y":0.0,"w":0.248139,"h":0.115292,"ar":1.38889},"thumb_271":{"s":"makro3_th","x":0.25062,"y":0.010408,"w":0.248139,"h":0.094476,"ar":1.69492},"thumb_301":{"s":"makro3_th","x":0.501241,"y":0.020016,"w":0.248139,"h":0.07446,"ar":2.15054},"thumb_306":{"s":"makro3_th","x":0.751861,"y":0.016813,"w":0.248139,"h":0.081665,"ar":1.96078},"thumb_308":{"s":"makro3_th","x":0.012407,"y":0.116894,"w":0.223325,"h":0.256205,"ar":0.5625},"thumb_312":{"s":"makro3_th","x":0.25062,"y":0.177742,"w":0.248139,"h":0.133707,"ar":1.1976},"thumb_318":{"s":"makro3_th","x":0.501241,"y":0.203363,"w":0.248139,"h":0.082466,"ar":1.94175},"thumb_320":{"s":"makro3_th","x":0.751861,"y":0.21217,"w":0.248139,"h":0.065653,"ar":2.43902},"thumb_322":{"s":"makro3_th","x":0.0,"y":0.461169,"w":0.248139,"h":0.083267,"ar":1.92308},"thumb_329":{"s":"makro3_th","x":0.25062,"y":0.453963,"w":0.248139,"h":0.097678,"ar":1.63934},"thumb_339":{"s":"makro3_th","x":0.51861,"y":0.3747,"w":0.2134,"h":0.256205,"ar":0.5375},"thumb_340":{"s":"makro3_th","x":0.764268,"y":0.3747,"w":0.223325,"h":0.256205,"ar":0.5625},"thumb_344":{"s":"makro3_th","x":0.0,"y":0.706165,"w":0.248139,"h":0.108887,"ar":1.47059},"thumb_350":{"s":"makro3_th","x":0.26799,"y":0.632506,"w":0.2134,"h":0.256205,"ar":0.5375},"thumb_357":{"s":"makro3_th","x":0.501241,"y":0.728583,"w":0.248139,"h":0.064051,"ar":2.5},"thumb_361":{"s":"makro3_th","x":0.769231,"y":0.632506,"w":0.2134,"h":0.256205,"ar":0.5375},"thumb_365":{"s":"makro3_th","x":0.0,"y":0.890312,"w":0.248139,"h":0.109688,"ar":1.45985},"now_264":{"s":"makro3_now","x":0.0,"y":0.0,"w":0.249707,"h":0.199582,"ar":1.67277},"now_271":{"s":"makro3_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.199582,"ar":1.67277},"now_301":{"s":"makro3_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.199582,"ar":1.67277},"now_306":{"s":"makro3_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.199582,"ar":1.67277},"now_308":{"s":"makro3_now","x":0.0,"y":0.200104,"w":0.249707,"h":0.199582,"ar":1.67277},"now_312":{"s":"makro3_now","x":0.250098,"y":0.200104,"w":0.249707,"h":0.199582,"ar":1.67277},"now_318":{"s":"makro3_now","x":0.500195,"y":0.200104,"w":0.249707,"h":0.199582,"ar":1.67277},"now_320":{"s":"makro3_now","x":0.750293,"y":0.200104,"w":0.249707,"h":0.199582,"ar":1.67277},"now_322":{"s":"makro3_now","x":0.0,"y":0.400209,"w":0.249707,"h":0.199582,"ar":1.67277},"now_329":{"s":"makro3_now","x":0.250098,"y":0.400209,"w":0.249707,"h":0.199582,"ar":1.67277},"now_339":{"s":"makro3_now","x":0.500195,"y":0.400209,"w":0.249707,"h":0.199582,"ar":1.67277},"now_340":{"s":"makro3_now","x":0.750293,"y":0.400209,"w":0.249707,"h":0.199582,"ar":1.67277},"now_344":{"s":"makro3_now","x":0.0,"y":0.600313,"w":0.249707,"h":0.199582,"ar":1.67277},"now_350":{"s":"makro3_now","x":0.250098,"y":0.600313,"w":0.249707,"h":0.199582,"ar":1.67277},"now_357":{"s":"makro3_now","x":0.500195,"y":0.600313,"w":0.249707,"h":0.199582,"ar":1.67277},"now_361":{"s":"makro3_now","x":0.750293,"y":0.600313,"w":0.249707,"h":0.199582,"ar":1.67277},"now_365":{"s":"makro3_now","x":0.0,"y":0.800418,"w":0.249707,"h":0.199582,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "makro3_now": "../assets/3b24d81b7e61dea25aa0d8f5.webp",
  "makro3_orig": "../assets/cd86b133baae60da841b2add.webp",
  "makro3_th": "../assets/f27c8de349fca18e858544c6.webp",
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
const DATA: Card[] = [{"num":"264","group":"more","title":"Rice Futures Chicago - harga beras menuju zona resistance kotak putus-putus setelah reli lebih dari dua kali lipat","wib":"2026-12-10T02:02","wibLabel":"10 Des 2026, 02:02 WIB","analisa":"Ia menulis bahwa di luar AI dan kripto ada aset lain yang diam-diam memberi return kuat; posisi long Rice futures selama setahun terakhir menghasilkan lebih dari dua kali lipat. Chart harga Rice futures Chicago sejak 1990-an menunjukkan reli tajam dari sekitar 10 menuju zona resistance kotak putus-putus di sekitar 18-19,5 yang sebelumnya menahan harga pada 2008 dan 2021-2022, ditandai panah hijau.","details":[["Data","Harga beras mendekati kotak resistance ~18-19,5; puncak historis >20 (2008)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2130739824093233639","orig":"While many traders and investors react to every news cycle—chasing AI stocks like a cat with a laser pointer or riding the volatility of crypto—there are plenty of other assets quietly generating strong returns.\n\nFor example, taking a long position in Rice futures over the past year would have more than doubled your investment. Believe it or not, I am currently long on a couple of names that aren't even on the radar of 99% of the investing public.\n\nThe takeaway? Regardless of whether markets are overall bearish or bullish, there are always good investment opportunities. You just need to look past the noise and madness of the crowd.\n\nGood luck with the upcoming FOMC meeting. Remember, the market will find its level regardless of what Warsh and company communicate. Stay focused on the charts—they speak the loudest to those willing to listen.\n\nSource: Bloomberg","asset":"Lainnya","tf":"Bulanan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_264","now":{"img":"now_264","label":"Rice futures CBOT ZR=F (Yahoo Finance)","postClose":"18,44","postDate":"10 Des 26","last":"19,85","lastDate":"23 Des 26","chg":7.62,"hi":"19,86","lo":"18,17","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"18,00","label":"Batas bawah kotak resistance ~18","role":"R"},{"v":"19,50","label":"Batas atas kotak resistance ~19,5","role":"R"}]},{"num":"271","group":"more","title":"Indeks Dollar Bloomberg / DXY - menunggu breakout dari range harian, kejutan bagi bear dollar","wib":"2026-11-11T07:22","wibLabel":"11 Nov 2026, 07:22 WIB","analisa":"Menurutnya mereka sudah memperingatkan soal ini dan sedikit yang mendengarkan, dengan bukti posting sebelumnya yang dikutip. Kini ia menunggu breakout dari range harian, yang kemungkinan menjadi kejutan tidak menyenangkan bagi bear dollar. Jika range ini breakout, dampaknya bisa terasa pada aset yang bergerak berlawanan dengan dollar. Chart Bloomberg Dollar Spot Index menunjukkan area range yang diarsir oranye sejak pertengahan 2025, dengan harga terakhir 1.228,47 yang dilingkari hijau di dekat batas atas range.","details":[["Data","Bloomberg Dollar Spot Index 1.228,47; range harian kira-kira 1.185-1.230 (area arsiran); lingkaran hijau pada harga terakhir."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2120311261694955555","orig":"DXY \n\nWe warned about this, few listened. (receipt for reference)\n\nNow we watch for a breakout from a daily range, which will likely present a rude awakening for Dollar bears. \n\nFurthermore, if this range breaks out, it could have implications towards assets that move opposite","asset":"DXY/FX","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_271","now":{"img":"now_271","label":"DXY (Yahoo Finance)","postClose":"102,9","postDate":"11 Nov 26","last":"106,2","lastDate":"24 Des 26","chg":3.24,"hi":"106,7","lo":"102,8","events":[],"offchart":[],"note":"Chart asli memakai Bloomberg Dollar Spot Index; chart harga sekarang memakai DXY sebagai pengganti."},"levels":[]},{"num":"301","group":"more","title":"US Dollar Index / DXY vs imbal hasil 10 tahun (2W) - divergensi bisa ditutup dengan risk-off besar saat dollar menyusul","wib":"2026-09-24T06:48","wibLabel":"24 Sep 2026, 06:48 WIB","analisa":"Balasan. Menurutnya sejak low 2020 ada korelasi yang cukup baik antara imbal hasil dan dollar: garis biru = imbal hasil 10 tahun, garis putih = DXY. Lingkaran hijau bisa diabaikan karena hanya puncak BTC. Divergensi itu bisa tertutup dalam risk-off besar saat dollar menyusul dan imbal hasil turun. Chart 2 minggu DXY menunjukkan Multi-Year Price Channel menaik, label Bottom, lingkaran hijau, panah putih, area hijau besar, serta inset skema \"Bottom Broadening Wedge\".","details":[["Data","DXY 2W 101,143, +0,029 (+0,03%); Multi-Year Price Channel; Bottom Broadening Wedge."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2102908077158654259","orig":"@DopaPrana64 Technically, since 2020’s low there’s been a decent correlation with yields and the Buck. \n\nBlue line = 10-year yields \nWhite line = DXY\n\nIgnore the green circle’s as those are just BTC tops.  🟢 \n\nIt could be that the divergence closes in a massive risk off as the buck catches","asset":"DXY/FX","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_301","now":{"img":"now_301","label":"DXY (Yahoo Finance)","postClose":"101,3","postDate":"24 Sep 26","last":"106,2","lastDate":"24 Des 26","chg":4.9,"hi":"106,7","lo":"100,9","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"306","group":"more","title":"US 10-Year Treasury Yield (2D) - puncak gelombang 3 di sekitar 5,01%, lalu gelombang 5 ke 5,20-5,23%","wib":"2026-09-16T01:52","wibLabel":"16 Sep 2026, 01:52 WIB","analisa":"Balasan yang menjelaskan interpretasinya: dengan posisi short tinggi dan oscillator stretched, kenaikan suku bunga akan membuat obligasi jangka panjang rally (yield turun). Ia memperkirakan puncak gelombang ketiga di sekitar daily high hari itu (5,01%) sebelum retrace ke low gelombang keempat (target ke ribbon MA 20/50), lalu gelombang kelima yang menembus resistance yang ia overlay menuju sekitar 5,20-5,23%, berdasarkan target Fibonacci. Jika 5,01% ditembus dan bertahan dengan candle mingguan, gelombang 3 belum selesai dan yield langsung menuju 5,2%. Chart 2 hari menunjukkan yield naik tajam sepanjang 2026 lewat garis tren kuning, mendekati garis merah resistance horizontal sekitar 5,01; panah merah menandai low November 2025, puncak sebelumnya, dan resistance di kanan.","details":[["Data","US10Y O 4,98, H 5,01, L 4,95, C 5,00 (+0,02, +0,42%); resistance horizontal ~5,01; level teks 5,01%, 5,20-5,23%, 5,2%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2099934473181622319","orig":"The interpretation is that with shorts high and oscillators stretched, a rate hike would cause the long end to rally. My “I wouldn’t be shocked” phrasing is how I speak and post. Where I’m from, it easily means a short-term rally is likely.\n\nFWIW, 7th Key has called the 10-year tick for tick in my community (among many other asset classes). I’m merely expressing my musings here.\n\nWhy would I give all my trade calls away for free? I have a business to run and have never felt compelled to give away my hard work to those who don’t appreciate or insult it. My reward is my portfolio balance. Nothing more, nothing less.\n\nIf you want specifics: I expect a third-wave top at or around today’s daily high (5.01%) before any retrace to a fourth-wave low (targets to the 20/50 MA ribbon). Then a move up to a fifth wave that breaks the current resistance I’ve overlaid below to roughly 5.20-5.23%. That’s based solely on Fib targets that have nailed every turn thus far.\n\nLastly, and it’s incredibly important: Should 5.01% break and hold with a weekly candle, then the 3rd wave isn’t complete and we go directly to 5.2%","asset":"Obligasi/yield","tf":"Lainnya","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_306","now":{"img":"now_306","label":"US10Y yield (Yahoo Finance)","postClose":"5,01","postDate":"16 Sep 26","last":"5,03","lastDate":"23 Des 26","chg":0.44,"hi":"5,36","lo":"4,80","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"5,01","label":"Puncak gelombang 3 ~5,01%","role":"R"},{"v":"5,20","label":"Target gelombang 5 ~5,20%","role":"T"}]},{"num":"308","group":"more","title":"US Dollar Index / DXY (1M) - versi chart yang lebih jelas: bottom broadening wedge di DXY bulanan","wib":"2026-09-15T01:31","wibLabel":"15 Sep 2026, 01:31 WIB","analisa":"Balasan kepada @grok yang berterima kasih karena membuat chart-nya lebih mudah dibaca. Chart bulanan DXY sejak 2022 menunjukkan channel menaik besar (garis putih) dan struktur wedge yang melebar ke bawah (garis oranye) sejak 2023, dengan inset skema \"Bottom Broadening Wedge\". Panah merah menandai puncak di garis atas wedge, panah hijau menandai dasar di garis bawah, dan panah putih di kanan menunjuk area sekitar 96 di garis bawah channel besar.","details":[["Data","DXY 99,423 (+0,329, +0,33%); channel menaik; garis wedge oranye; inset Bottom Broadening Wedge."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2099566710709723637","orig":"@grok for the win in making my chart a bit more legible. Thanks. 🙏","asset":"DXY/FX","tf":"Bulanan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_308","now":{"img":"now_308","label":"DXY (Yahoo Finance)","postClose":"99,65","postDate":"15 Sep 26","last":"106,2","lastDate":"24 Des 26","chg":6.62,"hi":"106,7","lo":"99,54","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"312","group":"more","title":"US 30-Year Treasury Yield (Weekly) - yield 30 tahun sedang breakout, makin memberatkan peminjam","wib":"2026-08-03T22:10","wibLabel":"3 Agu 2026, 22:10 WIB","analisa":"Menurutnya yield 30 tahun sedang breakout. Sementara bull saham memainkan \"taco trade\" ke-47 dalam jangka pendek, yield menjadi makin memberatkan bagi peminjam, termasuk biaya pinjaman Pemerintah Federal. Chart mingguan menunjukkan yield 5,28 menembus garis horizontal merah di area puncak sebelumnya, dengan kotak biru menyoroti kenaikan tajam terbaru; yield berada di atas EMA(20) 5,00 dan MA(50) 4,86.","details":[["Data","US 30-Year Treasury Yield 5,28 (+0,12, +2,27%); Open 5,16, High 5,28, Low 5,09, Prev Close 5,16; EMA(20) 5,00; MA(50) 4,86; MA(200) 4,47; ADX(14) 20,54, +DI 28,13, -DI 11,94; MACD(12,26,9) 0,078, 0,055, 0,023; kotak biru pada breakout."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2084295886583001219","orig":"30-year yields are breaking out…\n\nWhile equity bulls play the 47th “taco” trade in the short run, yields are becoming more restrictive for borrowers. This includes borrowing costs for the Federal Government.","asset":"Obligasi/yield","tf":"Mingguan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_312","now":{"img":"now_312","label":"US30Y yield (Yahoo Finance)","postClose":"5,23","postDate":"3 Agu 26","last":"5,43","lastDate":"23 Des 26","chg":3.73,"hi":"5,73","lo":"5,16","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"318","group":"more","title":"VIX / Volatility S&P 500 Index (1D) - volatilitas indeks tertekan, musiman bisa berubah di paruh kedua bulan","wib":"2026-07-10T21:11","wibLabel":"10 Jul 2026, 21:11 WIB","analisa":"$VIX. Menurutnya volatilitas saham individual tetap tinggi, tetapi volatilitas di level indeks sebagian besar tertekan. Berdasarkan musiman, hal itu mungkin mulai berubah memasuki paruh kedua bulan. Bagi trader, volatilitas yang meningkat selalu menjadi peluang bagus untuk menghasilkan uang. Chart harian VIX dengan overlay gelombang siklus berwarna hijau/merah dan Fibonacci dari 0 (35,30) ke 1 (13,38); inset \"Volatility S&P 500 Index Seasonality\" dari Equity Clock, dengan kotak sorot di sekitar Juli dan tanda tanya di \"Seasonal low\" serta label \".786 Fib Retrace\".","details":[["Data","VIX O 16,05, H 16,16, L 15,75, C 15,83 (-0,02, -0,13%); Fibonacci 0 (35,30), 0,236 (30,1..), 0,382 (26,93), 0,5 (24,34), 1 (13,38); inset Volatility S&P 500 Index Seasonality; Sumber: 7th Key Financial/Equity Clock."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2075583576494526893","orig":"$VIX\n\nWhile single-stock vol remains elevated, vol at the index level has been largely suppressed. Based on seasonality, that might begin to change as we move into the second half of the month! For traders, heightened volatility always presents an excellent opportunity to make money!\n\nVIX - Daily\n\nSource: 7th Key Financial/Equity Clock","asset":"Lainnya","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_318","now":{"img":"now_318","label":"VIX (Yahoo Finance)","postClose":"15,03","postDate":"10 Jul 26","last":"15,68","lastDate":"23 Des 26","chg":4.32,"hi":"40,03","lo":"13,80","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"320","group":"more","title":"KOSPI Composite Index (1D) - KOSPI harian dalam ascending broadening wedge","wib":"2026-07-01T08:18","wibLabel":"1 Jul 2026, 08:18 WIB","analisa":"Ia bertanya dalam bahasa Korea berapa banyak orang Korea yang membeli dari sini (7th Key) dan meminta hanya orang Korea yang menjawab, disertai chart KOSPI harian. Chart menunjukkan KOSPI naik tajam dari sekitar 2.300 pada 2025 ke sekitar 8.300, bergerak dalam ascending broadening wedge: upper trendline dan lower trendline yang melebar, dengan seri higher high dan higher low. Harga terakhir sekitar 8.279 setelah mundur dari puncak. Inset menampilkan skema Ascending Broadening Wedge.","details":[["Data","KOSPI 8.279,02 (-197,46, -2,33%); HH dan HL; Upper Trendline; Lower Trendline; inset Ascending Broadening Wedge."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2072127637690908783","orig":"한국에서 여기서 구매하시는 분들이 얼마나 되는지 궁금합니다. 한국 분들만 답변해 주세요.\n\nKOSPI - Daily","asset":"Lainnya","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_320","now":{"img":"now_320","label":"KOSPI (Yahoo Finance)","postClose":"8.303","postDate":"1 Jul 26","last":"5.246","lastDate":"24 Des 26","chg":-36.82,"hi":"8.327","lo":"4.587","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"322","group":"more","title":"iShares 20+ Year Treasury Bond ETF / TLT (1W) - descending triangle TLT, hanya breakout di atas rail atas yang membatalkannya","wib":"2026-06-24T23:55","wibLabel":"24 Jun 2026, 23:55 WIB","analisa":"Balasan kepada @Callum_Thomas: bukan berarti obligasi Treasury tidak bisa rally, tetapi smart money sudah keluar sejak lama karena suatu alasan. Jika TLT kehilangan rail bawah, lebih banyak dana mungkin keluar. Hanya breakout di atas rail atas yang membatalkan descending triangle yang kuat ini. Chart mingguan TLT menandai: 1. Downtrend, 2. Consolidation, 3. Flat Lower Trendline di sekitar 85, 4. Descending Upper Trendline, dan 5. Trend Continuation ??? di kanan, dengan inset skema descending triangle.","details":[["Data","TLT O 86,30, H 87,47, L 85,97, C 87,34 (+0,58, +0,67%); flat lower trendline ~85; descending upper trendline."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2069826750448533597","orig":"@Callum_Thomas Not to suggest treasuries can't rally, but smart money has been out for some time for a reason. If you see TLT lose the bottom rail, more money might flow out. Only a breakout over the top rail invalidates this powerful descending triangle.","asset":"Obligasi/yield","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_322","now":{"img":"now_322","label":"TLT (Yahoo Finance)","postClose":"87,38","postDate":"24 Jun 26","last":"79,89","lastDate":"23 Des 26","chg":-8.57,"hi":"87,79","lo":"76,43","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"85,00","label":"Alas descending triangle ~85","role":"S"}]},{"num":"329","group":"more","title":"GS US High Beta Momentum - faktor momentum masih \"stretched\" di atas 1,5 standar deviasi, segitiga menyempit dengan tiga kali penurunan tajam","wib":"2026-06-05T03:56","wibLabel":"5 Jun 2026, 03:56 WIB","analisa":"Mengutip Barclays, faktor momentum masih lebih dari 1,5 standar deviasi \"stretched\" dan korelasinya dengan S&P 500 di atas 0,4, sehingga unwind faktor ini menjadi risiko serius bagi indeks. Chart GS US High Beta Momentum menunjukkan harga terakhir 740,33 berada di dalam segitiga menyempit: trendline merah putus-putus menurun dari sekitar 805 dan trendline hijau putus-putus naik dari sekitar 650. Tiga kotak merah menandai penurunan tajam sebelumnya: sekitar 795 ke 650 pada pertengahan Mei, sekitar 780 ke 690 pada akhir Mei, dan sekitar 780 ke 710 pada awal Juni.","details":[["Data","GS US High Beta Momo 740,33; puncak segitiga sekitar 805 (Mer) dan sekitar 780-783 (akhir Mei-awal Jun); dasar sekitar 650 (18 Mei), sekitar 690 (31 Mei), sekitar 710 (3 Jun); teks: momentum >1,5 standar deviasi stretched, korelasi >0,4 dengan S&P 500."],["Catatan data","Chart asli memakai GS US High Beta Momentum, yang tidak tersedia dari sumber data gratis."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2062639767368458430","orig":"From Barclays (plus it’s just a really cool looking chart attached) \n\nBarclays notes the momentum factor remains more than 1.5 standard deviations stretched and carries a correlation above 0.4 with the S&P 500, making any factor unwind there a serious index risk.","asset":"Lainnya","tf":"Harian","bias":"Netral","status":"tidak tersedia","img":"orig_329","now":null,"levels":[]},{"num":"339","group":"more","title":"US 2-Year Treasury Yield (1W) - jika yield 2 tahun benar, pemangkasan suku bunga tidak akan terjadi","wib":"2026-04-24T10:25","wibLabel":"24 Apr 2026, 10:25 WIB","analisa":"Balasan kepada @BenKizemchuk dan @MMTmacrotrader: jika yield obligasi 2 tahun benar, ia menduga pemangkasan suku bunga tidak akan terjadi. Apalagi dengan kekhawatiran inflasi dari shock energi dan pasar di rekor tertinggi; pemangkasan terakhir justru membuat yield 10 tahun naik karena pasar tidak percaya sinyal Powell. Chart mingguan yield 2 tahun menunjukkan yield 3,840% memantul naik dari dasar, dengan garis tren turun merah yang mulai ditembus dan panah putih besar ke atas. RSI naik menembus garis tren, dan MACD baru bull cross di sekitar garis nol (panah putih).","details":[["Data","US 2Y yield 3,840% (+0,008, +0,21%); FGMMA Rev (ALMA, hlc3, Fibo 3-610); MA Ribbon (SMA 21, 50, 100, 200); RSI (14); MACD (12, 26, 9)."],["Catatan data","Data historis yield US 2 tahun tidak tersedia dari sumber data yang dipakai."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2047517207031087555","orig":"@BenKizemchuk @MMTmacrotrader If 2-year bond yields are right, I’d think cuts are off the table. \n\nAnd that is especially true with inflationary concerns from the energy shock & markets at ATH’s. Add to that the last cut sent the 10-year yields higher as the market wasn’t buying what Powell was selling.","asset":"Obligasi/yield","tf":"Mingguan","bias":"Netral","status":"tidak tersedia","img":"orig_339","now":null,"levels":[]},{"num":"340","group":"more","title":"MOVE Index (1D) - sinyal DeMark sell dan bullish engulfing MOVE, pasar diperkirakan mencapai puncak minggu ini","wib":"2026-04-14T09:07","wibLabel":"14 Apr 2026, 09:07 WIB","analisa":"Balasan kepada @TeamNeverHome_: besok akan muncul DeMark 9 Count Sell di harian dan 13 Count Sell di 4 jam. MOVE membentuk candle bullish engulfing saat close di support pita GMMA. Ia membagikan sedikit \"inside baseball\" dari komunitas 7th Key dan percaya pasar mencapai puncak minggu ini. Chart harian MOVE menunjukkan lonjakan dari sekitar 57 ke puncak sekitar 115 tepat di garis \".702 Fib\" (114,89), ditandai panah putih besar ke bawah, lalu turun ke 74,42; candle terakhir dilingkari putih di support pita GMMA hijau.","details":[["Data","MOVE 74,4185 (+2,2644, +3,14%); .702 Fib 114,8891; lingkaran putih di candle terakhir ~74."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2043873759921147975","orig":"@TeamNeverHome_ Tomorrow we get a DeMark 9 Count Sell on the daily & a 13 count sell on the 4H.  The MOVE got a bullish engulfing candle on the close at GMMA band support. \n\nIn other words, I am sharing some inside baseball from my 7th 🔑 community but I believe the markets top this week. ⚾️","asset":"Lainnya","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_340","now":{"img":"now_340","label":"MOVE Index (Yahoo Finance)","postClose":"74,35","postDate":"14 Apr 26","last":"85,05","lastDate":"23 Des 26","chg":14.39,"hi":"114,5","lo":"65,39","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"114,9","label":"Fib 0,702 114,89","role":"R"}]},{"num":"344","group":"more","title":"US Dollar Index / DXY - DXY mendekati garis tren turun jangka panjang saat kebanyakan orang bearish dollar (kutipan)","wib":"2026-03-03T10:13","wibLabel":"3 Mar 2026, 10:13 WIB","analisa":"\"Peek a boo, I see you!\" Ia mencatat bahwa kebanyakan orang bearish terhadap dollar, tetapi chart sudah memberi sinyal bahwa ada sesuatu yang sedang terjadi. Menurutnya sangat penting mengetahui kapan Dollar akan bergerak, terutama saat kebanyakan orang tidak memperhatikannya. Chart DXY dari LSEG menunjukkan dollar melemah sejak awal 2025 dan kini bergerak naik mendekati garis tren turun jangka panjang dari puncak awal 2025, dengan moving average biru di sekitar 98,4. Posting ini mengutip posting sebelumnya.","details":[["Data","DXY 98,535; moving average biru 98,365; garis tren turun dari sekitar 110 (Jan 2025) menuju sekitar 96 (Mei 2026); low sekitar 95,6 pada awal 2026."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2028669979105591756","orig":"DXY \n\nPeek a boo, I see you! 🫣 \n\nAs most have been bearish the greenback, the charts have been telegraphing something else is afoot. \n\nIt’s super important to know when the Dollar is about to make a move, especially when most aren’t even paying attention. 😉 \n\nSource: LSEG","asset":"DXY/FX","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_344","now":{"img":"now_344","label":"DXY (Yahoo Finance)","postClose":"99,05","postDate":"3 Mar 26","last":"106,2","lastDate":"24 Des 26","chg":7.27,"hi":"106,7","lo":"97,63","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"350","group":"more","title":"Nasdaq/M2 (1M) - double top bulanan di level puncak 2000","wib":"2026-02-19T23:15","wibLabel":"19 Feb 2026, 23:15 WIB","analisa":"Balasan kepada @great_martis: \"It does. 🐻\". Chart bulanan rasio Nasdaq terhadap M2 (jumlah uang beredar) menunjukkan rasio naik tajam hingga menyentuh garis horizontal merah di level \"2000 Top\", lalu sedikit turun, membentuk \"Double top\" dengan label \"Now\" di sisi kanan. Latar chart menampilkan wajah beruang yang mengaum.","details":[["Data","Rasio Nasdaq/M2 bulanan; garis horizontal merah menghubungkan \"2000 Top\" dan \"Now\"; label \"Double top\"; www.7thkeyfinancial.com."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2024518107704758381","orig":"@great_martis It does. 🐻","asset":"Rasio","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_350","now":{"img":"now_350","label":"Nasdaq Composite / M2 (Yahoo Finance)","postClose":"1,00","postDate":"2 Feb 26","last":"1,04","lastDate":"2 Nov 26","chg":3.18,"hi":"1,18","lo":"0,915","events":[],"offchart":[],"note":"Rasio Nasdaq Composite / M2, data sampai Nov 2026 (data M2 terakhir November 2026)."},"levels":[]},{"num":"357","group":"more","title":"Technology Select Sector SPDR / XLK (1M) - bearish divergence besar di puncak rail 20 tahun setelah mencapai pengukuran Fib","wib":"2026-02-13T00:15","wibLabel":"13 Feb 2026, 00:15 WIB","analisa":"Balasan kepada @McClellanOsc. Ia menunjukkan bahwa QQQ dan SPY sama-sama mencatat low multi-tahun pada short interest. Selain itu, XLK memiliki bearish divergence besar di puncak rail 20 tahun setelah mencapai pengukuran Fibonacci. Ia menambahkan bahwa dasar jarang terbentuk saat dana kas manajer dana berada di rekor terendah. Ia juga meminta pembuat konten untuk mencantumkan sumber, karena karyanya berasal dari TA-nya sendiri, Optionmetrics, BofA, dan JP Morgan. Chart bulanan XLK menunjukkan channel harga 20 tahun; harga menyentuh rail atas di puncak 2021, lalu kembali ke rail atas pada 2025 (152,76) di area Fibonacci 0,786-1.","details":[["Data","XLK 142,59 (-0,76, -0,53%); 2025 = 152,76; Fibonacci 1 (152,98), 0,786 (138,35), 0,618 (121,53), 0,5 (111,63), 0,382 (101,74), 0,236, 0 (86,17); label 2006, 2007, 2009, 2015, 2021, 2025, A, B, C; 20 year price channel."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2021996554916102176","orig":"I am showing both the Q’s and SPY with multi year LOWS in short interest. Furthermore, XLK has massive bearish div at the top of a 20 yr rail after hitting a Fib measurement. Add to that bottoms rarely form on RECORD LOW cash piles from Fund managers. I LOVE the content shares but as a content creator PLEASE source your work. All of my work below is from My TA, Optionmetrics, BofA & JP Morgan.","asset":"Lainnya","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_357","now":{"img":"now_357","label":"XLK (Yahoo Finance)","postClose":"139,6","postDate":"13 Feb 26","last":"166,8","lastDate":"23 Des 26","chg":19.53,"hi":"203,2","lo":"126,7","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"153,0","label":"Fib 1 152,98","role":"R"}]},{"num":"361","group":"more","title":"SPDR Bloomberg High Yield Bond ETF / JNK (1W) - pola harmonik bearish di puncak C, bullish berlebihan seperti Desember 2021","wib":"2026-02-07T22:19","wibLabel":"7 Feb 2026, 22:19 WIB","analisa":"Balasan kepada @RyanDetrick: \"Enjoy that last 2%\". Menurutnya JNK hampir identik dengan aset berisiko seperti saham; investor mengejar yield lebih tinggi dari perusahaan buruk yang membayar yield tinggi karena berisiko. Terakhir kali orang se-bullish ini terhadap JNK adalah Desember 2021, dan ia mempersilakan pembaca menyimpulkan apa yang terjadi setelahnya. Chart mingguan JNK menampilkan pola harmonik dengan titik A, B, C; harga naik ke titik C di dekat Fibonacci 1 (99,03), dengan puncak ditandai. Panel bawah oscillator menunjukkan bearish divergence di puncak.","details":[["Data","JNK 97,40 (+0,34, +0,35%); Fibonacci 1 (99,03), 0,786 (91,74), 0,618 (86,40), 0,5 (83,92), 0,382 (79,41), 0,236 (75,75), 0 (69,29); titik A (~59), B (~83), C (~99); profil volume di kanan."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2020155548268728383","orig":"@RyanDetrick Enjoy that last 2%\n\nFwiw, JNK is nearly identical to risk assets like stocks. Investors chasing higher yields off crap companies that are paying higher yields because they are RISKY! Last time people were this bullish JNK? December 21’\n\nI’ll let you figure out what happened next.","asset":"Obligasi/yield","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_361","now":{"img":"now_361","label":"JNK (Yahoo Finance)","postClose":"97,40","postDate":"6 Feb 26","last":"91,25","lastDate":"23 Des 26","chg":-6.31,"hi":"97,68","lo":"90,81","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"99,03","label":"Fib 1 99,03","role":"R"}]},{"num":"365","group":"more","title":"Small cap tech vs Nasdaq 100 - small cap tech melemah dibanding NDX, perhatikan yield","wib":"2026-02-04T20:08","wibLabel":"4 Feb 2026, 20:08 WIB","analisa":"\"Small cap tech 🆚 Nasdaq\". Menurutnya chart ini memberi banyak sinyal, kita hanya perlu mendengarkan. Praktik terbaik: perhatikan yield, karena perusahaan kecil jauh lebih sensitif terhadap biaya pinjaman yang lebih tinggi; yield naik berarti hambatan bagi small cap. Chart dari LSEG membandingkan small cap tech (oranye) dan NDX (biru). Di kotak hijau kanan, small cap tech anjlok tajam sementara NDX bertahan di dekat puncak, menunjukkan kelemahan relatif small cap tech.","details":[["Data","NDX 25.262,77; Small cap tech 7.555,31; kotak hijau menyoroti divergensi awal 2026."],["Catatan data","Chart asli membandingkan small cap tech dengan Nasdaq 100; data rasio tersebut tidak tersedia."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2019035229613392041","orig":"Small cap tech 🆚 Nasdaq \n\nThis chart is telling us a lot, we need only to listen. \n\nBest practice: keep your eyes on yields, as small companies are much more sensitive to higher borrowing costs. \n\nYields rising = Small cap headwind\n\nSource: LSEG","asset":"Lainnya","tf":"Harian","bias":"Bearish","status":"tidak tersedia","img":"orig_365","now":null,"levels":[]}];

const ASSETS = ["DXY/FX", "Lainnya", "Obligasi/yield", "Rasio"];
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
    <Page title="Makro, obligasi, dollar & lainnya bagian 3 | @JTheretohelp1" summary="Chart dollar, obligasi, yield, dan indeks makro lain dari @JTheretohelp1 (postingan 264–388), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN 264–388 · FEB 2026 – DES 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Makro, obligasi, dollar & lainnya bagian 3</div>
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
