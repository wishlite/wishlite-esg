/* Wishlite bilingual presentation layer. Native forms, values and checkout stay intact. */
(function(){'use strict';
 if(location.pathname.indexOf('/admin')===0)return;
 const script=document.currentScript;
 const BASE=script?.dataset.assetsBase||new URL('.',script.src).href;
 const PREVIEW=script?.dataset.preview==='true';
 const parameters=new URLSearchParams(location.search);
 let saved='';try{saved=localStorage.getItem('wishlite-language')||''}catch{}
 const language=parameters.get('lang')==='zh'?'zh':parameters.get('lang')==='en'?'en':saved==='en'?'en':'zh';
 const en=language==='en';
 if(parameters.get('lang')==='en'||parameters.get('lang')==='zh'){try{localStorage.setItem('wishlite-language',language)}catch{}}
 const normal=s=>String(s||'').replace(/\s+/g,' ').trim();
 const route=location.pathname.replace(/^\/+|\/+$/g,'');
 let dictionary={},images={},assets={},metadata={},compactDictionary=new Map();
 let ready=false,queued=false,applying=false;
 const observed=new WeakSet(),observers=[];
 const trusted=(host)=>host==='wishlite.com.tw'||host==='www.wishlite.com.tw'||(PREVIEW&&host===location.hostname);
 function localeURL(href,wanted=language){
  try{const u=new URL(href,document.baseURI);if(!trusted(u.hostname)||u.pathname.indexOf('/admin')===0||/^\/(images|static|download)\//.test(u.pathname))return href;
   const moved={'/product/detail/202':'/product/detail/437','/product/detail/406':'/product/detail/370','/product/detail/450':'/product/detail/364'};if(moved[u.pathname])u.pathname=moved[u.pathname];
   if(wanted==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');
   if(PREVIEW&&u.hostname==='wishlite.com.tw'){u.protocol=location.protocol;u.host=location.host}
   return u.href;
  }catch{return href}
 }
 function setLanguage(wanted){try{localStorage.setItem('wishlite-language',wanted)}catch{}location.assign(localeURL(location.href,wanted))}
 function bindSwitch(root=document){
  root.querySelectorAll?.('nav a,.mobile-nav a').forEach(a=>{
   const href=a.getAttribute('href')||'';
   if(!a.hasAttribute('data-wl-language')&&!/\/service\/detail\/41(?:[?#]|$)/.test(href))return;
   if(!a.closest('.navbar,.mobile-nav,.naviMain'))return;
   a.dataset.wlLanguage='true';const caption=en?'繁體中文':'English';if(a.textContent!==caption)a.textContent=caption;const target=localeURL(location.href,en?'zh':'en');if(a.href!==target)a.href=target;
   if(!a.dataset.wlBound){a.dataset.wlBound='true';a.addEventListener('click',e=>{e.preventDefault();setLanguage(en?'zh':'en')})}
  });
 }
 function t(source){
  const key=normal(source);if(Object.prototype.hasOwnProperty.call(dictionary,key))return dictionary[key];
  const compact=compactDictionary.get(key.replace(/\s+/g,''));if(compact)return compact;
  const materials={'大豆蠟':'Soy wax','蜂蠟':'Beeswax','石蠟':'Paraffin wax','植物蠟':'Plant wax','牡蠣殼再利用':'Recovered oyster-shell material','牡蠣殼再生材料':'Recovered oyster-shell material','咖啡渣再利用':'Recovered coffee grounds','回收瓶蓋再生塑膠':'Recycled bottle-cap plastic','桂花葉脈':'Osmanthus leaf veins','原木':'Wood','玻璃':'Glass','棉線':'Cotton cord','天然素材':'Natural materials','回收紙纖':'Recovered paper fibre','再生紙纖':'Recovered paper fibre','未使用 NG 尿布紙纖':'Unused off-spec diaper fibre','石膏':'Gypsum','再生石膏':'Recovered gypsum','咖啡渣布':'Coffee-ground fabric','咖啡渣皮革':'Coffee-ground leather','氨基酸皂基':'Amino-acid soap base','皂基':'Soap base','精油':'Essential oils','香氛':'Fragrance','松果':'Pine cones','永生花':'Preserved flowers','不凋花':'Preserved flowers','水晶':'Crystals','椰子殼':'Coconut shells','椰殼':'Coconut shells','海廢塑膠':'Recovered marine plastic'};
  Object.assign(materials,{"PCR 回收塑膠":"Post-consumer recycled plastic","PCR 回收塑膠／牡蠣殼再利用":"Post-consumer recycled plastic / Recovered oyster-shell material","再生寶特瓶紗":"Recycled PET yarn","再生紙纖＋植物種子":"Recovered paper fibre + Plant seeds","回收咖啡豆袋":"Recovered coffee sacks","大豆蠟＋蜂蠟":"Soy wax + Beeswax","大豆蠟＋蜂蠟；容器／底座：PCR 回收塑膠":"Soy wax + Beeswax; vessel / base: post-consumer recycled plastic","大豆蠟＋蜂蠟；底座：PCR 回收塑膠":"Soy wax + Beeswax; base: post-consumer recycled plastic","大豆蠟＋蜂蠟；牡蠣殼再利用":"Soy wax + Beeswax; recovered oyster-shell material","底座：PCR 回收塑膠":"Base: post-consumer recycled plastic","底座：再生塑木":"Base: recycled plastic-wood material","橙片＋天然果木":"Orange slices + Natural fruit-tree wood","永生花＋牡蠣殼再利用":"Preserved flowers + Recovered oyster-shell material","永生花＋香氛":"Preserved flowers + Fragrance","海鹽＋植物精油＋乾燥花":"Sea salt + Plant essential oils + Dried flowers","皂泥":"Soap clay","竹材":"Bamboo","竹篩＋永生花":"Bamboo sieve + Preserved flowers","紙革＋rPET 再生膜":"Paper leather + Recycled PET film","胺基酸皂基":"Amino-acid soap base","草本植物＋布料＋麻繩":"Herbs + Fabric + Hemp cord","麻布":"Hemp fabric","牡蠣殼再生材料｜八角盆款":"Recovered oyster-shell material | Octagonal planter option","另搭配大豆蠟與蜂蠟":"Also incorporates soy wax and beeswax"});
  if(materials[key])return materials[key];
  let tag=key.match(/^(.*?)【([^】]+)】$/);if(tag){const prefix=t(tag[1]),parts=tag[2].split(/[＋+／/]/).map(x=>t(x.trim()));if(!/[\u3400-\u9fff]/.test(prefix+parts.join('')))return(prefix?prefix+' · ':'')+parts.join(' + ')}
  let removal=key.match(/^移除(.+)$/);if(removal){const name=t(removal[1]);if(name!==removal[1])return 'Remove '+name}
  let parts=key.match(/^(.*?)(作品照片|款式參考)$/);if(parts){const name=t(parts[1]);if(name!==parts[1])return name+(parts[2]==='作品照片'?' — product photograph':' — design reference')}
  parts=key.match(/^(.+)，(上一張|下一張)$/);if(parts){const label=t(parts[1]);if(label!==parts[1])return label+(parts[2]==='上一張'?' — previous':' — next')}
  parts=key.match(/^CHAPTER (\d+) \/ (.+)$/);if(parts){const name=t(parts[2]);if(name!==parts[2])return 'CHAPTER '+parts[1]+' / '+name}
  parts=key.match(/^時間[｜|]約?\s*([\d–—~－-]+)\s*分鐘$/);if(parts)return 'Duration | Approximately '+parts[1]+' minutes';
  parts=key.match(/^時間[｜|](.+)$/);if(parts){const value=t(parts[1]);if(value!==parts[1])return 'Duration | '+value}
  parts=key.match(/^(體驗工作坊|商品／禮品)\s*·\s*(.+)$/);if(parts){const materials=parts[2].split('／').map(x=>t(x)).join(' / ');if(!/[\u3400-\u9fff]/.test(materials))return(parts[1]==='體驗工作坊'?'Workshop':'Product / gift')+' · '+materials}
  parts=key.match(/^參考價格[｜|](.+)$/);if(parts){let price=parts[1].replace('洽詢報價','Enquire for a quote').replace('官網標示 ','Listed price ').replace('客製專案洽詢','Enquire about a custom project').replace(' 起／組',' per set and up');if(!/[\u3400-\u9fff]/.test(price))return 'Indicative price | '+price}
  let match=key.match(/^(\d+)\s*款$/);if(match)return match[1]+' options';
  match=key.match(/^(\d+)\s*個(體驗|禮品)選擇$/);if(match)return match[1]+(match[2]==='體驗'?' workshop options':' gift options');
  match=key.match(/^第\s*(\d+)\s*頁$/);if(match)return 'Page '+match[1];
  match=key.match(/^(?:查看|另開)(?:完整)?照片[：:]?\s*(.*)$/);if(match)return 'View photograph'+(match[1]?' — '+t(match[1]):'');
  // Only compact interface summaries use phrase substitution; public prose uses full authored copy.
  if(key.length<190&&/[｜|／；：、]/.test(key)){
   let changed=key;
   const phrases=['加入時的條件｜','目前選擇條件｜','加入時的條件','目前選擇條件','材料頁','材料：','所有材料','全部材料','先看看，不限時間','先看看，不限對象','親子共作','校園學生','企業成人','社區／跨齡','不限時間','尚未確定','待確認','待討論','時間｜','對象｜','咖啡渣','牡蠣殼','回收牛仔褲','自然素材','再生紅土','回收瓶蓋','NG 尿布紙纖','體驗','禮品'];
   for(const phrase of phrases)if(dictionary[phrase])changed=changed.split(phrase).join(dictionary[phrase]);
   if(!/[\u3400-\u9fff]/.test(changed))return changed.replaceAll('、',', ');
  }
  return source;
 }
 function excluded(el){return !el||!!el.closest('script,style,noscript,textarea,input,a[data-wl-language],[data-wl-user-content="true"],.wl-image-en')}
 function paragraph(el){
  if(el.tagName!=='P'||el.closest('.wl-image-en,[data-wl-language],[data-wl-user-content="true"]'))return;
  if([...el.querySelectorAll('*')].some(n=>!['STRONG','EM','B','I','SPAN','SMALL','BR','U','S','SUP','SUB'].includes(n.tagName)))return;
  const key=normal(el.textContent),value=t(key);if(!value||value===key||!/[\u3400-\u9fff]/.test(key))return;
  const fragment=document.createDocumentFragment();String(value).split('\\n').forEach((part,i)=>{if(i)fragment.append(document.createElement('br'));fragment.append(document.createTextNode(part))});el.replaceChildren(fragment);
 }
 function fixAttributes(el){
  if(el.matches?.('option')&&!el.hasAttribute('value'))el.setAttribute('value',el.textContent);
  for(const name of ['alt','aria-label','title','placeholder','data-title','data-placeholder']){
   if(!el.hasAttribute?.(name))continue;const old=el.getAttribute(name),value=t(old);if(value!==old)el.setAttribute(name,value);
  }
  if(el.tagName==='META'&&el.hasAttribute('content')){const old=el.content,value=t(old);if(value!==old)el.content=value}
  if(el.tagName==='A'&&!el.hasAttribute('data-wl-language')){
   if(/\/product\/detail\/152(?:[?#]|$)/.test(el.getAttribute('href')||'')){el.href=localeURL('https://wishlite.com.tw/service/detail/28');el.textContent='Explore current workshops';el.title='The original course listing is no longer available.';}

   const old=el.getAttribute('href')||'';
   if(old&&!/^(#|javascript:|mailto:|tel:)/i.test(old)){const value=localeURL(old);if(value!==el.href)el.href=value}
   if(/\.pdf(?:[?#]|$)/i.test(old)&&!el.dataset.wlPdfNote){
    el.dataset.wlPdfNote='true';if(!/Chinese/i.test(el.textContent))el.append(document.createTextNode(' (Chinese PDF)'));
   }
  }
  if(el.tagName==='A'&&/facebook\.com\/sharer|social-plugins\.line\.me\/lineit\/share/.test(el.href)){
   const share=new URL(el.href);for(const field of ['u','url'])if(share.searchParams.has(field))share.searchParams.set(field,localeURL(share.searchParams.get(field)));el.href=share.href;
  }
  if(el.tagName==='TEXTAREA'&&['新增回應....','新增回應...'].includes(el.value.trim())&&!el.dataset.wlUserContent){el.value='';el.placeholder='Write a comment…'}
  if(el.tagName==='A'&&!el.querySelector('img,picture,svg')&&!el.dataset.wlExternalLanguage&&/wishlite\.notion\.site|wishlite\.github\.io\/wishlite-esg\/(academy|material-island)|wishlite\.my\.canva\.site/.test(el.href)){
   el.dataset.wlExternalLanguage='true';el.title='Opens an external resource in Chinese';el.setAttribute('aria-label',normal(el.textContent)+' — external resource in Chinese');
  }
  if(el.tagName==='IFRAME'){
   const old=el.getAttribute('title');if(old)el.title=t(old);
  }
 }
 function originalPath(src){try{return decodeURIComponent(new URL(src,location.href).pathname)}catch{return ''}}
 function imageLayouts(root){
  root.querySelectorAll?.('.html-info img').forEach(img=>{
   if(img.closest('.wl-image-en,.wl-photo-slice'))return;
   const html=images[originalPath(img.getAttribute('src')||img.src)];if(!html)return;
   const holder=document.createElement('template');holder.innerHTML=html;holder.content.querySelectorAll('img[src^="/assets/"]').forEach(image=>image.src=new URL(image.getAttribute('src').slice(1),BASE).href);
   const parent=img.parentElement;
   if(parent?.tagName==='A'&&parent.childElementCount===1){parent.replaceWith(holder.content)}
   else if(parent?.tagName==='P'&&parent.childElementCount===1&&normal(parent.textContent)===''){parent.replaceWith(holder.content)}
   else img.replaceWith(holder.content);
  });
 }
 function addStyle(href,id){if(document.getElementById(id))return;const link=document.createElement('link');link.id=id;link.rel='stylesheet';link.href=new URL(href,BASE).href;document.head.append(link)}
 function banners(root){
  const banner=root.querySelector?.('#index-kv');if(!banner)return;
  const slides=[...banner.querySelectorAll('.carousel-item')];
  slides.forEach((slide,i)=>{
   if(i<3){slide.querySelectorAll('source').forEach(s=>{const mobile=/max-width/.test(s.media);s.srcset=new URL('assets/banner-en/'+String(i+1).padStart(2,'0')+'-'+(mobile?'mobile':'desktop')+'.jpg',BASE).href});slide.querySelectorAll('img').forEach(img=>{img.src=new URL('assets/banner-en/'+String(i+1).padStart(2,'0')+'-desktop.jpg',BASE).href;img.alt=assets.bannerAlt[i]||''})}
   if(i===3&&!slide.querySelector('.wl-exhibition-copy')){slide.classList.add('wl-exhibition-en');const copy=document.createElement('div');copy.className='wl-exhibition-copy';copy.innerHTML='<strong>From one creation<br>to a wider world<br>of sustainable design.</strong><span>Exhibitions &amp; spaces</span>';slide.append(copy)}
  });
 }
 function diagrams(root){
  root.querySelectorAll?.('img').forEach(img=>{
   if(img.closest('.wl-evo-art,.wl-en-diagram'))return;
   const path=originalPath(img.getAttribute('src')||img.src),html=assets.diagrams?.[path];if(!html)return;
   const template=document.createElement('template');template.innerHTML=html;
   const figure=template.content.firstElementChild;if(img.id)figure.id=img.id;
   const parent=img.parentElement;
   if(parent?.tagName==='P'){const div=document.createElement('div');for(const attr of parent.attributes)div.setAttribute(attr.name,attr.value);parent.replaceWith(div);div.append(figure);}
   else if(parent?.tagName==='A'&&parent.childElementCount===1){parent.replaceWith(figure)}
   else img.replaceWith(figure);
  });
 }
 function metadataUpdate(){
  document.documentElement.lang='en';document.documentElement.dataset.wlLanguage='en';
  if(metadata.title)document.title=metadata.title;
  function meta(name,content,property=false){if(!content)return;let el=document.querySelector('meta['+(property?'property':'name')+'="'+name+'"]');if(!el){el=document.createElement('meta');el.setAttribute(property?'property':'name',name);document.head.append(el)}el.content=content}
  meta('description',metadata.description);meta('og:title',metadata.title,true);meta('og:description',metadata.description,true);
  const canonical=new URL(location.href);canonical.hash='';for(const key of [...canonical.searchParams.keys()])if(/^utm_|^fbclid$|^gclid$/.test(key))canonical.searchParams.delete(key);canonical.searchParams.set('lang','en');
  let link=document.querySelector('link[rel="canonical"]');if(!link){link=document.createElement('link');link.rel='canonical';document.head.append(link)}link.href=canonical.href;
  for(const [lang,href] of [['en',canonical.href],['zh-Hant',localeURL(canonical.href,'zh')]]){let l=document.querySelector('link[rel="alternate"][hreflang="'+lang+'"]');if(!l){l=document.createElement('link');l.rel='alternate';l.hreflang=lang;document.head.append(l)}l.href=href}
 }
 function originalDocuments(root){
  root.querySelectorAll?.('.html-info img').forEach(img=>{
   const note=assets.originalDocuments?.[originalPath(img.src)];if(!note||img.closest('.wl-original-document'))return;
   const wrap=document.createElement('figure');wrap.className='wl-original-document';img.replaceWith(wrap);wrap.append(img);const caption=document.createElement('figcaption');caption.textContent=note;wrap.append(caption);img.alt=note;
  });
 }
 function materialArt(root){
  root.querySelectorAll?.('img#story-image').forEach(img=>{
   const art=assets.materialArt?.[originalPath(img.src)];if(!art||img.closest('.wl-material-art'))return;
   const wrap=document.createElement('div');wrap.className='wl-material-art';wrap.style.cssText='position:relative;min-width:0;aspect-ratio:'+art.aspect;img.replaceWith(wrap);wrap.append(img);img.style.cssText='display:block;width:100%;height:auto;max-height:none;object-fit:contain';
   const caption=document.createElement('span');caption.className='wl-material-caption';caption.textContent=art.caption;caption.style.cssText='position:absolute;background:#fff;white-space:pre-line;line-height:1.3;color:#304c3d;font-family:inherit;font-size:clamp(12px,1.35vw,19px);display:flex;align-items:center;left:'+art.left*100+'%;top:'+art.top*100+'%;width:'+art.width*100+'%;min-height:'+art.height*100+'%;padding:3px;box-sizing:border-box';wrap.append(caption);
   img.alt='Material story illustration: '+art.caption.replaceAll('\n',' ');
  });
 }
 function nativeAdditions(root){
  if(!root.querySelector||new URLSearchParams(location.search).get('view')!=='material-oyster')return;
  const track=root.querySelector('#related-track-activity');if(!track)return;
  for(const item of assets.oysterAdditions||[]){
   const id=String(item.url||'').match(/detail\/(\d+)/)?.[1];if(!id||track.querySelector('[data-oyster-aroma="'+id+'"]'))continue;
   const article=document.createElement('article');article.className='result-card';article.dataset.oysterAroma=id;
   const image=document.createElement('img');image.className='photo';image.src=item.image;image.alt=t(item.name)+' — design reference';image.loading='lazy';
   const body=document.createElement('div');body.className='result-body';const label=document.createElement('p');label.className='item-kind';label.textContent='Workshop · Recovered oyster-shell material';const name=document.createElement('h3');name.textContent=t(item.name);const description=document.createElement('p');description.className='item-description';description.textContent=t(item.description||item.summary||'');const actions=document.createElement('div');actions.className='item-actions';const a=document.createElement('a');a.className='secondary-action';a.href=localeURL(item.url);a.textContent='Full workshop details';actions.append(a);body.append(label,name,description,actions);article.append(image,body);track.append(article);
  }
  const count=[...(track.closest('.related-group')?.querySelectorAll('.section-top *')||[])].find(e=>e.children.length===0&&/^\d+\s*(款|options)$/.test(normal(e.textContent)));if(count)count.textContent=track.querySelectorAll('.result-card').length+' options';
 }
 function englishCoffeeReader(root){
  if(route!=='service/detail/21'||root!==document||document.documentElement.dataset.wlEnglishCoffee)return;
  const old=document.querySelector('#coffee-catalog-reader'),button=document.querySelector('#coffee-catalog-open');if(!old||!button)return;
  document.documentElement.dataset.wlEnglishCoffee='true';
  const PDF=PREVIEW?new URL('coffee-catalogue-en.pdf',BASE).href:'https://wishlite.github.io/wishlite-esg/website-language/20261203-r7/Wishlite-Coffee-Ground-Catalogue-EN-2026.pdf';
  const wasOpen=old.open||location.hash==='#coffee-catalog-reader';
  const open=button.cloneNode(true);button.replaceWith(open);
  const reader=document.createElement('dialog');reader.id='coffee-catalog-reader';reader.setAttribute('aria-label','Coffee-ground catalogue — English edition');
  reader.style.cssText='box-sizing:border-box;width:min(96vw,960px);max-height:96dvh;background:#f9f6f0;color:#463c31;padding:12px;border:1px solid #e8dcc8;border-radius:12px;';
  reader.innerHTML='<style>#coffee-catalog-reader::backdrop{background:#0005}#coffee-catalog-reader .wl-coffee-toolbar{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center}#coffee-catalog-reader button,#coffee-catalog-reader select{font:inherit;font-size:14px;padding:6px 10px;border:1px solid #d9cbb9;border-radius:5px;background:#fffdf9;color:#3d5a3e}#coffee-catalog-reader button:disabled{opacity:.4}#coffee-catalog-reader a{color:#3d5a3e;text-decoration:underline;font-size:14px}#coffee-catalog-reader canvas{display:block;width:100%;height:auto}#coffee-catalog-reader .wl-coffee-stage{max-height:calc(96dvh - 150px);overflow:auto;overscroll-behavior:contain}#coffee-catalog-reader .wl-coffee-surface{position:relative;margin:auto}#coffee-catalog-reader [data-links]{position:absolute;inset:0}#coffee-catalog-reader [data-links] a:focus-visible{outline:2px solid #b87925;background:#fff7}#coffee-catalog-reader [role=status]{font-size:14px;text-align:center;margin:7px 0}</style><div class="wl-coffee-toolbar"><label>Page <select aria-label="Catalogue page" disabled></select></label><button type="button" data-zoom>Zoom in</button><a data-pdf target="_blank" rel="noopener">Open English PDF</a><button type="button" data-close-reader>Close</button></div><p role="status">Loading the English catalogue…</p><div class="wl-coffee-stage"><div class="wl-coffee-surface"><canvas role="img" aria-label="English coffee-ground catalogue page"></canvas><div data-links></div></div></div><div class="wl-coffee-toolbar" style="margin-top:8px"><button type="button" data-prev disabled>Previous page</button><button type="button" data-next disabled>Next page</button></div>';
  old.replaceWith(reader);
  const select=reader.querySelector('select'),status=reader.querySelector('[role=status]'),canvas=reader.querySelector('canvas'),links=reader.querySelector('[data-links]'),stage=reader.querySelector('.wl-coffee-stage'),surface=reader.querySelector('.wl-coffee-surface'),prev=reader.querySelector('[data-prev]'),next=reader.querySelector('[data-next]'),zoomButton=reader.querySelector('[data-zoom]');
  const pdfLink=reader.querySelector('[data-pdf]');pdfLink.href=PDF;pdfLink.dataset.wlPdfNote='true';pdfLink.setAttribute('aria-label','Open or download the English PDF catalogue');
  let book,current=1,busy=false,zoom=false,ratio=1200/831;
  function size(){const w=Math.min(stage.clientWidth,(innerHeight-185)*ratio);surface.style.width=(zoom?Math.max(stage.clientWidth*(innerWidth<640?3.2:1.7),w):Math.max(180,w))+'px';surface.style.maxWidth=zoom?'none':'100%';zoomButton.textContent=zoom?'Fit page':'Zoom in'}
  async function show(number){
   if(busy)return;busy=true;select.disabled=true;prev.disabled=next.disabled=true;
   try{
    if(!book){const base='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/';const pdf=await import(base+'pdf.min.mjs');pdf.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';book=await pdf.getDocument({url:PDF,isEvalSupported:false}).promise;for(let n=1;n<=book.numPages;n++)select.add(new Option(n+' / '+book.numPages,n))}
    current=Math.min(Math.max(1,number),book.numPages);select.value=String(current);status.textContent='Page '+current+' of '+book.numPages+' · English edition';
    const page=await book.getPage(current),viewport=page.getViewport({scale:2});ratio=viewport.width/viewport.height;canvas.width=viewport.width;canvas.height=viewport.height;canvas.setAttribute('aria-label','English catalogue, page '+current+' of '+book.numPages);links.replaceChildren();size();
    await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
    for(const item of await page.getAnnotations()){
     if(!item.dest&&!item.url)continue;const a=document.createElement('a'),rect=viewport.convertToViewportRectangle(item.rect);Object.assign(a.style,{position:'absolute',left:100*Math.min(rect[0],rect[2])/viewport.width+'%',top:100*Math.min(rect[1],rect[3])/viewport.height+'%',width:100*Math.abs(rect[2]-rect[0])/viewport.width+'%',height:100*Math.abs(rect[3]-rect[1])/viewport.height+'%'});
     if(item.dest){a.href='#coffee-catalog-reader';a.setAttribute('aria-label','Go to catalogue section');a.onclick=async e=>{e.preventDefault();const d=typeof item.dest==='string'?await book.getDestination(item.dest):item.dest;if(d)show((typeof d[0]==='number'?d[0]:await book.getPageIndex(d[0]))+1)}}
     else if(/^(https:|mailto:)/.test(item.url)){a.href=item.url;a.setAttribute('aria-label',item.url.startsWith('mailto:')?'Prepare an email enquiry about this design':'View product details in English');if(item.url.startsWith('https:')){a.target='_blank';a.rel='noopener'}}else continue;
     links.append(a);
    }
   }catch(e){status.textContent='Please open the English PDF using the link above.';console.error('English catalogue could not load',e)}finally{busy=false;select.disabled=!book;prev.disabled=!book||current<=1;next.disabled=!book||current>=book.numPages}
  }
  open.addEventListener('click',e=>{e.preventDefault();if(!reader.open)reader.showModal();size();if(!book)show(1)});
  select.onchange=()=>show(Number(select.value));prev.onclick=()=>show(current-1);next.onclick=()=>show(current+1);reader.querySelector('[data-close-reader]').onclick=()=>reader.close();zoomButton.onclick=()=>{zoom=!zoom;size()};
  reader.addEventListener('keydown',e=>{if(e.target===select||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1))});
  let touchStart;surface.addEventListener('touchstart',e=>{touchStart=!zoom&&e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});surface.addEventListener('touchend',e=>{if(!touchStart)return;const p=e.changedTouches[0],dx=p.clientX-touchStart[0],dy=p.clientY-touchStart[1];touchStart=null;if(Math.abs(dx)>42&&Math.abs(dx)>1.3*Math.abs(dy))show(current+(dx<0?1:-1))},{passive:true});window.addEventListener('resize',size);
  if(wasOpen){reader.showModal();size();show(1)}
 }

 function translateRoot(root){
  if(!root?.querySelectorAll)return;
  englishCoffeeReader(root);nativeAdditions(root);
  root.querySelectorAll('option:not([value])').forEach(el=>el.setAttribute('value',el.textContent));
  root.querySelectorAll('p').forEach(paragraph);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>excluded(n.parentElement)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  let node;while(node=walker.nextNode()){
   const old=node.nodeValue,key=normal(old);if(!/[\u3400-\u9fff]/.test(key))continue;const value=t(key);if(value!==key&&value!==old)node.nodeValue=(old.match(/^\s*/)?.[0]||'')+value+(old.match(/\s*$/)?.[0]||'');
  }
  root.querySelectorAll('*').forEach(el=>{
   if(!el.closest?.('script,noscript,.wl-image-en'))fixAttributes(el);
   if(el.shadowRoot){observe(el.shadowRoot);translateRoot(el.shadowRoot)}
  });
  root.querySelectorAll('style').forEach(style=>{
   if(style.id?.startsWith('wl-language'))return;
   const old=style.textContent;
   const value=old.replace(/content\s*:\s*(["'])([^"']*)\1/g,(all,q,s)=>{const v=t(s);return v===s?all:'content:'+q+String(v).replaceAll('\\','\\\\').replaceAll(q,'\\'+q)+q});
   if(value!==old)style.textContent=value;
  });
  if(route.startsWith('news/detail/')&&[12,13,15,16,18,20,21,22,23,25,26,27].includes(Number(route.split('/').pop()))&&!root.querySelector('.wl-archive-note')){
   const article=root.querySelector('.html-info');if(article){const note=document.createElement('p');note.className='wl-archive-note';note.textContent='Past event announcement. Dates and arrangements are retained as a record. Please contact us for current activities.';article.prepend(note)}
  }
  root.querySelectorAll('a').forEach(a=>{if(normal(a.textContent)==='Wishlite Wishlite')a.textContent='Wishlite'});
  root.querySelectorAll('h1,h2').forEach(el=>{const value=normal(el.textContent),m=value.match(/^(.+?)\s+\1$/i);if(m&&!el.querySelector('a,button'))el.textContent=m[1]});
  if(route==='service/detail/41'){
   root.querySelectorAll('.html-info a').forEach(a=>{try{if(new URL(a.href).hostname==='wishlite.com.tw'){if(a.textContent==='Chinese website')a.textContent='Home';else if(a.textContent.includes(' (Chinese)'))a.textContent=a.textContent.replace(' (Chinese)','')}}catch{}});
   root.querySelectorAll('.html-info p').forEach(p=>{if(p.textContent.startsWith('This page introduces our services in English. Links marked'))p.textContent='Explore our services, materials and projects through the links below. Please email us to discuss your project; teaching language and overseas delivery are confirmed individually.'});
  }
  if(route==='blog/article/46')root.querySelectorAll('.story h2 .phrase').forEach(el=>{if(el.textContent&&!/\s$/.test(el.textContent))el.appendChild(document.createTextNode(' '))});
  root.querySelectorAll('#wl-intro .wl-intro-lead-inclusive .wl-ph').forEach(el=>{if(el.textContent&&!/\s$/.test(el.textContent))el.appendChild(document.createTextNode(' '))});
  imageLayouts(root);diagrams(root);banners(root);materialArt(root);originalDocuments(root);bindSwitch(root);
 }
 function englishSummary(root){
  translateRoot(root);
  const form=root.querySelector('#need-form');const lines=['Wishlite | Pieces & project enquiry',''];
  root.querySelectorAll('.selected-item').forEach((item,i)=>{const name=item.querySelector('h3')?.textContent||'';lines.push((i+1)+'. '+name);item.querySelectorAll('p').forEach(p=>lines.push(t(p.textContent)));lines.push('')});
  if(!root.querySelector('.selected-item'))lines.push('No piece selected yet. Please help me choose.','');
  if(form){const labels={intent:'Planning',arrangement:'Activity arrangements',purpose:'Purpose & participants',participants:'Participant count',giftQuantity:'Gift quantity',date:'Preferred date',place:'Available time & venue',budgetStatus:'Budget status',budgetUnit:'Budget unit',budgetAmount:'Budget amount (NT$)',budgetNeed:'Budget and inclusions',notes:'Other requirements'};for(const [key,label] of Object.entries(labels)){const control=form.elements[key];if(control?.value)lines.push(label+': '+(control.tagName==='SELECT'?t(control.value):control.value))}}
  lines.push('','Please confirm specifications, quantities, pricing, timing and delivery with Wishlite.');return lines.join('\n');
 }
 function summaryActions(root){
  if(!root.addEventListener||root.__wlSummaryHook)return;root.__wlSummaryHook=true;
  root.addEventListener('click',async e=>{
   const button=e.target.closest?.('#copy-inquiry,#download-inquiry');if(!button)return;e.preventDefault();e.stopImmediatePropagation();
   const text=englishSummary(root),status=root.querySelector('#transfer-status'),fallback=root.querySelector('#manual-copy');
   if(button.id==='download-inquiry'){const blob=new Blob([text],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Wishlite-project-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);if(status)status.textContent='Summary downloaded. Check it before sharing.';return}
   try{await navigator.clipboard.writeText(text);if(status)status.textContent='Summary copied. Paste it into LINE, check the details, then send it yourself.';if(fallback)fallback.hidden=true}
   catch{if(fallback){fallback.value=text;fallback.hidden=false;fallback.focus();fallback.select()}if(status)status.textContent='Please select and copy the summary below.'}
  },true);
 }
 function observe(root){
  if(observed.has(root))return;observed.add(root);summaryActions(root);
  const observer=new MutationObserver(()=>schedule());observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['alt','title','aria-label','placeholder','href']});observers.push([observer,root]);
 }
 function schedule(){if(!ready||queued||applying)return;queued=true;requestAnimationFrame(()=>{queued=false;applying=true;observers.forEach(([o])=>o.disconnect());try{translateRoot(document);metadataUpdate()}finally{observers.forEach(([o,r])=>o.observe(r,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['alt','title','aria-label','placeholder','href']}));applying=false}})}
 async function start(){
  bindSwitch();if(!en){new MutationObserver(()=>bindSwitch()).observe(document.body,{childList:true,subtree:true});return}
  try{localStorage.setItem('wishlite-language','en')}catch{}
  const common=await fetch(new URL('common.json',BASE)).then(r=>{if(!r.ok)throw Error('Language file unavailable');return r.json()});
  assets=common.assets;images=common.images;dictionary=common.translations;
  const file=route==='blog/article/46'?new URL('loccitane-en.json',script.src).href:(common.routes[route]||common.routes[common.aliases[route]]);
  if(file){const page=await fetch(new URL(file,BASE)).then(r=>{if(!r.ok)throw Error('Page translation unavailable');return r.json()});dictionary={...page.translations,...dictionary};metadata=page.metadata||{}}
  for(const [key,value] of Object.entries(dictionary)){if(value.includes('Cathay Pacific')&&key.includes('國泰'))dictionary[key]=value.replaceAll('Cathay Pacific','Cathay')}
  Object.assign(dictionary,{"刮刀花蠟燭 水果盤系列":"Palette-knife flower candles | Fruit-platter series","千層酥蠟燭":"Puff-pastry candle","月餅蠟燭":"Mooncake-inspired candle","中秋月餅蠟燭":"Mid-Autumn mooncake candle","達摩娃娃蠟燭":"Daruma candle","甜點蠟燭":"Dessert-inspired candles","石膏香氛復古磚 memo 夾材料包":"Vintage-style aroma memo clip kit","擴香永生桌花":"Preserved-flower aroma arrangement","中秋節手作－馬賽克月亮燈":"Mid-Autumn mosaic moon lamp workshop","【橙片＋天然果木】":"Orange slices + Natural fruit-tree wood","心想柿成、大吉大利彩繪掛飾":"Persimmon & citrus good-wishes ornaments","金絲琺瑯新年杯墊DIY材料包":"New Year wire-enamel coaster kit","多肉蠟燭香氛盆栽":"Succulent candle planter","【大豆蠟＋蜂蠟；牡蠣殼再利用】":"Soy wax + Beeswax; recovered oyster-shell material","訊息告白香氛蠟燭":"Hidden-message fragrance candle","【大豆蠟＋蜂蠟；容器／底座：PCR 回收塑膠】":"Soy wax + Beeswax; vessel / base: post-consumer recycled plastic","多肉森林香氛蠟燭":"Succulent forest candle","香氛好運兔":"Good-wishes aroma rabbit","聖誕寶盒蠟燭＋擴香吊飾":"Christmas keepsake candle & fragrance ornament","花好月圓香氛兔擴香花盒":"Mid-Autumn rabbit fragrance flower box","聖誕版馬賽克月球燈材料包":"Christmas mosaic moon lamp kit","聖誕森林香氛蠟燭＋香氛蠟片":"Christmas forest candle & botanical wax sachet","風景油畫蠟燭":"Landscape wax-painting candle","【大豆蠟＋蜂蠟；底座：PCR 回收塑膠】":"Soy wax + Beeswax; base: post-consumer recycled plastic","聖誕旋轉音樂盒燭台＋香氛茶蠟":"Christmas spinning music-box candle holder & fragrance tealights","夢幻星球擴香蠟燭":"Dream planet candle & aroma base","擁抱地球｜二用鑰匙圈":"Earth in your hands | Keyring & phone stand","尚有5個商品":"5 more products","地球手工皂":"Earth soap","手工餅乾皂":"Cookie-shaped soap","海洋風擴香石":"Ocean-inspired aroma stone","蝶古巴特托特包":"Decoupage tote bag","【草本植物＋布料＋麻繩】":"Herbs + Fabric + Hemp cord","地球種子DIY材料包":"Seed Earth making kit","立體漫抹肌理畫":"Ocean texture painting","多肉植物小盆栽":"Succulent planter","擁抱地球｜卡林巴琴":"Earth in your hands | Kalimba","收納包":"Hand-sewn storage pouch","牡蠣殼粉製成的擴香石。":"Aroma stone made with recovered oyster-shell powder.","馬賽克杯墊材料包":"Mosaic coaster kit","手繪星球燈材料包":"Painted planet lamp kit","咖啡豆手工皂":"Coffee-bean soap","永生花掛件材料包":"Preserved-flower ornament kit","彩繪多肉盆栽DIY手作":"Painted succulent planter workshop","永生花掛件禮盒":"Preserved-flower ornament gift box","【竹篩＋永生花】":"Bamboo sieve + Preserved flowers","牡蠣殼粉製成。":"Made with recovered oyster-shell powder.","牡蠣殼粉":"Recovered oyster-shell powder","沐浴鹽手作體驗":"Bath-salt making workshop","【海鹽＋植物精油＋乾燥花】":"Sea salt + Plant essential oils + Dried flowers","蘭花香氛掛飾":"Orchid aroma ornament","瓶蓋小海龜工作坊":"Little sea turtle workshop","蜂蠟護唇膏":"Beeswax lip balm","手工紙製作":"Handmade paper","永續循環桌曆":"Reusable desk calendar","【紙革＋rPET 再生膜】":"Paper leather + Recycled PET film","牡蠣殼粉，呈現山形紋理。":"Recovered oyster-shell powder, shaped with mountain-inspired texture.","可搭配「沈靜之森」木質煙燻調香氛（香氛不含在內）。":"Pair with the woody, smoky notes of Quiet Forest fragrance (fragrance sold separately).","玉山擴香石與感官體驗小卡（不含香氛）":"Jade Mountain aroma stone and sensory experience card (fragrance not included)","香氛不含在內，需另行詢價；3ml／5ml／10ml 依款式確認。":"Fragrance is not included and is quoted separately. Please confirm 3 ml, 5 ml or 10 ml options for your chosen design.","材料故事與使用方式":"Material story & how to use","認識牡蠣殼從原貌到粉體的再生應用，了解本次使用的牡蠣殼粉與天然素材，如何成為可彩繪的生活作品。":"Explore how recovered oyster shells become powder, then discover how oyster-shell powder and natural materials become an everyday piece ready for your own colours.","牡蠣殼粉、天然材料。":"Recovered oyster-shell powder and natural materials.","牡蠣殼粉、天然素材。":"Recovered oyster-shell powder and natural materials.","牡蠣殼粉聚心石與香氣材料。":"A focusing stone made with recovered oyster-shell powder, together with fragrance materials.","月亮/星球 擴香石":"Moon / planet aroma stone","牡蠣殼再生材料":"Recovered oyster-shell material","牡蠣殼粉。":"Recovered oyster-shell powder.","以牡蠣殼再生粉為基底，透過調和、入模與裝飾，完成自己的海洋風擴香石。":"Mix recovered oyster-shell powder, pour it into a mould and add your own details to create an ocean-inspired aroma stone.","好柿花生香氛蠟燭禮盒（四入）":"Good fortune candle gift box | Four pieces","較早的故事 →":"Earlier stories","購物車":"Shopping cart","復古花窗造型手工皂":"Vintage-window soap","咖啡渣肌理畫 INS風格":"Coffee-ground texture painting","多巴胺空氣鳳梨memo夾":"Colourful air-plant memo holder","馬賽克月亮燈":"Mosaic moon lamp","香氛復古磚 memo 夾":"Vintage-style aroma memo clip","牛仔布杯墊":"Recovered-denim coaster","回收牛仔褲＋咖啡渣布":"Recovered denim + Coffee-ground fabric","端午節掛飾":"Dragon Boat Festival hanging ornament","← 較新的故事":"Newer stories"});
  Object.assign(dictionary,{"擴香發財水晶小樹": "Prosperity crystal tree", "地球白雲冰箱貼": "Earth & cloud aroma magnet", "Zakka石膏香氛掛牌": "Vintage-style aroma tag", "尚未選購任何商品喔！": "Your shopping cart is empty."});
  Object.assign(dictionary,{"歐舒丹｜讓熟悉的照顧，換一種方式留在身邊":"L’OCCITANE | A new way to keep everyday care close","歐舒丹｜讓熟悉的照顧，換一種方式留在身邊｜Wishlite":"L’OCCITANE | A new way to keep everyday care close | Wishlite","從全台門市收回的四百支歐舒丹瓶器，到 VIP 會員親手完成的小飾品。Wishlite 陪伴熟悉的色彩重新走進日常，延續一份照顧。":"From 400 L’OCCITANE bottles collected across Taiwan to jewellery made by VIP members. Wishlite helped familiar colours find a place in everyday life.","從四百支瓶器，到親手完成的小飾品，熟悉的照顧換了模樣，繼續留在身邊。":"From 400 empty bottles to handmade jewellery: a new way to keep everyday care close.","從全台門市收回的四百支瓶器，到會員親手完成的小飾品，熟悉的色彩換了模樣，繼續陪伴日常。":"From 400 bottles collected across Taiwan to jewellery made by members, familiar colours take a new form for everyday life."});
  compactDictionary=new Map(Object.entries(dictionary).filter(([k])=>/[\u3400-\u9fff]/.test(k)).map(([k,v])=>[k.replace(/\s+/g,''),v]));
  addStyle('language.css','wl-language-style');addStyle('banner-en.css','wl-language-banners');addStyle('diagram-en.css','wl-language-diagrams');addStyle('image-en.css','wl-language-images');
  document.addEventListener('input',e=>{const editable=e.target.closest?.('[contenteditable],textarea,input');if(editable)editable.dataset.wlUserContent='true'},true);
  const originalAlert=window.alert.bind(window),originalConfirm=window.confirm.bind(window);window.alert=message=>originalAlert(t(String(message)));window.confirm=message=>originalConfirm(t(String(message)));
  ready=true;observe(document.documentElement);schedule();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>start().catch(e=>console.error('Wishlite English page could not be loaded',e)));else start().catch(e=>console.error('Wishlite English page could not be loaded',e));
})();
