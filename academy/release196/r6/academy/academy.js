(()=>{
'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const modal=$('#popup'), box=$('#box'), frame=$('#frame')
let active,view,previous,routeChosen=false,workChosen=false
function mark(e){
 if(e.target.closest('[data-choice]'))routeChosen=true
 if(e.isTrusted && e.target.closest('#works [role=tab],.art146 [role=group] button'))workChosen=true
}
document.addEventListener('click',mark,true)
if(location.hash==='#works'){
 const piece=new URLSearchParams(location.search).get('piece')
 const idx=['coffee','oyster','seed','mosaic'].indexOf(piece)
 if(idx>=0)workChosen=true
 if(idx>=0)window.addEventListener('DOMContentLoaded',()=>document.getElementById('bbook'+idx)?.click(),{once:true})
}
document.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key))mark(e)},true)
function display(){
 const key=location.hash.substring(1)||document.body.dataset.start||"home"
 const dest=document.getElementById(key)||$('#home'),page=dest.closest('main')||$('#home')
 if(modal.open)modal.close()
 all('main').forEach(m=>m.hidden=m!==page)
 all('nav a').forEach(a=>{if(a.hash==='#'+page.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 document.title=page.querySelector('h1').textContent+'｜Wishlite 永續行動學院'
 view=page.id
 if(key==='upgrade' && dest.querySelector('details'))dest.querySelector('details:last-child').open=true
 if(dest===page||!dest.closest('main')){window.scrollTo(0,0);if(previous)page.focus({preventScroll:true})}
 else dest.scrollIntoView({block:'start'})
 previous=key
}
function openPanel(title,content,pic=false){
 if(!modal.open)active=document.activeElement;$('#title').textContent=title;modal.classList.toggle('pic',pic)
 box.innerHTML=content;if(!modal.open)modal.showModal();modal.scrollTop=0;$('.close').focus({preventScroll:true})
}
function guide(k,stay=false){
 const inner=academyInfo66(k,view)
 if(stay){box.innerHTML=inner;box.querySelector('[aria-pressed="true"]').focus({preventScroll:true});modal.scrollTop=0}
 else openPanel('開課資訊',inner)
}
const edits=new Map()
function ask(topic){
 const drafts={'種子地球迷你課':'您好，我想了解種子地球迷你課的開課安排、費用和材料包內容。','折抵':'您好，我是舊生，想了解已修課程的折抵資格及計算方式。','牡蠣殼五堂專修':'您好，我想了解牡蠣殼五堂專修的課程與材料。','方向':'您好，我想了解永續行動學院，想請團隊協助選課。','直播':'您好，我想詢問免費線上公開課的日期和參加方式。',L1:'您好，我想了解 L1 材料通識班。想確認學費、觀看期限及材料包寄送方式。',L2:'您好，我想了解下一梯 L2 永續體驗設計培訓專班。請問直接報讀的條件、兩天實體課的日期與地點、名額和學費？'}
 const selected=$('[data-choice][aria-pressed="true"]')?.textContent
 const work=$('#works [role=tabpanel]:not([hidden]) h3')?.textContent
 if(routeChosen && selected)drafts.L2='您好，我'+({'手作愛好者':'喜歡手作','教育工作者':'從事教育工作','活動企劃':'從事活動企劃','探索第二專長':'想探索第二專長'})[selected]+'，'+drafts.L2.slice(4)
 if(workChosen && work)drafts.L1='您好，我對'+work+'有興趣，'+drafts.L1.slice(4)
 openPanel('詢問學院','<p class="quiet">選好課程後，複製問題並到永續行動學院 LINE（@403kginl） 貼上送出。這裡不會送出資料或保留名額。</p><label>想了解的課程<select id="topic"><option value="方向">請協助選課</option><option value="直播">公開課詢問</option><option value="種子地球迷你課">種子地球迷你課</option><option value="牡蠣殼五堂專修">牡蠣殼五堂專修</option><option value="L1">L1 材料通識班</option><option value="L2">L2 永續體驗設計培訓專班</option><option value="折抵">舊生折抵</option></select></label><label>想問學院的問題<textarea rows="5" id="draft" maxlength="600"></textarea></label><p class="quiet" role="status" id="response"></p><div class="buttons"><button class="act" id="copy">複製問題</button><a class="act" href="https://line.me/R/ti/p/@403kginl" target="_blank" rel="noopener noreferrer">開啟學院 LINE ↗</a><button class="text" id="done">繼續看課程</button></div>')
 const pick=$('#topic'),draft=$('#draft'),response=$('#response')
 pick.value=topic==='方向'?(view==='l1-intro'?'L1':view==='l2-program'?'L2':view==='live'?'直播':'方向'):topic
 const cachekey=()=>pick.value+'|'+(pick.dataset.goal||'')+'|'+drafts[pick.value]
 function validate(){let empty=!draft.value.trim();$('#copy').disabled=empty;response.textContent=empty?'請先填寫想問的問題。':''}
 function fill(){draft.value=edits.get(cachekey())??pick.dataset.prompt??drafts[pick.value];validate()}
 pick.onchange=e=>{if(e.isTrusted){delete pick.dataset.goal;delete pick.dataset.prompt}fill()};fill()
 draft.oninput=()=>{edits.set(cachekey(),draft.value);validate()}
 $('#done').onclick=()=>modal.close()
 $('#copy').onclick=async()=>{if(!draft.value.trim())return;try{await navigator.clipboard.writeText(draft.value);response.textContent='已複製，請到學院 LINE 貼上並送出。'}catch{draft.focus();draft.select();response.textContent='已選取文字，請使用裝置的複製功能。'}}
}
$('.close').onclick=()=>modal.close()
modal.addEventListener('click',e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()})
modal.addEventListener('close',()=>{if(active?.isConnected&&!active.closest('[hidden]'))active.focus({preventScroll:true})})
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');if(!t)return
 if(t.dataset.mode){let phone=t.dataset.mode==='phone';frame.classList.toggle('phone',phone);all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(t===b)));window.scrollTo(0,0)}
 if(t.hasAttribute('data-bio')){
  const index=t.dataset.bio
  openPanel(index==='3'?'Wishlite 創辦人 · Apple':'Wishlite 夥伴 · '+['MICO','婷婷','阿寶'][index], document.getElementById('bio-'+index).innerHTML)
 }
 if(t.dataset.info){guide(t.dataset.info,!!t.closest('.picker6'));return}
 if(t.dataset.ask)ask(t.dataset.ask)
 if(t.dataset.pop)openPanel('我適合 L1 還是 L2？',$('#comparison').innerHTML)
 if(t.hasAttribute('data-more68')){
  const sheet=t.closest('[data-wall68]').querySelector('template')
  if(sheet)openPanel('合作品牌牆',sheet.innerHTML)
  return
 }
 if(t.dataset.zoom){const i=t.querySelector('img'),src=i?.src||(typeof libraryImages==='undefined'?'release196/assets/academy-partner-story-cards.webp':libraryImages['academy-partner-story-cards']);let title=i?.alt||'Mico、婷婷與阿寶的故事';const casePhoto=!!t.closest('#example,.show67')||t.classList.contains('poster69');
  openPanel(title,'<div class="zoom"><img alt=""></div>'+(casePhoto?'':'<p class="quiet">窄螢幕可左右滑動看細節。</p>'),true);
  const photo=$('.zoom img');
  if(casePhoto)photo.style.minWidth='0';
  photo.alt=title;if(!i){let z=$('.zoom'),n=all('.portrait').indexOf(t);photo.onload=()=>z.scrollLeft=(z.scrollWidth-z.clientWidth)*n/2}photo.src=src}
 if(t.tagName==='A'&&(t.getAttribute('href')||'').startsWith('#')){
  e.preventDefault();if(modal.open)modal.close()
  if(t.hash===location.hash)display();else location.hash=t.hash
 }
})
const showAll=$('#showall'),lessons=all('#lessons details')
function update(){if(!showAll)return;let expanded=lessons.every(d=>d.open);showAll.setAttribute('aria-expanded',String(expanded));showAll.textContent=expanded?'收合全部 －':'展開全部 ＋'}
lessons.forEach(d=>d.ontoggle=update)
if(showAll)showAll.onclick=()=>{let open=!lessons.every(d=>d.open);lessons.forEach(d=>d.open=open);update()}
window.addEventListener('hashchange',display)
const want=new URLSearchParams(location.search).get('ask')
if(['牡蠣殼五堂專修'].includes(want))window.addEventListener('load',()=>ask(want),{once:true})
display()
})()

;document.getElementById('jumpLive')?.addEventListener('click',()=>{const el=document.getElementById('date217');el.focus({preventScroll:true});el.scrollIntoView({block:'start'})})
;(()=>{
 const toggle=document.querySelector('#toggle220'),bar=document.querySelector('#main220'),nav=document.querySelector('#links220')
 const mobile=matchMedia('(max-width:1000px)')
 function show(open){
  toggle.setAttribute('aria-expanded',String(open))
  toggle.setAttribute('aria-label',open?'關閉課程選單':'開啟課程選單')
  toggle.querySelector('path').setAttribute('d',open?'M5 5L19 19M5 19L19 5':'M3 6H21M3 12H21M3 18H21')
 }
 toggle.onclick=()=>show(toggle.getAttribute('aria-expanded')!=='true')
 document.addEventListener('click',e=>{if(!toggle.contains(e.target))show(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){show(false);toggle.focus()}})
 bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))show(false)})
 function sync(){
  show(false)
  const faq=nav.querySelector('[href="#faq"]')
  if(location.hash==='#faq')faq.setAttribute('aria-current','location')
  else faq.removeAttribute('aria-current')
 }
 window.addEventListener('hashchange',sync);mobile.addEventListener('change',sync);sync()
})()
