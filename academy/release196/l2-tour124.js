(()=>{
 const page=document.querySelector('#l2-program')
 const intro=page.querySelector('.intro .split'),icons=[...page.querySelectorAll('#map a svg')]
 if(!intro||icons.length!==6)return
 const asset=new URL('assets/',document.currentScript.src)
 const steps=[
["循環材料應用", "線上 4 小時", "從四件作品讀懂材料", "依作品需求選擇材料", "實作香牌、擴香石、種子地球與杯墊，比較四種材料的質地、成形方式與使用限制。", "四件作品與永續材料觀察表", "showcase/course-seed-earth3.jpg", "再生紙纖・種子地球", "五顆藍白色的種子地球長出嫩綠的芽"],
["永續體驗實作", "實體 8＋8 小時", "兩天實作，讀材料也讀人", "從親手實作到引導學員", "第一天練習運用循環材料，第二天從香氣與觸感設計提問。記下何時示範、何時讓學員自己決定。", "實作作品與教學設計紀錄", "botanical106.webp", "五感實作示例・植物擴香蠟片"],
["方案解析", "線上 3 小時", "研讀八大課程家族", "從 25 堂課中挑出合適的方案", "比較不同課程的人數、時間與場地需求，為同一場活動選出兩個方案，說明各自的優點與限制。", "課程方案地圖與選課理由", "../r6/assets/twse.jpg", "證交所・系列工作坊實拍"],
["場域學習", "實體 3＋3 小時", "提案前看需求，提案後看執行", "兩次觀摩，核對需求與執行", "第一次觀摩釐清主辦方的需求。完成提案初稿後，第二次觀摩對照現場的備料、分工與引導方式。", "場域需求分析表與執行檢核表", "real-scene-101-yushan.webp", "企業工作坊實拍・觀摩依當梯安排"],
["個人提案", "線上 3 小時", "依場域需求設計工作坊", "把主辦方的需求寫成提案", "依參與對象設定學習目標，安排選材、流程與提問，將 SDGs 或企業 ESG 目標轉成具體活動。", "個人永續體驗提案初稿", "real-scene-innodisk-cocreate.webp", "團隊共創實拍・企業提案練習"],
["成果整合", "線上 3 小時", "從現場觀察回到提案", "根據現場回饋修訂提案", "對照觀摩紀錄與初稿，說明調整了哪些環節、為什麼調整，以及如何觀察學員是否掌握重點。", "修訂後的個人永續體驗方案", "real-scene-yuanta-kids.webp", "教學現場・觀察參與者的回應"],
 ]
 const tour=document.createElement('div')
 tour.className='wrap tour124'
 const num=i=>'0'+(i+1)
 tour.innerHTML='<div class="lead124"><div><div class="over124">L2　／　六大模組 × 八個學習單元｜35 小時</div><h1>永續行動設計師培訓計畫</h1></div><p>從選材、引導到現場觀察，練習設計一場工作坊，完成一份經過回饋與修訂的個人提案。</p></div><div class="tourGrid124"><div class="list124" role="group" aria-label="六大模組">'+steps.map(([title,time,goal],i)=>'<button type="button" aria-controls="scene124">'+icons[i].outerHTML+'<span><b>'+num(i)+'　'+title+'</b><em>'+goal+'</em></span><small>'+time+'</small></button>').join('')+'</div><div class="show124"><div id="scene124">'+steps.map(([title,time,goal,q,body,out,file,alt,description],i)=>'<div class="screen124" hidden><div class="shot124"><img loading="lazy" src="'+new URL(file,asset)+'" alt="'+(description||alt)+'"><span>'+alt+'</span></div><div class="copy124"><div class="over124">模組 '+num(i)+'　／　'+title+'　·　'+time+'</div><h2>'+q+'</h2><p>'+body+'</p><div class="out124"><b>學習成果</b>'+out+'</div></div></div>').join('')+'</div><div class="control124"><button type="button"></button><a>看本模組內容</a></div></div></div><div class="end124"><span>線上 13 小時　·　兩天工作坊 16 小時　·　場域學習 6 小時</span></div>'
 const actions=intro.querySelector('.buttons')
 actions.querySelector('a').textContent='看完整課綱'
 tour.querySelector('.end124').append(actions)
 intro.replaceWith(tour)
 const buttons=[...tour.querySelectorAll('.list124 button')],views=[...tour.querySelectorAll('.screen124')],toggle=tour.querySelector('.control124 button'),link=tour.querySelector('.control124 a')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let index=0,paused=true,visible=false,timer,exitTimer
 function show(i){
  index=i
  buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));views[j].hidden=j!==i})
  link.href='#l2-module-'+num(i)
  link.textContent='看模組 '+num(i)+' 詳情'
 }
 function run(){
  clearTimeout(timer);clearTimeout(exitTimer);tour.classList.remove('leaving124')
  toggle.textContent=paused?'▷　播放模組':'Ⅱ　暫停輪播'
  tour.classList.toggle('playing124',!paused&&visible&&!document.hidden)
  if(!paused&&visible&&!document.hidden)timer=setTimeout(()=>{tour.classList.add('leaving124');exitTimer=setTimeout(()=>{tour.classList.remove('leaving124');show((index+1)%6);run()},240)},3760)
 }
 buttons.forEach((b,i)=>b.onclick=()=>{paused=true;show(i);run()})
 toggle.onclick=()=>{paused=!paused;run()}
 link.onfocus=()=>{paused=true;run()}
 reduced.onchange=()=>{paused=true;run()}
 document.addEventListener('visibilitychange',run)
 show(0);run()
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()},{threshold:0}).observe(tour.querySelector('#scene124'))
 const observe=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('enter124',e.isIntersecting)),{rootMargin:'0px 0px -10% 0px'})
 page.querySelectorAll('#lessons .stamp92').forEach(el=>observe.observe(el))
})()
