(function () {
  'use strict';
  var button = document.getElementById('sharePostcard');
  var status = document.getElementById('shareStatus');
  var copy = document.getElementById('copyPostcardLink');
  var manual = document.getElementById('manualPostcardLink');
  var image = document.querySelector('main img');
  var readyFile = null;
  var publicURL = 'https://wishlite.github.io/wishlite-esg/material-island/caps-postcard.html';
  var title = '瓶蓋島旅行明信片';
  function fallback(message) {
    status.textContent = message + '你也可以下載原圖，或複製明信片連結。';
    copy.hidden = false;
  }
  // Prepare before the click so native sharing retains the user's activation.
  // A future generated PNG may replace this source without changing the share flow.
  fetch(image.getAttribute('src'), { credentials: 'same-origin' })
    .then(function (response) {
      if (!response.ok) throw new Error('image unavailable');
      return response.blob();
    })
    .then(function (blob) {
      if (blob.type !== 'image/png') throw new Error('not a PNG');
      readyFile = new File([blob], '瓶蓋島旅行明信片.png', { type: 'image/png' });
    }).catch(function () { readyFile = null; });
  button.addEventListener('click', function () {
    var shareFile = window.PostcardComposer ? window.PostcardComposer.file : readyFile;
    var payload = { title: title, url: publicURL };
    var named = window.PostcardComposer && window.PostcardComposer.personalized;
    try {
      if (shareFile && typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [shareFile] })) {
        payload = { title: title, files: [shareFile] };
      }
      if (named && !payload.files) { fallback('這個瀏覽器目前無法分享帶名字的圖片，請下載這張 PNG 再分享。通用連結不含名字。'); return; }
      if (typeof navigator.share !== 'function') {
        fallback('這個瀏覽器未提供分享選單。'); return;
      }
      status.textContent = '請從手機顯示的 App 中選擇分享對象。';
      // Do not await a fetch or clipboard operation before navigator.share.
      Promise.resolve(navigator.share(payload)).then(function () {
        status.textContent = '已交給手機分享功能。';
      }).catch(function (error) {
        if (error && error.name === 'AbortError') { status.textContent = ''; return; }
        fallback('目前無法開啟分享。');
      });
    } catch (error) {
      if (error && error.name === 'AbortError') status.textContent = '';
      else fallback('目前無法開啟分享。');
    }
  });
  copy.addEventListener('click', function () {
    function showManual() {
      manual.textContent = publicURL; manual.hidden = false;
      status.textContent = '請長按或選取下方連結複製。';
    }
    if (!navigator.clipboard || !navigator.clipboard.writeText) { showManual(); return; }
    navigator.clipboard.writeText(publicURL).then(function () {
      status.textContent = '已複製明信片連結。';
    }).catch(showManual);
  });
}());
