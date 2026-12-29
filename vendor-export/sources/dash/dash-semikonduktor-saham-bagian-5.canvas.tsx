import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_389":{"s":"saham5_orig","x":0.017537,"y":0.0,"w":0.213952,"h":0.3329,"ar":0.53613},"orig_354":{"s":"saham5_orig","x":0.262666,"y":0.0,"w":0.224474,"h":0.3329,"ar":0.5625},"orig_367":{"s":"saham5_orig","x":0.50039,"y":0.118336,"w":0.249415,"h":0.096229,"ar":2.16216},"orig_368":{"s":"saham5_orig","x":0.750585,"y":0.118336,"w":0.249415,"h":0.096229,"ar":2.16216},"orig_369":{"s":"saham5_orig","x":0.011302,"y":0.33355,"w":0.226812,"h":0.3329,"ar":0.56836},"orig_370":{"s":"saham5_orig","x":0.250195,"y":0.454486,"w":0.249415,"h":0.090702,"ar":2.29391},"orig_381":{"s":"saham5_orig","x":0.50039,"y":0.452536,"w":0.249415,"h":0.094603,"ar":2.19931},"orig_385":{"s":"saham5_orig","x":0.765004,"y":0.33355,"w":0.220187,"h":0.3329,"ar":0.55176},"orig_387":{"s":"saham5_orig","x":0.017147,"y":0.6671,"w":0.215121,"h":0.3329,"ar":0.53906},"thumb_389":{"s":"saham5_th","x":0.01737,"y":0.0,"w":0.2134,"h":0.33195,"ar":0.5375},"thumb_354":{"s":"saham5_th","x":0.263027,"y":0.0,"w":0.223325,"h":0.33195,"ar":0.5625},"thumb_367":{"s":"saham5_th","x":0.501241,"y":0.118257,"w":0.248139,"h":0.095436,"ar":2.17391},"thumb_368":{"s":"saham5_th","x":0.751861,"y":0.118257,"w":0.248139,"h":0.095436,"ar":2.17391},"thumb_369":{"s":"saham5_th","x":0.011166,"y":0.334025,"w":0.225806,"h":0.33195,"ar":0.56875},"thumb_370":{"s":"saham5_th","x":0.25062,"y":0.454357,"w":0.248139,"h":0.090249,"ar":2.29885},"thumb_381":{"s":"saham5_th","x":0.501241,"y":0.452282,"w":0.248139,"h":0.094398,"ar":2.1978},"thumb_385":{"s":"saham5_th","x":0.765509,"y":0.334025,"w":0.219603,"h":0.33195,"ar":0.55312},"thumb_387":{"s":"saham5_th","x":0.01737,"y":0.66805,"w":0.2134,"h":0.33195,"ar":0.5375},"now_389":{"s":"saham5_now","x":0.0,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_354":{"s":"saham5_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_367":{"s":"saham5_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_368":{"s":"saham5_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.332753,"ar":1.67277},"now_369":{"s":"saham5_now","x":0.0,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_370":{"s":"saham5_now","x":0.250098,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_381":{"s":"saham5_now","x":0.500195,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_385":{"s":"saham5_now","x":0.750293,"y":0.333624,"w":0.249707,"h":0.332753,"ar":1.67277},"now_387":{"s":"saham5_now","x":0.0,"y":0.667247,"w":0.249707,"h":0.332753,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "saham5_now": "../assets/7006d0aa9fd8ce7dca4c3f19.webp",
  "saham5_orig": "../assets/13c2bedb2178c48419bd5729.webp",
  "saham5_th": "../assets/306a95cd9f29ce536bd18dd8.webp",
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
const DATA: Card[] = [{"num":"389","group":"more","title":"Visa / V (Monthly) - hanging man di rail dan bearish divergence RSI bulanan, Visa seperti Mastercard sedang membentuk puncak","wib":"2026-12-23T01:50","wibLabel":"23 Des 2026, 01:50 WIB","analisa":"Ia menilai Visa, seperti Mastercard, sedang membentuk puncak. Alasannya ada dua: muncul candle hanging man tepat di rail (garis tren naik) pada chart bulanan, dan ada bearish divergence RSI bulanan, yaitu harga mencetak puncak lebih tinggi sementara RSI lebih rendah. Ia juga menulis bahwa invalidasi untuk posisi short apa pun adalah break (tembus) rail. Chart bulanan Visa Inc. (NYSE) menunjukkan channel naik sejak 2019 dengan harga 437,90 di rail atas, ditandai silang merah; tiga koreksi besar sebelumnya di dalam channel ditandai panah hijau (-38,14%, -31,27%, -21,57%). Chart ini hanya dibagikan sebagai link TradingView di dalam postingan.","details":[["Data","V 437,90 (+5,20, +1,20%) pada chart asli; hanging man di rail; Monthly Bearish Divergence pada RSI; koreksi sebelumnya -81,92 (-38,14%), -78,60 (-31,27%), -80,90 (-21,57%)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2135447968643703213","orig":"Visa (V) - Monthly \n\nI’ll give X followers a gift for Christmas! 🎁🎄 \n\n• Hanging man at rail\n• Monthly Bearish Div (RSI)\n\nVisa, like Master Card, are topping. \n\nInvalidation on any short = Break of rail. Not financial advice\n\nHave a terrific Tuesday! 😊","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_389","now":{"img":"now_389","label":"V (Yahoo Finance)","postClose":"440,8","postDate":"23 Des 26","last":"440,8","lastDate":"23 Des 26","chg":0.0,"hi":null,"lo":null,"events":[],"offchart":[],"note":"Postingan menyebut invalidasi short berupa break rail, tanpa angka pasti."},"levels":[{"v":"437,9","label":"Rail atas channel / harga saat posting ~437,9","role":"R"}]},{"num":"354","group":"more","title":"Strategy / MSTR (1W) - puncak dan puncak kedua MSTR sudah dipanggil, diperkirakan jatuh di bawah $10 menuju kebangkrutan","wib":"2026-02-15T04:22","wibLabel":"15 Feb 2026, 04:22 WIB","analisa":"Balasan kepada @cryptofergani. Menurutnya mereka memanggil puncak MSTR dan juga puncak kedua MSTR. Ia memperkirakan MSTR akan bounce lalu jatuh ke bawah $10 dalam perjalanannya menuju kebangkrutan. Chart mingguan MSTR menampilkan level Fibonacci retracement; harga 445,72 berada tepat di bawah 0,786 (453,37) setelah rebound dari area 0,382-0,5.","details":[["Data","MSTR 445,72 (-5,62, -1,25%); Fibonacci 1 (543,89), 0,786 (453,37), 0,618 (393,00), 0,5 (355,47), 0,382 (321,52), 0,236 (283,97), 0 (232,33); target teks di bawah $10."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2022783556561383888","orig":"@cryptofergani We called THE top of MSTR \n\nAND \n\nThe second top of MSTR. \n\nMSTR will bounce and then fall to less than $10 on its way to bankruptcy.","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_354","now":{"img":"now_354","label":"MSTR (Yahoo Finance)","postClose":"133,9","postDate":"13 Feb 26","last":"61,41","lastDate":"23 Des 26","chg":-54.13,"hi":"197,0","lo":"51,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"453,4","label":"Fib 0,786 453,37","role":"R"}]},{"num":"367","group":"more","title":"NVIDIA / NVDA (1M) - struktur H&S jelek setelah menyentuh rail multi-tahun, jangan fade bearish divergence bulanan","wib":"2026-02-02T09:51","wibLabel":"2 Feb 2026, 09:51 WIB","analisa":"Balasan kepada @TrendSpider. Ia menyarankan mempertimbangkan bahwa akuntansi dan pembiayaan saling silang di antara pemain AI lain sangat mencurigakan, dan NVDA memiliki struktur head and shoulders top yang jelek setelah menyentuh rail multi-tahun. Ia menambahkan: jangan fade bearish divergence bulanan. Chart bulanan NVIDIA menunjukkan channel harga multi-tahun dengan harga 191,13 di dekat rail atas, ditandai panah merah. Panel bawah oscillator menunjukkan puncak yang menurun dengan garis merah turun (bearish divergence).","details":[["Data","NVDA 191,13 (-1,38, -0,72%); channel harga multi-tahun; oscillator dengan bearish divergence."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2018155250545287375","orig":"@TrendSpider One thing you might want to consider:\n👇 \nTheir accounting & circle jerk financing amongst other Ai players is HIGHLY suspicious, furthermore NVDA has a nasty H&S top structure after hitting a multiyear rail. But hey, what do I know? \n\nPS-don’t fade a monthly bearish divergence.","asset":"Semikonduktor","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_367","now":{"img":"now_367","label":"NVDA (Yahoo Finance)","postClose":"185,6","postDate":"2 Feb 26","last":"140,8","lastDate":"23 Des 26","chg":-24.14,"hi":"243,4","lo":"118,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"368","group":"more","title":"Strategy / MSTR (3M) - pemegang saham MSTR diminta \"look left\", fraktal runtuhnya setelah gelembung dot-com","wib":"2026-02-01T06:14","wibLabel":"1 Feb 2026, 06:14 WIB","analisa":"Balasan kepada @Strategy dan @saylor. Ia mengatakan mereka akan insolvent, bahkan sudah insolvent, dan menyayangkan investor yang membeli perusahaan perantara alih-alih memiliki Bitcoin. Menurutnya pasokan BTC yang terpaksa dibuang MSTR ke pasar akan menekan harga Bitcoin lebih rendah. Ia menyuruh pemegang saham \"look left\", karena itulah masa depan mereka. Chart 3 bulan MSTR membandingkan struktur puncak dot-com 2000 (kiri, jatuh -99% ke 0,4202) dengan struktur saat ini (kanan) yang membentuk segitiga menyempit di area \"Two Fib Confluence\", dengan proyeksi garis putus-putus turun -90%.","details":[["Data","MSTR 149,71 (+6,52, +4,55%); Fibonacci kiri 1,618 (540,56), 1 (334,25), 0,786 (262,81), 0,618 (206,73), 0,5 (167,34), 0,382 (127,94), 0,236 (79,20), 0 (0,4202); kanan 4,236 (521,79), 3,618 (447,61), 2,618 (327,59), 1,618 (207,57), 1 (133,39), 0,786 (107,71); penurunan -99% dan -90%."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2017738401391284367","orig":"@Strategy @saylor You’ll be insolvent soon, scratch that, you already are. \n\nImagine investing in a company as an intermediary 🆚 owning Bitcoin. \n\nSadly, your con will be the supply that MSTR will be forced to dump into the mkt driving $BTC even lower!\n\nShareholders, look left, that’s your future","asset":"Saham individu","tf":"Kuartalan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_368","now":{"img":"now_368","label":"MSTR (Yahoo Finance)","postClose":"149,7","postDate":"30 Jan 26","last":"61,41","lastDate":"23 Des 26","chg":-58.98,"hi":"197,0","lo":"51,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"369","group":"more","title":"Microsoft / MSFT (1M) - MSFT akan lebih rendah, jangan fade bear cross MACD bulanan","wib":"2026-01-26T05:01","wibLabel":"26 Jan 2026, 05:01 WIB","analisa":"Balasan kepada @TrendSpider: \"It's going lower\". Menurutnya jangan pernah fade bear cross MACD bulanan. Chart bulanan Microsoft menunjukkan harga 465,95 dengan gap terbuka di sekitar 400-445 yang ditandai kotak abu-abu \"GAP\", serta penurunan sebelumnya -30% dan -18%. Panel MACD bulanan menunjukkan bear cross terbaru (panah merah), dibandingkan dengan bear cross sebelumnya (panah putih) yang mendahului penurunan -30% dan -18%.","details":[["Data","MSFT 465,95 (+14,81, +3,28%); GAP ~400-445; penurunan -30% dan -18%; garis vertikal 01 Mar '22 dan 01 Nov '24; MACD bulanan bear cross."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2015545531804610675","orig":"@TrendSpider It’s going lower \n\nNever fade a Monthly MACD Bear cross.","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_369","now":{"img":"now_369","label":"MSFT (Yahoo Finance)","postClose":"470,3","postDate":"26 Jan 26","last":"460,2","lastDate":"23 Des 26","chg":-2.14,"hi":"559,2","lo":"349,2","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"370","group":"more","title":"Netflix / NFLX (2W) - NFLX sudah kehilangan tren timeframe tinggi dan berada dalam death spiral","wib":"2026-01-21T06:27","wibLabel":"21 Jan 2026, 06:27 WIB","analisa":"Balasan kepada @Jake__Wujastyk: \"You're kidding, right?\". Menurutnya saham ini sudah \"matang\" selama berminggu-minggu setelah kehilangan tren timeframe tingginya, dan kini berada dalam death spiral. Puncaknya sudah tercapai. Chart 2 minggu Netflix menunjukkan garis tren naik jangka panjang yang jebol; panah merah menandai penurunan besar setelah puncak 2011, 2021, dan puncak terbaru 2025, dengan harga kini 87,26.","details":[["Data","NFLX 87,26 (-0,74, -0,84%); post 83,19; garis tren jangka panjang dari ~0,2 (2009); puncak ~5 (2011), ~100 (2021), ~130 (2025)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2013755273454772644","orig":"@Jake__Wujastyk You’re kidding, right?\n\nThis stock has been cooked for weeks after it lost its higher time frame trend. It’s now in the throes of a death spiral 🌀 \n\nTops has been in.","asset":"Saham individu","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_370","now":{"img":"now_370","label":"NFLX (Yahoo Finance)","postClose":"85,36","postDate":"21 Jan 26","last":"64,75","lastDate":"23 Des 26","chg":-24.14,"hi":"108,9","lo":"56,56","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"381","group":"more","title":"Tesla / TSLA (1D) - TSLA perlu menembus Fibonacci 0,786","wib":"2025-12-07T06:29","wibLabel":"7 Des 2025, 06:29 WIB","analisa":"Balasan kepada @Barchart: \"Needs to clear the .786.\" Chart harian Tesla menunjukkan penurunan dari puncak sekitar 470 pada awal November 2025 ke sekitar 385, lalu rebound ke 455,00, tepat di level Fibonacci 0,786 (454,52) yang ditunjuk panah putih dari kanan.","details":[["Data","TSLA 455,00 (+0,47, +0,10%); Fibonacci 1 (474,03), 0,786 (454,52), 0,618 (~439), 0,5 (428,46), 0,382 (417,71), 0,236 (404,40), 0 (382,90); garis tren turun putus-putus."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/1997448298303775208","orig":"@Barchart Needs to clear the .786.","asset":"Saham individu","tf":"Harian","bias":"Netral","status":"tidak bisa dinilai","img":"orig_381","now":{"img":"now_381","label":"TSLA (Yahoo Finance)","postClose":"455,0","postDate":"5 Des 25","last":"394,0","lastDate":"23 Des 26","chg":-13.4,"hi":"498,8","lo":"297,4","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"454,5","label":"Fib 0,786 454,52","role":"R"}]},{"num":"385","group":"more","title":"Strategy / MSTR (dot-com) - \"look left\": MSTR anjlok 99,88% setelah gelembung dot-com","wib":"2025-11-20T01:05","wibLabel":"20 Nov 2025, 01:05 WIB","analisa":"Balasan kepada @John44132719. Menurutnya, seandainya mereka mau \"look left\" di chart: ia (Saylor) meraup untung dari para pengikutnya saat gelembung dot-com. Ia memakai kerumunan untuk keuntungannya dan menunggangi narasi apa pun untuk mengeruk domba-dombanya; kali ini narasinya adalah Bitcoin. Chart historis MSTR 1999-2005 menunjukkan harga melonjak ke puncak sekitar 334 pada 2000, tepat di Fibonacci 1 (334,25), lalu anjlok hingga -99,88% ke sekitar 0,42 pada 2002, dan pulih perlahan ke sekitar 7,34 pada 2005.","details":[["Data","Harga terakhir 7,34; Fibonacci 1,618 (540,56), 1 (334,25), 0,786 (262,81), 0,618 (206,73), 0,5 (167,34), 0,382 (127,94), 0,236 (79,20), 0 (0,4202); pengukuran -333,9187 (-99,88%), 6 bars, 84d, Vol 61,24M."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1991206123307717053","orig":"@John44132719 If they would only “look left” on the chart, John. He cashed in on his sheeple during the dot com bubble 🫧 \n\nHe uses the crowd to his advantage and jumps on whatever narrative he can to fleece the sheep. This go around it was Bitcoin. \n\nImagine having to go through this? 😱 \n👇","asset":"Saham individu","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_385","now":{"img":"now_385","label":"MSTR (Yahoo Finance)","postClose":"177,1","postDate":"20 Nov 25","last":"61,41","lastDate":"23 Des 26","chg":-65.33,"hi":"198,4","lo":"51,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"387","group":"more","title":"Strategy / MSTR (1M) - struktur kembar MSTR: puncak 2021 dan puncak 2025, Bitcoin bear market dalam emas dan nominal","wib":"2025-11-19T23:33","wibLabel":"19 Nov 2025, 23:33 WIB","analisa":"Balasan kepada @NorthstarCharts dan @KinesisMonetary: \"Tell em about MSTR, NS.\" Ia setuju bahwa Bitcoin berada dalam bear market jika dihitung dalam emas maupun secara nominal. Menurutnya hanya sedikit yang memahami logika Northstar, dan ia memberi selamat kepada yang sudah memahaminya. Chart bulanan Strategy Inc menampilkan dua kotak inset dengan struktur yang mirip: puncak 2021 di sekitar 133 dan puncak 2025 \"543 ATH\" di sekitar 520, masing-masing dengan pola puncak dan garis tren. Setelah puncak 2025, garis putus-putus memproyeksikan penurunan. Panel MACD bulanan sudah bear cross dengan histogram merah.","details":[["Data","MSTR 188,07 (-18,73, -9,06%); 543 ATH; Fibonacci 4,236 (521,79), 3,618 (447,61), 2,618 (327,59), 1,618 (207,57), 1 (133,39), 0,786 (107,71), 0,618 (87,54), 0,5 (73,38), 0,382 (59,22), 0,236, 0 (13,37)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1991183088479514940","orig":"@NorthstarCharts @KinesisMonetary Tell em about MSTR, NS. 😂 \n\nAnd yes, Bitcoin is in a bear market in gold and in nominal terms. Few understand your logic, but to the ones who have, congrats! Keep up the excellent work, Northstar!","asset":"Saham individu","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_387","now":{"img":"now_387","label":"MSTR (Yahoo Finance)","postClose":"186,5","postDate":"19 Nov 25","last":"61,41","lastDate":"23 Des 26","chg":-67.07,"hi":"198,4","lo":"51,65","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"133,4","label":"Fib 1 133,39","role":"N"}]}];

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
    <Page title="Semikonduktor & saham bagian 5 | @JTheretohelp1" summary="Chart semikonduktor dan saham individu dari @JTheretohelp1 (postingan 264–390), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Semikonduktor & saham bagian 5</div>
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
