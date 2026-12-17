(()=>{
 const $=id=>document.getElementById(id)
 const zh=document.documentElement.lang==='zh-CN'
 const saved=JSON.parse($('saved-ps').textContent)
 const frame=$('frame'),run=$('run'),note=$('scatter-note')
 const maps=[...document.querySelectorAll('#scatter canvas')]
 const marks=document.querySelectorAll('.mark')
 const buttons=document.querySelectorAll('[data-axis]')
 const ctx=maps.map(c=>c.getContext('2d'))
 const images=ctx.map(c=>c.createImageData(241,49))
 const cache={},query=new URLSearchParams(location.search)
 let axis,field,playing=false,handle=0,x=80,y=32
 if(query.has('frame')&&/^\d{1,3}$/.test(query.get('frame')))frame.value=query.get('frame')
 function share(){
  const search='?axis='+axis+'&frame='+frame.value
  $('lang').search=search
  if(location.protocol.startsWith('http'))history.replaceState(null,'',search)
 }
 function probe(){
  $('receiver').textContent='('+x*5+', '+y*5+') nm'
  marks.forEach(m=>{m.style.left=x/240*100+'%';m.style.top=(1-y/48)*100+'%'})
  if(!field)return
  const index=+frame.value*50*241+x
  const a=field[index],b=field[index+(1+y)*241]
  ;[a,b,b-a].forEach((v,i)=>$('probe'+i).textContent=(v/10000).toFixed(4)+' pm')
 }
 function render(){
  const offset=+frame.value*50*241
  $('stamp').textContent=saved[+frame.value].toFixed(2)+' ps'
  const limit=axis==='y'?2000:6000
  for(let c=0;c<3;c++){
   const rgba=images[c].data
   for(let row=0;row<49;row++)for(let j=0;j<241;j++){
    const i=offset+j,b=field[i+(49-row)*241],a=field[i]
    const v=c===0?a:c===1?b:b-a
    const w=Math.min(1,Math.abs(v)/limit),n=(row*241+j)*4
    rgba[n]=12+w*(v>0?243:52)
    rgba[n+1]=26+w*(v>0?148:186)
    rgba[n+2]=35+w*(v>0?52:195)
    rgba[n+3]=255
   }
   ctx[c].putImageData(images[c],0,0)
  }
  probe()
 }
 function stop(){
  clearInterval(handle);playing=false
  run.textContent=zh?'播放':'Play'
 }
 run.onclick=()=>{
  if(playing){stop();share();return}
  playing=true
  run.textContent=zh?'暂停':'Pause'
  if(+frame.value===200){frame.value=0;render()}
  handle=setInterval(()=>{
   if(!field)return
   frame.value=+frame.value+1
   render()
   if(+frame.value===200){stop();share()}
  },50)
 }
 frame.oninput=()=>{stop();render();share()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();share()}})
 async function load(key){
  const r=await fetch('scatter-'+key+'.bin')
  if(!r.ok)throw Error()
  const bytes=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  if(bytes.byteLength!==201*50*241*2)throw Error()
  return new Int16Array(bytes)
 }
 async function select(key){
  axis=key
  field=null
  frame.disabled=run.disabled=true
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.axis===key))
  note.textContent=zh?'正在读取位移场…':'Loading fields…'
  ctx.forEach((c,i)=>{c.clearRect(0,0,241,49);$('probe'+i).textContent='—'})
  const lim=axis==='x'?'0.6':'0.2'
  $('low').textContent='−'+lim+' pm'
  $('high').textContent='+'+lim+' pm'
  try{
   const data=await(cache[key]??=load(key))
   if(axis!==key)return
   field=data
   frame.disabled=run.disabled=false
   note.textContent=''
   render();share()
  }catch{
   delete cache[key]
   if(axis!==key)return
   stop()
   note.textContent=zh?'读取失败。请用新版浏览器重试，或下载下方 CSV。':'Could not load the fields. Try a recent browser or download the CSV.'
  }
 }
 buttons.forEach(b=>b.onclick=()=>select(b.dataset.axis))
 $('outline').onchange=e=>$('inclusion').hidden=!e.target.checked
 $('origin').onclick=()=>{x=80;y=32;probe()}
 maps.forEach(c=>{
  c.onclick=e=>{
   const b=c.getBoundingClientRect()
   x=Math.max(0,Math.min(240,Math.round(240*(e.clientX-b.left)/b.width)))
   y=Math.max(0,Math.min(48,Math.round(48*(b.bottom-e.clientY)/b.height)))
   probe()
  }
  c.onkeydown=e=>{
   const d={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key]
   if(!d)return
   e.preventDefault()
   x=Math.max(0,Math.min(240,x+d[0]));y=Math.max(0,Math.min(48,y+d[1]));probe()
  }
 })
 probe();select(query.get('axis')==='y'?'y':'x')
})()
