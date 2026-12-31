/* Wishlite — one continuous reading direction, even without motion. */
const WLInk = (() => {
 const art={
 shell:['M19 47C8 42 6 30 15 21Q21 15 33 11C43 7 55 14 53 26Q53 32 48 35Q46 50 30 54Q20 57 19 47Z M21 43Q12 32 23 24T43 16Q53 22 43 32Q42 44 29 48Q24 50 21 43Z','M24 38Q26 29 34 27Q43 28 38 36Q31 44 24 38Z M13 47L9 50M13 53L15 56'],
 powder:['M7 33Q33 41 57 33Q52 53 32 53Q12 53 7 33Z M9 32Q18 30 24 24Q30 17 38 24Q45 29 55 32M25 21L37 9Q42 5 46 10Q48 14 44 17L37 23','M22 30l2-1m6-3 1 1m4 5 2-1m-9 1h1M18 41Q22 46 28 46'],
 stone:['M11 38C8 25 16 17 30 18Q48 17 52 29Q56 40 40 44Q20 47 11 38ZM10 33L11 43C16 57 49 56 53 41L53 33M23 31Q27 24 33 28Q39 24 42 31Q42 35 33 39Q25 35 23 31Z','M27 14Q30 10 27 6M36 15Q40 11 37 5M17 42l1 1m3-1 1 1'],
 gift:['M12 29V54H52V29M8 20H56V29H8Z M28 20V54M36 20V54M32 20C13 20 13 7 20 7Q27 6 32 20C46 19 53 6 43 7Q36 7 32 20','M38 24L46 33L53 35L49 44L41 40V34L38 24M18 24H10'],
 home:['M5 51H59M10 51V13H39V25M10 28H33M24 13V39M17 51V45Q26 42 35 45V51M39 35Q35 51 45 51Q55 51 51 35Z','M45 35Q43 22 51 14Q56 24 45 29M43 31Q31 30 33 23Q42 22 43 31M14 20L17 17M26 40Q24 37 27 34'],
 caps:['M9 20C9 9 42 9 42 20C42 31 9 31 9 20ZM9 20V31Q10 38 26 38M42 20V27M14 26V33M20 28V35M26 29V34M32 28V31M37 26V29','M25 40C25 29 56 29 56 40C56 50 25 51 25 40ZM25 40V48C25 58 56 58 56 48V40M31 47V51M37 49V53M43 49V53M49 47V51'],
 turtle:['M18 33C18 11 46 10 46 33C46 55 18 55 18 33Z M26 18C22 2 42 2 38 18M20 23Q6 20 5 37Q10 39 18 32M44 23Q58 20 59 37Q54 39 46 32M20 41Q11 46 17 54Q24 53 25 47M44 41Q53 46 47 54Q40 53 39 47M29 49L32 56 35 49M29 11v1m6-1v1','M25 28L32 24 39 28V37L32 41 25 37ZM32 24V17M25 28L20 25M39 28L44 25M25 37L20 40M39 37L44 40M32 41V48'],
 bag:['M10 49V29Q10 13 28 13Q46 13 46 29V50Q46 55 40 55H16Q10 55 10 49ZM21 14Q21 2 34 8L35 14M17 48V37Q17 33 22 33H34Q39 33 39 37V48ZM17 39H39M14 27H42','M43 26Q56 22 52 36M52 36Q44 38 51 46Q60 43 52 36ZM24 22L31 21M20 43h1'],
 material:['M7 33L21 10 43 23 29 46ZM10 29L26 38M20 40L21 54 48 51 45 25 40 26M31 43L38 42','M14 25L22 14 29 19 22 30ZM33 32L38 31 39 36 33 37ZM46 17L52 11 58 17 52 23Z'],
 design:['M10 9H51V52H10ZM15 15H28V28H15ZM34 17H44M34 22H40M15 34H28M15 40H25','M29 47L32 39 51 20 57 26 38 45ZM47 24L53 30M32 39L38 45'],
 field:['M5 30Q31 2 59 30Q32 58 5 30ZM21 30A11 11 0 1 0 43 30A11 11 0 1 0 21 30M32 25A5 5 0 1 0 37 30Q32 31 32 25Z','M31 12V6M17 15L13 10M46 15L50 10M23 51Q32 55 41 51'],
 plan:['M12 7H40L51 18V56H12ZM40 7V18H51M20 18H32M20 26H42M20 33H35','M24 44L30 50 44 38']
 }
 const icon=k=>'<svg class="inkIcon" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="32" cy="35" rx="26" ry="23" fill="#dce8d6" opacity=".6" stroke="none" transform="rotate(-23 32 35)"/>'+art[k].map((d,i)=>'<path pathLength="1" stroke="'+(i?'#ae7829':'#305c49')+'" d="'+d+'"/>').join('')+'</svg>'
 const line='<svg class="inkLink" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M2 14Q25 1 49 12T96 10M88 6L96 10 90 18" fill="none" pathLength="1" stroke="#b38b45" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
 const replay='<button type="button" class="inkAgain" aria-label="重播線條動畫">↻　重播</button>'
 function row(steps,interactive=false){
 return '<div class="inkStory">'+(interactive?'':'<div class="inkRow">')+steps.map(([k,label],i)=>'<div class="inkUnit" style="--i:'+i+'">'+(interactive?'<button type="button" aria-pressed="'+(!i)+'">':'')+icon(k)+'<span>'+label+'</span>'+(interactive?'</button>':'')+(i===steps.length-1?'':line)+'</div>').join('')+(interactive?'':'</div>')+'</div>'
 }
 function product(gift){
 const steps=gift?[['shell','牡蠣殼'],['powder','再生材料'],['stone','擴香石'],['gift','品牌禮盒'],['home','日常陪伴']]:[['caps','認識瓶蓋'],['turtle','挑選小海龜'],['bag','掛上書包']]
 return '<div class="inkBox">'+row(steps)+'<p>'+(gift?'把再生牡蠣殼做成品牌專屬的擴香石。每次添上香氣，收禮人也想起這份心意。':'孩子挑花色，大人陪著配掛繩。一起找找，龜殼上的斑紋像哪一種瓶蓋？')+'</p><div class="inkMeta"><div><b>SDG 12</b> 資源再利用　·　ESG 環境面'+(gift?'':'<br><b>SDG 4</b> 永續教育　·　ESG 社會面')+'</div>'+replay+'</div></div>'
 }
 function book(){return '<div class="inkBook">'+row([['material','材料實作'],['design','設計畫布'],['field','場域觀察'],['plan','個人提案']],true)+'</div>'}
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 function play(el){if(reduce.matches)return;el.classList.remove('inkRun');void el.offsetWidth;el.classList.add('inkRun')}
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);play(e.target)}}),{threshold:.42})
 function watch(el,add){if(el.nodeType!==1)return;const act=x=>add?io.observe(x):io.unobserve(x);if(el.matches('.inkStory'))act(el);el.querySelectorAll('.inkStory').forEach(act)}
 new MutationObserver(changes=>changes.forEach(c=>{c.removedNodes.forEach(n=>watch(n,false));c.addedNodes.forEach(n=>watch(n,true))})).observe(document.body,{childList:true,subtree:true})
 watch(document.body,true)
 document.addEventListener('click',e=>{
 const b=e.target.closest('.inkAgain')
 if(b){const target=b.closest('.inkBox,.book131').querySelector('.inkStory');play(target)}
 const mod=e.target.closest('#modules .list124 button')
 if(mod&&!reduce.matches)mod.querySelector('svg')?.animate([{transform:'translateY(0)'},{transform:'translateY(-4px)'},{transform:'translateY(0)'}],{duration:400})
 })
 return {product,book,replay}
})()
