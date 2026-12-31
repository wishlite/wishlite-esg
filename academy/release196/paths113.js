;(()=>{
const section=document.querySelector('#specializations74')
if(!section)return
const pictures=new URL('assets/',document.currentScript.src)
const examples=[
 ['教學','人才培育','campus104.png','孩子站在示範桌前，聽老師解說','咖啡渣也能畫出海浪嗎？','摸摸咖啡渣，你覺得它更像沙灘，還是浪花？練習用一個問題開場，帶孩子觀察顆粒，再用畫刀畫出自己的海。','台電親子活動','一堂海洋教育課'],
 ['企業永續','體驗設計','ase-family112.webp','日月光環教志工社親子展示瓶蓋作品','公司的瓶蓋，能讓全家一起做什麼？','讓孩子挑選小海龜的顏色，大人協助搭配繩結。練習把公司的瓶蓋回收倡議，設計成親子可以分工的任務。','日月光親子合照','一場企業親子工作坊'],
 ['材料創新','產品設計','inventec-denim86.webp','英業達家庭日攤位上展示舊牛仔褲、杯墊和再生布包','一條舊牛仔褲，怎麼捲成杯墊？','英業達 450 人企業日提供咖啡渣吊飾、牛仔布杯墊與牡蠣殼地球冰箱貼。試著保留布邊或縫線，讓人一眼認出杯墊的前身。','英業達家庭日','一件生活用品原型'],
 ['藝術創作','社會共創','sence115.png','浪形裝置提案，回收衣物編成捲浪','一件件舊衣，怎麼織成一道浪？','在高雄，我們和 VAST 把回收舊衣編進淨灘撿回的漁網。換你帶領《衣起造浪》，你會怎麼讓每個人都找得到自己織的那一段？','浪形裝置提案','一座共創裝置']
]
const coffeePreview=new URLSearchParams(location.search).get('focus')==='coffee'||location.search.includes('=coffee')
if(!coffeePreview)examples[0]=['教學','人才培育','farglory-family104.webp','遠雄文教公益基金會永續教育列車合照','球場的紅土，離開球場後去了哪裡？','遠雄永續教育列車把臺北大巨蛋紅土與多種循環材料帶進系列工作坊。練習將紅土變成盆器的故事，說到孩子也能轉述給家人聽。','遠雄永續教育列車','一堂材料故事課']
const stage=document.createElement('div')
stage.className='motion113'
const articles=[...section.querySelectorAll('.scenes85 article')]
const icons=articles.map(a=>a.querySelector('svg').outerHTML)
const names=articles.map(a=>a.querySelector('h3').textContent)
stage.innerHTML='<div class="dial113" role="group" aria-label="選擇專業方向"><svg class="orbit113" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="195" fill="none" stroke="#cfbc8a" stroke-dasharray="1 6" stroke-width="2"/><g><path d="M5 200A195 195 0 0 1 200 5" fill="none" stroke="#bc8b30" stroke-width="3"/><circle cx="200" cy="5" r="5" fill="#bc8b30"/></g></svg>'+
 examples.map(([a,b],i)=>'<button type="button" aria-label="'+names[i]+'" aria-controls="focus113" class="petal113 p'+i+'">'+icons[i]+'<span>'+a+'<br>'+b+'</span></button>').join('')+
 '<div class="core113" aria-hidden="true"><svg viewBox="0 0 64 50" fill="none" stroke="#405f42" stroke-width="3" stroke-linecap="round"><path fill="#c6d7af" d="M31 35Q8 34 6 12Q28 11 31 35Z"/><path fill="#f4d387" d="M31 30Q29 4 58 4Q55 27 31 30Z"/><path d="M18 22Q33 32 31 45M31 34Q33 25 45 15"/></svg><b>永續行動</b></div></div>'+
 '<div class="story113"><div id="focus113">'+examples.map(([a,b,img,alt,title,desc,label,result],i)=>'<article hidden><div class="frame113"><img loading="lazy" src="'+new URL(img,pictures)+'" alt="'+alt+'"><small>'+label+'</small></div><div class="eyebrow113">0'+(i+1)+'　'+names[i]+'　／　'+result+'</div><h3>'+title+'</h3><p>'+desc+'</p></article>').join('')+'</div><div class="transport113"><div class="track113" aria-hidden="true">'+examples.map(()=>'<i></i>').join('')+'</div><button type="button"></button></div></div>'
section.querySelector('.branch85').remove()
section.querySelector('.scenes85').replaceWith(stage)
section.querySelector('.head85 p').textContent='同樣從循環材料出發，你想把專長帶到哪裡？'
const buttons=[...stage.querySelectorAll('.petal113')],panels=[...stage.querySelectorAll('article')],toggle=stage.querySelector('.transport113 button'),ring=stage.querySelector('.orbit113 g')
const quiet=matchMedia('(prefers-reduced-motion: reduce)')
for(const [i,file,alt] of [[0,'paint119.webp','孩子在窗邊用畫刀堆出浪花，桌上放著咖啡渣'],[1,'turtle119.webp','日月光親子一起挑選回收瓶蓋製成的小海龜']]){
 const frame=panels[i].querySelector('.frame113');const soil=i===0&&!coffeePreview
 frame.classList.add('duo119')
 frame.innerHTML='<div class="action119"><img loading="lazy" src="'+new URL(soil?'../r6/assets/projects/dome-planter.webp':file,pictures)+'" alt="'+(soil?'大巨蛋紅土盆器':alt)+'"></div><div class="group119">'+frame.innerHTML+'</div>'
}
const denim=panels[2].querySelector('.frame113')
denim.classList.add('denim116')
const full=denim.querySelector('img').src
denim.innerHTML='<div>'+denim.innerHTML+'</div><div class="close116"><img loading="lazy" src="'+full+'" alt="同一張照片的局部，可看見圓杯墊一圈圈的牛仔布紋"><small>杯墊局部</small></div><a href="'+full+'" target="_blank" rel="noopener" aria-label="另開英業達家庭日完整原照"><span>看原照 ↗</span></a>'
const wave=panels[3].querySelector('.frame113')
wave.classList.add('pair115')
wave.innerHTML='<div>'+wave.innerHTML+'</div><div><img src="'+new URL('vast115.webp',pictures)+'" alt="高雄現場三人將藍白布條編進浪形骨架上的漁網"><small>高雄共創實拍</small></div>'
const scenes=[
 [...(coffeePreview?['咖啡渣','觀察顆粒','畫出海浪']:['球場紅土','觀察顆粒','說材料故事']),'M5 29Q10 19 19 19Q26 7 36 19L43 29Z M17 23h1m9-4h1m4 5h1','M25 14a8 8 0 1 1-16 0a8 8 0 1 1 16 0L37 29M15 13h1m3 3h1','M3 27Q11 29 17 16Q24 2 37 12Q26 11 27 20Q30 29 44 27M10 31Q20 31 23 24Q27 31 39 31'],
 ['回收瓶蓋','親子選色','海龜吊飾','M5 13a12 5 0 1 0 24 0a12 5 0 1 0-24 0v8a12 5 0 0 0 24 0v-8M11 18v6m6-5v6m6-7v6','M4 21a6 6 0 1 0 12 0a6 6 0 1 0-12 0M17 11a6 6 0 1 0 12 0a6 6 0 1 0-12 0M29 23a6 6 0 1 0 12 0a6 6 0 1 0-12 0','M14 19a10 9 0 1 0 20 0a10 9 0 1 0-20 0M21 10a4 4 0 1 1 6 0M15 14Q0 8 6 21L14 19M33 14Q48 8 42 21L34 19M17 26l-5 5m19-5 5 5'],
 ['牛仔布條','捲成圓墊','放杯試穩','M4 14L35 5L42 21L11 30ZM9 16L34 9M13 26L37 19','M24 18c-6-3-8 5 0 5c13 0 11-12 0-12c-18 0-17 18 0 18c24 0 24-24 0-24C3 5 1 21 9 28','M4 27Q23 33 43 27M10 10H33Q33 26 24 26H19Q10 26 10 10ZM33 12C46 8 42 21 32 20M18 6l1-3m6 3 1-3'],
 ['回收舊衣','編入漁網','共創海浪','M16 5Q23 14 30 5L42 12L37 19L32 16V31H14V16L9 19L4 12Z','M6 14L15 5M6 25L26 5M12 30L37 5M23 30L41 12M34 30L41 23M7 19L18 30M7 8L29 30M15 5L40 30M26 5L41 20M37 5L41 9','M3 29C21 30 9 1 37 8C21 8 22 28 44 28M9 32C20 30 17 17 24 11M17 32Q21 30 23 22Q26 32 39 32']
]
stage.querySelector('.track113').remove()
panels.forEach((panel,i)=>{
 const a=scenes[i]
 const strip=document.createElement('div')
 strip.className='sequence115'
 strip.innerHTML=a.slice(0,3).map((label,j)=>'<span style="--wait:calc(var(--cycle121) * '+j+' / 3)"><svg aria-hidden="true" viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="'+a[j+3]+'"/><path pathLength="1" d="'+a[j+3]+'"/></svg>'+label+'</span>').join('')
 panel.querySelector('.frame113').after(strip)
})
const meter=document.createElement('div')
meter.className='meter117'
meter.setAttribute('aria-hidden','true')
meter.innerHTML='<b></b><i></i><i></i><i></i><i></i>'
stage.querySelector('.transport113').prepend(meter)
const period121=3000
stage.style.setProperty("--cycle121",period121+"ms")
const bars=[...meter.querySelectorAll('i')]
const denimFocus=new URLSearchParams(location.search).get("focus")==="denim"
const focus119=new URLSearchParams(location.search).get('focus')
let n=['coffee','farglory'].includes(focus119)?0:focus119==='ase'?1:denimFocus?2:3, paused=quiet.matches,visible=false,angle=n*90,elapsed=0,last=0,frame=0
function show(i){
 angle+=((i-n+4)%4===3?-1:(i-n+4)%4)*90
 n=i;elapsed=0;last=0
 ring.style.transform='rotate('+angle+'deg)'
 meter.firstChild.textContent='0'+(n+1)+' / 04'
 buttons.forEach((b,j)=>{
  b.setAttribute('aria-pressed',i===j);panels[j].hidden=i!==j
  bars[j].style.setProperty('--fill',j===i?1:0)
 })
}
function tick(t){
 if(last)elapsed+=t-last
 last=t
 if(elapsed>=period121)show((n+1)%4)
 frame=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(frame);last=0
 toggle.textContent=paused?'▷　播放四個方向':'Ⅱ　暫停輪播'
 const stop=paused||document.hidden||!visible||panels.some(a=>a.contains(document.activeElement))
 stage.classList.toggle('still113',stop)
 if(!stop)frame=requestAnimationFrame(tick)
}
buttons.forEach((b,i)=>b.onclick=()=>{paused=true;show(i);sync()})
toggle.onclick=()=>{paused=!paused;sync()}
quiet.addEventListener('change',()=>{paused=quiet.matches;sync()})
document.addEventListener('visibilitychange',sync)
stage.addEventListener('focusin',sync)
stage.addEventListener('focusout',()=>queueMicrotask(sync))
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)stage.querySelectorAll("img").forEach(img=>img.loading="eager");sync()}).observe(stage)
show(n);sync()
document.querySelectorAll('#home .next92 a[href="#specializations74"]').forEach(a=>{
 const i=examples.findIndex(e=>a.textContent.includes(e[0]))
 if(i!==-1)a.addEventListener('click',()=>show(i))
})
if(denimFocus&&location.hash==='#specializations74'){
 window.addEventListener('load',()=>requestAnimationFrame(()=> (matchMedia('(max-width:760px)').matches?denim:section).scrollIntoView({block:'start',behavior:'instant'})),{once:true})
}
})()
