import type { APIRoute } from "astro";
import { releaseReady } from "../../site.config.mjs";

export const GET: APIRoute = ({ site }) => new Response(
  releaseReady ? `User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap.xml", site)}\n` : "User-agent: *\nDisallow: /\n",
  { headers: { "Content-Type": "text/plain; charset=utf-8" } },
);
