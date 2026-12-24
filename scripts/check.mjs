import {readdirSync,readFileSync} from 'node:fs'
import {parse} from 'yaml'
for(const entry of readdirSync('content',{recursive:true,withFileTypes:true})){
 const file=entry.parentPath+'/'+entry.name
 if(entry.isSymbolicLink())throw Error('Symlink: '+file)
 if(file==='content/templates/publication.md')continue
 if(!entry.isFile()||file.includes('/.obsidian/')||file.endsWith('/.gitkeep'))continue
 if(/\.(png|jpg|jpeg|webp|gif|avif)$/i.test(file))continue
 if(!/^content\/(writeups|articles|research)\/([a-z0-9-]+\/)*[a-z0-9-]+\.md$/.test(file)||file.endsWith('/index.md'))throw Error('Unexpected public path: '+file)
 const raw=readFileSync(file,'utf8')
 const meta=parse(raw.split(/^---\s*$/m)[1]||'')
 if(meta?.publish!==true||meta?.draft||meta?.slug||meta?.private)throw Error('Only approved posts with publish: true and no custom slug: '+file)
 if(/!\[\[|\]\(file:|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[a-zA-Z0-9]{36}/.test(raw))throw Error('Check embeds, local links or credentials: '+file)
}
