import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    language: z.enum(["de", "en"]).optional(),
    excerpt: z.string().optional(),
  }),
})

const legal = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./content/legal", generateId: (options) => options.entry.replace(/\.mdx$/, '') }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    language: z.enum(["de", "en"]).optional(),
  }),
})

export const collections = { posts, legal }
