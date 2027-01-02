(()=>{
const root=document.querySelector('#isle'),get=s=>root.querySelector(s),dialog=get('dialog');
const items=[
['咖啡渣',60,85,'showcase/coffee-atelier-138.webp','咖啡渣香牌','香牌上的深褐色，來自每天早晨那杯咖啡。'],
['牛仔布',61,11,'denim114.webp','牛仔布杯墊','杯墊上深淺交錯的藍，還看得出褲腳的車線嗎？'],
['回收瓶蓋',74,60,'release196/r6/academy/caps.webp','小海龜吊飾','小海龜的綠，來自生活裡熟悉的瓶蓋。'],
['牡蠣殼',81,42,'showcase/oyster.webp','海洋風擴香石','從餐桌到衣櫃，海邊的貝殼多了一份香氣。'],
['球場紅土',22,19,'release196/r6/assets/projects/dome-planter.webp','紅土多肉盆','從臺北大巨蛋到辦公桌，盆壁上的小斑點留住了球場的記憶。']
];
const seen=new Set(),pins=[],tabs=[];let current=0,opener;
const compare=document.createElement('button');compare.className='compare';get('.isleStory p').after(compare);
function setStyle(art){
const img=get('.islePhoto img');
const path=items[current][3];
compare.hidden=current===4;if(current===4)art=false;img.src=current===4?path:art?['release196/r6/academy/p0.webp','release196/r6/academy/p1.webp','release196/r6/academy/craft.webp','release196/r6/academy/p2.webp','release196/r6/assets/projects/dome-planter.webp'][current]:(path==='release196/r6/academy/caps.webp'?path:'release196/assets/'+path);
img.alt=items[current][4]+(art?'・工藝示意':'・原圖');
compare.setAttribute('aria-pressed',String(art));
compare.textContent=art?'工藝示意　｜　看原圖':'作品原圖　｜　看美化版'
}
compare.onclick=()=>setStyle(compare.getAttribute('aria-pressed')!=='true');
function show(i){

current=i;let [name,x,y,path,title,desc]=items[i];
setStyle(true);
get('.isleStory .eyebrow').textContent='材料 0'+(i+1)+'　／　'+name;
get('h2').textContent=title;get('.isleStory p').textContent=desc;
seen.add(i);pins[i].classList.add('seen');tabs[i].classList.add('seen');get('output').textContent=seen.size+' / 5';
get('.nextOne').textContent=seen.size===5?'完成探索 ✓':'下一件作品 →';
if(!dialog.open){opener=document.activeElement;dialog.showModal()}
}
items.forEach(([n,x,y],i)=>{
let b=document.createElement('button');b.className='pin';b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label','探索'+n);b.onclick=()=>show(i);get('.terrain').append(b);pins.push(b);
let a=document.createElement('button');a.innerHTML='<b>0'+(i+1)+'</b>'+n;a.onclick=()=>show(i);get('.rail').append(a);tabs.push(a);
});
get('#tryNow').onclick=()=>show(items.findIndex((_,i)=>!seen.has(i))<0?0:items.findIndex((_,i)=>!seen.has(i)));
get('.nextOne').onclick=()=>{if(seen.size===5){dialog.close();return}let i=(current+1)%5;while(seen.has(i))i=(i+1)%5;show(i)};
get('.exit').onclick=get('.return').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{opener?.focus({preventScroll:true});if(seen.size===5)get('.guide span').textContent='五種材料都找到了！再點一次，重看喜歡的作品。'};
})();
