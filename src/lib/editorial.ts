import { draftPreviewRequested } from "../../site.config.mjs";
import { sectionPath, type Language } from "./site";

export const articleCategories = ["technology", "business", "personal"] as const;
export type ArticleCategory = (typeof articleCategories)[number];
export type Taxonomy = "category" | "tag";

export const categoryLabels: Record<Language, Record<ArticleCategory, string>> = {
  fr: { technology: "Technologie", business: "Business et entrepreneuriat", personal: "Vie et intérêts" },
  en: { technology: "Technology", business: "Business and entrepreneurship", personal: "Life and interests" },
};

export const showDrafts = import.meta.env.DEV && draftPreviewRequested;
export const isLocalDraft = (id: string) => /\.local\.mdx?$/.test(id);

export function topicPath(lang: Language, type: Taxonomy, key: string) {
  return sectionPath(lang, "articles") + (type === "category" ? "categories/" : "tags/") + key + "/";
}

export function previewPath(lang: Language, slug: string) {
  return sectionPath(lang, "articles") + (lang === "fr" ? "apercu/" : "preview/") + slug + "/";
}

export function feedPath(lang: Language) {
  return `/${lang}/feed.xml`;
}

export function readingMinutes(body: string, lang: Language) {
  const prose = body
    .replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1(?:`|~)*[ \t]*$/gm, "")
    .replace(/^import .*$/gm, "")
    .replace(/!?(\[[^\]\n]*\])\([^)\n]+\)/g, "$1")
    .replace(/<[^>]+>/g, "");
  const words = [...new Intl.Segmenter(lang, { granularity: "word" }).segment(prose)]
    .filter(({ isWordLike }) => isWordLike).length;
  return Math.max(1, Math.ceil(words / 220));
}
