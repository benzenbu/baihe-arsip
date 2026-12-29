export function Header({ home }: { home?: boolean }) {
  const href = home ? "./index.html" : "../index.html";
  return (
    <header className="bilah">
      <a className="merek" href={href}>
        <span className="merek-tanda" aria-hidden="true">
          Ab
        </span>
        <span className="merek-teks">
          <b>Arsip Baihe</b>
          <span>Katalog arsip pribadi</span>
        </span>
      </a>
      {home ? (
        <span className="bilah-ket">12 koleksi</span>
      ) : (
        <a className="bilah-pulang" href={href}>
          Beranda
        </a>
      )}
    </header>
  );
}
