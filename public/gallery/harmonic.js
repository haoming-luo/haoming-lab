(()=>{
 const $=id=>document.getElementById(id)
 const zh=document.documentElement.lang==='zh-CN'
 const rows=JSON.parse($('phasors').textContent)
 const tabs=[...document.querySelectorAll('[data-frequency]')]
 let current,request,start
 const phase=$('phase')
 function at(deg){
  const a=deg*Math.PI/180,force=Math.cos(a)
  return [1000*(current[2]*force-current[3]*Math.sin(a)),force]
 }
 function position(deg){
  const [u,f]=at(deg)
  return [220+52*u,127-93*f]
 }
 function render(){
  const [u,f]=at(phase.value),[x,y]=position(phase.value)
  $('point').setAttribute('cx',x)
  $('point').setAttribute('cy',y)
  $('angle').textContent=phase.value+'°'
  $('instant').textContent=[u,f].map((v,i)=>(Math.abs(v)<.0005?0:v).toFixed(3)+(i?' kN':' mm')).join(' · ')
 }
 function select(i){
  current=rows[i]
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  const [f,,,,amp,lag,work]=current
  ;[work,work*f,amp,lag].forEach((v,j)=>$('stat'+j).textContent=v.toFixed(j===3?2:3)+[' J',' W',' mm','°'][j])
  $('loop').setAttribute('points',Array.from({length:361},(_,j)=>position(j).join(',')).join(' '))
  $('lang').search='?hz='+f
  if(location.protocol.startsWith('http'))history.replaceState(null,'','?hz='+f)
  render()
 }
 function tick(t){
  phase.value=Math.round(((t-start)*.072+360)%360)
  render()
  request=requestAnimationFrame(tick)
 }
 function toggle(on){
  cancelAnimationFrame(request)
  request=null
  $('play').textContent=on?(zh?'暂停':'Pause'):(zh?'播放':'Play')
  if(on){start=performance.now()-Number(phase.value)/.072;request=requestAnimationFrame(tick)}
 }
 phase.oninput=()=>{toggle(false);render()}
 $('play').onclick=()=>toggle(!request)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)toggle(false)})
 tabs.forEach((b,i)=>b.onclick=()=>select(i))
 const target=Number(new URLSearchParams(location.search).get('hz'))
 const idx=rows.findIndex(r=>r[0]===target)
 select(idx<0?2:idx)
})()
