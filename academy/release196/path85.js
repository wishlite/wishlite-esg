(()=>{
 const map=document.querySelector('.steps85'),sample=document.getElementById('sample85')
 if(!map||!sample)return
 const steps=[...map.querySelectorAll('button')],panels=[...sample.children]
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const bar=document.createElement('div')
 bar.className='pathControl118'
 bar.innerHTML='<span aria-hidden="true"></span><button type="button" aria-label="暫停培育地圖動畫"></button>'
 map.after(bar)
 const toggle=bar.lastChild
 let n=0,paused=reduce.matches,visible=false,loop,elapsed=0,prev=null
 function show(i){
  n=i;elapsed=0;prev=null
  steps.forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===n));panels[j].hidden=j!==n})
  bar.firstChild.textContent='0'+(n+1)+'　／　05'
 }
 function tick(t){
  if(prev!==null)elapsed+=t-prev
  prev=t
  if(elapsed>=1200)show((n+1)%steps.length)
  loop=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(loop);prev=null
  const stop=paused||!visible||document.hidden||sample.contains(document.activeElement)||sample.querySelector('a:hover')
  toggle.textContent=paused?'▷　播放地圖':'Ⅱ　暫停地圖'
  toggle.setAttribute('aria-label',paused?'播放培育地圖動畫':'暫停培育地圖動畫')
  sample.setAttribute('aria-live',paused?'polite':'off')
  map.classList.toggle('running118',!stop)
  if(!stop)loop=requestAnimationFrame(tick)
 }
 function select(i){paused=true;show(i);sync()}
 steps.forEach((b,i)=>b.addEventListener('click',()=>select(i)))
 toggle.onclick=()=>{paused=!paused;show(n);sync()}
 for(const ev of ['mouseover','mouseout','focusin','focusout'])sample.addEventListener(ev,()=>queueMicrotask(sync))
 function follow(){
  if(location.hash==='#practice74')select(3)
  if(location.hash==='#learning-support74')document.getElementById('learning-support74').open=true
 }
 show(reduce.matches?2:0);sync();follow();addEventListener('hashchange',follow)
 document.addEventListener('visibilitychange',sync)
 reduce.addEventListener('change',()=>{paused=reduce.matches;sync()})
 new IntersectionObserver(([e])=>{visible=e.intersectionRatio>=.25;sync()},{threshold:[0,.25]}).observe(map)
})()
