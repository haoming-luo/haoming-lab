// Single Worker, four custom domains. Publish the lab and docs from their existing repositories.
const lab="https://lab.haoming-luo.com", docs="https://haoming-luo.github.io/agentfem";
const brand="https://agentfem.com", L="https://lab.agentfem.com", D="https://docs.agentfem.com", T="https://learn.agentfem.com";
const home=`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AgentFEM — Free, open-source finite element analysis with AI</title>
<meta name="description" content="Run finite element analysis with Codex or Python. Build structural and thermal models, check reactions and compare runs with AgentFEM, an open-source FEniCSx platform.">
<link rel="canonical" href="https://agentfem.com/">
<meta property="og:title" content="AgentFEM — Finite element analysis with AI">
<meta property="og:image" content="https://lab.agentfem.com/assets/bracket-hero.webp">
<meta property="og:url" content="https://agentfem.com/">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"AgentFEM","url":"https://agentfem.com/","applicationCategory":"EngineeringApplication","operatingSystem":"Windows x64, Linux, macOS","license":"https://www.apache.org/licenses/LICENSE-2.0","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"sameAs":["https://github.com/haoming-luo/agentfem","https://pypi.org/project/agentfem/"]}</script>
<style>
*{box-sizing:border-box}body{margin:0;background:#080f12;color:#edf6f6;font:17px/1.55 system-ui,sans-serif;--a:#83e1d5;--l:#294046}a{color:var(--a);text-decoration:none}a:hover{text-decoration:underline}header,footer,nav,.actions{display:flex;align-items:center;gap:14px 26px;flex-wrap:wrap}main,header,footer{width:min(91%,1280px);margin:auto}header,footer{padding:24px 0;justify-content:space-between;font-size:15px}header,section{border-bottom:1px solid var(--l)}header strong{font-size:24px;letter-spacing:-1px}nav a{color:inherit}.hero,section{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:4%;padding:clamp(40px,7vw,108px) 0}
h1,h2{letter-spacing:-.05em;line-height:1.06;margin:.32em 0;text-wrap:balance}h1{font-size:clamp(44px,5.3vw,78px)}h2{font-size:clamp(30px,3.1vw,50px)}p{color:#b4c4c9;max-width:53ch}small,figcaption{color:var(--a);font:13px/1.6 ui-monospace,monospace;letter-spacing:.08em}figure{margin:0;text-align:center}img{display:block;width:100%;height:auto}figcaption{margin-top:15px;color:#aac1c4;letter-spacing:0}.actions{margin:32px 0 0}.go{background:var(--a);color:#061417;padding:13px 22px;font-weight:650;border-radius:7px}blockquote{margin:0;background:#102025;padding:clamp(20px,3vw,38px);border-left:3px solid var(--a);font-size:1.1rem}blockquote small{display:block;margin-bottom:18px}
@media(max-width:800px){header,nav{gap:15px}section,.hero{grid-template-columns:1fr;gap:26px}.hero img{max-height:42vh;object-fit:contain}header{padding:16px 0}nav{font-size:14px}.actions{margin-top:20px}}
</style></head>
<body><header><strong>AgentFEM</strong><nav><a href="https://docs.agentfem.com/">Docs</a><a href="https://lab.agentfem.com/">Lab</a><a href="https://learn.agentfem.com/en.html">Learn</a><a href="https://github.com/haoming-luo/agentfem">GitHub ↗</a></nav></header>
<main><section class="hero"><div><small>OPEN SOURCE &nbsp; / &nbsp; APACHE 2.0</small>
<h1>Finite element analysis with AI</h1>
<p>Ask Codex to change a load and run the model again. Inspect the Python file it edited and compare both solutions. AgentFEM runs the calculation locally with FEniCSx.</p>
<div class="actions"><a class="go" href="https://docs.agentfem.com/getting_started/">Install AgentFEM →</a><a href="https://lab.agentfem.com/gallery/en.html">Explore examples ↗</a></div></div>
<figure><a href="https://lab.agentfem.com/structural-design/"><img alt="Bracket in the structural design explorer" src="https://lab.agentfem.com/assets/bracket-hero-small.webp"></a><figcaption>GINO &nbsp; / &nbsp; <a href="https://lab.agentfem.com/structural-design/">Compare bracket designs ↗</a></figcaption></figure></section>
<section><div><small>FIRST SIMULATION</small><h2>Double the load. What changes?</h2><p>Start with a steel beam. Check the free end against beam theory, then try a different load.</p><nav><a href="https://learn.agentfem.com/en.html#beam">English →</a><a href="https://learn.agentfem.com/#beam" lang="zh">中文讲义 →</a><a href="https://learn.agentfem.com/fr.html#beam" lang="fr">Français →</a></nav></div>
<blockquote><small>TRY AFTER INSTALLATION</small>Use AgentFEM to model a steel cantilever, 200 mm long, 20 mm high and 10 mm thick. Use plane stress, linear elasticity, E = 210 GPa and ν = 0.3. Clamp the left end. Distribute 200 N downward over the right edge, then repeat with 400 N. Ignore gravity. Compare the tip deflections in mm and save both runs.</blockquote></section>
<section><div><small>RESEARCH</small><h2>Where does AI enter the calculation?</h2></div><div><p>Compare an agent running a solver, a neural operator estimating displacement and a neural material model learning from loading history.</p><a href="https://lab.agentfem.com/ai-finite-element/">Read the illustrated guide →</a></div></section></main>
<footer>AgentFEM · Free for Windows x64, macOS and Linux <nav><a href="https://lab.agentfem.com/open-science/">Data &amp; models</a><a href="https://github.com/haoming-luo/agentfem/discussions">Discussions ↗</a></nav></footer></body></html>`;
const send=(s,type,status=200)=>new Response(s,{status,headers:{"Content-Type":type+"; charset=utf-8","Cache-Control":"public, max-age=180","X-Content-Type-Options":"nosniff"}});
const sitemap=urls=>send('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>"<url><loc>"+u+"</loc></url>").join("")+"</urlset>","application/xml");
function rewrite(s){
 return s.replaceAll(lab+"/learn/",T+"/").replaceAll(lab+"/",L+"/").replaceAll(docs+"/",D+"/");
}
export default {async fetch(req){
 const u=new URL(req.url), p=u.pathname, site=u.origin;
 if(!["GET","HEAD"].includes(req.method))return send("Method not allowed","text/plain",405);
 if(![brand,L,T,D].includes(site))return send("Not found","text/plain",404);
 const redirect=path=>Response.redirect(path+u.search,301);
 if(p==="/robots.txt")return send("User-agent: *\nAllow: /\nSitemap: "+site+"/sitemap.xml\n","text/plain");
 if(site===brand){
  if(p==="/")return send(home,"text/html");
  if(p==="/sitemap.xml")return sitemap([brand+"/"]);
  if(p==="/index.html")return redirect(brand+"/");
  if(p==="/favicon.ico")return redirect(D+"/assets/images/favicon.png");
  for(const [key,host] of [["docs",D],["lab",L],["learn",T]])if(p==="/"+key||p.startsWith("/"+key+"/"))return redirect(host+(p.slice(key.length+1)||"/"));
  return send("Not found","text/plain",404);
 }
 if(site===T&&p==="/sitemap.xml")return sitemap([T+"/",T+"/en.html",T+"/fr.html"]);
 if(site===L&&/^\/learn(?:\/(?:index.html|en.html|fr.html)?)?$/.test(p))return redirect(T+"/"+p.split("/").slice(2).join(""));
 if(site===D&&p.startsWith("/agentfem/"))return redirect(D+p.slice(9));
 const base=site===D?docs:site===T?lab+"/learn":lab;
 const target=new URL(base+p+u.search);
 if(!target.href.startsWith(base+"/"))return send("Invalid path","text/plain",400);
 const headers=new Headers();
 for(const key of ["range","if-range"])if(req.headers.has(key))headers.set(key,req.headers.get(key));
 const res=await fetch(target,{method:req.method,headers,redirect:"manual"});
 if(res.status>=300&&res.status<400&&res.headers.has("location")){
  const next=new URL(res.headers.get("location"),target);
  if(!next.href.startsWith(base+"/"))return send("Unexpected upstream redirect","text/plain",502);
  return Response.redirect(site+next.href.slice(base.length),res.status);
 }
 const h=new Headers(res.headers);
 h.delete("set-cookie");
 const mime=h.get("content-type")||"";
 if(req.method==="HEAD"||res.status!==200||(!mime.includes("text/html")&&!["/sitemap.xml","/llms.txt"].includes(p)))return new Response(res.body,{headers:h,status:res.status});
 let s=await res.text();
 if(site===L&&p==="/sitemap.xml")s=s.replace(/<url>\s*<loc>https:\/\/lab\.haoming-luo\.com\/learn\/[^<]*<\/loc>[\s\S]*?<\/url>/g,"");
 s=rewrite(s);
 if(site===T)s=s.replaceAll('href="../','href="'+L+'/').replaceAll('src="../','src="'+L+'/');
 if(site===D)s=s.replaceAll('href="/agentfem/','href="/').replaceAll('src="/agentfem/','src="/');
 for(const k of ["content-length","content-encoding","etag","last-modified"])h.delete(k);
 return new Response(s,{headers:h});
}};

