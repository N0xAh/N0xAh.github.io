import type { APIRoute } from "astro";
import { articleFeed } from "../lib/rss";

export const GET: APIRoute = ({ site }) => articleFeed(site!);
