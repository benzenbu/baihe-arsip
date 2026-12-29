import { useMemo, useState } from "react";
import catalog from "./catalog.json";
import { mount } from "./mount";

type PageLink = { title: string; detail: string; href: string };
type Shelf = { key: string; name: string; count: number; pages: PageLink[] };
type Motif = "komik" | "chart" | "buku" | "daftar";

type Identitas = {
  group: string;
  badge: string;
  accent: string;
  blurb: string;
  motif: Motif;
  thumbs: string[];
  crop?: string;
};

const IDENTITAS: Record<string, Identitas> = {
  lyy: {
    group: "Komik",
    badge: "✎",
    accent: "#B8A378",
    blurb: "Sampul dan 20 chapter komik @Lyytoaoitori, 2018–2026.",
    motif: "komik",
    thumbs: [
      "assets/5e7917bdca6492a1a19546b2.webp",
      "assets/fbfc9eec501e7e54fa005da5.webp",
      "assets/a534da994aaafd977a300659.webp",
    ],
    crop: "18% 3%",
  },
  xinzoruo: {
    group: "Komik",
    badge: "♥",
    accent: "#6B8E9B",
    blurb: "Sampul dan 38 chapter komik @xinzoruo, 2022–2026.",
    motif: "komik",
    thumbs: [
      "assets/f19c265172824a41b48b5853.webp",
      "assets/90a77878ac80c3e86525e0e4.webp",
      "assets/1640cb9a3e7ec19c67faa2ff.webp",
    ],
    crop: "20% 2%",
  },
  dash: {
    group: "Trading & Chart",
    badge: "▤",
    accent: "#49A37F",
    blurb: "23 dasbor chart @JTheretohelp1, termasuk pola Gartley.",
    motif: "chart",
    thumbs: [
      "assets/1bc4d3892637b6ee6077cf93.jpg",
      "assets/f21d18081c29d4f3b7cb7d2a.webp",
      "assets/b23f2c89281b22f0a8d54295.webp",
    ],
    crop: "12% 8%",
  },
  salin: {
    group: "Trading & Chart",
    badge: "⧉",
    accent: "#6B8E9B",
    blurb: "19 halaman salin-tempel chart dan catatan @JTheretohelp1.",
    motif: "chart",
    thumbs: ["assets/a593521029ba4ba0c698133c.webp"],
    crop: "20% 10%",
  },
  f15: {
    group: "Trading & Chart",
    badge: "▥",
    accent: "#B8A378",
    blurb: "Beranda dan 4 rak buku investasi serta trading f15library.",
    motif: "buku",
    thumbs: [
      "assets/b14131af22ec8af7b552d635.webp",
      "assets/10c408b02ab14da030ae586c.webp",
      "assets/6a99f25f4311a6ef7ccc1bb3.webp",
    ],
  },
  mangago: {
    group: "Manga & Buku",
    badge: "▣",
    accent: "#49A37F",
    blurb: "Katalog Mangago, 4 season dan 32 rak, dengan sampul asli.",
    motif: "buku",
    thumbs: [
      "assets/f19b500b83799cca2ceca070.webp",
      "assets/2b0f354b1180906d7be2ec50.webp",
      "assets/a123baca1db459ae2f5af28c.webp",
    ],
  },
  dynasty: {
    group: "Manga & Buku",
    badge: "▦",
    accent: "#6B8E9B",
    blurb: "Katalog Dynasty Scans, 8 season dan 81 rak.",
    motif: "buku",
    thumbs: [
      "assets/c65f137a7c1adfb11197f6e8.webp",
      "assets/3309614e0dfbd1b8cda09dde.webp",
      "assets/ac3fda43e3f1f6201b81557e.webp",
    ],
  },
  vnyuri: {
    group: "Manga & Buku",
    badge: "◈",
    accent: "#B8A378",
    blurb: "Visual novel yuri Jepang dari VNDB, beranda dan 3 rak.",
    motif: "buku",
    thumbs: [
      "assets/b2db8c1473b8dfea94be387c.webp",
      "assets/9069e942cf8b4b72448fcc7b.webp",
      "assets/a308f9721d32a1a43f5cc9ef.webp",
    ],
  },
  bukupop: {
    group: "Manga & Buku",
    badge: "▤",
    accent: "#49A37F",
    blurb: "Buku populer dalam 6 rak genre, dengan sampul asli.",
    motif: "buku",
    thumbs: [
      "assets/caaa4ee0e5d2c06c4fd6d3f0.webp",
      "assets/f2c993efddae6e2fffd3f4a0.webp",
      "assets/9faf0ae424db1167c6f567b7.webp",
    ],
  },
  baihepop: {
    group: "Manga & Buku",
    badge: "❀",
    accent: "#6B8E9B",
    blurb: "696 novel baihe populer, beranda dan 3 rak.",
    motif: "buku",
    thumbs: [
      "assets/ed5bc35983bb4f9a9e561da8.webp",
      "assets/b3d1ebd608a0949e372ad1e1.webp",
      "assets/08a2e41f61383a9ab42b68aa.webp",
    ],
  },
  jwqs: {
    group: "Lainnya",
    badge: "☰",
    accent: "#6B8E9B",
    blurb: "Daftar isi novel JWQS, chapter 1–307, tertaut ke dokumen baca.",
    motif: "daftar",
    thumbs: [],
  },
  indeks: {
    group: "Lainnya",
    badge: "※",
    accent: "#B8A378",
    blurb: "Indeks arsip lama, termasuk koleksi yang belum dipindah ke situs ini.",
    motif: "daftar",
    thumbs: [],
  },
};

