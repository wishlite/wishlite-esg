(function () {
  'use strict';
  var state = window.PostcardComposer = {file: null};
  var image = document.querySelector('main img');
  var canvas = document.getElementById('postcardCanvas'), ctx = canvas.getContext('2d');
  var pad = document.getElementById('signaturePad'), pen = pad.getContext('2d');
  var name = document.getElementById('postcardName'), message = document.getElementById('postcardMessage');
  var download = document.getElementById('downloadPostcard'), status = document.getElementById('composeStatus');
  var preview = document.getElementById('customPostcardPreview');
  var originalFile, hasInk = false, pointer = null, version = 0, blobURL = null;
  // Restrict all marks to the original blank writing area, wholly left of the fold.
  var bounds = {x: 64, y: 734, width: 648, height: 260};
  function wrap(text, maxWidth) {
    var lines = [], line = '';
    Array.from(text).forEach(function (c) {
      if (c === '\n') { lines.push(line); line = ''; return; }
      if (line && ctx.measureText(line + c).width > maxWidth) { lines.push(line); line = c; }
      else line += c;
    });
    if (line) lines.push(line);
    return lines;
  }
  function render() {
    var mine = ++version; state.file = null;
    download.setAttribute('aria-disabled', 'true'); status.textContent = '正在準備圖片…';
    if (!originalFile || !image.complete || !image.naturalWidth) return;
    var custom = name.value.trim() || message.value.trim() || hasInk;
    if (!custom) {
      canvas.hidden = true; preview.hidden = true; image.hidden = false; state.file = originalFile;
      download.href = image.getAttribute('src'); download.download = '瓶蓋島旅行明信片.png';
      download.removeAttribute('aria-disabled'); status.textContent = '使用原圖，未加入個人內容。'; return;
    }
    canvas.hidden = true; image.hidden = true;
    ctx.clearRect(0, 0, 1536, 1024); ctx.drawImage(image, 0, 0, 1536, 1024);
    ctx.save(); ctx.beginPath(); ctx.rect(bounds.x, bounds.y, bounds.width, bounds.height); ctx.clip();
    ctx.fillStyle = '#352e26'; ctx.textBaseline = 'top';
    var size = 28; ctx.font = size + 'px sans-serif';
    while (ctx.measureText(name.value.trim()).width > bounds.width && size > 18) { size--; ctx.font = size + 'px sans-serif'; }
    ctx.fillText(name.value.trim(), bounds.x, bounds.y, bounds.width);
    size = 26; var lines;
    do { ctx.font = size + 'px sans-serif'; lines = wrap(message.value.trim(), bounds.width); if (lines.length <= 4 || size <= 18) break; size--; } while (true);
    lines.slice(0, 4).forEach(function (line, i) { ctx.fillText(line, bounds.x, bounds.y + 38 + i * 29); });
    if (hasInk) ctx.drawImage(pad, bounds.x + 348, bounds.y + 160, 300, 96);
    ctx.restore();
    canvas.toBlob(function (blob) {
      if (mine !== version) return;
      if (!blob) { status.textContent = '圖片準備失敗，請重新調整內容。'; return; }
      state.file = new File([blob], '我的瓶蓋島明信片.png', {type: 'image/png'});
      if (blobURL) URL.revokeObjectURL(blobURL);
      blobURL = URL.createObjectURL(blob); preview.src = blobURL; preview.hidden = false; download.href = blobURL; download.download = state.file.name;
      download.removeAttribute('aria-disabled'); status.textContent = '圖片已準備好，可下載或分享。';
    }, 'image/png');
  }
  download.addEventListener('click', function (event) { if (!state.file) {event.preventDefault(); status.textContent = '圖片尚在準備，請稍後再按下載。';} });
  name.addEventListener('input', render); message.addEventListener('input', render);
  function point(event) { var r = pad.getBoundingClientRect(); return [(event.clientX-r.left)*pad.width/r.width, (event.clientY-r.top)*pad.height/r.height]; }
  pad.addEventListener('pointerdown', function (event) {
    if (pointer !== null) return; pointer = event.pointerId; pad.setPointerCapture(pointer);
    var p = point(event); pen.beginPath(); pen.moveTo(p[0],p[1]); pen.lineTo(p[0]+0.1,p[1]);
    pen.lineWidth = 5; pen.lineCap = 'round'; pen.lineJoin = 'round'; pen.strokeStyle = '#352e26'; pen.stroke(); hasInk = true; state.file = null;
  });
  pad.addEventListener('pointermove', function (event) { if (event.pointerId !== pointer) return; var p = point(event); pen.lineTo(p[0],p[1]); pen.stroke(); render(); });
  function end(event) { if (event.pointerId !== pointer) return; pointer = null; render(); }
  pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end);
  document.getElementById('clearSignature').addEventListener('click', function () { pen.clearRect(0,0,pad.width,pad.height); hasInk = false; pointer = null; render(); });
  image.addEventListener('load', render);
  fetch(image.getAttribute('src'), {credentials:'same-origin'}).then(function (r) { if (!r.ok) throw new Error(); return r.blob(); }).then(function (blob) {originalFile = new File([blob], '瓶蓋島旅行明信片.png', {type:'image/png'});render();}).catch(function () {status.textContent = '原圖暫時無法準備，請重新整理。';});
}());
