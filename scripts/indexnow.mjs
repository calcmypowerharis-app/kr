import fs from "node:fs";
import path from "node:path";

const HOST = "calcmypower.com";
const BASE_URL = `https://${HOST}`;
const SITEMAP_URL = `${BASE_URL}/sitemap.xml`;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

function findIndexNowKey() {
  const publicDir = path.resolve(process.cwd(), "public");
  const files = fs.readdirSync(publicDir);
  const keyFile = files.find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  if (!keyFile) {
    throw new Error("No 32-char hex IndexNow key file found in public/");
  }
  const key = fs.readFileSync(path.join(publicDir, keyFile), "utf8").trim();
  if (!/^[0-9a-f]{32}$/.test(key) || `${key}.txt` !== keyFile) {
    throw new Error(`Invalid IndexNow key file contents in ${keyFile}`);
  }
  return { key, keyFile };
}

function normalizeUrl(input) {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
    return trimmed;
  }
  const rel = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${BASE_URL}${rel}`;
}

async function fetchSitemapUrls() {
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${SITEMAP_URL}: HTTP ${res.status}`);
  }
  const xml = await res.text();
  return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1].trim());
}

async function main() {
  const { key, keyFile } = findIndexNowKey();
  const keyLocation = `${BASE_URL}/${keyFile}`;

  const cliArgs = process.argv.slice(2).map(normalizeUrl).filter(Boolean);
  const urlList = cliArgs.length > 0 ? cliArgs : await fetchSitemapUrls();

  if (urlList.length === 0) {
    throw new Error("No URLs to submit to IndexNow.");
  }

  const payload = {
    host: HOST,
    key,
    keyLocation,
    urlList,
  };

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`IndexNow submission failed: HTTP ${response.status} ${body}`);
  }

  console.log(`IndexNow submitted ${urlList.length} URL(s) (HTTP ${response.status}).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
