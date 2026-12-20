(function () {
  'use strict';
  var button = document.getElementById('sharePostcard');
  var status = document.getElementById('shareStatus');
  function unsupported() {
    status.textContent = '這個裝置目前無法分享圖片。可以改用手機 Safari 或 Chrome 開啟再試，是否支援仍依裝置與瀏覽器而定。';
  }
  button.addEventListener('click', function () {
    var file = window.PostcardComposer && window.PostcardComposer.file;
    if (!file) { status.textContent = '明信片準備中，請稍後再按分享。'; return; }
    try {
      if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function' || !navigator.canShare({files:[file]})) { unsupported(); return; }
      status.textContent = '請從手機顯示的 App 中選擇分享對象。';
      Promise.resolve(navigator.share({title:window.PostcardConfig.title, files:[file]})).then(function () {
        status.textContent = '已交給手機分享功能。';
      }).catch(function (error) {
        if (error && error.name === 'AbortError') status.textContent = '';
        else unsupported();
      });
    } catch (error) {
      if (error && error.name === 'AbortError') status.textContent = '';
      else unsupported();
    }
  });
}());
