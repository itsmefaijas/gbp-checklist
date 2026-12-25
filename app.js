(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, text, cls) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  var st = { done: {}, biz: '' }; try { var s = JSON.parse(localStorage.getItem('gbp')); if (s) st = s; } catch (_) {}
  $('biz').value = st.biz || '';
  Checklist.SECTIONS.forEach(function (sec) {
    var card = el('section', null, 'card'); card.appendChild(el('h2', sec.title));
    sec.items.forEach(function (i) {
      var lab = el('label', null, 'item'), cb = el('input'); cb.type = 'checkbox'; cb.id = 'c-' + i[0]; cb.checked = !!st.done[i[0]];
      cb.onchange = function () { st.done[i[0]] = cb.checked; save(); };
      var txt = el('span'); txt.appendChild(el('span', i[2], i[1] === 3 ? 'w3' : '')); if (i[3]) txt.appendChild(el('small', i[3]));
      lab.appendChild(cb); lab.appendChild(txt); card.appendChild(lab);
    });
    $('sections').appendChild(card);
  });
  function save() { st.biz = $('biz').value; localStorage.setItem('gbp', JSON.stringify(st)); render(); }
  function render() {
    var r = Checklist.score(st.done);
    $('pct').textContent = r.pct + '%' + (st.biz ? ' · ' + st.biz : '');
    $('bar').style.width = r.pct + '%';
    $('grade').textContent = r.grade;
    var ol = $('next'); ol.innerHTML = '';
    r.next.forEach(function (i) { ol.appendChild(el('li', i.text)); });
    if (!r.next.length) ol.appendChild(el('li', 'All done. Keep posting and replying to reviews.'));
  }
  $('biz').oninput = save;
  $('print').onclick = function () { window.print(); };
  $('reset').onclick = function () { st.done = {}; document.querySelectorAll('.item input').forEach(function (c) { c.checked = false; }); save(); };
  render();
})();
