(()=>{
 const $=id=>document.getElementById(id)
 const t=(a,b)=>document.documentElement.lang==='zh-CN'?a:b
 const samples=JSON.parse($('examples').textContent)
 let key=['#roof','#roof-b'].includes(location.hash)?'roof':'wave',ref=location.hash==='#roof-b'?-.3086:-.302
 const buttons=prop=>[...document.querySelectorAll('[data-'+prop+']')]
 const fmt=x=>x===0?'0':x>=.001&&x<1e4?String(+x.toPrecision(4)):x.toExponential(2)
 function own(){
  const lines=$('numbers').value.trim().split(/\r?\n/)
  if(lines.length<2||lines.length>12)return []
  const rows=lines.map(line=>line.trim().split(/\s*,\s*|\s+/).map(v=>/^\+?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(v)?Number(v):NaN))
  return rows.every(([n,e,...rest],i)=>!rest.length&&Number.isSafeInteger(n)&&n>0&&n<=1e9&&e>=0&&e<1e10&&(e===0||e>=1e-100)&&(!i||n>rows[i-1][0]))?rows:[]
 }
 function draw(rows){
  const plot=$('trend')
  plot.hidden=rows.some(r=>!r[1])
  plot.style.display=plot.hidden?'none':'block'
  if(plot.hidden)return
  const xx=rows.map(r=>Math.log10(r[0])),yy=rows.map(r=>Math.log10(100*r[1]))
  const hi=Math.max(...yy)+.12,lo=Math.min(...yy)-.12
  const points=rows.map((r,i)=>[86+282*(xx[i]-xx[0])/(xx.at(-1)-xx[0]),131-102*(yy[i]-lo)/(hi-lo)])
  let svg=''
  for(const u of [0,.5,1]){
   const y=131-102*u
   svg+='<path d="M86 '+y+'h282" stroke="#365257"/><text x="78" y="'+(y+4)+'" text-anchor="end">'+fmt(10**(lo+(hi-lo)*u))+'%</text>'
  }
  svg+='<polyline points="'+points.join(' ')+'" fill="none" stroke="#83e1d5" stroke-width="2.5"/>'
  points.forEach(([x,y],i)=>{
   svg+='<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="#ffd29f"/>'
   if(i===0||i===rows.length-1)svg+='<text x="'+x+'" y="154" text-anchor="middle">'+rows[i][0]+'</text>'
  })
  plot.innerHTML='<g fill="#c4d8d9" font-size="12">'+svg+'<text x="222" y="154" text-anchor="middle">N · log / log</text></g>'
 }
 function render(){
  buttons('case').forEach(b=>{const on=key===b.dataset.case;b.setAttribute('aria-pressed',on);$(b.dataset.case+'-note').hidden=!on})
  buttons('ref').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ref===ref))
  const rows=key==='own'?own():key==='roof'?samples.roof.map(([n,v])=>[n,Math.abs((v-ref)/ref)]):samples.wave
  $('results').hidden=!rows.length
  if(!rows.length){
   $('finding').textContent=t('请检查两列：N 须为递增正整数（≤ 10⁹），误差填非负小数，不带 %。','Check both columns: increasing positive integers N ≤ 10⁹ and nonnegative decimal errors without %.')
   return
  }
  const data=rows.map(([n,e],i)=>{
   const [m,d]=rows[i-1]||[]
   return [n,e,d&&e?(Math.log(d)-Math.log(e))/Math.log(n/m):null]
  })
  $('finding').textContent=t('最后一组相对误差：','Last relative error: ')+fmt(100*data.at(-1)[1])+'%'
  $('results').querySelector('tbody').innerHTML=data.map(([n,e,p])=>'<tr><td>'+n+'</td><td>'+fmt(100*e)+'%</td><td>'+(p===null?'—':fmt(p))+'</td></tr>').join('')
  $('scope').textContent=key==='wave'?t('网格变细的同时，时间步长也减半了。这里算出的 p 不能单独归因于空间离散。','The time step halves as the mesh is refined. These rates cannot be attributed to spatial discretisation alone.'):key==='roof'?t('两个参考值都来自数值计算。只换参考值，误差和 p 就会改变，屋盖的计算位移并没有变。','Both references are numerical. Changing the reference changes the errors and rates, not the computed displacements.'):t('请用同一个物理量和参考值比较各组数据。零误差不能取对数，此时只显示表格。','Use the same quantity and reference throughout. Zero errors cannot be plotted on a log scale; the table remains available.')
  $('back').hidden=key==='own'
  $('back').href=key+t('.html','-en.html')
  const out=['case,reference_m,N,relative_error,observed_p',...data.map(r=>[key,key==='roof'?ref:'',...r].join(','))]
  $('csv').href='data:text/csv;charset=utf-8,'+encodeURIComponent(out.join('\n')+'\n')
  draw(data)
  $('lang').hash=key==='roof'?(ref===-.3086?'roof-b':'roof'):''
  if(key!=='own' && location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+location.search+(key==='roof'?'#'+(ref===-.3086?'roof-b':'roof'):''))
 }
 buttons('case').forEach(b=>b.onclick=()=>{key=b.dataset.case;render()})
 buttons('ref').forEach(b=>b.onclick=()=>{ref=+b.dataset.ref;render()})
 $('numbers').oninput=render
 render()
})()
