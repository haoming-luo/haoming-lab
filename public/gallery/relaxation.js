const selectTime = document.querySelector('#saved-time')
const points = [...document.querySelectorAll('[data-second]')]
const highlight = document.querySelector('#selection')
const start = Number(points[0].dataset.stress)
function select(i) {
    const point = points[i]
    const value = Number(point.dataset.stress)
    const time = point.dataset.second + ' s'
    const stress = (value/1000).toFixed(3) + ' kPa'
    document.querySelector('#seconds-label').textContent = time
    document.querySelector('#axial').textContent = stress
    document.querySelector('#loss').textContent = (100*(1-value/start)).toFixed(1) + '%'
    for (const coord of ['cx','cy']) highlight.setAttribute(coord,point.getAttribute(coord))
    selectTime.value = i
    selectTime.setAttribute('aria-valuetext', time + ', ' + stress)
    document.querySelector('#lang').search = '?t='+point.dataset.second
}
const shared = new URLSearchParams(location.search).get('t')
const index = points.findIndex(el=>el.dataset.second===shared)
select(index<0?10:index)
selectTime.oninput=()=>select(Number(selectTime.value))
document.querySelector('#relaxation-plot').addEventListener('click', e=>{
    const svg=e.currentTarget
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()).x
    const distance=i=>Math.abs(Number(points[i].getAttribute('cx'))-x)
    select(points.reduce((best,_,i)=>distance(i)<distance(best)?i:best,0))
})
document.querySelectorAll('[data-sample]').forEach(b=>b.onclick=()=>select(Number(b.dataset.sample)))
