// 材料小島英文版：由中文版 index.html 產生 en.html。
// 用法：node material-island/i18n/build.mjs
// 中文版改了文字之後要重跑一次；有沒翻到的中文，這支會直接報錯停下，不會產出半中半英的頁面。
import fs from 'node:fs';
import {ranges, CJK} from './segments.mjs';
import {COPY, UI} from './copy.mjs';

const dir = new URL('.', import.meta.url).pathname;
const dict = {...JSON.parse(fs.readFileSync(dir + 'en.json', 'utf8')), ...UI};
let src = fs.readFileSync(dir + '../index.html', 'utf8');

function patch(find, to, all = false){
  const n = src.split(find).length - 1;
  if(n < 1 || (!all && n !== 1)) throw new Error(`patch 對不上（${n} 處）：${find.slice(0, 80)}`);
  src = src.split(find).join(to);
}

// 1. 中文版專用的語言切換與轉址：英文版不需要
src = src.replace(/<!-- lang:zh-only -->[\s\S]*?<!-- \/lang:zh-only -->\n?/g, '');

// 2. 英文語序、版面需要改寫的地方（其餘中文由字典逐段翻譯）
// 島名
patch('name:"咖啡渣"', 'name:"Coffee"');
patch('name:"牛仔褲"', 'name:"Denim"');
patch('name:"牡蠣殼"', 'name:"Oyster Shell"');
patch('name:"尿布紙纖"', 'name:"Paper Fibre"');
patch('name:"瓶蓋"', 'name:"Bottle Cap"');
patch('name:"捷綠木"', 'name:"Recycled Board"');
patch('name:"自然素材"', 'name:"Nature"');
patch('var SHORT = { coffee:"咖啡渣", denim:"牛仔褲", oyster:"牡蠣殼", diaper:"尿布紙纖", caps:"瓶蓋", board:"捷綠木", natural:"自然素材" };',
      'var SHORT = { coffee:"Coffee", denim:"Denim", oyster:"Oyster", diaper:"Fibre", caps:"Caps", board:"Board", natural:"Nature" };');
// 舊收藏名稱對照只跟中文版有關
patch('var NAME_ALIAS = { "葉脈時光書籤":{ name:"葉脈拾光書籤", url:"https://wishlite.com.tw/product/detail/432" } };', 'var NAME_ALIAS = {};');
patch('function aliasId(id){ return String(id).replace(/(^|[|:])葉脈時光書籤$/, "$1葉脈拾光書籤"); }', 'function aliasId(id){ return String(id); }');
// 詢問草稿與收藏：中英文分開存，切換語言不會把中文品名帶進英文詢問
patch('"wl-island-plan"', '"wl-island-plan-en"', true);
patch('"wl-island-wish"', '"wl-island-wish-en"', true);
// 集章圓圈放不下英文名稱
patch('(on ? s.name.replace(/^(NG |回收)/, "").slice(0, 2) : (SPOTS.indexOf(s) + 1))', '(on ? "✓" : (SPOTS.indexOf(s) + 1))');
// 英文入口連到官網同篇的英文版
for(const n of [46, 47]) patch('url:"https://wishlite.com.tw/blog/article/' + n + '"', 'url:"https://wishlite.com.tw/blog/article/' + n + '?lang=en"', true);
patch('ids.length + " 則故事"', 'ids.length + (ids.length === 1 ? " story" : " stories")', true);
patch('"<small>／共 " + stT + " 步</small>"', '"<small> / " + stT + " steps</small>"');
// 小屋門口招牌：中文直式一字一格，英文改成一個詞一行並自動縮字
patch('var txt = title.replace(/^走進/, ""), n = txt.length, S = 2, lh = 92*S, cw = 150*S, pad = 64*S,',
      'var txt = title.replace(/^Step into the /, "").split(" ").map(function(w){ return w.charAt(0).toUpperCase() + w.slice(1); }), n = txt.length, S = 2, lh = 80*S, cw = 170*S, pad = 64*S,');
patch('x.lineWidth = 7*S; x.strokeStyle = "rgba(255,255,255,.9)"; x.strokeText(txt[i], cx, ty);',
      'var fs = 44; do { x.font = "800 " + (fs*S) + "px \'Noto Serif TC\',Georgia,serif"; } while(x.measureText(txt[i]).width > iw - 26*S && --fs > 16); x.lineWidth = 6*S; x.strokeStyle = "rgba(255,255,255,.9)"; x.strokeText(txt[i], cx, ty);');
// 分享出去的是英文版網址
patch('var base = "https://wishlite.github.io/wishlite-esg/material-island/"', 'var base = "https://wishlite.github.io/wishlite-esg/material-island/en.html"');
// LINE 預填
patch('https://line.me/R/oaMessage/@403kginl/?%E6%88%91%E6%83%B3%E4%BA%86%E8%A7%A3', 'https://line.me/R/oaMessage/@403kginl/?' + encodeURIComponent('I would like to know more'));

