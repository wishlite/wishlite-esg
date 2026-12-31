(()=>{
 const list=[
 ['永續素養','重新認識生活中的材料','一杯咖啡喝完了，濾紙裡還留下什麼？從咖啡渣和餐桌上的牡蠣殼，找出日常生活裡能再次使用的材料。','M39 15A17 17 0 1 0 40 30 M39 6V15H30 M10 15L19 19L18 26L24 30L23 39','M25 25Q24 13 37 19Q35 31 25 25L33 21'],
 ['材料素養','理解循環再生的過程','從試管裡的碎片、粉末和纖維開始，比較材料整理前後的樣子。看看未使用的 NG 尿布裡，哪一部分能分離出來，變成可塑形的紙漿。','M6 7H20M9 7V35A4 4 0 0 0 17 35V7M27 7H41M30 7V35A4 4 0 0 0 38 35V7','M9 22H17M30 17H38M12 28H14M32 24L36 22M32 31L36 29'],
 ['工藝素養','學會用自己的感官判斷','揉咖啡香泥時，用手感判斷何時停止加水。做種子地球時，拿捏紙漿的水分與鬆緊，讓球體成形，也為種子留出發芽的空間。','M4 28H11L19 23H29Q34 23 30 28L22 30H32L41 24Q46 24 43 29L31 38H17L11 35H4ZM11 28V35','M14 18Q12 6 23 6Q35 6 33 18ZM19 12L22 10'],
 ['美感素養','培養個人的創作能力','移動砂石、留出空白，讓貝殼成為海岸風景的主角。再挑出名畫裡最有辨識度的線條與色塊，用拼磚重新構圖。','M8 8H25M8 8V39H39V24M18 30L20 22L36 6L42 12L26 28ZM20 22L26 28','M13 14H18V19H13ZM30 31H35V35H30ZM32 10L38 16'],
 ['生活素養','讓永續成為日常行動','把杯墊放上每天喝水的桌子，或把種子地球帶回家。依不同種子的需要持續照顧，記下從紙纖裡冒出新芽的那一天。','M24 24V14Q9 17 7 5Q22 3 24 14Q26 3 41 5Q38 18 24 14M35 31A11 11 0 1 1 13 31A11 11 0 1 1 35 31','M14 28L21 30L23 36L19 40M34 29L29 27L27 31L34 35']
 ]
 const dial=document.getElementById('literacies').firstElementChild,card=document.getElementById('literacyCard'),play=document.getElementById('literacyPlay')
 let active=0,timer,shown=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
 const items=list.map(([label,,,main,gold],slot)=>({label,slot,icon:'<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path stroke="#284f41" d="'+main+'"/><path stroke="#ac7728" d="'+gold+'"/></svg>'}))
 academyDial145(dial,items,'L1 五大素養','literacyCard',i=>{
 active=i
 card.innerHTML='<small>五大素養　'+(i+1)+' / 5　'+list[i][0]+'</small><h3>'+list[i][1]+'</h3><p>'+list[i][2]+'</p>'
 })
 function update(){
 clearInterval(timer)
 play.textContent=playing?'Ⅱ　暫停輪播':'▷　繼續輪播'
 card.setAttribute('aria-live',playing?'off':'polite')
 if(playing&&shown&&!document.hidden)timer=setInterval(()=>dial.querySelectorAll('button')[(active+1)%5].click(),8500)
 }
 function pause(){playing=false;update()}
 dial.addEventListener('click',e=>{if(e.isTrusted)pause()},true)
 dial.addEventListener('focusin',pause)
 play.onclick=()=>{playing=!playing;update()}
 document.addEventListener('visibilitychange',update)
 new IntersectionObserver(([e])=>{shown=e.intersectionRatio>=.45;update()},{threshold:[0,.45]}).observe(dial)
 update()
})()
