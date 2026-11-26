/* DoDA-docs asset: site.js (themes, scroll indicator, code bars, active tab, back to top) */
/* DoDA-docs patch: margin-scrollbar 1 */
(function () {
  var KEY = 'doda-theme';
  var THEMES = [
    { id: 'dark', label: 'Dark', cls: [] },
    { id: 'dos', label: 'DOS', cls: ['theme-dos'] },
    { id: 'ascii', label: 'ASCII', cls: ['theme-ascii'] },
    { id: 'ascii-green', label: 'ASCII Green', cls: ['theme-ascii', 'theme-green'] },
    { id: 'ascii-red', label: 'ASCII Red', cls: ['theme-ascii', 'theme-red'] },
    { id: 'foims', label: 'FOIMS Green', cls: ['theme-foims'] },
    { id: 'foims-blue', label: 'FOIMS Blue', cls: ['theme-foims', 'theme-blue'] }
  ];
  var ALL = ['theme-dos', 'theme-ascii', 'theme-green', 'theme-red', 'theme-foims', 'theme-blue'];
  var root = document.documentElement;
  var current = 0;

  function indexOfTheme(id) {
    for (var i = 0; i < THEMES.length; i++) { if (THEMES[i].id === id) { return i; } }
    return 0;
  }
  function apply(index) {
    current = index;
    for (var i = 0; i < ALL.length; i++) { root.classList.remove(ALL[i]); }
    var cls = THEMES[index].cls;
    for (var j = 0; j < cls.length; j++) { root.classList.add(cls[j]); }
    root.setAttribute('data-theme', THEMES[index].id);
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(indexOfTheme(saved));

  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
  }

  function addBars(scope) {
    var pres = scope.querySelectorAll('pre');
    for (var i = 0; i < pres.length; i++) {
      var pre = pres[i];
      if (pre.id === 'ticket-md') { continue; }
      if (pre.parentNode && pre.parentNode.className === 'code-block') { continue; }
      var wrap = document.createElement('div');
      wrap.className = 'code-block';
      var bar = document.createElement('div');
      bar.className = 'code-bar';
      var label = document.createElement('span');
      label.textContent = 'Code';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = '[Copy]';
      bar.appendChild(label);
      bar.appendChild(btn);
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(bar);
      wrap.appendChild(pre);
      (function (p, b) {
        b.addEventListener('click', function () {
          copyText(p.innerText, function () {
            b.textContent = '[Copied]';
            setTimeout(function () { b.textContent = '[Copy]'; }, 1500);
          });
        });
      })(pre, btn);
    }
  }

  function addToTop() {
    var foots = document.querySelectorAll('footer');
    for (var i = 0; i < foots.length; i++) {
      var f = foots[i];
      if (f.querySelector('.to-top')) { continue; }
      var wrap = document.createElement('div');
      wrap.className = 'to-top-wrap';
      var a = document.createElement('a');
      a.href = '#';
      a.className = 'to-top';
      a.textContent = '[ ^ Back to top ]';
      a.addEventListener('click', function (e) {
        e.preventDefault();
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
      });
      wrap.appendChild(a);
      f.appendChild(wrap);
    }
  }

  function markActive() {
    var here = location.href.split('#')[0].split('?')[0];
    var links = document.querySelectorAll('.menu a');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.href.split('#')[0].split('?')[0] === here) {
        a.classList.add('is-active');
        var dd = a.closest ? a.closest('.dd') : null;
        if (dd) { dd.classList.add('has-active'); }
      }
    }
  }

  var HIDE_MS = 1800;
  var bar = null, timer = null, queued = false;
  function updateBar() {
    queued = false;
    if (!bar) { return; }
    var view = window.innerHeight;
    var total = document.documentElement.scrollHeight;
    if (total <= view + 1) { return; }
    var usable = view - 12;
    var thumb = Math.max(36, Math.round(usable * view / total));
    var range = usable - thumb;
    var top = Math.round((window.pageYOffset / (total - view)) * range);
    top = Math.max(0, Math.min(range, top));
    bar.style.height = thumb + 'px';
    bar.style.transform = 'translateY(' + top + 'px)';
    bar.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { bar.classList.remove('show'); }, HIDE_MS);
  }
  function onScroll() {
    if (!queued) { queued = true; requestAnimationFrame(updateBar); }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme-toggle');
    if (button) {
      var label = function () { button.textContent = THEMES[current].label; button.title = 'Change theme'; };
  (function () {
    var de = document.documentElement;
    var canFs = !!(de.requestFullscreen || de.webkitRequestFullscreen);
    if (!button || !button.parentNode) { return; }
    var existing = button.parentNode.classList.contains('top-tools') ? button.parentNode : null;
    var tools = existing || document.createElement('span');
    tools.className = 'top-tools';
    if (!existing) { button.parentNode.insertBefore(tools, button); }
    if (!existing) { tools.appendChild(button); }
    var rf = document.createElement('button');
    rf.type = 'button';
    rf.className = 'theme-btn rf-btn';
    rf.title = 'Reload this page';
    rf.textContent = '\u21BB';
    rf.addEventListener('click', function () { location.reload(); });
    tools.appendChild(rf);
    var sv = document.createElement('button');
    sv.type = 'button';
    sv.className = 'theme-btn stop-btn';
    sv.title = 'Stop the docs server';
    sv.textContent = '\u25A0';
    sv.addEventListener('click', function () {
      if (!window.confirm('Stop the docs server? Pages will stop loading until you start the reader again.')) { return; }
      sv.disabled = true;
      fetch('/__doda/shutdown', { method: 'POST', headers: { 'X-DoDA-Shutdown': '1' } })
        .then(function (r) {
          if (!r.ok) { throw new Error('status ' + r.status); }
          sv.title = 'The docs server has stopped';
          window.alert('The docs server has stopped. Start the reader again to use these pages.');
        })
        .catch(function (e) {
          sv.disabled = false;
          window.alert('The server could not be stopped from this page (' + e.message + ').');
        });
    });
    tools.appendChild(sv);
    if (!canFs) { return; }
    var fs = document.createElement('button');
    fs.type = 'button';
    fs.className = 'theme-btn fs-btn';
    fs.title = 'Fullscreen';
    fs.textContent = '\u26F6';
    tools.appendChild(fs);
    function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
    fs.addEventListener('click', function () {
      var p;
      if (isFs()) { p = (document.exitFullscreen || document.webkitExitFullscreen).call(document); }
      else { p = (de.requestFullscreen || de.webkitRequestFullscreen).call(de); }
      if (p && p.catch) { p.catch(function () {}); }
    });
    function sync() { fs.title = isFs() ? 'Exit fullscreen' : 'Fullscreen'; }
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
  })();
      label();
      button.addEventListener('click', function () {
        var next = (current + 1) % THEMES.length;
        apply(next);
        try { localStorage.setItem(KEY, THEMES[next].id); } catch (e) {}
        label();
      });
    }
    markActive();
    addBars(document);
    addToTop();
    var view = document.getElementById('ticket-view');
    if (view && window.MutationObserver) {
      new MutationObserver(function () { addBars(view); }).observe(view, { childList: true });
    }
    bar = document.createElement('div');
    bar.id = 'scroll-ind';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  });
})();