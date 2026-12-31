(()=>{
 if(!('IntersectionObserver' in window))return;
 const watch=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    entry.target.classList.add('draw');
    watch.unobserve(entry.target);
  }
 },{threshold:.14});
 document.querySelectorAll('.kit,.aim,.pathmap,.sample,.topic').forEach(node=>watch.observe(node));
})();
