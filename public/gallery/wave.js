const get=id=>document.getElementById(id)
const samples=JSON.parse(get('wave-data').textContent)
const seek=get('station'), stage=get('wave-plot')
const meshes=document.querySelectorAll('[data-mesh]')
let n=40
function update(){
 const i=Number(seek.value),u=samples[n].u[i]
 const x=(i/n).toFixed(3)
 const value=(Math.abs(u)<.00005?0:u).toFixed(4)
 get('position').textContent=x+' m'
 get('disp').textContent=value+' μm'
 seek.setAttribute('aria-valuetext',x+' m, '+value+' μm')
 get('cursor').setAttribute('cx',40+400*i/n)
 get('cursor').setAttribute('cy',119-11*u)
 get('lang').search='?n='+n+'&i='+i
}
function change(count,index){
 n=count
 seek.max=n
 seek.value=index
 for(const b of meshes)b.setAttribute('aria-pressed',Number(b.dataset.mesh)===n)
 get('error').textContent=(samples[n].error*100).toFixed(4)+'%'
 get('steps').textContent=n*16
 get('dots').replaceChildren(...samples[n].u.map((v,i)=>{
 const c=document.createElementNS('http://www.w3.org/2000/svg','circle')
 c.setAttribute('cx',40+400*i/n)
 c.setAttribute('cy',119-11*v)
 c.setAttribute('r',n>80?1.35:n>40?2.2:3.2)
 return c
 }))
 update()
}
const p=new URLSearchParams(location.search)
const first=[20,40,80,160].includes(+p.get('n'))?+p.get('n'):40
const idx=Number(p.get('i'))
change(first,Number.isInteger(idx)&&idx>=0&&idx<=first?idx:0)
for(const b of meshes)b.onclick=()=>change(+b.dataset.mesh,Math.round(seek.value/n*b.dataset.mesh))
seek.oninput=update
stage.onclick=e=>{
 const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(stage.getScreenCTM().inverse()).x
 seek.value=Math.round((x-40)/400*n)
 update()
}
for(const b of document.querySelectorAll('[data-x]'))b.onclick=()=>{seek.value=n*b.dataset.x;update()}