// 「點點○○」的材料名放在句中，英文用小寫
for(const [zh, en] of [['牡蠣殼','oyster shells'],['咖啡渣','coffee grounds'],['牛仔褲','denim'],['紙纖','paper fibre'],['瓶蓋','bottle caps'],['養樂多瓶','drink bottles'],['葉子','leaf']]) patch('tip:"' + zh + '"', 'tip:"' + en + '"');

// 小屋結尾對白：中文逐字浮現；英文逐「詞」浮現，否則空格會消失、長句不換行
patch(`Array.from(line).map(function(c){ return '<span style="animation-delay:' + (red ? 0 : (k++)*25) + 'ms">' + c + "</span>"; }).join("")`,
      `line.split(" ").map(function(c){ return '<span style="animation-delay:' + (red ? 0 : (k++)*80) + 'ms">' + c + "</span>"; }).join(" ")`);

// 2b. 精簡版英文文案：整句替換（先於逐段翻譯），任何一句對不上就停下
for(const [key, table] of Object.entries(COPY)){
  const prop = key === 'say' ? 'say' : key;
  const used = new Set();
  src = src.replace(new RegExp('\\b' + prop + ':"((?:[^"\\\\]|\\\\.)*)"', 'g'), (m, v) => {
    const zh = v.split('\\n').join('');
    if(!(zh in table)) return m;
    used.add(zh); return prop + ':' + JSON.stringify(table[zh]);
  });
  const unused = Object.keys(table).filter(k => !used.has(k));
  if(unused.length) throw new Error(`copy.mjs 的 ${key} 對不上中文版：\n` + unused.join('\n'));
}
for(const m of src.matchAll(/\b(sub|fact|ours|invite):"([^"]*)"/g)) if(/[一-鿿]/.test(m[2]) && m[2].length > 6) throw new Error('還沒有精簡英文：' + m[0]);
patch(src.match(/var OP_LINES = \[[^\]]*\];/)[0], 'var OP_LINES = ["What could these materials become?"];');
patch('"跟小森去" + SPOTS[nx].name + "島" : "跟小森回工作室"', '"Next: " + SPOTS[nx].name + " Island" : "跟小森回工作室"');
patch('nbShow("跟小森去" + t.name + "島"', 'nbShow("Next: " + t.name + " Island"');

// 2c. 小屋結尾重新分主次（只改英文版）：一句對白、參與紀錄一行、Facts & sources 收合、一個主按鈕、其餘輕量連結
const endLine = src.match(/<div class="hs-end" id="hsEnd">.*<\/div>(?=\n)/)[0];
patch(endLine, '<button type="button" class="en-tex" id="hsMore" hidden></button>\n    <div class="hs-end en-end" id="hsEnd"><p class="en-ours" id="hsImpO"></p><details class="en-facts" id="hsImpact" hidden><summary>Facts &amp; sources</summary><div class="en-facts-body"><p id="hsImpF"></p><small id="hsImpS"></small></div></details><button type="button" class="main" id="hsOther"></button><p class="en-light"><button type="button" id="hsMap">Map</button><button type="button" id="hsPlan">Plan an activity</button></p><p class="en-light en-shop"><a id="hsWs" class="hs-link" href="#" target="_blank" rel="noopener">Workshops ↗</a><a id="hsWorks" class="hs-link" href="#" target="_blank" rel="noopener">Gifts &amp; kits ↗</a></p></div>');
patch('var im = hs.S.impact; $("hsImpact").hidden = !im; if(im){', 'var im = hs.S.impact; $("hsImpact").hidden = !(im && im.fact); $("hsImpact").open = false; $("hs").classList.remove("facts"); $("hsImpO").hidden = !im; if(im){');
patch('$("hsMore").hidden = hs.moreSeen || !hs.S.more; ', '$("hsMore").hidden = true; ');
patch('$("hsEnd").classList.remove("on"); $("hsMore").hidden = false;', '$("hsEnd").classList.remove("on"); $("hsMore").hidden = true;');
// 「看紋路」移到對應作品旁；看完回到那一幕
patch('$("hs").classList.toggle("center", !!sc.center); hsShow(sc); hsSub(sc.sub);', '$("hs").classList.toggle("center", !!sc.center); $("hs").classList.remove("facts"); hsShow(sc); hsSub(sc.sub); hsTex(sc);');
patch('function hsMore(){ $("hs").classList.remove("center");', 'function hsTex(sc){ var b = $("hsMore"), on = !!(hs.S.more && sc.img && sc.img.indexOf("work-oyster-crystal") >= 0); b.hidden = !on; if(on){ var st = $("hsStage"); b.style.top = (st.offsetTop + st.offsetHeight + 10) + "px"; } }\n$("hsImpact").addEventListener("toggle", function(){ $("hs").classList.toggle("facts", this.open); if(!this.open && hs) hsEndFit(); });\nfunction hsMore(){ hs.back = hs.i; $("hsMore").hidden = true; $("hs").classList.remove("center");');
patch('hsMoreGo(hs.mk + 1); else hsEnd(); return; }', 'hsMoreGo(hs.mk + 1); else if(hs.back >= 0 && hs.back < hs.S.scenes.length){ hs.lastSub = null; hsGo(hs.back); } else hsEnd(); return; }');

