import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const host='https://lab.haoming-luo.com/'
const source=url=>{
 assert(url.startsWith(host))
 const pathname=new URL(url).pathname
 assert(!pathname.includes('..'))
 return fs.readFileSync('public'+pathname+(pathname.endsWith('/')?'index.html':''))
}
const gallery=host+'gallery/'
const catalog=JSON.parse(source(gallery+'catalog.json'))
const directory=source(host+'llms.txt').toString()
const siteMap=source(host+'sitemap.xml').toString()
const assets=entry=>{
 const buf=source(entry.url)
 assert.equal(buf.length,entry.bytes)
 assert.equal(createHash('sha256').update(buf).digest('hex'),entry.sha256)
 return buf
}
const ld=url=>{
 const html=source(url).toString()
 const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
 assert.equal(data.url,url)
 assert(siteMap.includes('<loc>'+url+'</loc>'),url)
 assert(html.includes('<link rel="canonical" href="'+url+'">'))
 assert(source(data.image).length>0)
 return data
}
assert.equal(catalog.entries.length,new Set(catalog.entries.map(e=>e.id)).size)
assert.deepEqual(catalog.entries.filter(c=>c.exercise).map(c=>c.exercise),Array.from({length:12},(_,i)=>i+1))
for(const bundle of catalog.bundles)assets(bundle)
for(const lang of ['en','zh-CN']){
 const galleryPage=ld(gallery+(lang==='en'?'en.html':''))
 const list=galleryPage.mainEntity
 assert.equal(list.numberOfItems,catalog.entries.length)
 assert.equal(list.itemListElement.length,catalog.entries.length)
 for(const [i,item] of catalog.entries.entries()){
  const page=item.pages[lang]
  assert.equal(list.itemListElement[i].position,i+1)
  assert.equal(list.itemListElement[i].url,page.url)
  assert.equal(list.itemListElement[i].name,page.title)
  assert(directory.includes(page.url))
  assert(source(page.url).length>0)
  if(!item.exercise)continue
  const metadata=ld(page.url)
  assert.equal(metadata.inLanguage,lang)
  assert.equal(metadata['@type'],'LearningResource')
  assert.deepEqual(metadata.encoding.map(m=>m.contentUrl),[item.archive.url,item.csv.url])
  assert(catalog.bundles.some(b=>b.name===item.bundle))
  assets(item.archive)
  const csv=assets(item.csv).toString().trim().split(/\r?\n/)
  assert.deepEqual(csv.shift().split(','),item.csv.columns)
  assert.equal(csv.length,item.csv.rows)
  assert(csv.length>0)
  assert(csv.every(row=>row.split(',').length===item.csv.columns.length))
 }
}
console.log('Bilingual catalog, lesson order, URLs, structured data, archives, CSV dimensions and checksums PASS')
