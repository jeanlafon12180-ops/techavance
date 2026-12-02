import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/articles",
  }),
  schema: z.object({
    title: z.string().min(8),
    description: z.string().min(30).max(180),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default("La rédaction TechAvance"),
    category: z.enum(["apple", "windows", "ia"]),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    status: z.enum(["published", "draft"]).default("published"),
    readingTime: z.number().int().positive().optional(),
    coverTheme: z.enum(["apple", "windows", "ia"]).optional(),
    sources: z.array(
      z.object({
        label: z.string(),
        url: z.string().url(),
      }),
    ).default([]),
  }),
});

export const collections = { articles };
