(()=>{
 const page=document.getElementById('l2-program')
 const q=s=>page.querySelector(s), tour=q('.tour124')
 if(!tour)return
 const src=new URL('../../assets/',document.currentScript.src),pic=name=>new URL(name,src).href
 const intro=q('.intro'), nav=q('.editorial-index'), cases=q('#caseproof67'), modules=q('#modules'), result=q('#portfolio67'), enrol=q('#enrol')
 const section=(cls,body)=>{const box=document.createElement('div');box.className=cls;box.innerHTML=body;return box}
 const hero=section('wrap head111',`<figure><img class="main112" alt=""><figcaption aria-live="polite"></figcaption><div class="thumb112"></div></figure><div><small>L2　／　永續行動設計師培訓計畫</small><h1>讓你的專長，<br>成為改變的力量。</h1><h3>從一門手藝，設計一場永續工作坊</h3><p>帶著你喜歡的創作或教學經驗，走進工作坊，參與兩次現場觀摩。從觀察參與者到修訂提案，設計一場有自己風格的永續體驗。</p><strong>35 小時　｜　六大模組　｜　八個學習單元</strong><div class="buttons"><a class="act" href="#modules">看我會學什麼 ↓</a><a class="text" href="#live">探索免費公開課 →</a></div></div>`)
 intro.prepend(hero)
 const shots=[
 ['apple-demo-140.webp','國際交流','Apple｜示範回收塑膠如何重新成形'],
 ['campus104.png','婷婷的校園教學','台電 × 大鵬國小｜從家鄉的海，認識咖啡渣肌理畫'],
 ['community104.jpg','Mico 的社區教學','Mico｜陪長者用牡蠣殼再製盆器，種一棵水晶樹'],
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
 img.style.objectPosition=i===0?'50% 63%':''
 img.src=pic(file);img.alt=label+'，'+caption;hero.querySelector('figcaption').textContent=caption
 }
 })
 thumbs.firstChild.click()
 const audience=q('.a77-audience')
 nav.after(audience)
 q('#l2-who67').replaceChildren()
 q('#course-comparison h2').textContent='你的專長，可以怎麼用？'
 q('#course-comparison p').textContent='選一個接近你的身分，看看怎麼把熟悉的事變成一場工作坊。'
 nav.innerHTML='<a href="#skills112">適合誰</a><a href="#modules">培訓模組</a><a href="#caseproof67">合作案例</a><a href="#portfolio67">學習成果</a><a href="#enrol">下一步</a>'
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
 hero.querySelector('h3').textContent='把你擅長的事，發展成一場有影響力的永續體驗。'
 hero.querySelector('p').textContent='帶著你的創作、教學或企劃經驗來。透過兩次觀摩，練習讀懂參與者的需要，完成一份能向夥伴說明、也能隨現場變化調整的工作坊提案。'
 hero.querySelector('strong').textContent='35 小時　｜　兩天實體工作坊　｜　兩次場域觀摩'
 hero.querySelector('.buttons').innerHTML='<a class="act" href="#ability137">我能學會什麼</a><a class="text" href="#modules">查看培訓內容</a><a class="text" href="https://academy.wishlite.com.tw/login">已報名？登入教室 →</a>'
 nav.innerHTML=[['skills112','適合誰'],['ability137','五項能力'],['modules','課程安排'],['caseproof67','場域案例'],['portfolio67','學習成果'],['people137','教學團隊'],['enrol','報讀資訊']].map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('')
 const people=[
 ['手作與創作愛好者','我會做作品，怎麼把它變成一堂課？','從你熟悉的創作出發，練習何時示範、哪一步留給學員自己決定。',5],
 ['教育與助人工作者','怎麼讓平常很少開口的人也能參與？','把提問換成選材、試排或兩人合作，讓每個人找到舒服的參與方式。',1],
 ['企業與活動企劃','怎麼讓一場活動回應團隊的需要？','把「希望大家多交流」變成具體的合作任務，想好如何觀察互動。',2],
 ['探索第二專長','我的工作經驗也能成為課程嗎？','從你熟悉的生活場景找題目。懂咖啡的人，也能從沖煮後的咖啡渣帶出一場循環體驗。',7]]
 skills.className='wrap a137'
 skills.innerHTML='<h2>你的專長，可以怎麼用？</h2><div id="course-comparison">'+people.map(([a,b,c,i])=>'<article>'+ink137(i)+'<div><small>'+a+'</small><h3>'+b+'</h3><p>'+c+'</p></div></article>').join('')+'</div>'
 const abilities=[
 ['讀材料','循環材料應用','比較材料的來源、特性與限制，說明為什麼適合這一群人，也知道什麼時候該換一種。'],
 ['讀人','永續體驗設計','設計一個讓參與者自己選擇、表達或合作的環節，讓不同步調的人都能參與。'],
 ['讀需求','需求分析與判讀','從主辦方的期待裡，分清必要條件、偏好，以及做決定前還要問清楚的事。'],
 ['組方案','課程企劃與提案','把對象、目標、材料、流程與時間整理成一頁提案，讓合作夥伴看懂你的安排。'],
 ['看現場','場域觀察與應變','把看到的現象和自己的推測分開，找出原先沒想到的狀況，提出調整並說明理由。']]
 const wheel=section('wrap a137 ab137',`<div class="dial145"></div>
 <div><small>Wishlite 教學方法</small><h2>一場好的體驗，從理解人開始</h2><p>從身心永續照顧自己，從關係永續理解他人，從環境永續練習循環行動。依照參與者的需要，選擇適合這堂課的主軸。</p><div class="steps137">認識　感受　探索　創造　延續</div><a class="text" href="#method134">認識三大教育主軸與五階段教學方法</a>
 <div id="detail137" aria-live="polite"></div></div>`)
 wheel.id='ability137';skills.after(wheel)
 academyDial145(wheel.firstElementChild,abilities.map(([label],slot)=>({label,slot,icon:ink137(slot)})),'五項核心能力','detail137',i=>{
  wheel.querySelector('#detail137').innerHTML='<small>五項核心能力　'+(i+1)+' / 5</small><h3>'+abilities[i][1]+'</h3><p>'+abilities[i][2]+'</p>'
 })
 const journey=section('j137','<h3>兩次觀摩，中間隔著一份自己的提案</h3><ol>'+['線上選材','實體工作坊','方案解析','初次觀摩','提案初稿','再次觀摩','修訂交付'].map((t,i)=>'<li><button data-unit="'+[0,1,2,3,4,3,5][i]+'">'+t+'</button></li>').join('')+'</ol><p>第一次，帶著主辦方的需求去看。寫好初稿，再走進現場，看看哪些安排值得保留，哪些需要改變。</p>')
 tour.querySelector('.lead124').after(journey)
 const modBtns=[...tour.querySelectorAll('.list124 button')]
 journey.querySelectorAll('button').forEach(b=>b.onclick=()=>{const dest=modBtns[b.dataset.unit];dest.click();dest.focus({preventScroll:true});tour.querySelector('.list124').scrollIntoView({block:'start'})})
 const names=['讀懂材料，找到創作的可能','從自己的感受，理解參與者的需要','看懂一堂課背後的設計思考','走進現場，練習判斷與取捨','把你的專長發展成一套方案','根據觀察與回饋修訂方案']
 tour.querySelectorAll('.copy124 h2').forEach((h,i)=>h.textContent=names[i])
 cases.querySelector('p').textContent='選一場 Wishlite 過往的工作坊，看看老師面對哪些設計選擇。實際觀摩依當梯安排。'
 cases.querySelectorAll('.brief113 span').forEach((s,i)=>{if(i<3)s.lastChild.textContent=['如何讓孩子每次回來都有新發現？','450 人家庭日，備料和分流怎麼安排？','親子一起創作，哪些決定留給孩子？'][i]})
 cases.querySelector('.quiet a').textContent='查看更多合作案例'
 const files=[
 ['個人提案初稿','把你的專長寫成一份工作坊提案','為誰設計？希望參與者學會什麼？用一頁說清楚選材理由、活動流程、時間與分工。',3],
 ['修訂與反思紀錄','說得出為什麼要改','根據觀摩紀錄與回饋，指出提案中要調整的環節，寫下下次會觀察哪些行為，判斷調整是否有效。',2],
 ['兩次觀摩紀錄','看懂帶領者調整節奏的時機','記下參與者做了什麼、帶領者怎麼回應。對照兩次現場觀察，分辨親眼所見和自己的推測。',4],
 ['體驗設計畫布','讓每個環節都有學習目的','從參與者的需要出發，把學習目標拆成可以動手做、可以互相分享的活動。',6],
 ['材料觀察表','說明為什麼選這種材料','比較材料的來源、特性與使用限制。面對不同對象和場地，說明何時需要換一種材料。',5],
 ['四件循環材料作品','從四件作品累積選材經驗','完成咖啡渣香牌、海洋風擴香石、種子地球與名畫馬賽克杯墊，體會不同材料的成形方式。',0]]
 result.innerHTML='<div class="a137"><small>學習成果</small><h2>35 小時後，你會帶走什麼？</h2><p class="lead147">一份依現場觀察與回饋修訂過的永續體驗提案。你能向合作夥伴說明，為誰設計、為何這樣選材，以及如何帶領活動。</p><div class="folio137"><div>'+files.map(([t],i)=>'<button type="button" aria-controls="paper137">'+t+'</button>').join('')+'</div><div id="paper137" aria-live="polite"></div></div><div class="next147"><button type="button" class="act" data-ask="L2">詢問 L2 下一梯</button><a class="text" href="#works">想先學材料實作？看 L1 四件作品 →</a></div></div>'
 const fileBtns=[...result.querySelectorAll('.folio137 button')]
 fileBtns.forEach((b,i)=>b.onclick=()=>{fileBtns.forEach(v=>v.setAttribute('aria-pressed',String(b===v)));const [t,h,d,k]=files[i];q('#paper137').innerHTML=(k?ink137(k):'<div class="four137">'+['coffee-l1-136.webp','oyster.webp','seed.webp','wishlite-mosaic-easel.jpg'].map((f,n)=>'<img src="'+pic('showcase/'+f)+'" alt="'+['咖啡渣香牌','海洋風擴香石','種子地球','名畫馬賽克杯墊（星空款）'][n]+'">').join('')+'</div>')+'<small>'+(k?'提案練習':'材料實作')+'　／　'+t+'</small><h3>'+h+'</h3><p>'+d+'</p>'})
 fileBtns[0].click()
 const team=section('wrap a137 team137',`<div><small>創辦人 Apple 與教學團隊</small><h2>一張桌子旁，每個人的步調都不同。</h2><p>在企業、校園和社區，Apple 和夥伴們常遇到同一個選擇。有人迫不及待想動手，有人還在觀察，老師該示範到哪裡，又該在哪裡停下來？</p><p>我們希望你也能讀懂這些時刻，讓參與者有空間做自己的決定，慢慢發展出屬於你的帶領方式。</p></div><figure><img loading="lazy" src="${pic('apple-oyster-138.webp')}" alt="創辦人 Apple 手持麥克風，展示牡蠣殼多肉盆栽"><figcaption>Wishlite 創辦人 Apple　／　牡蠣殼多肉盆栽示範</figcaption></figure><div class="crew137"><h3>認識一路走進現場的夥伴</h3></div>`)
 team.id='people137';result.after(team)
 const crew=document.querySelector('#home .storyrow')||page.querySelector('.storyrow')
 if(crew){let list=crew.cloneNode(true);list.querySelector('b').textContent='MICO';team.lastElementChild.append(list)}
 const paths=section('wrap a137 path137','<h2>下一堂課，你想帶誰一起做？</h2><p>你可以把提案帶回原本的工作，也可以從一個小題目，試試新的專業方向。</p><div>'+[['教學人才培育','把材料故事帶進教室，練習帶領一堂體驗課。'],['企業永續體驗設計','從員工參與出發，設計一場回應企業永續目標的工作坊。'],['材料創新與產品設計','從生活裡的需要出發，試做一件循環材料小物。'],['藝術創作與社會共創','邀請社區居民用在地材料一起說地方的故事。']].map(([a,b],i)=>'<div>'+ink137([7,1,0,6][i])+'<h3>'+a+'</h3><p>'+b+'</p></div>').join('')+'</div>')
 team.after(paths)
 const more=q('.more50');more.hidden=true
 const faq137=[
 ['沒有手作基礎，或已經有自己的課程，都適合嗎？','培訓從四種材料實作開始。已有課程的人可以帶著原本的題目，重新檢視參與者需要什麼。若只想在家做作品，可先看看 <a class="text" href="#works">L1 的四件實作</a>。'],
 ['L1 和 L2 差在哪裡？需要先上 L1 嗎？','L1 練習材料實作。L2 已包含 L1，還會學習需求分析、體驗設計與提案修訂。無須另外購買 L1，直接報讀請先向學院確認當梯資格。'],
 ['35 小時怎麼安排？兩次觀摩能指定場次嗎？','線上 13 小時、兩天實體工作坊共 16 小時、兩次場域觀摩各 3 小時。觀摩安排在提案初稿前後，依當梯合作場次安排，無法保證指定企業。'],
 ['提案會有人給回饋嗎？需要修改怎麼辦？','課程包含提案回饋與修訂。你會對照初稿、觀摩紀錄及回饋，說明改了什麼、為什麼改。回饋方式、次數和繳交期限請向學院確認。'],
 ['怎麼完成結業？','須完成指定作業並通過<a class="text" href="#ability137">五項核心能力評量</a>。尚未達標的項目需要依評核意見補件。'],
 ['可以自己開課，或申請成為 Wishlite 講師嗎？','可以把所學用在自己的原創課程。使用 Wishlite 品牌及教材須另洽授權。有意合作可向團隊詢問後續帶教及評核。結業不等於職業證照、品牌授權或派課資格。'],
 ['學費包含哪些項目？上過 L1 可以折抵嗎？','L2 包含 L1 材料通識。學費、材料與寄送、觀摩交通等費用範圍請在報名前確認。已修過 L1，請先確認原方案的折抵資格與金額。<button class="text" data-ask="折抵">詢問折抵 →</button>']]
 enrol.className='enrol111'
 enrol.innerHTML='<div class="wrap apply111"><div><small>L2 永續行動設計師培訓</small><h2>一起聊聊你的課程構想</h2><p>下一梯日期、地點與名額待確認。告訴我們你想帶誰一起做，或先問問上課時間和費用。</p><div class="buttons"><button class="act" data-ask="L2">用 LINE 詢問下一梯</button><a class="text" href="#live">先聽 60 分鐘免費公開課</a></div><p class="hint137">在 LINE 送出問題後，團隊會與你確認當梯安排。詢問不等於報名。</p></div><div class="terms111"><h3>報讀前，常見問題</h3>'+faq137.map(([a,b])=>'<details><summary>'+a+'</summary><p>'+b+'</p></details>').join('')+'</div></div>'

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
