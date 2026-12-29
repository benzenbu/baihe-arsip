import { Page, Image, useState, useMemo, useEffect, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_r08":{"s":"logam_orig","x":0.0,"y":0.039256,"w":0.25,"h":0.170971,"ar":1.93353},"orig_027":{"s":"logam_orig","x":0.25,"y":0.048554,"w":0.25,"h":0.152376,"ar":2.16949},"orig_028":{"s":"logam_orig","x":0.530469,"y":0.0,"w":0.189062,"h":0.25,"ar":1.0},"orig_030":{"s":"logam_orig","x":0.822656,"y":0.0,"w":0.104688,"h":0.25,"ar":0.55372},"orig_031":{"s":"logam_orig","x":0.072656,"y":0.25,"w":0.104688,"h":0.25,"ar":0.55372},"orig_034":{"s":"logam_orig","x":0.25,"y":0.299587,"w":0.25,"h":0.15031,"ar":2.19931},"orig_036":{"s":"logam_orig","x":0.574219,"y":0.25,"w":0.101562,"h":0.25,"ar":0.53719},"orig_046":{"s":"logam_orig","x":0.75,"y":0.299587,"w":0.25,"h":0.15031,"ar":2.19931},"orig_071":{"s":"logam_orig","x":0.0,"y":0.523244,"w":0.25,"h":0.203512,"ar":1.62437},"orig_090":{"s":"logam_orig","x":0.292969,"y":0.5,"w":0.164062,"h":0.25,"ar":0.86777},"orig_099":{"s":"logam_orig","x":0.5,"y":0.539256,"w":0.25,"h":0.170971,"ar":1.93353},"orig_107":{"s":"logam_orig","x":0.822656,"y":0.5,"w":0.104688,"h":0.25,"ar":0.55372},"orig_109":{"s":"logam_orig","x":0.0,"y":0.787707,"w":0.25,"h":0.174587,"ar":1.89349},"orig_116":{"s":"logam_orig","x":0.260547,"y":0.75,"w":0.228906,"h":0.25,"ar":1.21074},"orig_134":{"s":"logam_orig","x":0.572656,"y":0.75,"w":0.104688,"h":0.25,"ar":0.55372},"now_r08":{"s":"logam_now","x":0.0,"y":0.0,"w":0.249609,"h":0.25,"ar":1.67277},"now_027":{"s":"logam_now","x":0.25,"y":0.0,"w":0.249609,"h":0.25,"ar":1.67277},"now_028":{"s":"logam_now","x":0.5,"y":0.0,"w":0.249609,"h":0.25,"ar":1.67277},"now_030":{"s":"logam_now","x":0.75,"y":0.0,"w":0.249609,"h":0.25,"ar":1.67277},"now_031":{"s":"logam_now","x":0.0,"y":0.25,"w":0.249609,"h":0.25,"ar":1.67277},"now_034":{"s":"logam_now","x":0.25,"y":0.25,"w":0.249609,"h":0.25,"ar":1.67277},"now_036":{"s":"logam_now","x":0.5,"y":0.25,"w":0.249609,"h":0.25,"ar":1.67277},"now_046":{"s":"logam_now","x":0.75,"y":0.25,"w":0.249609,"h":0.25,"ar":1.67277},"now_071":{"s":"logam_now","x":0.0,"y":0.5,"w":0.249609,"h":0.25,"ar":1.67277},"now_090":{"s":"logam_now","x":0.25,"y":0.5,"w":0.249609,"h":0.25,"ar":1.67277},"now_099":{"s":"logam_now","x":0.5,"y":0.5,"w":0.249609,"h":0.25,"ar":1.67277},"now_107":{"s":"logam_now","x":0.75,"y":0.5,"w":0.249609,"h":0.25,"ar":1.67277},"now_109":{"s":"logam_now","x":0.0,"y":0.75,"w":0.249609,"h":0.25,"ar":1.67277},"now_116":{"s":"logam_now","x":0.25,"y":0.75,"w":0.249609,"h":0.25,"ar":1.67277},"now_134":{"s":"logam_now","x":0.5,"y":0.75,"w":0.249609,"h":0.25,"ar":1.67277},"thumb_r08":{"s":"logam_th","x":0.0,"y":0.039735,"w":0.25,"h":0.17053,"ar":1.94175},"thumb_027":{"s":"logam_th","x":0.25,"y":0.048013,"w":0.25,"h":0.152318,"ar":2.17391},"thumb_028":{"s":"logam_th","x":0.53,"y":0.0,"w":0.18875,"h":0.25,"ar":1.0},"thumb_030":{"s":"logam_th","x":0.8225,"y":0.0,"w":0.10375,"h":0.25,"ar":0.54967},"thumb_031":{"s":"logam_th","x":0.0725,"y":0.25,"w":0.10375,"h":0.25,"ar":0.54967},"thumb_034":{"s":"logam_th","x":0.25,"y":0.299669,"w":0.25,"h":0.150662,"ar":2.1978},"thumb_036":{"s":"logam_th","x":0.57375,"y":0.25,"w":0.10125,"h":0.25,"ar":0.53642},"thumb_046":{"s":"logam_th","x":0.75,"y":0.299669,"w":0.25,"h":0.150662,"ar":2.1978},"thumb_071":{"s":"logam_th","x":0.0,"y":0.523179,"w":0.25,"h":0.203642,"ar":1.62602},"thumb_090":{"s":"logam_th","x":0.2925,"y":0.5,"w":0.16375,"h":0.25,"ar":0.86755},"thumb_099":{"s":"logam_th","x":0.5,"y":0.539735,"w":0.25,"h":0.17053,"ar":1.94175},"thumb_107":{"s":"logam_th","x":0.8225,"y":0.5,"w":0.10375,"h":0.25,"ar":0.54967},"thumb_109":{"s":"logam_th","x":0.0,"y":0.788079,"w":0.25,"h":0.173841,"ar":1.90476},"thumb_116":{"s":"logam_th","x":0.26125,"y":0.75,"w":0.2275,"h":0.25,"ar":1.2053},"thumb_134":{"s":"logam_th","x":0.5725,"y":0.75,"w":0.10375,"h":0.25,"ar":0.54967}};

const SHEETS: Record<string, string> = {
  "logam_now": "../assets/200269e627212fc3cdde0013.webp",
  "logam_orig": "../assets/c010bd4b3dc588e676a02ca2.webp",
  "logam_th": "../assets/95e441b832d72d370aba4dae.jpg",
};

function ChartImg({ name, alt, mode, boxH }: { name: string; alt: string; mode: "cover" | "contain"; boxH?: number }) {
  const m = SPRITES[name];
  if (!m) return null;
  const ar = m.ar;
  const inner = (
    <div style={{ position: "absolute", width: (100 / m.w) + "%", left: (-m.x / m.w * 100) + "%", top: (-m.y / m.h * 100) + "%" }}>
      <Image src={SHEETS[m.s]} alt={alt} width="100%" />
    </div>
  );
  if (mode === "contain") {
    return <div style={{ position: "relative", width: "100%", aspectRatio: String(ar), overflow: "hidden", background: "#ffffff" }}>{inner}</div>;
  }
  const H = boxH ?? 70;
  return (
    <div style={{ position: "relative", width: "100%", height: H, overflow: "hidden", background: "#ffffff" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative", width: "100%", aspectRatio: String(ar), overflow: "hidden", flex: "0 0 auto" }}>{inner}</div>
      </div>
    </div>
  );
}

const DATA: Card[] = [{"num":"R08","group":"recent","title":"GOLD (Emas, mingguan) - Fibonacci ABC & hitungan Elliott","wib":"2026-10-23T20:27","wibLabel":"23 Okt 2026, 20:27 WIB","analisa":"Elliott Wave (i-v, a-b-c), Fibonacci, weekly 100MA","details":[["Target","sekitar 3.291,45, \"Point of Control Below June 30th Low, Also equated to Fib Measurement\""],["Teks postingan","emas dalam rezim \"2-step down, 1-step up\" sampai pengukuran Fibonacci ABC besar tercapai. Support jangka pendek di weekly 100MA (garis hijau)."]],"nilai":"tinggi","nilaiRaw":"tinggi (aset non-kripto)","link":"https://x.com/JTheretohelp1/status/2113623276048273711","orig":"GOLD\nWhile there are sure to be bounces along the way, Gold is stuck in a 2-step down, 1-step up regime that probably will not stop until we reach the acquired Fibonacci measurement of the larger ABC move. Near term support = Weekly 100MA (green line)\nHave a Fantastic Friday!","asset":"Emas/perak/miner","tf":"Mingguan","bias":"Bearish","status":"masih berjalan","img":"orig_r08","now":{"img":"now_r08","label":"Gold futures GC=F (Yahoo Finance)","postClose":"4.008","postDate":"23 Okt 26","last":"3.604","lastDate":"23 Des 26","chg":-10.08,"hi":"4.158","lo":"3.425","events":[{"what":"target","level":"3.291","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"3.291","label":"Target Fib ABC ~3.291","role":"T"}]},{"num":"116","group":"older","title":"Rasio TNX/BTC (Weekly) - DI+ di atas DI-, tren naik rasio = bahaya bagi Bitcoin","wib":"2026-09-15T21:30","wibLabel":"15 Sep 2026, 21:30 WIB","analisa":"Influencer tidak memposting chart jenis ini. Bagi yang paham, Bitcoin bisa segera dalam bahaya serius untuk turun lebih jauh. DI+ mingguan berada di atas DI- (panel atas), dan rasio membuat higher high dan higher low di atas EMA20/MA50.","details":[["Data","TNX:$BTCUSD 0,00066 (+1,35%). EMA(20) 0,0007; MA(50) 0,0006; MA(200) 0,0008. ADX 21,97; +DI 40,63; -DI 34,73."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2099868418325303644","orig":"TNX/BTC Ratio Chart – Weekly /  / Influencers (aka not market technicians) don’t post these types of charts, let alone understand them. /  / But to those who do, Bitcoin could soon be in serious danger of falling lower. /  / Weekly DI+ is over DI− (top pane), and higher highs and higher","asset":"Rasio","tf":"Mingguan","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_116","now":{"img":"now_116","label":"Rasio TNX/BTC, dihitung dari ^TNX dan BTC-USD (Yahoo Finance)","postClose":"0,00007","postDate":"15 Sep 26","last":"0,00011","lastDate":"21 Des 26","chg":68.56,"hi":"0,00012","lo":"0,00006","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"028","group":"older","title":"MINYAK WTI (harian) - Fib Measurement A->B->C tercapai","wib":"2026-09-11T23:36","wibLabel":"11 Sep 2026, 23:36 WIB","analisa":"Fibonacci ABC, divergensi histogram","details":[["Harga saat chart dibuat","100,347"],["Fibonacci","1 = 103,475 | 0,786 = 96,506 | 0,618 = 91,366 | 0,5 = 87,920 | 0,382 = 84,604 | 0,236 = 80,673 | 0 = 74,703"],["Teks postingan","\"$104.84 = New Resistance\" (jangka pendek); timeframe lebih besar masih konstruktif"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2098450715911856136","orig":"Oil - Daily Fib Measurement* Acquired   /  / Given the recent technical developments with a diverging Histogram, Oil bulls have a new level that now becomes short term resistance.  /  / I have overlaid a small white “X” to assist any who aren’t familiar with how Fibonacci Measurements work.  /  / $104.84 = New Resistance  /  / *Measurement taken from A->B->C /  / Again, THIS IS SHORT TERM. Higher time frames still are quite constructive.  /  / Have a Terrific Friday! 😊  /  / Source: 7th Key Financial","asset":"Lainnya","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_028","now":{"img":"now_028","label":"Minyak WTI futures (Yahoo Finance)","postClose":"100,1","postDate":"11 Sep 26","last":"83,65","lastDate":"23 Des 26","chg":-16.39,"hi":"110,5","lo":"75,57","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"104,8","label":"Resistance baru 104,84","role":"R"}]},{"num":"099","group":"older","title":"Silver (Monthly) - Channel naik multi-dekade, support struktural breakout & MA20 bulanan","wib":"2026-06-24T23:04","wibLabel":"24 Jun 2026, 23:04 WIB","analisa":"Balasan ke @TechCharts yang setuju bahwa level ini bukan hanya titik breakout original, tetapi juga lokasi MA20 bulanan. Chart menunjukkan channel naik jangka panjang; garis horizontal \"Structural Support (Point of Original Breakout)\" sekitar 45-46, dengan harga yang baru turun tajam dari puncak di atas 100.","details":[["Data","Close 58,7270 (-16,5650 / -22,00% di chart). Support struktural / MA20 bulanan sekitar 45-46; puncak sebelumnya sekitar 120."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2069813914339017005","orig":"@TechCharts Agree, Aksel! Not only is it the original point of breakout, it is also where the monthly 20SMA resides. Hope all is well!","asset":"Emas/perak/miner","tf":"Bulanan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_099","now":{"img":"now_099","label":"Silver futures SI=F (Yahoo Finance)","postClose":"58,05","postDate":"24 Jun 26","last":"41,01","lastDate":"23 Des 26","chg":-29.35,"hi":"71,16","lo":"40,05","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"45,50","label":"Support struktural ~45-46","role":"S"}]},{"num":"071","group":"older","title":"Gold Spot (Daily) - Memantul dari MA50 dan MA100","wib":"2026-05-12T20:49","wibLabel":"12 Mei 2026, 20:49 WIB","analisa":"Gold bergerak cukup tegas naik dari MA50 dan MA100. Jangka panjang penulis sangat bullish, tapi jangka pendek resistance perlu dihormati.","details":[["Data","Last 4.725,23; SMA(50) 4.769,65; SMA(100) 4.782,93; SMA(200) 4.316,43; high 4.889,36 (17 Apr 2026); low 4.351,40 (26 Mar 2026). Resistance kunci $4.800 dan $5.000."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2054197174192222271","orig":"Gold - Daily /  / Gold is seeing a rather decisive move off its 50- and 100-MA. /  / Long-term, I’m a BIG bull. But in the short run, resistance levels should be respected. $4800 and $5000 remain key areas for the ancient relic to break above.","asset":"Emas/perak/miner","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_071","now":{"img":"now_071","label":"Gold futures GC=F (Yahoo Finance)","postClose":"4.687","postDate":"12 Mei 26","last":"3.604","lastDate":"23 Des 26","chg":-23.11,"hi":"4.755","lo":"3.425","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"4.800","label":"Resistance 4.800","role":"R"},{"v":"5.000","label":"Resistance 5.000","role":"R"}]},{"num":"109","group":"older","title":"Bitcoin/Gold (Daily) - Bounce dari batas bawah range besar","wib":"2026-03-14T00:08","wibLabel":"14 Mar 2026, 00:08 WIB","analisa":"Menurut LSEG, bounce rasio BTC/GOLD terjadi dari batas bawah range besar, menyisakan banyak upside bila gerakan berlanjut; penulis setuju. Tim 7th Key tepat memanggil low. Namun ini RETRACE, bukan high baru pada rasio BTC/Gold maupun harga $.","details":[["Data","BTC/Gold 14,453. Range sekitar 12-40."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2032504164987588892","orig":"Per LSEG, “The BTC/GOLD ratio bounce has occurred from the lower end of a massive range, leaving plenty of upside if the move continues”. I think it does.  /  / Fwiw, our 7th🔑 team nailed the low. However, it will be a RETRACE, not a new high in either the BTC/Gold ratio or $ price.","asset":"Rasio","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_109","now":{"img":"now_109","label":"Rasio BTC/Gold, dihitung dari BTC-USD dan GC=F (Yahoo Finance)","postClose":"14,02","postDate":"13 Mar 26","last":"13,07","lastDate":"23 Des 26","chg":-6.78,"hi":"20,98","lo":"10,98","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"12,00","label":"Batas bawah range ~12","role":"S"}]},{"num":"027","group":"older","title":"DOW/GOLD RATIO (kuartalan) - Bear Market 2026-2036","wib":"2026-02-11T05:56","wibLabel":"11 Feb 2026, 05:56 WIB","analisa":"H&S jangka panjang, Fibonacci","details":[["Rasio saat chart dibuat","9,99"],["Fibonacci","1 = 44,44 | 0,786 = 19,68 | 0,618 = 10,39 | 0,5 = 6,63 | 0,382 = 4,23 | 0,236 = 2,43 | 0 = 1,00"],["Anotasi","\"Key support lost, The Dow will Plummet when Priced to Gold\"; \"When this ratio hits 1 again, stocks will Be a fair value\""],["Teks postingan","\".786 Fib held • Support broken • H&S Measured move=1\""]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2021357619353620666","orig":"Even with all the financial engineering in the world, the Dow Jones Industrials are still in a bear market when priced in REAL money, GOLD! /  / It’s the illusion of money magic🪄🎩 🐇  /  / • 786 Fib held  / • Support broken / • H&S Measured move=1 /  / Enjoy the paper games by the magicians","asset":"Rasio","tf":"Kuartalan","bias":"Bearish","status":"masih berjalan","img":"orig_027","now":{"img":"now_027","label":"Rasio Dow/Gold, dihitung dari ^DJI dan GC=F (Yahoo Finance)","postClose":"9,83","postDate":"11 Feb 26","last":"13,70","lastDate":"21 Des 26","chg":39.33,"hi":"14,71","lo":"8,83","events":[{"what":"target","level":"1,00","hit":null,"dir":"turun","weekly":false}],"offchart":["Target measured move = 1 1,00"],"note":""},"levels":[{"v":"1,00","label":"Target measured move = 1","role":"T"},{"v":"10,39","label":"Fib 0,618","role":"N"}]},{"num":"107","group":"older","title":"Bitcoin/Gold (Monthly) - Breakdown primary support, pergeseran struktural","wib":"2026-01-16T07:04","wibLabel":"16 Jan 2026, 07:04 WIB","analisa":"Selama bertahun-tahun Bitcoin hanya mengalami bear cycle siklikal dalam secular bull terhadap emas. Itu kini berubah: primary support jebol (\"Whoops\"). Pergeseran struktural ini tidak untuk dilawan dan menandakan outperform relatif akan berpihak pada emas dibanding Bitcoin untuk waktu yang cukup lama. Chart juga menandai 2021 Double Top dan penurunan sebelumnya -83%, -72%, -77%.","details":[["Data","BTCUSD/GOLD 21 (+0,23%). Double top 2021 sekitar 36-39."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2011952709734182914","orig":"Bitcoin 🆚 Gold - Monthly  /  / For years, Bitcoin only had cyclical bear cycles within an ongoing secular Bull against Gold. That has changed now.  /  / A structural shift is not one to fade and indicates that relative outperformance will favor gold over Bitcoin for some time to come.","asset":"Rasio","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_107","now":{"img":"now_107","label":"Rasio BTC/Gold, dihitung dari BTC-USD dan GC=F (Yahoo Finance)","postClose":"20,79","postDate":"16 Jan 26","last":"13,07","lastDate":"23 Des 26","chg":-37.13,"hi":"20,98","lo":"10,98","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"030","group":"older","title":"S&P 500 / GOLD (bulanan) - Golden retrace ke 0,618","wib":"2026-01-16T06:58","wibLabel":"16 Jan 2026, 06:58 WIB","analisa":"Fibonacci retracement rasio","details":[["Rasio saat chart dibuat","1,51"],["Fibonacci","1 = 5,60 | 0,786 = 3,47 | 0,618 = 2,38 | 0,5 = 1,82 | 0,382 = 1,40 | 0,236 = 1,01 | 0 = 0,59"],["Inti","kotak putih menyorot area 0,5-0,618"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2011951033396695224","orig":"S&P 🆚 Gold - Monthly  /  / Textbook GOLDen retrace to the .618 Fibonacci level.  /  / The market will only move lower when priced in REAL money. Gold is money, paper is not.  /  / And even if the NOMINAL value of markets goes up, the purchasing power of any gain goes down.  /  / Gold > S&P","asset":"Rasio","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_030","now":{"img":"now_030","label":"Rasio S&P 500/Gold, dihitung dari ^GSPC dan GC=F (Yahoo Finance)","postClose":"1,51","postDate":"16 Jan 26","last":"2,02","lastDate":"21 Des 26","chg":33.84,"hi":"2,10","lo":"1,23","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"2,38","label":"Fib 0,618","role":"N"},{"v":"1,82","label":"Fib 0,5","role":"N"}]},{"num":"134","group":"older","title":"S&P 500 / Gold (Monthly) - Retracement \"GOLD\"en ke Fibonacci 0,618","wib":"2026-01-16T06:58","wibLabel":"16 Jan 2026, 06:58 WIB","analisa":"Retracement textbook ke level Fibonacci 0,618 pada rasio S&P vs Gold. Pasar hanya akan bergerak lebih rendah bila dihargai dalam uang riil. Gold > S&P.","details":[["Data","SPX/GOLD 1,51 (+0,18%). Fib 1 (5,60, puncak 2000); 0,786 (3,47); 0,618 (2,38); 0,5 (1,82); 0,382 (1,40); 0,236 (1,01); 0 (0,59)."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2011951255736738284","orig":"S&P 🆚 Gold - Monthly  /  / A textbook “GOLD”en retrace to the .618 Fibonacci level.  /  / The market will only move lower when priced in REAL money. Gold is money, paper is not.  /  / And even if the NOMINAL value of markets go up, the purchasing power of any gains goes down.  /  / Gold > S&P","asset":"Rasio","tf":"Bulanan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_134","now":{"img":"now_134","label":"Rasio S&P 500/Gold, dihitung dari ^GSPC dan GC=F (Yahoo Finance)","postClose":"1,51","postDate":"16 Jan 26","last":"2,02","lastDate":"21 Des 26","chg":33.84,"hi":"2,10","lo":"1,23","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"2,38","label":"Fib 0,618","role":"N"}]},{"num":"031","group":"older","title":"EMAS (Gold CFD, 1 jam) - Rising wedge jebol","wib":"2026-01-07T08:17","wibLabel":"07 Jan 2026, 08:17 WIB","analisa":"rising wedge, Fibonacci, bearish divergence","details":[["Harga saat chart dibuat","4.471,180"],["Fibonacci","1 = 4.549,771 | 0,786 = 4.490,577 | 0,618 = 4.444,444 | 0,5 = 4.413 | 0,382 = 4.378,826 | 0 = 4.273,160"],["Teks postingan","jangka panjang sangat bullish, jangka pendek koreksi; rising wedge jebol setelah back test ke 0,786"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2008709566654251339","orig":"Gold -Hourly TA /  / Long term: Bullish (Very Bullish!) /  / Short term: Correction   /  / • Rising wedge break after back test to .786 Fibonacci level  /  / • Note: bearish divergence on the oscillators were the “tell” as we rode back into overhead supply /  / Again, long term, Gold wins 🏆","asset":"Emas/perak/miner","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_031","now":{"img":"now_031","label":"Gold futures GC=F (Yahoo Finance)","postClose":"4.462","postDate":"7 Jan 26","last":"3.604","lastDate":"23 Des 26","chg":-19.24,"hi":"5.586","lo":"3.425","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"034","group":"older","title":"RASIO BTC/GOLD (2 minggu) - Support utama hilang","wib":"2025-12-07T02:55","wibLabel":"07 Des 2025, 02:55 WIB","analisa":"volume shelf, MACD 2 minggu","details":[["Data","support utama jebol, MACD bear cross dan mengancam turun di bawah garis 0. Tinggal satu volume shelf sebagai support. Dead cat bounce mungkin terjadi, tapi menurutnya tren sudah berubah."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1997394509349453930","orig":"Gold 🆚 Bitcoin  /  / • Primary support lost   /  / • 2-Week MACD Bear cross  /  / • MACD threatens move below 0-line  /  / • Only a lone vol shelf acts as support  /  / A dead cat bounce against gold can be expected. However, the trend has changed and those that are wise, will heed it!","asset":"Rasio","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_034","now":{"img":"now_034","label":"Rasio BTC/Gold, dihitung dari BTC-USD dan GC=F (Yahoo Finance)","postClose":"21,07","postDate":"5 Des 25","last":"13,07","lastDate":"23 Des 26","chg":-37.96,"hi":"22,54","lo":"10,98","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"036","group":"older","title":"EMAS (2 jam) - Kemungkinan ending diagonal","wib":"2025-11-28T09:46","wibLabel":"28 Nov 2025, 09:46 WIB","analisa":"Elliott ending diagonal, Fibonacci","details":[["Data","jangka panjang bullish, tapi ada kemungkinan ending diagonal. Terkonfirmasi kalau lower rail jebol. Invalidasi: close mingguan di atas Fib 0,786 (sekitar $4.200)."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1994236349503639683","orig":"I am very Bullish on Gold long term.  /  / However, we have a possible ending diagonal in play.  /  / Confirmation is a break of the lower rail.  /  / If it breaks over the .786 Fib with a weekly close, leading diagonal is invalidated. That comes in around $4200.","asset":"Emas/perak/miner","tf":"Lainnya","bias":"Bearish","status":"invalidasi","img":"orig_036","now":{"img":"now_036","label":"Gold futures GC=F (Yahoo Finance)","postClose":"4.255","postDate":"28 Nov 25","last":"3.604","lastDate":"23 Des 26","chg":-15.3,"hi":"5.586","lo":"3.425","events":[{"what":"invalid","level":"4.200","hit":"5 Des 25","dir":"naik","weekly":true}],"offchart":[],"note":""},"levels":[{"v":"4.200","label":"Invalidasi ~4.200 (close mingguan > Fib 0,786)","role":"I"}]},{"num":"046","group":"older","title":"GDX (ETF tambang emas, 2 minggu) - Measured move tercapai","wib":"2025-10-22T01:26","wibLabel":"22 Okt 2025, 01:26 WIB","analisa":"measured move, sentimen","details":[["Data","GDX turun tajam. Jangka panjang bullish logam mulia, tapi saat sentimen terlalu panas dan measured move tercapai, ia mengambil sisi sebaliknya."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/1980702279528235064","orig":"GDX- ‼️Down Big‼️  /  / Why? Proper TA /  / Am I bull on precious metals and miners longer term? Yes /  / But when something is super stretched from a sentiment standpoint, and measured moves have been achieved, you get on the other side. Profit both ways.  /  / Have a blessed day!","asset":"Emas/perak/miner","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_046","now":{"img":"now_046","label":"GDX (Yahoo Finance)","postClose":"72,95","postDate":"22 Okt 25","last":"76,47","lastDate":"21 Des 26","chg":4.83,"hi":"117,2","lo":"67,93","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"090","group":"older","title":"Gold Miners (Weekly) - Shooting star / gravestone doji di puncak","wib":"2025-10-18T05:11","wibLabel":"18 Okt 2025, 05:11 WIB","analisa":"Saham gold miners membentuk shooting star / gravestone doji mingguan (disorot kuning) setelah reli tajam dari sekitar 33 ke 85, sinyal potensi pembalikan di puncak.","details":[["Data","Last 77,55; MA biru 49,47; MA merah 35,32; high candle terakhir sekitar 85."]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/1979309241220444311","orig":"Gold miners - Weekly shooting star/Gravestone Doji","asset":"Emas/perak/miner","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_090","now":{"img":"now_090","label":"GDX (Yahoo Finance)","postClose":"78,73","postDate":"17 Okt 25","last":"76,47","lastDate":"21 Des 26","chg":-2.87,"hi":"117,2","lo":"67,93","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]}];

const ASSETS = ["Emas/perak/miner", "Rasio", "Lainnya"];
const TFS = ["Harian", "Mingguan", "Bulanan", "Kuartalan", "Lainnya"];
const NILAI = ["sangat tinggi", "tinggi", "sedang", "belum dinilai"];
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
                  <div style={{ fontSize: 12, color: "#64748b" }}>Status: tidak bisa dinilai. {now.note}</div>
                )}
                {now.offchart.length > 0 ? <div style={{ fontSize: 11.5, color: "#64748b" }}>Level di luar rentang chart: {now.offchart.join("; ")}.</div> : null}
              </div>
            ) : (
              <div style={{ borderRadius: 12, border: "1px dashed #cbd5e1", padding: 18, textAlign: "center", color: "#64748b", background: "#f8fafc", fontSize: 13 }}>
                Data harga tidak tersedia{c.num === "094" ? " (aset pada kuis TA tidak diketahui)" : c.num === "037" ? " (seri likuiditas tidak tersedia dari sumber gratis)" : ""}.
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
    <Page title="Emas, perak, minyak & rasio | @JTheretohelp1" summary="Chart emas, perak, miner, minyak, dan rasio antar-aset dari @JTheretohelp1, lengkap dengan chart asli, chart versi harga sekarang, level kunci, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>ARSIP CHART · OKT 2025 – DES 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Emas, perak, minyak & rasio</div>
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
                <FilterRow title="Aset" options={ASSETS} value={asset} onChange={setAsset} counts={count("asset")} colors={ASSET_COLOR} />
                <FilterRow title="Timeframe" options={TFS} value={tf} onChange={setTf} counts={count("tf")} />
                <FilterRow title="Nilai dashboard" options={NILAI} value={nilai} onChange={setNilai} counts={count("nilai")} colors={{ "sangat tinggi": "#7c3aed", "tinggi": "#2563eb", "sedang": "#64748b", "belum dinilai": "#94a3b8" }} />
                <FilterRow title="Bias" options={BIAS} value={bias} onChange={setBias} counts={count("bias")} colors={{ "Bullish": "#16a34a", "Bearish": "#dc2626", "Netral": "#d97706" }} />
                <FilterRow title="Status harga" options={STATUS} value={status} onChange={setStatus} counts={count("status")} colors={{ "kena target": "#059669", "invalidasi": "#e11d48", "masih berjalan": "#0284c7", "tidak bisa dinilai": "#64748b", "tidak tersedia": "#94a3b8" }} />
                {active > 0 ? <button type="button" onClick={reset} style={{ ...pill, cursor: "pointer", marginTop: 10, padding: "5px 11px", fontSize: 12, background: "#ffffff", color: "#e11d48", border: "1px solid #fecdd3" }}>Reset semua filter</button> : null}
              </div>
            ) : null}
          </div>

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
            Catatan: bias dan nilai dashboard disimpulkan dari isi postingan dan catatan analisa. Postingan 032–064 serta cadangan C1–C3 tidak pernah diberi nilai, jadi ditandai "belum dinilai". Status dihitung hanya dari data harga: "kena target"/"invalidasi" bila level target atau invalidasi yang disebut postingan tersentuh setelah posting, "masih berjalan" bila belum, dan "tidak bisa dinilai" bila postingan tidak menyebut target/invalidasi berupa angka. Harga per 23 Des 2026 (saham/indeks AS: close 21 Des 2026).
          </div>
        </div>
      )}
    </Page>
  );
}
