import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, mkdirSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const dist = resolve(root, "dist");
const base = "/baihe-arsip/";
const pages = JSON.parse(readFileSync(resolve(root, "data/pages.json"), "utf8"));

const samples = [
  { name: "home", path: "" },
  { name: "indeks", path: "indeks/indeks.html" },
  { name: "lyy", path: pages.find((p) => p.section === "lyy" && p.slug.includes("chapter-01")).site_path },
  { name: "xinzoruo", path: pages.find((p) => p.section === "xinzoruo" && p.slug.includes("chapter-01")).site_path },
  { name: "dash", path: pages.find((p) => p.section === "dash" && p.slug.includes("bitcoin-bagian-1")).site_path },
  { name: "salin", path: pages.find((p) => p.section === "salin" && p.slug.includes("bitcoin-bagian-1")).site_path },
  { name: "baihepop", path: pages.find((p) => p.section === "baihepop" && p.slug.includes("beranda")).site_path },
  { name: "mangago", path: pages.find((p) => p.section === "mangago" && p.slug.includes("rak-01") && !p.slug.includes("0108")).site_path },
  { name: "dynasty", path: pages.find((p) => p.section === "dynasty" && p.slug.includes("rak-dynasty-01")).site_path },
  { name: "jwqs", path: pages.find((p) => p.section === "jwqs").site_path },
  { name: "vnyuri", path: pages.find((p) => p.section === "vnyuri" && p.slug.includes("beranda")).site_path },
  { name: "bukupop", path: pages.find((p) => p.section === "bukupop" && p.slug.includes("beranda")).site_path },
  { name: "f15", path: pages.find((p) => p.section === "f15" && p.slug.includes("beranda")).site_path },
];

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

function startServer() {
  const server = createServer((req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    let pathname = decodeURIComponent(url.pathname);
    if (!pathname.startsWith(base)) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    let rel = pathname.slice(base.length);
    if (!rel || rel.endsWith("/")) rel += "index.html";
    const file = resolve(dist, rel);
    if (!file.startsWith(dist) || !existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    res.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    res.end(readFileSync(file));
  });
  return new Promise((resolveServer) => {
    server.listen(4179, "127.0.0.1", () => resolveServer(server));
  });
}

const artifacts = "/opt/cursor/artifacts";
mkdirSync(artifacts, { recursive: true });

const server = await startServer();
const browser = await chromium.launch({
  headless: true,
  executablePath: existsSync("/usr/local/bin/google-chrome") ? "/usr/local/bin/google-chrome" : undefined,
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  userAgent:
    "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36",
});

const failures = [];

for (const sample of samples) {
  const page = await context.newPage();
  const jsErrors = [];
  const notFound = [];
  page.on("pageerror", (err) => jsErrors.push(String(err)));
  page.on("console", (msg) => {
    if (msg.type() === "error") jsErrors.push(msg.text());
  });
  page.on("response", (res) => {
    if (res.status() === 404 && !res.url().endsWith("/favicon.ico")) notFound.push(res.url());
  });
  const url = `http://127.0.0.1:4179${base}${sample.path}`;
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollTo(0, 720));
  await page.waitForTimeout(700);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return {
      scrollWidth: Math.max(doc.scrollWidth, document.body.scrollWidth),
      clientWidth: doc.clientWidth,
    };
  });
  if (overflow.scrollWidth > overflow.clientWidth + 1) {
    failures.push(`${sample.name}: overflow horizontal ${overflow.scrollWidth} > ${overflow.clientWidth}`);
  }

  if (sample.name === "home") {
    const shelfState = await page.evaluate(() => {
      const shelves = [...document.querySelectorAll("details.rak")];
      return {
        count: shelves.length,
        open: shelves.filter((d) => d.open).length,
      };
    });
    if (shelfState.count !== 12) failures.push(`home: rak ${shelfState.count}, diharapkan 12`);
    if (shelfState.open !== 0) failures.push(`home: ${shelfState.open} rak terbuka saat muat`);
    await page.locator("details.rak").first().locator("summary").click();
    const opened = await page.locator("details.rak").first().evaluate((d) => d.open);
    if (!opened) failures.push("home: rak tidak terbuka setelah diketuk");
    await page.locator("details.rak").first().locator("summary").click();
    await page.screenshot({ path: join(artifacts, "beranda_arsip_baihe.png"), fullPage: false });
  }

  if (sample.name === "indeks") {
    const open = await page.evaluate(() => [...document.querySelectorAll("details")].filter((d) => d.open).length);
    if (open !== 0) failures.push(`indeks: ${open} rak terbuka saat muat`);
  }

  if (sample.name === "jwqs") {
    const open = await page.evaluate(() => [...document.querySelectorAll("details")].filter((d) => d.open).length);
    if (open !== 0) failures.push(`jwqs: ${open} kelompok terbuka saat muat`);
  }

  const images = await page.evaluate(async () => {
    const imgs = [...document.images].filter((img) => img.offsetParent !== null || img.alt.startsWith("arsip-sheet:"));
    const visible = [...document.images].filter((img) => {
      const r = img.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    await Promise.all(
      visible.slice(0, 12).map(
        (img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
                setTimeout(resolve, 8000);
              }),
      ),
    );
    const loaded = [...document.images].filter((img) => img.complete && img.naturalWidth > 0).length;
    const broken = [...document.images].filter((img) => img.complete && img.naturalWidth === 0 && img.src).length;
    return { total: document.images.length, visible: visible.length, loaded, broken, hiddenSheets: imgs.length };
  });

  if (images.total > 0 && images.loaded === 0) {
    failures.push(`${sample.name}: gambar tidak termuat`);
  }
  if (images.broken > 0) {
    failures.push(`${sample.name}: ${images.broken} gambar rusak`);
  }

  if (jsErrors.length) failures.push(`${sample.name}: JS ${jsErrors.join(" | ")}`);
  if (notFound.length) failures.push(`${sample.name}: 404 ${notFound.join(" | ")}`);

  if (sample.name === "lyy") {
    await page.screenshot({ path: join(artifacts, "halaman_komik_lyy.png"), fullPage: false });
  }
  if (sample.name === "dash") {
    await page.evaluate(() => window.scrollTo(0, 980));
    await page.waitForTimeout(600);
    await page.screenshot({ path: join(artifacts, "halaman_dashboard.png"), fullPage: false });
  }

  console.log(
    JSON.stringify({
      sample: sample.name,
      jsErrors: jsErrors.length,
      notFound: notFound.length,
      overflow,
      images,
    }),
  );
  await page.close();
}

await browser.close();
server.close();

if (failures.length) {
  console.error("GAGAL");
  for (const f of failures) console.error(" -", f);
  process.exit(1);
}
console.log("SEMUA CEK LULUS");
