import { useMemo, useState } from "react";
import catalog from "./catalog.json";
import { mount } from "./mount";

type PageLink = { title: string; detail: string; href: string };
type Shelf = { key: string; name: string; count: number; pages: PageLink[] };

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

  return (
    <main className="beranda">
      <h1>Arsip Baihe</h1>
      <p className="lead">
        Dua belas koleksi arsip. Setiap rak tertutup saat halaman dibuka, lalu terbuka jika diketuk.
      </p>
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
      {shelves.map((shelf) => (
        <details className="rak" key={shelf.key}>
          <summary>
            {shelf.name}
            <span className="rak-jumlah">{shelf.count} halaman</span>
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
      ))}
    </main>
  );
}

mount(Home, { home: true });
