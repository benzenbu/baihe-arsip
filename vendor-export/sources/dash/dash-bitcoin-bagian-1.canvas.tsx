import { Page, Image, useState, useMemo, useEffect, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_r03":{"s":"btc1_orig","x":0.0,"y":0.022432,"w":0.25,"h":0.097698,"ar":1.93353},"orig_r04":{"s":"btc1_orig","x":0.25,"y":0.021842,"w":0.25,"h":0.099174,"ar":1.90476},"orig_r02":{"s":"btc1_orig","x":0.5,"y":0.022432,"w":0.25,"h":0.097698,"ar":1.93353},"orig_r01":{"s":"btc1_orig","x":0.779687,"y":0.0,"w":0.190625,"h":0.142857,"ar":1.00826},"orig_r12":{"s":"btc1_orig","x":0.0,"y":0.165289,"w":0.25,"h":0.097698,"ar":1.93353},"orig_c3":{"s":"btc1_orig","x":0.25,"y":0.165289,"w":0.25,"h":0.097698,"ar":1.93353},"orig_r05":{"s":"btc1_orig","x":0.5,"y":0.165289,"w":0.25,"h":0.097698,"ar":1.93353},"orig_091":{"s":"btc1_orig","x":0.790234,"y":0.142857,"w":0.169141,"h":0.142857,"ar":0.89463},"orig_111":{"s":"btc1_orig","x":0.026562,"y":0.285714,"w":0.196875,"h":0.142857,"ar":1.04132},"orig_092":{"s":"btc1_orig","x":0.290234,"y":0.285714,"w":0.169531,"h":0.142857,"ar":0.89669},"orig_001":{"s":"btc1_orig","x":0.5,"y":0.304014,"w":0.25,"h":0.106257,"ar":1.77778},"orig_002":{"s":"btc1_orig","x":0.75,"y":0.321429,"w":0.25,"h":0.071133,"ar":2.6556},"orig_003":{"s":"btc1_orig","x":0.0,"y":0.451004,"w":0.25,"h":0.097698,"ar":1.93353},"orig_129":{"s":"btc1_orig","x":0.261328,"y":0.428571,"w":0.226953,"h":0.142857,"ar":1.20041},"orig_112":{"s":"btc1_orig","x":0.526563,"y":0.428571,"w":0.196875,"h":0.142857,"ar":1.04132},"orig_004":{"s":"btc1_orig","x":0.75,"y":0.446871,"w":0.25,"h":0.106257,"ar":1.77778},"orig_113":{"s":"btc1_orig","x":0.029297,"y":0.571429,"w":0.191016,"h":0.142857,"ar":1.01033},"orig_005":{"s":"btc1_orig","x":0.25,"y":0.589728,"w":0.25,"h":0.106257,"ar":1.77778},"orig_114":{"s":"btc1_orig","x":0.5,"y":0.590319,"w":0.25,"h":0.104782,"ar":1.80282},"orig_115":{"s":"btc1_orig","x":0.75,"y":0.591499,"w":0.25,"h":0.10242,"ar":1.84438},"orig_095":{"s":"btc1_orig","x":0.010547,"y":0.714286,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_067":{"s":"btc1_orig","x":0.261719,"y":0.714286,"w":0.226172,"h":0.142562,"ar":1.19876},"orig_054":{"s":"btc1_orig","x":0.5,"y":0.744687,"w":0.25,"h":0.081759,"ar":2.31047},"orig_117":{"s":"btc1_orig","x":0.760547,"y":0.714286,"w":0.228906,"h":0.142857,"ar":1.21074},"orig_096":{"s":"btc1_orig","x":0.028516,"y":0.857143,"w":0.192578,"h":0.142857,"ar":1.0186},"now_r03":{"s":"btc1_now","x":0.0,"y":0.0,"w":0.249609,"h":0.142857,"ar":1.67277},"now_r04":{"s":"btc1_now","x":0.25,"y":0.0,"w":0.249609,"h":0.142857,"ar":1.67277},"now_r02":{"s":"btc1_now","x":0.5,"y":0.0,"w":0.249609,"h":0.142857,"ar":1.67277},"now_r01":{"s":"btc1_now","x":0.75,"y":0.0,"w":0.249609,"h":0.142857,"ar":1.67277},"now_r12":{"s":"btc1_now","x":0.0,"y":0.142857,"w":0.249609,"h":0.142857,"ar":1.67277},"now_c3":{"s":"btc1_now","x":0.25,"y":0.142857,"w":0.249609,"h":0.142857,"ar":1.67277},"now_r05":{"s":"btc1_now","x":0.5,"y":0.142857,"w":0.249609,"h":0.142857,"ar":1.67277},"now_091":{"s":"btc1_now","x":0.75,"y":0.142857,"w":0.249609,"h":0.142857,"ar":1.67277},"now_111":{"s":"btc1_now","x":0.0,"y":0.285714,"w":0.249609,"h":0.142857,"ar":1.67277},"now_092":{"s":"btc1_now","x":0.25,"y":0.285714,"w":0.249609,"h":0.142857,"ar":1.67277},"now_001":{"s":"btc1_now","x":0.5,"y":0.285714,"w":0.249609,"h":0.142857,"ar":1.67277},"now_002":{"s":"btc1_now","x":0.75,"y":0.285714,"w":0.249609,"h":0.142857,"ar":1.67277},"now_003":{"s":"btc1_now","x":0.0,"y":0.428571,"w":0.249609,"h":0.142857,"ar":1.67277},"now_129":{"s":"btc1_now","x":0.25,"y":0.428571,"w":0.249609,"h":0.142857,"ar":1.67277},"now_112":{"s":"btc1_now","x":0.5,"y":0.428571,"w":0.249609,"h":0.142857,"ar":1.67277},"now_004":{"s":"btc1_now","x":0.75,"y":0.428571,"w":0.249609,"h":0.142857,"ar":1.67277},"now_113":{"s":"btc1_now","x":0.0,"y":0.571429,"w":0.249609,"h":0.142857,"ar":1.67277},"now_005":{"s":"btc1_now","x":0.25,"y":0.571429,"w":0.249609,"h":0.142857,"ar":1.67277},"now_114":{"s":"btc1_now","x":0.5,"y":0.571429,"w":0.249609,"h":0.142857,"ar":1.67277},"now_115":{"s":"btc1_now","x":0.75,"y":0.571429,"w":0.249609,"h":0.142857,"ar":1.67277},"now_095":{"s":"btc1_now","x":0.0,"y":0.714286,"w":0.249609,"h":0.142857,"ar":1.67277},"now_067":{"s":"btc1_now","x":0.25,"y":0.714286,"w":0.249609,"h":0.142857,"ar":1.67277},"now_054":{"s":"btc1_now","x":0.5,"y":0.714286,"w":0.249609,"h":0.142857,"ar":1.67277},"now_117":{"s":"btc1_now","x":0.75,"y":0.714286,"w":0.249609,"h":0.142857,"ar":1.67277},"now_096":{"s":"btc1_now","x":0.0,"y":0.857143,"w":0.249609,"h":0.142857,"ar":1.67277},"thumb_r03":{"s":"btc1_th","x":0.0,"y":0.022706,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_r04":{"s":"btc1_th","x":0.25,"y":0.02176,"w":0.25,"h":0.099338,"ar":1.90476},"thumb_r02":{"s":"btc1_th","x":0.5,"y":0.022706,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_r01":{"s":"btc1_th","x":0.78,"y":0.0,"w":0.19,"h":0.142857,"ar":1.00662},"thumb_r12":{"s":"btc1_th","x":0.0,"y":0.165563,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_c3":{"s":"btc1_th","x":0.25,"y":0.165563,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_r05":{"s":"btc1_th","x":0.5,"y":0.165563,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_091":{"s":"btc1_th","x":0.79,"y":0.142857,"w":0.16875,"h":0.142857,"ar":0.89404},"thumb_111":{"s":"btc1_th","x":0.02625,"y":0.285714,"w":0.19625,"h":0.142857,"ar":1.03974},"thumb_092":{"s":"btc1_th","x":0.29,"y":0.285714,"w":0.16875,"h":0.142857,"ar":0.89404},"thumb_001":{"s":"btc1_th","x":0.5,"y":0.30369,"w":0.25,"h":0.10596,"ar":1.78571},"thumb_002":{"s":"btc1_th","x":0.75,"y":0.321665,"w":0.25,"h":0.070956,"ar":2.66667},"thumb_003":{"s":"btc1_th","x":0.0,"y":0.451277,"w":0.25,"h":0.097446,"ar":1.94175},"thumb_129":{"s":"btc1_th","x":0.26125,"y":0.428571,"w":0.22625,"h":0.142857,"ar":1.19868},"thumb_112":{"s":"btc1_th","x":0.52625,"y":0.428571,"w":0.19625,"h":0.142857,"ar":1.03974},"thumb_004":{"s":"btc1_th","x":0.75,"y":0.446547,"w":0.25,"h":0.10596,"ar":1.78571},"thumb_113":{"s":"btc1_th","x":0.03,"y":0.571429,"w":0.19,"h":0.142857,"ar":1.00662},"thumb_005":{"s":"btc1_th","x":0.25,"y":0.589404,"w":0.25,"h":0.10596,"ar":1.78571},"thumb_114":{"s":"btc1_th","x":0.5,"y":0.59035,"w":0.25,"h":0.104068,"ar":1.81818},"thumb_115":{"s":"btc1_th","x":0.75,"y":0.591296,"w":0.25,"h":0.102176,"ar":1.85185},"thumb_095":{"s":"btc1_th","x":0.01125,"y":0.714286,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_067":{"s":"btc1_th","x":0.2625,"y":0.714286,"w":0.225,"h":0.142857,"ar":1.19205},"thumb_054":{"s":"btc1_th","x":0.5,"y":0.74456,"w":0.25,"h":0.081362,"ar":2.32558},"thumb_117":{"s":"btc1_th","x":0.76125,"y":0.714286,"w":0.2275,"h":0.142857,"ar":1.2053},"thumb_096":{"s":"btc1_th","x":0.02875,"y":0.857143,"w":0.1925,"h":0.142857,"ar":1.01987}};

const SHEETS: Record<string, string> = {
  "btc1_now": "../assets/f21d18081c29d4f3b7cb7d2a.webp",
  "btc1_orig": "../assets/b23f2c89281b22f0a8d54295.webp",
  "btc1_th": "../assets/1bc4d3892637b6ee6077cf93.jpg",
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

const DATA: Card[] = [{"num":"R03","group":"recent","title":"BITCOIN (BTC/USD, 4 jam) - Update retrace","wib":"2026-12-19T01:42","wibLabel":"19 Des 2026, 01:42 WIB","analisa":"Fibonacci retracement, pengukuran A->B->C, zona resistance","details":[["Harga saat chart dibuat","45.347,0"],["Retracement","0 = 50.969,8 | 0,236 = 48.345,9 | 0,382 = 46.789,5 | 0,5 = 45.568,9 | 0,618 = 44.380,2 | 0,786 = 42.741,1 | 1 = 40.740,5"],["Proyeksi","0,236 = 44.794,7 | 0,382 = 46.296,4 | 0,5 = 47.510,1 | 0,618 = 48.723,8 | 0,786 = 50.451,8 | 1 = 52.652,9 Resistance 1 sekitar 47.300, resistance 2 sekitar 60.000"],["Teks postingan","target Fibonacci 53.000, zona retrace maksimum 57.000-60.000, invalidasi jika break tegas di bawah 40.000"]],"nilai":"sangat tinggi","nilaiRaw":"sangat tinggi (update terbaru)","link":"https://x.com/JTheretohelp1/status/2133996387327152278","orig":"Bitcoin Retrace Update\nBitcoin has rallied nicely following a successful hold of the .786 Fibonacci retrace level. (A level we asked our Members and X followers to monitor).\nBased on current technical indicators and backdrop, the Fibonacci-based target remains at $53,000, with a potential maximum retracement zone between $57,000 and $60,000. Please note that only a decisive break below $40,000 would invalidate this thesis.\nI am signing off for now. Thank you for your continued follow—it truly means a lot.\nHave a wonderful and relaxing weekend! 😊","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"masih berjalan","img":"orig_r03","now":{"img":"now_r03","label":"BTC/USD (Yahoo Finance)","postClose":"47.047","postDate":"19 Des 26","last":"47.101","lastDate":"23 Des 26","chg":0.11,"hi":"47.974","lo":"44.472","events":[{"what":"target","level":"53.000","hit":null,"dir":"naik","weekly":false},{"what":"invalid","level":"40.000","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"53.000","label":"Target 53K","role":"T"},{"v":"57.000","label":"Zona 57K","role":"R"},{"v":"60.000","label":"Zona 60K","role":"R"},{"v":"47.300","label":"Resistance 1 ~47,3K","role":"R"},{"v":"40.000","label":"Invalidasi 40K","role":"I"}]},{"num":"R04","group":"recent","title":"BITCOIN (BTC/USD, 1 jam) - Roadmap","wib":"2026-12-17T22:04","wibLabel":"17 Des 2026, 22:04 WIB","analisa":"pola ABC, Fibonacci retracement, proyeksi target","details":[["Harga saat chart dibuat","42.774,4"],["Retracement","0 = 51.187,4 | 0,236 = 48.444,9 | 0,382 = 46.867,6 | 0,5 = 45.630,5 | 0,618 = 44.426,0 | 0,786 = 42.765,8 | 1 = 40.740,5"],["Proyeksi","0,236 = 45.088,5 | 0,382 = 46.582,2 | 0,5 = 47.795,9 | 0,618 = 49.009,6 | 0,786 = 50.737,6"],["Label pengukuran (C)","+10.332,4 (+24,24%) Ada kotak lampu lalu lintas (hijau/kuning/merah) yang artinya tidak dijelaskan. Teks postingan hanya \"Roadmap given for FREE!\""],["Catatan","resolusi gambarnya kecil."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2133579085335175470","orig":"Bitcoin - Update \nRoadmap given for FREE! \nHave a blessed day. 😊","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_r04","now":{"img":"now_r04","label":"BTC/USD (Yahoo Finance)","postClose":"44.773","postDate":"17 Des 26","last":"47.101","lastDate":"23 Des 26","chg":5.2,"hi":"47.974","lo":"43.818","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"40.740","label":"Fib 1 (dasar)","role":"S"}]},{"num":"R02","group":"recent","title":"BITCOIN (BTC/USD, 4 jam) - Zona Fibonacci & AB = BC","wib":"2026-12-12T00:48","wibLabel":"12 Des 2026, 00:48 WIB","analisa":"zona Fibonacci 0,5-0,786 sebagai support, pola AB = BC","details":[["Harga saat chart dibuat","46.402,7"],["Retracement","0 = 51.135,9 | 0,236 = 48.462,7 | 0,382 = 46.879,5 | 0,5 = 45.637,7 | 0,618 = 44.428,9 | 0,786 = 42.762,8 | 1 = 40.730,8"],["Proyeksi naik","0 = 45.582,5 | 0,236 = 48.118,1 | 0,382 = 49.756,9 | 0,5 = 51.122,1 | 0,618 = 52.524,8 | 0,786 = 54.588,4 | 1 = 57.354,9"],["Label pengukuran (C)","+11.797,2 (+25,88%)"],["Teks postingan","pengukuran Fibonacci = 57K, zona supply = 60K, rally ke 57K-60K sebelum turun lagi. Hanya break di bawah 40K yang membatalkan."]],"nilai":"sangat tinggi","nilaiRaw":"sangat tinggi (support, target, dan invalidasi jelas)","link":"https://x.com/JTheretohelp1/status/2131446040196698516","orig":"Bitcoin 4-Hour\nSince I can't sign off without a chart, here you go:\n* .5 -.786 Fibonacci Zone = Support\n*  AB = BC = Equal in length/magnitude\n* Fibonacci Measurement = 57K\n* Supply Zone = 60K\nTranslation: Bitcoin rallies to 57K-60K before it falls. Only a break of 40K","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"masih berjalan","img":"orig_r02","now":{"img":"now_r02","label":"BTC/USD (Yahoo Finance)","postClose":"47.602","postDate":"12 Des 26","last":"47.101","lastDate":"23 Des 26","chg":-1.05,"hi":"48.661","lo":"42.478","events":[{"what":"target","level":"57.000","hit":null,"dir":"naik","weekly":false},{"what":"invalid","level":"40.000","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"57.000","label":"Target 57K","role":"T"},{"v":"60.000","label":"Supply 60K","role":"R"},{"v":"40.000","label":"Invalidasi 40K","role":"I"}]},{"num":"R01","group":"recent","title":"BITCOIN (BTC/USD, 2-mingguan) - Target Gartley & Fibonacci ABC","wib":"2026-12-07T12:54","wibLabel":"07 Des 2026, 12:54 WIB","analisa":"pengukuran Fibonacci A->B->C, 2-week 200SMA","details":[["Harga saat chart dibuat","47.690"],["Fibonacci","0 = 87.752,84 | 0,236 = 73.086,19 | 0,382 = 65.267,80 | 0,5 = 59.564,30 | 0,618 = 54.359,20 | 0,786 = 47.723,54 | 1 = 40.430,66"],["Inti","harga berhenti di area 0,786 (47.723). Teks postingan: \"2-Week 200SMA held\", \"Fib measurement hit (A->B->C)\", \"Gartley pattern target achieved\", \"Will this be the ultimate low? No.\""],["Catatan","pola Gartley-nya tidak digambar di chart, hanya disebut di teks."]],"nilai":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2129816899517083684","orig":"Bitcoin with TA in action….\n• 2-Week 200SMA held (for now)  ✅ \n• Fib measurement hit (A->B->C) ✅\n• Sentiment is in the garbage ✅ \n• Gartley pattern target achieved ✅ \nThis is why Bitcoin is up 15% off its low, and why it is crucial to focus on the charts right now rather than the market noise. \nWill this be the ultimate low? No. \nHave a great week! 😊","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_r01","now":{"img":"now_r01","label":"BTC/USD (Yahoo Finance)","postClose":"47.403","postDate":"7 Des 26","last":"47.101","lastDate":"23 Des 26","chg":-0.64,"hi":"51.023","lo":"42.478","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"47.724","label":"Fib 0,786","role":"S"},{"v":"40.431","label":"Fib 1","role":"S"}]},{"num":"R12","group":"recent","title":"BITCOIN (BTC/USD, bulanan) - Head & Shoulders","wib":"2026-12-01T22:08","wibLabel":"01 Des 2026, 22:08 WIB","analisa":"head & shoulders, monthly 50MA, penolakan ganda di monthly 20MA (BB basis line)","details":[["Harga saat chart dibuat","77.155,67"],["Neckline","sekitar 58.000"],["Target","sekitar 27.026,68"],["Teks postingan","BTC kehilangan monthly 50MA dan ditolak dua kali di BB basis line bulanan. Outlook jangka panjang tetap bearish."]],"nilai":"tinggi","nilaiRaw":"sedang-tinggi","link":"https://x.com/JTheretohelp1/status/2127782004863177113","orig":"Bitcoin - Monthly \nTechnically Speaking:\n- Loss of Monthly 50MA\n- Double Rejection off Monthly BB Basis Line (20MA)\nDespite the recent whipsaws and the near-term strength I highlighted on X BEFORE it occurred, the long-term outlook for Bitcoin remains bearish. If you are","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"masih berjalan","img":"orig_r12","now":{"img":"now_r12","label":"BTC/USD (Yahoo Finance)","postClose":"59.622","postDate":"1 Des 26","last":"47.101","lastDate":"23 Des 26","chg":-21.0,"hi":"60.655","lo":"40.864","events":[{"what":"target","level":"27.027","hit":null,"dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"58.000","label":"Neckline ~58K","role":"S"},{"v":"27.027","label":"Target ~27.027","role":"T"}]},{"num":"C3","group":"backup","title":"Bitcoin, skema distribusi Wyckoff","wib":"2026-11-15T00:25","wibLabel":"15 Nov 2026, 00:25 WIB","analisa":"Penulis menilai penurunan Bitcoin akan segera berhenti di target pertamanya yang sudah diposting lama (panah biru di chart, skema distribusi Wyckoff). Menurutnya itu bukan dasar akhir (THE low).","details":[["Data","Target pertama ditandai panah biru pada chart; nilainya tidak ditulis di teks."]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2121655850641031347","orig":"Bitcoin bleeding about to stop🩸\nMy 1st target is incoming & posted long ago (see blue arrow)\nBitcoin will stop there. Will it be THE low? No\nFWIW, only a few have called this tick-for-tick alongside 7th Key.\n@TonySeverinoCMT, @vinnydif, & @wick_btc\nHave a great weekend! 😊","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_c3","now":{"img":"now_c3","label":"BTC/USD (Yahoo Finance)","postClose":"65.305","postDate":"15 Nov 26","last":"47.101","lastDate":"23 Des 26","chg":-27.88,"hi":"65.605","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"R05","group":"recent","title":"BITCOIN (BTC/USD, mingguan) - Elliott Wave Expanded Flat","wib":"2026-11-14T22:10","wibLabel":"14 Nov 2026, 22:10 WIB","analisa":"Expanded Flat (koreksi 3-3-5), ekstensi Fibonacci","details":[["Harga saat chart dibuat","84.583,50"],["Level","1,618 = 95.196,67 | 1,382 = 89.725,38 | 1,236 = 86.340,60 | 1 = 80.865,31 | 0,786 = 75.908,05 | 0,618 = 72.013,24 | 0,5 = 69.277,59 | 0,382 = 66.541,95 | 0 = 57.685,87"],["Invalidasi","\"ONLY A MOVE OVER THE 1.618 INVALIDATES THIS PATTERN\""],["Anotasi","\"Low called by 7th Key Financial, we rallied $30K\". Teks postingan mengklaim memanggil top 126K, low 57K, rally 30K, dan top 87K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2121621704434716911","orig":"Bitcoin - Expanded Flat Update\nBy the time this Bitcoin cycle concludes, many of you will likely be very familiar with the Expanded Flat pattern, especially after our frequent updates on the topic.\nHere are a few accurate calls 7th Key provided for free, days before they occurred:\n  - Called the 126K top\n  - Called the 57K low*\n  - Called the 30K rally\n  - Called the 87K top*\n*See the attached Bitcoin Expanded Flat chart, posted long before the moves occurred. The roadmap (chart) below guided anyone who followed it. 🗺️\nIncluded directly on the chart were educational annotations to help everyone better understand the Expanded Flat pattern. \nPrice today: $65,770 (at time of post)\nTo stay informed, sign up for our complimentary Key Report today. Again, it’s free. No credit card required. \nSubscribe here: \nHave a great Saturday!\nChart source: 7th Key Financial","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"masih berjalan","img":"orig_r05","now":{"img":"now_r05","label":"BTC/USD (Yahoo Finance)","postClose":"64.128","postDate":"14 Nov 26","last":"47.101","lastDate":"23 Des 26","chg":-26.55,"hi":"66.055","lo":"40.864","events":[{"what":"invalid","level":"95.197","hit":null,"dir":"naik","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"95.197","label":"Invalidasi 1,618","role":"I"},{"v":"57.686","label":"Level 0","role":"S"}]},{"num":"091","group":"older","title":"Bitcoin (Daily) - DI- cross DI+, analog swing high Mei","wib":"2026-10-18T21:59","wibLabel":"18 Okt 2026, 21:59 WIB","analisa":"Harga saat ini berada di posisi yang sama relatif terhadap moving average harian seperti bulan Mei saat swing high terakhir, ketika DI- memotong DI+ (sinyal bearish bagi harga). Lingkaran merah menandai area Mei dan saat ini.","details":[["Data","Last 81.098,58; EMA(20) 82.501,41; MA(50) 81.392,91; MA(20) 83.311,24. ADX 23,03; +DI 18,52; -DI 20,45. Support MA50 sekitar 81,4K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2111834555283865676","orig":"Bitcoin - Sunday Morning TA Update  /  / Please be advised that the current price has reached the same level relative to the daily moving averages as observed in May during the last swing high, when the DI- line bullishly crossed the DI+ line. In TA, this is a bearish move on the","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_091","now":{"img":"now_091","label":"BTC/USD (Yahoo Finance)","postClose":"82.018","postDate":"18 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-42.57,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"81.393","label":"Support MA50 ~81,4K","role":"S"}]},{"num":"111","group":"older","title":"Bitcoin (Weekly) - Golden cross diabaikan, sinyal mingguan lebih bearish","wib":"2026-10-16T22:41","wibLabel":"16 Okt 2026, 22:41 WIB","analisa":"Trader pemula fokus pada Golden cross MA20/50 yang akan datang, tetapi aspek teknis mingguan jauh lebih bearish: DI- memecah di bawah ADX, hidden divergence bearish pada histogram, awan Ichimoku di atas harga. Juga disebut: puncak C-wave Expanded Flat tertahan di 1,272, resistance GMMA, Gaussian Channel bearish, penolakan basis line BB bulanan, fraktal 2021/2022 vs 2026 identik. Jalur berikutnya untuk Bitcoin = lebih rendah.","details":[["Data","Last 81.742,05; EMA(20) 76.291,48; MA(50) 76.548,45; Ichimoku 73.775,84 / 87.067,63. ADX 26,59; +DI 23,68; -DI 15,46."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2111120248472555700","orig":"Bitcoin - Weekly  /  / As novice traders focus on the incoming Golden cross (20/50MA), the more advanced technical aspects of the weekly Bitcoin chart are markedly more bearish.  /  / Shown:  /  / • Di- line breaking below ADX (Bearish) / • Histogram Hidden divergence (Bearish) / • Ichimoku Cloud overhead  /  / Not shown:  /  / • Expanded Flat C-Wave top held at 1.272 / • GMMA band resistance (prior posts) / • Gaussian Channel Bearish  / • Monthly BB basis line rejects  / • Hidden Bearish Divergence/RSI / • 2021/2022 vs 2026 Fractal identical / • Bull to Bears on social media 10:1 / • Plus, many more bearish technical aspects that influencers aren’t seeing, nor do they probably even understand.  /  / After calling multiple turns on Bitcoin, I am telling you… / 👇  / The next path for Bitcoin = Lower  /  / Like it or don’t, I am not here for engagement anymore. Only to help those who are mature enough to understand and accept the technical aspects of Bitcoin. Have a great Friday!","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_111","now":{"img":"now_111","label":"BTC/USD (Yahoo Finance)","postClose":"81.501","postDate":"16 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-42.21,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"092","group":"older","title":"Bitcoin (Daily) - Mempertahankan MA50, DI- cross di atas DI+","wib":"2026-10-15T21:39","wibLabel":"15 Okt 2026, 21:39 WIB","analisa":"Bitcoin mempertahankan MA50 (untuk saat ini), tetapi DI- kembali memotong di atas DI+ (panel atas: DI- merah, DI+ hijau). Bila kondisi ADX/DI bertahan, tekanan pada harga signifikan. Cross DI- di atas DI+ terakhir terjadi awal Mei; saat itu Bitcoin bertahan di MA50 beberapa hari sebelum bobot oscillator memecah harga di bawah MA kunci.","details":[["Data","Last 81.028,13; EMA(20) 82.799,92; MA(50) 81.215,76; MA(200) 72.286,71. ADX 26,67; +DI 18,56; -DI 24,08. Support kunci MA50 sekitar 81,2K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2110742462113141010","orig":"Bitcoin Daily Update /  / Bitcoin is defending the 50MA (for now). However, the DI- line has once again crossed over the DI+ line (see top pane of chart: DI- is red, DI+ is green). /  / If the ADX/DI indicator stays this way, it places significant pressure on price. /  / The last DI- over DI+ cross was in early May. Looking back, Bitcoin defended its 50MA for a couple of days before the oscillator's weight broke price below the key moving average. /  / Stay vigilant! /  / Chart source: 7th Key Financial","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_092","now":{"img":"now_092","label":"BTC/USD (Yahoo Finance)","postClose":"82.141","postDate":"15 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-42.66,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"81.216","label":"Support kunci MA50 ~81,2K","role":"S"}]},{"num":"001","group":"older","title":"BITCOIN (BTC/USD, 4 jam) - Tag GMMA & Fibonacci retracement","wib":"2026-10-12T19:10","wibLabel":"12 Okt 2026, 19:10 WIB","analisa":"Fibonacci retracement + Guppy Multiple Moving Average (GMMA)","details":[["Harga saat chart dibuat","83.814,5"],["Fibonacci","1 = 86.661,6 | 0,786 = 85.308,3 | 0,618 = 84.246,0 | 0,5 = 83.499,8 | 0,382 = 82.753,6 | 0,236 = 81.330,3 | 0 = 80.337,9"],["Inti","panah merah menandai penolakan di area 0,5-0,618"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2109617600602714519","orig":"Bitcoin - LTF Update /  / Over the weekend and into early Monday morning trading, price action resulted in a precise tag of both the Guppy Multiple Moving Average (GMMA) and the Fibonacci retracement levels on the 4-hour chart. Utilizing these technical analysis tools remains essential for accurate targets and consistent results. /  / Please note that this specific target area was identified days in advance by @vinnydif. You may review the previous calls and records for further detail. (Be sure to scroll to see that lower time frame call and receipt.) /  / And to repeat, new highs are not incoming. We have yet to break the C-Wave Expanded flat, a call I made some time back.  /  / Have a great Monday!","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_001","now":{"img":"now_001","label":"BTC/USD (Yahoo Finance)","postClose":"81.763","postDate":"12 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-42.39,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"84.426","label":"Fib 0,618","role":"R"},{"v":"83.500","label":"Fib 0,5","role":"N"}]},{"num":"002","group":"older","title":"BITCOIN (BTC/USD, 1 hari) - Potential Expanded Flat","wib":"2026-10-08T21:23","wibLabel":"08 Okt 2026, 21:23 WIB","analisa":"koreksi Expanded Flat (gelombang 1-5), ekstensi Fibonacci","details":[["Harga saat chart dibuat","83.941,15"],["Level","1,618 = 97.277,02 | 1,382 = 90.154,31 | 1,236 = 86.611,50 | 1 = 79.713,65 | 0,786 = 73.740,43 | 0,236 = sekitar 62.319 (kurang jelas) | 0 = 57.756,59"],["Garis 97.303,11","\"Level to gain to enter a new Bull M.\" / \"1.618 = Under January High\""],["Teks postingan","\"C-Wave high hasn't been eclipsed, so expanded flat remains in play. Invalidation only above 97K (1.618 Fib); validation below 74K (4th wave low).\""]],"nilai":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2108201582214996350","orig":"Credit leads, Equities follow /  / Traveling for business today, so very limited posts from me.  /  / That said, great post from ZH to leave you with! /  / For Bitcoin: C-Wave high hasn’t been eclipsed, so expanded flat remains in play. Invalidation only above 97K (1.618 Fib); validation below 74K (4th wave low). /  / Have a terrific Thursday! 😊","asset":"BTC","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_002","now":{"img":"now_002","label":"BTC/USD (Yahoo Finance)","postClose":"81.676","postDate":"8 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-42.33,"hi":"84.840","lo":"40.864","events":[{"what":"invalid","level":"97.000","hit":null,"dir":"naik","weekly":false},{"what":"target","level":"74.000","hit":"8 Nov 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"97.000","label":"Invalidasi ~97K (1,618)","role":"I"},{"v":"74.000","label":"Validasi <74K","role":"T"},{"v":"57.757","label":"Level 0","role":"S"}]},{"num":"003","group":"older","title":"BITCOIN (BTC/USD, 3 hari) - Fraktal 2021/2022 vs 2026","wib":"2026-10-07T19:41","wibLabel":"07 Okt 2026, 19:41 WIB","analisa":"perbandingan struktur retrace 2021/2022 vs 2026, hidden bearish divergence","details":[["Data","dulu -52% lalu \"+48% Rally\"; sekarang -54% lalu \"+50% Rally\""],["Fib inset kiri","1 = 88.644,21 | 0,786 = 81.853,10 | 0,618 = 78.705,36 | 0,5 = 76.387,4 | 0,382 = 74.068,91 | 0,236 = 71.755,10 | 0 = 67.978,00"],["Fib inset kanan","1 = 114.359,39 | 0,786 = 103.022 | 0,618 = 96.874,46 | 0,5 = 92.927,42 | 0,382 = 88.997,89 | 0,236 = 84.290,48 | 0 = 77.648,90"],["Teks postingan","7th Key menangkap peluang bullish di 58K yang naik ke 87K"]],"nilai":"sedang","link":"https://x.com/JTheretohelp1/status/2107813525913485592","orig":"Bitcoin 3-Day /  / Due to my slate of meetings today, I will be keeping a low profile today on X; however, I wanted to share a quick 3-day Bitcoin chart for those interested.  /  / As previously noted, 7th Key identified a bullish opportunity at 58K, which saw a move to 87K; however, I","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_003","now":{"img":"now_003","label":"BTC/USD (Yahoo Finance)","postClose":"83.276","postDate":"7 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-43.44,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"129","group":"older","title":"Bitcoin (Weekly) - Bull menghadapi headwind: DI- di bawah ADX, stochastic overbought, resistance awan 87,5K","wib":"2026-10-07T00:35","wibLabel":"07 Okt 2026, 00:35 WIB","analisa":"Berdasarkan chart mingguan, bull menghadapi headwind signifikan: DI- kembali di bawah ADX, fast stochastic overbought, hidden bearish divergence pada RSI, dan puncak awan turun ke 87,5K (juga level 1,272 Expanded Flat).","details":[["Data","Last 85.693,75; BB 53.456,67 - 73.716,42 - 88.976,17; Ichimoku 73.723,70 / 87.067,63. ADX 27,62; +DI 26,40; -DI 13,72. Fast Stoch 93,70 / 93,72. Resistance 87,5K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2107525243619160187","orig":"Bitcoin Update  /  / Based on the WEEKLY chart, Bulls face significant headwinds.  /  / - Di- Line back under ADX  / - Fast Stoch overbought / - Hidden Bearish Div. on RSI (Not shown) / - Top of cloud dropping to 87.5K (also the 1.272 of Expanded Flat) /  / As I previously noted, I anticipated a","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_129","now":{"img":"now_129","label":"BTC/USD (Yahoo Finance)","postClose":"83.276","postDate":"7 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-43.44,"hi":"84.840","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"87.500","label":"Resistance 87,5K","role":"R"}]},{"num":"112","group":"older","title":"Bitcoin (Daily) - DMI/MACD bearish: bull harus tembus 88K, bear harus pecah 82K","wib":"2026-10-01T22:07","wibLabel":"01 Okt 2026, 22:07 WIB","analisa":"MACD bear cross (bull perlu mempertahankan garis 0), DI- divergen naik terhadap harga, DI+ divergen turun, DI+ kini di bawah ADX (bearish cross), dan C-wave high Expanded Flat tertahan. Sisi positif bull: harga di atas semua MA harian. Yang terjadi lebih dulu menentukan arah: bull tembus & tahan 88K, bear pecah 82K (MA20). Penulis condong ke skenario bearish.","details":[["Data","Last 84.036,02. ADX 41,65; +DI 31,14; -DI 14,48. Level kunci 88K (resistance) dan 82K / MA20 (support)."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2105676028626534843","orig":"Bitcoin + DMI + MACD Analysis /  / - MACD Bear cross (Bulls need to defend the 0-line) / - Di- Line diverging higher from price (+ Divergence) / - Di+ Line diverging lower from price (- Divergence) / - Di+ Line now below ADX line (Bearish Cross) / - Expanded Flat (not shown) = C-Wave high holding /  / The aforementioned TA points are all bearish. Period. The Bulls do have one thing going for them though, they are over all daily MA's. That said, let us hear the conclusion of the matter! / 👇 / Bulls your mission is simple: Break 88K and hold it / Bear your mission is simple: Break 82K (20MA) /  / Whichever occurs FIRST, that will be the new directionality for Bitcoin. Me? I lean into the bearish outcome.  /  / That is all for now... /  / Source: JT, 7th Key Financial","asset":"BTC","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_112","now":{"img":"now_112","label":"BTC/USD (Yahoo Finance)","postClose":"84.853","postDate":"1 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-44.49,"hi":"87.146","lo":"40.864","events":[{"what":"target","level":"88.000","hit":null,"dir":"naik","weekly":false},{"what":"target","level":"82.000","hit":"8 Okt 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"88.000","label":"Resistance 88K","role":"R"},{"v":"82.000","label":"Support 82K (MA20)","role":"S"}]},{"num":"004","group":"older","title":"BITCOIN (BTC/USD, 3 hari) - 2021 Top/Retrace vs sekarang","wib":"2026-10-01T07:37","wibLabel":"01 Okt 2026, 07:37 WIB","analisa":"Fibonacci retracement dari top, analogi top 2021 dan retrace 2022","details":[["Harga saat chart dibuat","83.427,77"],["Fibonacci","1 = 126.084,41 | 0,786 = sekitar 106.650 (kurang jelas) | 0,618 = 93.531 | 0,5 = 85.288,85 | 0,382 = 77.772 | 0,236 = 69.383 | 0 = 57.692,97"],["Inti","tanda X di puncak lalu panah merah ke bawah"]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2105457123123708117","orig":"Bitcoin - 2021 Top/Retrace 🆚 Current  /  / I’ll let you figure out the rest… /  / Fwiw, both the 2021 and 2026 tops were called by 7th Key.  /  / But to all the bulls suggesting this is the start of something else, I wish you the best of luck. It’s my opinion, you’re going to need it! 🍀","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_004","now":{"img":"now_004","label":"BTC/USD (Yahoo Finance)","postClose":"84.853","postDate":"1 Okt 26","last":"47.101","lastDate":"23 Des 26","chg":-44.49,"hi":"87.146","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"57.693","label":"Fib 0 (swing low)","role":"S"}]},{"num":"113","group":"older","title":"Bitcoin (Daily) - Close hanging man di Fib 0,786 & upper resistance rail","wib":"2026-09-23T07:23","wibLabel":"23 Sep 2026, 07:23 WIB","analisa":"Close Bitcoin membentuk candle hanging man, terbentuk di retracement Fibonacci 0,786, setelah sehari sebelumnya menyentuh upper resistance rail (rail tetap penting). RSI harian menunjukkan divergensi bearish.","details":[["Data","Last 86.159,51; EMA(20) 80.114,43; MA(50) 74.568,48; MA(200) 70.774,01. RSI(14) 72,23. High 86.178,95."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2102554332751151289","orig":"Bitcoin Close = Hanging Man Candle /  / • This candle formed at the .786 Fibonacci retracement (not shown; see prior posts) /  / • The candle comes after yesterday’s tag of the upper resistance rail (my rail moved ever so slightly in my post, but that rail still matters) /  / • Daily RSI","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_113","now":{"img":"now_113","label":"BTC/USD (Yahoo Finance)","postClose":"84.383","postDate":"23 Sep 26","last":"47.101","lastDate":"23 Des 26","chg":-44.18,"hi":"87.146","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"005","group":"older","title":"BITCOIN (BTC/USD, 1 hari) - Fib dari swing high Januari ke swing low Juli","wib":"2026-09-22T21:11","wibLabel":"22 Sep 2026, 21:11 WIB","analisa":"Fibonacci retracement, bearish divergence","details":[["Harga saat chart dibuat","86.148,65"],["Fibonacci","1 = 97.913,27 | 0,786 = 87.418,70 | 0,618 = 79.974,38 | 0,5 = 75.127,92 | 0,382 = 70.575,17 | 0,236 = 65.322,11 | 0 = 57.644,95"],["Inti","tanda X di dekat 0,786. Teks: level 2,618 sejajar dengan 0,786 dari swing high terakhir; bagi bull, level yang harus direbut tetap Monthly BB."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2102400293124088180","orig":"Many thanks for this @vinnydif ! Excellent Fib work!!! 👏 👏 /  / For the technical folks out there, this 2.618 also aligns with the .786 Fibonacci from the last swing high.  /  / If you haven’t already, give @vinnydif a follow.  /  / Note: For Bulls, the level to gain remains the Monthly BB","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_005","now":{"img":"now_005","label":"BTC/USD (Yahoo Finance)","postClose":"86.172","postDate":"22 Sep 26","last":"47.101","lastDate":"23 Des 26","chg":-45.34,"hi":"87.265","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"87.419","label":"Fib 0,786","role":"R"},{"v":"57.645","label":"Swing low Juli","role":"S"}]},{"num":"114","group":"older","title":"Bitcoin (Daily) - Fib 0,786 dari swing high Januari = ekstensi 2,618, divergensi bearish","wib":"2026-09-22T21:09","wibLabel":"22 Sep 2026, 21:09 WIB","analisa":"Penulis mengapresiasi kerja Fib @vinnydif; level 2,618 ini juga sejajar dengan Fib 0,786 dari swing high terakhir (Januari). Harga menyentuh level ini (ditandai X) dengan divergensi bearish pada oscillator. Bagi bull, level yang harus direbut tetap Monthly BB.","details":[["Data","BTC/USD 86.140,32. Fib dari January Swing High 1 (97.913,27): 0,786 (87.418,70); 0,618 (79.974,38); 0,5 (75.127,92); 0,382 (70.576,17); 0,236 (66.322,11); 0 (57.644,95) di July Swing Low."]],"nilai":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/2102399967520321965","orig":"Many thanks for this @vinnydif ! Excellent Fib work!!! 👏 👏 /  / For the technical folks out there, this 2.618 also aligns with the .786 Fibonacci from the last swing high.  /  / If you haven’t already, give @vinnydif a follow.  /  / Note: For Bulls, the level to gain remains the Monthly BB","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_114","now":{"img":"now_114","label":"BTC/USD (Yahoo Finance)","postClose":"86.172","postDate":"22 Sep 26","last":"47.101","lastDate":"23 Des 26","chg":-45.34,"hi":"87.265","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"87.419","label":"Fib 0,786","role":"R"}]},{"num":"115","group":"older","title":"Bitcoin (Daily) - Reaksi di MA20 bulanan, C-wave Expanded Flat","wib":"2026-09-22T06:31","wibLabel":"22 Sep 2026, 06:31 WIB","analisa":"Bitcoin bereaksi dari MA20 bulanan dan tetap di bawah MA100 mingguan. Dua MA penting ini berpadu dalam formasi textbook C-wave Expanded Flat, dengan gelombang (1)-(5) di gelombang C. Chart menyertakan skema Expanding Flat Correction. Invalidation pola bearish ini adalah monthly close di atas level tertentu (teks terpotong).","details":[["Data","BTC/USD 86.554,77 (-0,43%). Level 86.554,77 ditandai; garis putus gelombang C di sekitar 80K dan 85K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2102178967390203981","orig":"Bitcoin is currently showing a reaction off the Monthly 20MA and remains below the Weekly 100MA. These two pivotal moving averages culminate in a textbook C-wave Expanded Flat formation. /  / Please note that the invalidation criteria for this bearish pattern would be a Monthly close","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_115","now":{"img":"now_115","label":"BTC/USD (Yahoo Finance)","postClose":"86.172","postDate":"22 Sep 26","last":"47.101","lastDate":"23 Des 26","chg":-45.34,"hi":"87.265","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"095","group":"older","title":"Bitcoin (Daily) - Panggilan sebelumnya berjalan, bull perhatikan MA200","wib":"2026-08-20T01:31","wibLabel":"20 Agu 2026, 01:31 WIB","analisa":"Panggilan yang diposting beberapa minggu sebelumnya sedang berjalan setelah kepanikan Bessent. Bull diminta memperhatikan MA200. Harga naik +5,49% dan berada di atas EMA20/MA50, tetapi MA200 masih jauh di atas.","details":[["Data","Last 68.236,80; EMA(20) 64.307,46; MA(50) 63.956,11; MA(200) 68.997,80 (resistance). ADX 14,98; +DI 36,18; -DI 13,92."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2090144753560006664","orig":"Bitcoin /  / Posted weeks ago. Now with the Bessent panic, this prescient call is playing out. 🎯 /  / For further cycle analysis, follow my dear friend @TonySeverinoCMT. He has been playing Bitcoin’s progression like a fiddle. 🎻 /  / Bulls keep your eyes on the 200MA.","asset":"BTC","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_095","now":{"img":"now_095","label":"BTC/USD (Yahoo Finance)","postClose":"73.033","postDate":"20 Agu 26","last":"47.101","lastDate":"23 Des 26","chg":-35.51,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"68.998","label":"Resistance MA200","role":"R"}]},{"num":"067","group":"older","title":"Bitcoin (Daily) - Kembali di bawah ribbon MA20/50","wib":"2026-08-14T21:08","wibLabel":"14 Agu 2026, 21:08 WIB","analisa":"Harga kembali di bawah ribbon MA 20/50, DI- sudah melewati DI+ (panel atas), dan MACD harian mulai berbalik turun. Bagi bull, menjaga harga di atas support horizontal adalah kunci. Masih mungkin terbentuk inverted H&S.","details":[["Data","Last 62.590,59; EMA(20) 63.882,23; MA(50) 63.446,41; MA(200) 69.507,73; support horizontal sekitar 61.000. ADX 12,76; +DI 14,37; -DI 22,76."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2088266564340523349","orig":"Bitcoin - Daily Update /  / • Price back below the 20/50 MA Ribbon / • DI- has overtaken the DI+ line (top pane) / • Daily MACD is rolling over  / • For bulls, keeping price over my horizontal support is key / • While it’s still possible that we are forming an inverted H&S, the","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_067","now":{"img":"now_067","label":"BTC/USD (Yahoo Finance)","postClose":"62.976","postDate":"14 Agu 26","last":"47.101","lastDate":"23 Des 26","chg":-25.21,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"61.000","label":"Support horizontal ~61.000","role":"S"}]},{"num":"054","group":"older","title":"BITCOIN (2 minggu) - Siklus Sine & Hurst","wib":"2026-08-07T22:36","wibLabel":"07 Agu 2026, 22:36 WIB","analisa":"siklus Sine Line dan Hurst","details":[["Data","chart dibagikan ulang untuk menjelaskan analisa siklus"]],"nilai":"belum dinilai","nilaiRaw":"","link":"https://x.com/JTheretohelp1/status/2085751857775882299","orig":"Analysis of Bitcoin Sine Line and Hurst Cycles /  / I am sharing this chart again for those who wish to further their understanding of cycle analysis.  /  / Those who wish to challenge the validity of Sine Line or Hurst Cycle analysis are misapplying the methodology. If you are interested in more in-depth cycle research, I encourage you to follow @TonySeverinoCMT.  /  / Between his work and my own, I have yet to see any other models that provide such clean analysis with such precise price and time targets. /  / My attached chart, which was generated several months in advance, was shared with our 7th Key community both immediately preceding and following the market peak.  /  / Have a Fantastic Friday!","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"tidak bisa dinilai","img":"orig_054","now":{"img":"now_054","label":"BTC/USD (Yahoo Finance)","postClose":"64.880","postDate":"7 Agu 26","last":"47.101","lastDate":"23 Des 26","chg":-27.4,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"117","group":"older","title":"Bitcoin (Daily) - Target awal $70K di MA200 selama 57,8K tidak hilang","wib":"2026-08-05T20:51","wibLabel":"05 Agu 2026, 20:51 WIB","analisa":"\"Did I stutter???\" Bitcoin akan bergerak. Target awal, selama 57,8K tidak hilang, adalah $70K di MA200 (garis merah). Target lebih tinggi ada, tetapi satu langkah dulu.","details":[["Data","Last 64.108,96; EMA(20) 63.948,04; MA(50) 63.232,57; MA(200) 70.660,51. Stochastic 38,06 / 30,54. Target $70K; invalidation 57,8K."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2085000851312021665","orig":"Did I stutter??? /  / Bitcoin will make a move 🔜 /  / Initial target, as long as 57.8K isn’t lost, is $70K at the 200MA (red line). /  / Higher targets exist, but for now let’s take it one rung at a time! 🪜","asset":"BTC","tf":"Harian","bias":"Bullish","status":"kena target","img":"orig_117","now":{"img":"now_117","label":"BTC/USD (Yahoo Finance)","postClose":"64.598","postDate":"5 Agu 26","last":"47.101","lastDate":"23 Des 26","chg":-27.09,"hi":"87.364","lo":"40.864","events":[{"what":"target","level":"70.000","hit":"20 Agu 26","dir":"naik","weekly":false},{"what":"invalid","level":"57.800","hit":"20 Nov 26","dir":"turun","weekly":false}],"offchart":[],"note":""},"levels":[{"v":"70.000","label":"Target 70K (MA200)","role":"T"},{"v":"57.800","label":"Invalidasi 57,8K","role":"I"}]},{"num":"096","group":"older","title":"Bitcoin (Daily) - Inverted H&S klasik, momentum harian berbalik naik","wib":"2026-08-04T01:07","wibLabel":"04 Agu 2026, 01:07 WIB","analisa":"Bukan panggilan dasar siklus yang bertahan (itu diperkirakan akhir tahun), tetapi sebagian besar bear berisiko salah langkah bila menekan short di sini. Ada inverted H&S klasik sementara momentum harian (Stochastic/RSI) mulai berbalik naik.","details":[["Data","Last 63.829,44; EMA(20) 63.952,25; MA(50) 63.314,54; MA(200) 70.974,67. ADX 15,34; +DI 17,45; -DI 23,54. Low sekitar 58K (awal Juli)."]],"nilai":"tinggi","link":"https://x.com/JTheretohelp1/status/2084340277825638612","orig":"Bitcoin - Daily (Update) /  / While it’s not a call for a durable cycle low (I see that later in the year), most bears are about to get seriously wrong-footed pressing shorts here. /  / We have a classic inverted H&S as daily momentum is turning up (Stochastic/RSI). /  / The only reason to","asset":"BTC","tf":"Harian","bias":"Bullish","status":"tidak bisa dinilai","img":"orig_096","now":{"img":"now_096","label":"BTC/USD (Yahoo Finance)","postClose":"64.056","postDate":"4 Agu 26","last":"47.101","lastDate":"23 Des 26","chg":-26.47,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]}];

const ASSETS = ["BTC"];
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
    <Page title="Bitcoin (bagian 1: terbaru) | @JTheretohelp1" summary="Chart Bitcoin @JTheretohelp1, bagian 1 dari 2 (postingan terbaru), lengkap dengan chart asli, chart versi harga sekarang, level kunci, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Bitcoin (bagian 1: terbaru)</div>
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
