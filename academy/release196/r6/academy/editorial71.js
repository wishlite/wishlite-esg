(()=>{
 const p=new URLSearchParams(location.search);
 if(p.get('review')==='1'||p.get('look')==='photos'||p.get('layout')==='before')document.body.classList.add('technical-review');
 function reveal(){const dest=document.getElementById(location.hash.slice(1));if(!dest)return;let parent=dest.parentElement,opened=false;while(parent){if(parent.matches('details.editorial-extra')&&!parent.open){parent.open=true;opened=true}parent=parent.parentElement}if(opened)requestAnimationFrame(()=>dest.scrollIntoView({block:'start'}))}
 window.addEventListener('hashchange',reveal);reveal();
})();
