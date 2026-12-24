import {defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'
import {z} from 'astro/zod'
import {publishedFiles} from '../scripts/publication.mjs'

const pattern=import.meta.env.DEV ? ['{writeups,research,articles}/**/*.md'] : publishedFiles()
const posts=defineCollection({
 loader:glob({base:'./content',pattern:pattern.length ? pattern : ['__empty__/*.md']}),
 schema:z.object({
  title:z.string().trim().min(1),
  description:z.string().trim().default(''),
  date:z.coerce.date(),tags:z.array(z.string().regex(/^[a-z0-9][a-z0-9-]*$/)).default([]),
  publish:z.boolean().default(false),platform:z.string().optional(),os:z.string().optional()
 }).refine(p=>!p.publish||p.description.length>0,{message:'Published notes need a description'})
})
export const collections={posts}
