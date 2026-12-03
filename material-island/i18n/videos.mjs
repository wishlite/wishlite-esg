// 七支材料故事影片的英文版：版面固定，蓋掉中文字，在同一位置寫英文；畫面與節奏不動。
// 座標以 360×640 為基準。用法：node material-island/i18n/videos.mjs [影片名…]
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import {execFileSync} from 'node:child_process'; import {withChrome} from './chrome.mjs';
const root = new URL('..', import.meta.url).pathname;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mi-vid-'));

const T = (...l) => ({k:'title', l});                       // 標題
const S = l => ({k:'sub', l});                              // 副標
const C = (y, ...l) => ({k:'cap', y, l});                   // 說明（y＝第一行中心）
const B = (y, t) => ({k:'badge', y, t});                    // 小圓框註記
const G = (y, t) => ({k:'credit', y, t});                   // 出處
const L = (x, y, w, t, o = {}) => ({k:'label', x, y, w, t, ...o});  // 圖中標籤
const P = (x, y, w, t, on, from, to) => ({k:'pill', x, y, w, t, on, from, to});
const Steps = (labels, on, w) => ({k:'steps', labels, on, w});
const Card = (n, h, d) => ({k:'card', h, d});

const coffeeSteps = i => Steps(['Collect','Spread','Dry','Sift'], i, 76);
const denimSteps = i => Steps(['Sort fabric','Cut strips','Wind and glue'], i, 100);
const oysterSteps = i => Steps(['Wash and dry','Crush and grind','Mix and shape'], i, 100);
const cycle = [
  P(180,186,84,'Collect',true,1.5,3), P(180,186,84,'Collect',false,3,9), P(180,186,84,'Collect',true,9,12),
  P(280,271,84,'Sort',true,3,4.5), P(280,271,84,'Sort',false,4.5,12),
  P(242,404,84,'Reprocess',true,4.5,6), P(242,404,84,'Reprocess',false,6,12),
  P(118,404,88,'Make board',true,6,7.5), P(118,404,88,'Make board',false,7.5,12),
  P(79,271,84,'Use',true,7.5,9), P(79,271,84,'Use',false,9,12),
];

