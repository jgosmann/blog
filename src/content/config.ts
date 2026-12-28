import { defineCollection, z } from "astro:content"

const posts = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    language: z.enum(["de", "en"]).optional(),
    excerpt: z.string().optional(),
  }),
})

const legal = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    language: z.enum(["de", "en"]).optional(),
  }),
})

export const collections = { posts, legal }
