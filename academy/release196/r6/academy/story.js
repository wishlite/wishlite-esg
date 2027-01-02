(()=>{
const ideas=[
['學會從用途挑材料','從牡蠣殼小盆和擴香石，看同一份殼粉如何配合不同用途，做出厚薄、形狀都不同的作品。'],
['分辨哪些舊衣適合再利用','先看衣服還能不能穿，再看哪一塊布還結實。從轉贈到改造，練習替手邊的衣物選擇合適的去處。'],
['讓參與從活動之前就開始','從日月光的瓶蓋收集到家庭日配色，看看怎麼安排分工，讓同仁和孩子在不同時刻都能加入。'],
['找到大家熟悉的開場','從萬里孩子每天看見的海開始，看看帶領者怎麼把一份陌生的材料，變成大家都能聊的家鄉故事。']]

const buttons=document.querySelectorAll('.st60 .ways button'),box=document.querySelector('.st60 .tryout')
buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));box.querySelector('h3').textContent=ideas[i][0];box.querySelector('p').textContent=ideas[i][1]})
})();
(()=>{
const root=document.querySelector('#gains'),q=x=>root.querySelector(x),im=q('#shellView'),dialog=q('dialog'),rows=[
[im.src,im.alt,'牡蠣殼與殼粉',q('h3').textContent,q('p').textContent],
['release196/r6/academy/ladybug.webp','把瓢蟲點綴在蜂蠟多肉與牡蠣殼粉小盆上','牡蠣殼粉盆器與蜂蠟多肉','桌上的小盆，要留出深度。','先看盆口。中間的凹槽讓一片片蜂蠟葉子有地方安放，盆底則要平，才能穩穩站在桌上。霧面的盆壁襯著圓潤的葉片，最後再添一隻小瓢蟲。'],
['release196/assets/showcase/oyster.webp','有穿繩孔與海星貝殼裝飾的海洋風擴香石','牡蠣殼粉海洋風擴香石','掛起來的作品，先想好繩孔的位置。','把盆器的厚度收薄，留出穿繩的小孔。海星與貝殼集中在下方，上方的平面可以點上香氣。從桌上移到衣櫃，連裝飾擺在哪裡都跟著改變。']]
const tabs=root.querySelectorAll('.steps60 button')
tabs.forEach((btn,i)=>btn.onclick=()=>{tabs.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));let [src,alt,name,h,p]=rows[i];im.src=src;im.alt=alt;root.dataset.view=i;q('figcaption span').textContent='0'+(i+1)+'　'+name;q('h3').textContent=h;q('p').textContent=p})
q('figure button').onclick=()=>{q('dialog img').src=im.src;q('dialog img').alt=im.alt;dialog.showModal()}
q('dialog button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
q('a').onclick=e=>{e.preventDefault();e.stopPropagation();document.querySelector('#moments').scrollIntoView({block:'start'})}
})()
