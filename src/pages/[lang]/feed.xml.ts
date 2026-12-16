import type { APIRoute } from "astro";
import { articleFeed } from "../../lib/rss";
import { languages, type Language } from "../../lib/site";

export function getStaticPaths() {
  return languages.map((lang) => ({ params: { lang }, props: { lang } }));
}

export const GET: APIRoute<{ lang: Language }> = ({ site, props }) => articleFeed(site!, props.lang);
