// WL-ACADEMY-WEB-1226. Shared by both Academy entry points and L2.
// Match the order and assets in r6/#partners04. The historic image includes 23 of these marks.
(() => {
 const assets=new URL('r6/assets/',document.currentScript.src)
 const marks=[["遠雄文教公益基金會", "farglory.png", "--mw:112px;--ar:914/400;--src:100%"],
  ["富邦文教基金會", "fubon.svg", "--mw:130px;--ar:359/60;--src:100%"],
  ["同欣電子", "theil-logo.jpg", "--mw:108px;--ar:372/150;--src:100%"],
  ["台積電", "tsmc.png", "--mw:61px;--ar:304/242;--src:168.42%"],
  ["Google", "google.svg", "--mw:100px;--ar:512/178;--src:100%"],
  ["Microsoft", "microsoft.svg", "--mw:130px;--ar:512/120;--src:100%"],
  ["Meta", "meta.svg", "--mw:116px;--ar:512/114;--src:100%"],
  ["英業達", "inventec.png", "--mw:108px;--ar:462/112;--src:110.8%"],
  ["臺灣證券交易所", "twse.png", "--mw:47px;--ar:323/376;--src:158.5%"],
  ["歐舒丹", "loccitane.png", "--mw:108px;--ar:486/132;--src:105.35%"],
  ["LINE", "line.png", "--mw:44px;--ar:442/443;--src:115.84%"],
  ["IKEA", "ikea.png", "--mw:100px;--ar:440/186;--src:116.36%"],
  ["桃園市政府", "taoyuan.png", "--mw:134px;--ar:395/104;--src:129.62%"],
  ["金寶集團", "kinpo.png", "--mw:62px;--ar:340/300;--src:150.59%"],
  ["微星科技", "msi.png", "--mw:103px;--ar:448/152;--src:114.29%"],
  ["友達光電", "auo.png", "--mw:77px;--ar:330/203;--src:155.15%"],
  ["日月光", "ase.png", "--mw:40px;--ar:298/438;--src:171.8%"],
  ["桃園國際機場", "airport.png", "--mw:46px;--ar:1/1;--src:100%"],
  ["新北市政府", "ntpc-full.png", "--mw:112px;--ar:412/117;--src:124.27%"],
  ["台灣中油", "cpc.png", "--mw:54px;--ar:1/1;--src:134%"],
  ["勤業眾信", "deloitte.png", "--mw:110px;--ar:450/94;--src:113.78%"],
  ["EPSON", "epson.png", "--mw:112px;--ar:404/100;--src:126.73%"],
  ["第一銀行", "firstbank.png", "--mw:113px;--ar:434/160;--src:117.97%"],
  ["玉山銀行", "esun.png", "--mw:120px;--ar:440/126;--src:116.36%"],
  ["國立臺灣科技大學", "taiwan-tech.png", "--mw:122px;--ar:395/144;--src:129.62%"],
  ["國立中央大學", "ncu.png", "--mw:143px;--ar:509/118;--src:100.59%"],
  ["屈臣氏", "watsons.png", "--mw:134px;--ar:445/73;--src:115.06%"],
  ["BMW", "bmw.png", "--mw:48px;--ar:486/485;--src:105.35%"],
  ["宜鼎 Innodisk", "innodisk.png", "--mw:102px;--ar:478/220;--src:107.11%", "43%"]]
 const missing=[['富邦文教基金會',113],['臺灣證券交易所',29],['英業達',77],['新北市政府',93],['日月光',24],['同欣電子',77]]
 function initWall(wall){
 const rail=wall.querySelector('.track68'),tools=wall.querySelector('.tools68')
 const list=document.createElement('ul'),seen=new Map()
 for(const [name,file,style,left] of marks){
  const cell=document.createElement('li'),mark=document.createElement('span'),img=document.createElement('img')
  mark.className='mark67'
  mark.style.cssText=style
  img.alt=name;img.draggable=false;img.loading='eager'
  if(left)img.style.left=left
  img.src=new URL('partners/'+file,assets).href
  mark.append(img);cell.append(mark);list.append(cell);seen.set(name,mark)
 }
 const template=document.createElement('template')
 const sheet=document.createElement('div')
 sheet.className='allPartners68'
 sheet.append(rail.querySelector('img').cloneNode(true))
 for(const [name,width] of missing){
  const mark=seen.get(name).cloneNode(true)
  mark.style.width=(width/8)+'%'
  sheet.append(mark)
 }
 template.content.append(sheet)
 wall.append(template)
 const strip=document.createElement('div')
 strip.className='loop13'
 strip.append(list)
 rail.replaceChildren(strip)
 rail.classList.add('line13')
 tools.hidden=false
 const control=document.createElement('button')
 control.type='button'
 control.setAttribute('aria-controls',rail.id)
 control.className='move13'
 control.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="pause13" d="M6 5h4v14H6zm8 0h4v14h-4z"/><path class="play13" d="M6 4v16l14-8z"/></svg>'
 if(!strip.animate)return
 tools.prepend(control)
 const copy=document.createElement('div')
 copy.className='copy13'
 for(const item of list.children){
  const cell=document.createElement('div')
  cell.append(item.firstElementChild.cloneNode(true))
  cell.querySelector('img').alt=''
  copy.append(cell)
 }
 copy.setAttribute('aria-hidden','true')
 strip.append(copy)
 rail.classList.add('live13')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const duration=5000*list.children.length
 const flow=strip.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d(-50%,0,0)'}],
                         {duration,iterations:Infinity,easing:'linear'})
 flow.pause()
 let paused=motion.matches, visible=false, hovering=false, dragging=null, cooling=false, timer
 const modal=document.getElementById('popup')
 function sync(){
  const blocked=paused||!visible||hovering||dragging||cooling||document.hidden||modal?.open
  if(blocked)flow.pause()
  else flow.play()
  control.classList.toggle('stopped13',paused)
  const label=paused?'播放品牌輪播':'暫停品牌輪播'
  control.title=label
  control.setAttribute('aria-label',label)
 }
 function shift(px){
  const w=list.getBoundingClientRect().width
  if(!w)return
  const target=Number(flow.currentTime)+px*duration/w
  flow.currentTime=(target%duration+duration)%duration
 }
 function rest(){
  clearTimeout(timer);cooling=true;sync()
  timer=setTimeout(()=>{cooling=false;sync()},2000)
 }
 control.hidden=false
 control.addEventListener('click',()=>{
  paused=!paused;cooling=false;clearTimeout(timer);sync()
 })
 rail.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovering=true;sync()}})
 rail.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovering=false;sync()}})
 rail.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return
  dragging={id:e.pointerId,x:e.clientX}
  rail.setPointerCapture(e.pointerId);sync()
 })
 rail.addEventListener('pointermove',e=>{
  if(dragging?.id!==e.pointerId)return
  shift(dragging.x-e.clientX);dragging.x=e.clientX
 })
 function release(e){
  if(dragging?.id!==e.pointerId)return
  dragging=null
  if(e.pointerType==='mouse')hovering=rail.matches(':hover')
  rest()
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(event,release)
 rail.addEventListener('wheel',e=>{
  if(!e.deltaX||Math.abs(e.deltaX)<=Math.abs(e.deltaY)||e.ctrlKey)return
  e.preventDefault();rest();shift(e.deltaX)
 },{passive:false})
 rail.addEventListener('keydown',e=>{
  if(e.key===' '||e.key==='Enter'){e.preventDefault();control.click();return}
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  e.preventDefault();paused=true;sync()
  const width=list.firstElementChild.getBoundingClientRect().width
  if(e.key==='Home'||e.key==='End'){flow.currentTime=0;if(e.key==='End')shift(-width)}
  else shift((e.key==='ArrowRight'?1:-1)*width)
 })
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(rail)
 }else visible=true
 if(modal)new MutationObserver(sync).observe(modal,{attributes:true,attributeFilter:['open']})
 document.addEventListener('visibilitychange',sync)
 motion.addEventListener?.('change',()=>{paused=motion.matches;sync()})
 sync()
 }
 document.querySelectorAll('[data-wall68]').forEach(initWall)
})()
