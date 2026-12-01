/* DoDA-docs asset: reader.js (Unity reader: bookmarks, auto-scroll, pop-out) */
(function () {
  if (location.pathname.indexOf('/unity/') !== 0 && !(document.body && document.body.classList.contains('doc-page'))) { return; }
  var root = document.documentElement;
  var BK = 'doda-unity-bookmarks';
  var SK = 'doda-autoscroll-speed';
  var POPUP_NAME = 'dodaReader';
  var isPopup = (window.name === POPUP_NAME);
  var DESIGN = (location.pathname.indexOf('/unity/') !== 0);
  var API = (location.pathname.indexOf('/unity/ScriptReference/') === 0);
  function asArr(v) { return v ? (Object.prototype.toString.call(v) === '[object Array]' ? v : [v]) : []; }
  var designData = null;
  if (DESIGN) {
    try { var dpEl = document.getElementById('doda-pages'); designData = dpEl ? JSON.parse(dpEl.textContent) : null; } catch (e) { designData = null; }
  }
  function designCurrent() {
    var p = location.pathname;
    if (p.charAt(p.length - 1) === '/') { p += 'index.html'; }
    return location.origin + p;
  }
  function designToc() {
    function node(p) {
      var n = { title: p.title, link: new URL(p.href, location.href).href };
      var kids = asArr(p.pages).map(node);
      if (kids.length) { n.children = kids; }
      return n;
    }
    var secs = [];
    asArr(designData && designData.sections).forEach(function (s) {
      secs.push({ title: s.title, children: asArr(s.pages).map(node) });
    });
    return { children: secs };
  }
  function designStep(d) {
    var seq = [];
    function walkPages(list) {
      asArr(list).forEach(function (p) {
        if (p.seq) { seq.push({ title: p.title, href: new URL(p.href, location.href).href }); }
        walkPages(p.pages);
      });
    }
    asArr(designData && designData.sections).forEach(function (s) { walkPages(s.pages); });
    var cur = designCurrent(), at = -1;
    for (var i = 0; i < seq.length; i++) { if (seq[i].href === cur) { at = i; break; } }
    var to = at + d;
    if (at < 0 || to < 0 || to >= seq.length) { return null; }
    var tgt = seq[to];
    return { textContent: tgt.title, getAttribute: function () { return tgt.href; } };
  }
  if (isPopup) { root.classList.add('reader-popup'); }

  function loadMarks() {
    try {
      var v = JSON.parse(localStorage.getItem(BK) || '[]');
      return Object.prototype.toString.call(v) === '[object Array]' ? v : [];
    } catch (e) { return []; }
  }
  function saveMarks(list) { try { localStorage.setItem(BK, JSON.stringify(list)); } catch (e) {} }
  function indexOfPath(list, p) {
    for (var i = 0; i < list.length; i++) { if (list[i].path === p) { return i; } }
    return -1;
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (text) { e.textContent = text; }
    return e;
  }
  function btn(label, title) {
    var b = el('button', 'rb', label);
    b.type = 'button';
    if (title) { b.title = title; }
    return b;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var main = document.querySelector('main');
    if (!main) { return; }
    var h1 = main.querySelector('h1');
    var pageTitle = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : document.title;
    var pagePath = location.pathname;
    var apiNavTargets = null, navWired = false;

    var bar = el('div', 'reader-bar');
    var star = btn('[+]', 'Bookmark this page');
    var marksBtn = btn('\u2261', 'Bookmarks');
    var prev = btn('\u276E', 'Previous page');
    var next = btn('\u276F', 'Next page');
    var dock = btn('\u21C5', 'Dock the toolbar at the top or bottom');
    var play = btn('\u25B7', 'Start or stop auto-scroll (Esc stops)');
    var speedWrap = el('label', 'rb-speed', '');
    var speed = document.createElement('input');
    speed.type = 'range'; speed.min = '10'; speed.max = '400'; speed.step = '10';
    var speedLabel = el('span', 'rb-speedlabel');
    speedWrap.appendChild(speed);
    speedWrap.appendChild(speedLabel);
    var pop = btn(isPopup ? '\u2715' : '\u2750', isPopup ? 'Close this window' : 'Open in a separate window');
    var raw = el('a', 'rb', 'Original');
    raw.href = location.pathname + '?raw=1';
    raw.title = 'Show the unmodified Unity page';
    var panel = el('div', 'reader-marks');
    panel.hidden = true;

    function initTocSelects(secSel, pageSel, bar) {
      var KEY = API ? 'doda-unity-api-toc-v1' : 'doda-unity-toc-v1';
      function paint(sel) {
        var el = bar, bg = '';
        while (el) {
          bg = getComputedStyle(el).backgroundColor;
          if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') { break; }
          el = el.parentElement;
        }
        if (el) { sel.style.backgroundColor = bg; sel.style.color = getComputedStyle(el).color; }
      }
      [secSel, pageSel].forEach(function (s) {
        paint(s);
        s.addEventListener('mousedown', function () { paint(s); });
        s.addEventListener('focus', function () { paint(s); });
      });
      function pageHref(link) { if (DESIGN) { return link; } return (API ? '/unity/ScriptReference/' : '/unity/Manual/') + link.split('/').map(encodeURIComponent).join('/') + '.html'; }
      function hasLink(n) { return !!(n && n.link && n.link !== 'null'); }
      function firstPage(n) {
        if (hasLink(n)) { return n; }
        var c = n.children || [];
        for (var i = 0; i < c.length; i++) { var f = firstPage(c[i]); if (f) { return f; } }
        return null;
      }
      function flatten(n, depth, out) {
        var next = depth;
        if (hasLink(n)) { out.push({ n: n, d: depth }); next = depth + 1; }
        (n.children || []).forEach(function (c) { flatten(c, next, out); });
      }
      function contains(n, link) {
        if (n.link === link) { return true; }
        var c = n.children || [];
        for (var i = 0; i < c.length; i++) { if (contains(c[i], link)) { return true; } }
        return false;
      }
      function fillPages(s, cur) {
        pageSel.innerHTML = '';
        pageSel.disabled = false;
        var list = [];
        flatten(s, 0, list);
        list.forEach(function (it) {
          var o = new Option(new Array(it.d + 1).join('\u00a0\u00a0') + it.n.title, pageHref(it.n.link));
          if (it.n.link === cur) { o.selected = true; }
          pageSel.appendChild(o);
        });
      }
      function build(toc) {
        var secs = (toc.children || []).filter(function (s) { return s && s.title; });
        if (API) {
          var ns = [];
          secs.forEach(function (g) {
            var kids = (g.children || []).filter(function (c) { return c && c.title; });
            if (kids.length) { kids.forEach(function (c) { ns.push(c); }); } else { ns.push(g); }
          });
          secs = ns;
        }
        var cur = DESIGN ? designCurrent() : decodeURIComponent(location.pathname).replace(API ? /^\/unity\/ScriptReference\// : /^\/unity\/Manual\//, '').replace(/\.html$/i, '');
        if (API) {
          var probe = cur;
          while (probe) {
            var found = false;
            for (var q = 0; q < secs.length; q++) { if (contains(secs[q], probe)) { found = true; break; } }
            if (found) { cur = probe; break; }
            var cut = Math.max(probe.lastIndexOf('.'), probe.lastIndexOf('-'));
            probe = cut > 0 ? probe.substring(0, cut) : '';
          }
        }
        var curSec = -1;
        secs.forEach(function (s, i) {
          secSel.appendChild(new Option(s.title, String(i)));
          if (curSec < 0 && contains(s, cur)) { curSec = i; }
        });
        if (curSec >= 0) { secSel.value = String(curSec); fillPages(secs[curSec], cur); }
        secSel.addEventListener('change', function () {
          var s = secs[parseInt(secSel.value, 10)];
          var f = s ? firstPage(s) : null;
          if (f) { location.href = pageHref(f.link); }
        });
        pageSel.addEventListener('change', function () { if (pageSel.value) { location.href = pageSel.value; } });
        if (API) {
          var seq = [];
          secs.forEach(function (s) { flatten(s, 0, seq); });
          var at = -1;
          for (var z = 0; z < seq.length; z++) { if (seq[z].n.link === cur) { at = z; break; } }
          var mkStep = function (it) { return it ? { textContent: it.n.title, getAttribute: function () { return pageHref(it.n.link); } } : null; };
          var TRAIL = 'doda-api-trail';
          var listCache = {};
          var stepOf = function (it) { return it ? { t: it.n.title, h: pageHref(it.n.link) } : null; };
          var memStep = function (id) { return { t: id, h: pageHref(id) }; };
          var mkDyn = function () { var d = { textContent: '', href: '', getAttribute: function () { return d.href; } }; return d; };
          var dPrev = mkDyn(), dNext = mkDyn();
          var showDyn = function (d, b, label, st) {
            d.textContent = st ? st.t : '';
            d.href = st ? st.h : '';
            b.disabled = !st;
            b.title = st ? label + ': ' + st.t : 'No ' + label.toLowerCase() + ' page';
          };
          var classSteps = function (id) {
            var k = -1;
            for (var z2 = 0; z2 < seq.length; z2++) { if (seq[z2].n.link === id) { k = z2; break; } }
            return { p: stepOf(k > 0 ? seq[k - 1] : null), n: stepOf((k >= 0 && k < seq.length - 1) ? seq[k + 1] : null) };
          };
          var getList = function (id, cb) {
            if (listCache[id]) { cb(listCache[id]); return; }
            fetch('/en/ScriptReference/' + id.split('/').map(encodeURIComponent).join('/') + '.html')
              .then(function (r) { if (!r.ok) { throw new Error(String(r.status)); } return r.text(); })
              .then(function (t) {
                var doc = new DOMParser().parseFromString(t, 'text/html');
                var out = [id], seen = {};
                seen[id] = 1;
                var as = doc.querySelectorAll('table.list td.lbl a');
                for (var k2 = 0; k2 < as.length; k2++) {
                  var hr = as[k2].getAttribute('href') || '';
                  if (!/^[^\/:#?]+\.html$/.test(hr)) { continue; }
                  var m = decodeURIComponent(hr.replace(/\.html$/, ''));
                  if (!seen[m]) { seen[m] = 1; out.push(m); }
                }
                listCache[id] = out;
                cb(out);
              })
              .catch(function () { cb(null); });
          };
          var pageId = decodeURIComponent(location.pathname).replace(/^\/unity\/ScriptReference\//, '').replace(/\.html$/i, '');
          var resolveOwner = function (cb) {
            var trail = '';
            try { trail = sessionStorage.getItem(TRAIL) || ''; } catch (e) {}
            var useCur = function () { getList(cur, function (l) { cb(cur, l); }); };
            if (trail && trail !== cur) {
              getList(trail, function (l) { if (l && l.indexOf(pageId) >= 0) { cb(trail, l); } else { useCur(); } });
            } else { useCur(); }
          };
          apiNavTargets = { prev: dPrev, next: dNext };
          setTimeout(function () {
            var base = classSteps(cur);
            showDyn(dPrev, prev, 'Previous', base.p);
            showDyn(dNext, next, 'Next', base.n);
            if (!cur) { return; }
            resolveOwner(function (owner, list) {
              var i = list ? list.indexOf(pageId) : -1;
              if (i < 0) { return; }
              try { sessionStorage.setItem(TRAIL, owner); } catch (e) {}
              var cs = classSteps(owner);
              showDyn(dPrev, prev, 'Previous', i > 0 ? memStep(list[i - 1]) : cs.p);
              showDyn(dNext, next, 'Next', i < list.length - 1 ? memStep(list[i + 1]) : cs.n);
            });
          }, 0);
          if (navWired) {
            prev.disabled = false; next.disabled = false;
            wireNav(prev, apiNavTargets.prev, 'Previous');
            wireNav(next, apiNavTargets.next, 'Next');
          }
        }
      }
      function load(cb) {
        if (DESIGN) { cb(designToc()); return; }
        var cached = null;
        try { cached = sessionStorage.getItem(KEY); } catch (e) {}
        if (cached) { try { cb(JSON.parse(cached)); return; } catch (e) {} }
        fetch(API ? '/en/ScriptReference/docdata/toc.json' : '/en/Manual/docdata/toc.json')
          .then(function (r) { if (!r.ok) { throw new Error(String(r.status)); } return r.text(); })
          .then(function (t) { try { sessionStorage.setItem(KEY, t); } catch (e) {} cb(JSON.parse(t)); })
          .catch(function () {
            secSel.title = 'Table of contents not available';
            secSel.disabled = true;
            pageSel.disabled = true;
          });
      }
      load(build);
    }
    var secSel = document.createElement('select');
    var pageSel = document.createElement('select');
    secSel.className = 'rb rb-sel';
    pageSel.className = 'rb rb-sel';
    secSel.title = API ? 'Scripting API namespace (opens its first class)' : 'Manual section (opens its top page)';
    pageSel.title = 'Pages in this section';
    secSel.appendChild(new Option('\u2014', ''));
    pageSel.appendChild(new Option('\u2014', ''));
    pageSel.disabled = true;
    initTocSelects(secSel, pageSel, bar);
    // section select lives in the contents popover
    // page select lives in the contents popover
    var navBtn = btn('\u2630', 'Contents: section and page');
    bar.appendChild(navBtn);
    // prev/next are appended at the right end of the toolbar
    // (see the hide button)
    bar.appendChild(star);
    bar.appendChild(marksBtn);
    bar.appendChild(play);
    var pops = [];
    function closePops() {
      pops.forEach(function (p) { p.box.hidden = true; p.button.classList.remove('on'); });
    }
    function makePop(button, content, cls) {
      var box = el('div', 'rb-pop' + (cls ? ' ' + cls : ''));
      box.hidden = true;
      box.appendChild(content);
      bar.appendChild(box);
      button.addEventListener('click', function () {
        var willOpen = box.hidden;
        closePops();
        if (willOpen) {
          box.hidden = false;
          button.classList.add('on');
          box.style.left = Math.max(0, Math.min(button.offsetLeft, bar.clientWidth - box.offsetWidth)) + 'px';
        }
      });
      pops.push({ box: box, button: button });
    }
    document.addEventListener('mousedown', function (e) { if (!bar.contains(e.target)) { closePops(); } });

    var navBox = el('div', 'rb-navbox');
    var secLbl = el('label', 'rb-lbl', 'Section');
    var pageLbl = el('label', 'rb-lbl', 'Page');
    secLbl.appendChild(secSel);
    pageLbl.appendChild(pageSel);
    navBox.appendChild(secLbl);
    navBox.appendChild(pageLbl);

    var speedBtn = btn('\u00BB', 'Auto-scroll speed');
    var scaleBtn = btn('Aa', 'Text size');
    var scaleWrap = el('div', 'rb-speed', '');
    var scale = document.createElement('input');
    scale.type = 'range'; scale.min = '70'; scale.max = '220'; scale.step = '5';
    var scaleLabel = el('span', 'rb-speedlabel');
    var scaleReset = btn('\u21BA', 'Reset to 100%');
    scaleWrap.appendChild(scale);
    scaleWrap.appendChild(scaleLabel);
    scaleWrap.appendChild(scaleReset);
    bar.appendChild(speedBtn);
    bar.appendChild(scaleBtn);
    makePop(navBtn, navBox, 'rb-nav');
    makePop(speedBtn, speedWrap);
    makePop(scaleBtn, scaleWrap);

    var SCK = 'doda-reader-scale';
    var scaleVal = 100;
    try { scaleVal = parseInt(localStorage.getItem(SCK), 10); } catch (e) {}
    if (isNaN(scaleVal)) { scaleVal = 100; }
    scaleVal = Math.max(70, Math.min(220, scaleVal));
    scale.value = String(scaleVal);
    function applyScale() {
      scaleLabel.textContent = scaleVal + '%';
      main.style.setProperty('--reader-scale', String(scaleVal / 100));
      if (scaleVal === 100) { main.classList.remove('reader-scaled'); } else { main.classList.add('reader-scaled'); }
    }
    applyScale();
    scale.addEventListener('input', function () {
      scaleVal = parseInt(scale.value, 10);
      try { localStorage.setItem(SCK, String(scaleVal)); } catch (e) {}
      applyScale();
    });
    scaleReset.addEventListener('click', function () {
      scaleVal = 100;
      scale.value = '100';
      try { localStorage.setItem(SCK, '100'); } catch (e) {}
      applyScale();
    });

    var hideBtn = btn('\u25B4', 'Hide the toolbar');
    var tab = el('button', 'reader-tab', '\u25BE');
    tab.type = 'button';
    tab.title = 'Show the toolbar';
    tab.hidden = true;
    document.body.appendChild(tab);
    var barHidden = false;
    try { barHidden = (localStorage.getItem('doda-reader-hidden') === '1'); } catch (e) {}
    function bleed(n) {
      n.style.marginLeft = '';
      n.style.marginRight = '';
      n.style.width = '';
      var cs = getComputedStyle(n);
      var r = n.getBoundingClientRect();
      var ml = parseFloat(cs.marginLeft) || 0;
      n.style.boxSizing = 'border-box';
      n.style.marginLeft = (ml - r.left) + 'px';
      n.style.marginRight = '0px';
      n.style.width = root.clientWidth + 'px';
    }
    function fixTopGap(n) {
      if (isPopup || window.pageYOffset > 0) { return; }
      function gapOf() { return n.getBoundingClientRect().top; }
      var g = gapOf();
      if (g < 0.5 || g > 60) { return; }
      n.style.marginTop = '0px';
      g = gapOf();
      if (g >= 0.5) { document.body.style.marginTop = '0px'; document.body.style.paddingTop = '0px'; g = gapOf(); }
      if (g >= 0.5) { root.style.paddingTop = '0px'; root.style.marginTop = '0px'; g = gapOf(); }
      if (g >= 0.5 && g <= 60) { n.style.marginTop = (-g) + 'px'; }
    }
    function measureNav() {
      if (isPopup) { return 0; }
      var list = [document.querySelector('.top'), document.querySelector('.menu')].filter(Boolean);
      list = list.filter(function (a) { return !list.some(function (b) { return b !== a && b.contains(a); }); });
      list.sort(function (a, b) { return (a.compareDocumentPosition(b) & 4) ? -1 : 1; });
      var h = 0;
      list.forEach(function (n) {
        if (!n.classList.contains('nav-fix')) {
          n.classList.add('nav-fix');
          var bg = getComputedStyle(n).backgroundColor;
          if (!bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') { n.style.background = 'var(--bg)'; }
        }
        n.style.top = Math.max(0, h - (h > 0 ? 1 : 0)) + 'px';
        bleed(n);
        h += n.offsetHeight;
      });
      root.style.setProperty('--nav-h', h + 'px');
      if (list.length) { fixTopGap(list[0]); }
      return h;
    }
    function updateStick() {
      var s = measureNav();
      if (!barHidden) { bleed(bar); }
      document.body.style.paddingBottom = (!barHidden && dockPos === 'bottom') ? (bar.offsetHeight + 'px') : '';
      if (!barHidden && dockPos === 'top') { s += bar.offsetHeight; }
      root.style.setProperty('--stick-h', s + 'px');
    }
    function syncChrome() {
      var bottom = (dockPos === 'bottom');
      hideBtn.textContent = bottom ? '\u25BE' : '\u25B4';
      tab.textContent = bottom ? '\u25B4' : '\u25BE';
      tab.className = 'reader-tab' + (bottom ? ' tab-bottom' : '');
      dock.title = bottom ? 'Docked at the bottom - click to dock at the top' : 'Docked at the top - click to dock at the bottom';
      bar.style.display = barHidden ? 'none' : '';
      tab.hidden = !barHidden;
      closePops();
      updateStick();
    }
    hideBtn.addEventListener('click', function () {
      barHidden = true;
      try { localStorage.setItem('doda-reader-hidden', '1'); } catch (e) {}
      syncChrome();
    });
    tab.addEventListener('click', function () {
      barHidden = false;
      try { localStorage.setItem('doda-reader-hidden', '0'); } catch (e) {}
      syncChrome();
    });
    window.addEventListener('resize', updateStick);
    window.addEventListener('load', updateStick);
    function placePop() {
      var theme = document.getElementById('theme-toggle');
      if (!theme || !theme.parentNode) { return false; }
      var tools = theme.parentNode;
      if (!tools.classList.contains('top-tools')) {
        var w = document.createElement('span');
        w.className = 'top-tools';
        tools.insertBefore(w, theme);
        w.appendChild(theme);
        tools = w;
      }
      pop.classList.remove('rb');
      pop.classList.add('theme-btn');
      pop.classList.add('pop-btn');
      tools.appendChild(pop);
      return true;
    }
    if (isPopup || !placePop()) { bar.appendChild(pop); }
    if (!DESIGN) {
      var PX_VERSION = '6000.3';
      var PX_CAP = 4000;
      var pxBtn = btn('\u2197', 'Copy a Perplexity-ready block: Unity page link, section and text');
      var pxTimer = null;
      var pxFlash = function (msg) {
        pxBtn.textContent = msg;
        if (pxTimer) { clearTimeout(pxTimer); }
        pxTimer = setTimeout(function () { pxBtn.textContent = '\u2197'; }, 1600);
      };
      var pxPage = function () {
        return decodeURIComponent(location.pathname).replace(/^\/unity\/Manual\//, '').replace(/\.html$/i, '');
      };
      var pxCurrentHeading = function () {
        var hs = main.querySelectorAll('h2, h3, h4');
        var cur = null;
        for (var i = 0; i < hs.length; i++) {
          if (hs[i].getBoundingClientRect().top <= 140) { cur = hs[i]; } else { break; }
        }
        return cur;
      };
      var pxSectionText = function (h) {
        var start = h || h1 || main;
        var level = h ? parseInt(h.tagName.charAt(1), 10) : 6;
        var hs = main.querySelectorAll('h2, h3, h4');
        var end = null;
        for (var i = 0; i < hs.length; i++) {
          if (hs[i] === start) { continue; }
          var following = (start.compareDocumentPosition(hs[i]) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
          var lv = parseInt(hs[i].tagName.charAt(1), 10);
          if (following && lv <= level) { end = hs[i]; break; }
        }
        var range = document.createRange();
        range.setStartBefore(start);
        if (end) { range.setEndBefore(end); } else { range.setEndAfter(main.lastChild || main); }
        return range.toString().replace(/\u00A0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
      };
      var pxFallback = function (text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        return ok;
      };
      var pxCopy = function (text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return pxFallback(text); });
        }
        return Promise.resolve(pxFallback(text));
      };
      pxBtn.addEventListener('click', function () {
        var isApi = location.pathname.indexOf('/unity/ScriptReference/') === 0; var page = isApi ? decodeURIComponent(location.pathname).replace(/^\/unity\/ScriptReference\//, '').replace(/\.html$/i, '') : pxPage();
        var pageUrl = 'https://docs.unity3d.com/' + PX_VERSION + '/Documentation/' + (isApi ? 'ScriptReference/' : 'Manual/') + page.split('/').map(encodeURIComponent).join('/') + '.html';
        var h = pxCurrentHeading();
        var heading = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
        var anchor = (!isApi && h && h.id) ? ('#' + encodeURIComponent(h.id)) : '';
        var lines = [
          'Unity documentation reference (Unity ' + PX_VERSION + ').',
          'Page: ' + pageTitle,
          'Section: ' + (heading || '(top of page)'),
          'Online URL: ' + pageUrl + anchor
        ];
        if (isApi) { lines.push('Note: this Scripting API page is not in the project files; use the online URL.'); }
        lines.push('', 'My request: ');
        pxCopy(lines.join('\n')).then(function (ok) { pxFlash(ok ? '\u2713' : '!'); });
      });
      bar.appendChild(pxBtn);
    }
    // original-page button removed (use ?raw=1 on the address)
    bar.appendChild(dock);
    bar.appendChild(prev);
    bar.appendChild(next);
    bar.appendChild(hideBtn);
    bar.appendChild(panel);
    var dockPos = 'top';
    try { dockPos = (localStorage.getItem('doda-reader-dock') === 'bottom') ? 'bottom' : 'top'; } catch (e) {}
    function applyDock() {
      if (dockPos === 'bottom') {
        bar.classList.add('dock-bottom');
        main.appendChild(bar);
        syncChrome();
      } else {
        bar.classList.remove('dock-bottom');
        main.insertBefore(bar, main.firstChild);
        syncChrome();
      }
    }
    applyDock();
    dock.addEventListener('click', function () {
      dockPos = (dockPos === 'top') ? 'bottom' : 'top';
      try { localStorage.setItem('doda-reader-dock', dockPos); } catch (e) {}
      applyDock();
    });

    function refreshStar() {
      star.textContent = indexOfPath(loadMarks(), pagePath) >= 0 ? '[x]' : '[+]';
    }
    function renderPanel() {
      var list = loadMarks();
      panel.innerHTML = '';
      if (list.length === 0) { panel.appendChild(el('div', '', 'No bookmarks yet.')); return; }
      list.sort(function (a, b) { return (b.added || 0) - (a.added || 0); });
      for (var i = 0; i < list.length; i++) {
        (function (item) {
          var row = el('div', 'mark-row');
          var a = el('a', '', item.title || item.path);
          a.href = item.path;
          var rm = el('button', '', '\u2715');
          rm.title = 'Remove';
          rm.type = 'button';
          rm.addEventListener('click', function () {
            var cur = loadMarks();
            var at = indexOfPath(cur, item.path);
            if (at >= 0) { cur.splice(at, 1); saveMarks(cur); }
            renderPanel();
            refreshStar();
          });
          row.appendChild(a);
          row.appendChild(rm);
          panel.appendChild(row);
        })(list[i]);
      }
    }

    star.addEventListener('click', function () {
      var list = loadMarks();
      var at = indexOfPath(list, pagePath);
      if (at >= 0) { list.splice(at, 1); }
      else { list.push({ path: pagePath, title: pageTitle, added: new Date().getTime() }); }
      saveMarks(list);
      refreshStar();
      if (!panel.hidden) { renderPanel(); }
    });
    marksBtn.addEventListener('click', function () {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) { renderPanel(); }
    });

    var speedVal = parseInt(localStorage.getItem(SK), 10);
    if (isNaN(speedVal)) { speedVal = 60; }
    speedVal = Math.max(10, Math.min(400, speedVal));
    speed.value = String(speedVal);
    function showSpeed() { speedLabel.textContent = speedVal + ' px/s'; }
    showSpeed();
    speed.addEventListener('input', function () {
      speedVal = parseInt(speed.value, 10);
      try { localStorage.setItem(SK, String(speedVal)); } catch (e) {}
      showSpeed();
    });

    var running = false, last = 0, carry = 0;
    function tick(ts) {
      if (!running) { return; }
      if (!last) { last = ts; }
      var dt = (ts - last) / 1000;
      last = ts;
      carry += speedVal * dt;
      var step = Math.floor(carry);
      if (step >= 1) {
        carry -= step;
        window.scrollBy(0, step);
        if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 2) { stop(); return; }
      }
      requestAnimationFrame(tick);
    }
    function start() {
      if (running) { return; }
      running = true; last = 0; carry = 0;
      play.textContent = '\u275A\u275A';
      play.classList.add('on');
      requestAnimationFrame(tick);
    }
    function stop() {
      running = false;
      play.textContent = '\u25B7';
      play.classList.remove('on');
    }
    play.addEventListener('click', function () { if (running) { stop(); } else { start(); } });
    function userInput(e) {
      if (!running) { return; }
      if (e.target && bar.contains(e.target)) { return; }
      stop();
    }
    window.addEventListener('wheel', userInput, { passive: true });
    window.addEventListener('touchstart', userInput, { passive: true });
    window.addEventListener('mousedown', userInput);
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { stop(); panel.hidden = true; closePops(); return; }
      userInput(e);
    });

    var prevLink = DESIGN ? designStep(-1) : (API ? (apiNavTargets && apiNavTargets.prev) : main.querySelector('a.pn-prev'));
    var nextLink = DESIGN ? designStep(1) : (API ? (apiNavTargets && apiNavTargets.next) : main.querySelector('a.pn-next'));
    function wireNav(b, link, label) {
      if (link) {
        b.title = label + ': ' + link.textContent.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
        b.addEventListener('click', function () { location.href = link.getAttribute('href'); });
      } else {
        b.disabled = true;
        b.title = 'No ' + label.toLowerCase() + ' page';
      }
    }
    // DoDA: Ticket Hub toolbar navigation
    var ticketForm = main.querySelector('#ticket-form');
    var ticketInput = ticketForm && ticketForm.querySelector('#ticket-number');
    if (ticketInput && window.DODA_TICKETS) {
      var ticketData = window.DODA_TICKETS;
      var ticketKeys = Object.keys(ticketData).filter(function (key) {
        return /^\d+$/.test(key);
      }).sort(function (a, b) { return Number(a) - Number(b); });

      function ticketNeighbor(direction) {
        var number = parseInt(String(ticketInput.value).replace(/\D/g, ''), 10);
        var index = ticketKeys.indexOf(String(number));
        return index < 0 ? null : (ticketKeys[index + direction] || null);
      }

      function syncTicketArrows() {
        var before = ticketNeighbor(-1);
        var after = ticketNeighbor(1);
        prev.disabled = before === null;
        next.disabled = after === null;
        prev.title = before === null ? 'No previous ticket' : 'Previous: ' + ticketData[before].title;
        next.title = after === null ? 'No next ticket' : 'Next: ' + ticketData[after].title;
      }

      function moveTicket(direction) {
        var key = ticketNeighbor(direction);
        if (key === null) { return; }
        ticketInput.value = key;
        ticketInput.dispatchEvent(new Event('input', { bubbles: true }));
      }

      prev.addEventListener('click', function () { moveTicket(-1); });
      next.addEventListener('click', function () { moveTicket(1); });
      ticketInput.addEventListener('input', syncTicketArrows);
      ticketForm.addEventListener('submit', syncTicketArrows);
      syncTicketArrows();
    } else {
      wireNav(prev, prevLink, 'Previous');
      wireNav(next, nextLink, 'Next');
    }
    navWired = true;

    var tocBox = document.querySelector('nav.toc');
    if (tocBox && tocBox.closest && tocBox.closest('details.toc-top')) { tocBox = null; }
    if (tocBox) {
      var tocHead = tocBox.querySelector('h2');
      if (tocHead) {
        tocBox.classList.add('toc-collapsible');
        tocBox.classList.add('toc-collapsed');
        tocHead.setAttribute('role', 'button');
        tocHead.setAttribute('tabindex', '0');
        tocHead.setAttribute('aria-expanded', 'false');
        var toggleToc = function () {
          var collapsed = tocBox.classList.toggle('toc-collapsed');
          tocHead.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        };
        tocHead.addEventListener('click', toggleToc);
        tocHead.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleToc(); }
        });
      }
    }

    root.classList.add('reader-active');
    var ind = el('div', 'reader-ind');
    ind.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ind);
    var indTimer = 0;
    var indTarget = 0, indCur = 0, indRunning = false, indLast = 0;
    var indReduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    function indStep(ts) {
      var dt = indLast ? Math.min(0.1, (ts - indLast) / 1000) : 0.016;
      indLast = ts;
      var d = indTarget - indCur;
      if (Math.abs(d) < 0.3) { indCur = indTarget; indRunning = false; indLast = 0; }
      else { indCur += d * (1 - Math.exp(-dt / 0.07)); }
      ind.style.transform = 'translateY(' + indCur + 'px)';
      if (indRunning) { requestAnimationFrame(indStep); }
    }
    function updateInd() {
      var navH = parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 0;
      var top = navH;
      var bottom = 0;
      if (!barHidden) {
        if (dockPos === 'bottom') { bottom = bar.offsetHeight; }
        else { top += bar.offsetHeight; }
      }
      var vh = window.innerHeight;
      var scrollable = document.documentElement.scrollHeight - vh;
      var track = vh - top - bottom - 4;
      if (scrollable <= 0 || track <= 50) { ind.classList.remove('show'); return; }
      var h = 40;
      var y = top + 2 + (track - h) * Math.min(1, Math.max(0, window.pageYOffset / scrollable));
      indTarget = y;
      if (indReduce || !ind.classList.contains('show')) {
        indCur = y;
        ind.style.transform = 'translateY(' + y + 'px)';
      }
      if (!indReduce && !indRunning) { indRunning = true; indLast = 0; requestAnimationFrame(indStep); }
      ind.classList.add('show');
      clearTimeout(indTimer);
      indTimer = setTimeout(function () { ind.classList.remove('show'); }, 700);
    }
    window.addEventListener('scroll', updateInd, { passive: true });
    window.addEventListener('scroll', function () { if (window.pageYOffset === 0) { updateStick(); } }, { passive: true });
    window.addEventListener('resize', updateInd);

    pop.addEventListener('click', function () {
      if (isPopup) { window.close(); return; }
      var w = window.open(location.href, POPUP_NAME, 'popup=yes,width=1100,height=820,resizable=yes,scrollbars=yes');
      if (w) { try { w.focus(); } catch (e) {} }
    });

    refreshStar();
  });
})();
/* DoDA-docs patch: reader hide-nav 1 */
(function () {
  'use strict';
  if (location.pathname.indexOf('/unity/') !== 0 && !(document.body && document.body.classList.contains('doc-page'))) { return; }

  function initNavToggle() {
    if (window.name === 'dodaReader') { return; }
    if (document.getElementById('doda-hide-nav')) { return; }

    var root = document.documentElement;
    var top = document.querySelector('.top');
    var menu = document.querySelector('.menu');
    if (!top) { return; }

    var targets = [top];
    if (menu && menu !== top && !top.contains(menu)) {
      targets.push(menu);
    }

    var key = 'doda-reader-nav-hidden';
    var hidden = false;
    try { hidden = localStorage.getItem(key) === '1'; } catch (e) {}

    var style = document.createElement('style');
    style.id = 'doda-nav-toggle-style';
    style.textContent =
      'html.doda-nav-hidden .doda-nav-target{display:none!important}' +
      '#doda-hide-nav{order:4;white-space:nowrap}' +
      '#doda-show-nav{position:fixed;left:14px;right:auto;top:6px;' +
      'bottom:auto;z-index:80;max-width:calc(100vw - 28px);' +
      'background:var(--panel2);color:var(--ink);' +
      'border:1px solid var(--line);border-radius:4px;' +
      'padding:3px 10px;font:inherit;font-size:13px;cursor:pointer}' +
      '#doda-show-nav:hover{border-color:var(--accent);color:var(--h1)}' +
      '#doda-show-nav:focus-visible,#doda-hide-nav:focus-visible{' +
      'outline:2px solid var(--accent);outline-offset:2px}' +
      '#doda-show-nav[hidden]{display:none!important}';
    document.head.appendChild(style);

    targets.forEach(function (node) {
      node.classList.add('doda-nav-target');
    });

    var hide = document.createElement('button');
    hide.id = 'doda-hide-nav';
    hide.type = 'button';
    hide.className = 'theme-btn';
    hide.textContent = '\u25B4 Nav';
    hide.title = 'Hide the site header and navigation';
    hide.setAttribute('aria-label', 'Hide the site header and navigation');
    hide.setAttribute('aria-expanded', 'true');

    var tools = top.querySelector('.top-tools') || top;
    tools.appendChild(hide);

    var show = document.createElement('button');
    show.id = 'doda-show-nav';
    show.type = 'button';
    show.textContent = '\u25BE Nav';
    show.title = 'Show the site header and navigation';
    show.setAttribute('aria-label', 'Show the site header and navigation');
    show.setAttribute('aria-expanded', 'false');
    show.hidden = true;
    document.body.appendChild(show);

    function refreshMeasurements() {
      var event;
      if (typeof Event === 'function') {
        event = new Event('resize');
      } else {
        event = document.createEvent('Event');
        event.initEvent('resize', false, false);
      }
      window.dispatchEvent(event);
    }

    function apply(moveFocus) {
      root.classList.toggle('doda-nav-hidden', hidden);
      show.hidden = !hidden;
      hide.setAttribute('aria-expanded', hidden ? 'false' : 'true');
      show.setAttribute('aria-expanded', hidden ? 'false' : 'true');
      refreshMeasurements();
      requestAnimationFrame(function () {
        refreshMeasurements();
        if (moveFocus) {
          var button = hidden ? show : hide;
          try { button.focus({ preventScroll: true }); }
          catch (e) { button.focus(); }
        }
      });
    }

    function saveAndApply(value) {
      hidden = value;
      try { localStorage.setItem(key, hidden ? '1' : '0'); } catch (e) {}
      apply(true);
    }

    hide.addEventListener('click', function () { saveAndApply(true); });
    show.addEventListener('click', function () { saveAndApply(false); });
    apply(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavToggle);
  } else {
    initNavToggle();
  }
})();

