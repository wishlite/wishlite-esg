(function(){
'use strict';
window.PostcardConfig={title:'瓶蓋島旅行明信片',fileName:'我的瓶蓋島明信片.png'};
var state=window.PostcardComposer={file:null,personalized:false};
var image=document.querySelector('main img'),canvas=document.getElementById('postcardCanvas'),ctx=canvas.getContext('2d');
var input=document.getElementById('postcardName'),preview=document.getElementById('customPostcardPreview'),status=document.getElementById('composeStatus');
var version=0,blobURL=null;
function render(){
 var mine=++version,sender=input.value.trim();state.file=null;state.personalized=!!sender;
 status.textContent='正在準備明信片…';
 if(!image.complete||!image.naturalWidth)return;
 canvas.width=1748;canvas.height=1240;ctx.drawImage(image,0,0,1748,1240);
 if(sender){
  ctx.save();ctx.beginPath();ctx.rect(335,1030,435,91);ctx.clip();
  ctx.fillStyle='#352e26';ctx.textBaseline='alphabetic';var size=42;ctx.font=size+'px Georgia,serif';
  while(ctx.measureText(sender).width>435&&size>18){size--;ctx.font=size+'px Georgia,serif';}
  ctx.fillText(sender,335,1086,435);ctx.restore();
 }
 canvas.toBlob(function(blob){
  if(mine!==version)return;
  if(!blob){status.textContent='明信片尚未準備好，請再試一次。';return;}
  state.file=new File([blob],window.PostcardConfig.fileName,{type:'image/png'});
  if(blobURL)URL.revokeObjectURL(blobURL);blobURL=URL.createObjectURL(blob);
  preview.src=blobURL;preview.hidden=false;image.hidden=true;
  status.textContent=sender?'名字已放上明信片，可以分享了。':'輸入名字，看看你的明信片。';
 },'image/png');
}
input.addEventListener('input',render);image.addEventListener('load',render);
image.addEventListener('error',function(){state.file=null;status.textContent='原圖暫時無法準備，請重新整理。';});render();
}());
