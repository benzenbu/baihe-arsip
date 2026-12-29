import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync, cpSync } from "node:fs";
import { dirname, resolve, posix } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const exportCandidates = ["/tmp/baihe-export", resolve(root, "vendor-export")];
const exportDir = exportCandidates.find((dir) => existsSync(resolve(dir, "manifest.json")) && existsSync(resolve(dir, "sources")));
if (!exportDir) throw new Error("Paket ekspor tidak ditemukan");

const manifest = JSON.parse(readFileSync(resolve(exportDir, "manifest.json"), "utf8"));
const links = JSON.parse(readFileSync(resolve(exportDir, "links.json"), "utf8"));

const CANVAS_BASE = "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/";
const HOME_ID = "home";
const PUSTAKA_ID = "3b8395d6-50da-4136-a086-7f1c6a8e2fbc";
const INDEKS_ID = "0a6ed97f-fc7f-4f32-9a7f-97384c710f5a";

const SHELF_ORDER = [
  { key: "lyy", name: "Arsip komik @Lyytoaoitori" },
  { key: "xinzoruo", name: "Arsip komik @xinzoruo" },
  { key: "dash", name: "Dashboard chart @JTheretohelp1" },
  { key: "salin", name: "Arsip salin-tempel @JTheretohelp1" },
  { key: "baihepop", name: "Baihe Populer" },
  { key: "mangago", name: "Rak Manga Mangago" },
  { key: "dynasty", name: "Rak Manga Dynasty Scans" },
  { key: "vnyuri", name: "Visual Novel Yuri" },
  { key: "bukupop", name: "Buku Populer" },
  { key: "f15", name: "f15library" },
  { key: "jwqs", name: "Daftar Isi JWQS" },
  { key: "indeks", name: "Indeks" },
];

function sitePathFor(page) {
  if (page.section === "indeks") return "indeks/indeks.html";
  return `${page.section}/${page.slug}.html`;
}

function relHref(fromPath, toPath) {
  const fromDir = posix.dirname(fromPath);
  let rel = posix.relative(fromDir === "." ? "" : fromDir, toPath);
  if (!rel.startsWith(".")) rel = "./" + rel;
  return rel;
}

const pages = manifest.pages.map((page) => ({
  ...page,
  site_path: sitePathFor(page),
}));

const idToPath = {};
for (const page of pages) idToPath[page.id] = page.site_path;
idToPath[PUSTAKA_ID] = "index.html";

