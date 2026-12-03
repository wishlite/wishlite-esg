// 材料小劇場七張插圖：蓋掉手寫中文，換成手寫英文（箭頭與畫面不動）。
import fs from 'node:fs'; import {withChrome} from './chrome.mjs';
const root = new URL('..', import.meta.url).pathname;
const LIST = [
  ['ch1-coffee', [20,205,390,353], ['Coffee’s off duty.','It has other plans.']],
  ['ch2-denim', [35,150,385,293], ['Trousers retired.','The fabric’s still busy.']],
  ['ch3-oyster', [45,175,395,314], ['Dinner’s over.','The shell gets a second half.']],
  ['ch4-diaper', [30,180,515,321], ['No bottoms to wrap this time.','Just ideas.']],
  ['ch5-caps', [30,175,355,330], ['Drink’s gone.','There’s a next stop.']],
  ['ch6-board', [30,180,395,328], ['It once held good things.','Now it’s good material.']],
  ['ch7-natural', [30,235,410,368], ['A few flowers, a few leaves,','and the day gets sweeter.']],
];
await withChrome(async ({js, save}) => {
  for(const [name, box, lines] of LIST){
    const src = 'data:image/jpeg;base64,' + fs.readFileSync(`${root}img/${name}.jpg`).toString('base64');
    const out = await js(`(async()=>{const im=new Image();im.src=${JSON.stringify(src)};await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);
      const [a,b,d,e]=${JSON.stringify(box)}, L=${JSON.stringify(lines)};
      const px=x.getImageData(Math.max(0,a-12),b,4,4).data, col='rgb('+px[0]+','+px[1]+','+px[2]+')';
      if(${JSON.stringify(name)}==='ch2-denim'){x.fillStyle=col;x.fillRect(78,286,26,24)}
      x.save();x.fillStyle=col;x.shadowColor=col;x.shadowBlur=10;x.fillRect(a,b,d-a,e-b);x.fillRect(a,b,d-a,e-b);x.restore();
      let fs=46;const font=s=>s+'px "Bradley Hand","Noteworthy",cursive';
      do{x.font='bold '+font(fs)}while(Math.max(...L.map(t=>x.measureText(t).width))>Math.min(470,c.width-110)&&--fs>24);
      x.fillStyle='#151515';x.textBaseline='middle';x.translate(48,(b+e)/2);x.rotate(-0.045);x.fillText(L[0],0,-fs*0.72);x.fillText(L[1],0,fs*0.72);
      return c.toDataURL('image/jpeg',0.9)})()`);
    save(out, `${root}img/en/${name}.jpg`); console.log(name);
  }
});
