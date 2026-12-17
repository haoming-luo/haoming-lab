(()=>{
 const $=id=>document.getElementById(id)
 const canvas=$('mode-canvas'),ctx=canvas.getContext('2d'),play=$('play'),phase=$('phase')
 const tabs=[...document.querySelectorAll('[data-mode]')]
 const chinese=document.documentElement.lang==='zh-CN'
 const initial=Number(new URLSearchParams(location.search).get('mode'))
 let active=Number.isInteger(initial)&&initial>=1&&initial<=6?initial:1
 let data,angle=0,request,start
 function render(){
  if(!data)return
  const scale=58*Math.cos(angle*Math.PI/180)
  const points=data[active-1].map(([dx,dy],i)=>[96+(i%49)*20+scale*dx,311-Math.floor(i/49)*24-scale*dy])
  ctx.clearRect(0,0,1200,430)
  const line=(ids,color,width,fill)=>{
   ctx.beginPath()
   ids.forEach(i=>ctx.lineTo(...points[i]))
   if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
  }
  const rows=Array.from({length:9},(_,i)=>Array.from({length:49},(_,j)=>49*i+j))
  const fill=ctx.createLinearGradient(96,0,1080,0)
  fill.addColorStop(0,'#183948');fill.addColorStop(1,'#26615e')
  line([...rows[0],...rows.map(r=>r[48]),...rows[8].slice().reverse(),...rows.map(r=>r[0]).reverse()],'#92f1dc',4,fill)
  rows.forEach((r,i)=>line(r,i%2?'#376363':'#6ba8a6',i%2?1:2))
  for(let i=0;i<=48;i+=2)line(rows.map(r=>r[i]),'#6ba8a6',2)
  ctx.strokeStyle='#b9d3dc';ctx.lineWidth=2.5;ctx.setLineDash([12,10]);ctx.strokeRect(96,119,960,192);ctx.setLineDash([])
  ctx.beginPath();ctx.moveTo(94,96);ctx.lineTo(94,334)
  for(let y=105;y<=330;y+=24){ctx.moveTo(92,y);ctx.lineTo(71,y+15)}
  ctx.lineWidth=5;ctx.stroke()
  ctx.fillStyle='#ffc88e';ctx.beginPath();ctx.arc(...points[244],10,0,2*Math.PI);ctx.fill()
  phase.value=Math.round(angle);$('angle').textContent=phase.value+'°'
 }
 function select(n){
  active=n
  tabs.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.mode===active))
  $('kind').textContent=tabs[active-1].dataset.motion+' · '+tabs[active-1].querySelector('span').textContent
  $('lang').search='?mode='+n
  if(location.protocol.startsWith('http'))history.replaceState(null,'','?mode='+n)
  render()
 }
 function tick(now){
  angle=((now-start)*.12+360)%360
  render()
  request=requestAnimationFrame(tick)
 }
 function toggle(on){
  cancelAnimationFrame(request);request=null
  play.textContent=on?(chinese?'暂停':'Pause'):(chinese?'播放':'Play')
  if(on){start=performance.now()-angle/.12;request=requestAnimationFrame(tick)}
 }
 tabs.forEach(b=>b.onclick=()=>select(+b.dataset.mode))
 phase.oninput=()=>{toggle(false);angle=+phase.value;render()}
 play.onclick=()=>toggle(!request)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)toggle(false)})
 select(active)
 fetch('modes.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{
  data=d;render();play.disabled=phase.disabled=false
 }).catch(()=>{$('kind').textContent=chinese?'振型未加载，请刷新。':'Reload to fetch the mode shapes.'})
})()
