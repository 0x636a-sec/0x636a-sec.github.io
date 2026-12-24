import {chromium} from 'playwright-core'
import {readdirSync} from 'node:fs'
import {setTimeout as pause} from 'node:timers/promises'
import assert from 'node:assert/strict'
import {preview} from 'astro'

const live=process.argv.includes('--live')
const server=live?null:await preview({server:{host:'127.0.0.1',port:4321}})
const origin=live?'https://0x636a-sec.github.io':'http://127.0.0.1:'+server.port
const routes=readdirSync('dist',{recursive:true}).filter(f=>/(^|\/)index\.html$/.test(f)).map(f=>'/'+f.slice(0,-10))
assert(routes.includes('/articles/'))
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/usr/bin/google-chrome'})
async function inspect(page,width){
 const state=await page.evaluate(()=>{
  const bar=document.querySelector('.bar')
  const centers=[...document.querySelectorAll('.brand,nav a,.tools svg')].map(e=>{
    const r=e.getBoundingClientRect()
    return r.y+r.height/2
  })
  return {embedded:[...document.querySelectorAll('head style')].some(e=>e.textContent.includes('.bar{')),
   height:bar?.offsetHeight,layout:bar&&getComputedStyle(bar).display,
   overflow:document.documentElement.scrollWidth>innerWidth,centers}
 })
 const {centers,...actual}=state
 assert.deepEqual(actual,{embedded:true,height:64,layout:'flex',overflow:false},page.url()+JSON.stringify(actual))
 assert.equal(centers.length,8)
 const row=width>670?centers:[centers[0],...centers.slice(-2)]
 assert(Math.max(...row)-Math.min(...row)<1.5,'Header misaligned: '+page.url())
}
async function run(){
 for(const width of [1280,375,...(live?[]:[320,671])]){
  const blocked=width===320||width===671
  const ctx=await browser.newContext({viewport:{width,height:850},javaScriptEnabled:!blocked})
  try{
   if(blocked)await ctx.route('**/*',r=>['font','stylesheet'].includes(r.request().resourceType())?r.abort():r.continue())
   const page=await ctx.newPage()
   page.setDefaultTimeout(15000)
   for(const path of routes){
    const result=await page.goto(origin+path)
    assert.equal(result.status(),200,path)
    await inspect(page,width)
    if(!blocked){
     assert(await page.evaluate(async()=>{
      await document.fonts.ready
      return ['Inter Variable','JetBrains Mono'].every(name=>[...document.fonts].some(f=>f.family.includes(name)&&f.status==='loaded'))
     }),'Fonts missing on '+path)
     await inspect(page,width)
    }
   }
   await page.goto(origin+'/')
   for(const path of ['/articles/','/tags/','/research/','/writeups/','/about/','/']){
    await page.locator('header a[href="'+path+'"]').click()
    await page.waitForURL(origin+path)
    await inspect(page,width)
   }
   await page.goBack()
   await inspect(page,width)
   await page.goForward()
   await inspect(page,width)
   console.log(origin,width,routes.length,'routes passed')
  }finally{await ctx.close()}
 }
 for(const name of ['_..Bate72Ov.css','_..CGxegwxZ.css']){
  const response=await browser.newPage()
  const css=await response.goto(origin+'/_astro/'+name)
  assert.equal(css.status(),200)
  assert((await css.text()).includes('.bar{'))
  await response.close()
 }
}
try{
 for(let attempt=1;;attempt++){
  try{await run();break}
  catch(error){if(!live||attempt>=3)throw error;console.warn(error.message);await pause(10000)}
 }
}finally{await browser.close();await server?.stop()}
