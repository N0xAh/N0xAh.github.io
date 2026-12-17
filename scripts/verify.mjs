import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { closeSync, openSync, readFileSync } from "node:fs";
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const sandbox = await mkdtemp(join(tmpdir(), "portfolio-v2-check-"));
const out = join(sandbox, "dist");
const { origin } = await import("../site.config.mjs");
const configPath = join(sandbox, "site.config.mjs");
const fr = "/fr/projets/exemple-local/";
const en = "/en/projects/exemple-local/";
const article = "/fr/blog/note-verification/";
const mdxArticle = "/fr/blog/article-mdx/";
const mdxTranslation = "/en/blog/article-mdx/";
const homelabFr = "/fr/projets/infrastructure-personnelle/";
const homelabEn = "/en/projects/personal-infrastructure/";
const workspaceFr = "/fr/projets/ecosysteme-de-travail/";
const workspaceEn = "/en/projects/personal-workspace/";
const categoryPage = "/fr/blog/categories/personal/";
const tagPage = "/fr/blog/tags/randonnee/";
const markers = /TEST_DRAFT_BODY|TEST_IMPLICIT_DRAFT|TEST_LOCAL_DRAFT|brouillon-verification|brouillon-implicite|test-prive\.md|TEST_MDX_DRAFT|TEST_LOCAL_ARTICLE/;

function build({ release = false } = {}) {
  const log = join(sandbox, "build.log");
  const stream = openSync(log, "w");
  try {
    const result = spawnSync(process.execPath, [join(project, "node_modules/astro/bin/astro.mjs"), "build"], {
      cwd: sandbox,
      env: { ...process.env, NO_COLOR: "1", ASTRO_TELEMETRY_DISABLED: "1", PORTFOLIO_RELEASE: release ? "1" : "0", PORTFOLIO_DRAFTS: "1" },
      stdio: ["ignore", stream, stream],
      timeout: 60_000,
    });
    if (result.error) throw result.error;
    return { status: result.status, output: readFileSync(log, "utf8") };
  } finally {
    closeSync(stream);
  }
}

function successfulBuild(options) {
  const result = build(options);
  assert.equal(result.status, 0, result.output);
}

function output(file) {
  return readFile(join(out, file), "utf8");
}

function page(route) {
  return output(route.slice(1) + "index.html");
}

async function fixture(collection, lang, slug, body, options = {}) {
  const { status, translationKey = collection === "projects" ? "fixture" : undefined,
    description = "Page synthétique pour le build de test.", local = false, extension = "md",
    date = "2026-12-16", fields = [] } = options;
  const path = join(sandbox, "src/content", collection, lang);
  await mkdir(path, { recursive: true });
  const file = join(path, slug + (local ? ".local." : ".") + extension);
  const lines = [
    "---",
    "title: Page de vérification",
    "description: " + description,
    "lang: " + lang,
    "slug: " + slug,
    ...(translationKey ? ["translationKey: " + translationKey] : []),
    `date: "${date}"`,
    ...(collection === "projects" ? ["stage: in-use"] : ["category: personal"]),
    ...fields,
    ...(status ? ["status: " + status] : []),
    "---",
    "",
    body,
  ];
  await writeFile(file, lines.join("\n") + "\n");
  return file;
}

async function checkLinksAndFiles() {
  const files = new Set((await readdir(out, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(out.length + 1)));
  for (const file of files) {
    assert.doesNotMatch(file, /\.(md|ya?ml|toml|env|map|rb|pem|key)$/i);
    if (!/\.(html|xml|txt|css|js)$/.test(file)) continue;
    const source = await output(file);
    assert.doesNotMatch(source, markers);
    if (!file.endsWith(".html")) continue;
    for (const match of source.matchAll(/\b(?:href|src)="(\/[^"]*)"/g)) {
      if (match[1].startsWith("//")) continue;
      const path = new URL(match[1], origin).pathname.slice(1);
      const target = !path || path.endsWith("/") ? path + "index.html" : path;
      assert.ok(files.has(target), `Lien cassé dans ${file} vers ${target}`);
    }
  }
}

