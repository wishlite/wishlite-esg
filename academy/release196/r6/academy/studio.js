(()=>{
const $=s=>document.querySelector('#studio '+s),seen=new Set();
const cards=[
['release196/r6/academy/shellpot.webp','多肉小盆','這株多肉，為什麼不用澆水？','葉片是用蜂蠟做的','一片片飽滿的葉子是用蜂蠟做的。再往下看，托住它的小盆裡還藏著牡蠣殼粉。','韻手作・牡蠣殼盆器與蜂蠟多肉'],
['release196/assets/paint119.webp','海岸肌理畫','畫裡的沙灘，用的是什麼？','沙灘裡有咖啡渣','海岸線上的褐色顆粒，原來是早晨那杯咖啡留下的。','韻手作・咖啡渣創作'],
['release196/r6/academy/turtles-upright.webp','小海龜吊飾','龜殼的顏色，從哪裡來？','來自回收瓶蓋','瓶蓋原有的顏色，讓每隻小海龜都有自己的花紋。','韻手作・回收塑膠創作']];
cards.forEach(([src,name,q,title,desc,credit],i)=>{
let b=document.createElement('button');b.className='wlxflip';b.setAttribute('aria-pressed','false');
b.innerHTML='<span class="wlxturn"><span class="wlxface wlxfront"><img src="'+src+'" alt="'+name+'" loading="lazy"><span class="wlxcaption"><small>0'+(i+1)+'　'+name+'</small><strong>'+q+'</strong><span>翻面看答案　↻</span></span></span><span class="wlxface wlxback" aria-hidden="true"><small>0'+(i+1)+'　'+name+'</small><strong>'+title+'</strong><span>'+desc+'</span><small>'+credit+'</small><span>回看作品　↺</span></span></span>';
b.onclick=()=>{let on=b.getAttribute('aria-pressed')==='false';b.setAttribute('aria-pressed',on);b.querySelector('.wlxfront').setAttribute('aria-hidden',on);b.querySelector('.wlxback').setAttribute('aria-hidden',!on);seen.add(i);$('.wlxstatus output').textContent='已翻閱 '+seen.size+' / 3'};
$('.wlxdeck').append(b)
});
const options=[
['裝置藝術','release196/assets/vast115.webp','高雄・衣起造浪｜韻手作 × VAST','在高雄，我們和 VAST 邀請大家把回收舊衣編進淨灘撿回的漁網，一起織出一道浪。'],
['公益循環','release196/r6/academy/give.webp','整理好衣物，送到需要的地方','捐贈前，先看看公益團體需要的尺寸和季節。把合適的衣服洗淨、晾乾，讓下一個人收到就能穿。'],
['生活美學','release196/r6/academy/hand484.webp','迷你牛仔裙與牛仔褲筆套','穿舊的牛仔褲還有結實的布料。我們把口袋、車線和裙襬的細節縮小，做成能掛在包包上的筆套。']];
function choose(i,raw=false){
$('#agenda90 h2').innerHTML=['一件舊衣，<br>和大家織成一道浪。','還能穿的衣服，<br>先找需要它的人。','把牛仔褲縮小，<br>做一個隨身筆套。'][i];
[...$('.pick').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
const img=$('#denimPhoto'),alt=$('.other484');
img.src=raw?'release196/r6/academy/pens.webp':options[i][1];img.alt=raw?'裝上文具的牛仔布筆套':options[i][2];
$('#denimTitle').textContent=options[i][2];$('.chosen').textContent=options[i][3];
alt.hidden=i!==2;alt.style.display=i===2?'inline-block':'none';
alt.setAttribute('aria-pressed',String(raw));alt.textContent=raw?'看手持筆套 ↩':'看裝上文具的樣子 ↗'
}
$('.other484').onclick=()=>choose(2,$('.other484').getAttribute('aria-pressed')!=='true');
options.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);$('.pick').append(b)});choose(0);
})();
