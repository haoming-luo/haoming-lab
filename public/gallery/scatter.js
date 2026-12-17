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
  const index=x
  const a=field[index],b=field[index+(1+y)*241]
  ;[a,b,b-a].forEach((v,i)=>$('probe'+i).textContent=(v/10000).toFixed(4)+' pm')
 }
 function render(){
  const offset=0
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
  clearTimeout(handle);playing=false
  run.textContent=zh?'播放':'Play'
 }
 const first=JSON.parse($('initial-fields')?.textContent||'{}')
 const retry=$('retry')||document.createElement('button')
 const stride=26*241
 const pending=new Map()
 let ticket=0
 async function unpack(response,count){
  const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  if(bytes.byteLength!==count*stride*2)throw Error('size')
  const d=new Int16Array(bytes)
  for(let i=0;i<d.length;i++)if(i%241)d[i]+=d[i-1]
  return d
 }
 function get(key,n){
  const from=Math.floor(n/10)*10
  const id=key+from
  if(cache[id])return Promise.resolve(cache[id])
  if(n===114&&first[key]){
   const bytes=Uint8Array.from(atob(first[key]),c=>c.charCodeAt(0))
   return unpack(new Response(bytes),1).catch(()=>{
    delete first[key]
    return get(key,n)
   })
  }
  if(!pending.has(id)){
   const task=(async()=>{
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),20000)
    try{
     const resp=await fetch('fields/'+id+'.bin',{signal:controller.signal})
     if(!resp.ok)throw Error('http')
     return cache[id]=await unpack(resp,Math.min(10,201-from))
    }finally{clearTimeout(timer)}
   })()
   pending.set(id,task)
   task.then(()=>pending.delete(id),()=>pending.delete(id))
  }
  return pending.get(id)
 }
 const expanded=new Int16Array(50*241)
 async function display(){
  const n=+frame.value,key=axis,token=++ticket
  retry.hidden=true
  const wait=setTimeout(()=>{
   if(token!==ticket)return
   note.textContent=(zh?'加载第 '+(n+1)+' 帧，共 201 帧…':'Loading frame '+(n+1)+' of 201…')
   field=null
   ctx.forEach((c,i)=>{c.clearRect(0,0,241,49);$('probe'+i).textContent='—'})
   $('stamp').textContent=saved[n].toFixed(2)+' ps'
  },130)
  try{
   const part=await get(key,n)
   if(token!==ticket)return
   const offset=part.length===stride?0:n%10*stride
   expanded.set(part.subarray(offset,offset+stride))
   for(let j=26;j<50;j++)for(let i=0;i<241;i++)
    expanded[j*241+i]=expanded[(50-j)*241+i]*(key==='x'?1:-1)
   field=expanded
   run.disabled=frame.disabled=false
   note.textContent=''
   render()
   if(playing){
    if(n===200){stop();share();return}
    if(n%10===0||n===114)get(key,n+1).catch(()=>{})
    if(n<190&&n%10<6)get(key,n-n%10+10).catch(()=>{})
    clearTimeout(handle)
    handle=setTimeout(()=>{frame.value=n+1;display()},50)
   }
  }catch{
   if(token!==ticket)return
   stop();field=null
   ctx.forEach((c,i)=>{c.clearRect(0,0,241,49);$('probe'+i).textContent='—'})
   $('stamp').textContent='—'
   note.textContent=zh?'此帧未能加载。请重试，或下载下方 CSV。':'Could not load this frame. Retry or download the CSV.'
   retry.hidden=false
   frame.disabled=false
   run.disabled=true
  }finally{clearTimeout(wait)}
 }
 retry.onclick=()=>display()
 run.onclick=()=>{
  if(playing){stop();share();return}
  playing=true
  run.textContent=zh?'暂停':'Pause'
  if(+frame.value===200)frame.value=0
  display()
 }
 frame.oninput=()=>{stop();share();display()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();share()}})
 function select(key){
  clearTimeout(handle)
  axis=key
  field=null
  run.disabled=true
  buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.axis===key))
  const lim=axis==='x'?'0.6':'0.2'
  $('low').textContent='−'+lim+' pm'
  $('high').textContent='+'+lim+' pm'
  share();display()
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
