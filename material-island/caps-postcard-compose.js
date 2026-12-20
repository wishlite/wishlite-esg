(function () {
  'use strict';
  var state = window.PostcardComposer = {file: null, personalized: false};
  var image = document.querySelector('main img');
  var canvas = document.getElementById('postcardCanvas'), ctx = canvas.getContext('2d');
  var name = document.getElementById('postcardName');
  var preview = document.getElementById('customPostcardPreview');
  var download = document.getElementById('downloadPostcard'), status = document.getElementById('composeStatus');
  var originalFile, version = 0, blobURL = null;
  function render() {
    var mine = ++version, sender = name.value.trim();
    state.file = null; state.personalized = !!sender;
    download.setAttribute('aria-disabled', 'true'); status.textContent = '正在準備明信片…';
    if (!originalFile || !image.complete || !image.naturalWidth) return;
    if (!sender) {
      preview.hidden = true; image.hidden = false; state.file = originalFile;
      download.href = image.getAttribute('src'); download.download = '瓶蓋島旅行明信片.png';
      download.removeAttribute('aria-disabled'); status.textContent = '輸入名字，看看你的明信片。'; return;
    }
    ctx.clearRect(0,0,1536,1024); ctx.drawImage(image,0,0,1536,1024);
    ctx.save(); ctx.beginPath(); ctx.rect(64,734,648,260); ctx.clip();
    ctx.fillStyle = '#352e26'; ctx.textBaseline = 'top'; ctx.font = '24px sans-serif';
    ctx.fillText('從瓶蓋島寄出的人',64,770);
    var size=42; ctx.font=size+'px sans-serif';
    while(ctx.measureText(sender).width>648 && size>18){size--;ctx.font=size+'px sans-serif';}
    ctx.fillText(sender,64,815,648); ctx.restore();
    canvas.toBlob(function(blob){
      if(mine!==version)return;
      if(!blob){status.textContent='明信片尚未準備好，請再試一次。';return;}
      state.file=new File([blob],'我的瓶蓋島明信片.png',{type:'image/png'});
      if(blobURL)URL.revokeObjectURL(blobURL);
      blobURL=URL.createObjectURL(blob);preview.src=blobURL;preview.hidden=false;image.hidden=true;
      download.href=blobURL;download.download=state.file.name;download.removeAttribute('aria-disabled');
      status.textContent='名字已放上明信片，可以分享了。';
    },'image/png');
  }
  name.addEventListener('input',render); image.addEventListener('load',render);
  download.addEventListener('click',function(event){if(!state.file){event.preventDefault();status.textContent='圖片準備中，請稍後再下載。';}});
  fetch(image.getAttribute('src'),{credentials:'same-origin'}).then(function(r){if(!r.ok)throw new Error();return r.blob();}).then(function(blob){originalFile=new File([blob],'瓶蓋島旅行明信片.png',{type:'image/png'});render();}).catch(function(){status.textContent='原圖暫時無法準備，請重新整理。';});
}());
