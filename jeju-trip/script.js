// 날짜 탭: 부드러운 스크롤 + 현재 보고 있는 날짜 탭 강조 (점진적 향상)
(function () {
  'use strict';

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.day-tab'));
  if (!tabs.length) return;

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var currentId = null;

  function setCurrent(id) {
    currentId = id;
    tabs.forEach(function (tab) {
      var isCurrent = tab.getAttribute('href') === '#' + id;
      if (isCurrent) {
        tab.setAttribute('aria-current', 'true');
        tab.classList.add('is-current');
      } else {
        tab.removeAttribute('aria-current');
        tab.classList.remove('is-current');
      }
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function (event) {
      var id = tab.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (history.pushState) {
        history.pushState(null, '', '#' + id);
      }
      setCurrent(id);
    });
  });

  if (!('IntersectionObserver' in window)) return;

  var cards = tabs
    .map(function (tab) { return document.getElementById(tab.getAttribute('href').slice(1)); })
    .filter(Boolean);
  var visible = {};

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      visible[entry.target.id] = entry.isIntersecting;
    });
    // 현재 탭의 카드가 아직 보이면 유지하고, 아니면 문서 순서상 첫 번째로 보이는 카드를 강조
    if (currentId && visible[currentId]) return;
    for (var i = 0; i < cards.length; i++) {
      if (visible[cards[i].id]) {
        setCurrent(cards[i].id);
        return;
      }
    }
  }, { rootMargin: '-30% 0px -50% 0px' });

  cards.forEach(function (card) { observer.observe(card); });
})();
