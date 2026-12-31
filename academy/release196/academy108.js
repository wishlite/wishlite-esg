(()=>{
const map=document.querySelector('.matrix108')
if(!map||!('IntersectionObserver' in window))return
const watch=new IntersectionObserver(items=>{if(items.some(i=>i.isIntersecting)){map.classList.add('enter108');watch.disconnect()}},{threshold:.16})
watch.observe(map)
})()