const GROUP_ORDER = ["Komik", "Trading & Chart", "Manga & Buku", "Lainnya"];

function Home() {
  const [q, setQ] = useState("");
  const shelves = catalog.shelves as Shelf[];
  const query = q.trim().toLowerCase();
  const results = useMemo(() => {
    if (!query) return [];
    const hits: { shelf: string; page: PageLink }[] = [];
    for (const shelf of shelves) {
      for (const page of shelf.pages) {
        const hay = (shelf.name + " " + page.title + " " + page.detail).toLowerCase();
        if (hay.includes(query)) hits.push({ shelf: shelf.name, page });
      }
    }
    return hits;
  }, [query, shelves]);

  const grouped = GROUP_ORDER.map((group) => ({
    group,
    shelves: shelves.filter((shelf) => IDENTITAS[shelf.key]?.group === group),
  }));

  return (
    <main className="beranda" id="isi">
      <section className="hero">
        <p className="kicker">Katalog arsip pribadi</p>
        <h1>Arsip Baihe</h1>
        <p className="lead">
          Dua belas koleksi dalam satu rak. Setiap kartu tertutup saat halaman dibuka, lalu terbuka
          jika diketuk.
        </p>
        <div className="statistik">
          <span>
            <b>251</b> halaman
          </span>
          <span>
            <b>12</b> koleksi
          </span>
        </div>
      </section>

      <section className="alat">
        <label className="cari-label" htmlFor="cari-arsip">
          Cari halaman
        </label>
        <input
          id="cari-arsip"
          className="cari-kotak"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari judul, koleksi, atau keterangan"
          autoComplete="off"
        />
        {query ? (
          <div className="hasil-cari" role="region" aria-label="Hasil pencarian">
            {results.length ? (
              results.map((hit) => (
                <a key={hit.page.href} href={hit.page.href}>
                  <b>{hit.page.title}</b>
                  <small>
                    {hit.shelf}
                    {hit.page.detail ? " · " + hit.page.detail : ""}
                  </small>
                </a>
              ))
            ) : (
              <div className="kosong">Tidak ada halaman yang cocok.</div>
            )}
          </div>
        ) : null}
      </section>

      {grouped.map(({ group, shelves: items }) => (
        <section className="kelompok" key={group}>
          <h2 className="kelompok-judul">{group}</h2>
          {items.map((shelf) => {
            const id = IDENTITAS[shelf.key];
            return (
              <details className={"rak motif-" + (id?.motif ?? "daftar")} key={shelf.key}>
                <summary>
                  <span className="rak-lencana" style={{ background: id?.accent ?? "#49A37F" }} aria-hidden="true">
                    {id?.badge ?? "•"}
                  </span>
                  <span className="rak-teks">
                    <b>{shelf.name}</b>
                    <small>{id?.blurb ?? shelf.count + " halaman"}</small>
                    <em>{shelf.count} halaman</em>
                  </span>
                  {id?.thumbs.length ? (
                    <span className="rak-cuplik" aria-hidden="true">
                      {id.thumbs.map((src) => (
                        <img
                          key={src}
                          src={src}
                          alt=""
                          loading="lazy"
                          style={id.crop ? { objectPosition: id.crop } : undefined}
                        />
                      ))}
                    </span>
                  ) : null}
                  <span className="rak-panah" aria-hidden="true">
                    ▾
                  </span>
                </summary>
                <div className="rak-isi">
                  {shelf.pages.map((page) => (
                    <a key={page.href} href={page.href}>
                      <b>{page.title}</b>
                      {page.detail ? <small>{page.detail}</small> : null}
                    </a>
                  ))}
                </div>
              </details>
            );
          })}
        </section>
      ))}
    </main>
  );
}

mount(Home, { home: true });
