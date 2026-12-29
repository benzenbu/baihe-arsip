import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_225":{"s":"saham3_orig","x":0.0,"y":0.0,"w":0.249415,"h":0.332,"ar":1.92771},"orig_227":{"s":"saham3_orig","x":0.250195,"y":0.01,"w":0.249415,"h":0.312,"ar":2.05128},"orig_230":{"s":"saham3_orig","x":0.50039,"y":0.0,"w":0.249415,"h":0.332,"ar":1.92771},"orig_233":{"s":"saham3_orig","x":0.750585,"y":0.0,"w":0.249415,"h":0.332,"ar":1.92771},"orig_235":{"s":"saham3_orig","x":0.0,"y":0.334,"w":0.249415,"h":0.332,"ar":1.92771},"orig_236":{"s":"saham3_orig","x":0.250195,"y":0.334,"w":0.249415,"h":0.332,"ar":1.92771},"orig_237":{"s":"saham3_orig","x":0.50039,"y":0.334,"w":0.249415,"h":0.332,"ar":1.92771},"orig_241":{"s":"saham3_orig","x":0.750585,"y":0.334,"w":0.249415,"h":0.332,"ar":1.92771},"orig_242":{"s":"saham3_orig","x":0.0,"y":0.668,"w":0.249415,"h":0.332,"ar":1.92771},"orig_249":{"s":"saham3_orig","x":0.250195,"y":0.678,"w":0.249415,"h":0.312,"ar":2.05128},"orig_250":{"s":"saham3_orig","x":0.50039,"y":0.668,"w":0.249415,"h":0.332,"ar":1.92771},"thumb_225":{"s":"saham3_th","x":0.0,"y":0.0,"w":0.248139,"h":0.329114,"ar":1.92308},"thumb_227":{"s":"saham3_th","x":0.25062,"y":0.009494,"w":0.248139,"h":0.310127,"ar":2.04082},"thumb_230":{"s":"saham3_th","x":0.501241,"y":0.0,"w":0.248139,"h":0.329114,"ar":1.92308},"thumb_233":{"s":"saham3_th","x":0.751861,"y":0.0,"w":0.248139,"h":0.329114,"ar":1.92308},"thumb_235":{"s":"saham3_th","x":0.0,"y":0.335443,"w":0.248139,"h":0.329114,"ar":1.92308},"thumb_236":{"s":"saham3_th","x":0.25062,"y":0.335443,"w":0.248139,"h":0.329114,"ar":1.92308},"thumb_237":{"s":"saham3_th","x":0.501241,"y":0.335443,"w":0.248139,"h":0.329114,"ar":1.92308},"thumb_241":{"s":"saham3_th","x":0.751861,"y":0.335443,"w":0.248139,"h":0.329114,"ar":1.92308},"thumb_242":{"s":"saham3_th","x":0.0,"y":0.670886,"w":0.248139,"h":0.329114,"ar":1.92308},"thumb_249":{"s":"saham3_th","x":0.25062,"y":0.68038,"w":0.248139,"h":0.310127,"ar":2.04082},"thumb_250":{"s":"saham3_th","x":0.501241,"y":0.670886,"w":0.248139,"h":0.329114,"ar":1.92308},"now_225":{"s":"saham3_now","x":0.0,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_227":{"s":"saham3_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_230":{"s":"saham3_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_233":{"s":"saham3_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_235":{"s":"saham3_now","x":0.0,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_236":{"s":"saham3_now","x":0.250098,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_237":{"s":"saham3_now","x":0.500195,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_241":{"s":"saham3_now","x":0.750293,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_242":{"s":"saham3_now","x":0.0,"y":0.667247,"w":0.249707,"h":0.332753,"ar":1.67277},"now_249":{"s":"saham3_now","x":0.250098,"y":0.667247,"w":0.249707,"h":0.332753,"ar":1.67277},"now_250":{"s":"saham3_now","x":0.500195,"y":0.667247,"w":0.249707,"h":0.332753,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "saham3_now": "../assets/3b22538f6c7eaa1dfc2418ce.webp",
  "saham3_orig": "../assets/0da9e439ac88cb24294a9a02.webp",
  "saham3_th": "../assets/bcdef5d240f22276894ac2bd.webp",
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
const DATA: Card[] = [{"num":"225","group":"more","title":"Strategy / MSTR (1D) - MSTR mencapai golden ratio seperti diprediksi","wib":"2026-12-16T01:13","wibLabel":"16 Des 2026, 01:13 WIB","analisa":"Update MSTR. Menurutnya, teknisi sejati memperkirakan gerakan pasar sebelum terjadi, dan itulah alasan 7th Key Financial ada. Seperti yang mereka prediksi, MSTR mencapai golden ratio-nya; banyak yang meragukan call ini, tetapi member mereka mendapat keuntungan besar dari short saham ini. Chart membandingkan struktur 2021-2022 (penurunan -64% setelah breakdown) dengan struktur saat ini, yang ditandai panah merah -67% dari area Fib 0,618 (54,95) menuju level yang lebih rendah.","details":[["Data","MSTR 57,58 (-2,49%); Fibonacci 0 (646,78), 0,236 (227,38), 0,382 (132,14), 0,5 (85,21), 0,618 (54,95), 0,786 (29,43), 1 (13,28); pengukuran penurunan sebelumnya -119,19 (-90,05%) dan -23,19 (-63,83%); target panah -67% dan -64%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2132901847832646096","orig":"MSTR - Update\n\nAnyone can tell you what happened after the fact, but a true technician forecasts market moves before they occur—and that is exactly why 7th Key Financial exists.\n\nAs we predicted, MSTR hit its golden ratio, and while many doubted the call, our members generated significant returns by shorting the stock. Are you still listening to influencers who take your money without providing the analysis to help you make it?\n\nWhile I take a break from X, I encourage you to sign up for our free Key Report. It takes less than a minute to register, requires no credit card information, and provides professional market analysis that rivals paid subscriptions—many of which have been consistently wrong. Click here to get your free report now.","asset":"Saham individu","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_225","now":{"img":"now_225","label":"MSTR (Yahoo Finance)","postClose":"53,63","postDate":"16 Des 26","last":"57,98","lastDate":"21 Des 26","chg":8.11,"hi":"60,25","lo":"55,19","events":[],"offchart":[],"note":"Golden ratio (Fib 0,618) sudah tercapai; panah di chart menandai potensi penurunan lanjutan sekitar -67%."},"levels":[{"v":"54,95","label":"Fib 0,618 54,95","role":"S"},{"v":"29,43","label":"Fib 0,786 29,43","role":"T"}]},{"num":"227","group":"more","title":"NVIDIA / NVDA (2W) - NVDA terpangkas setengah setelah blow-off top di rail atas channel 26 tahun","wib":"2026-12-11T00:19","wibLabel":"11 Des 2026, 00:19 WIB","analisa":"Menurutnya tidak mengherankan jika NVDA terpangkas setengah. 7th Key memberi peringatan ke komunitasnya tepat pada minggu kompleks semikonduktor mencapai puncak, dan ia juga membagikan pengingat soal Micron dan NVDA ke follower X. Ia mencatat bahwa bounce yang didorong teknikal sedang terbentuk. Chart 2 minggu menunjukkan channel harga 26 tahun; NVDA menyentuh rail atas channel dengan tanda peringatan \"BLOW OFF TOP!\" dan Wave 5 = 200%. Panel bawah menandai beberapa bearish divergence, termasuk \"LARGEST BEARISH DIVERGENCE IN NVDA HISTORY AS TOP OF RAIL ACQUIRED\".","details":[["Data","NVDA 219,34 (+0,48%) pada chart (dibuat 17 Sep 2026); 26 Year Price Channel; Wave 5 = 200% (219,90 / 2.010,10%); pengukuran 236,25 (688.850,92%); koreksi yang ditandai -90%, -84%, -57%, -67%; 2000 Dot Com Top; 2002 Bear Market Low; October 2022 Low."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2131076267948552405","orig":"It should come as no surprise that NVDA has been cut in half. Not only did we issue a warning to our 7th Key community the exact week the semiconductor complex topped out, but I also shared a timely reminder with our X follower on Micron and NVDA. \n\nFor the record, a technically fueled bounce is currently loading; to find out where it is headed, I encourage you to sign up for our complimentary Key Report. I can keep posting receipts of our past calls, but to stay ahead of the market, you need to know what happens next. \n\nIn spite of the down markets, I hop you have a terrific Thursday!!! 😊","asset":"Semikonduktor","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_227","now":{"img":"now_227","label":"NVDA (Yahoo Finance)","postClose":"127,5","postDate":"11 Des 26","last":"141,4","lastDate":"21 Des 26","chg":10.91,"hi":"145,9","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"230","group":"more","title":"Strategy / MSTR (1W) - struktur Fibonacci MSTR yang disetujui","wib":"2026-12-09T00:24","wibLabel":"9 Des 2026, 00:24 WIB","analisa":"Balasan kepada @NorthstarCharts: \"Looks good to me\", disertai salam. Chart mingguan MSTR membandingkan struktur 2021-2022 (inset, penurunan -64%) dengan struktur saat ini: setelah breakdown dari area puncak, panah merah menandai potensi penurunan -67% dari Fib 0,618 (64,91) menuju level yang lebih rendah.","details":[["Data","MSTR 61,59 (-4,36%); Fibonacci 0 (649,00), 0,236 (227,89), 0,382 (132,28), 0,5 (85,22), 0,618 (64,91), 0,786 (29,36), 1 (13,23); pengukuran -494,83 (-90,05%) dan -119,19 (-90,05%); target panah -67% dan -64%."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2130352921627803792","orig":"@NorthstarCharts Looks good to me, NS. Pray all has been well on your side of the pond! Keep up the excellent work!","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_230","now":{"img":"now_230","label":"MSTR (Yahoo Finance)","postClose":"70,10","postDate":"9 Des 26","last":"57,98","lastDate":"21 Des 26","chg":-17.29,"hi":"69,13","lo":"51,65","events":[],"offchart":[],"note":"Fib 0,618 (64,91), area awal panah -67%, sudah ditembus ke bawah setelah posting."},"levels":[{"v":"64,91","label":"Fib 0,618 64,91","role":"S"}]},{"num":"233","group":"more","title":"Strategy / MSTR (1W) - MSTR di $66, lebih dari $100 di bawah harga saat peringatannya","wib":"2026-12-04T22:19","wibLabel":"4 Des 2026, 22:19 WIB","analisa":"Update MSTR. Saat ia membagikan peringatannya, aset ini diperdagangkan lebih dari $100 di atas harga hari itu, $66. Ia senang jika pembaca mengikuti peringatan itu dan terhindar dari saran pihak yang mendorong membeli saat itu. Chart mingguan membandingkan struktur 2021-2022 (inset, -64%) dengan struktur saat ini, dengan panah merah -67% ke bawah dari area Fib 0,618.","details":[["Data","MSTR 66,57 (-18,44%); harga saat peringatan lebih dari $100 di atas $66; Fibonacci 0 (636,42), 0,236 (223,89), 0,382 (130,40), 0,5 (84,24), 0,618 (54,42), 0,786 (29,22), 1 (13,23); target panah -67% dan -64%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2128871838008668307","orig":"MSTR - Update \n\nWhen I shared my warning, the asset was trading over $100 higher than today's price of $66. I’m glad you heeded that warning, and I hope you avoided the advice from those who were encouraging you to buy at the time.\n\nHave a Fantastic Friday! 😊","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_233","now":{"img":"now_233","label":"MSTR (Yahoo Finance)","postClose":"64,40","postDate":"4 Des 26","last":"57,98","lastDate":"21 Des 26","chg":-9.97,"hi":"71,10","lo":"51,65","events":[],"offchart":[],"note":"Fib 0,618 (54,42), area awal panah -67%, sudah ditembus ke bawah setelah posting."},"levels":[{"v":"54,42","label":"Fib 0,618 54,42","role":"S"}]},{"num":"235","group":"more","title":"Philadelphia Semiconductor Index / SOX (1D) - ini SOX, blow-off top sudah terjadi musim panas lalu","wib":"2026-11-28T15:36","wibLabel":"28 Nov 2026, 15:36 WIB","analisa":"Balasan kepada @WarrenPies dan @3F_Research. Menurutnya ini SOX, dan pasar tidak akan menuju blow-off top karena blow-off top itu sudah terjadi musim panas lalu. Chart harian SOX membandingkan pergerakan sekarang dengan periode 1998-2002 indeks semikonduktor Philadelphia. Anotasi menandai \"+335% Blow off top From Liberation Day Lows / Top Call by 7th Key Financial\", kotak \"You are here\" di awal penurunan, \"Start of Blow off top - October 1998\", \"April 2025 - Liberation Day Lows\", dan \"October 2002 (Bottom Of Bear Market)\" dengan -84%. Teks di chart berisi paralel dengan 1998-2002 dan imbauan agar bulls meredam antusiasme mereka.","details":[["Data","SOX 9.588,05 (+1.179,46, +14,02%); +335% blow off top; -84% menuju bottom Oktober 2002; April 2025 Liberation Day Lows."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2126596150023332062","orig":"@WarrenPies @3F_Research This is SOX. And we aren’t going to a blow off top. That occurred back in the summer","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_235","now":{"img":"now_235","label":"SOX (Yahoo Finance)","postClose":"9.187","postDate":"27 Nov 26","last":"10.126","lastDate":"21 Des 26","chg":10.22,"hi":"10.211","lo":"8.784","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"236","group":"more","title":"NVIDIA / NVDA (1M, MACD) - masalahnya ada di MACD bulanan","wib":"2026-11-28T00:35","wibLabel":"28 Nov 2026, 00:35 WIB","analisa":"Balasan kepada @TheLongInvest yang menulis tentang $NVDA \"I don't see what the issue is here\". Jawabannya: \"Here is the issue, Monthly MACD\". Chart hanya menampilkan panel MACD bulanan: garis MACD dan sinyal sudah berbalik turun dari puncak, dan histogram berubah menjadi batang merah yang dalam di sisi kanan, tanda momentum bulanan melemah.","details":[["Data","Panel MACD bulanan NVDA; histogram merah terbaru sekitar -4; garis MACD sekitar 23 dan menurun. Ticker tidak tertulis di chart maupun teks balasan; diketahui dari posting yang dibalas ($NVDA)."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2126369458574991802","orig":"@TheLongInvest Here is the issue, Monthly MACD","asset":"Semikonduktor","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_236","now":{"img":"now_236","label":"NVDA (Yahoo Finance)","postClose":"150,5","postDate":"27 Nov 26","last":"141,4","lastDate":"21 Des 26","chg":-6.01,"hi":"160,0","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"237","group":"more","title":"Strategy / MSTR (1D) - MSTR turun 30% lagi sejak 12 Nov, apakah Fib 0,618 bertahan?","wib":"2026-11-25T02:42","wibLabel":"25 Nov 2026, 02:42 WIB","analisa":"Update MSTR. Ia memantau ini dengan saksama; MSTR turun 30% lagi sejak 12 Nov. Mungkin ada beberapa bounce sementara (sebagian cukup besar), tetapi yang mengikuti analisanya dan short lewat MSTZ sedang untung besar: sebagian member naik lebih dari 250% di ETF dan hingga 700% dengan opsi. Yang mengikuti peringatan dan keluar di harga lebih tinggi patut diberi selamat. Untuk sisanya, tinggal dilihat apakah level Fib 0,618 benar-benar bertahan. Chart harian membandingkan struktur 2021-2022 (-64%) dengan struktur sekarang, dengan panah merah -67% dari area Fib 0,618.","details":[["Data","MSTR 78,63 (-6,84%); turun 30% lagi sejak 12 Nov; Fibonacci 0 (636,42), 0,236 (223,89), 0,382 (130,40), 0,5 (84,24), 0,618 (64,42), 0,786 (29,22), 1 (13,23); target panah -67% dan -64%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2125314109520437694","orig":"MSTR - Update\n\nI’ve been tracking this closely, but keep in mind that MSTR has dropped another 30% just since Nov 12th. We might see a few temporary bounces (some even larger ones), but those who followed our analysis and taken shorts via MSTZ are sitting on some major gains—we’ve seen some members hitting over 250% on the ETF and up to 700% with options. \n\nFor everyone who listened to our warnings and cashed out higher up, congrats. For the rest, we’ll just have to see if the .618 Fib level actually holds. \n\nHave a Terrific Tuesday!","asset":"Saham individu","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_237","now":{"img":"now_237","label":"MSTR (Yahoo Finance)","postClose":"79,96","postDate":"25 Nov 26","last":"57,98","lastDate":"21 Des 26","chg":-27.49,"hi":"87,41","lo":"51,65","events":[],"offchart":[],"note":"Fib 0,618 (64,42) tidak bertahan dan sudah ditembus ke bawah setelah posting."},"levels":[{"v":"64,42","label":"Fib 0,618 64,42","role":"S"}]},{"num":"241","group":"more","title":"Strategy / MSTR (1W) - peringatan MSTR sebulan lalu terbukti, MSTR kini di bawah $100","wib":"2026-11-17T23:26","wibLabel":"17 Nov 2026, 23:26 WIB","analisa":"Ia sudah memperingatkan soal MSTR lebih dari sebulan lalu. Sekali lagi, banyak influencer gagal mengenali sinyal bearish di chart Strategy dan justru menyesatkan follower mereka. Dengan MSTR kini diperdagangkan di bawah $100, para influencer itu tetap untung dengan mengorbankan orang yang mempercayai arahan mereka. Chart mingguan membandingkan struktur 2021-2022 (-64%) dengan struktur sekarang; harga baru menembus ke bawah Fib 0,5, dan panah merah menandai potensi -67% dari area Fib 0,618.","details":[["Data","MSTR 98,83 (-11,46%), di bawah $100; Fibonacci 0 (636,42), 0,236 (223,89), 0,382 (130,40), 0,5 (84,24), 0,618 (64,42), 0,786 (29,22), 1 (13,23); target panah -67% dan -64%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2122728205303845152","orig":"I warned you over a month ago about MSTR. Once again, many influencers have failed to recognize the bearish signals in the Strategy chart, instead choosing to mislead and misdirect their followers. With MSTR now trading below $100, these influencers continue to profit at the expense of those who trusted their guidance. Sad. Really, really sad.","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_241","now":{"img":"now_241","label":"MSTR (Yahoo Finance)","postClose":"96,50","postDate":"17 Nov 26","last":"57,98","lastDate":"21 Des 26","chg":-39.92,"hi":"95,51","lo":"51,65","events":[],"offchart":[],"note":"Pandangan bearish berlanjut; MSTR terus turun setelah posting."},"levels":[{"v":"64,42","label":"Fib 0,618 64,42","role":"S"}]},{"num":"242","group":"more","title":"NVIDIA / NVDA (1M) - setelah impuls 5 gelombang di rail channel 25 tahun dan MACD bear cross, NVDA bisa jauh lebih rendah","wib":"2026-11-17T06:29","wibLabel":"17 Nov 2026, 06:29 WIB","analisa":"Balasan kepada @patientinvestor. Menurutnya, mereka yang long setelah impuls 5 gelombang, apalagi setelah harga menyentuh rail atas channel harga 25 tahun dan memicu MACD bear cross, kemungkinan akan melihat NVDA turun jauh lebih rendah selama setahun ke depan. Selain itu (tidak ditampilkan), setiap bearish divergence RSI 2 minggu menghasilkan drawdown lebih dari 50% pada NVDA, setiap kali, dan baru saja terjadi divergence RSI terbesar dalam sejarah saham ini. Chart bulanan menunjukkan channel harga 26 tahun dengan NVDA di rail atas, gelombang I-V, Wave 5 = 200%, tanda \"BLOW OFF TOP!\", koreksi sebelumnya -90%, -84%, -57%, -67%, dan panel MACD bulanan dengan \"Monthly MACD bear Cross\".","details":[["Data","NVDA 156,14 (-23,70%); 26 Year Price Channel; pengukuran 236,25 (688.850,92%) dan 219,90 (2.010,10%); Wave 5 = 200%; Post 155,61; drawdown >50% setelah setiap divergence RSI 2 minggu (teks)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2122472125990638001","orig":"Those who are going long following a 5-wave impulse—especially after it hit the top of a 25-year price channel rail and triggered a MACD bear cross—will likely find that NVDA drops significantly lower over the coming year. Lastly, and not shown, every 2-week RSI bearish divergence resulted in a greater than 50% drawdown on NVDA. Every. Single. One. We just completed the largest RSI divergence in the history of the stock.","asset":"Semikonduktor","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_242","now":{"img":"now_242","label":"NVDA (Yahoo Finance)","postClose":"155,5","postDate":"17 Nov 26","last":"141,4","lastDate":"21 Des 26","chg":-9.02,"hi":"171,5","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"249","group":"more","title":"NVIDIA / NVDA (2W) - kekhawatiran NVDA dua bulan lalu terbukti, dari $220 ke $168","wib":"2026-11-11T06:35","wibLabel":"11 Nov 2026, 06:35 WIB","analisa":"Sekitar dua bulan lalu ia menyoroti potensi kekhawatiran soal NVDA berdasarkan analisa teknikal. Pelaku pasar sering mengaitkan pergerakan harga dengan berita, tetapi chart biasanya menunjukkan perubahan itu jauh lebih awal. Saat chart berbicara, kita wajib mendengarkan. Harga NVDA saat diposting $220, harga penutupan hari itu $168. Chart 2 minggu (dibuat 17 Sep 2026) menunjukkan channel harga 26 tahun dengan NVDA di rail atas, tanda \"BLOW OFF TOP!\", Wave 5 = 200%, dan panel bawah dengan beberapa bearish divergence, termasuk yang terbesar dalam sejarah NVDA saat rail atas tercapai.","details":[["Data","NVDA saat diposting $220; penutupan $168; NVDA 219,34 (+0,48%) pada chart; 26 Year Price Channel; Wave 5 = 200%; koreksi -90%, -84%, -67%, -57%; October 2022 Low; 2000 Dot Com Top."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2120299275699577152","orig":"NVDA \n\nApproximately two months ago, I highlighted potential concerns regarding NVDA based on technical analysis. While market participants often attribute price movements to news, charts typically indicate these shifts well in advance.\n\nWhen the charts speak, it is incumbent upon us to listen. \n\nNVDA price when posted: $220\nNVDA closing price today: $168","asset":"Semikonduktor","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_249","now":{"img":"now_249","label":"NVDA (Yahoo Finance)","postClose":"173,7","postDate":"11 Nov 26","last":"141,4","lastDate":"21 Des 26","chg":-18.59,"hi":"171,5","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"250","group":"more","title":"VanEck Semiconductor ETF / SMH (1D) - update semikonduktor, pengukuran retrace ABC tercapai","wib":"2026-11-05T21:43","wibLabel":"5 Nov 2026, 21:43 WIB","analisa":"Update semikonduktor. Ia mengingatkan ada batasan pada arahan yang bisa ia berikan lewat media sosial, dan berterima kasih kepada mereka yang memperhatikan peringatan ini serta yang mendaftar Key Report gratis. Chart harian SMH menampilkan hitungan gelombang Elliott (I-V lalu (A)(B)(C) dan (1)-(5)), zona \"Measurement for an ABC retrace acquired\" di area puncak (C), garis MA Ribbon, dan proyeksi merah turun untuk gelombang (4) dan (5) dari III.","details":[["Data","SMH 477,83 (-26,44, -5,24%); MA Ribbon (SMA 20, 50, 100, 200) 545,41, 568,42, 575,68, 521,60; Fibonacci 1 (640,76), 0,786 (617,20), 0,236 (500,57); +19% dua kali."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2118353486215516434","orig":"Semiconductor - Update\n\nAs I have previously noted on X, there are limitations to the guidance I can provide through social media. I would like to express my sincere appreciation to those who took the time to heed these warnings. Furthermore, I would like to thank everyone who signed up for their complimentary Key Report, and I trust that the insights provided within the document have proven beneficial to you.\n\nHave a Terrific Thursday! \n\nSource:","asset":"Semikonduktor","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_250","now":{"img":"now_250","label":"SMH (Yahoo Finance)","postClose":"447,7","postDate":"5 Nov 26","last":"465,9","lastDate":"21 Des 26","chg":4.06,"hi":"516,7","lo":"393,9","events":[],"offchart":[],"note":"Pengukuran retrace ABC tercapai; proyeksi lanjutannya lebih rendah."},"levels":[]}];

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
    <Page title="Semikonduktor & saham bagian 3 | @JTheretohelp1" summary="Chart semikonduktor dan saham individu tambahan dari @JTheretohelp1 (postingan 225–263), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN TAMBAHAN 225–263 · NOV 2026 – DES 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Semikonduktor & saham (bagian 3: postingan tambahan)</div>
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