/* doda-api-search 1 */
(function () {
  'use strict';
  var SECT = location.pathname.indexOf('/unity/ScriptReference/') === 0 ? 'ScriptReference' : (location.pathname.indexOf('/unity/Manual/') === 0 ? 'Manual' : '');
  if (!SECT) { return; }
  var input = document.getElementById('api-search-input');
  var box = document.getElementById('api-search-results');
  if (!input || !box) { return; }
  var pages = null, loading = false, active = -1, shown = [];
  function hrefFor(id) { return '/unity/' + SECT + '/' + id.split('/').map(encodeURIComponent).join('/') + '.html'; }
  function load(cb) {
    if (pages) { cb(); return; }
    if (loading) { return; }
    loading = true;
    box.hidden = false; box.textContent = 'Loading search index...';
    fetch('/en/' + SECT + '/docdata/index.js').then(function (r) { return r.text(); }).then(function (t) {
      var pm = /(^|[;\s])(var\s+)?pages\s*=/.exec(t);
      var a = pm ? pm.index : -1, eq = pm ? pm.index + pm[0].length - 1 : -1;
      var bm = (eq >= 0) ? /(^|[;\s])(var\s+)?info\s*=\s*\[\[/.exec(t.substring(eq + 1)) : null;
      var b = bm ? eq + 1 + bm.index + bm[1].length : -1;
      if (a < 0 || b <= a) { throw new Error('index format'); }
      var chunk = t.substring(eq + 1, b).trim().replace(/;$/, '');
      var arr;
      try { arr = JSON.parse(chunk); } catch (e) { arr = (new Function('return ' + chunk))(); }
      pages = arr.map(function (p) { return { id: p[0], title: p[1], low: String(p[1]).toLowerCase() }; });
      loading = false; cb();
    }).catch(function () { loading = false; box.hidden = false; box.textContent = 'Search index failed to load.'; });
  }
  function setActive(i) {
    var links = box.querySelectorAll('a');
    if (!links.length) { active = -1; return; }
    if (i < 0) { i = links.length - 1; }
    if (i >= links.length) { i = 0; }
    if (active >= 0 && links[active]) { links[active].classList.remove('on'); }
    active = i; links[i].classList.add('on');
    links[i].scrollIntoView({ block: 'nearest' });
  }
  function render() {
    var q = input.value.trim().toLowerCase();
    box.textContent = ''; active = -1; shown = [];
    if (!q) { box.hidden = true; return; }
    var terms = q.split(/\s+/), out = [];
    for (var i = 0; i < pages.length; i++) {
      var p = pages[i], ok = true;
      for (var k = 0; k < terms.length; k++) { if (p.low.indexOf(terms[k]) < 0) { ok = false; break; } }
      if (!ok) { continue; }
      var sc = p.low === q ? 0 : (p.low.indexOf(q) === 0 ? 1 : (p.low.indexOf('.' + q) >= 0 ? 2 : 3));
      out.push({ p: p, s: sc });
    }
    out.sort(function (x, y) { return (x.s - y.s) || (x.p.title.length - y.p.title.length) || (x.p.title < y.p.title ? -1 : 1); });
    shown = out.slice(0, 40);
    box.hidden = false;
    if (!shown.length) { var none = document.createElement('div'); none.className = 'api-note'; none.textContent = 'No matches.'; box.appendChild(none); return; }
    shown.forEach(function (r) {
      var a = document.createElement('a');
      a.href = hrefFor(r.p.id);
      a.appendChild(document.createTextNode(r.p.title));
      var id = document.createElement('span'); id.className = 'api-id'; id.textContent = r.p.id;
      a.appendChild(id); box.appendChild(a);
    });
    if (out.length > shown.length) { var more = document.createElement('div'); more.className = 'api-note'; more.textContent = 'Showing ' + shown.length + ' of ' + out.length + ' matches. Keep typing to narrow.'; box.appendChild(more); }
  }
  input.addEventListener('input', function () { load(render); });
  input.addEventListener('focus', function () { if (input.value.trim()) { load(render); } });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') { var links = box.querySelectorAll('a'); var t = links[active >= 0 ? active : 0]; if (t) { e.preventDefault(); location.href = t.getAttribute('href'); } }
    else if (e.key === 'Escape') { box.hidden = true; input.blur(); }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.api-search')) { box.hidden = true; } });
})();