const V = {
 'coffee-material-story': {name:'Coffee grounds', nav:22, foot:627, poster:'coffee-material-story-poster', pt:2,
  cuts:[0,3,6,9,12,15,18,21,24,27,30], scenes:[
  [0, T('Coffee’s finished.','What can the grounds do?'), C(549,'It starts with the grounds left after brewing.')],
  [1, T('What brewing leaves behind'), C(549,'In a pour-over filter or a coffee machine,','you’ll find used grounds.')],
  [2, T('Preparing the grounds'), coffeeSteps(0), C(549,'Collect the used grounds','and drain off extra water.'), B(590,'Process illustration')],
  [2, T('Preparing the grounds'), coffeeSteps(1), C(549,'Break up the clumps and','spread them thinly on a tray.'), B(590,'Process illustration')],
  [2, T('Preparing the grounds'), coffeeSteps(2), C(549,'Let the moisture go until the grounds','are loose and no longer sticky.'), B(590,'Process illustration')],
  [2, T('Preparing the grounds'), coffeeSteps(3), C(549,'Sift if you need finer grounds,','then store them once dry.'), B(590,'Process illustration')],
  [3, T('Make a charm by hand'), C(549,'Use the grounds in a craft','and make something to take away.'), B(590,'Coffee-ground charm | Workshop photo')],
  [3, T('A little thing to carry'), C(549,'Add a cord and clasp','and take it out with you.'), B(590,'Coffee-ground charm | Product photo')],
  [3, T('Or paint a sea'), C(549,'With painting materials, the grounds','become the texture of the picture.'), B(590,'Coffee-ground sea turtle texture painting')],
  [3, T('After the coffee,','the material makes a cup'), C(549,'Coffee grounds combined with PP','form the body of a tumbler.'), B(590,'Coffee-ground PP tumbler')],
 ]},
 'denim-coaster-intro': {name:'Denim', nav:22, foot:627, poster:'denim-coaster-intro-poster', pt:2,
  cuts:[0,3.5,7,10.5,14,17.5], scenes:[
  [1, T('Worn-out jeans:','what can they still do?'), C(549,'It starts with a well-worn pair of jeans.'), B(570,'Original example | Wikimedia Commons')],
  [2, T('How denim gets a new life'), denimSteps(0), C(549,'Take the still-usable edges from old jeans.')],
  [2, T('How denim gets a new life'), denimSteps(1), C(549,'Cut long strips that are easy to wind.'), B(570,'Cutting demo | Ron Lach / Pexels')],
  [2, T('How denim gets a new life'), denimSteps(2), C(549,'Wind outward from the centre, fixing each round.'), B(570,'Winding illustration | Wishlite')],
  [3, T('Now it’s a coaster'), C(549,'You can see every ring of fabric:','old denim, still in use in a new shape.')],
 ]},
 'oyster-island-intro': {name:'Oyster shells', nav:22, foot:627, poster:'oyster-island-intro-poster', pt:2,
  cuts:[0,3,6,9,12,15,18,21], scenes:[
  [0, T('After the oysters,','what can the shells do?')],
  [1, T('Layer on layer outside'), B(555,'Oyster shell as it is')],
  [1, T('Turn it over:','smoother inside'), B(555,'Oyster shell as it is')],
  [2, T('How shells get a new life'), oysterSteps(0), C(549,'Whole shells are washed, then dried.'), B(570,'Process illustration')],
  [2, T('How shells get a new life'), oysterSteps(1), C(549,'Dried shells are crushed and ground to powder.'), B(570,'Crushing and grinding | Illustration')],
  [2, T('How shells get a new life'), oysterSteps(2), C(549,'Shell powder is mixed with other materials','and shaped into a planter.'), B(590,'Shaping illustration')],
  [3, T('Eaten oyster shells become','a planter by the window'), C(549,'This planter is made','with oyster-shell powder.')],
 ]},
 'board-material-story-coaster': {name:'Recycled board', nav:24, foot:619, poster:'board-material-story-poster', pt:1,
  cuts:[0,1.5,9,12,17,20.5,25.5,29.5,35], scenes:[
  [0, T('How does recovered plastic','become a board?'), C(538,'Foam recovered in Penghu'), G(584,'Photo | Jielvmeng Technology (JLM)')],
  [2, T('Recovered plastic’s next stop'), ...cycle, C(538,'Used boards, once recovered, can be','reprocessed into new boards.')],
  [2, T('Recovered plastic’s next stop'), ...cycle, L(180,299,126,'Used, then remade',{size:11}), L(180,458,250,'Used boards return to recovery'), C(538,'Used boards, once recovered, can be','reprocessed into new boards.')],
  [2, T('Reprocessed into board'), L(180,183,300,'Recovered plastic + patented formula',{size:15}), L(165,276,52,'Forming',{fill:'#e8e8d4',size:10,h:24}), L(180,414,300,'After forming, boards leave the line.'), C(538,'Recovered PS, for example: a patented formula','adjusts the material before it is formed.')],
  [2, T('This is JLM recycled board'), C(538,'From face to edge, you can see its thickness.'), G(584,'Photo | Jielvmeng Technology (JLM)')],
  [2, T('Machining boards into bases'), C(538,'CNC cutting like this follows a drawing','to make the size and shape needed.'), G(584,'Photo | Jielvmeng Technology (JLM)')],
  [3, T('Boards cut into coaster bases'), C(538,'The recess in the base holds the mosaic.','Next, see it finished.')],
  [3, T('Sea turtle mosaic coaster'), L(261,469,124,'JLM board base',{fill:'#eeece0',border:'#b8893a',h:25}), C(538,'A turtle design is laid onto the base.','The dark edge you see is the recycled board.')],
 ]},
 'caps-turtles-original': {name:'Recovered caps', nav:25, foot:621, poster:'caps-bottle-turtles-poster', pt:1,
  cuts:[0,1.75,3.25,5,7.5,10.25,12.5,14.75,17,18.5,21.25,24.5], scenes:[
  [0, T('After the drink,','what can the cap do?'), C(553,'It starts with one used bottle cap.')],
  [2, T('Wash'), S('First, rinse off what is left on the caps.')],
  [2, T('Bag by colour'), S('Same colours together, ready to shred in batches.')],
  [2, T('One colour at a time'), S('Follow the red: whole caps become flakes.'), L(180,313,150,'Whole red caps'), L(180,539,150,'Red flakes')],
  [2, T('Each colour kept apart'), S('Stored by colour, ready to choose when making.')],
  [2, T('How do flakes take shape?'), S('Small injection moulding | Workshop photo'), Card(1,'Heat to soften','Flakes enter the barrel through the hopper.')],
  [2, T('How do flakes take shape?'), S('Small injection moulding | Workshop photo'), Card(2,'Inject into mould','Softened plastic flows from the nozzle.')],
  [2, T('How do flakes take shape?'), S('Small injection moulding | Workshop photo'), Card(3,'Cool and open','Open the mould to find a little turtle.')],
  [3, T('From caps to sea turtles'), S('See how the cap colours stay in the piece.')],
  [3, T('Sea turtle charms'), S('Cap flakes become little things to carry.')],
  [3, T('ID card holders'), S('Recycled colour swirls show front and back.'), L(278,470,80,'Back'), L(113,508,80,'Front')],
 ]},
 'diaper-monster-story': {name:'Diaper fibre', nav:24, foot:620, poster:'diaper-material-story-poster', pt:2,
  cuts:[0,3,6,8,10,12,14,16.5,19,22.5,25.5,29,33], scenes:[
  [0, T('A diaper:','what else can it become?'), C(538,'First, look at what a diaper is made of.')],
  [1, T('One diaper, three materials'), L(74,420,76,'Paper fibre',{size:10}), L(176,420,108,'Absorbent (SAP)',{size:10,from:4,to:6}), G(584,'Diaper separation illustration')],
  [1, T('One diaper, three materials'), L(74,420,76,'Paper fibre',{size:10}), L(176,420,108,'Absorbent (SAP)',{size:10}), L(286,420,76,'Plastics',{size:10}), C(511,'Yi Jun separates the three with patented tech.'), G(584,'Diaper separation illustration')],
  [2, T('Different materials inside'), P(73,490,92,'Absorbent',true), C(524,'Separated, it yields three materials.','The absorbent polymer soaks up and holds liquid.'), G(584,'Material display | Yi Jun Environmental Technology')],
  [2, T('Different materials inside'), P(73,489,82,'Absorbent',false), P(164,490,90,'Paper fibre',true), C(536,'Paper fibre is part of the absorbent layer.'), G(584,'Material display | Yi Jun Environmental Technology')],
  [2, T('Different materials inside'), P(73,489,82,'Absorbent',false), P(162,489,86,'Paper fibre',false), P(267,491,86,'Plastic',true), C(536,'This tube holds the separated plastic pellets.'), G(584,'Material display | Yi Jun Environmental Technology')],
  [2, T('Keeping the white fibre'), C(537,'The pulp Wishlite crafts with','comes from unused off-spec diapers.')],
  [2, T('Fibre plus water makes pulp'), C(537,'Loosened in water,','the pulp is ready to shape.')],
  [3, T('Coloured pulp, three ways'), C(537,'Paint with it, wrap seeds in it,','or shape a base for a plant.')],
  [3, T('Little monster fridge magnet'), C(537,'Little monsters pieced from coloured fibre,','with its texture in every patch.')],
  [3, T('Seed Earth'), C(537,'Seeds wrapped in pulp','can sprout with proper care.')],
  [3, T('Earth Tree of Life'), C(537,'Fibre shaped into a globe base,','paired with a plant.'), G(584,'As made at the Tainan archaeology museum | Styled photo')],
 ]},
 'natural-material-story': {name:'Natural materials', nav:24, foot:620, poster:'natural-material-story-poster', pt:2,
  cuts:[0,3,5,7,10,11,13,15.5,18.5,21,25,26,29,30,32.5,35], scenes:[
  [0, T('An osmanthus leaf:','what can it become?'), C(538,'Start with the fine lines on a leaf.'), G(584,'Osmanthus photo | Forest & Kim Starr · CC BY 3.0 US')],
  [1, T('01 | Midrib'), C(538,'The thickest line down the middle.')],
  [1, T('02 | Fine branches'), C(538,'Out from the midrib on both sides,','finer veins appear.')],
  [1, T('03 | Leaf flesh'), C(538,'The green between the veins is leaf flesh.','Next, remove it and keep the veins.')],
  [2, T('Why soak first?'), L(180,301,150,'Whole osmanthus leaves',{size:11}), C(539,'The leaves are waxy, so soaking softens them.')],
  [2, T('Why soak first?'), L(180,302,150,'Whole osmanthus leaves',{size:11}), L(180,503,160,'Leaves soaking',{size:11}), C(539,'The leaves are waxy, so soaking softens them.')],
  [2, T('An osmanthus leaf, soaked'), C(537,'Once softened,','the whole leaf shape is still there.')],
  [2, T('Keeping the original veins'), C(537,'The flesh is slowly removed,','leaving the fine original veins.')],
  [2, T('A touch of colour'), C(537,'After dyeing, the original pattern still shows.')],
  [3, T('Leaf-vein bookmark'), L(180,451,130,'Leaf-vein material',{size:9,h:14}), C(537,'A prepared leaf keeps its delicate lines.','These veins can become bookmarks.')],
  [3, T('Osmanthus-infused oil','can become lip balm'), L(96,466,143,' ',{fill:'#d3cdc6',h:41}), L(96,456,134,'Botanical oil',{size:12,fill:'#d3cdc6'}), L(96,477,134,'Botanical scene',{size:9,h:14,fill:'#d3cdc6'}), C(538,'Osmanthus-infused oil goes into the balm.')],
  [3, T('Osmanthus-infused oil','can become lip balm'), L(180,466,312,' ',{fill:'#d3cdc6',h:41}), L(96,456,134,'Botanical oil',{size:12,fill:'#d3cdc6'}), L(96,477,134,'Botanical scene',{size:9,h:14,fill:'#d3cdc6'}), L(263,456,130,'Lip balm',{size:12,fill:'#d3cdc6'}), L(263,477,130,'Appearance example',{size:9,h:14,fill:'#d3cdc6'}), C(538,'Osmanthus-infused oil goes into the balm.')],
  [3, T('Flowers become incense'), L(180,273,120,'Flowers',{size:12,h:16}), C(538,'Make incense sticks or cones.')],
  [3, T('Flowers become incense'), L(180,273,120,'Flowers',{size:12,h:16}), C(538,'Make incense sticks or cones.')],
  [3, T('Floral bath salts'), C(537,'Pick the flowers you like','and blend your own bath salts.'), G(584,'Composite product scene')],
 ]},
};

