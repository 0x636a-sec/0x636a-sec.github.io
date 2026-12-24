import {defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'
import {z} from 'astro/zod'
const posts=defineCollection({
 loader:glob({base:'./content',pattern:'{writeups,research,articles}/**/*.md'}),
 schema:z.object({
  title:z.string().trim().min(1),description:z.string().trim().min(1),
  date:z.coerce.date(),tags:z.array(z.string().regex(/^[a-z0-9][a-z0-9-]*$/)).default([]),
  publish:z.literal(true),platform:z.string().optional(),os:z.string().optional()
 })
})
export const collections={posts}
