import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { articleCategories, showDrafts } from "./lib/editorial";
import { diagrams, articleFormats } from "./lib/projects";

const segment = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.iso.date();

const schema = z.strictObject({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  lang: z.enum(["fr", "en"]),
  slug: segment,
  translationKey: segment,
  date,
  status: z.enum(["draft", "published"]).default("draft"),
});

const projectSchema = schema.extend({
  stage: z.enum(["in-use", "experimenting", "in-development", "completed"]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  diagram: z.enum(diagrams).optional(),
});

function markdown<Schema extends typeof schema>(directory: string, collectionSchema: Schema) {
  return defineCollection({
    loader: glob({
      base: "./src/content/" + directory,
      pattern: ["**/*.md", "!**/*.local.md"],
      generateId: ({ entry }) => entry.replace(/\.md$/, ""),
    }),
    schema: collectionSchema,
  });
}

export const collections = {
  projects: markdown("projects", projectSchema),
  articles: defineCollection({
    loader: glob({
      base: "./src/content/articles",
      pattern: showDrafts ? "**/*.{md,mdx}" : ["**/*.{md,mdx}", "!**/*.local.{md,mdx}"],
      generateId: ({ entry }) => entry,
    }),
    schema: ({ image }) => schema.extend({
      translationKey: segment.optional(),
      category: z.enum(articleCategories),
      tags: z.array(segment).default([]).refine((tags) => new Set(tags).size === tags.length, "Tags en double"),
      updated: date.optional(),
      projects: z.array(segment).default([]).refine((projects) => new Set(projects).size === projects.length, "Projets en double"),
      format: z.enum(articleFormats).optional(),
      cover: z.strictObject({
        src: image(),
        alt: z.string().trim().min(1),
      }).optional(),
    }).refine(({ date, updated }) => !updated || updated >= date, {
      path: ["updated"],
      message: "La mise à jour doit être datée au plus tôt le jour de publication.",
    }),
  }),
};
