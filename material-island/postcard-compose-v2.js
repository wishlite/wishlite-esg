(function(){
'use strict';
if(!window.PostcardConfig)return;
var state=window.PostcardComposer={file:null,personalized:false};
var image=document.querySelector('main img'),canvas=document.getElementById('postcardCanvas'),ctx=canvas.getContext('2d');
var input=document.getElementById('postcardName'),preview=document.getElementById('customPostcardPreview'),status=document.getElementById('composeStatus');
var version=0,blobURL=null;var button=document.getElementById("sharePostcard");var fontsReady=false;button.disabled=true;Promise.all([document.fonts.load("100 87px CardHand"),document.fonts.load("42px CardUI")]).then(function(){fontsReady=true;render();}).catch(function(){status.textContent="書寫字型暫時無法準備，請重新整理。";});document.querySelectorAll("input[name=phrase]").forEach(function(r){r.addEventListener("change",render);});
function wrapSentence(text){
 var chars=Array.from(text),n=chars.length,total=ctx.measureText(text).width;
 for(var count=1;count<=4;count++){
  var dp=Array.from({length:count+1},function(){return Array(n+1).fill(null);});dp[0][0]={cost:0,lines:[]};
  for(var k=1;k<=count;k++)for(var end=k;end<=n;end++)for(var start=k-1;start<end;start++){
   var prev=dp[k-1][start];if(!prev)continue;var part=chars.slice(start,end).join(''),w=ctx.measureText(part).width;if(w>800)continue;
   var cost=prev.cost+Math.pow(w-total/count,2)+(/^[，。？、！]/.test(part)?1000000:0)-(/[，、]$/.test(part)?100:0);
   if(!dp[k][end]||cost<dp[k][end].cost)dp[k][end]={cost:cost,lines:prev.lines.concat(part)};
  }
  if(dp[count][n])return dp[count][n].lines;
 }
 return [text];
}
function render(){
 var mine=++version,sender=input.value.trim();state.file=null;state.personalized=!!sender;
 button.disabled=true;document.getElementById('shareStatus').textContent='';var chosen=document.querySelector('input[name=phrase]:checked');status.textContent='正在準備明信片…';
 if(!image.complete||!image.naturalWidth||!fontsReady)return;
 canvas.width=1748;canvas.height=1240;ctx.drawImage(image,0,0,1748,1240);
 // Local text masks use matching blank paper; preserve frame, scene and QR.
 ctx.drawImage(image,100,80,690,30,90,100,690,110);
 ctx.drawImage(image,100,620,700,30,90,535,700,90);
 ctx.drawImage(image,335,960,435,25,330,992,445,58);
 ctx.fillStyle='#72583c';ctx.textBaseline='alphabetic';
 ctx.font='italic 48px Georgia,serif';ctx.fillText('Greetings from',100,170);
 ctx.font='46px CardUI';ctx.fillText(window.PostcardConfig.name,100,596);
 ctx.font='28px CardUI';ctx.fillText('寄件人',335,1028);
 // Remove original fixed greeting and CTA; keep only selected two sentences.
 ctx.drawImage(image,100,620,700,40,100,665,700,280);
 if(chosen&&chosen.dataset.nameOnly!=="true"){
  ctx.save();ctx.fillStyle='#352e26';ctx.textBaseline='alphabetic';
  var index=Array.from(document.querySelectorAll('input[name=phrase]')).indexOf(chosen);var sentences=window.PostcardConfig.pairs[index],lines=[],fontSize=87;
  ctx.font='100 87px CardHand';lines=sentences;
  if(lines.length!==2||lines.some(function(t){return ctx.measureText(t).width>1000;})){ctx.restore();status.textContent='寄語超出兩行範圍。';return;}
  lines.forEach(function(t,i){ctx.fillText(t,70,i===1&&ctx.measureText(t).width>930?900:720+i*105);});ctx.restore();
 }


 if(sender){
  ctx.save();ctx.beginPath();ctx.rect(335,1030,435,91);ctx.clip();
  ctx.fillStyle='#352e26';ctx.textBaseline='alphabetic';var size=42;ctx.font=size+'px CardUI';
  while(ctx.measureText(sender).width>435&&size>18){size--;ctx.font=size+'px CardUI';}
  ctx.fillText(sender,335,1086,435);ctx.restore();
 }
 canvas.toBlob(function(blob){
  if(mine!==version)return;
  if(!blob){status.textContent='明信片尚未準備好，請再試一次。';return;}
  state.file=chosen&&sender?new File([blob],window.PostcardConfig.fileName,{type:"image/png"}):null;button.disabled=!state.file;
  if(blobURL)URL.revokeObjectURL(blobURL);blobURL=URL.createObjectURL(blob);
  preview.src=blobURL;preview.hidden=false;image.hidden=true;
  status.textContent=state.file?(chosen.dataset.nameOnly==='true'?'名字已放上明信片，可以分享了。':'句子與名字已放上明信片，可以分享了。'):'請選一句話或只留名字，並填寫名字，再分享。';
 },'image/png');
}
input.addEventListener('input',render);image.addEventListener('load',render);
image.addEventListener('error',function(){state.file=null;status.textContent='原圖暫時無法準備，請重新整理。';});render();
}());
