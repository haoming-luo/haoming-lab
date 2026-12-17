const q=s=>document.querySelector(s),zh=document.documentElement.lang==='zh-CN'
if(new URLSearchParams(location.search).get('embed')==='1' && q('#scale,#station,#saved-time,#seconds')){
 const panel=q('#time-step')||q('section.panel')
 const title=q('h1'),main=q('main')
 const full=document.createElement('a')
 full.href=location.pathname
 full.target='_blank'
 full.rel='noopener'
 full.textContent=zh?'AgentFEM · 完整算例与数据 ↗':'AgentFEM · Full case & data ↗'
 const style=document.createElement('style')
 style.textContent='body>header,body>footer,main.sheet>:not(.keep){display:none}main.sheet{margin:14px auto;max-width:760px}main.sheet h1{font-size:clamp(19px,3vw,27px);margin:12px auto 16px}main.sheet .panel{padding:14px}main.sheet .panel svg{max-height:310px}main.sheet .panel p{margin:8px 0;line-height:1.45}'
 document.head.append(style)
 main.prepend(full,title,panel)
 for(const el of [full,title,panel])el.classList.add('keep')
}
if(q('#seconds')){
 const errors=JSON.parse(q('#time-step').dataset.error)
 function display(t){
 q('#stamp').textContent=t+' s'
 q('#seconds').value=t
 document.querySelectorAll('.reading').forEach((el,i)=>{
 const value=errors[i][t/10]
 el.textContent=value.toFixed(4)+' °C'
 document.querySelectorAll('.error-bar')[i].style.width=(value*100)+'%'
 })
 }
 q('#seconds').oninput=e=>display(+e.target.value)
 document.querySelectorAll('[data-time]').forEach(btn=>btn.onclick=()=>display(+btn.dataset.time))
 display(100)
}
if(q('#force')){
 const show=()=>{
 const f=Number(q('#force').value),d=f*200**3/(3*210000*(10*20**3/12))
 q('#load').textContent=f+' N'
 q('#tip').textContent=d.toFixed(3)+' mm'
 q('#curve').setAttribute('d',Array.from({length:81},(_,i)=>{let t=i/80;return (i?'L':'M')+(36+400*t)+' '+(66+150*d*t*t*(3-t)/2)}).join(' '))
 q('#arrow').setAttribute('transform','translate(436 '+(66+150*d)+')')
 q('#arrow').style.visibility=f?'visible':'hidden'
 }
 q('#force').oninput=show;show()
 const tabs=[...document.querySelectorAll('[data-filter]')]
 function filter(){
 const id=tabs.some(x=>x.dataset.filter===location.hash.slice(1))?location.hash.slice(1):'all'
 tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.filter===id))
 const normalize=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 const query=normalize(q('#search')?.value||'').trim().split(/\s+/).filter(Boolean)
 let matches=0
 document.querySelectorAll('[data-type]').forEach(el=>{
  const haystack=normalize(el.dataset.search+' '+el.textContent)
  el.hidden=(id!=='all'&&id!==el.dataset.type)||!query.every(term=>haystack.includes(term))
  if(!el.hidden)matches++
 })
 if(q('#matches'))q('#matches').textContent=matches?(zh?matches+' 项':matches+(matches===1?' result':' results')):(zh?'未找到，请换个关键词或分类。':'No matches. Try a different term or category.')
 q('#lang').hash=id
 }
 q('#search')?.addEventListener('input',filter)
 window.addEventListener('pageshow',filter)
 tabs.forEach(t=>t.onclick=()=>{location.hash=t.dataset.filter});window.onhashchange=filter;filter()
}
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
 const el=document.getElementById(b.dataset.copy),old=b.textContent
 try{await navigator.clipboard.writeText(el.innerText);b.textContent=zh?'已复制':'Copied'}
 catch{const r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent=zh?'已选中，请手动复制':'Selected · copy manually'}
 setTimeout(()=>b.textContent=old,2100)
})
