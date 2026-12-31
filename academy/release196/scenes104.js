(()=>{
const el=document.querySelector('#l2-module-03');
if(!el)return;
const show=()=>{if(location.hash==='#l2-module-03'&&new URLSearchParams(location.search).get('case')==='farglory')el.querySelector('[data-index="1"]').click()};
show();window.addEventListener('hashchange',show);
})();
