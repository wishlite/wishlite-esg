(()=>{
const root=new URL('./',document.currentScript.src),url=p=>new URL(p,root).href
const groups=['全部','企業與品牌','親子共創','校園與社區']
const data=[
[1,"twse","證交所","twse.jpg",50,"地球特攻隊｜從辦公桌談減廢","從咖啡渣、回收塑膠到牡蠣殼，證交所同仁用三種材料探索辦公室減廢。","材料選擇","替同事挑一種每天會遇到的材料，用一句話把它的來處和新用途連起來。",1,"同一個減廢主題，如何讓不同辦公室的同仁都能參與？","Wishlite 在台北 101 和板橋兩個據點規劃系列工作坊。從沖煮後的咖啡渣談起，再讓同仁用回收塑膠製作香氛便條夾，把材料再利用帶回辦公桌。","https://wishlite.com.tw/service/detail/34","5A_ER8ZQrLM","看系列工作坊"],
[2,"farglory","遠雄文教公益基金會","/assets/farglory-family104.webp",65,"永續教育列車｜大巨蛋紅土再生","Wishlite 把球場紅土做成盆器，也用牡蠣殼等循環材料，串起一系列永續工作坊。","系列課程設計","選一種在地材料，分別替親子和員工設計開場問題。想想哪個步驟可以讓孩子自己決定，哪個細節能喚起員工對場地的記憶。",4,"離開球場的紅土，怎麼讓人記住一座大巨蛋？","Wishlite 將大巨蛋紅土與牡蠣殼粉結合，製作多肉盆器與水磨石擴香牌。參與者從觀察顆粒到親手創作，能在作品表面找到球場留下的紋理。","https://wishlite.com.tw/service/detail/38","https://www.facebook.com/share/v/1FcAGNZjSB/?mibextid=wwXIfr","看基金會官方影片"],
[2,"inventec","英業達","inventec16.jpg",51,"企業家庭日的 450 份手作","三款手作、六個梯次。員工和孩子一起把咖啡渣、牛仔布與牡蠣殼做成生活小物。","體驗設計","試排一個 30 分鐘梯次，標出孩子可以自己完成的步驟，以及下一組家庭入座前需要預留的整理時間。",2,"一場大型家庭日，怎麼讓每一桌的孩子都有機會動手？","Wishlite 為英業達準備 450 份手作材料，分梯帶領家庭製作咖啡渣吊飾、牛仔布杯墊與牡蠣殼地球冰箱貼。","https://wishlite.com.tw/service/detail/40","bF7cMzq6II8","看企業日影片"],
[1,"ase","日月光","/assets/ase-family112.webp",100,"公司收集的瓶蓋，變成小海龜","日月光同仁收集瓶蓋，Wishlite 將它們做成小海龜和票卡夾，讓親子一起搭配吊飾。","案例分析","比較兩種開場。先發一隻小海龜，或先拿出同仁收集的瓶蓋，哪一種更能讓孩子說出作品的來歷？",3,"瓶蓋交出去以後，同仁怎麼知道它去了哪裡？","Wishlite 把日月光收集的瓶蓋轉化成小海龜與票卡夾吊飾。在環教志工社的親子場，孩子從桌上挑選小海龜，搭配喜歡的繩色，把家人參與的回收行動帶在身上。","https://wishlite.com.tw/service/detail/35","PXYtx1-aiCw","看瓶蓋再生影片"],
[1,"loccitane","歐舒丹","projects/loccitane.webp",63,"把空瓶的顏色戴在身上","歐舒丹回收瓶保留了原本的色彩。參與者挑選、搭配，串成自己的手鍊或項鍊。","品牌提案","挑一個能辨識品牌的材料特徵，設計一個讓參與者親自做選擇的步驟，並說明它如何傳達品牌的回收行動。",5,"一只用完的保養瓶，還有哪些特徵值得留下？","Wishlite 把回收瓶清洗、分類、剪裁，整理成能自由搭配的彩色素材。參與者從瓶身原有的顏色出發，把熟悉的包裝變成各有特色的日常飾品。","https://wishlite.com.tw/blog/article/46"],
[3,"airport","桃園國際機場","projects/airport.webp",57,"從機場辦公室到社區的種子地球","桃園機場提供回收紙，Wishlite 串聯鄰近小學與社福單位，做出能帶回家種植的種子地球。","修訂提案","如果孩子問「回家要怎麼種？」試著修改活動結尾，讓孩子離場前能說出第一個照顧步驟。",6,"一張辦公室回收紙，可以把哪些人連在一起？","Wishlite 把機場辦公室回收紙製成再生紙漿，帶領學校和社福單位的參與者包入種子、塑成地球。作品可以帶回家種植，讓紙張再利用的故事延續到每天的照顧與觀察。","https://wishlite.notion.site/6ec7c8114a554cd8ac3f09e537b536ea","https://www.youtube.com/watch?v=KJUVS6GGCtg","看世界地球日報導"],
[3,"","台電 × 大鵬國小","/assets/campus104.png",50,"台電與海同行｜畫出家鄉的海","在萬里大鵬國小，孩子從桌邊示範回到畫板，用咖啡渣的顆粒畫出海岸的紋理。","校園提案","從學校附近的景色找一個題目，寫下一句開場提問，再設計一個讓孩子自由試畫的環節。",5,"同樣看過一次示範，怎麼讓每個孩子畫出不同的海？","在台電「與海同行」海洋環境教育課程中，Wishlite 帶孩子觀察咖啡渣的粗細，再用顏色和肌理表現海洋。作品並排時，每幅畫的海岸線、浪花和色調都不同。","https://wishlite.com.tw/blog/article/43"],
[3,"","台電 × 社區長者","/assets/community104.jpg",50,"台電與海同行｜長者的水晶樹","用牡蠣殼再製的盆器當底座，長者親手調整枝葉，讓每棵水晶樹長出自己的姿態。","場域觀察","觀察一位停下手的參與者，先問他想怎麼調整。試著分辨什麼時候要示範，什麼時候留時間讓他自己試。",4,"同桌的人速度不同，帶領者什麼時候該伸手？","台電「與海同行」走進社區，Wishlite 將牡蠣殼再製成小盆器。長者圍桌整理枝葉，帶領者走到桌旁個別協助，讓大家依自己的步調完成水晶樹。","https://wishlite.com.tw/blog/article/43"]
]
const modules=['','循環材料','兩天實體工作坊','案例賞析','場域學習','個人創作','成果回饋']
const photo=([,k,name,path,y,title])=>'<img loading="lazy" class="pic109 '+k+'" src="'+url(path.startsWith('/')?path.slice(1):'r6/assets/'+path)+'" alt="'+name+'・'+title+(k==='farglory'?'，耶誕果實小盆栽場次合照':k==='ase'?'，親子舉起作品與環教志工社布條合照':'')+'" style="object-position:50% '+y+'%">'
const popup=document.createElement('dialog')
popup.id='zoom109';popup.setAttribute('aria-labelledby','title109');document.body.append(popup)

const media123=row=>{
 const k=row[1], [source,film,label]=row.slice(12)
 const link=(href,txt)=>'<a class="film122" href="'+href+'" target="_blank" rel="noopener noreferrer">'+txt+'</a>'
 return film?link(film.startsWith('https:')?film:'https://www.youtube.com/shorts/'+film,'▷ '+label):link(source,k==='airport'?'閱讀合作紀錄':'閱讀永續故事')
}
function openCase(row){
 const [,k,name,,,title,,skill,challenge,num,question,outcome,source,film]=row
 popup.classList.toggle('family112',k==='ase')
 const series=k==='farglory'?'<div class="dome123"><img src="'+url('r6/assets/projects/dome-material.webp')+'" alt="大巨蛋球場紅土顆粒"><img src="'+url('r6/assets/projects/dome-planter.webp')+'" alt="融入紅土的多肉盆器"></div><strong>永續教育列車的部分場次</strong><p>在 BEONE 未來共生基地，孩子也曾製作香氛沙畫蠟燭、牡蠣殼收納盒與耶誕果實小盆栽。上方合照記錄的是耶誕場。每一站依主題選材，讓孩子從不同作品認識材料的用途。</p>':''
 popup.innerHTML='<button class="x109" aria-label="關閉案例">×</button>'+photo(row)+'<div><small>'+name+'</small><h2 id="title109">'+title+'</h2><strong>'+question+'</strong><p>'+outcome+'</p>'+series+'<nav class="links123">'+media123(row)+(k==='farglory'?'<a class="film122" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/reel/1349812203524265">▷ 看紅土工作坊</a>':'')+(film?'<a class="film122" target="_blank" rel="noopener noreferrer" href="'+source+'">閱讀合作故事</a>':'')+'</nav><section class="learn123"><strong>L2 練習 ・ '+skill+'</strong><p>'+challenge+'</p><a href="'+url('r6/academy/#l2-module-0'+num)+'">看模組 0'+num+'　'+modules[num]+'</a></section></div>'
 popup.querySelector('button').onclick=popup.querySelector('.learn123 a').onclick=()=>popup.close()
 popup.showModal();popup.scrollTop=0
}
document.querySelectorAll('.rail109').forEach(box=>{
 const training=!!box.closest('#caseproof67')
 box.innerHTML='<div class="bar109"><div class="filter109">'+groups.map(g=>'<button>'+g+'</button>').join('')+'</div><div class="pager109"><button aria-label="上一個案例">‹</button><span aria-live="polite"></span><button aria-label="下一個案例">›</button></div></div><div class="strip109" role="region" aria-label="工作坊案例"></div>'
 const tabs=[...box.querySelectorAll('.filter109 button')],strip=box.lastElementChild,[prev,next]=box.querySelectorAll('.pager109 button'),count=box.querySelector('span')
 function step(){return strip.children[1].offsetLeft-strip.children[0].offsetLeft}
 function update(){
 if(training)return
 if(!strip.clientWidth)return
 const start=Math.round(strip.scrollLeft/step()),end=Math.min(strip.children.length,start+Math.round((strip.clientWidth+20)/step()))
 count.textContent=(start+1)+(end>start+1?'–'+end:'')+' / '+strip.children.length
 prev.disabled=start===0;next.disabled=end===strip.children.length
 }
 function select(i){
 tabs.forEach((t,j)=>t.setAttribute('aria-pressed',i===j))
 strip.replaceChildren();
 (training?data.filter(r=>["farglory","inventec","ase"].includes(r[1])):data.filter(r=>!i||r[0]===i)).forEach(row=>{
 const [,k,name,,,title,desc,skill]=row,card=document.createElement('div');card.className='tile109'
 card.innerHTML='<button class="img109" aria-label="放大照片與查看'+name+'案例">'+photo(row)+'<span>＋</span></button><div class="org109">'+(k?'<img alt="" src="'+url('r6/assets/partners/'+k+'.png')+'">':'')+name+'</div><h3>'+title+'</h3><p>'+desc+'</p><div class="foot109"><small>'+skill+'</small><button aria-label="'+name+'設計重點">'+(training?'看設計重點':'看案例')+' →</button></div>'
 card.querySelector('small').outerHTML=media123(row)
 card.querySelector('.foot109').insertAdjacentHTML('beforebegin','<div class="practice123">L2 練習 ・ '+(training?({farglory:'設計系列課程',inventec:'安排大型活動分流',ase:'把回收行動變成親子體驗'}[k]):skill)+'</div>')
 card.querySelectorAll('button').forEach(b=>b.onclick=()=>openCase(row))
 strip.append(card)
 })
 strip.scrollLeft=0;update()
 }
 tabs.forEach((t,i)=>t.onclick=()=>select(i))
 prev.onclick=()=>strip.scrollBy({left:-step(),behavior:'smooth'})
 next.onclick=()=>strip.scrollBy({left:step(),behavior:'smooth'})
 select(0);strip.onscroll=update;new ResizeObserver(update).observe(strip)
})
})()

;(()=>{
 if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
   observer.unobserve(target)
   Array.from(target.children).forEach((el,i)=>{
    el.style.setProperty('--lag112',i*145+'ms')
    el.querySelectorAll('.ink98 path:not([fill]):not([stroke-dasharray])').forEach(path=>{
     const len=path.getTotalLength()
     if(len>0)path.style.setProperty('--len112',Math.ceil(len)+1)
    })
   })
   target.classList.add('reveal112')
  }
 },{threshold:.12})
 document.querySelectorAll('#home .steps85,#home .scenes85').forEach(el=>observer.observe(el))
})()
