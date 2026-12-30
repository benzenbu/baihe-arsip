export function Footer() {
  return (
    <footer className="kaki">
      <div className="kaki-dalam">
        <div className="kaki-kisi">
          <section>
            <h2>Tentang Pustaka</h2>
            <p>
              Arsip Baihe menyimpan 251 halaman dalam 12 koleksi: komik, dasbor chart, katalog
              manga, novel, dan daftar isi. Rak di beranda tertutup sampai diketuk.
            </p>
            <span className="kaki-bahasa">Bahasa Indonesia</span>
          </section>
          <section>
            <h2>Situs Kita</h2>
            <ul>
              <li>
                <a href="https://benzenbu.github.io/baihe-book/">Pustaka Baihe</a>
              </li>
              <li>
                <a href="https://benzenbu.github.io/baihe-arsip/">Arsip Baihe</a>
              </li>
              <li>
                <a href="https://benzenbu.github.io/baihe-bingo/">Baihe Bingo</a>
              </li>
              <li>
                <a href="https://www.52shuku.net/gl/">52shuku.net (GL)</a>
              </li>
            </ul>
          </section>
        </div>
        <div className="kaki-bawah">
          <p>Arsip pribadi · tidak diindeks mesin pencari</p>
        </div>
      </div>
    </footer>
  );
}
