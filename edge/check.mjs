import worker from './worker.mjs';
import assert from 'node:assert/strict';
const live=process.argv.includes('--live');
const root='https://agentfem.com/',lab='https://lab.agentfem.com/',learn='https://learn.agentfem.com/',docs='https://docs.agentfem.com/';
const call=url=>live?fetch(url,{redirect:'manual'}):worker.fetch(new Request(url));
const tests=[[root,'Finite element analysis with AI'],[lab,lab],[docs,docs],[docs+'getting_started/',docs+'getting_started/'],[learn+'en.html','https://lab.agentfem.com/notes/reading.css'],[learn+'fr.html',learn+'fr.html'],[learn,learn],[lab+'sitemap.xml',lab+'ai-finite-element/'],[docs+'sitemap.xml',docs],[learn+'sitemap.xml',learn+'fr.html'],[learn+'AgentFEM-first-simulations-en.pdf','%PDF-'],[learn+'AgentFEM-first-simulations.docx','PK'],[lab+'assets/bracket-hero-small.webp','RIFF']];
for(let i=0;i<tests.length;i+=4)await Promise.all(tests.slice(i,i+4).map(async ([url,needle])=>{
 const r=await call(url);assert.equal(r.status,200,url);const t=await r.text();assert(t.includes(needle),url+' missing '+needle);
 if(url===lab+'sitemap.xml')assert(!t.includes('learn.agentfem'));
 console.log(url,'OK')
}));
let r=await call(lab+'learn/en.html?ref=slides');assert.equal(r.headers.get('location'),learn+'en.html?ref=slides');

