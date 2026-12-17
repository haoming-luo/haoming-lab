const $=s=>document.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d'),slider=$('input'),play=$('#play'),zh=document.documentElement.lang==='zh-CN';
let frames,i=140,timer;
$('#stage').textContent=zh?'正在读取仿真结果…':'Loading saved profiles…';
document.querySelectorAll('[data-i]').forEach(b=>b.disabled=true);
function draw(){
 if(!frames)return;
 const w=canvas.clientWidth,h=canvas.clientHeight,d=devicePixelRatio,s=Math.min(w/378,h/99);
 canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
 ctx.scale(d,d);ctx.translate(w/2,h/2-35*s);
 function line(points,color,width,dash=[]){
 ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=width;
 points.forEach(([x,y],j)=>j?ctx.lineTo(x*s,-y*s):ctx.moveTo(x*s,-y*s));ctx.stroke()}
 for(let x=-180;x<=180;x+=20)line([[x,10],[x,-80]],'#21343c',1);
 for(let z=0;z>=-80;z-=20)line([[-180,z],[180,z]],'#21343c',1);
 const profile=n=>[...frames[n].slice(1).reverse().map(([x,z])=>[-x,z]),...frames[n]];
 line(profile(70),'#ffbc72',2,[6,5]);line(profile(i),'#83e9dc',3);
 const [x,z]=frames[i][175];
 for(const side of [-1,1]){ctx.beginPath();ctx.arc(side*x*s,-z*s,4,0,Math.PI*2);ctx.fillStyle='#ecfffa';ctx.fill()}
 if(i>70){const [x0,z0]=frames[70][175],drop=z0-z;
 line([[x0,z0],[134,z0],[134,z],[x,z]],'#ffc685',1.4);
 ctx.font='bold '+(w<570?11:16)+'px system-ui';ctx.fillStyle='#ffc685';ctx.textAlign='right';
 ctx.fillText(drop.toFixed(2)+' mm',178*s,w<650?drop*s+18:Math.max(20,(drop*.5)*s+5))}
 $('#stage').textContent=(zh?['起始','冲压','冲压到底','卸载中','卸载后']:['Start','Drawing','Full stroke','Unloading','Released'])[i===0?0:i<70?1:i===70?2:i<140?3:4];
 $('#count').textContent=(zh?'帧 ':'Frame ')+(i+1)+' / 141';slider.value=i+1;
 $('#lang').href=(zh?'index.html':'zh.html')+'?frame='+(i+1);
 document.querySelectorAll('[data-i]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i))}
function stop(){clearInterval(timer);timer=null;play.textContent=zh?'播放':'Play'}
function select(n){stop();i=n;draw()}
fetch('profiles.json').then(r=>r.json()).then(data=>{
 if(data.length!==141)throw Error();frames=data;
 const f=Number(new URLSearchParams(location.search).get('frame'));if(Number.isInteger(f)&&f>=1&&f<=141)i=f-1;
 slider.disabled=play.disabled=false;slider.oninput=()=>select(+slider.value-1);
 document.querySelectorAll('[data-i]').forEach(b=>{b.disabled=false;b.onclick=()=>select(+b.dataset.i)});
 play.onclick=()=>{if(timer)return stop();if(i===140)i=0;draw();play.textContent=zh?'暂停':'Pause';timer=setInterval(()=>{i++;draw();if(i>=140)stop()},64)};
 new ResizeObserver(draw).observe(canvas);draw()
}).catch(()=>{$('#stage').textContent=zh?'未能读取数据，请刷新页面':'Could not load profiles. Please reload.'})
