;(()=>{
 const el=document.querySelector('.start124'),links=[...el.querySelectorAll('.ways124 a')],btn=el.querySelector('button'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let i=0,timer,visible=false,paused=reduce.matches,focus=false,hover=false
 function update(){
 clearTimeout(timer)
 links.forEach((x,j)=>x.classList.toggle('lit124',i===j))
 btn.textContent=paused?'播放動畫':'暫停動畫'
 if(visible&&!paused&&!focus&&!hover&&!document.hidden)timer=setTimeout(()=>{i=(i+1)%3;update()},3100)
 }
 links.forEach((x,j)=>{
 x.onfocus=()=>{focus=true;i=j;update()};x.onblur=()=>{focus=false;update()}
 x.onmouseenter=()=>{hover=true;i=j;update()};x.onmouseleave=()=>{hover=false;update()}
 })
 btn.onclick=()=>{paused=!paused;update()}
 reduce.onchange=()=>{paused=reduce.matches;update()}
 document.addEventListener('visibilitychange',update)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(el)
 update()
})()
