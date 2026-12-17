import assert from 'node:assert/strict'
import fs from 'node:fs'
const dir='public/gallery/'
const seen=new Set()
for(const name of fs.readdirSync(dir).filter(n=>n.endsWith('.html'))){
 const html=fs.readFileSync(dir+name,'utf8')
 const prop=key=>{
  const entries=[...html.matchAll(new RegExp('<meta property="og:'+key+'" content="([^"]+)"','g'))]
  assert.equal(entries.length,1,name+':'+key)
  return entries[0][1]
 }
 const card='cards/'+name.replace('.html','.png')
 assert.equal(prop('image'),'https://lab.haoming-luo.com/gallery/'+card)
 assert.equal(prop('url'),html.match(/rel="canonical" href="([^"]+)"/)[1])
 assert.equal(prop('title'),html.match(/<title>(.+?)<\/title>/)[1])
 assert.equal(prop('locale'),html.includes('<html lang="en">')?'en_US':'zh_CN')
 assert.equal(prop('image:type'),'image/png')
 assert(html.includes('name="twitter:card" content="summary_large_image"'))
 const png=fs.readFileSync(dir+card)
 assert.equal(png.readUInt32BE(0),0x89504e47)
 assert.equal(png.readUInt32BE(16),1200)
 assert.equal(png.readUInt32BE(20),630)
 assert(png.length<350000,name)
 assert(!seen.has(card))
 seen.add(card)
}
assert.equal(seen.size,fs.readdirSync(dir+'cards').length)
console.log(seen.size+' distinct 1200x630 gallery previews verified')
