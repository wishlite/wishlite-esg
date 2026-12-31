(() => {
 const decks = [...document.querySelectorAll('[data-deck]')], reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const controllers = [];
 decks.forEach(deck => {
  const slides=[...deck.querySelectorAll('.w79-slide')], dots=[...deck.querySelectorAll('[data-index]')], count=deck.querySelector('.w79-count'), play=deck.querySelector('[data-play]');
  let manual=false, index=0, timer=null, startX=null, startY=null;
  function show(n){index=(n+slides.length)%slides.length;slides.forEach((s,i)=>{s.classList.toggle('is-active',i===index);s.setAttribute('aria-hidden',String(i!==index));});dots.forEach((d,i)=>d.setAttribute('aria-pressed',String(i===index)));count.textContent=(index+1)+' / '+slides.length;}
  function stop(){clearInterval(timer);timer=null;play.textContent=reduced.matches?'下一張':'播放';play.setAttribute('aria-pressed','false');play.setAttribute('aria-label',reduced.matches?'減少動態模式：下一張圖解':'播放圖解輪播');}
  function go(n){manual=true;stop();show(n);}
  function start(){controllers.forEach(c=>c.stop());if(reduced.matches){show(index+1);return;} play.textContent='暫停';play.setAttribute('aria-pressed','true');play.setAttribute('aria-label','暫停圖解輪播');timer=setInterval(()=>show(index+1),8000);}
  controllers.push({deck,stop,auto(){if(!manual&&!timer&&!reduced.matches)start();}});
  deck.classList.add('is-ready');show(0);
  deck.querySelector('[data-prev]').addEventListener('click',()=>go(index-1));
  deck.querySelector('[data-next]').addEventListener('click',()=>go(index+1));
  dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
  play.addEventListener('click',()=>{manual=!!timer;timer?stop():start();});
  deck.addEventListener('focusin',e=>{if(timer && !deck.contains(e.relatedTarget) && e.target.matches(':focus-visible') && e.target!==play){manual=true;stop();}});
  deck.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1));}});
  deck.querySelector('.w79-stage').addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY;},{passive:true});
  deck.querySelector('.w79-stage').addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;startX=null;startY=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)go(index+(dx<0?1:-1));},{passive:true});
  if(reduced.matches){play.textContent='下一張';play.setAttribute('aria-label','減少動態模式：下一張圖解');}
 });
 const pauseAll=()=>controllers.forEach(c=>c.stop());

 let scheduled=false;
 function choose(){
  scheduled=false;
  if(document.hidden||reduced.matches){pauseAll();return}
  let best=null,score=0;
  for(const c of controllers){
   const r=c.deck.getBoundingClientRect();
   const h=Math.min(innerHeight,r.bottom)-Math.max(80,r.top);
   if(r.height && h>0.33*Math.min(r.height,innerHeight-80) && h>score){best=c;score=h}
  }
  controllers.forEach(c=>{if(c!==best)c.stop()});
  best?.auto();
 }
 function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(choose)}}
 document.addEventListener('visibilitychange',()=>document.hidden?pauseAll():queue());
 document.addEventListener('scroll',queue,{passive:true,capture:true});
 window.addEventListener('resize',queue);
 window.addEventListener('hashchange',()=>{pauseAll();queue()});
 window.addEventListener('pageshow',queue);
 reduced.addEventListener?.('change',()=>{pauseAll();queue()});
 if('IntersectionObserver' in window){
  const ob=new IntersectionObserver(queue,{threshold:[0,.33,.5,.75,1]});
  controllers.forEach(c=>ob.observe(c.deck));
 }
 queue();
})();
