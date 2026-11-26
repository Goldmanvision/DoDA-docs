(function () {
  var p = decodeURIComponent(location.pathname);
  if (p.indexOf('/en/ScriptReference/') !== 0 || !/\.html$/i.test(p)) { return; }
  var VERSION = '6000.3';
  function init() {
    if (document.getElementById('doda-px-copy')) { return; }
    var page = p.replace(/^\/en\/ScriptReference\//, '').replace(/\.html$/i, '');
    var b = document.createElement('button');
    b.id = 'doda-px-copy';
    b.type = 'button';
    b.textContent = '\u2197 Copy for Perplexity';
    b.title = 'Copy a Perplexity-ready block: Unity 6000.3 Scripting API page link and section';
    b.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483647;padding:6px 10px;background:#1f2937;color:#fff;border:1px solid #6b7280;border-radius:4px;font:13px sans-serif;cursor:pointer;';
    var timer = null;
    function flash(msg) {
      b.textContent = msg;
      if (timer) { clearTimeout(timer); }
      timer = setTimeout(function () { b.textContent = '\u2197 Copy for Perplexity'; }, 1600);
    }
    function fallback(text) {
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
    }
    function copy(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(text); });
      }
      return Promise.resolve(fallback(text));
    }
    function usable(h) {
      if (h.getClientRects().length === 0) { return false; }
      if (h.closest && h.closest('.hide, .suggest-success, .suggest-failed, .sidebar-menu, .toc')) { return false; }
      return true;
    }
    function currentHeading() {
      var hs = document.querySelectorAll('h2, h3, h4');
      var cur = null;
      for (var i = 0; i < hs.length; i++) {
        if (!usable(hs[i])) { continue; }
        if (hs[i].getBoundingClientRect().top <= 140) { cur = hs[i]; } else { break; }
      }
      return cur;
    }
    b.addEventListener('click', function () {
      var h1 = document.querySelector('h1');
      var title = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : document.title;
      var h = currentHeading();
      var heading = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
      var anchor = (h && h.id) ? ('#' + encodeURIComponent(h.id)) : '';
      var url = 'https://docs.unity3d.com/' + VERSION + '/Documentation/ScriptReference/' + page.split('/').map(encodeURIComponent).join('/') + '.html';
      var lines = [
        'Unity documentation reference (Unity ' + VERSION + ').',
        'Page: ' + title,
        'Section: ' + (heading || '(top of page)'),
        'Online URL: ' + url + anchor,
        'Note: this Scripting API page is not in the project files; use the online URL.',
        '',
        'My request: '
      ];
      copy(lines.join('\n')).then(function (ok) { flash(ok ? '\u2713 Copied' : '! Copy failed'); });
    });
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
