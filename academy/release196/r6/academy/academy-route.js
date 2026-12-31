/*!
 * WL-ACADEMY-WEB-1226-R5 學院路線選擇器（原生 JS、無依賴、獨立 IIFE）
 * 標記：<div data-route>
 *   <button type="button" data-choice aria-pressed="true|false">…</button> ×4
 *   <div data-answer>圖、說明、CTA</div> ×4（依順序對應）
 * </div>
 * 不改網址、不捲動、不開視窗、不送資料、不使用 innerHTML、不儲存、不連網。
 */
(function () {
  'use strict';

  function toArray(list) { return Array.prototype.slice.call(list || []); }

  // 只取屬於本組的元素（最近的 [data-route] 祖先即為本組），巢狀時各組獨立
  function own(group, selector) {
    return toArray(group.querySelectorAll(selector)).filter(function (el) {
      var node = el.parentNode;
      while (node && node.nodeType === 1 && !node.hasAttribute('data-route')) node = node.parentNode;
      return node === group;
    });
  }

  function initGroup(group) {
    var choices = own(group, '[data-choice]');
    var answers = own(group, '[data-answer]');
    if (choices.length !== 4 || answers.length !== 4) return false;

    function select(index, moveFocus) {
      for (var i = 0; i < choices.length; i++) {
        choices[i].setAttribute('aria-pressed', i === index ? 'true' : 'false');
        answers[i].hidden = i !== index;
      }
      if (moveFocus && typeof choices[index].focus === 'function') choices[index].focus({preventScroll:true});
    }

    var initial = 0;
    for (var s = 0; s < choices.length; s++) {
      if (choices[s].getAttribute('aria-pressed') === 'true') { initial = s; break; }
    }
    select(initial, false);

    choices.forEach(function (choice, index) {
      choice.addEventListener('click', function (event) {
        if (event && event.preventDefault) event.preventDefault(); // 防止表單送出
        select(index, false);
      });
      choice.addEventListener('keydown', function (event) {
        if (!event || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        var last = choices.length - 1, next;
        if (event.key === 'ArrowRight' || event.key === 'Right') next = index === last ? 0 : index + 1;
        else if (event.key === 'ArrowLeft' || event.key === 'Left') next = index === 0 ? last : index - 1;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = last;
        else return; // Tab 等其他按鍵維持原生行為
        if (event.preventDefault) event.preventDefault(); // 避免方向鍵／Home／End 捲動頁面
        select(next, true);
      });
    });
    return true;
  }

  function init() { toArray(document.querySelectorAll('[data-route]')).forEach(initGroup); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