function rewriteSource(text, page) {
  let out = text;
  out = out.replaceAll("https://www.jjwxc.net", "https://m.jjwxc.net");
  out = out.replaceAll('target="_top"', 'target="_self"');
  out = out.replaceAll("target='_top'", "target='_self'");

  const urlRe = /https:\/\/cursor\.com\/canvas\/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4\/([0-9a-f-]{36})/g;
  out = out.replace(urlRe, (full, id) => {
    const target = idToPath[id];
    if (!target) return full;
    return relHref(page.site_path, target);
  });

  if (page.section === "indeks") {
    const pathEntries = Object.entries(idToPath)
      .map(([id, path]) => `  ${JSON.stringify(id)}: ${JSON.stringify(relHref(page.site_path, path))}`)
      .join(",\n");
    const mapBlock = `const PATHS: Record<string, string> = {\n${pathEntries}\n};\n\n`;
    if (!out.includes("const PATHS:")) {
      out = out.replace(
        'const B = "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/";',
        'const B = "https://cursor.com/canvas/store-0dddd5e8-1b30-4c23-9dfd-17a2681fd7b4/";\n' + mapBlock,
      );
    }
    out = out.replace(
      "const toLinks = (xs: [string, string, string][]) =>\n  xs.map(([title, id, site]) => ({ title, href: B + id, site }));",
      "const toLinks = (xs: [string, string, string][]) =>\n  xs.map(([title, id, site]) => ({ title, href: PATHS[id] ?? (B + id), site }));",
    );
    out = out.replace(
      'href: B + "3b8395d6-50da-4136-a086-7f1c6a8e2fbc"',
      'href: PATHS["3b8395d6-50da-4136-a086-7f1c6a8e2fbc"]',
    );
    if (!out.includes("Rak Istimewa JJWXC GL")) {
      out = out.replace(
        "      <Section heading=\"Rak Visual Novel Yuri Jepang (VNDB)\" caption=\"391 visual novel yuri Jepang dari VNDB, 3 rak\" collapsible defaultOpen={false}>\n        <LinkCards links={toLinks(vnyuri)} />\n      </Section>\n    </Page>",
        `      <Section heading="Rak Visual Novel Yuri Jepang (VNDB)" caption="391 visual novel yuri Jepang dari VNDB, 3 rak" collapsible defaultOpen={false}>
        <LinkCards links={toLinks(vnyuri)} />
      </Section>
      <Section heading="Rak Istimewa JJWXC GL" caption="Koleksi JJWXC di Pustaka Baihe, tautan seluler" collapsible defaultOpen={false}>
        <LinkCards links={[{ title: "Rak Istimewa: JJWXC GL", href: "https://benzenbu.github.io/baihe-book/istimewa.html", site: "9.372 novel GL JJWXC · situs seluler m.jjwxc.net" }]} />
      </Section>
    </Page>`,
      );
    }
  }

  if (page.section === "jwqs") {
    out = out.replace(
      "open={openAll || gi === 0 || hasLast}",
      "open={openAll}",
    );
  }

  return out;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const canvasSrc = resolve(root, "canvas-src");
if (exportDir) {
  rmSync(canvasSrc, { recursive: true, force: true });
}

for (const page of pages) {
  const dest = resolve(canvasSrc, page.section, `${page.slug}.canvas.tsx`);
  if (exportDir) {
    const original = readFileSync(resolve(exportDir, page.file), "utf8");
    const transformed = rewriteSource(original, page);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, transformed);
  } else if (!existsSync(dest)) {
    throw new Error("Sumber kanvas hilang: " + dest);
  }

  const htmlPath = resolve(root, page.site_path);
  mkdirSync(dirname(htmlPath), { recursive: true });
  const srcAttr = `../canvas-src/${page.section}/${page.slug}.canvas.tsx`;
  writeFileSync(
    htmlPath,
    `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <link rel="icon" href="data:," />
    <title>${escapeHtml(page.title)}</title>
  </head>
  <body data-src="${srcAttr}">
    <div id="root"></div>
    <script type="module" src="/src/boot.tsx"></script>
  </body>
</html>
`,
  );
}

const exportedKeys = new Set(SHELF_ORDER.map((s) => s.key));
const linksBySection = {};
for (const link of links.links) {
  if (!exportedKeys.has(link.section)) continue;
  (linksBySection[link.section] ||= []).push(link);
}

const shelves = SHELF_ORDER.map((shelf) => {
  const items = linksBySection[shelf.key] || [];
  return {
    key: shelf.key,
    name: shelf.name,
    count: items.length,
    pages: items.map((item) => {
      const path = idToPath[item.id] || (item.section === "indeks" ? "indeks/indeks.html" : null);
      return {
        title: item.title,
        detail: item.detail || "",
        href: path ? "./" + path : item.url,
      };
    }),
  };
});

mkdirSync(resolve(root, "src"), { recursive: true });
mkdirSync(resolve(root, "data"), { recursive: true });
writeFileSync(resolve(root, "src/catalog.json"), JSON.stringify({ shelves }, null, 2));
writeFileSync(
  resolve(root, "data/pages.json"),
  JSON.stringify(
    pages.map((p) => ({
      id: p.id,
      section: p.section,
      slug: p.slug,
      title: p.title,
      detail: p.detail,
      site_path: p.site_path,
    })),
    null,
    2,
  ),
);

if (!existsSync(resolve(root, "kit-sdk/grok-canvas.tsx"))) {
  if (!exportDir) throw new Error("kit-sdk/grok-canvas.tsx tidak ada");
  mkdirSync(resolve(root, "kit-sdk"), { recursive: true });
  cpSync(resolve(exportDir, "kit-sdk/grok-canvas.tsx"), resolve(root, "kit-sdk/grok-canvas.tsx"));
}

console.log(`Menyiapkan ${pages.length} halaman kanvas + beranda.`);
console.log(
  shelves.map((s) => `${s.key}:${s.count}`).join(" "),
);
