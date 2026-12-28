(function () {
  'use strict';

  // Mobile menu
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Decorative QR-style pattern (illustration only, not a scannable code)
  function finder(r, c) {
    var inBox = function (r0, c0) { return r >= r0 && r < r0 + 5 && c >= c0 && c < c0 + 5; };
    var boxes = [[0, 0], [0, 10], [10, 0]];
    for (var i = 0; i < boxes.length; i++) {
      var b = boxes[i];
      if (inBox(b[0], b[1])) {
        var dr = r - b[0], dc = c - b[1];
        var edge = dr === 0 || dr === 4 || dc === 0 || dc === 4;
        var core = dr === 2 && dc === 2;
        return edge || core ? 1 : 0;
      }
    }
    return null;
  }
  var seed = 7;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  document.querySelectorAll('[data-qr]').forEach(function (el) {
    seed = 7;
    var html = '';
    for (var r = 0; r < 15; r++) for (var c = 0; c < 15; c++) {
      var f = finder(r, c);
      var on = f !== null ? f : rnd() > 0.5 ? 1 : 0;
      html += '<i' + (on ? ' class="on"' : '') + '></i>';
    }
    el.innerHTML = html;
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();
