(function () {
  'use strict';
  var state = window.PostcardComposer = {file: null, personalized: false};
  var image = document.querySelector('main img');
  var canvas = document.getElementById('postcardCanvas'), ctx = canvas.getContext('2d');
  var name = document.getElementById('postcardName');
  var preview = document.getElementById('customPostcardPreview');
  var status = document.getElementById('composeStatus');
  var originalFile, version = 0, blobURL = null;
  var qr = new Image(), qrReady = false;
  var cleanBase = new Image(), baseReady=false;
  cleanBase.onload=function(){baseReady=true;render();};
  cleanBase.onerror=function(){state.file=null;status.textContent="底圖暫時無法準備，請重新整理。";};
  cleanBase.src="img/postcard-"+window.PostcardConfig.id+"-approved-v1.png";
  qr.onload = function(){qrReady=true;render();};
  qr.onerror = function(){state.file=null;status.textContent="QR 暫時無法準備，請重新整理。";};
  qr.src = window.PostcardConfig.qrImage;
  function render() {
    var mine = ++version, sender = name.value.trim();
    state.file = null; state.personalized = !!sender;
    status.textContent = '正在準備明信片…';
    if (!originalFile || !image.complete || !image.naturalWidth || !qrReady || !baseReady) return;
    ctx.clearRect(0,0,1536,1024); ctx.drawImage(image,0,0,1536,1024);
    // Move only the existing material crop up 60px; preserve the original character and title.
    ctx.drawImage(cleanBase,850,370,270,230,850,370,270,230);
    ctx.drawImage(image,850,370,270,230,850,310,270,230);
    ctx.save(); ctx.imageSmoothingEnabled=false; ctx.drawImage(qr,835,570,315,315); ctx.restore();
    if (sender) {
    ctx.save(); ctx.beginPath(); ctx.rect(64,690,648,304); ctx.clip();
    ctx.fillStyle = '#72583c'; ctx.textBaseline = 'alphabetic'; ctx.font = '24px sans-serif';
    // Keep the shared baseline 21px above the retained bottom writing rule (y=903).
    ctx.fillText('寄件人',64,882);
    var nameX = 64 + ctx.measureText('寄件人').width + 20;
    var nameWidth = 712 - nameX, size=40; ctx.font=size+'px sans-serif';
    while(ctx.measureText(sender).width>nameWidth && size>18){size--;ctx.font=size+'px sans-serif';}
    ctx.fillText(sender,nameX,882,nameWidth); ctx.restore();
    }
    canvas.toBlob(function(blob){
      if(mine!==version)return;
      if(!blob){status.textContent='明信片尚未準備好，請再試一次。';return;}
      state.file=new File([blob],window.PostcardConfig.fileName,{type:'image/png'});
      if(blobURL)URL.revokeObjectURL(blobURL);
      blobURL=URL.createObjectURL(blob);preview.src=blobURL;preview.hidden=false;image.hidden=true;
      status.textContent=sender?'名字已放上明信片，可以分享了。':'輸入名字，看看你的明信片。';
    },'image/png');
  }
  name.addEventListener('input',render); image.addEventListener('load',render);
  fetch(image.getAttribute('src'),{credentials:'same-origin'}).then(function(r){if(!r.ok)throw new Error();return r.blob();}).then(function(blob){originalFile=new File([blob],'瓶蓋島旅行明信片.png',{type:'image/png'});render();}).catch(function(){status.textContent='原圖暫時無法準備，請重新整理。';});
}());
