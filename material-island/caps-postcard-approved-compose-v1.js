(function(){
'use strict';
window.PostcardConfig={title:'瓶蓋島旅行明信片',fileName:'我的瓶蓋島明信片.png'};
var state=window.PostcardComposer={file:null,personalized:false};
var image=document.querySelector('main img'),canvas=document.getElementById('postcardCanvas'),ctx=canvas.getContext('2d');
var input=document.getElementById('postcardName'),preview=document.getElementById('customPostcardPreview'),status=document.getElementById('composeStatus');
var version=0,blobURL=null;var button=document.getElementById("sharePostcard");var fontsReady=false;button.disabled=true;document.fonts.load("42px CapsHand").then(function(){fontsReady=true;render();});document.querySelectorAll("input[name=phrase]").forEach(function(r){r.addEventListener("change",render);});
function render(){
 var mine=++version,sender=input.value.trim();state.file=null;state.personalized=!!sender;
 button.disabled=true;var chosen=document.querySelector('input[name=phrase]:checked');status.textContent='正在準備明信片…';
 if(!image.complete||!image.naturalWidth||!fontsReady)return;
 canvas.width=1748;canvas.height=1240;ctx.drawImage(image,0,0,1748,1240);
 // Remove original fixed greeting and CTA; keep only selected two sentences.
 ctx.drawImage(image,100,620,700,50,100,670,700,260);
 if(chosen){ctx.save();ctx.fillStyle='#352e26';ctx.font='42px CapsHand';ctx.textBaseline='alphabetic';var sentences=chosen.value.match(/[^。]+。?/g)||[],lines=[];sentences.forEach(function(sentence){if(ctx.measureText(sentence).width<=690){lines.push(sentence);return;}var chars=Array.from(sentence),cut=Math.ceil(chars.length/2),best=Infinity;for(var j=1;j<chars.length;j++){var l=chars.slice(0,j).join(''),r=chars.slice(j).join(''),lw=ctx.measureText(l).width,rw=ctx.measureText(r).width;if(lw>690||rw>690)continue;var score=Math.abs(lw-rw)+(/^[，。？、！]/.test(r)?500:0)-(/[，？]$/.test(l)?35:0);if(score<best){best=score;cut=j;}}lines.push(chars.slice(0,cut).join(''),chars.slice(cut).join(''));});lines.forEach(function(t,i){ctx.fillText(t,102,710+i*56,690)});ctx.restore();}

 if(sender){
  ctx.save();ctx.beginPath();ctx.rect(335,1030,435,91);ctx.clip();
  ctx.fillStyle='#352e26';ctx.textBaseline='alphabetic';var size=42;ctx.font=size+'px Georgia,serif';
  while(ctx.measureText(sender).width>435&&size>18){size--;ctx.font=size+'px Georgia,serif';}
  ctx.fillText(sender,335,1086,435);ctx.restore();
 }
 canvas.toBlob(function(blob){
  if(mine!==version)return;
  if(!blob){status.textContent='明信片尚未準備好，請再試一次。';return;}
  state.file=chosen&&sender?new File([blob],window.PostcardConfig.fileName,{type:"image/png"}):null;button.disabled=!state.file;
  if(blobURL)URL.revokeObjectURL(blobURL);blobURL=URL.createObjectURL(blob);
  preview.src=blobURL;preview.hidden=false;image.hidden=true;
  status.textContent=state.file?'句子與名字已放上明信片，可以分享了。':'請選一句話並填寫名字，再分享。';
 },'image/png');
}
input.addEventListener('input',render);image.addEventListener('load',render);
image.addEventListener('error',function(){state.file=null;status.textContent='原圖暫時無法準備，請重新整理。';});render();
}());
