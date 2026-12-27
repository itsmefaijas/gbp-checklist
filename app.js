(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, text, cls) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  var st = { done: {}, biz: '' }; try { var s = JSON.parse(localStorage.getItem('gbp')); if (s) st = s; } catch (_) {}
  $('biz').value = st.biz || '';
  Checklist.SECTIONS.forEach(function (sec) {
    var card = el('section', null, 'card'); card.appendChild(el('h2', sec.title));
    var sm = el('div', null, 'sec-meter'), mt = el('div', null, 'meter'), bar = el('i'); bar.id = 'sb-' + sec.id; mt.appendChild(bar);
    var lbl = el('span'); lbl.id = 'sl-' + sec.id; sm.appendChild(mt); sm.appendChild(lbl); card.appendChild(sm);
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
    var ss = Checklist.sections(st.done);
    Object.keys(ss).forEach(function (k) { $('sb-' + k).style.width = ss[k].pct + '%'; $('sl-' + k).textContent = ss[k].done + ' of ' + ss[k].total; });
  }
  var DF = ['dWhat', 'dArea', 'dOffer', 'dWhy', 'dSince', 'dCta'], RF = ['rLink', 'rLang', 'rName'];
  function draft() {
    var d = Checklist.describe({ name: $('biz').value.trim(), what: $('dWhat').value.trim(), area: $('dArea').value.trim(), offer: $('dOffer').value.trim(), why: $('dWhy').value.trim(), since: $('dSince').value.trim(), cta: $('dCta').value.trim() });
    $('dOut').value = d.text;
    $('dCount').textContent = d.length + ' of ' + Checklist.DESC_LIMIT + ' characters' + (d.over ? ' · too long, shorten it' : '');
    $('dCount').className = d.over ? 'error' : 'muted';
    keep();
  }
  function reviews() {
    var lang = $('rLang').value, ask = Checklist.reviewRequest($('biz').value.trim(), $('rLink').value.trim(), lang);
    $('rAsk').textContent = ask; $('rAsk').dir = lang === 'ar' ? 'rtl' : 'ltr';
    $('rAskWa').href = 'https://wa.me/?text=' + encodeURIComponent(ask);
    var box = $('rReplies'); box.innerHTML = '';
    [['good', '5 stars'], ['okay', '3 or 4 stars'], ['bad', '1 or 2 stars']].forEach(function (k) {
      var wrap = el('div'), txt = Checklist.reply(k[0], lang, $('rName').value.trim());
      wrap.appendChild(el('b', k[1])); var p = el('p', txt, 'note'); p.dir = lang === 'ar' ? 'rtl' : 'ltr'; wrap.appendChild(p);
      var b = el('button', 'Copy reply'); b.type = 'button'; b.onclick = function () { navigator.clipboard.writeText(txt).then(function () { $('rMsg').textContent = 'Reply copied.'; }); };
      wrap.appendChild(b); box.appendChild(wrap);
    });
    keep();
  }
  function keep() { var o = {}; DF.concat(RF).forEach(function (id) { o[id] = $(id).value; }); try { localStorage.setItem('gbp-tools', JSON.stringify(o)); } catch (_) {} }
  try { var tsv = JSON.parse(localStorage.getItem('gbp-tools') || '{}'); DF.concat(RF).forEach(function (id) { if (tsv[id] != null) $(id).value = tsv[id]; }); } catch (_) {}
  DF.forEach(function (id) { $(id).addEventListener('input', draft); });
  RF.forEach(function (id) { $(id).addEventListener('input', reviews); $(id).addEventListener('change', reviews); });
  $('dCopy').onclick = function () { navigator.clipboard.writeText($('dOut').value).then(function () { $('dCount').textContent = 'Copied. Paste it into your profile description.'; }); };
  $('rAskCopy').onclick = function () { navigator.clipboard.writeText($('rAsk').textContent).then(function () { $('rMsg').textContent = 'Message copied.'; }); };
  $('biz').oninput = function () { save(); draft(); reviews(); };
  $('print').onclick = function () { window.print(); };
  $('reset').onclick = function () { st.done = {}; document.querySelectorAll('.item input').forEach(function (c) { c.checked = false; }); save(); };
  render(); draft(); reviews();
})();
