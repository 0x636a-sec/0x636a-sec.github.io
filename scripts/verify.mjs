import {publishedFiles} from "./publication.mjs"
import assert from "node:assert/strict"
import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs'
import {load} from 'cheerio'
const site='https://0x636a-sec.github.io'
const html=f=>load(readFileSync(f,'utf8'))
for(const path of readdirSync('dist',{recursive:true}).filter(p=>p.endsWith('.html'))){
 const $=html('dist/'+path)
 if(!$('head style').text().includes(".bar{") || $('link[rel="stylesheet"]').length) throw Error(path+" must contain its own layout CSS")
 for(const el of $('a[href],img[src],script[src],link[href]')){
 const raw=$(el).attr('href')??$(el).attr('src')
 const u=new URL(raw,site+'/'+path.replace(/index\.html$/,''))
 if(u.origin!==site)continue
 let f='dist'+decodeURIComponent(u.pathname)
 if(existsSync(f)&&statSync(f).isDirectory())f+='/index.html'
 if(!existsSync(f))throw Error(path+' missing '+raw)
 if(u.hash&&f.endsWith('.html')&&!html(f)('[id]').toArray().some(e=>e.attribs.id===decodeURIComponent(u.hash.slice(1))))throw Error(path+' missing anchor '+raw)
 }
}
if(!existsSync('dist/pagefind/pagefind.js'))throw Error('Missing search')

// Catch both missing publications and stale routes after changing a flag.
const expected=publishedFiles().map(file=>file.replace(/\.md$/,'/index.html')).sort()
const actual=readdirSync('dist',{recursive:true}).map(p=>p.replaceAll('\\','/'))
 .filter(p=>/^(writeups|articles|research)\/.+\/index\.html$/.test(p)).sort()
assert.deepEqual(actual,expected,'Published paths must match approved Markdown')
