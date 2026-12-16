import mdx from "@astrojs/mdx";
import { defineConfig } from "astro/config";
import { origin } from "./site.config.mjs";

export default defineConfig({
  site: origin,
  integrations: [mdx()],
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});
