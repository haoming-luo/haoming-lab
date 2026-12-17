// Haoming Luo, AgentFEM T3 v1, 06f253401100e56f1a2b (CC BY 4.0).
// Derived: hottest node minus 293.15 K, sampled every 10 s. No interpolation or online solve.
(() => {
  const curves = [[0,0.372014,0.958482,1.738474,2.705969,3.858126,5.193141,6.337618,7.447923,8.543881,9.630449,10.709423,11.781575,12.847261,13.906653,14.95984,16.006873,17.047788,18.082615,19.111382,20.134117,21.15085,22.161613,23.166435,24.16535,25.158391,26.14559,27.126981,28.102597,29.072471,30.036638,30.99513,31.94798,32.895222,33.836888,34.773011,35.703624,36.63092,37.552886,38.469426,39.38057,40.286351,41.1868,42.081948,42.971827,43.856468,44.735902,45.610159,46.479269,47.343264,48.202172,49.056025,49.904851,50.748681,51.587544,52.421469,53.250485,54.074621,54.893905,55.708367,56.518035],[0,0.372014,0.958482,1.738474,2.705969,3.858126,5.193141,6.337618,7.447923,8.543881,9.630449,10.709423,11.781575,12.847261,13.906653,14.95984,16.006873,17.047788,18.082615,19.111382,20.134117,21.15085,22.161613,23.166435,24.16535,25.158391,26.14559,27.126981,28.102597,29.072471,30.036638,29.722533,29.883673,30.129222,30.395916,30.668065,30.941025,31.213273,31.484271,31.753824,32.021858,32.288347,32.553286,32.816677,33.078524,33.338835,33.597616,33.854876,34.110624,34.364867,34.617614,34.868875,35.118656,35.366968,35.613818,35.859215,36.103168,36.345685,36.586774,36.826445,37.064704],[0,0.372014,0.958482,1.738474,2.705969,3.858126,5.193141,6.337618,7.447923,8.543881,9.630449,10.709423,11.781575,12.847261,13.906653,14.95984,16.006873,17.047788,18.082615,19.111382,20.134117,21.15085,22.161613,23.166435,24.16535,25.158391,26.14559,27.126981,28.102597,29.072471,30.036638,28.89469,28.533941,28.300585,28.108983,27.934274,27.766259,27.601516,27.43871,27.277065,27.116449,26.956809,26.79812,26.640371,26.483552,26.327657,26.172679,26.018615,25.865457,25.7132,25.56184,25.411371,25.261788,25.113085,24.965258,24.818301,24.672208,24.526976,24.382599,24.239071,24.096389]];
  const slider = document.querySelector('#heat-time');
  const values = document.querySelectorAll('.heat-values strong');
  const layer = document.querySelector('#heat-lines');
  const x = i => 38 + 6.7*i;
  const y = k => 180 - 2.8*k;
  function make(tag, attrs) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [attr, val] of Object.entries(attrs)) node.setAttribute(attr, val);
    return layer.appendChild(node);
  }
  function trace(series, start, end, color) {
    const points = series.slice(start,end+1).map((v,i)=>x(i+start)+','+y(v)).join(' ');
    make('polyline', {points,stroke:color,fill:'none','stroke-width':2.8});
  }
  trace(curves[0],0,30,'#bdcfd2');
  const palette = ['#efb371','#e1edee','#71dcda'];
  curves.forEach((s,i)=>trace(s,30,60,palette[i]));
  const cursor = make('line',{y1:12,y2:180,stroke:'#b5d2db',opacity:.55});
  const dots = palette.map(fill=>make('circle',{fill,r:5,stroke:'#080f12','stroke-width':1.5}));
  const time = document.querySelector('.heat-plot output');
  function draw() {
    const i = Number(slider.value)/10;
    cursor.setAttribute('x1',x(i));
    cursor.setAttribute('x2',x(i));
    time.textContent = slider.value + ' s';
    dots.forEach((node,j)=>{
      const rise = curves[j][i];
      values[j].textContent = rise.toFixed(2)+' K';
      node.setAttribute('cx',x(i));
      node.setAttribute('cy',y(rise));
    });
    slider.setAttribute('aria-valuetext', time.textContent + '; ' + Array.from(values,v=>v.parentNode.firstChild.textContent + ': ' + v.textContent).join('; '));
  }
  slider.addEventListener('input',draw);
  draw();
})();
