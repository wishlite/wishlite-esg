(()=>{
for(const el of document.querySelectorAll('.stop92')){
 const story=el.querySelector('.story92'),title=document.createElement('header')
 title.append(story.querySelector('.stamp92'),story.querySelector('h3'));story.prepend(title)
 const slides=[...el.querySelectorAll('.w79-slide')]
 const notes=slides.map(x=>x.lastElementChild)
 const box=story.querySelector('.link92')
 box.append(...notes)
 function show(){notes.forEach((node,i)=>node.hidden=!slides[i].classList.contains('is-active'))}
 show()
 const ob=new MutationObserver(show)
 slides.forEach(x=>ob.observe(x,{attributes:true,attributeFilter:['class']}))
}
const buttons=[...document.querySelectorAll('[data-place]')], panels=[...document.querySelectorAll('.idea92')]
buttons.forEach((button,i)=>button.addEventListener('click',()=>{
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 panels.forEach((p,j)=>p.hidden=i!==j)
}))
})()
