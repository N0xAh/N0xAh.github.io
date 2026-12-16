import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { extname, relative, resolve } from "node:path";
import { origin, releaseReady } from "../site.config.mjs";

assert.ok(releaseReady, "Vérifier un build généré avec la garde de publication ouverte.");

const dist = resolve("dist");
const list = await readdir(dist, { recursive: true, withFileTypes: true });
assert.ok(list.every((entry) => entry.isFile() || entry.isDirectory()), "Type de fichier inattendu dans dist.");
const files = new Set(list.filter((entry) => entry.isFile()).map((entry) => relative(dist, resolve(entry.parentPath, entry.name))));
const publicExtensions = new Set([".html", ".xml", ".txt", ".css", ".js", ".svg", ".pdf", ".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".ico", ".woff", ".woff2"]);

function read(file) {
  assert.ok(files.has(file), `Fichier absent de dist : ${file}`);
  return readFile(resolve(dist, file), "utf8");
}

function targetFile(path) {
  return path.slice(1) + (path.endsWith("/") ? "index.html" : "");
}

const indexable = new Set();
for (const file of files) {
  assert.ok(publicExtensions.has(extname(file).toLowerCase()), `Type de fichier inattendu : ${file}`);
  assert.doesNotMatch(file, /(^|\/)(?:\.[^/]+|apercu|preview|drafts)(\/|$)/, `Chemin non publiable : ${file}`);
  if (!file.endsWith(".html")) continue;

  const html = await read(file);
  for (const [, value] of html.matchAll(/\b(?:href|src|content)="((?:\/|https:\/\/)[^"]*)"/g)) {
    const link = new URL(value.replaceAll("&amp;", "&"), origin);
    if (link.origin !== origin) continue;
    assert.ok(files.has(targetFile(link.pathname)), `Lien cassé de ${file} vers ${link.pathname}`);
  }

  if (/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html)) {
    assert.match(html, /http-equiv="refresh"/, `Page exclue de l’indexation par erreur : ${file}`);
    continue;
  }

  const route = "/" + file.replace(/index\.html$/, "");
  const canonical = new URL(route, origin).href;
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}"`), `URL canonique incorrecte : ${file}`);
  assert.ok(html.includes(`<meta property="og:url" content="${canonical}"`), `URL de partage incorrecte : ${file}`);
  indexable.add(canonical);
}

const sitemap = await read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
assert.deepEqual(urls.sort(), [...indexable].sort(), "Le sitemap doit lister exactement les pages indexables.");
assert.match(await read("robots.txt"), /^User-agent: \*\nAllow: \/\nSitemap:/);

for (const language of ["fr", "en"]) {
  const cv = await readFile(resolve(dist, `assets/docs/cv_noah_david_${language}.pdf`));
  assert.equal(cv.subarray(0, 5).toString(), "%PDF-");
}
for (const feed of ["feed.xml", "fr/feed.xml", "en/feed.xml"]) {
  assert.match(await read(feed), /<rss\b/);
}
console.log(`OK · Artefact de publication : ${indexable.size} pages indexables, ${files.size} fichiers.`);