// ── 畫字卡（在瀏覽器裡執行）──
function draw(spec){
  const {items, frame, W, H, nav, foot, name, t, twoUnder} = spec;
  return (async () => {
    const im = new Image(); im.src = frame; await im.decode();
    const f = document.createElement('canvas'); f.width = 360; f.height = 640; const fx = f.getContext('2d'); fx.drawImage(im, 0, 0, 360, 640);
    const at = (x, y) => { const p = fx.getImageData(Math.round(x), Math.round(y), 1, 1).data; return `rgb(${p[0]},${p[1]},${p[2]})`; };
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.scale(W/360, H/640); x.textAlign = 'center'; x.textBaseline = 'middle';
    const INK = '#46301f', GOLD = '#b8893a', F = '"Avenir Next","Helvetica Neue",Arial,sans-serif';
    const band = (y0, y1) => { const col = at(3, (y0 + y1)/2); x.fillStyle = col; x.fillRect(0, y0, 360, y1 - y0); };
    const fit = (text, weight, size, max) => { do { x.font = `${weight} ${size}px ${F}`; } while(x.measureText(text).width > max && (size -= .5) > 6); return size; };
    const text = (s, cx, cy, weight, size, max, color) => { fit(s, weight, size, max); x.fillStyle = color; x.fillText(s, cx, cy); };
    const box = (cx, cy, w, h, r, fill, border) => { x.beginPath(); x.roundRect(cx - w/2, cy - h/2, w, h, r); x.fillStyle = fill; x.fill(); if(border){ x.lineWidth = 1; x.strokeStyle = border; x.stroke(); } };
    // 上方進度列
    band(nav - 9, nav + 9);
    const words = ['Question','Material','Process','Piece'], xs = [97, 160, 222, 275];
    words.forEach((w, i) => text(w, xs[i], nav, i === spec.active ? '700' : '500', 10, 56, i === spec.active ? GOLD : '#8d8172'));
    [129, 191, 251].forEach(px => text('•', px, nav, '500', 8, 10, '#c9b78f'));
    // 下方島名
    band(foot - 8, foot + 9); text('Material Island | ' + name, 180, foot, '500', 9, 300, '#8d8172');
    for(const it of items){
      if(it.from != null && (t < it.from || t >= it.to)) continue;
      if(it.k === 'title'){
        const two = it.l.length === 2;
        if(two){ band(34, spec.under - 4); it.l.forEach((s, i) => text(s, 180, [57, 84][i], '800', 23, 336, INK)); }
        else { const cy = spec.sub ? 64 : (spec.under > 100 ? 60 : spec.under - 24); band(cy - 20, cy + 18); text(it.l[0], 180, cy, '800', 24, 336, INK); }
      }
      if(it.k === 'sub'){ band(85, 105); text(it.l, 180, 95, '600', 12, 340, '#6f5c4b'); }
      if(it.k === 'steps'){
        band(123, 160); const n = it.labels.length, cx = n === 4 ? [59,139,219,299] : [75,180,285];
        it.labels.forEach((s, i) => { box(cx[i], 141, it.w - 2, 31, 8, i === it.on ? '#dfc99a' : at(3, 141), '#c49a4a'); text(s, cx[i], 141.5, '700', 12, it.w - 10, INK); });
      }
      if(it.k === 'label'){
        const h = it.h || 20; const col = it.fill || at(Math.max(2, it.x - it.w/2 - 2), it.y);
        box(it.x, it.y, it.w, h, it.border ? 5 : 2, col, it.border); text(it.t, it.x, it.y + .5, '700', it.size || 13, it.w - 6, INK);
      }
      if(it.k === 'pill'){ box(it.x, it.y, it.w, 34, 6, it.on ? '#d9c497' : '#e8ddc4'); text(it.t, it.x, it.y + .5, '700', 12, it.w - 8, INK); }
      if(it.k === 'card'){
        const col = at(300, 440); x.fillStyle = col; x.fillRect(80, 442, 254, 63); x.textAlign = 'left';
        text(it.h, 88, 456, '800', 17, 244, INK); text(it.d, 88, 490, '600', 11.5, 244, INK); x.textAlign = 'center';
      }
      if(it.k === 'cap'){
        const two = it.l.length === 2, hasB = items.some(o => o.k === 'badge'), y0 = it.y;
        band(y0 - 13, hasB ? Math.min(y0 + 31, items.find(o => o.k === 'badge').y - 10) : y0 + 32);
        it.l.forEach((s, i) => text(s, 180, y0 + (two ? i*19.5 : 0), '700', 14, 340, INK));
      }
    }
    for(const it of items){
      if(it.k === 'badge'){ band(it.y - 11, it.y + 12); const s = fit(it.t, '600', 9.5, 320); const w = x.measureText(it.t).width + 18; box(180, it.y, w, 18, 9, at(3, it.y), '#c49a4a'); x.fillStyle = GOLD; x.font = `600 ${s}px ${F}`; x.fillText(it.t, 180, it.y + .5); }
      if(it.k === 'credit'){ band(it.y - 8, it.y + 8); text(it.t, 180, it.y, '600', 9.5, 336, GOLD); }
    }
    return c.toDataURL('image/png');
  })();
}

