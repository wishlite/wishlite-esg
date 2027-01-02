(()=>{
const $=s=>document.querySelector('#studio '+s),seen=new Set();
const cards=[
['release196/r6/assets/projects/dome-planter.webp','多肉小盆','盆壁上的小斑點，從哪裡來？','臺北大巨蛋的球場紅土','那些不規則的小斑點，藏著一座球場的故事。','遠雄文教公益基金會・永續教育列車'],
['release196/assets/paint119.webp','海岸肌理畫','畫裡的沙灘，為什麼有顆粒感？','沙灘裡有咖啡渣','海岸線上的褐色顆粒，原來是早晨那杯咖啡留下的。','台電・親子海洋教育'],
['release196/r6/academy/turtles-detail.webp','小海龜吊飾','龜殼的花紋，怎麼配色？','從瓶蓋原有的顏色開始','瓶蓋原有的顏色，讓每隻小海龜都有自己的花紋。','日月光・企業親子活動']];
cards.forEach(([src,name,q,title,desc,credit],i)=>{
let b=document.createElement('button');b.className='wlxflip';b.setAttribute('aria-pressed','false');
b.innerHTML='<span class="wlxturn"><span class="wlxface wlxfront"><img src="'+src+'" alt="'+name+'" loading="lazy"><span class="wlxcaption"><small>0'+(i+1)+'　'+name+'</small><strong>'+q+'</strong><span>翻面看答案　↻</span></span></span><span class="wlxface wlxback" aria-hidden="true"><small>0'+(i+1)+'　'+name+'</small><strong>'+title+'</strong><span>'+desc+'</span><small>'+credit+'</small><span>回看作品　↺</span></span></span>';
b.onclick=()=>{let on=b.getAttribute('aria-pressed')==='false';b.setAttribute('aria-pressed',on);b.querySelector('.wlxfront').setAttribute('aria-hidden',on);b.querySelector('.wlxback').setAttribute('aria-hidden',!on);seen.add(i);$('.wlxstatus output').textContent='已翻閱 '+seen.size+' / 3'};
$('.wlxdeck').append(b)
});
const options=[
['衣起造浪','release196/assets/vast115.webp','高雄・衣起造浪｜韻手作 × VAST','在高雄，我們和 VAST 邀請大家把回收舊衣編進淨灘撿回的漁網，一起織出一道浪。'],
['筆套','release196/r6/academy/pens.webp','迷你牛仔褲與牛仔裙筆套','褲頭、口袋、百褶裙襬，縮到掌心大，剛好裝進每天用的筆。'],
['杯墊','release196/r6/academy/p1.webp','牛仔布杯墊・工藝示意','熟悉的褲腳車線，如今陪你喝一杯茶。'],
['字母掛飾','release196/r6/academy/earth438.webp','牛仔布字母掛飾','牛仔布上的幾個字母，讓你一眼就認出自己的書包。']];
function choose(i,raw=false){
[...$('.pick').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
const img=$('#denimPhoto'),alt=$('.other484');
img.src=raw?'release196/r6/academy/hand484.webp':options[i][1];img.alt=raw?'手持迷你牛仔褲和牛仔裙筆套':options[i][2];
$('#denimTitle').textContent=options[i][2];$('.chosen').textContent=options[i][3];
$('.tide h2').innerHTML=i?'一件牛仔褲，<br>還能陪你去哪裡？':'一件舊衣，<br>能變成多大的浪？';alt.disabled=i!==1;alt.style.visibility=i!==1?'hidden':'visible';
alt.setAttribute('aria-pressed',String(raw));alt.textContent=raw?'看裝上文具的樣子 ↗':'看筆套實拍 ↗'
}
$('.other484').onclick=()=>choose(1,$('.other484').getAttribute('aria-pressed')!=='true');
options.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);$('.pick').append(b)});choose(0);
})();
