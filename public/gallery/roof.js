const canvas=document.getElementById('roof'), ctx=canvas.getContext('2d')
const mag=document.getElementById('scale')
const qs=new URLSearchParams(location.search)
let az=qs.has('angle')?Number(qs.get('angle')):39
if(!Number.isFinite(az)||az<0||az>90)az=39
if(qs.has('scale'))mag.value=qs.get('scale')
let grid
function render(){
 if(!grid)return
 const s=+mag.value
 document.getElementById('factor').textContent='×'+s
 document.getElementById('lang').search='?scale='+s+'&angle='+Math.round(az)
 document.querySelectorAll('[data-view]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.view)===az))
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2)
 canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
 ctx.scale(d,d)
 const phi=az*Math.PI/180,tilt=az===0?0:.49*Math.min(1,az/30)
 const sn=Math.sin(phi),cs=Math.cos(phi)
 function project(i,j,k){
  const [x,y,z,u,v,f]=grid[Math.abs(i)][Math.abs(j)]
  const X=Math.sign(i)*(x+k*u),Y=Math.sign(j)*(y+k*v),Z=z+k*f-20
  const depth=X*cs+Y*sn
  return [Y*cs-X*sn,depth*Math.sin(tilt)-Z*Math.cos(tilt),depth*Math.cos(tilt)+Z*Math.sin(tilt),f]
 }
 const ticks=Array.from({length:65},(_,i)=>i-32)
 const nodes=ticks.map(i=>ticks.map(j=>project(i,j,s)))
 const ratio=Math.min((w-42)/(50*sn+33*cs), (h-35)/(17*Math.cos(tilt)+(50*cs+33*sn)*Math.sin(tilt)))
 const points=nodes.flat()
 const cy=(Math.min(...points.map(a=>a[1]))+Math.max(...points.map(a=>a[1])))/2
 const xy=p=>[w/2+ratio*p[0],h/2+ratio*(p[1]-cy)]
 function path(row,color,width,fill=false){
  ctx.beginPath()
  row.forEach((p,k)=>k?ctx.lineTo(...xy(p)):ctx.moveTo(...xy(p)))
  if(fill){ctx.closePath();ctx.fillStyle=color;ctx.fill()}
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
 }
 function color(v){
  const a=[70,119,139],b=v<0?[250,164,83]:[118,245,220],f=Math.min(1,Math.abs(v)/(v<0?.302:.0453))
  return 'rgb('+b.map((v,i)=>Math.round(a[i]+f*(v-a[i]))).join(',')+')'
 }
 if(az!==0){
  const faces=[]
  for(let i=0;i<64;i++)for(let j=0;j<64;j++){
    const quad=[nodes[i][j],nodes[i+1][j],nodes[i+1][j+1],nodes[i][j+1]]
    faces.push([quad,quad.reduce((a,p)=>a+p[2],0),quad.reduce((a,p)=>a+p[3],0)/4,i,j])
  }
  faces.sort((a,b)=>a[1]-b[1])
  for(const [q,depth,v,i,j] of faces){
   path(q,color(v),1,true)
   if(i%4===0)path([q[0],q[3]],'#0b243e74',.9)
   if(j%4===0)path([q[0],q[1]],'#0b243e74',.9)
  }
 }
 if(s>0){
  ctx.setLineDash([4,5])
  path(ticks.map(j=>project(0,j,0)),'#ffffffbf',1.5)
  ctx.setLineDash([])
 }
 const section=nodes[32]
 ctx.lineCap='round'
 for(let j=0;j<64;j++)path([section[j],section[j+1]],az===0?color(section[j][3]):'#f5fcff',az===0?6:2)
 for(const index of [32,64]){
  const [x,y]=xy(section[index])
  ctx.beginPath();ctx.arc(x,y,5.5,0,Math.PI*2);ctx.fillStyle=color(section[index][3]);ctx.fill()
  ctx.strokeStyle='#071c22';ctx.lineWidth=2;ctx.stroke()
 }
}
mag.oninput=render
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{az=Number(b.dataset.view);render()})
let drag
canvas.onpointerdown=e=>{drag=[e.clientX,az];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){az=Math.min(90,Math.max(0,drag[1]+(e.clientX-drag[0])*120/canvas.clientWidth));render()}}
canvas.onlostpointercapture=()=>{drag=null}
new ResizeObserver(render).observe(canvas)
fetch('roof-grid.json').then(r=>r.json()).then(rows=>{grid=rows;render()}).catch(()=>{document.querySelector('#roof-error').hidden=false})