const only = process.argv.slice(2);
await withChrome(async ({js, save}) => {
  for(const [file, v] of Object.entries(V)){
    if(only.length && !only.includes(file)) continue;
    const src = `${root}video/${file}.mp4`;
    const [W, H] = execFileSync('ffprobe', ['-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0', src]).toString().trim().split(',').map(Number);
    if(v.scenes.length !== v.cuts.length - 1) throw new Error(file + ' 場景數不符');
    const shots = [];
    for(let i = 0; i < v.scenes.length; i++){
      const [active, ...items] = v.scenes[i], a = v.cuts[i], b = v.cuts[i+1];
      const mid = b - a < 3.2 ? (a + b)/2 : b - .4;
      const fp = path.join(tmp, `${file}-${i}.png`);
      execFileSync('ffmpeg', ['-loglevel','error','-y','-ss', String(mid), '-i', src, '-frames:v','1','-vf','scale=360:640', fp]);
      const frame = 'data:image/png;base64,' + fs.readFileSync(fp).toString('base64');
      const title = items.find(o => o.k === 'title'), sub = items.some(o => o.k === 'sub');
      const nav = v.nav, under = sub ? 111 : title.l.length === 2 ? (nav === 22 ? 101 + (file === 'coffee-material-story' ? 0 : 6) : 108) : (nav === 22 ? 87 : 107);
      const marks = [...new Set([a, b, ...items.flatMap(o => o.from != null ? [o.from, o.to] : [])])].filter(m => m >= a && m <= b).sort((p, q) => p - q);
      for(let k = 0; k < marks.length - 1; k++){
        const out = path.join(tmp, `${file}-o${shots.length}.png`);
        save(await js(`(${draw})(${JSON.stringify({items, frame, W, H, nav, foot:v.foot, name:v.name, t:marks[k], active, under, sub})})`), out);
        shots.push({out, a:marks[k], b:i === v.scenes.length - 1 && k === marks.length - 2 ? 999 : marks[k+1]});
      }
    }
    let chain = '', prev = '0:v';
    shots.forEach((s, i) => { chain += `[${prev}][${i+1}:v]overlay=0:0:enable='gte(t,${s.a})*lt(t,${s.b})'[v${i}];`; prev = `v${i}`; });
    const out = `${root}video/en/${file}.mp4`;
    execFileSync('ffmpeg', ['-loglevel','error','-y','-i', src, ...shots.flatMap(s => ['-i', s.out]), '-filter_complex', chain.slice(0, -1), '-map', `[${prev}]`, '-map', '0:a?', '-c:v','libx264','-crf','24','-preset','slow','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart', out]);
    execFileSync('ffmpeg', ['-loglevel','error','-y','-ss', String(v.pt), '-i', out, '-frames:v','1','-q:v','4', `${root}video/en/${v.poster}.jpg`]);
    console.log(file, shots.length, 'overlays', (fs.statSync(out).size/1024|0) + 'KB');
  }
});
