const q=s=>document.querySelector(s),zh=document.documentElement.lang==='zh-CN'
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
 document.querySelectorAll('[data-type]').forEach(el=>el.hidden=id!=='all'&&id!==el.dataset.type)
 q('#lang').hash=id
 }
 tabs.forEach(t=>t.onclick=()=>{location.hash=t.dataset.filter});window.onhashchange=filter;filter()
}
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
 const el=document.getElementById(b.dataset.copy),old=b.textContent
 try{await navigator.clipboard.writeText(el.innerText);b.textContent=zh?'已复制':'Copied'}
 catch{const r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent=zh?'已选中，请手动复制':'Selected · copy manually'}
 setTimeout(()=>b.textContent=old,2100)
})