try {
  for (const item of ["astro.config.mjs", "site.config.mjs", "package.json", "tsconfig.json", "src"]) {
    await cp(join(project, item), join(sandbox, item), { recursive: true });
  }
  try {
    await cp(join(project, "public"), join(sandbox, "public"), { recursive: true });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  await symlink(join(project, "node_modules"), join(sandbox, "node_modules"), "dir");

  const config = await readFile(configPath, "utf8");
  const releaseFlag = /export const releaseReady = (?:true|false);/;
  assert.match(config, releaseFlag);
  const reviewConfig = config.replace(releaseFlag, "export const releaseReady = false;");
  await writeFile(configPath, reviewConfig);

  await fixture("projects", "fr", "brouillon-verification", "TEST_DRAFT_BODY", { status: "draft" });
  await fixture("articles", "en", "brouillon-implicite", "TEST_IMPLICIT_DRAFT", { fields: ["projects: [homelab]"] });
  await fixture("projects", "fr", "test-prive", "TEST_LOCAL_DRAFT", { local: true, status: "published" });
  await fixture("projects", "fr", "exemple-local", "Projet synthétique.", { status: "published" });
  await fixture("articles", "fr", "note-verification", "Article synthétique.", { status: "published" });
  await fixture("articles", "en", "draft-mdx", "<p>TEST_MDX_DRAFT</p>", { extension: "mdx" });
  await fixture("articles", "en", "ignored-mdx", "---TEST_LOCAL_ARTICLE", { local: true, extension: "mdx", status: "published" });
  await cp(join(sandbox, "public/images/share-fr.png"), join(sandbox, "src/content/articles/fr/couverture.png"));
  await writeFile(join(sandbox, "src/content/articles/fr/schema.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50"><rect width="100" height="50"/></svg>');
  await fixture("articles", "fr", "article-mdx", [
    "## Section MDX",
    "",
    "## Exemple de code",
    "",
    "<figure>",
    '  <img src="/images/icon.png" alt="Motif de vérification" width="24" height="24" />',
    "  <figcaption>Légende de vérification.</figcaption>",
    "</figure>",
    "",
    "![Description du schéma](./schema.svg)",
    "",
    "```js",
    "const verify = true;",
    "```",
  ].join("\n"), {
    status: "published", extension: "mdx", translationKey: "paired-article", date: "2026-12-15",
    fields: ['updated: "2026-12-16"', "tags: [randonnee]", "projects: [homelab]", "format: architecture", "cover:", "  src: ./couverture.png", "  alt: Couverture de vérification"],
  });
  successfulBuild();

  const frenchHome = await page("/fr/");
  const englishHome = await page("/en/");
  for (const home of [frenchHome, englishHome]) {
    assert.match(home, /class="atlas-picker"/);
    assert.doesNotMatch(home, /class="review-switch|data-design=|http:\/\/127\.0\.0\.1/);
  }
  assert.match(frenchHome, /name="robots" content="noindex, nofollow"/);
  assert.match(frenchHome, /href="\/fr\/blog\/"[^>]*>Articles</);
  assert.match(englishHome, /href="\/en\/blog\/"[^>]*>Articles</);
  assert.match(frenchHome, /Derniers articles/);
  assert.ok(frenchHome.indexOf(article) < frenchHome.indexOf(mdxArticle));
  assert.doesNotMatch(englishHome, /Latest articles/);
  const emptyIndex = await page("/en/blog/");
  assert.match(emptyIndex, /No articles yet/);
  assert.match(emptyIndex, /Browse the French articles/);
  assert.match(emptyIndex, /rel="alternate" type="application\/rss\+xml"[^>]+href="\/en\/feed.xml"/);
  assert.match(await output("robots.txt"), /Disallow: \//);
  assert.doesNotMatch(await output("sitemap.xml"), /<loc>/);
  assert.doesNotMatch(await output("feed.xml"), /<item>/);
  assert.doesNotMatch(await page(fr), /rel="alternate" hreflang/);
  const untranslated = await page(article);
  assert.doesNotMatch(untranslated, /rel="alternate" hreflang/);
  assert.match(untranslated, /class="language" href="\/en\/blog\/"/);
  const richArticle = await page(mdxArticle);
  assert.match(richArticle, /class="reading-guide"/);
  assert.match(richArticle, /href="#section-mdx"/);
  assert.match(richArticle, /Légende de vérification/);
  assert.match(richArticle, /Description du schéma/);
  assert.match(richArticle, /1 min de lecture/);
  assert.match(richArticle, /<pre[^>]*class="astro-code/);
  assert.match(richArticle, /property="article:modified_time" content="2026-12-16T00:00:00.000Z"/);
  const customImage = richArticle.match(/property="og:image" content="([^"]+\.jpeg)"/);
  assert.ok(customImage);
  const shareImage = new URL(customImage[1]);
  assert.equal(shareImage.origin, origin);
  assert.match(shareImage.pathname, /^\/_astro\//);
  assert.ok((await readFile(join(out, shareImage.pathname.slice(1)))).length > 0);
  assert.ok(richArticle.includes(homelabFr));
  const projectFr = await page(homelabFr);
  assert.match(projectFr, /id="diagram-homelab"/);
  assert.match(projectFr, /id="project-reading"/);
  assert.ok(projectFr.includes(mdxArticle));
  assert.doesNotMatch(await page(homelabEn), /id="project-reading"/);
  assert.doesNotMatch(await page("/fr/projets/developper-synvea/"), /id="project-reading"/);
  const frenchWorkspace = await page(workspaceFr);
  assert.match(frenchWorkspace, /id="diagram-workspace"/);
  assert.match(frenchWorkspace, /id="diagram-review"/);
  assert.ok(frenchWorkspace.includes(workspaceEn));
  assert.ok((await page(workspaceEn)).includes(workspaceFr));
  assert.match(await page("/fr/projets/developper-synvea/"), /30 novembre 2026/);
  assert.match(await page("/en/projects/building-synvea/"), /30 November 2026/);
  assert.ok((await page(categoryPage)).includes(mdxArticle));
  const tagIndex = await page(tagPage);
  assert.ok(tagIndex.includes(mdxArticle));
  assert.ok(!tagIndex.includes(article));
  assert.ok((await page("/fr/projets/")).includes(`href="${fr}"`));
  assert.ok((await page("/fr/blog/")).includes(`href="${article}"`));

  for (const [from, to] of [["/", "/fr/"], ["/fr/projects/", "/fr/projets/"], ["/en/projets/", "/en/projects/"],
    ["/fr/projets/labo-agents-ia/", workspaceFr], ["/en/projects/ai-automation-lab/", workspaceEn]]) {
    const html = await page(from);
    assert.ok(html.includes(`content="0;url=${to}"`));
    assert.ok(html.includes(`href="${to}"`));
  }
  await checkLinksAndFiles();

  const blocked = build({ release: true });
  assert.notEqual(blocked.status, 0);
  assert.match(blocked.output, /La V1 doit être validée/);

  await fixture("projects", "en", "exemple-local", "Synthetic translation.", { status: "published" });
  await fixture("articles", "en", "article-mdx", "Synthetic translation.", { status: "published", translationKey: "paired-article" });
  await writeFile(configPath, config.replace(releaseFlag, "export const releaseReady = true;"));
  successfulBuild({ release: true });

  for (const [lang, route, alternateLang, alternateRoute] of [["fr", fr, "en", en], ["en", en, "fr", fr]]) {
    const html = await page(route);
    assert.ok(html.includes(`<html lang="${lang}"`));
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
    assert.ok(html.includes(`rel="canonical" href="${origin + route}"`));
    assert.ok(html.includes(`hreflang="${alternateLang}" href="${origin + alternateRoute}"`));
    const alternateLabel = alternateLang === "en" ? "EN · English" : "FR · Français";
    assert.ok(html.includes(`aria-label="${alternateLabel}">${alternateLang.toUpperCase()}</a>`));
    assert.ok(html.includes(`property="og:url" content="${origin + route}"`));
    assert.ok(html.includes(`property="og:image" content="${origin}/images/share-${lang}.png"`));
    const png = await readFile(join(out, `images/share-${lang}.png`));
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    assert.doesNotMatch(html, /noindex/);
  }
  for (const [route, alternateRoute] of [[mdxArticle, mdxTranslation], [mdxTranslation, mdxArticle]]) {
    assert.ok((await page(route)).includes(`href="${origin + alternateRoute}"`));
  }
  const sitemap = await output("sitemap.xml");
  for (const route of ["/fr/", "/en/", "/fr/contact/", "/en/cv/", "/fr/blog/", "/en/blog/", categoryPage, tagPage, fr, en, article, mdxArticle, mdxTranslation]) {
    assert.ok(sitemap.includes(`<loc>${origin + route}</loc>`));
  }
  for (const alias of ["/fr/projects/", "/en/projets/", "/en/blog/preview/draft-mdx/", "/en/blog/preview/ignored-mdx/"]) {
    assert.ok(!sitemap.includes(`<loc>${origin + alias}</loc>`));
  }
  assert.ok((await output("feed.xml")).includes(`<link>${origin + article}</link>`));
  const frFeed = await output("fr/feed.xml");
  const enFeed = await output("en/feed.xml");
  assert.ok(frFeed.includes(origin + mdxArticle));
  assert.ok(frFeed.includes(origin + article));
  assert.ok(!frFeed.includes(mdxTranslation));
  assert.ok(enFeed.includes(origin + mdxTranslation));
  assert.ok(!enFeed.includes(article));
  assert.match(await output("robots.txt"), /Sitemap:/);
  await checkLinksAndFiles();

  const invalid = await fixture("projects", "fr", "invalid-meta", "Métadonnées invalides.", { status: "published", description: "" });
  const failure = build();
  assert.notEqual(failure.status, 0);
  assert.match(failure.output, /description/);
  await rm(invalid);
  const badProjectLink = await fixture("articles", "fr", "projet-inconnu", "Relation invalide.", {
    status: "published", fields: ["projects: [unknown-project]"],
  });
  const badLinkBuild = build();
  assert.notEqual(badLinkBuild.status, 0);
  assert.match(badLinkBuild.output, /Projet public inconnu.*unknown-project/);
  await rm(badProjectLink);
  await fixture("projects", "fr", "labo-agents-ia", "Collision avec un alias.", {
    status: "published", translationKey: "alias-conflict",
  });
  const aliasConflictBuild = build();
  assert.notEqual(aliasConflictBuild.status, 0);
  assert.match(aliasConflictBuild.output, /URL de contenu en double.*labo-agents-ia/);
  console.log("OK · Aliases, FR/EN, métadonnées, liens, flux, sitemap, garde de publication, taxonomies, Markdown/MDX, métadonnées sociales, relations projet–article et brouillons exclus.");
} finally {
  await rm(sandbox, { recursive: true, force: true });
}
