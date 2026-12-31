

;(()=>{
 const panel=document.querySelector('#riddle107')
 if(!panel)return
 const tabs=[...document.querySelectorAll('#live .tabs107 button')],images=document.querySelectorAll('#live .quizphotos107 img')
 const quiz=[
 ['花盆裡，藏著哪座地標？','仔細看，盆壁裡那些細碎的顆粒，曾經是另一個地方的一部分。',['臺北車站','臺北大巨蛋','臺北 101'],1,'臺北大巨蛋的球場紅土','遠雄文教公益基金會・永續教育列車','球場上的紅土，成了盆壁裡的斑點。Wishlite 用紅土和多種循環材料設計系列工作坊，讓孩子從一座熟悉的球場認識材料的新用途。換你設計課程，會從家鄉的哪個地方說起？'],
 ['畫裡的沙灘，用什麼畫的？','靠近一點看，海浪旁的淺褐色顆粒，可能就出現在你的早餐桌上。',['咖啡渣','麵包屑','黑芝麻'],0,'沖泡後的咖啡渣','台電・親子海洋教育','孩子用畫刀把咖啡渣鋪成沙灘。如果你喜歡畫畫，可以怎麼帶孩子用指尖分辨海和岸？'],
 ['小海龜身上的顏色從哪裡來？','喝完一瓶飲料，你會先把哪個部分轉下來？',['吸管','瓶身標籤','回收瓶蓋'],2,'同事收集的瓶蓋','日月光・企業親子活動','同事收集的彩色瓶蓋，變成一隻隻小海龜。孩子挑顏色，大人一起配繩結，設計這場體驗的關鍵，是讓大人和孩子都能參與。']]
 function show(i){
 tabs.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));images[j].hidden=i!==j})
 const [title,hint,choices,answer,material,client,story]=quiz[i]
 panel.innerHTML='<h2>'+title+'</h2><p>'+hint+'</p><div class="choices107">'+choices.map(x=>'<button>'+x+'</button>').join('')+'</div><div class="reveal107"></div>'
 const out=panel.lastElementChild,buttons=panel.querySelectorAll('button')
 buttons.forEach((b,j)=>b.onclick=()=>{
 buttons.forEach((btn,k)=>btn.classList.toggle('right107',k===answer))
 out.innerHTML='<h3>'+(j===answer?'猜對了！':'答案揭曉！')+material+'</h3><small>'+client+'</small><p>'+story+'</p><button>'+(i===2?'再玩一次':'再猜一題')+'</button>'
 out.lastElementChild.onclick=()=>{const next=(i+1)%3;show(next);tabs[next].focus()}
 })
 }
 tabs.forEach((b,i)=>b.onclick=()=>show(i));show(0)
})()
