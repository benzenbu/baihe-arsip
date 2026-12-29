import { Page, Image, useState, useMemo, useEffect, useRef, type ChangeEvent, type CSSProperties } from "grok/canvas";

type Detail = [string, string];
type Lvl = { v: string; label: string; role: string };
type Ev = { what: string; level: string; hit: string | null; dir: string; weekly: boolean };
type Now = { img: string; label: string; postClose: string; postDate: string; last: string; lastDate: string; chg: number; hi: string | null; lo: string | null; events: Ev[]; offchart: string[]; note: string };
type Card = { num: string; group: string; title: string; wib: string; wibLabel: string; analisa: string; details: Detail[]; nilai: string; nilaiRaw?: string; link: string; orig: string; asset: string; tf: string; bias: string; status: string; img: string; now: Now | null; levels: Lvl[] };


type Spr = { s: string; x: number; y: number; w: number; h: number; ar: number };
const SPRITES: Record<string, Spr> = {"orig_139":{"s":"btc3_orig","x":0.0,"y":0.034693,"w":0.249415,"h":0.155649,"ar":1.92771},"orig_140":{"s":"btc3_orig","x":0.250195,"y":0.034693,"w":0.249415,"h":0.155649,"ar":1.92771},"orig_141":{"s":"btc3_orig","x":0.50039,"y":0.0,"w":0.249415,"h":0.225035,"ar":1.33333},"orig_142":{"s":"btc3_orig","x":0.750585,"y":0.034693,"w":0.249415,"h":0.155649,"ar":1.92771},"orig_143":{"s":"btc3_orig","x":0.0,"y":0.225973,"w":0.249415,"h":0.155649,"ar":1.92771},"orig_144":{"s":"btc3_orig","x":0.250195,"y":0.229723,"w":0.249415,"h":0.147679,"ar":2.03175},"orig_148":{"s":"btc3_orig","x":0.50039,"y":0.230661,"w":0.249415,"h":0.146273,"ar":2.05128},"orig_172":{"s":"btc3_orig","x":0.750585,"y":0.252696,"w":0.249415,"h":0.102203,"ar":2.93578},"orig_185":{"s":"btc3_orig","x":0.017147,"y":0.38256,"w":0.214731,"h":0.480075,"ar":0.53809},"orig_187":{"s":"btc3_orig","x":0.267342,"y":0.38256,"w":0.214731,"h":0.480075,"ar":0.53809},"orig_211":{"s":"btc3_orig","x":0.50039,"y":0.556962,"w":0.249415,"h":0.130802,"ar":2.29391},"orig_219":{"s":"btc3_orig","x":0.750585,"y":0.557431,"w":0.249415,"h":0.130333,"ar":2.30216},"orig_223":{"s":"btc3_orig","x":0.0,"y":0.863572,"w":0.249415,"h":0.136428,"ar":2.19931},"thumb_139":{"s":"btc3_th","x":0.0,"y":0.034277,"w":0.248139,"h":0.154993,"ar":1.92308},"thumb_140":{"s":"btc3_th","x":0.25062,"y":0.034277,"w":0.248139,"h":0.154993,"ar":1.92308},"thumb_141":{"s":"btc3_th","x":0.501241,"y":0.0,"w":0.248139,"h":0.223547,"ar":1.33333},"thumb_142":{"s":"btc3_th","x":0.751861,"y":0.034277,"w":0.248139,"h":0.154993,"ar":1.92308},"thumb_143":{"s":"btc3_th","x":0.0,"y":0.226528,"w":0.248139,"h":0.154993,"ar":1.92308},"thumb_144":{"s":"btc3_th","x":0.25062,"y":0.229508,"w":0.248139,"h":0.147541,"ar":2.0202},"thumb_148":{"s":"btc3_th","x":0.501241,"y":0.230999,"w":0.248139,"h":0.146051,"ar":2.04082},"thumb_172":{"s":"btc3_th","x":0.751861,"y":0.253353,"w":0.248139,"h":0.101341,"ar":2.94118},"thumb_185":{"s":"btc3_th","x":0.01737,"y":0.384501,"w":0.2134,"h":0.4769,"ar":0.5375},"thumb_187":{"s":"btc3_th","x":0.26799,"y":0.384501,"w":0.2134,"h":0.4769,"ar":0.5375},"thumb_211":{"s":"btc3_th","x":0.501241,"y":0.557377,"w":0.248139,"h":0.129657,"ar":2.29885},"thumb_219":{"s":"btc3_th","x":0.751861,"y":0.557377,"w":0.248139,"h":0.129657,"ar":2.29885},"thumb_223":{"s":"btc3_th","x":0.0,"y":0.864382,"w":0.248139,"h":0.135618,"ar":2.1978},"now_139":{"s":"btc3_now","x":0.0,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_140":{"s":"btc3_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_141":{"s":"btc3_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_142":{"s":"btc3_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_143":{"s":"btc3_now","x":0.0,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_144":{"s":"btc3_now","x":0.250098,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_148":{"s":"btc3_now","x":0.500195,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_172":{"s":"btc3_now","x":0.750293,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_185":{"s":"btc3_now","x":0.0,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_187":{"s":"btc3_now","x":0.250098,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_211":{"s":"btc3_now","x":0.500195,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_219":{"s":"btc3_now","x":0.750293,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_223":{"s":"btc3_now","x":0.0,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277},"orig_226":{"s":"btc3b_orig","x":0.017147,"y":0.0,"w":0.215121,"h":0.395062,"ar":0.53906},"orig_231":{"s":"btc3b_orig","x":0.250195,"y":0.133488,"w":0.249415,"h":0.128086,"ar":1.92771},"orig_232":{"s":"btc3b_orig","x":0.50039,"y":0.133488,"w":0.249415,"h":0.128086,"ar":1.92771},"orig_244":{"s":"btc3b_orig","x":0.750585,"y":0.133488,"w":0.249415,"h":0.128086,"ar":1.92771},"orig_245":{"s":"btc3b_orig","x":0.0,"y":0.444059,"w":0.249415,"h":0.141975,"ar":1.73913},"orig_246":{"s":"btc3b_orig","x":0.250195,"y":0.395833,"w":0.249415,"h":0.238426,"ar":1.0356},"orig_248":{"s":"btc3b_orig","x":0.50039,"y":0.396605,"w":0.249415,"h":0.236497,"ar":1.04405},"orig_251":{"s":"btc3b_orig","x":0.750585,"y":0.451003,"w":0.249415,"h":0.128086,"ar":1.92771},"orig_252":{"s":"btc3b_orig","x":0.0,"y":0.700231,"w":0.249415,"h":0.128086,"ar":1.92771},"orig_253":{"s":"btc3b_orig","x":0.250195,"y":0.700617,"w":0.249415,"h":0.127315,"ar":1.93939},"orig_256":{"s":"btc3b_orig","x":0.50039,"y":0.650077,"w":0.249415,"h":0.228395,"ar":1.08108},"orig_257":{"s":"btc3b_orig","x":0.750585,"y":0.635031,"w":0.249415,"h":0.258873,"ar":0.9538},"orig_260":{"s":"btc3b_orig","x":0.0,"y":0.894676,"w":0.249415,"h":0.105324,"ar":2.34432},"thumb_226":{"s":"btc3b_th","x":0.01737,"y":0.0,"w":0.2134,"h":0.39312,"ar":0.5375},"thumb_231":{"s":"btc3b_th","x":0.25062,"y":0.132678,"w":0.248139,"h":0.127764,"ar":1.92308},"thumb_232":{"s":"btc3b_th","x":0.501241,"y":0.132678,"w":0.248139,"h":0.127764,"ar":1.92308},"thumb_244":{"s":"btc3b_th","x":0.751861,"y":0.132678,"w":0.248139,"h":0.127764,"ar":1.92308},"thumb_245":{"s":"btc3b_th","x":0.0,"y":0.443489,"w":0.248139,"h":0.141278,"ar":1.73913},"thumb_246":{"s":"btc3b_th","x":0.25062,"y":0.395577,"w":0.248139,"h":0.237101,"ar":1.03627},"thumb_248":{"s":"btc3b_th","x":0.501241,"y":0.395577,"w":0.248139,"h":0.235872,"ar":1.04167},"thumb_251":{"s":"btc3b_th","x":0.751861,"y":0.449631,"w":0.248139,"h":0.127764,"ar":1.92308},"thumb_252":{"s":"btc3b_th","x":0.0,"y":0.700246,"w":0.248139,"h":0.127764,"ar":1.92308},"thumb_253":{"s":"btc3b_th","x":0.25062,"y":0.700246,"w":0.248139,"h":0.126536,"ar":1.94175},"thumb_256":{"s":"btc3b_th","x":0.501241,"y":0.649877,"w":0.248139,"h":0.227273,"ar":1.08108},"thumb_257":{"s":"btc3b_th","x":0.751861,"y":0.635135,"w":0.248139,"h":0.257985,"ar":0.95238},"thumb_260":{"s":"btc3b_th","x":0.0,"y":0.895577,"w":0.248139,"h":0.104423,"ar":2.35294},"now_226":{"s":"btc3b_now","x":0.0,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_231":{"s":"btc3b_now","x":0.250098,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_232":{"s":"btc3b_now","x":0.500195,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_244":{"s":"btc3b_now","x":0.750293,"y":0.0,"w":0.249707,"h":0.24951,"ar":1.67277},"now_245":{"s":"btc3b_now","x":0.0,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_246":{"s":"btc3b_now","x":0.250098,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_248":{"s":"btc3b_now","x":0.500195,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_251":{"s":"btc3b_now","x":0.750293,"y":0.250163,"w":0.249707,"h":0.24951,"ar":1.67277},"now_252":{"s":"btc3b_now","x":0.0,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_253":{"s":"btc3b_now","x":0.250098,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_256":{"s":"btc3b_now","x":0.500195,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_257":{"s":"btc3b_now","x":0.750293,"y":0.500327,"w":0.249707,"h":0.24951,"ar":1.67277},"now_260":{"s":"btc3b_now","x":0.0,"y":0.75049,"w":0.249707,"h":0.24951,"ar":1.67277}};

const SHEETS: Record<string, string> = {
  "btc3_now": "../assets/5158a3d7786af8fe72bda7bd.webp",
  "btc3_orig": "../assets/7963d20fa7a1a1fc979f4560.webp",
  "btc3_th": "../assets/475e7631063ef123dd149107.webp",
  "btc3b_now": "../assets/d30cad58733d3fa5c5c66207.webp",
  "btc3b_orig": "../assets/60a372a6ba0506e7cb123c38.webp",
  "btc3b_th": "../assets/7311c2dca66f8c9c0d1aaadf.webp",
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
const DATA: Card[] = [{"num":"139","group":"more","title":"Bitcoin (2W) - Gartley Pattern, gelombang 3 kembali ke 0,382","wib":"2026-10-30T05:00","wibLabel":"30 Okt 2026, 05:00 WIB","analisa":"Ia melihat alasan mereka long di 58K, tetapi gelombang 3 kini kembali ke 0,382 yang merupakan titik terminasi Expanded Flat. Selain itu (tidak ditampilkan) banyak momentum bearish yang berbalik turun, misalnya Stochastic mingguan, yang sulit dibalikkan. Panel bawah: HTF Momentum Waning at GMMA & .382 Fib.","details":[["Data","BTC 79.005,01 (-1,30%); Fibonacci 0 (126.047,50), 0,786 (110.773,66), 0,618 (99.396,11), 0,5 (91.404,74), 0,382 (83.413,37), 0,236 (73.525,74); titik 2 di 0,786 (79.207,61) dan titik 0 bawah 1 (15.691,40); 0,382 / 0,754 / 0,609 / 0,754 ditandai pada pola."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2115926777444860278","orig":"@GEORGEOGMCFLY @TedPillows I see that, and it is why we went long at 58K. But the 3rd wave is now back to the .382 which is the termination point of the Expanded Flat. Also and not shown is a LOT of bearish momentum turning down. For example, this is the WEEKLY Stochastic. This is hard to overturn on a","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_139","now":{"img":"now_139","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"77.198","postDate":"30 Okt 26","last":"47.313","lastDate":"23 Des 26","chg":-38.71,"hi":"81.080","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"83.413","label":"Fib 0,382 83.413","role":"S"}]},{"num":"140","group":"more","title":"Bitcoin (1W) - Weekly Gartley Pattern dengan kriteria ketat Fibonacci","wib":"2026-10-30T04:52","wibLabel":"30 Okt 2026, 04:52 WIB","analisa":"Gartley punya kepatuhan ketat pada Fibonacci, dan salah satu kriterianya adalah gelombang ke-3. Ia mungkin tergoda pada 0,618 yang lebih tinggi jika bukan karena banyak data teknikal lain yang sangat sulit diabaikan.","details":[["Data","BTC 78.947,25 (-1,37%); Fibonacci 1 (125.855,70), 0,786 (111.294,70), 0,5 (91.834,68), 0,382 (83.805,72), 0,236 (73.871,59), 1 (57.813,67); 0,387 / 0,609 / 0,754 ditandai pada pola."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2115924873281221103","orig":"@GEORGEOGMCFLY @TedPillows I posted this under another one of your posts but the Gartley has a STRICT adherence to Fibonacci. As such, one of the specific criteria is the 3rd Wave. I would bite on the higher .618 if not for a ton of other technical data that is overwhelmingly hard to ignore (especially the","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_140","now":{"img":"now_140","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"77.198","postDate":"30 Okt 26","last":"47.313","lastDate":"23 Des 26","chg":-38.71,"hi":"81.080","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"83.806","label":"Fib 0,382 83.806","role":"S"}]},{"num":"141","group":"more","title":"Bitcoin (1W) - Megaphone Pattern dengan Gaussian Channel","wib":"2026-10-30T03:33","wibLabel":"30 Okt 2026, 03:33 WIB","analisa":"Ia menulis \"Watch and learn\". Chart menunjukkan Bitcoin Megaphone Pattern mingguan (skala harga linear dengan Gaussian Channel), dengan puncak 2017, 2021 dan 2025 di rail atas serta low di rail bawah, dan panah kuning ke bawah menuju rail bawah megaphone.","details":[["Data","BTC 65.127,85 (-1,43%) (label di chart); puncak 2017, 2021, 2025; rail atas 122.097,81; inset \"The megaphone pattern - simplified\"."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2115904843625730380","orig":"@TedPillows Watch and learn","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_141","now":{"img":"now_141","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"77.198","postDate":"30 Okt 26","last":"47.313","lastDate":"23 Des 26","chg":-38.71,"hi":"81.080","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[{"v":"122.098","label":"Rail atas 122.098","role":"R"}]},{"num":"142","group":"more","title":"Bitcoin CME Futures (1W) - hidden bearish divergence, invalidasi di atas high Januari","wib":"2026-10-29T00:44","wibLabel":"29 Okt 2026, 00:44 WIB","analisa":"Chart mingguan futures sebagai referensi, yang menurutnya juga berlaku di spot. Untuk membatalkan hidden bearish divergence, harga Bitcoin perlu melewati high Januari, yang juga merupakan 1,618 dari Expanded Flat yang ia bahas sebelumnya. Jika lewat, itu sangat bullish. Namun ia melihat Bitcoin kesulitan saat pasar tradisional mulai membentuk puncak.","details":[["Data","BTC futures 80.835 (-0,76%); anotasi Hidden Bearish Divergence (HIGH, HH); Bull Market / Bear Market; Primary Trend; volume profile di kanan."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2115500068463604055","orig":"Here is a weekly chart for reference. Note: This is on the Futures price, but suffice it to say it is on spot as well. In June 2022 to June 2023 (I had to extend your time sample as price was escaping the Gaussian Channel as the RSI also rallied into March).\n\nFor Bitcoin to invalidate the Hidden Bearish divergence, prices needs to eclipse January high. That price is also the 1.618 of the Expanded Flat I have detailed in prior posts). Get over that it is wildly bullish. However, I see Bitcoin struggle as markets (Traditional markets) begin to top.  Again, there are many indicators I use, and I didn't have time to detail the Directional Movement Index (but it is on another post if you want to check out my feed). Hope this helps.","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"masih berjalan","img":"orig_142","now":{"img":"now_142","label":"BTC Futures CME (Yahoo Finance)","postClose":"80.745","postDate":"29 Okt 26","last":"47.350","lastDate":"23 Des 26","chg":-41.36,"hi":"81.460","lo":"43.825","events":[{"what":"invalid","level":"High Januari 2026 ~98.200 (invalidasi hidden bearish divergence)","hit":null,"dir":"naik","weekly":false}],"offchart":[],"note":"Hidden bearish divergence batal bila harga melewati high Januari 2026 (~98.200 pada futures)."},"levels":[]},{"num":"143","group":"more","title":"Bitcoin (1W) - complex H&S dengan double top, stochastic mingguan rolling over","wib":"2026-10-28T21:44","wibLabel":"28 Okt 2026, 21:44 WIB","analisa":"Chart mingguan kompleks H&S: Left Shoulder 1 dan 2, Double Top = Head of H&S dengan Gravestone Doji Top 2, High = Right Shoulder 1, Lower High = Right Shoulder 2. Garis vertikal putus-putus merah menandai garis stochastic yang memuncak di siklus bearish, dan stochastic mingguan sedang rolling over. Jika Major Support Zone hilang, bearish.","details":[["Data","BTC 80.482,88 (+0,54%); Major Support Zone sekitar 57.500-65.500; puncak sekitar 120.000-126.000."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2115454723293884783","orig":"Sorry for any misspellings on my annotations, I am a technician, not a spelling bee winner. Fixed the few I did find as that will irk me, LOL","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_143","now":{"img":"now_143","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"81.268","postDate":"28 Okt 26","last":"47.313","lastDate":"23 Des 26","chg":-41.78,"hi":"81.890","lo":"40.864","events":[{"what":"target","level":"Batas bawah Major Support Zone 57.500","hit":"21 Nov 26","dir":"turun","weekly":false}],"offchart":[],"note":"Jika Major Support Zone (57.500-65.500) hilang, bearish. Dihitung jebol bila low harian di bawah 57.500."},"levels":[{"v":"57.500","label":"Major support zone 57.500","role":"S"},{"v":"65.500","label":"Major support zone 65.500","role":"S"}]},{"num":"144","group":"more","title":"Bitcoin (1D) - complex H&S, expanded flat berakhir tepat di Fib 1,272","wib":"2026-10-24T22:19","wibLabel":"24 Okt 2026, 22:19 WIB","analisa":"Menurutnya harga akan jauh lebih rendah. Ada expanded flat yang berakhir tepat di Fib 1,272 dan hidden bearish divergence besar di chart mingguan. Ini analisanya sebelum harga mulai anjlok. Chart harian menunjukkan complex H&S dengan bearish divergence dan hidden bearish divergence pada RSI dan stochastic. Hanya gambar pertama yang dipakai.","details":[["Data","BTC 82.855,79 (-4,22%); Double Top = Head of H&S dengan Shooting Star Top 1 dan Top 2; Left Shoulder 1 dan 2; Lower High = Right Shoulder 2; garis vertikal 7th Key Top Call 12th Nov '24."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2114014039026102593","orig":"You are going to hurt your followers. We are going a lot lower. My best to you and your trade but you might need to check your technical work. We have an expanded flat that terminated precisely at the 1.272 Fib and massive hidden bearish divergence on the weekly charts. This is my work BEFORE we started tanking.","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_144","now":{"img":"now_144","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"80.791","postDate":"24 Okt 26","last":"47.313","lastDate":"23 Des 26","chg":-41.44,"hi":"81.890","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"148","group":"more","title":"Bitcoin (1M) - basis line Bollinger Band bulanan jadi kunci, low belum terbentuk","wib":"2026-09-19T00:39","wibLabel":"19 Sep 2026, 00:39 WIB","analisa":"Tidak, artinya target sedikit lebih tinggi jika menembus 82.815. Ia berpendapat THE low masih belum terbentuk (bisa berubah dengan TA), tetapi untuk sekarang garis Basis dari BB bulanan sangat penting. Panah merah menunjuk garis Basis.","details":[["Data","BTC 80.633,82 (+2,27%); Fibonacci 0 (126.303,00), 0,236 (100.164,61), 0,382 (83.994,25), 0,5 (70.925,05), 0,618 (57.855,86), 0,786 (47.248,87), 1 (15.547,11); October 2025 High; Low at Golden Ratio; 2022 Low; level yang disebut 82.815."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2101003308592693352","orig":"@Shokovanila No. It means a slighty higher target should we break 82,815. I am in the camp that THE low is still not in. (that can change with the TA, but for now the Basis line of the Monthly BB is really key.)\n\nRed arrow is the Basis line...","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"invalidasi","img":"orig_148","now":{"img":"now_148","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"81.234","postDate":"19 Sep 26","last":"47.313","lastDate":"23 Des 26","chg":-41.76,"hi":"87.364","lo":"40.864","events":[{"what":"invalid","level":"Level 82.815 (bila ditembus, target sedikit lebih tinggi)","hit":"21 Sep 26","dir":"naik","weekly":false}],"offchart":[],"note":"Ia menilai low belum terbentuk; bila 82.815 ditembus, target sedikit lebih tinggi."},"levels":[{"v":"82.815","label":"Level 82.815","role":"R"},{"v":"83.994","label":"Fib 0,382 83.994","role":"R"}]},{"num":"172","group":"more","title":"Bitcoin (1M) - siklus Hurst 1 bulan, puncak 2025 dan dasar siklus berikutnya","wib":"2026-03-06T23:19","wibLabel":"06 Mar 2026, 23:19 WIB","analisa":"Menurutnya chart siklus Hurst miliknya, yang pernah menandai puncak dan dasar siklus sebelumnya, menunjukkan chart lawan bicara keliru. Siklus Hurst bukan sesuatu yang layak dilawan.","details":[["Data","BTC 96.478,98; puncak ditandai 2013, 2017, 2021, 2025; cycle low; garis hijau 9.722,98 dan garis merah 9,08 pada panel siklus."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2029955085883613464","orig":"@Vivek4real_ And my chart (which called THE top and last cycle lows before they came in) suggests your chart is dead wrong. \n\nHurst cycle isn’t something to fade. 🔁","asset":"BTC","tf":"Bulanan","bias":"Netral","status":"tidak bisa dinilai","img":"orig_172","now":{"img":"now_172","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"68.136","postDate":"6 Mar 26","last":"47.313","lastDate":"23 Des 26","chg":-30.56,"hi":"87.364","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"185","group":"more","title":"Bitcoin (1M) - tren 10 tahun jebol, stochastic bulanan","wib":"2026-02-11T09:21","wibLabel":"11 Feb 2026, 09:21 WIB","analisa":"Bitcoin menembus garis tren naik 10 tahun (ditandai \"Whoops\"), sama seperti di puncak siklus sebelumnya yang diikuti bear market. Stochastic bulanan baru keluar dari area jenuh beli. Ia yakin harga akan di bawah $70K pada November 2026, dan stochastic/RSI bulanan menunjukkan penurunan yang lebih lama.","details":[["Data","BTC 68.972,4 (+0,27%); target dari teks: di bawah $70K pada November 2026."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2021409307888320753","orig":"@TechDev_52 It’s just beginning, bounces notwithstanding. Monthly> 2-week RSI. \n\nSave this post, since I can assure you the price will be under $70K in November of 2026. \n\nHope all is well, TechDev. \n\nPS-Not trying to be a pest, but the MONTHLY Stochastic/RSI suggests lower for longer.","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"kena target","img":"orig_185","now":{"img":"now_185","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"66.992","postDate":"11 Feb 26","last":"47.313","lastDate":"23 Des 26","chg":-29.37,"hi":"87.364","lo":"40.864","events":[{"what":"target","level":"70.000","hit":"12 Feb 26","dir":"turun","weekly":false}],"offchart":[],"note":"Target: BTC di bawah 70K pada November 2026. Dicek dari low harian setelah posting."},"levels":[{"v":"70.000","label":"Target di bawah 70K","role":"T"}]},{"num":"187","group":"more","title":"Bitcoin (1D) - retrace rally menuju 80K setelah anjlok","wib":"2026-02-06T04:34","wibLabel":"06 Feb 2026, 04:34 WIB","analisa":"Setelah anjlok, Bitcoin biasanya mengalami retrace rally sebesar 0,5 sampai 0,786 Fib dari leg turun pertama. Jika memantul, targetnya sekitar 80K, apalagi karena itu bekas lantai harga. Chart menunjukkan hitungan gelombang (1)-(5) dengan proyeksi turun lanjutan ke gelombang (5).","details":[["Data","BTC 63.661,34 (+0,21%); Fib 1,618 = 120.474,92; 1 = 98.225,41; 0,786 = 90.520,88; 0,618 = 84.472,47; 0,5 = 80.224,18; 0,382 = 75.975,89; 0,236 = 70.119,53; 0 = 62.222,96; target retrace dari teks sekitar 80K."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2019524949539733780","orig":"@chapabizadv @tradingview Typically after a mauling, like Bitcoin has had, you will get a retrace rally. A typical retrace can be anywhere from a .5 to .786 Fib of the initial leg down. \n\nIn this instance, if we bounce, 80K is probably the target 🎯 (especially since it was the former floor)","asset":"BTC","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_187","now":{"img":"now_187","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"70.555","postDate":"6 Feb 26","last":"47.313","lastDate":"23 Des 26","chg":-32.94,"hi":"87.364","lo":"40.864","events":[{"what":"target","level":"80.000","hit":"4 Mei 26","dir":"naik","weekly":false}],"offchart":[],"note":"Target retrace rally sekitar 80K. Dicek dari high harian setelah posting."},"levels":[{"v":"80.224","label":"Target retrace ~80K","role":"T"}]},{"num":"211","group":"more","title":"Bitcoin (Weekly) - Top 3 dan retrace rally sebelum turun","wib":"2025-12-18T07:26","wibLabel":"18 Des 2025, 07:26 WIB","analisa":"Retrace memang terjadi, lalu setelah itu rasa sakit yang sebenarnya. Pantau MA dan ingat MACD bulanan sudah berbalik turun; setiap kali MACD bear cross, itu adalah puncak. Chart membandingkan siklus 2021 (Top 1-3, retrace rally, lalu -63% setelah weekly MACD center line cross) dengan siklus sekarang yang membentuk Top 3 di bawah MA.","details":[["Data","Last 86.310,0; penurunan siklus sebelumnya -63% setelah weekly MACD center line cross; tanggal pembanding 07 Feb '22 dan 22 Dec '25."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2001449011706732903","orig":"@RaoulGMI Retraces happen. Then after, the real pain. \n\nWatch your MA and just know that the MONTHLY MACD has turned south. \n\nAnd every single time that the MACD Bear crossed has, it was THE TOP.","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_211","now":{"img":"now_211","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"85.463","postDate":"18 Des 25","last":"47.313","lastDate":"23 Des 26","chg":-44.64,"hi":"97.861","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"219","group":"more","title":"Bitcoin (6H) - Roadmap distribusi Wyckoff sudah berjalan, menunggu reaksi di resistance","wib":"2025-11-30T12:03","wibLabel":"30 Nov 2025, 12:03 WIB","analisa":"Roadmap biasanya dibiarkan terpasang sampai pergerakannya selesai. Roadmap ini berjalan dengan baik. Sekarang menunggu reaksi di area resistance. Chart menunjukkan skema distribusi Wyckoff (PSY, BC, ST, UT, AR, UTAD test 5/6 Okt, LPSY, SOW), cup di kiri, dan harga sudah turun di bawah garis 100.951,6 dan 97.796,5 menuju Phase E.","details":[["Data","Last 90.859,1; Resistance Lines sekitar 122.000; Support Lines sekitar 106.000-110.000; garis horizontal 100.951,6 dan 97.796,5."]],"nilai":"sangat tinggi","nilaiRaw":"sangat tinggi","link":"https://x.com/JTheretohelp1/status/1994995646320071054","orig":"@TheMoneyWeekly @TonyTheBullCMT Here ya go. I tend to leave my road maps up for a while until the move has been completed. This one has played out nicely. Now we await the reaction around the resistance areas.","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"masih berjalan","img":"orig_219","now":{"img":"now_219","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"90.394","postDate":"30 Nov 25","last":"47.313","lastDate":"23 Des 26","chg":-47.66,"hi":"97.861","lo":"40.864","events":[{"what":"invalid","level":"Kembali close mingguan di atas 97.900","hit":null,"dir":"naik","weekly":false},{"what":"invalid","level":"Resistance ~122.000","hit":null,"dir":"naik","weekly":false}],"offchart":[],"note":"Roadmap distribusi Wyckoff menuju Phase E; harga sudah di bawah 97.796,5. Batal bila close mingguan kembali di atas 97.900."},"levels":[{"v":"122.000","label":"Resistance ~122.000","role":"R"},{"v":"100.952","label":"Level 100.952","role":"S"},{"v":"97.796","label":"Level 97.797","role":"S"}]},{"num":"223","group":"more","title":"Bitcoin (2-Week) - Siklus log growth arc: puncak Bitcoin sudah terjadi","wib":"2025-11-21T05:41","wibLabel":"21 Nov 2025, 05:41 WIB","analisa":"Siapkan diri untuk retrace rally yang memancing orang masuk kembali, lalu dasar yang sebenarnya jebol. Manfaatkan retrace itu untuk pindah ke aset aman, atau short. Kesimpulannya: puncak Bitcoin sudah terjadi. Chart menandai cycle top 2013, 2017, 2021, 2025 di sepanjang log growth arc, dengan sine line untuk cycle tops dan Hearst cycle untuk cycle lows (HCL), jarak 1491, 1400, dan 1400 hari.","details":[["Data","Last 87.741; cycle top 27 Oct '25; cycle low sebelumnya 24 Oct '22."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1991637980122083529","orig":"@AshCrypto Prepare for a retrace rally to lure em back  in. \n\nThen the real bottom will fall out. \n\nTake the opportunity to move to safety upon that retrace. \n\nOr, if you prefer shorting, do that to actually make money. \n\nBut the bottom line:\n\nTHE TOP OF BITCOIN IS IN!","asset":"BTC","tf":"Lainnya","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_223","now":{"img":"now_223","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"85.091","postDate":"21 Nov 25","last":"47.313","lastDate":"23 Des 26","chg":-44.4,"hi":"97.861","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"226","group":"more","title":"Bitcoin (4h) - naik bertahap sebelum penurunan besar, jual long 42K jika kotak putih jebol","wib":"2026-12-11T10:24","wibLabel":"11 Des 2026, 10:24 WIB","analisa":"Balasan yang menekankan bahwa trader harus mengikuti tape. Ia tidak bisa menyarankan kapan membeli atau menjual; sebagai teknisi dengan bukti setiap call, ia hanya menyampaikan level. Ia masih berpendapat BTC naik bertahap (stair step) sebelum collapse yang jauh lebih besar. Jika 40K hilang, harga akan jauh lebih rendah, tetapi itu belum terjadi, jadi ia hanya mengandalkan TA. Jika kotak putih jebol, ia akan menjual posisi long 42K-nya. Chart 4 jam menampilkan kotak putih di sekitar retrace Fibonacci dengan RSI di panel bawah.","details":[["Data","BTC 46.974,43 (-0,76%); Fibonacci 0,236 (48.092,08), 0,382 (46.906,11), 0,5 (45.864,02), 0,618 (44.454,82), 0,786 (42.788,29), 1 (40.755,61); level teks: 40K dan long 42K; kotak putih."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2131228582332580242","orig":"You have to trade the tape. I can’t advise people when to buy or sell. As a technician, and with receipts for every call made, I advise no one only express levels. \n\nI am still of the opinion BTC grinds higher in a stair step move before a much larger collapse. If we lose 40K, then it goes much lower. But for now that hasn’t happened. Until it does I don’t rely on feelings. Just TA. Break the white box, and I’d sell my 42K long. But that’s me.","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"masih berjalan","img":"orig_226","now":{"img":"now_226","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"46.930","postDate":"11 Des 26","last":"47.294","lastDate":"23 Des 26","chg":0.77,"hi":"49.483","lo":"42.478","events":[],"offchart":[],"note":"Level 40K dan alas kotak putih (~42.300) belum jebol."},"levels":[{"v":"42.300","label":"Alas kotak putih ~42.300","role":"S"},{"v":"40.000","label":"Level 40K","role":"S"}]},{"num":"231","group":"more","title":"Bitcoin (1W) - Gaussian Channel mingguan berbalik bearish, fraktal 2022 vs 2026","wib":"2026-12-06T06:39","wibLabel":"6 Des 2026, 06:39 WIB","analisa":"Ia menekankan bahwa alat seperti Fibonacci, fraktal, moving average, Gaussian Channel, harmonic Cypher, volume profile, dan oscillator tidak boleh dipakai sendiri-sendiri; semua aspek teknikal pasar perlu digabungkan dalam proyeksi. Contohnya, chart yang ia bagikan beberapa bulan lalu merinci level sepresisi target harga Gartley. Chart mingguan Bitcoin menunjukkan Gaussian Channel yang berbalik bearish, dengan urutan 1 (harga di atas channel), 2 \"RE-TEST MIDLINE\", dan 3 breakdown ke \"GC BOTTOM\", dibandingkan antara 2022 dan 2026. Anotasi: \"2022 Fractal to 2026 = 90% correlation but elongated\", dengan garis proyeksi biru turun di 2027.","details":[["Data","BTC 82.246,10 (-1,58%) pada chart (dibuat 15 Oct 2026); label \"Gaussian Channel Flips Bearish\", \"RE-TEST MIDLINE\", \"GC BOTTOM\"; garis -50% di 14.876,15 dan 38.356,90."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2129360096949879021","orig":"It is important not to use tools like Fibonacci, Fractals, Moving Averages, Gaussian Channels, Cypher Harmonics, Volume Profiles, and Oscillators in a vacuum. Instead, the focus should be on incorporating all technical aspects of the market into your projections.\n\nFor example, the chart I shared a few months ago detailed levels as precisely as the Gartley price target predicted. Predicting price is indeed possible—the key is applying these integrated techniques consistently.\n\nI encourage you to sign up for our Free Key Report, which covers Bitcoin, Equities, and other markets. We combine technical data with fundamental and macro analysis to put the odds in your favor.\n\nI'd like to invite you to sign up for our Free Key Report.\n\nOur report covers Bitcoin, equities, and other key markets. We combine technical data with fundamental and macro analysis to help you anticipate market moves and improve your odds of success.\n\nStop waiting on the market's next move and start knowing what is coming next!\n\nSigning up takes less than three minutes, is complimentary, and requires no credit card to receive your weekly issue.","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_231","now":{"img":"now_231","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"46.409","postDate":"6 Des 26","last":"47.294","lastDate":"23 Des 26","chg":1.91,"hi":"51.023","lo":"42.478","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"232","group":"more","title":"Bitcoin (1D) - update expanded flat: bounce sedang terbentuk, tetapi bukan low terakhir","wib":"2026-12-05T04:10","wibLabel":"5 Des 2026, 04:10 WIB","analisa":"Update Bitcoin - Expanded Flat. Ia menduga orang tidak akan pernah lupa apa itu \"Expanded Flat\" setelah call ini. Mereka yang mengikuti short Bitcoin di level yang diberikan mendapat keuntungan besar, dan yang short Strategy (MSTR) lewat MSTZ naik 350%. Untuk yang lain, bounce sedang terbentuk, tetapi itu bukan low terakhir; masih ada lebih banyak rasa sakit untuk Bitcoin memasuki 2027. Chart berjudul \"Bearish Expanded Flat In a downtrend - Bitcoin\" dengan gelombang A-B-C, (A)(B)(C), 1-5, label \"new bottom B\", panah merah besar ke bawah, level \"Level to gain to enter a new Bull Market\", dan inset skema Expanding Flat Correction.","details":[["Data","BTC sekitar 48.000 (label 48.039,42 / 48.250,00); Jan 2026 High; Level to gain to enter a new Bull Market 1,618 (97.891,65); Fibonacci 1,382 (90.466,11), 1,236 (86.466,11), 0,786 (74.515,20), 0,618 (70.387,03), 0,5 (67.380,86), 0,382 (64.374,70), 0,236 (61.368,53), 0 (57.869,21)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2128960222144143527","orig":"Bitcoin - Expanded Flat (Update)\n \nI have a sneaking suspicion you will never forget what an \"Expanded Flat\" is after this call. To those who followed our lead, congratulations on the massive gains from shorting Bitcoin at the precise levels we provided. If you took our short position on Strategy (MSTR), you are up a handsome 350%. (MSTZ)\n\nFor everyone else, a bounce is loading, but be warned: it will not be THE final low. More pain is incoming for Bitcoin as we turn the corner into 2027. \n\nDo yourself a favor this weekend and subscribe to our free Key Report—it will go a long way in helping you navigate the turbulence ahead.\n\nHave a wonderful weekend!","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_232","now":{"img":"now_232","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"43.018","postDate":"5 Des 26","last":"47.294","lastDate":"23 Des 26","chg":9.94,"hi":"51.023","lo":"42.478","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"244","group":"more","title":"Bitcoin (1D) - bounce dari target low hanya sementara, jebol $57K memvalidasi expanded flat","wib":"2026-11-16T08:41","wibLabel":"16 Nov 2026, 08:41 WIB","analisa":"Update Bitcoin. Meski ada bounce dari target low mereka (disebut beberapa minggu sebelumnya), pergerakan ini sebaiknya dianggap sementara. Harga menyentuh low $62K lalu naik ke $66K; masih ada potensi sedikit kenaikan lagi, tetapi profil risk-reward saat ini tidak menguntungkan. Selain itu, breakdown di bawah $57K akan memvalidasi pola Expanded Flat, yang menandakan level jauh lebih rendah kemungkinan ada di depan. Chart berjudul \"Bearish Expanded Flat In a downtrend - Bitcoin\" dengan gelombang, label \"new bottom B\", panah merah besar ke bawah, \"Level to gain to enter a new Bull Market\", dan inset skema.","details":[["Data","BTC sekitar 64.700 (label 64.780,40); low $62K lalu naik ke $66K; breakdown di bawah $57K memvalidasi expanded flat; Jan 2026 High; Level to gain to enter a new Bull Market 1,618 (97.646,53); Fibonacci 1,382 (90.439,36), 1,236 (86.249,60), 0,786 (74.518,21), 0,618 (70.358,94), 0,5 (67.334,96), 0,382 (64.310,99), 0,236 (61.287,01), 0 (57.724,33)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2122142943439941770","orig":"Bitcoin Update\n\nDespite the recent bounce from our target low (called weeks in advance), we should view this price action as nothing more than a temporary move. We touched a low of $62K before climbing to $66K; while there is potential for a bit more upside, the current risk-reward profile remains unfavorable. Furthermore, a break below $57K would validate the Expanded Flat pattern, signaling that significantly lower levels likely lie ahead. \n\nWhile my focus has been on Bitcoin this weekend due to the recent volatility, I plan to shift my attention back to traditional markets, as they are also approaching some critical turning points. Good luck with your trading this week!\n\nSource: 7th Key Financial","asset":"BTC","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_244","now":{"img":"now_244","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"64.856","postDate":"16 Nov 26","last":"47.294","lastDate":"23 Des 26","chg":-27.08,"hi":"65.365","lo":"40.864","events":[],"offchart":[],"note":"Breakdown di bawah $57K yang memvalidasi expanded flat sudah terjadi setelah posting."},"levels":[{"v":"57.000","label":"Level $57K","role":"S"}]},{"num":"245","group":"more","title":"Bitcoin (1W) - bounce datang sesuai jadwal, tetapi bukan low absolut","wib":"2026-11-15T09:15","wibLabel":"15 Nov 2026, 09:15 WIB","analisa":"\"Here comes our bounce, right on cue.\" Menurutnya inilah alasan 7th Key bekerja seperti ini: tidak mengandalkan hype, hanya analisa teknikal yang tidak bias. Namun ia menegaskan ini bukan low absolut. Ia berterima kasih kepada Vinny (@vinnydif) atas analisa GMMA; Vinny juga yang memformat laporan mereka. Chart mingguan buatan Vinny menampilkan GMMA (pita moving average) yang berbalik turun; harga jatuh tajam dengan panah putih menunjuk candle terakhir di sekitar 62.700, dan tanda X merah di puncak bounce sebelumnya.","details":[["Data","BTC 62.734 (-12.009, -16,07%); low 61.947; GMMA Rev (ALMA, hlc3, Fibo 3-610); nilai pita GMMA di kanan 85.758, 79.634, 79.578, 78.918, 77.997, 77.968, 75.407, 74.067, 73.090, 72.882, 69.764, 63.465."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2121789132762394735","orig":"Here comes our bounce, right on cue. This is exactly why we operate the way we do at 7th Key: we don't rely on hype, we simply deliver unbiased technical analysis. Please note, however, that this is not the absolute low.\n\nI want to give a special thanks to Vinny (@vinnydif) for the GMMA analysis—he is also the one who formats our reports so they are clear and easy to read.\n\nBe sure to give Vinny a follow and sign up for our free Key Report today.","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_245","now":{"img":"now_245","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"65.305","postDate":"15 Nov 26","last":"47.294","lastDate":"23 Des 26","chg":-27.58,"hi":"65.605","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"246","group":"more","title":"Bitcoin (Weekly) - sinyal bearish di DI, MACD, dan MA 200 mingguan","wib":"2026-11-14T10:11","wibLabel":"14 Nov 2026, 10:11 WIB","analisa":"Peringatan ramah untuk siapa pun yang mau mendengarkan. Ia merangkum: lingkaran biru atas = DI- bull cross terhadap DI+ (bearish); lingkaran biru bawah = MACD bear cross (bearish); lingkaran merah tengah = MA 200 mingguan (harga sedang mengujinya); jika MA 200 hilang pada hari Minggu = bearish. Chart mingguan StockCharts menampilkan ADX dengan DI+/DI-, Ichimoku, MA 50, MA 200, dan MACD.","details":[["Data","BTC 67.634,80 (-9,53%), perubahan -7.121,09; ADX(14) 22,69, +DI 17,05, -DI 24,85; Ichimoku 74.847,64 / 78.841,43; MA(50) 75.046,23; MA(200) 67.994,23; MACD 677,78, 919,06, -241,28."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2121440735228760309","orig":"Bitcoin-Weekly ⚠️\n\n• Top 🔵 = Di- Bull Cross of Di+ = 🐻 \n• Bottom 🔵= MACD Bear Cross = 🐻 \n• Middle 🔴 = Weekly 200MA = 🤏\n• Lose the 200MA on Sunday= 🐻 \n\nThis just a friendly warning from a guy that’s trying to help anyone who cares to listen! \n\nHave a great weekend! 😊","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_246","now":{"img":"now_246","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"64.128","postDate":"14 Nov 26","last":"47.294","lastDate":"23 Des 26","chg":-26.25,"hi":"66.055","lo":"40.864","events":[],"offchart":[],"note":"MA 200 mingguan (~67.994) hilang setelah posting, sesuai syarat bearish."},"levels":[{"v":"67.994","label":"MA 200 mingguan ~67.994","role":"S"}]},{"num":"248","group":"more","title":"Bitcoin (Weekly) - Bitcoin menuju lebih rendah, indikator teknikal memberi sinyal merah","wib":"2026-11-12T22:55","wibLabel":"12 Nov 2026, 22:55 WIB","analisa":"Ia lelah terus memberi peringatan dan meminta pembaca menyimak: Bitcoin menuju lebih rendah. Indikator teknikal memberi sinyal merah yang jelas: DI- di atas DI+ (bearish), MACD mingguan berbalik turun dengan bear cross (bearish), penolakan di Ichimoku Cloud (bearish), dan formasi Expanded Flat (setup bearish textbook). Chart mingguan StockCharts menampilkan ADX, EMA 20, MA 50, Ichimoku, volume, dan MACD.","details":[["Data","BTC 71.334,45 (-4,58%), perubahan -3.421,44; ADX(14) 21,94, +DI 17,91, -DI 21,04; EMA(20) 76.129,04; MA(50) 75.120,23; Ichimoku 76.129,04 / 78.908,45; MACD(12,26,9) 972,91, 978,08, -5,18."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2120908406684893208","orig":"BITCOIN - WEEKLY \n\nI’m exhausted from issuing constant warnings, so please, listen carefully: Bitcoin is headed lower. The technical indicators are flashing clear red signals:\n\n*   DI- over DI+ (Bearish)\n*   Weekly MACD rolling over with Bear Cross (Bearish)\n*   Ichimoku Cloud rejection (Bearish)\n*   Expanded Flat formation (textbook bearish setup)\n\nIf you are tired of following \"up-only\" influencers who only offer false hope for engagment, do yourself a favor and subscribe to our free Key Report market newsletter. When you subscribe, you gain permanent access to this valuable intelligence at no cost. Simply click the link below and take 30 seconds to sign up—no credit card required.\n\n\n\nChart Source: 7th Key Financial","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_248","now":{"img":"now_248","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"71.343","postDate":"12 Nov 26","last":"47.294","lastDate":"23 Des 26","chg":-33.71,"hi":"71.429","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]},{"num":"251","group":"more","title":"Bitcoin (1M) - zoom candle engulfing bulanan Oktober","wib":"2026-11-03T02:53","wibLabel":"3 Nov 2026, 02:53 WIB","analisa":"Balasan lanjutan dari chart bulanan Bitcoin. Tampilan diperbesar: body candle di kanan menutupi candle di kiri, dan menurut definisi ini candle engulfing. Ia menambahkan garis putih kecil di atas candle kanan untuk memperjelas gambar. Catatan: seperti semua candle tunggal, pola ini harus dikonfirmasi. Chart memperlihatkan candle hijau September yang ditutupi candle merah besar Oktober.","details":[["Data","BTC 76.769,91 (-755,63, -0,97%); garis horizontal di sekitar 82.800 dan 78.500."]],"nilai":"sedang","nilaiRaw":"sedang","link":"https://x.com/JTheretohelp1/status/2117344391920857327","orig":"@biscrypto2 Zoomed in. The candle body on the right is covering the candle on the left. By definition this is an engulfing candle. I have overlaid a small white line on the top of the candle to the right to enhance the image. NOTE: They, like all single candles, must be confirmed. Hope this","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"masih berjalan","img":"orig_251","now":{"img":"now_251","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"77.345","postDate":"3 Nov 26","last":"47.294","lastDate":"23 Des 26","chg":-38.85,"hi":"81.080","lo":"40.864","events":[],"offchart":[],"note":"MA 20 bulanan (~83-87K), batas kendali bulls, belum ditembus ke atas."},"levels":[{"v":"83.000","label":"MA 20 bulanan ~83-87K","role":"R"}]},{"num":"252","group":"more","title":"Bitcoin (Monthly) - bearish engulfing bulanan setelah dua kali tertolak di MA 20 bulanan","wib":"2026-11-03T01:01","wibLabel":"3 Nov 2026, 01:01 WIB","analisa":"Chart \"Sesame Street simple\" terakhir untuk memperjelas. Bitcoin tidak hanya turun dari gelombang C penutup pada pola expanded flat yang mereka antisipasi, tetapi juga ditutup pada 31 Oktober dengan candle bearish engulfing bulanan setelah dua kali tertolak di MA 20 bulanan. Hanya kenaikan di atas MA 20 bulanan yang akan mengembalikan kendali ke bulls. Siapa pun di X yang menyerukan harga lebih tinggi dianggap tidak memahami analisa teknikal atau lebih mementingkan engagement. Chart menandai dua penolakan (X) di MONTHLY 20MA, kotak \"Bearish Engulfing Candle\", dan inset penjelasan Bearish/Bullish Engulfing Pattern.","details":[["Data","BTC 76.973,67 (-551,87, -0,71%); MONTHLY 20MA; penutupan 31 Oktober dengan bearish engulfing bulanan."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2117316181895819604","orig":"BITCOIN - Monthly\n\nWhile I have made every effort to assist those on X, I would like to provide one final, \"Sesame Street simple\" chart for further clarity. \n\nRegarding Bitcoin, not only has it dropped from the terminating C-Wave on the Expanded flat pattern we anticipated, but it also closed on October 31st with a monthly bearish engulfing candlestick following a double rejection of the monthly 20MA. \n\nOnly a move above the monthly 20MA will return control to the bulls. \n\nAnyone on X clamoring for higher prices either lacks an understanding of technical analysis or is prioritizing engagement over providing an objective market assessment.\n\nI hope this provides clarity. Have a great day.\n\nSource: 7th Key Financial","asset":"BTC","tf":"Bulanan","bias":"Bearish","status":"masih berjalan","img":"orig_252","now":{"img":"now_252","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"77.345","postDate":"3 Nov 26","last":"47.294","lastDate":"23 Des 26","chg":-38.85,"hi":"81.080","lo":"40.864","events":[],"offchart":[],"note":"MA 20 bulanan (~83-87K), batas kendali bulls, belum ditembus ke atas."},"levels":[{"v":"83.000","label":"MA 20 bulanan ~83-87K","role":"R"}]},{"num":"253","group":"more","title":"Bitcoin (1D) - expanded flat, menuju lebih rendah","wib":"2026-10-31T02:34","wibLabel":"31 Okt 2026, 02:34 WIB","analisa":"Balasan kepada Blockchain Backer. Ia menyapa dengan ramah lalu menyatakan ini expanded flat dan akan menuju lebih rendah. Chart berjudul \"Potential Expanded Flat - Bitcoin\" menampilkan gelombang 1-2-3 / A-B-C, kotak \"Potential target price for an Expanded Flat in white box\", level \"Level to gain to enter a new Bull Market\" di 1,618, \"Jan 2026 High\", dan inset skema expanded flat dalam downtrend dengan \"new bottom\".","details":[["Data","BTC 82.177,93 (-2,03%); Jan 2026 High; Level to gain to enter a new Bull Market 1,618 = Under January High (97.303,11); Fibonacci 1,382 (90.154,31), 1,236 (86.011,50), 1 (79.733,66), 0,786 (74.157,16), 0,618 (69.776,80), 0,5 (66.701,03), 0,382 (63.625,26), 0,236 (60.549,49), 0 (57.756,59)."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2116252342567809401","orig":"@BCBacker Blockchain Backer. Missed you while I was on sabbatical. It’s an expanded flat, going lower, my friend! Hang tough and keep up the YouTube love. 💗 \n\nHeeeeeeeey. What’s goin on everybody! \n\nAnyways, have a great weekend! I’ll grab you one day to do a live podcast one of these","asset":"BTC","tf":"Harian","bias":"Bearish","status":"kena target","img":"orig_253","now":{"img":"now_253","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"77.435","postDate":"31 Okt 26","last":"47.294","lastDate":"23 Des 26","chg":-38.92,"hi":"81.080","lo":"40.864","events":[],"offchart":[],"note":"Level Fib 0 (57.757), batas bawah expanded flat, sudah ditembus ke bawah setelah posting."},"levels":[{"v":"57.756","label":"Fib 0 57.757","role":"S"}]},{"num":"256","group":"more","title":"Bitcoin (4-Hour) - divergensi bullish RSI di timeframe rendah tidak menyelamatkan dari lower low","wib":"2026-10-25T23:55","wibLabel":"25 Okt 2026, 23:55 WIB","analisa":"Chart sebelum ia log off. Bitcoin memang punya divergensi bullish RSI di timeframe rendah. Apakah itu menyelamatkannya dari lower low? Tidak. Apakah itu membuat moon boy terus posting? Ya. Secara teknikal: di atas 87K = bullish, di bawah $74K = bearish, di antaranya chop. Chart yang dilampirkan menampilkan candle dengan Bollinger Bands, RSI, dan MACD.","details":[["Data","BTC 80.509,38 (-0,02%) pada chart; level teks: di atas 87K bullish, di bawah $74K bearish, di antaranya chop. Posting menyebut 4-Hour, tampilan chart menunjukkan pengaturan 1 hour."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2114400486958743764","orig":"Bitcoin - 4-Hour\n\nAs for a chart before I log off, Bitcoin does has some LTF bullish Div on the RSI. 📈 \n\nWill it save it from lower lows? No\n\nWill it keep moon boys posting? Yes\n\nTechnically speaking:\n\n• Over 87K = 🐂 \n• Under $74K = 🐻 \n• In between, chop 🔪 \n\nHave a","asset":"BTC","tf":"Lainnya","bias":"Netral","status":"kena target","img":"orig_256","now":{"img":"now_256","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"80.024","postDate":"25 Okt 26","last":"47.294","lastDate":"23 Des 26","chg":-40.9,"hi":"81.890","lo":"40.864","events":[],"offchart":[],"note":"Level $74K (di bawahnya bearish) sudah ditembus ke bawah setelah posting."},"levels":[{"v":"87.000","label":"Level 87K","role":"R"},{"v":"74.000","label":"Level 74K","role":"S"}]},{"num":"257","group":"more","title":"Bitcoin (Weekly) - update akhir pekan: tertolak di Ichimoku Cloud, hanya bullish di atas 87K","wib":"2026-10-24T23:09","wibLabel":"24 Okt 2026, 23:09 WIB","analisa":"Update akhir pekan Bitcoin mingguan. Ia merangkum: Bitcoin tertolak dari Ichimoku Cloud; RSI mingguan berbalik turun; DI+ di bawah ADX (panel atas, bearish); harga kembali di bawah MA 50 (tidak ditampilkan); histogram divergen turun (bearish); MACD mendatar (netral). Level yang dipantau: hanya bullish di atas 87K, sangat bearish di bawah 74K. Sisanya adalah imbauan agar berhati-hati memilih akun yang diikuti di media sosial. Chart mingguan menampilkan ADX, Ichimoku Cloud dengan garis merah penolakan, MACD, dan RSI dengan garis tren naik merah.","details":[["Data","BTC 79.554,70; ADX(14) 26,04, +DI 22,11, -DI 15,08; Ichimoku 76.842,30 / 87.067,63; RSI(14) 53,91; MACD 2.252,94, 490,08, 1.762,86; level teks 87K dan 74K."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/2114026423383920679","orig":"Bitcoin - Weekly (weekend update) \n\n•  Bitcoin rejecting off Ichimoku Cloud\n• Weekly RSI rolling over\n• Di+ below ADX (top panel, bearish) \n• Price back under 50MA (not shown)\n• Histogram diverging lower (Bearish)\n• MACD flattening (neutral) \n\nLevels to watch: \n\n• Only Bullish > 87K\n• Very Bearish < 74K \n\nBefore I get back to my family and weekend, I want to leave any and all here with a word of caution regarding who you follow on X or any other social media app. \n——————————————————\n👇 \nFirst, Thank you for your follow. For the weekend, I wanted to share a brief word of caution regarding the social media accounts you choose to follow for market insights, especially ones that have a bias to only focusing on the  cryptocurrency market (especially since this is the easiest market to solicit paid  services to most inexperienced traders looking for “quick riches”).\n\nMuch of the financial content on social platforms is misleading. Many individuals posting about markets lack professional, technical, or macroeconomic experience, often simply reposting and copying content to appear knowledgeable.\n\nTo help you identify reliable sources, here are a few key things to keep in mind:\n\n1.  Monetization Intent: Be cautious of accounts with something to sell. While I have a private community (closed to new members) I do not sell services, use paywalls, or monetize content; all of my market commentary is shared freely on X.\n\n2.  Unverified Claims: Be aware that many profit-and-loss statements posted online are unverified, edited, or exaggerated.\n\n3.  Focus on Material Items: Posts featuring luxury items (e.g., cars, jewelry) are designed to attract attention rather than provide substantive insight. It’s not market analysis it’s just marketing cloaked in a narrative meant to lure you into their web to open your wallet. \n\n4.  Track Record: Before relying on an individual's analysis, review their historical track record, verify past calls, and check whether they routinely delete posts.\n\nI offer this guidance as a helpful precaution, as it is concerning to see individuals lose hard earned money to less than professional sources that tend to be “up only”.\n\nWe all love a bull market! Even me, but if the ones you follow have only posts that elude to riches and use “stay poor” comments, it’s a major red flag 🚩 \n\nAdditionally, and speaking of FREE, you can sign up for our complimentary \"Key Report,\" which provides a high-level overview of the markets. It takes 30 seconds to register and requires no payment information. \n\n\n\nBitcoin, Weekly","asset":"BTC","tf":"Mingguan","bias":"Bearish","status":"kena target","img":"orig_257","now":{"img":"now_257","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"80.791","postDate":"24 Okt 26","last":"47.294","lastDate":"23 Des 26","chg":-41.46,"hi":"81.890","lo":"40.864","events":[],"offchart":[],"note":"Level 74K (di bawahnya sangat bearish) sudah ditembus ke bawah setelah posting."},"levels":[{"v":"87.000","label":"Level 87K","role":"R"},{"v":"74.000","label":"Level 74K","role":"S"}]},{"num":"260","group":"more","title":"Bitcoin (1D) - skema distribusi Wyckoff, UTAD pada 5/6 Oktober","wib":"2025-10-22T06:45","wibLabel":"22 Okt 2025, 06:45 WIB","analisa":"\"Food for thought\" tentang Bitcoin. Chart harian menampilkan skema distribusi Wyckoff: akumulasi/markup lalu Phase A-E distribusi, dengan label PS, BC, AR, ST, SOW in Phase B, UTAD Test, LPSY, resistance lines, dan support lines. UTAD ditandai pada 5/6 Oktober di sekitar 134/135K, lalu harga jatuh tajam (SOW) di bawah support, dengan proyeksi turun ke Phase E menjelang 01 Dec 25. Ada inset skema distribusi Wyckoff.","details":[["Data","UTAD 5/6 Okt di sekitar 134/135K; SOW in Phase B; resistance lines dan support lines; proyeksi ke 01 Dec 25."]],"nilai":"tinggi","nilaiRaw":"tinggi","link":"https://x.com/JTheretohelp1/status/1980782625322111295","orig":"Food for thought \n\nBitcoin…","asset":"BTC","tf":"Harian","bias":"Bearish","status":"tidak bisa dinilai","img":"orig_260","now":{"img":"now_260","label":"BTC/USD (Yahoo Finance; candle intraday dari Yahoo 1 jam)","postClose":"107.689","postDate":"22 Okt 25","last":"47.294","lastDate":"23 Des 26","chg":-56.08,"hi":"116.273","lo":"40.864","events":[],"offchart":[],"note":"Postingan tidak menyebut target atau invalidasi berupa angka."},"levels":[]}];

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
    <Page title="Bitcoin bagian 3 | @JTheretohelp1" summary="Chart Bitcoin tambahan dari @JTheretohelp1 (postingan 135–263), lengkap dengan chart asli, chart versi harga sekarang, level kunci, status, dan link postingannya." width="wide">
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
            <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600, letterSpacing: 0.4 }}>POSTINGAN TAMBAHAN 135–263 · OKT 2025 – DES 2026</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, lineHeight: 1.2 }}>@JTheretohelp1 · Bitcoin (bagian 3: postingan tambahan)</div>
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
