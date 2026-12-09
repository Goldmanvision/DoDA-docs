/* DoDA-docs asset: gdd-search.js (title search for DoDA pages) */
(function () {
  'use strict';
  var data = window.DODA_SEARCH || [];
  var host = document.getElementById('gdd-search');
  if (!host) { return; }
  var script = document.currentScript;
  var base = (script && script.src) ? script.src.replace(/assets\/gdd-search\.js(\?.*)?$/, '') : location.href;
  var input = document.createElement('input');
  input.type = 'search';
  input.id = 'gdd-search-input';
  input.placeholder = 'Search DoDA pages by title';
  input.setAttribute('aria-label', 'Search DoDA page titles');
  input.autocomplete = 'off';
  var box = document.createElement('div');
  box.id = 'gdd-search-results';
  box.hidden = true;
  host.appendChild(input);
  host.appendChild(box);
  var items = data.map(function (d) { return { t: String(d.t), h: String(d.h), s: d.s ? String(d.s) : '', low: String(d.t).toLowerCase() }; });
  var active = -1;
  function links() { return box.querySelectorAll('a'); }
  function setActive(i) {
    var a = links();
    if (!a.length) { active = -1; return; }
    if (i < 0) { i = a.length - 1; }
    if (i >= a.length) { i = 0; }
    if (active >= 0 && a[active]) { a[active].classList.remove('on'); }
    active = i;
    a[i].classList.add('on');
    a[i].scrollIntoView({ block: 'nearest' });
  }
  function render() {
    var q = input.value.trim().toLowerCase();
    box.textContent = '';
    active = -1;
    if (!q) { box.hidden = true; return; }
    var terms = q.split(/\s+/);
    var out = [];
    items.forEach(function (it) {
      for (var k = 0; k < terms.length; k++) { if (it.low.indexOf(terms[k]) < 0) { return; } }
      var sc = it.low === q ? 0 : (it.low.indexOf(q) === 0 ? 1 : (it.low.indexOf('.' + q) >= 0 ? 2 : 3));
      out.push({ it: it, s: sc });
    });
    out.sort(function (x, y) { return (x.s - y.s) || (x.it.t.length - y.it.t.length) || (x.it.t < y.it.t ? -1 : 1); });
    box.hidden = false;
    if (!out.length) { box.textContent = 'No matching pages.'; return; }
    out.slice(0, 40).forEach(function (o) {
      var a = document.createElement('a');
      a.href = new URL(o.it.h, base).href;
      a.appendChild(document.createTextNode(o.it.t));
      if (o.it.s) {
        var sec = document.createElement('span');
        sec.className = 'gdd-sec';
        sec.textContent = o.it.s;
        a.appendChild(sec);
      }
      box.appendChild(a);
    });
  }
  input.addEventListener('input', render);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') {
      var a = links();
      var target = a[active >= 0 ? active : 0];
      if (target) { e.preventDefault(); location.href = target.href; }
    }
    else if (e.key === 'Escape') { input.value = ''; render(); input.blur(); }
  });
  document.addEventListener('click', function (e) { if (!host.contains(e.target)) { box.hidden = true; } });
  var btn = document.getElementById('gdd-search-btn');
  var wrap = btn ? btn.closest('.dd') : null;
  function setOpen(on) {
    if (!wrap) { return; }
    wrap.classList.toggle('open', on);
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) { input.focus(); input.select(); } else { box.hidden = true; }
  }
  if (btn && wrap) {
    btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!wrap.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (wrap.classList.contains('open') && !wrap.contains(e.target)) { setOpen(false); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('open')) { setOpen(false); btn.focus(); } });
  }
})();
