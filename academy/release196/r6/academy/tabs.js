/*!
 * WL-ACADEMY-WEB-1226-R1 學院課程分頁（L1 四材料實作／L2 案例場域）
 * 原生 JS、無依賴、獨立 IIFE；不寫入全域、不更改 URL。
 *
 * 標記結構：
 *   <div data-lesson-tabs>
 *     <div role="tablist">
 *       <button type="button" role="tab" id="t1" aria-controls="p1" aria-selected="true">…</button>
 *       <button type="button" role="tab" id="t2" aria-controls="p2">…</button>
 *     </div>
 *     <div role="tabpanel" id="p1" aria-labelledby="t1">…</div>
 *     <div role="tabpanel" id="p2" aria-labelledby="t2" hidden>…</div>
 *   </div>
 */
(function () {
  'use strict';

  var GROUP_ATTR = 'data-lesson-tabs';

  function toArray(list) {
    return Array.prototype.slice.call(list || []);
  }

  // 找出元素所屬最近的 [data-lesson-tabs]（支援巢狀時各組獨立）
  function ownerGroup(el) {
    var node = el.parentNode;
    while (node && node.nodeType === 1) {
      if (node.hasAttribute(GROUP_ATTR)) return node;
      node = node.parentNode;
    }
    return null;
  }

  function initGroup(group) {
    var tabs = toArray(group.querySelectorAll('[role="tab"]')).filter(function (tab) {
      return ownerGroup(tab) === group;
    });
    var panelPool = toArray(group.querySelectorAll('[role="tabpanel"]')).filter(function (panel) {
      return ownerGroup(panel) === group;
    });
    if (!tabs.length) return false;

    var panels = [];
    for (var i = 0; i < tabs.length; i++) {
      var id = tabs[i].getAttribute('aria-controls');
      if (!id) return false;
      var match = null;
      for (var j = 0; j < panelPool.length; j++) {
        if (panelPool[j].id === id) { match = panelPool[j]; break; }
      }
      // 找不到同組面板，或多個分頁指向同一面板：視為無效組，不綁定
      if (!match || panels.indexOf(match) !== -1) return false;
      panels.push(match);
    }

    function select(index, moveFocus) {
      for (var k = 0; k < tabs.length; k++) {
        var on = k === index;
        tabs[k].setAttribute('aria-selected', on ? 'true' : 'false');
        tabs[k].setAttribute('tabindex', on ? '0' : '-1');
        if (on) panels[k].removeAttribute('hidden');
        else panels[k].setAttribute('hidden', '');
      }
      if (moveFocus && typeof tabs[index].focus === 'function') tabs[index].focus();
    }

    var initial = 0;
    for (var s = 0; s < tabs.length; s++) {
      if (tabs[s].getAttribute('aria-selected') === 'true') { initial = s; break; }
    }
    select(initial, false);

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function (event) {
        // 阻止 <a href="#…"> 或表單按鈕造成網址或頁面變動
        if (event && typeof event.preventDefault === 'function') event.preventDefault();
        select(index, false);
      });

      tab.addEventListener('keydown', function (event) {
        if (!event || event.altKey || event.ctrlKey || event.metaKey) return;
        var last = tabs.length - 1;
        var next;
        switch (event.key) {
          case 'ArrowRight':
          case 'Right':
            next = index === last ? 0 : index + 1;
            break;
          case 'ArrowLeft':
          case 'Left':
            next = index === 0 ? last : index - 1;
            break;
          case 'Home':
            next = 0;
            break;
          case 'End':
            next = last;
            break;
          default:
            return;
        }
        if (typeof event.preventDefault === 'function') event.preventDefault();
        select(next, true);
      });
    });
    return true;
  }

  function init() {
    toArray(document.querySelectorAll('[' + GROUP_ATTR + ']')).forEach(initGroup);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
