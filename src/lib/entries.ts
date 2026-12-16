import { getCollection, type CollectionEntry } from "astro:content";
import { isLocalDraft, showDrafts, type Taxonomy } from "./editorial";
import { aliases, sectionPath, type LocalizedPaths } from "./site";

export type Article = CollectionEntry<"articles">;
export type Project = CollectionEntry<"projects">;
export type Entry = Project | Article;

const featuredProjects = ["homelab", "ai-automation-lab", "building-synvea"];
const projectPosition = new Map(featuredProjects.map((key, index) => [key, index]));
const byDate = (a: Entry, b: Entry) => b.data.date.localeCompare(a.data.date) || entryPath(a).localeCompare(entryPath(b));

export function entryPath(entry: Entry): string {
  return sectionPath(entry.data.lang, entry.collection) + entry.data.slug + "/";
}

export async function publishedEntries(): Promise<Entry[]> {
  const [projects, articles] = await Promise.all([
    getCollection("projects", ({ data }) => data.status === "published"),
    getCollection("articles", ({ id, data }) => data.status === "published" && !isLocalDraft(id)),
  ]);
  const routes = new Set<string>(Object.keys(aliases));
  const translations = new Set<string>();

  for (const entry of [...projects, ...articles]) {
    const route = entryPath(entry);
    if (routes.has(route)) throw new Error("URL de contenu en double " + route);
    routes.add(route);
    if (!entry.data.translationKey) continue;

    const translation = entry.collection + ":" + entry.data.lang + ":" + entry.data.translationKey;
    if (translations.has(translation)) throw new Error("Traduction en double " + translation);
    translations.add(translation);
  }

  const projectKeys = new Set(projects.map(({ data }) => data.translationKey));
  for (const article of articles) {
    for (const key of article.data.projects) {
      if (!projectKeys.has(key)) throw new Error(`Projet public inconnu « ${key} » dans ${entryPath(article)}`);
    }
  }

  const position = (project: Project) => projectPosition.get(project.data.translationKey) ?? featuredProjects.length;
  return [
    ...projects.sort((a, b) => position(a) - position(b) || byDate(a, b)),
    ...articles.sort(byDate),
  ];
}

export async function draftArticles(): Promise<Article[]> {
  if (!showDrafts) return [];
  return (await getCollection("articles", ({ id, data }) => data.status === "draft" || isLocalDraft(id))).sort(byDate);
}

export function translatedPaths(entry: Entry, entries: Entry[]): LocalizedPaths {
  const paths: LocalizedPaths = { [entry.data.lang]: entryPath(entry) };
  if (!entry.data.translationKey) return paths;

  for (const candidate of entries) {
    if (candidate.collection === entry.collection && candidate.data.translationKey === entry.data.translationKey) {
      paths[candidate.data.lang] = entryPath(candidate);
    }
  }
  return paths;
}

export function articlesOnly(entries: Entry[]): Article[] {
  return entries.filter((entry) => entry.collection === "articles");
}

export function articleTopics(articles: Article[]) {
  return {
    category: [...new Set(articles.map(({ data }) => data.category))].sort(),
    tag: [...new Set(articles.flatMap(({ data }) => data.tags))].sort(),
  };
}

export function matchesTopic(article: Article, type: Taxonomy, key: string) {
  return type === "category" ? article.data.category === key : article.data.tags.includes(key);
}
