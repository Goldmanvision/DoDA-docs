/* DoDA-docs asset: imagezoom.js (click an image to open a viewer overlay) */
(function () {
  'use strict';
  var SELECTOR = 'a.doc-ref-link, a.doc-thumb-link';
  var ov = null, stage, img, cap, cnt, orig, prevB, nextB, closeB;
  var items = [], idx = 0, lastFocus = null;
  var CSS = '.dz-ov{position:fixed;left:0;top:0;right:0;bottom:0;z-index:100000;background:rgba(0,0,0,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;color:#e8e8e8;font-size:15px}' +
    '.dz-ov[hidden]{display:none}' +
    '.dz-stage{display:flex;align-items:center;justify-content:center;width:100%;flex:1 1 auto;min-height:0}' +
    '.dz-img{max-width:84vw;max-height:76vh;width:auto;height:auto;object-fit:contain;background:#111;box-shadow:0 0 24px rgba(0,0,0,.8)}' +
    '.dz-btn{background:rgba(30,30,30,.85);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:4px;cursor:pointer;font-size:26px;line-height:1;padding:10px 14px;margin:0 10px}' +
    '.dz-btn:hover,.dz-btn:focus{background:#444;outline:2px solid #8fd}' +
    '.dz-close{position:absolute;right:14px;top:12px;margin:0}' +
    '.dz-bar{text-align:center;max-width:80vw;padding-top:10px}' +
    '.dz-cap{font-size:1.05em;margin-bottom:4px}' +
    '.dz-meta{font-size:.85em;opacity:.8}' +
    '.dz-meta a{color:#8fd;margin-left:12px}';
  function mk(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (txt) { e.textContent = txt; }
    return e;
  }
  function build() {
    if (ov) { return; }
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    ov = mk('div', 'dz-ov');
    ov.hidden = true;
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'Image viewer');
    closeB = mk('button', 'dz-btn dz-close', '\u2715');
    closeB.type = 'button';
    closeB.setAttribute('aria-label', 'Close');
    prevB = mk('button', 'dz-btn', '\u2039');
    prevB.type = 'button';
    prevB.setAttribute('aria-label', 'Previous image');
    nextB = mk('button', 'dz-btn', '\u203A');
    nextB.type = 'button';
    nextB.setAttribute('aria-label', 'Next image');
    stage = mk('div', 'dz-stage');
    img = mk('img', 'dz-img');
    stage.appendChild(prevB);
    stage.appendChild(img);
    stage.appendChild(nextB);
    var bar = mk('div', 'dz-bar');
    cap = mk('div', 'dz-cap');
    var meta = mk('div', 'dz-meta');
    cnt = mk('span');
    orig = mk('a', '', 'Open original');
    orig.target = '_blank';
    orig.rel = 'noopener';
    meta.appendChild(cnt);
    meta.appendChild(orig);
    bar.appendChild(cap);
    bar.appendChild(meta);
    ov.appendChild(closeB);
    ov.appendChild(stage);
    ov.appendChild(bar);
    document.body.appendChild(ov);
    closeB.addEventListener('click', close);
    prevB.addEventListener('click', function () { show(idx - 1); });
    nextB.addEventListener('click', function () { show(idx + 1); });
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target === stage) { close(); } });
  }
  function collect() {
    var all = document.querySelectorAll(SELECTOR);
    items = [];
    for (var i = 0; i < all.length; i++) { if (all[i].querySelector('img')) { items.push(all[i]); } }
  }
  function show(i) {
    idx = (i + items.length) % items.length;
    var a = items[idx];
    var im = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = im.alt || '';
    cap.textContent = im.alt || '';
    cnt.textContent = items.length > 1 ? (idx + 1) + ' of ' + items.length : '';
    orig.href = a.getAttribute('href');
    prevB.style.visibility = nextB.style.visibility = items.length > 1 ? 'visible' : 'hidden';
  }
  function open(a) {
    collect();
    var i = items.indexOf(a);
    if (i < 0) { return; }
    build();
    lastFocus = document.activeElement;
    ov.hidden = false;
    show(i);
    closeB.focus();
  }
  function close() {
    if (!ov) { return; }
    ov.hidden = true;
    img.removeAttribute('src');
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) { return; }
    var a = e.target.closest ? e.target.closest(SELECTOR) : null;
    if (!a) { return; }
    e.preventDefault();
    open(a);
  });
  document.addEventListener('keydown', function (e) {
    if (!ov || ov.hidden) { return; }
    var k = e.key;
    if (k === 'Escape') { close(); }
    else if (k === 'ArrowLeft') { show(idx - 1); }
    else if (k === 'ArrowRight') { show(idx + 1); }
    else { return; }
    e.preventDefault();
    e.stopPropagation();
  }, true);
})();