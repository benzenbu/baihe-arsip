import { Page, Section, Text, Metrics, Grid, Segmented, Select, Bars, Table, Rows, Quote, Callout, LinkCards, useState } from "grok/canvas";

// Semua angka diambil apa adanya dari grafik yang dilampirkan pada postingan X dan balasan penulisnya.
const FIB_UTAMA = [
  { ratio: "1", price: 126143.11 },
  { ratio: "0,786", price: 111463.44 },
  { ratio: "0,618", price: 99939.22 },
  { ratio: "0,5", price: 91844.83 },
  { ratio: "0,382", price: 83750.43 },
  { ratio: "0,236", price: 73735.33 },
  { ratio: "0", price: 57546.54 },
];

const UTAMA = { open: 74719.9, high: 75505.62, low: 73667.38, close: 75105.66, change: 387.91, changePct: 0.52 };

const RASIO_POLA = [
  { rasio: "0,632", posisi: "Di dalam segitiga besar X–A–B, pada sisi dari titik X" },
  { rasio: "0,78", posisi: "Garis putus-putus dari titik X menuju ke kanan bawah" },
  { rasio: "0,38", posisi: "Di dekat titik C, pada garis dari titik A" },
  { rasio: "1,615", posisi: "Pada kaki turun dari titik C ke titik D" },
];

const ATURAN_INSET = [
  { bagian: "Titik 3 terhadap kaki 1–2", aturan: "0,382 atau 0,886" },
  { bagian: "Titik 4 terhadap kaki 2–3", aturan: "1,272 atau 1,618" },
  { bagian: "Titik 4 terhadap gerakan awal (0 ke 1)", aturan: "0,786" },
];

const KLAIM = [
  { title: "Memanggil puncak tepat Bitcoin", detail: "Disebut juga sebagai “calling the exact top in 2025”." },
  { title: "Keuntungan 500% dari short MSTR melalui MSTZ" },
  { title: "Untung dari posisi long Expanded Flat" },
  { title: "Untung dari short gelombang C di 87K" },
  { title: "Keuntungan 25% dari long di dasar Pola Gartley" },
];

const FIB_BALASAN_KIRI = [
  { ratio: "0", price: 51107.4 },
  { ratio: "0,236", price: 48184.9 },
  { ratio: "0,382", price: 46867.6 },
  { ratio: "0,5", price: 45630.5 },
  { ratio: "0,618", price: 44426.0 },
  { ratio: "0,786", price: 42765.8 },
  { ratio: "1", price: 40740.5 },
];

const FIB_BALASAN_KANAN = [
  { ratio: "0,786", price: 50737.6 },
  { ratio: "0,618", price: 49009.6 },
  { ratio: "0,5", price: 47795.9 },
  { ratio: "0,382", price: 46582.2 },
  { ratio: "0,236", price: 45368.5 },
  { ratio: "0", price: 42653.2 },
];

const BALASAN = { open: 42796.3, high: 42851.3, low: 42635.5, close: 42774.4, change: -21.9, changePct: -0.05 };

const PENGUKURAN = [
  { label: "Pengukuran ke kiri (dari puncak sebelumnya)", nilai: "10.391,2 (25,51%) 103.912" },
  { label: "Pengukuran ke titik (C)", nilai: "10.332,4 (24,24%) 103.324" },
];

const nf = (n: number, d = 2) => n.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (n: number) => "$" + nf(n);
const pct = (n: number) => (n > 0 ? "+" : n < 0 ? "−" : "") + nf(Math.abs(n)) + "%";

type FibRow = { ratio: string; price: number };

function levelTable(rows: FibRow[], close: number, emphasisIndex?: number) {
  return (
    <Table
      columns={["Level Fib", "Harga", "Selisih dari penutupan", "Selisih (%)"]}
      rows={rows.map((r) => {
        const diff = r.price - close;
        return [r.ratio, usd(r.price), (diff > 0 ? "+" : diff < 0 ? "−" : "") + usd(Math.abs(diff)), pct((diff / close) * 100)];
      })}
      emphasis={emphasisIndex}
      align={["start", "end", "end", "end"]}
    />
  );
}

