import {all} from '../posts'
const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export async function GET({site}){
 const items=(await all()).map(p=>`<item><title>${escape(p.data.title)}</title><description>${escape(p.data.description)}</description><guid>${site}${p.id}/</guid><link>${site}${p.id}/</link><pubDate>${p.data.date.toUTCString()}</pubDate></item>`).join('')
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>0x636a</title><link>${site}</link><description>Security notebook</description>${items}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml'}})
}
