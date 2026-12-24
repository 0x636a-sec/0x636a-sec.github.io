import {defineConfig} from 'astro/config'
import {visit} from 'unist-util-visit'
import {relative,resolve,dirname} from 'node:path'
function notes(){
 return (tree,file)=>visit(tree,'link',n=>{
   if(!/^(?:[a-z]+:|\/|#)/i.test(n.url)&&/\.md(#.*)?$/.test(n.url)){
     const [raw,hash]=n.url.split('#')
     n.url='/'+relative(resolve('content'),resolve(dirname(file.path),decodeURIComponent(raw))).replace(/\.md$/,'')+'/'+(hash?'#'+hash:'')
   }
 })
}
export default defineConfig({
 // Keep each HTML page styled even if a previous deployment's hashed CSS is gone.
 build:{inlineStylesheets:'always'},
 site:'https://0x636a-sec.github.io',trailingSlash:'always',markdown:{remarkPlugins:[notes],shikiConfig:{theme:'github-light',wrap:false}}})
