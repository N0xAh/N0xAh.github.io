import type { APIRoute } from "astro";
import { releaseReady } from "../../site.config.mjs";
import { articlesOnly, articleTopics, entryPath, publishedEntries } from "../lib/entries";
import { topicPath } from "../lib/editorial";
import { languages, sectionPath, sections } from "../lib/site";

export const GET: APIRoute = async ({ site }) => {
  const entries = releaseReady ? await publishedEntries() : [];
  const paths = releaseReady ? [
    ...languages.flatMap((lang) => {
      const topics = articleTopics(articlesOnly(entries).filter(({ data }) => data.lang === lang));
      return [
        ...sections.map((section) => sectionPath(lang, section)),
        ...topics.category.map((key) => topicPath(lang, "category", key)),
        ...topics.tag.map((key) => topicPath(lang, "tag", key)),
      ];
    }),
    ...entries.map(entryPath),
  ] : [];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
