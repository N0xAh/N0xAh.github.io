import { releaseReady } from "../../site.config.mjs";
import { articlesOnly, entryPath, publishedEntries } from "./entries";
import { categoryLabels, feedPath } from "./editorial";
import { copy, sectionPath, type Language } from "./site";

function xml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export async function articleFeed(site: URL, lang?: Language) {
  const articles = releaseReady ? articlesOnly(await publishedEntries()) : [];
  const items = articles.filter(({ data }) => !lang || data.lang === lang).map((entry) => {
    const { data } = entry;
    const url = xml(new URL(entryPath(entry), site).href);
    const categories = [categoryLabels[data.lang][data.category], ...data.tags].map((term) => `<category>${xml(term)}</category>`).join("");
    return `<item><title>${xml(data.title)}</title><link>${url}</link><guid>${url}</guid><description>${xml(data.description)}</description><pubDate>${new Date(data.date).toUTCString()}</pubDate>${categories}</item>`;
  }).join("\n");
  const description = lang ? copy[lang].descriptions.articles : "Articles de Noah David · Articles by Noah David";
  const link = xml(new URL(lang ? sectionPath(lang, "articles") : "/", site).href);
  const self = xml(new URL(lang ? feedPath(lang) : "/feed.xml", site).href);
  const language = lang ? `<language>${lang}</language>` : "";
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Noah David · Articles</title><link>${link}</link><description>${xml(description)}</description>${language}<atom:link href="${self}" rel="self" type="application/rss+xml" />\n${items}\n</channel></rss>\n`, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
