(()=>{
 const page=document.getElementById('l2-program')
 const q=s=>page.querySelector(s), tour=q('.tour124')
 if(!tour)return
 const src=new URL('../../assets/',document.currentScript.src),pic=name=>new URL(name,src).href
 const intro=q('.intro'), nav=q('.editorial-index'), cases=q('#caseproof67'), modules=q('#modules'), result=q('#portfolio67'), enrol=q('#enrol')
 const section=(cls,body)=>{const box=document.createElement('div');box.className=cls;box.innerHTML=body;return box}
 const hero=section('wrap head111',`<figure><img class="main112" alt=""><figcaption aria-live="polite"></figcaption><div class="thumb112"></div></figure><div><small>L2　／　永續體驗設計培訓專班</small><h1>從一雙手的創作，<br>到一群人的永續行動。</h1><h3><span>融合循環材料、</span><span>生活美學與體驗教育，</span><span>培養將永續理念</span><span>轉化為實際行動的設計能力。</span></h3><strong>35 小時　｜　六大模組　｜　八個學習單元</strong><div class="buttons"><a class="act" href="#modules">看我會學什麼 ↓</a><a class="text" href="#live">探索公開課 →</a></div></div>`)
 intro.prepend(hero)
 const shots=[
 ['apple-demo-140.webp','國際交流','Apple｜示範回收塑膠如何重新成形'],
 ['ministry-lecture.jpg','環境部講座','環境部講座｜從手作開始的永續行動'],
 ['wl211/8-2.jpg','企業工作坊','Google｜咖啡渣肌理畫'],
 ['vast115.webp','場域合作與裝置共創','高雄・衣起造浪｜用回收衣物與漁網，編出一道浪']]
 const thumbs=hero.querySelector('.thumb112')
 shots.forEach(([file,label,caption],i)=>{
 const b=document.createElement('button')
 b.type='button';b.setAttribute('aria-label',label)
 b.innerHTML='<img src="'+pic(file)+'" alt="">'
 if(i===0)b.firstElementChild.style.objectPosition="50% 66%"
 thumbs.append(b)
 b.onclick=()=>{
 Array.from(thumbs.children).forEach(t=>t.setAttribute('aria-pressed',String(b===t)))
 const img=hero.querySelector('.main112')
 img.style.objectPosition=i===0?'50% 63%':i===1?'83% 50%':''
 img.src=pic(file);img.alt=label+'，'+caption;hero.querySelector('figcaption').textContent=caption
 }
 })
 thumbs.firstChild.click()
 const audience=q('.a77-audience')
 nav.after(audience)
 q('#l2-who67').replaceChildren()
 q('#course-comparison h2').textContent='你的專長，可以怎麼用？'
 q('#course-comparison p').textContent='選一個接近你的身分，看看怎麼把熟悉的事變成一場工作坊。'
 nav.innerHTML='<a href="#skills112">適合誰</a><a href="#modules">培訓模組</a><a href="#caseproof67">合作案例</a><a href="#future203">發展方向</a><a href="#enrol">下一步</a>'
 const glyphs=[...q('#map').querySelectorAll('a svg')]
 const skills=section('wrap','')
 skills.id='skills112'
 audience.remove()
 nav.after(skills)
 skills.after(modules);modules.after(cases)
 cases.querySelector('h2').textContent='走進工作坊，看老師怎麼帶'
 cases.querySelector('p').hidden=false;cases.querySelector('p').textContent='第一次觀摩，讀懂現場需要什麼。寫出提案後，再看一次老師如何調整。以下為過往合作，觀摩依當梯安排。'
 cases.querySelectorAll('.tile109').forEach((card,i)=>{
 const b=card.querySelector('.img109')
 b.className='brief113'
 b.querySelector('span')?.remove()
 b.insertAdjacentHTML('beforeend','<span><small>'+['遠雄文教公益基金會','英業達','日月光'][i]+'</small>'+['系列活動怎麼讓孩子每次都有新發現？','450 人家庭日，怎麼分桌、分流？','小海龜的顏色，誰來選？'][i]+' ↗</span>')
 card.replaceChildren(b)
 })
 cases.querySelector('.quiet').innerHTML='<a class="text" href="#real-world-impact">看更多合作案例 →</a>'
 const unitIcons=[glyphs[0],glyphs[1],glyphs[5],glyphs[2],glyphs[3],glyphs[4],glyphs[3],glyphs[5]]
 q('.units125').querySelectorAll('li').forEach((li,i)=>{if(unitIcons[i])li.prepend(unitIcons[i].cloneNode(true))})
 const units=['01','02、03','04','05、07','06','08']
 tour.querySelectorAll('.copy124').forEach((el,i)=>{el.querySelector('.over124').textContent='單元 '+units[i]+'　／　'+['線上 4 小時','實體 16 小時','線上 3 小時','場域 6 小時','線上 3 小時','線上 3 小時'][i]})
 const full=document.createElement('details')
 full.className='full111'
 full.innerHTML='<summary>查看完整課綱與八個單元時數</summary>'
 const lessons=q('#lessons')
 const order=q('.units125');order.replaceWith(document.createTextNode(''));full.append(order.querySelector('ol'),lessons,q('#learning-hub-preview'));full.firstElementChild.nextElementSibling.className='order131'
 q('#map').remove()
 modules.querySelector('.titlebar').remove()
 modules.querySelector('.section-intro67').remove()
 tour.querySelector('.lead124').innerHTML='<div><div class="over124">CURRICULUM　／　35 小時</div><h2>六大培訓模組，八個學習單元</h2></div>'
 tour.querySelector('.end124 .buttons').remove()
 modules.prepend(tour)
 modules.append(full)
 full.ontoggle=()=>full.querySelector('summary').textContent=full.open?'收起完整課綱':'查看完整課綱與八個單元時數'
 const icons137=[
 ['M5 24l19 9 19-9M5 31l19 9 19-9M17 12L5 18l19 9 19-9-7-3','M20 21Q17 7 35 6Q34 20 20 21L30 11'],
 ['M4 35q0-12 11-12t11 12M15 19a6 6 0 1 1 .01 0M29 26q14-2 14 12M33 22a5 5 0 1 1 .01 0','M20 6q5-3 10 0M22 10q3-2 6 0'],
 ['M16 31l-7 6v-9a5 5 0 0 1-4-5V12q0-5 5-5h22q5 0 5 5v9M12 15h17M12 21h9','M25 25h14q4 0 4 4v7l-1 2v5l-6-5H25a4 4 0 0 1-4-4v-5q0-4 4-4Z'],
 ['M32 15V6H8V42H32V35M14 14H24M14 20H21M14 36H25','M20 31l2-7 15-15 5 5-15 15Z M34 12l5 5'],
 ['M3 24Q24-3 45 24Q24 51 3 24ZM24 16a8 8 0 1 0 8 8','M24 4v5M12 7l3 4M36 7l-3 4M28 19l2-4 2 4 4 2-4 2-2 4-2-4-4-2Z'],
 ['M24 39V26Q24 8 43 8Q43 25 24 26Q5 26 5 13Q22 13 24 26M24 26l11-10M24 26l-11-7','M11 41q13-6 26 0M19 8l-2-4M24 11l3-6'],
 ['M5 13l12-6 14 6 12-6v29l-12 6-14-6-12 6ZM17 7v12M17 30v6M31 13v6M31 31v11','M10 31q4-10 12-6t15-6M32 19h5v5'],
 ['M5 11Q14 7 24 14Q34 7 43 11V36Q33 33 24 40Q15 33 5 36ZM24 14v26','M10 17l9 2M10 23l9 2M29 24l3 3 7-9']]
 const ink137=i=>'<svg aria-hidden="true" viewBox="0 0 48 48" width="46" height="46" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path stroke="#284f41" d="'+icons137[i][0]+'"/><path stroke="#ac7728" d="'+icons137[i][1]+'"/></svg>'
 hero.querySelector('strong').textContent='35 小時　｜　兩天實體工作坊　｜　兩次場域觀摩'
 hero.querySelector('.buttons').innerHTML='<a class="act" href="#skills112">我的專長怎麼用</a><a class="text" href="#modules">查看培訓內容</a><a class="text" href="https://academy.wishlite.com.tw/login">已報名？登入教室 →</a>'
 nav.innerHTML=[['skills112','適合誰'],['ability137','五項能力'],['modules','課程安排'],['caseproof67','場域案例'],['future203','發展方向'],['people137','教學團隊'],['enrol','報名資訊']].map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('')
 const profiles=[
 ['手作創作者',5,pic('wl211/4-2.jpg'),'雙手拿著透明板，咖啡渣排成心形','DBS · 咖啡渣杯墊實作','怎麼讓孩子自己動手？','你熟悉纖維的鬆緊。試著把手感變成一句提問：「哪一球輕輕一碰就散了？」讓孩子先試捏，再請家長幫忙固定。','孩子能自己調整力道嗎？記下家長在哪一步接手，再改一次示範。','親子創作課','讀人',1],
 ['教師與助人者',7,pic('wl211/2-4.jpg'),'逢甲大學 · 國際學生桌邊教學','逢甲大學 · 國際學生桌邊教學','不愛舉手的孩子，也能說出觀察嗎？','把你熟悉的自然課帶進創作。請孩子摸摸咖啡渣，先試鋪一小片，再決定自己的海岸線要在哪裡。','讓孩子用指認、試排或說話比較兩種質地，看看每個人能否表達自己的選擇。','跨領域教學','讀材料',0],
 ['企業人資與企劃',2,pic('real-scene-innodisk-cocreate.webp'),'企業工作坊的團隊共創現場','企業工作坊 · 團隊共創','怎麼看出同事真的在聽彼此說話？','把「多交流」變成一個共創任務。兩人各選一種顏色，先說出對方的理由，等對方確認，再一起決定怎麼拼。','觀察兩人是否輪流說明、確認彼此的想法，共同作品有沒有留下兩人的選擇。','跨部門共學','讀需求',2],
 ['社區與地方工作者',6,pic('wl211/1-2.jpg'),'新北圖書館 · 咖啡渣香牌','新北圖書館 · 咖啡渣香牌','怎麼把地方記憶留在一件作品裡？','從你熟悉的地方故事出發。以沿海社區為例，邀請長者分享牡蠣殼以前的用途，讓不同世代一起替盆器命名。','請兩代人各選一個想留下的細節，再看作品說明裡有沒有兩人的故事。','地方共創活動','看現場',4]]
 skills.className='wrap a137'
 skills.innerHTML='<div class="lead203"><small>從你的專長出發</small><h2>你的專長，可以怎麼用？</h2></div><div id="course-comparison"><div></div><div id="role203" aria-live="polite"></div></div>'
 const roleBox=q('#role203')
 academyDial145(q('#course-comparison').firstElementChild,profiles.map(([label,k],i)=>({label:label.replace('手作創作者','手作<br>創作者').replace('教師與助人者','教師與<br>助人者').replace('企業人資與企劃','企業人資<br>與企劃').replace('社區與地方工作者','社區與地方<br>工作者'),slot:[3.5,.5,1.5,2.5][i],icon:ink137(k)})),'選擇你的背景','role203',i=>{
  const [name,k,img,alt,cap,title,task,check,where,skill,num]=profiles[i]
  roleBox.innerHTML='<figure><img src="'+img+'" alt="'+alt+'"><figcaption>'+cap+'</figcaption></figure><h3>'+ ['將工藝技術與創作經驗，轉化為具有教育價值的永續體驗。', '結合循環材料與感官探索，設計適合不同學習需求的活動。', '將組織永續目標，轉化為員工能理解、參與及實踐的體驗。', '整合在地資源、文化記憶與居民參與，發展地方共創行動。'][i]+'</h3><a href="#ability137">探索「'+skill+'」 →</a>'
  roleBox.querySelector('a').onclick=()=>q('#ability137').querySelectorAll('.dial145 button')[num].click()
 })
 const compare=section('wrap a137 compare203 new205','<small>選課比較　／　L1 與 L2</small><h2>從一件作品，到一場體驗。</h2><div class="stage205"><figure><img alt=""><figcaption></figcaption></figure><div class="copy205"><div class="switch205" role="group" aria-label="選擇學習目標"><button type="button">L1　親手創作</button><button type="button">L2　設計體驗</button></div><div aria-live="polite"><small></small><h3></h3><p></p><a></a></div></div></div><div class="end205">L2 已包含 L1 永續材料通識班，不需另購。報名前請確認當梯資格。　<button class="text" data-ask="折抵">詢問舊生折抵 →</button></div>')
 const seed205=[[pic('showcase/course-seed-earth3.jpg'),'五顆經照顧後發芽的種子地球','課後照顧・發芽成果','永續材料通識班 · 線上 4 小時','親手捏出一顆種子地球','感受再生纖維的水分和鬆緊，捏出球形，帶回家照顧種子。','看 L1 四件作品','l1-outcomes67'],['../assets/projects/airport.webp','孩子們圍著 Apple 觀察種子地球的製作','桃園國際機場合作・種子地球工作坊','永續體驗設計培訓專班 · 35 小時','設計一場親子共作體驗','從孩子怎麼試捏、家長何時協助，到回家後如何一起觀察發芽，都由你來設計。','看 L2 八個單元','modules']]
 const paint205=(root,src,alt,cap,line,title,copy)=>{
  const find=s=>root.querySelector(s)
  Object.assign(find('img'),{src,alt})
  ;[cap,line,title,copy].forEach((v,i)=>find(['figcaption','small','h3','p'][i]).textContent=v)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)find('figure').animate([{opacity:.45},{opacity:1}],{duration:240})
 }
 const choices205=[...compare.querySelectorAll('.switch205 button')]
 choices205.forEach((el,i)=>el.onclick=()=>{
  choices205.forEach((btn,k)=>btn.setAttribute('aria-pressed',String(k===i)))
  const row=seed205[i]
  paint205(compare.querySelector('.stage205'),...row)
  Object.assign(compare.querySelector('a'),{href:'#'+row[7],textContent:row[6]+' →'})
 })
 choices205[0].click()
 compare.id='compare203';skills.after(compare)
 const abilities=[
 [
  "讀材料",
  "從材料來源、工藝限制、美感表現到生命週期，判斷材料的教育價值。"
 ],
 [
  "讀人",
  "理解不同年齡、能力、心理需求與參與動機，設計適合的體驗方式。"
 ],
 [
  "讀需求",
  "從企業、學校與社區的委託中，辨識真正需要解決的問題。"
 ],
 [
  "組方案",
  "整合教育目標、材料選擇、體驗流程、時間、人力與預算。"
 ],
 [
  "看現場",
  "透過場域觀察、參與者回饋及實際執行，修正原本的設計假設。"
 ]
]
 const wheel=section('wrap a137 ab137',`<div class="dial145"></div>
 <div>
 <div id="detail137" aria-live="polite"></div></div>`)
 wheel.id='ability137';compare.after(wheel)
 academyDial145(wheel.firstElementChild,abilities.map(([label],slot)=>({label,slot,icon:ink137(slot)})),'五項核心能力','detail137',i=>{
  const detail=wheel.querySelector('#detail137')
  const scenes=[['B7-1','不同質地的循環材料與樣品'],['7-2','孩子靠近觀察手中的材料'],['B9-3','參與者圍桌交流'],['B5-1','環保局工作坊的講師、投影與分組材料配置'],['B6-2','工作坊中學員分流取材']]
  if(!detail.firstChild){
   detail.innerHTML='<small>探索設計思維</small><div class="lens"></div><h2></h2><p></p>'
   for(const [file,alt] of scenes){const img=new Image();img.src='release196/r6/academy/'+file+'.jpg';img.alt=alt;detail.querySelector('.lens').append(img)}
  }
  detail.querySelectorAll('img').forEach((img,j)=>img.hidden=i!==j)
  detail.querySelector('p').replaceChildren()
  detail.querySelector('h2').textContent=abilities[i][0]
  for(const phrase of abilities[i][1].match(/[^、，。]+[、，。]?/g)){
   const span=document.createElement('span')
   span.textContent=phrase
   detail.querySelector('p').append(span)
  }

 })
 const practice=[
 [0,'選材','線上 4 小時','說出為什麼選它，也知道何時要換','比較四件作品的手感、成形與使用限制，把材料特性和參加者的需要連起來。','校園','孩子想看種子日後發芽，先確認班上有沒有人接續照顧，再決定是否做種子地球。'],
 [1,'材料實作','實體 8 小時','把一個手感，變成別人也能試的步驟','從實作找出容易卡住的動作，想好何時示範、何時讓參加者自己試。','親子活動','做咖啡渣肌理畫，先讓孩子摸一摸、試鋪一小片，再請他決定沙灘要留在哪裡。'],
 [1,'五感引導','實體 8 小時','用提問，讓每個人找到自己的感受','從香氣、觸感和搭配練習引導，讓人有選擇，也有不分享的空間。','社區','聞香後，邀請大家選一種想帶回家的氣味。有人想安靜創作，也能用花草搭配表達感受。'],
 [2,'方案解析','線上 3 小時','同樣做手作，怎麼選出適合這群人的活動？','從 25 堂代表方案比較活動目的、人數、時間與場地，提出兩種選擇並說明取捨。','企業團隊','若目標是練習傾聽，讓兩人輪流說明配色理由、一起構圖，比各自照樣完成更有練習機會。'],
 [3,'初次觀摩','場域 3 小時','看清楚誰在動手，誰還在等','對照主辦方的期待，分開記錄現場看到的行為、自己的推測和需要再問的事。','親子活動','看見家長接手，先記下是在哪一步。孩子是在等工具，還是沒看懂示範？先別急著下結論。'],
 [4,'方案設計','線上 3 小時','把你的專長變成一場能帶領的體驗','選定一群人和一個學習目標，安排材料、示範、分工與時間，寫成第一版流程。','校園','你擅長繪畫，可以帶孩子觀察名畫、簡化色塊，再用馬賽克重新構圖。最後請孩子說說自己保留了什麼。'],
 [3,'再次觀摩','場域 3 小時','帶著初稿回現場，找出要調整的地方','對照初稿和現場的節奏，觀察工具如何傳遞、講師何時停下來，判斷哪一步需要備案。','企業團隊','如果大家都在排隊取材，試著估算分桌備料能省下多少等待時間，再檢查每桌需要誰協助。'],
 [5,'成果整合','線上 3 小時','說清楚改了什麼，也知道下次怎麼驗證','整合觀摩與回饋，修訂並發表方案。為下一次帶領選一個看得見的行為，檢查調整是否有用。','親子活動','把「家長協助完成」改成「孩子先選位置，家長幫忙固定」。下次觀察孩子是否真的有機會選擇。']
 ]
 const map207=section('learn202 map207','<ol aria-label="依上課順序選單元">'+practice.map((a,i)=>'<li><button type="button" aria-controls="unit207"><small>0'+(i+1)+'</small>'+a[1]+'</button></li>').join('')+'</ol><div id="unit207" class="spread207" aria-live="polite"></div><div class="bar207"><button type="button">▷　播放課程地圖</button><a></a></div>')
 tour.querySelector('.lead124').after(map207)
 map207.querySelectorAll("li button").forEach((b,i)=>{if(unitIcons[i])b.prepend(unitIcons[i].cloneNode(true))})
 tour.querySelector('.tourGrid124').hidden=true
 const moduleNames207=['循環材料應用','永續體驗實作','方案解析','場域學習','個人提案','成果整合']
 const steps207=[...map207.querySelectorAll('li button')], panel207=q('#unit207'), play207=map207.querySelector('.bar207 button')
 let at207=0,timer207
 function stop207(){clearInterval(timer207);timer207=null;play207.textContent='▷　播放課程地圖'}
 function show207(i){
  at207=i
  const [m,label,time,title,task,where,example]=practice[i]
  const view=tour.querySelectorAll('.screen124')[m],image=view.querySelector('img')
  const scene211={0:['wl211/5-4.jpg','凌華科技・再生纖維塑形'],1:['campus104.png','婷婷｜大鵬國小・咖啡渣肌理畫'],2:['IMG_5636.jpg','國泰世華銀行・情緒調香'],3:['farglory-table.jpg?orientation=6','同一件小海龜，兩種場地'],4:['wl211/5-2.jpg','凌華科技・桌邊示範'],5:['cathay-notes.jpg','國泰世華銀行・情緒調香實作紀錄'],6:['wl211/3-3.jpg','日月光・瓶蓋工作坊取材區'],7:['IMG_6336.jpg?orientation=6','講師發表示例 · Apple 分享韻手作的實踐成果']}[i]
  const [file,cap]=scene211?[pic(scene211[0]),scene211[1]]:[image.src,view.querySelector('.shot124 span').textContent]
  steps207.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
  panel207.innerHTML='<figure><img src="'+file+'" alt="'+cap+'"><figcaption>'+cap+'</figcaption></figure><div><small>單元 0'+(i+1)+'｜'+label+'</small><h3>'+moduleNames207[m]+' · '+time+'</h3><p>'+(i===4?'觀察參與者的行為與現場條件，辨識活動設計與實際執行之間的落差。':task)+'</p><details><summary>看應用案例與學習成果</summary><p>'+where+'舉例　'+example+'</p><p>模組成果　'+view.querySelector('.out124').lastChild.textContent+'</p></details></div>'
  if(i===3)panel207.querySelector('figure').innerHTML='<div class="pair215"><div><img src="'+pic('farglory-table.jpg?orientation=6')+'" alt="孩子們圍著長桌動手創作"><span>遠雄・圍桌實作</span></div><div><img src="'+pic('IMG_2212.jpg')+'" alt="面向講師的學員"><span>海大・面向講台</span></div></div><figcaption>同一件小海龜，換了場地，怎麼帶？</figcaption>'
  panel207.querySelector('details').ontoggle=e=>{if(e.target.open)stop207()}
  Object.assign(map207.querySelector('a'),{href:'#l2-module-0'+(m+1),textContent:'看模組 0'+(m+1)+' 詳情 →'})
 }
 steps207.forEach((b,i)=>b.onclick=()=>{stop207();show207(i)})
 play207.onclick=()=>{if(timer207)return stop207();play207.textContent='Ⅱ　暫停課程地圖';timer207=setInterval(()=>show207((at207+1)%8),8000)}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop207()})
 window.addEventListener('hashchange',stop207)
 show207(0)
 cases.querySelector('p').textContent='實際觀摩依當梯安排。'
 cases.querySelectorAll('.brief113 span').forEach((s,i)=>{if(i<3)s.lastChild.textContent=['系列活動的學習延續','450 人家庭日的備料與分流','親子共創中的分工與選擇'][i]})
 cases.querySelector('.quiet a').textContent='查看更多合作案例'
 const crewA=[['Apple','創辦人',3],['MICO','專案執行',0],['婷婷','校園教學',1],['阿寶','現場陪伴',2]]
 const team=section('wrap a137 teamA','<small>WISHLITE　／　永續行動學院</small><h2>創辦人與教學團隊</h2><div class="crewA">'+crewA.map(([name,role,j])=>j===3?'<button type="button" data-bio="3" aria-haspopup="dialog"><img src="'+pic('apple-oyster-138.webp')+'" alt="Apple 在工作坊帶領學員"><span><b>Apple</b>　創辦人<strong>讓美感，<br>成為實踐永續的力量</strong><small class="read212">創辦人故事 ＋</small></span></button>':'<button type="button" data-bio="'+j+'" aria-haspopup="dialog"><span class="portraitA pA'+j+'"></span><strong>'+name+'</strong>'+role+'<small class="read212">'+(j===3?'創辦人故事':'夥伴故事')+'<span aria-hidden="true">＋</span></small></button>').join('')+'</div>')
 team.id='people137';result.after(team);document.getElementById('partner-stories').replaceChildren(...team.cloneNode(true).childNodes)
 const paths=section('wrap a137 new205','<small>永續行動學院　／　L2</small><h2>學完以後，可以往哪裡走？</h2><div class="stage205"><div id="map205"></div><div id="story205" aria-live="polite"><figure><img alt=""><figcaption></figcaption></figure><small></small><h3></h3><p></p></div></div><div class="end205">結業不含證照、品牌授權或派課資格。　<a href="#enrol">報讀與合作條件 →</a></div>')
 paths.id='future203'
 const stories205=[
['教學<br>人才培育','教學人才培育','逢甲大學 · 國際學生咖啡渣香牌','發展具有個人特色的永續教育課程與教學方法。','','國際學生圍桌創作'],
['企業永續<br>體驗設計','企業永續體驗設計','金寶 · 端午掛飾工作坊','回應企業永續目標，規劃員工參與及利害關係人共創體驗。','','同事圍桌挑選枝葉、製作掛飾'],
['材料創新<br>產品設計','材料創新與產品設計','英業達家庭日 · 牛仔布杯墊','探索循環材料的工藝、美感與生活應用，發展產品原型。','','桌上展示牛仔褲和捲製的杯墊'],
['藝術創作<br>社會共創','藝術創作與社會共創','MICO｜社區教學 · 牡蠣殼盆器','結合藝術表達、地方文化與社會參與，發展跨領域共創計畫。','','社區長者在桌邊製作盆器']]

 const pics205=['wl211/2-3.jpg','IMG_3289.jpg?orientation=6','inventec-denim86.webp','community104.jpg']
 academyDial145(paths.querySelector('#map205'),stories205.map((r,i)=>({label:r[0],slot:[3.5,.5,1.5,2.5][i],icon:ink137([7,1,0,6][i])})),'四個發展方向','story205',i=>{
 const r=stories205[i]
 paint205(paths.querySelector('#story205'),pic(pics205[i]),r[5],r[2],'0'+(i+1)+'　／　'+r[1],r[3],r[4])
 })
 result.after(paths)
 const old206=document.createElement('span')
 old206.id='portfolio67'
 old206.style.cssText='display:block;scroll-margin-top:100px'
 result.replaceWith(old206)
 skills.querySelector('.lead203').insertAdjacentHTML('beforeend','<a href="#compare203">比較 L1 與 L2 →</a>')
 const more=q('.more50');more.hidden=true
 const faq137=[
 ['沒有手作基礎，或已經有自己的課程，都適合嗎？','培訓從四種材料實作開始。已有課程的人可以帶著原本的題目，重新檢視參與者需要什麼。若只想在家做作品，可先看看 <a class="text" href="#works">L1 的四件實作</a>。'],
 ['L1 和 L2 差在哪裡？需要先上 L1 嗎？','L1 練習材料實作。L2 已包含 L1，還會學習需求分析、體驗設計與提案修訂。無須另外購買 L1，直接報讀請先向學院確認當梯資格。'],
 ['35 小時怎麼安排？兩次觀摩能指定場次嗎？','線上 13 小時、兩天實體工作坊共 16 小時、兩次場域觀摩各 3 小時。觀摩安排在提案初稿前後，依當梯合作場次安排，無法保證指定企業。'],
 ['提案會有人給回饋嗎？需要修改怎麼辦？','課程包含提案回饋與修訂。你會對照初稿、觀摩紀錄及回饋，說明改了什麼、為什麼改。回饋方式、次數和繳交期限請向學院確認。'],
 ['怎麼完成結業？','須完成指定作業並通過<a class="text" href="#ability137">五項核心能力評量</a>。尚未達標的項目需要依評核意見補件。'],
 ['可以自己開課，或申請成為 Wishlite 講師嗎？','可以把所學用在自己的原創課程。使用 Wishlite 品牌及教材須另洽授權。有意合作可向團隊詢問後續帶教及評核。結業不等於職業證照、品牌授權或派課資格。'],
 ['學費包含哪些項目？上過 L1 可以折抵嗎？','請於報名前確認學費是否包含材料、寄送與觀摩交通費。L1 舊生請另確認折抵資格與金額。<button class="text" data-ask="折抵">詢問折抵 →</button>']]
 enrol.className='enrol111'
 enrol.innerHTML='<div class="wrap apply111"><div><small>L2　／　35 小時</small><h2>永續體驗設計培訓專班</h2><p>下一梯日期、地點及名額待確認。歡迎詢問報名資格與學費。</p><div class="buttons"><button class="act" data-ask="L2">用 LINE 詢問開課資訊</button></div><p class="hint137">送出詢問不代表完成報名。</p></div><div class="terms111"><h3>報名前常見問題</h3>'+faq137.map(([a,b])=>'<details><summary>'+a+'</summary><p>'+b+'</p></details>').join('')+'</div></div>'

 function route(){
 const target=document.getElementById(location.hash.slice(1))
 if(!target||!page.contains(target))return
 more.hidden=!more.contains(target)
 for(let p=target.parentElement;p&&p!==page;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true
 if(target===page)full.open=false
 if(target!==page)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))
 }
 window.addEventListener('hashchange',route)
 page.addEventListener('click',e=>{if(e.target.closest('a')?.hash===location.hash)route()})
 for(const b of page.querySelectorAll(".list124 button b"))b.textContent=b.textContent.replace("　","\n")
 if(page.hidden && page.contains(document.getElementById(location.hash.slice(1)))) window.dispatchEvent(new Event('hashchange'))
 else route()
})()
;(()=>{
const root=document.querySelector('#l2-program'),nav=root.querySelector('.editorial-index'),links=[...nav.querySelectorAll('a')],sections=links.map(a=>root.querySelector(a.hash)),toggle=document.createElement('button'),list=document.createElement('div')
list.id='studioLinks';list.append(...links);nav.append(toggle,list)
toggle.type='button';toggle.setAttribute('aria-controls',list.id)
function open(v){nav.classList.toggle('expanded',v);toggle.setAttribute('aria-expanded',v)}
open(false);toggle.onclick=()=>open(!nav.classList.contains('expanded'))
document.addEventListener('click',e=>{if(!toggle.contains(e.target))open(false)})
nav.onkeydown=e=>{if(e.key==='Escape'){open(false);toggle.focus()}}
nav.onfocusout=e=>{if(!nav.contains(e.relatedTarget))open(false)}
function resize(){const h=document.querySelector('#frame > header')||document.querySelector('header');let y=['sticky','fixed'].includes(getComputedStyle(h).position)?h.offsetHeight:0;root.style.setProperty('--topBar',y+'px')}
let last=-1
function paint(){if(root.hidden)return;let idx=0;sections.forEach((el,i)=>{if(el&&el.getBoundingClientRect().top<=nav.getBoundingClientRect().top+90)idx=i})
if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)idx=6
if(last===idx&&links[idx].hasAttribute("aria-current"))return;last=idx;links.forEach((a,i)=>a.toggleAttribute("data-now",i===idx));links.forEach((a,i)=>i===idx?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));toggle.innerHTML='<span>0'+(idx+1)+'　'+links[idx].textContent+'</span><span>章節目錄</span>'}
resize();paint();addEventListener('scroll',paint,{passive:true});addEventListener('resize',()=>{resize();paint()});addEventListener('hashchange',()=>{open(false);resize();requestAnimationFrame(paint)});addEventListener('load',()=>{resize();paint()})
})()