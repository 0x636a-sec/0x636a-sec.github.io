import {getCollection} from 'astro:content'
export const groups={writeups:'Write-ups',research:'Research',articles:'Articles'}
export const all=async()=> (await getCollection('posts',p=>import.meta.env.DEV || p.data.publish===true)).sort((a,b)=>+b.data.date-+a.data.date||a.id.localeCompare(b.id))
export const dateText=(d:Date)=>d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
