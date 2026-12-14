import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
export const collections = {
  articles: defineCollection({
    loader: glob({ base: "./src/content", pattern: "**/*.{md,mdx}" }),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      description: z.string().default(""),
      author: z.string().optional(),
      tags: z.array(z.string()).default([]),
      category: z.string().nullish(),
      level: z.string().optional(),
      image: z.string().nullish(),
    }),
  }),
};