// 3. 逐段翻譯
const {segs, regexes} = ranges(src);
if(regexes.length) throw new Error('還有含中文的 regex：' + regexes.join(' '));
const missing = [...new Set(segs.map(s => s.text).filter(t => !(t in dict)))];
if(missing.length) throw new Error('字典缺 ' + missing.length + ' 段：\n' + missing.join('\n'));
let out = '', last = 0;
for(const s of segs){ out += src.slice(last, s.at) + dict[s.text]; last = s.at + s.text.length; }
src = out + src.slice(last);

// 4. 英文版的圖片、影片、頁面設定
const swap = (a, b) => patch(a, b, true);
for(const n of ['ch1-coffee','ch2-denim','ch3-oyster','ch4-diaper','ch5-caps','ch6-board','ch7-natural']) swap(`img/${n}.jpg`, `img/en/${n}.jpg`);
swap('img/gift-caps-cardholder.webp', 'img/kit-caps-cardholder.webp');   // 原圖是整張中文海報，英文版改用實拍
swap('img/og-material-island-v2.jpg', 'img/en/og-material-island.jpg');
for(const [v, p] of [['coffee-material-story','coffee-material-story-poster'],['denim-coaster-intro','denim-coaster-intro-poster'],['diaper-monster-story','diaper-material-story-poster'],['caps-turtles-original','caps-bottle-turtles-poster'],['board-material-story-coaster','board-material-story-poster'],['natural-material-story','natural-material-story-poster'],['oyster-island-intro','oyster-island-intro-poster']]){
  swap(`video/${v}.mp4`, `video/en/${v}.mp4`); swap(`video/${p}.jpg`, `video/en/${p}.jpg`);
}
patch('<html lang="zh-Hant">', '<html lang="en">');
patch('content="zh_TW"', 'content="en_US"');
patch('<meta property="og:url" content="https://wishlite.github.io/wishlite-esg/material-island/">', '<meta property="og:url" content="https://wishlite.github.io/wishlite-esg/material-island/en.html">');

// 官網連結一律帶 lang=en（含程式動態組出來的網址）
const officialEn = `<script>(function(){ function en(e){ var a = e.target && e.target.closest && e.target.closest("a[href]"); if(!a) return; try{ var u = new URL(a.getAttribute("href"), location.href); if(u.hostname === "wishlite.com.tw" && u.searchParams.get("lang") !== "en"){ u.searchParams.set("lang","en"); a.setAttribute("href", u.href); } }catch(_){} }
["pointerdown","keydown","click","auxclick","contextmenu"].forEach(function(t){ window.addEventListener(t, en, true); }); })();</script>`;
patch('<script async src="https://www.googletagmanager.com/gtag/js?id=G-15W3Y6S38E"></script>', officialEn + '\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-15W3Y6S38E"></script>');

// 拉丁字型放前面：中文字型的彎引號是全形寬度
src = src.replace(/Noto\+Sans\+TC:/, 'Noto+Sans:wght@400;500;700&family=Noto+Serif:wght@500;700&family=Noto+Sans+TC:');
src = src.replace(/(["'])Noto (Sans|Serif) TC\1/g, (m, q, k) => q + 'Noto ' + k + q + ',' + q + 'Noto ' + k + ' TC' + q);
patch('<h1>Material Island | Wishlite</h1>', '<h1>Material Island</h1>');
const css = fs.readFileSync(dir + 'en.css', 'utf8');
const toggle = '<a class="pill langBtn" id="langBtn" href="index.html?lang=zh" lang="zh-Hant" hreflang="zh-Hant" onclick="this.href=\'index.html?lang=zh\'+location.hash">中文</a>';
patch('<button type="button" class="pill seenpill bookBtn"', toggle + '\n    <button type="button" class="pill seenpill bookBtn"');
const end = src.lastIndexOf('</body>'); src = src.slice(0, end) + '<style>\n' + css + '</style>\n' + src.slice(end);   // 放最後才蓋得過頁面本身的樣式

const left = ranges(src).segs.filter(s => s.text !== '中文');
if(left.length) throw new Error('英文版仍有中文：' + left.map(s => s.text).join(' / '));
fs.writeFileSync(dir + '../en.html', src);
console.log('en.html ok', src.length, 'bytes; 翻譯', segs.length, '段');