export default function App() {
  const [view, setView] = useState<"utama" | "balasan">("utama");
  const [level, setLevel] = useState<string>("0,382");
  const [sisi, setSisi] = useState<"kiri" | "kanan">("kanan");

  const picked = FIB_UTAMA.find((r) => r.ratio === level) ?? FIB_UTAMA[0];
  const pickedDiff = picked.price - UTAMA.close;
  const sisiRows = sisi === "kiri" ? FIB_BALASAN_KIRI : FIB_BALASAN_KANAN;

  return (
    <Page
      title="Dashboard Bitcoin: Pola Gartley"
      summary="Level Fibonacci, rasio pola, dan klaim dari postingan “Bitcoin Update” @JTheretohelp1 beserta grafik “Gartley Pattern Target Receipt” yang dilampirkannya."
      width="wide"
      sources={["https://x.com/JTheretohelp1/status/2134322212559520126"]}
    >
      <Section heading="Ringkasan">
        <Text>
          Postingan @JTheretohelp1 (19 Desember 2026, 23.17 WIB) melampirkan grafik BTCUSD kerangka 3 hari berskala logaritmik dari TradingView (dibuat 9 November 2026). Grafik itu menandai pola X–A–B–C–D dari dasar bear market 2022, lengkap dengan level retracement Fibonacci. Saat grafik dibuat, Bitcoin ditutup di {usd(UTAMA.close)}. Di kolom balasan, penulis menyebut akan mengambil posisi short begitu “target high” tercapai, dan menjawab “Yes” ketika ditanya apakah BTC akan mencapai 55–58 ribu.
        </Text>
        <Metrics
          metrics={[
            { value: usd(UTAMA.close), label: "Penutupan BTC di grafik utama", detail: "Kerangka 3 hari, 9 Nov 2026" },
            { value: usd(126143.11), label: "Level Fib 1 di grafik utama" },
            { value: usd(57546.54), label: "Level Fib 0 di grafik utama" },
            { value: usd(BALASAN.close), label: "Penutupan BTC di grafik balasan", detail: "Kerangka 1 jam, 16 Des 2026" },
          ]}
        />
      </Section>

      <Section
        heading="Level harga"
        caption="Pilih grafik untuk melihat level Fibonacci yang tertulis di dalamnya."
        actions={
          <Segmented
            value={view}
            onChange={(v: "utama" | "balasan") => setView(v)}
            options={[
              { value: "utama", label: "Grafik utama (3 hari)" },
              { value: "balasan", label: "Grafik balasan (1 jam)" },
            ]}
          />
        }
      >
        {view === "utama" ? (
          <Grid columns={2}>
            <Bars
              bars={FIB_UTAMA.map((r) => ({ label: "Fib " + r.ratio, value: r.price, display: usd(r.price) }))}
            />
            <Table
              columns={["Data grafik utama", "Nilai"]}
              rows={[
                ["Pembukaan", usd(UTAMA.open)],
                ["Tertinggi", usd(UTAMA.high)],
                ["Terendah", usd(UTAMA.low)],
                ["Penutupan", usd(UTAMA.close)],
                ["Perubahan", "+" + nf(UTAMA.change) + " (+" + nf(UTAMA.changePct) + "%)"],
              ]}
              emphasis={3}
              align={["start", "end"]}
            />
          </Grid>
        ) : (
          <Grid columns={2}>
            <Bars bars={sisiRows.map((r) => ({ label: "Fib " + r.ratio, value: r.price, display: usd(r.price) }))} />
            <Table
              columns={["Data grafik balasan", "Nilai"]}
              rows={[
                ["Pembukaan", usd(BALASAN.open)],
                ["Tertinggi", usd(BALASAN.high)],
                ["Terendah", usd(BALASAN.low)],
                ["Penutupan", usd(BALASAN.close)],
                ["Perubahan", "−" + nf(Math.abs(BALASAN.change)) + " (" + pct(BALASAN.changePct) + ")"],
              ]}
              emphasis={3}
              align={["start", "end"]}
            />
          </Grid>
        )}
      </Section>

      {view === "utama" ? (
        <Section heading="Jarak tiap level Fib dari harga penutupan" caption={"Dibandingkan dengan penutupan " + usd(UTAMA.close) + " di grafik utama. Pilih satu level untuk melihat rinciannya."}>
          <Select
            label="Level Fibonacci"
            value={level}
            onChange={(v: string) => setLevel(v)}
            options={FIB_UTAMA.map((r) => ({ value: r.ratio, label: "Fib " + r.ratio + " · " + usd(r.price) }))}
          />
          <Text>
            Level Fib {picked.ratio} berada di {usd(picked.price)}, yaitu {usd(Math.abs(pickedDiff))} {pickedDiff >= 0 ? "di atas" : "di bawah"} harga penutupan ({pct((pickedDiff / UTAMA.close) * 100)}).
          </Text>
          {levelTable(FIB_UTAMA, UTAMA.close, FIB_UTAMA.findIndex((r) => r.ratio === level))}
        </Section>
      ) : (
        <Section
          heading="Dua set Fibonacci di grafik balasan"
          caption={"Grafik balasan penulis punya level Fibonacci di sisi kiri dan di sisi kanan. Selisih dihitung dari penutupan " + usd(BALASAN.close) + "."}
          actions={
            <Segmented
              value={sisi}
              onChange={(v: "kiri" | "kanan") => setSisi(v)}
              options={[
                { value: "kiri", label: "Fib sisi kiri" },
                { value: "kanan", label: "Fib sisi kanan" },
              ]}
            />
          }
        >
          {levelTable(sisiRows, BALASAN.close)}
          <Table
            columns={["Label pengukuran di grafik balasan", "Tertulis"]}
            rows={PENGUKURAN.map((p) => [p.label, p.nilai])}
          />
          <Text>Penulis menulis bahwa ini “target utama pertama” yang ia tunggu, dan merujuk pada salah satu pengukuran Fibonacci di sisi kanan grafik.</Text>
        </Section>
      )}

      <Section heading="Rasio yang tertulis pada pola">
        <Grid columns={2}>
          <Table
            columns={["Rasio di grafik utama", "Letak label"]}
            rows={RASIO_POLA.map((r) => [r.rasio, r.posisi])}
          />
          <Table
            columns={["Diagram acuan Pola Gartley", "Aturan rasio"]}
            rows={ATURAN_INSET.map((r) => [r.bagian, r.aturan])}
          />
        </Grid>
      </Section>

      <Section heading="Klaim rekam jejak penulis" caption="Daftar ini adalah klaim penulis sendiri di postingan, bukan hasil yang diverifikasi di dashboard ini.">
        <Rows rows={KLAIM} />
        <Text>Penulis menambahkan bahwa daftar ini belum mencakup panggilan puncak dan dasar di saham semikonduktor, perak, Kospi, dolar AS, sektor transportasi, S&P 500, DJIA, dan beberapa pasangan mata uang.</Text>
      </Section>

      <Section heading="Pandangan dari postingan dan balasan">
        <Quote cite="Postingan yang dikutip, 10 Desember 2026">
          Once the retail crowd is fully lured in and convinced that "the low" is in, the culling will begin.
        </Quote>
        <Text>Artinya: begitu investor ritel benar-benar masuk dan yakin bahwa “dasar” sudah terbentuk, pembantaian akan dimulai. Di postingan yang sama, penulis menyatakan Bitcoin tidak akan jatuh di titik itu dan masih bisa naik lebih jauh dari dasar target Gartley.</Text>
        <Rows
          rows={[
            { title: "Akan short saat target tinggi tercapai", detail: "Balasan penulis: “Just know I’m going short when the target high is achieved.”", meta: "19 Des 2026, 23.25 WIB" },
            { title: "BTC menuju 55–58 ribu?", detail: "Seorang pembaca bertanya apakah BTC akan mencapai 55–58 ribu dalam beberapa minggu atau bulan; penulis menjawab “Yes.”", meta: "19 Des 2026" },
            { title: "Aset berisiko turun hingga 2027", detail: "Penulis: “I’m in the camp that all risk assets fall into 2027.”", meta: "20 Des 2026, 05.40 WIB" },
            { title: "Platform ditutup sampai 31 Maret", detail: "Penulis menyebut platformnya tetap privat dan tertutup sampai 31 Maret, serta akan mengurangi aktivitas di media sosial menjelang 2027.", meta: "Postingan utama" },
          ]}
        />
        <Callout tone="info" lead="Catatan.">
          Semua angka dan pandangan di halaman ini berasal dari penulis postingan dan bersifat analisis teknikal pribadi, bukan saran investasi.
        </Callout>
      </Section>

      <Section heading="Sumber">
        <LinkCards
          links={[
            { title: "Bitcoin Update — postingan utama", site: "x.com", date: "19 Des 2026", href: "https://x.com/JTheretohelp1/status/2134322212559520126" },
            { title: "Postingan yang dikutip tentang dasar target Gartley", site: "x.com", date: "10 Des 2026", href: "https://x.com/JTheretohelp1/status/2131032937818693740" },
          ]}
        />
      </Section>
    </Page>
  );
}
