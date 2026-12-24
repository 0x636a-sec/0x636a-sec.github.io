import {readdirSync,readFileSync} from 'node:fs'
import {parse} from 'yaml'

// Select sources before Astro processes Markdown or collects image dependencies.
export function publishedFiles(){
 const files=[]
 for(const entry of readdirSync('content',{recursive:true,withFileTypes:true})){
  const path=entry.parentPath.replaceAll('\\','/')+'/'+entry.name
  if(entry.isSymbolicLink())throw Error('Symlink: '+path)
  if(path==='content/templates/publication.md'||!entry.isFile()||path.includes('/.obsidian/')||path.endsWith('/.gitkeep'))continue
  if(/\.(png|jpg|jpeg|webp|gif|avif)$/i.test(path))continue
  if(!path.endsWith('.md'))throw Error('Unexpected file: '+path)
  const raw=readFileSync(path,'utf8')
  if(/-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[a-zA-Z0-9]{36}/.test(raw))throw Error('Check credentials: '+path)
  const header=raw.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$/m)
  if(header?.index!==0)continue
  const meta=parse(header[1])
  if(meta?.publish===undefined||meta.publish===false)continue
  if(meta.publish!==true||meta.draft||meta.slug||meta.private)throw Error('Expected boolean publish and no conflicting metadata: '+path)
  if(!/^content\/(writeups|articles|research)\/([a-z0-9-]+\/)*[a-z0-9-]+\.md$/.test(path)||path.endsWith('/index.md'))throw Error('Unexpected public path: '+path)
  if(/!\[\[|\]\(file:/.test(raw))throw Error('Check embeds or local links: '+path)
  files.push(path.slice('content/'.length))
 }
 return files
}
