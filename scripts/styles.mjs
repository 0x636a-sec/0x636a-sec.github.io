// Old HTML may survive a Pages deploy in a browser or edge cache.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {load} from 'cheerio'
import assert from 'node:assert/strict'
const $=load(readFileSync('dist/index.html','utf8'))
const css=$('head style').text()
assert(css.includes('.bar{') && css.includes('.brand{'), 'Missing embedded layout')
mkdirSync('dist/_astro',{recursive:true})
for(const file of ['_..Bate72Ov.css','_..CGxegwxZ.css']){
 writeFileSync('dist/_astro/'+file,css)
}
