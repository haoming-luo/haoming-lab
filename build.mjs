import {cp,mkdir,stat,readFile,writeFile,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true}); // Generated output only; source remains in public/.
await mkdir('dist',{recursive:true});
await cp('public','dist',{recursive:true});
for(const name of ['index.html','home.css','structural-design/index.html','structural-design/assets/index.json','structural-design/static-runtime.js']) await stat(`dist/${name}`);
const home=await readFile('dist/index.html','utf8');
if(!home.includes('./structural-design/'))throw Error('Missing project entry');

// Stable GitHub Pages entry. Keep the old release URL working too. No
// redirects, base tag, or requests to a Worker are needed to run the demos.
const product='dist/agentfem';
await cp('public/product/07e81b198623',product,{recursive:true,force:false,errorOnExist:true});
const html=await readFile(product+'/index.html','utf8');
const main=await readFile(product+'/main.js','utf8');
const preload=Array.from(main.matchAll(/^import .* from '\.\/(\w+\.js\?v=\w+)';/gm),
  ([,file])=>'<link rel="modulepreload" href="'+file+'">');
const metadata=[
  '<meta property="og:title" content="AgentFEM — AI-Native Simulation">',
  '<meta property="og:image" content="https://lab.haoming-luo.com/agentfem/shape1-field.webp">',
  '<meta property="og:url" content="https://agentfem.com/">',
  '<script type="application/ld+json">'+JSON.stringify({
    '@context':'https://schema.org','@type':'SoftwareApplication',name:'AgentFEM',
    url:'https://agentfem.com/',applicationCategory:'EngineeringApplication',
    operatingSystem:'Windows, Linux, macOS',license:'https://www.apache.org/licenses/LICENSE-2.0',
    offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},
    sameAs:['https://github.com/haoming-luo/agentfem','https://pypi.org/project/agentfem/']
  })+'</script>'
];
const direct=html.replace('</head>',[...preload,...metadata,'</head>'].join('\n'));
for(const [,file] of direct.matchAll(/\b(?:src|poster|data-still)="([^"?]+)/g)){
  if(!/^(?:icons\/)?[\w.-]+$/.test(file))throw Error('Nonlocal product asset: '+file);
  await stat(product+'/'+file);
}
for(const file of ['site.css','cup.gz','dome.gz','press.gz','carrier.gz',...Array.from({length:48},(_,i)=>'shape'+(i+1)+'.gz')]){
  await stat(product+'/'+file);
}
await writeFile(product+'/index.html',direct);
console.log('Built homepage and complete static laboratory.');
