import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=path=>readFileSync('public/gallery/'+path,'utf8')
const data=JSON.parse(read('catalog.json'))
const {software,report,bibtex,ris}=data.references
assert.equal(data.exerciseVersion,'0.5.4')
assert.equal(software,'https://doi.org/10.5281/zenodo.25298612')
assert.equal(report,'https://doi.org/10.5281/zenodo.22847132')
const bib=read(bibtex.split('/').pop())
const records=read(ris.split('/').pop()).trim().split(/\r?\n\r?\n/)
assert.equal(records.length,2)
assert.match(bib,/@software\{Luo2026AgentFEM054,[^@]*version\s*= \{0\.5\.4\}/)
assert.match(bib,/@techreport\{Luo2026AgentFEMPlatform,/)
for(const [i,url] of [software,report].entries()){
 const id=url.split('doi.org/')[1]
 const record=records[i].trim()
 assert.ok(record.startsWith('TY  - '+['COMP','RPRT'][i]) && record.endsWith('ER  -'))
 assert.ok(record.includes('DO  - '+id) && record.includes('UR  - '+url))
 assert.ok(bib.split('@')[i+1].includes('{'+id+'}'))
}
for(const name of ['teach.html','teach-en.html']){
 const html=read(name)
 assert.equal(html.split('id="cite"').length,2)
 for(const target of [software, report, bibtex, ris]) assert.ok(html.includes('href="'+target.replace('https://lab.haoming-luo.com/gallery/','')+'"'))
}
console.log('Versioned software DOI and separate report references agree across both languages and formats')
