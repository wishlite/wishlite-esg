(()=>{
const ideas=[
['給一件舊衣，留一個位置','想想衣櫃裡那件捨不得丟的衣服。你最想留下的是口袋、花色，還是摸起來特別柔軟的那一小塊？帶著它的故事來聽課。'],
['從明天早上的咖啡開始','明天沖完咖啡，先看一眼濾紙裡的顆粒。它讓你想到哪一片海灘？上課時，我們一起看看孩子畫裡的家鄉。'],
['從同事每天都碰到的東西開始','想想辦公室裡，大家最常一起用完的是什麼。下次開會，先聽聽同事覺得它還能做什麼，再來看日月光家庭日的故事。'],
['先想一個你想陪伴的人','如果有一個下午，你想陪誰一起做點什麼？把「我想陪＿＿，一起把＿＿變成＿＿」寫下來。最後一格可以留到上課再填。']]
const buttons=document.querySelectorAll('.st60 .ways button'),box=document.querySelector('.st60 .tryout')
buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));box.querySelector('h3').textContent=ideas[i][0];box.querySelector('p').textContent=ideas[i][1]})
})();
(()=>{
const area=document.querySelector('.tryout'),note=document.createElement('div')
note.hidden=true;note.innerHTML='<label>我的第一個點子<textarea maxlength="250" rows="3">我想陪＿＿，一起把＿＿變成＿＿。</textarea></label><button type="button">複製這句話</button> <small role="status">只留在這一頁，離開前記得複製。</small>'
area.after(note)
document.querySelectorAll('.ways button').forEach((b,i)=>b.addEventListener('click',()=>note.hidden=i!==3))
note.querySelector('button').onclick=async()=>{const t=note.querySelector('textarea'),s=note.querySelector('small');try{await navigator.clipboard.writeText(t.value);s.textContent='已複製，可以貼到自己的筆記裡。'}catch{t.focus();t.select();s.textContent='文字已選取，請按複製。'}}
})();

;(()=>{
const rows=[
['release196/assets/origin-oyster.webp','release196/r6/academy/ladybug.webp','牡蠣殼與殼粉','多肉小盆','從一片殼，到一只小盆','我們把牡蠣殼磨成粉，加入盆器材料，再配上蜂蠟做的多肉，最後添一隻小瓢蟲。'],
['release196/r6/academy/ladybug.webp','release196/assets/showcase/oyster.webp','多肉小盆','海洋風擴香石','同一份殼粉，兩種設計','做小盆時，我們留出放多肉的凹槽。做擴香石時，則留一片平面，方便滴上精油。'],
['release196/assets/origin-oyster.webp','release196/assets/showcase/oyster.webp','牡蠣殼與殼粉','海洋風擴香石','把擴香石掛進衣櫃','在擴香石上滴一兩滴喜歡的精油，等表面乾了再掛進衣櫃。每天挑衣服時，就能聞到熟悉的香氣。']]
const root=document.querySelector('#gains'),fig=root.querySelector('figure'),zoom=fig.querySelector('button'),tabs=root.querySelectorAll('.steps60 button')
function expand(on){fig.classList.toggle('zoomR2',on);zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'回到原貌對照 ↩':'放大看成品 ＋'}
zoom.onclick=()=>expand(!fig.classList.contains('zoomR2'))
tabs.forEach((b,i)=>b.onclick=()=>{
 expand(false);tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 const row=rows[i]
 fig.querySelectorAll('img').forEach((im,j)=>{im.src=row[j];im.alt=row[j+2];fig.querySelectorAll('span')[j].textContent=row[j+2]})
 root.querySelector('h3').textContent='0'+(i+1)+'　'+row[4];root.querySelector('p').textContent=row[5]
})
root.querySelector('a').onclick=e=>{e.preventDefault();e.stopPropagation();document.querySelector('#myidea').scrollIntoView({block:'start'})}
})()
