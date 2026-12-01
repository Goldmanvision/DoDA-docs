/* DoDA generated: hotkeys.js v2.1 - keyboard shortcuts for the Reader toolbar. Config file: ../config/hotkeys.json (JSON with comments). */
(function () {
  'use strict';
  var script = document.currentScript;
  var SRC = (script && script.src) ? script.src : (location.origin + '/DoDA-docs/assets/hotkeys.js');
  var CONFIG_URL = new URL('../config/hotkeys.json', SRC).href;
  var LS_ON = 'doda-hotkeys-on-v1';
  var DEFAULTS = {
    enabled: true, toggleKey: 'Backquote', helpKey: 'Slash', reloadKey: 'Backslash',
    numpadAliases: true, showBadges: true, allowRepeat: false, controls: 'header', pillPosition: 'bottom-left',
    toolbars: ['.reader-bar', '.viewer-bar'],
    toolbarOrder: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal'],
    submenuOrder: ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'], persistentSubmenu: '.ra-panel',
    sliderDownKeys: ['ArrowLeft', 'BracketLeft'], sliderUpKeys: ['ArrowRight', 'BracketRight']
  };
  var MODIFIER_CODES = /^(Shift|Control|Alt|Meta)(Left|Right)$|^(CapsLock|NumLock|ScrollLock|ContextMenu|Escape)$/;
  var SHIFT_MARK = '\u21E7';
  var cfg = clone(DEFAULTS), rawText = '', status = 'Using built-in defaults.', dirty = false;
  var enabled = true, capture = null, fileHandle = null, panel = null, toast = null, lastRange = null;
  var ctlEls = [], toggleBtn = null, ctlSig = '', paintTimer = null, flashTimer = null;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function stripJsonc(t) {
    var out = '', i = 0, n = t.length, inStr = false;
    while (i < n) {
      var c = t.charAt(i), d = t.charAt(i + 1);
      if (inStr) {
        out += c;
        if (c === '\\') { out += d; i += 2; continue; }
        if (c === '"') { inStr = false; }
        i++; continue;
      }
      if (c === '"') { inStr = true; out += c; i++; continue; }
      if (c === '/' && d === '/') { while (i < n && t.charAt(i) !== '\n') { i++; } continue; }
      if (c === '/' && d === '*') {
        i += 2;
        while (i < n && !(t.charAt(i) === '*' && t.charAt(i + 1) === '/')) { i++; }
        i += 2; continue;
      }
      out += c; i++;
    }
    return out.replace(/,(\s*[}\]])/g, '$1');
  }

  function dupCheck(list, where) {
    var seen = {};
    for (var i = 0; i < list.length; i++) {
      if (seen[list[i]]) { throw new Error('the key ' + list[i] + ' is assigned more than once' + where); }
      seen[list[i]] = true;
    }
  }
  function parseConfig(text) {
    var obj = JSON.parse(stripJsonc(text));
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) { throw new Error('the file must contain one JSON object'); }
    var c = clone(DEFAULTS);
    ['toggleKey', 'helpKey', 'reloadKey', 'pillPosition', 'controls', 'persistentSubmenu'].forEach(function (k) {
      if (obj[k] !== undefined) {
        if (typeof obj[k] !== 'string') { throw new Error(k + ' must be a text value'); }
        c[k] = obj[k];
      }
    });
    if (['header', 'corner', 'hidden'].indexOf(c.controls) < 0) { throw new Error('controls must be header, corner or hidden'); }
    ['enabled', 'numpadAliases', 'showBadges', 'allowRepeat'].forEach(function (k) {
      if (obj[k] !== undefined) {
        if (typeof obj[k] !== 'boolean') { throw new Error(k + ' must be true or false'); }
        c[k] = obj[k];
      }
    });
    ['toolbarOrder', 'toolbars', 'submenuOrder', 'sliderDownKeys', 'sliderUpKeys'].forEach(function (k) {
      if (obj[k] !== undefined) {
        if (!Array.isArray(obj[k]) || !obj[k].every(function (s) { return typeof s === 'string'; })) { throw new Error(k + ' must be a list of text values'); }
        c[k] = obj[k].slice();
      }
    });
    var nonEmpty = function (s) { return s !== ''; };
    dupCheck([c.toggleKey, c.helpKey, c.reloadKey].concat(c.toolbarOrder.filter(nonEmpty), c.sliderDownKeys, c.sliderUpKeys), '');
    dupCheck(c.submenuOrder.filter(nonEmpty), ' in submenuOrder');
    return c;
  }

  function aliasOf(code) {
    var m = /^Digit(\d)$/.exec(code);
    if (m) { return 'Numpad' + m[1]; }
    if (code === 'Minus') { return 'NumpadSubtract'; }
    return null;
  }
  function slotFor(code) {
    for (var i = 0; i < cfg.toolbarOrder.length; i++) {
      var k = cfg.toolbarOrder[i];
      if (k && (k === code || (cfg.numpadAliases && aliasOf(k) === code))) { return i; }
    }
    return -1;
  }
  function submenuSlot(code) {
    for (var i = 0; i < cfg.submenuOrder.length; i++) { if (cfg.submenuOrder[i] && cfg.submenuOrder[i] === code) { return i; } }
    return -1;
  }
  function label(code) {
    var m = /^(Digit|Numpad)(\d)$/.exec(code);
    if (m) { return m[2]; }
    var map = { Minus: '-', Equal: '=', Backquote: '`', Slash: '/', Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', BracketLeft: '[', BracketRight: ']' };
    if (map[code]) { return map[code]; }
    return code.replace(/^Key/, '').replace(/^Arrow/, '');
  }

  function formatList(list) { return '[' + list.map(function (s) { return '"' + s + '"'; }).join(', ') + ']'; }
  function setField(text, name, valueText) {
    var re = new RegExp('("' + name + '"\\s*:\\s*)(\\[[^\\]]*\\]|"[^"]*"|true|false)');
    if (re.test(text)) { return text.replace(re, function (m, a) { return a + valueText; }); }
    return text.replace('{', '{\n  "' + name + '": ' + valueText + ',');
  }
  function rewriteText(text, c) {
    var t = setField(text, 'toolbarOrder', formatList(c.toolbarOrder));
    t = setField(t, 'submenuOrder', formatList(c.submenuOrder));
    t = setField(t, 'toggleKey', '"' + c.toggleKey + '"');
    t = setField(t, 'helpKey', '"' + c.helpKey + '"');
    t = setField(t, 'reloadKey', '"' + c.reloadKey + '"');
    return t;
  }

  function isTyping(el) {
    if (!el || !el.tagName) { return false; }
    if (el.isContentEditable) { return true; }
    var tag = el.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT') { return true; }
    if (tag === 'INPUT') {
      var t = (el.type || 'text').toLowerCase();
      return !(t === 'range' || t === 'checkbox' || t === 'radio' || t === 'button' || t === 'submit');
    }
    return false;
  }
  function consume(e) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  function visible(el) { return !!(el && !el.hidden && (el.offsetWidth || el.offsetHeight || (el.getClientRects && el.getClientRects().length))); }

  function toolbarButtons(any) {
    var shown = toolbarPass(true);
    return (shown.length || !any) ? shown : toolbarPass(false);
  }
  function toolbarPass(requireVisible) {
    for (var s = 0; s < cfg.toolbars.length; s++) {
      var bars = document.querySelectorAll(cfg.toolbars[s]);
      for (var b = 0; b < bars.length; b++) {
        if (requireVisible && !visible(bars[b])) { continue; }
        var list = [];
        for (var i = 0; i < bars[b].children.length; i++) {
          var el = bars[b].children[i];
          if (el.tagName === 'BUTTON' && !el.hidden) { list.push(el); }
        }
        if (list.length) { return list; }
      }
    }
    return [];
  }
  function openSubmenu() {
    var sels = ['.ra-panel', '.rb-pop', '.reader-marks'];
    for (var s = 0; s < sels.length; s++) {
      var list = document.querySelectorAll(sels[s]);
      for (var i = 0; i < list.length; i++) { if (visible(list[i])) { return list[i]; } }
    }
    return null;
  }
  function allMenuButtons(menu) {
    var out = [], all = menu.querySelectorAll('button');
    for (var i = 0; i < all.length; i++) { if (!all[i].hidden) { out.push(all[i]); } }
    return out;
  }
  function submenuTarget() {
    var menu = openSubmenu();
    if (menu) { var vis = submenuButtons(menu); menu.__hkButtons = vis; return { menu: menu, buttons: vis }; }
    if (cfg.persistentSubmenu) {
      var pm = document.querySelector(cfg.persistentSubmenu);
      if (pm) {
        var cached = (pm.__hkButtons || []).filter(function (x) { return x.isConnected; });
        return { menu: pm, buttons: cached.length ? cached : allMenuButtons(pm) };
      }
    }
    return null;
  }
  function submenuButtons(menu) {
    var out = [], all = menu.querySelectorAll('button');
    for (var i = 0; i < all.length; i++) { if (visible(all[i])) { out.push(all[i]); } }
    return out;
  }

  function trackRange(e) { var t = e.target; if (t && t.tagName === 'INPUT' && t.type === 'range') { lastRange = t; } }
  function activeSlider() {
    var sel = cfg.toolbars.map(function (s) { return s + ' input[type=range]'; }).join(',');
    var all = document.querySelectorAll(sel), cand = [];
    for (var i = 0; i < all.length; i++) { if (visible(all[i])) { cand.push(all[i]); } }
    if (!cand.length) { return null; }
    return (lastRange && cand.indexOf(lastRange) >= 0) ? lastRange : cand[0];
  }
  function stepSlider(s, dir) {
    var step = parseFloat(s.step) || 1;
    var min = isNaN(parseFloat(s.min)) ? 0 : parseFloat(s.min);
    var max = isNaN(parseFloat(s.max)) ? 100 : parseFloat(s.max);
    var v = Math.min(max, Math.max(min, (parseFloat(s.value) || 0) + dir * step));
    if (String(v) === String(s.value)) { return false; }
    s.value = String(v);
    s.dispatchEvent(new Event('input', { bubbles: true }));
    s.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }

  function paintBadges() {
    var old = document.querySelectorAll('[data-hk]');
    for (var i = 0; i < old.length; i++) { old[i].removeAttribute('data-hk'); }
    if (!enabled || !cfg.showBadges) { return; }
    var btns = toolbarButtons();
    for (var j = 0; j < btns.length && j < cfg.toolbarOrder.length; j++) {
      if (cfg.toolbarOrder[j]) { btns[j].setAttribute('data-hk', label(cfg.toolbarOrder[j])); }
    }
    var menu = openSubmenu();
    if (menu) {
      var sb = submenuButtons(menu);
      for (var k = 0; k < sb.length && k < cfg.submenuOrder.length; k++) {
        if (cfg.submenuOrder[k]) { sb[k].setAttribute('data-hk', SHIFT_MARK + label(cfg.submenuOrder[k])); }
      }
    }
  }
  function schedulePaint() { clearTimeout(paintTimer); paintTimer = setTimeout(function () { paintBadges(); }, 40); }

  function setEnabled(on, silent) {
    enabled = !!on;
    try { localStorage.setItem(LS_ON, enabled ? '1' : '0'); } catch (err) {}
    if (toggleBtn) {
      toggleBtn.textContent = 'Hotkeys: ' + (enabled ? 'On' : 'Off');
      toggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    }
    paintBadges();
    if (!silent) { flashStatus('Hotkeys ' + (enabled ? 'on' : 'off') + '.'); }
  }

  function flashStatus(msg) {
    status = msg;
    var el = document.getElementById('doda-hk-msg');
    if (el) { el.textContent = msg; }
    if (!toast) { toast = document.createElement('div'); toast.id = 'doda-hk-toast'; document.body.appendChild(toast); }
    toast.textContent = msg; toast.hidden = false;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(function () { toast.hidden = true; }, 2400);
  }

  function mountControls() {
    var host = cfg.controls === 'header' ? document.querySelector('header.top') : null;
    var mode = cfg.controls === 'hidden' ? 'hidden' : (host ? 'header' : 'corner');
    var sig = mode + '|' + cfg.pillPosition;
    if (sig === ctlSig && ctlEls.length) { return; }
    ctlSig = sig;
    ctlEls.forEach(function (n) { if (n.parentNode) { n.parentNode.removeChild(n); } });
    ctlEls = []; toggleBtn = null;
    if (mode === 'hidden') { return; }
    var cls = mode === 'header' ? 'theme-btn hk-top' : 'hk-b';
    var tb = el('button', cls, 'Hotkeys: On'); tb.type = 'button'; tb.title = 'Turn hotkeys on or off'; tb.id = 'hotkeys-toggle';
    tb.addEventListener('click', function () { setEnabled(!enabled); });
    var kb = el('button', cls, 'Keys'); kb.type = 'button'; kb.title = 'Show or change the hotkeys'; kb.id = 'hotkeys-keys';
    kb.addEventListener('click', togglePanel);
    toggleBtn = tb;
    if (mode === 'header') { host.appendChild(tb); host.appendChild(kb); ctlEls = [tb, kb]; }
    else {
      var pill = el('div', 'hk-pill'); pill.setAttribute('data-pos', cfg.pillPosition);
      pill.appendChild(tb); pill.appendChild(kb); document.body.appendChild(pill); ctlEls = [pill];
    }
    setEnabled(enabled, true);
  }

  function loadConfig(manual) {
    return fetch(CONFIG_URL + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) {
      if (!r.ok) { throw new Error('HTTP ' + r.status); }
      return r.text();
    }).then(function (text) {
      var c = parseConfig(text);
      var first = !rawText;
      cfg = c; rawText = text; dirty = false;
      if (first && localStorage.getItem(LS_ON) === null) { enabled = cfg.enabled; }
      mountControls(); setEnabled(enabled, true); paintBadges(); renderPanel();
      if (manual) { flashStatus('Hotkeys reloaded from the file.'); } else { status = 'Loaded hotkeys.json.'; }
    }).catch(function (err) {
      flashStatus('Hotkeys file not applied: ' + err.message + (rawText ? ' Keeping the last good keys.' : ' Using defaults.'));
    });
  }

  function onKey(e) {
    if (capture) {
      if (/^(Shift|Control|Alt|Meta)(Left|Right)$/.test(e.code)) { return; }
      consume(e);
      if (e.code === 'Escape') { capture = null; flashStatus('Cancelled.'); renderPanel(); return; }
      if (MODIFIER_CODES.test(e.code)) { flashStatus('That key cannot be used.'); return; }
      var target = capture; capture = null;
      assignKey(target, e.code);
      return;
    }
    if (e.ctrlKey || e.altKey || e.metaKey) { return; }
    if (panel && !panel.hidden && e.code === 'Escape') { consume(e); closePanel(); return; }
    if (isTyping(e.target)) { return; }
    var code = e.code;
    if (!e.shiftKey && code === cfg.toggleKey) { consume(e); if (!e.repeat) { setEnabled(!enabled); } return; }
    if (!enabled) { return; }
    if (e.shiftKey) {
      var si = submenuSlot(code);
      if (si < 0) { return; }
      consume(e);
      if (e.repeat) { return; }
      var menu = openSubmenu();
      
      var tgt = submenuTarget(); if (!tgt) { flashStatus('No menu is open.'); return; } var sb = tgt.buttons, sbtn = sb[si];
      if (!sbtn) { flashStatus('No button ' + (si + 1) + ' in the open menu.'); return; }
      if (sbtn.disabled) { flashStatus('That button is not available right now.'); return; }
      sbtn.click(); return;
    }
    if (code === cfg.helpKey) { consume(e); if (!e.repeat) { togglePanel(); } return; }
    if (code === cfg.reloadKey) { consume(e); if (!e.repeat) { loadConfig(true); } return; }
    var dir = cfg.sliderDownKeys.indexOf(code) >= 0 ? -1 : (cfg.sliderUpKeys.indexOf(code) >= 0 ? 1 : 0);
    if (dir !== 0) {
      var sl = activeSlider();
      if (sl) { consume(e); stepSlider(sl, dir); }
      return;
    }
    var idx = slotFor(code);
    if (idx < 0) { return; }
    consume(e);
    if (e.repeat && !cfg.allowRepeat) { return; }
    var btns = toolbarButtons();
    if (!btns.length) { btns = toolbarButtons(true); }
    var b = btns[idx];
    var rtab = document.querySelector('.reader-tab');
    if (b && rtab && !rtab.hidden && b.title === 'Hide the toolbar') { b = rtab; }
    if (!b) { flashStatus('No toolbar button in slot ' + (idx + 1) + ' on this page.'); return; }
    if (b.disabled) { flashStatus('That button is not available right now.'); return; }
    b.click();
    b.classList.add('hk-flash');
    setTimeout(function () { b.classList.remove('hk-flash'); }, 160);
  }

  function assignKey(target, code) {
    var names = { toggle: 'toggleKey', help: 'helpKey', reload: 'reloadKey' };
    var cur, pool;
    if (target.kind === 'sub') { cur = cfg.submenuOrder[target.index]; pool = cfg.submenuOrder; }
    else {
      cur = target.kind === 'slot' ? cfg.toolbarOrder[target.index] : cfg[names[target.kind]];
      pool = [cfg.toggleKey, cfg.helpKey, cfg.reloadKey].concat(cfg.toolbarOrder, cfg.sliderDownKeys, cfg.sliderUpKeys);
    }
    if (code !== cur && pool.indexOf(code) >= 0) { flashStatus(label(code) + ' is already used. Clear or change that one first.'); renderPanel(); return; }
    if (target.kind === 'sub') {
      while (cfg.submenuOrder.length <= target.index) { cfg.submenuOrder.push(''); }
      cfg.submenuOrder[target.index] = code;
    } else if (target.kind === 'slot') {
      while (cfg.toolbarOrder.length <= target.index) { cfg.toolbarOrder.push(''); }
      cfg.toolbarOrder[target.index] = code;
    } else { cfg[names[target.kind]] = code; }
    dirty = true; paintBadges(); renderPanel();
    flashStatus('Set to ' + label(code) + '. Choose Save to keep it in the file.');
  }
  function clearSlot(kind, i) {
    if (kind === 'sub') { cfg.submenuOrder[i] = ''; } else { cfg.toolbarOrder[i] = ''; }
    dirty = true; paintBadges(); renderPanel();
  }

  function download(text) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.download = 'hotkeys.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }
  function saveConfig() {
    var text;
    try { text = rewriteText(rawText || JSON.stringify(DEFAULTS, null, 2), cfg); parseConfig(text); } catch (err) { flashStatus('Could not build the file: ' + err.message); return; }
    var go = function () {
      return fileHandle.createWritable().then(function (w) { return w.write(text).then(function () { return w.close(); }); }).then(function () {
        dirty = false; rawText = text; flashStatus('Saved to ' + fileHandle.name + '.'); renderPanel();
      });
    };
    if (!window.showOpenFilePicker) { download(text); flashStatus('Downloaded hotkeys.json. Copy it over config\\hotkeys.json.'); return; }
    var pick = fileHandle ? Promise.resolve(fileHandle) : window.showOpenFilePicker({ multiple: false, types: [{ description: 'hotkeys.json', accept: { 'application/json': ['.json'] } }] }).then(function (h) { return h[0]; });
    pick.then(function (h) {
      if (h.name.toLowerCase() !== 'hotkeys.json') { throw new Error('please choose config\\hotkeys.json'); }
      fileHandle = h;
      return h.requestPermission ? h.requestPermission({ mode: 'readwrite' }) : 'granted';
    }).then(function (perm) {
      if (perm !== 'granted') { throw new Error('write permission was not granted'); }
      return go();
    }).catch(function (err) {
      if (err && err.name === 'AbortError') { flashStatus('Save cancelled.'); return; }
      download(text);
      flashStatus('Could not write the file (' + (err && err.message ? err.message : err) + '). Downloaded a copy instead.');
    });
  }

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) { n.className = cls; } if (text !== undefined) { n.textContent = text; } return n; }
  function mkBtn(text, fn, title) { var b = el('button', 'hk-b', text); b.type = 'button'; if (title) { b.title = title; } b.addEventListener('click', fn); return b; }
  function keyCell(code) { return el('td', 'hk-k', code ? label(code) + '  (' + code + ')' : '(none)'); }

  function renderPanel() {
    if (!panel) { return; }
    var body = panel.querySelector('.hk-body');
    body.textContent = '';
    var t = el('table', 'hk-t');
    var head = el('tr'); ['Slot', 'Button', 'Key', ''].forEach(function (h) { head.appendChild(el('th', '', h)); }); t.appendChild(head);
    var btns = toolbarButtons();
    var rows = Math.max(btns.length, cfg.toolbarOrder.length);
    for (var i = 0; i < rows; i++) {
      (function (i) {
        var b = btns[i], code = cfg.toolbarOrder[i] || '';
        var tr = el('tr');
        tr.appendChild(el('td', '', String(i + 1)));
        tr.appendChild(el('td', '', b ? ((b.textContent || '').trim() + '  ' + (b.title || '')) : '(no button on this page)'));
        tr.appendChild(keyCell(code));
        var td = el('td');
        td.appendChild(mkBtn('Set', function () { capture = { kind: 'slot', index: i }; flashStatus('Press the new key for slot ' + (i + 1) + '. Esc cancels.'); }));
        td.appendChild(mkBtn('Clear', function () { clearSlot('slot', i); }));
        tr.appendChild(td); t.appendChild(tr);
      })(i);
    }
    var sh = el('tr', 'hk-g'); var shc = el('td', '', 'Open menu: hold Shift and press the key for its Nth button'); shc.colSpan = 4; sh.appendChild(shc); t.appendChild(sh);
    for (var s = 0; s < Math.max(5, cfg.submenuOrder.length); s++) {
      (function (s) {
        var tr = el('tr');
        tr.appendChild(el('td', '', SHIFT_MARK + (s + 1))); tr.appendChild(el('td', '', 'Button ' + (s + 1) + ' of the open menu'));
        tr.appendChild(keyCell(cfg.submenuOrder[s] || ''));
        var td = el('td');
        td.appendChild(mkBtn('Set', function () { capture = { kind: 'sub', index: s }; flashStatus('Press the key for menu button ' + (s + 1) + '. Esc cancels.'); }));
        td.appendChild(mkBtn('Clear', function () { clearSlot('sub', s); }));
        tr.appendChild(td); t.appendChild(tr);
      })(s);
    }
    [['toggle', 'Hotkeys on/off', cfg.toggleKey], ['help', 'Show this panel', cfg.helpKey], ['reload', 'Reload the file', cfg.reloadKey]].forEach(function (g) {
      var tr = el('tr', 'hk-g');
      tr.appendChild(el('td', '', '')); tr.appendChild(el('td', '', g[1]));
      tr.appendChild(keyCell(g[2]));
      var td = el('td'); td.appendChild(mkBtn('Set', function () { capture = { kind: g[0] }; flashStatus('Press the new key. Esc cancels.'); }));
      tr.appendChild(td); t.appendChild(tr);
    });
    body.appendChild(t);
    var lbl = function (a) { return a.map(label).join('  '); };
    body.appendChild(el('p', 'hk-note', 'Open slider: lower with ' + lbl(cfg.sliderDownKeys) + ', raise with ' + lbl(cfg.sliderUpKeys) + ' (change in the file).'));
    var msg = el('p', 'hk-msg', status); msg.id = 'doda-hk-msg'; body.appendChild(msg);
    panel.querySelector('.hk-dirty').textContent = dirty ? 'Unsaved changes' : '';
  }
  function buildPanel() {
    panel = el('div', 'hk-panel'); panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Hotkeys');
    var h = el('div', 'hk-head'); h.appendChild(el('strong', '', 'Hotkeys')); h.appendChild(el('span', 'hk-dirty', ''));
    h.appendChild(mkBtn('Close', closePanel)); panel.appendChild(h);
    panel.appendChild(el('div', 'hk-body'));
    var f = el('div', 'hk-foot');
    f.appendChild(mkBtn('Save to file', saveConfig, 'Write config\\hotkeys.json (Edge asks once)'));
    f.appendChild(mkBtn('Reload from file', function () { loadConfig(true); }));
    f.appendChild(mkBtn('Download copy', function () { try { download(rewriteText(rawText || JSON.stringify(DEFAULTS, null, 2), cfg)); } catch (err) { flashStatus(err.message); } }));
    panel.appendChild(f);
    document.body.appendChild(panel);
  }
  function togglePanel() { if (!panel) { return; } if (panel.hidden) { panel.hidden = false; renderPanel(); } else { closePanel(); } }
  function closePanel() { if (panel) { panel.hidden = true; } capture = null; }

  function addStyle() {
    var css = 'button[data-hk]{position:relative}' +
      'button[data-hk]::after{content:attr(data-hk);position:absolute;right:3px;top:1px;font:700 9px/1 monospace;opacity:.8;pointer-events:none}' +
      '.hk-flash{outline:2px solid currentColor;outline-offset:-2px}' +
      '.hk-top{margin-left:6px}' +
      '.hk-pill{position:fixed;z-index:99998;display:flex;gap:4px;opacity:.7;font:12px sans-serif}.hk-pill:hover{opacity:1}' +
      '.hk-pill[data-pos="bottom-left"]{left:6px;bottom:52px}.hk-pill[data-pos="bottom-right"]{right:6px;bottom:52px}.hk-pill[data-pos="top-right"]{right:6px;top:52px}.hk-pill[data-pos="top-left"]{left:6px;top:52px}' +
      '.hk-b{font:inherit;padding:2px 7px;cursor:pointer}' +
      '#doda-hk-toast{position:fixed;z-index:99999;right:8px;top:52px;padding:4px 9px;background:#000d;color:#fff;border-radius:3px;font:12px sans-serif;max-width:60vw}' +
      '.hk-panel{position:fixed;z-index:99999;left:50%;top:10%;transform:translateX(-50%);max-width:92vw;max-height:80vh;overflow:auto;padding:10px;background:#fff;color:#111;border:2px solid #444;border-radius:6px;font:13px sans-serif}' +
      '.hk-head,.hk-foot{display:flex;gap:8px;align-items:center;margin:4px 0}.hk-head strong{flex:1}.hk-dirty{color:#a00}' +
      '.hk-t{border-collapse:collapse}.hk-t td,.hk-t th{padding:3px 8px;border-bottom:1px solid #ccc;text-align:left}.hk-k{font-family:monospace}.hk-g td{background:#f2f2f2}.hk-msg,.hk-note{margin:8px 0 0}';
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  }

  function init() {
    addStyle();
    try { var v = localStorage.getItem(LS_ON); if (v !== null) { enabled = v === '1'; } } catch (err) {}
    buildPanel(); mountControls();
    document.addEventListener('pointerdown', trackRange, true);
    document.addEventListener('focusin', trackRange, true);
    document.addEventListener('input', trackRange, true);
    if (window.MutationObserver) { new MutationObserver(schedulePaint).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] }); }
    loadConfig(false).then(function () {
      var tries = 0, last = -1;
      var timer = setInterval(function () {
        var n = toolbarButtons().length;
        if (n !== last) { last = n; paintBadges(); renderPanel(); }
        mountControls();
        if (++tries > 40) { clearInterval(timer); }
      }, 250);
    });
    window.addEventListener('focus', function () { if (!dirty) { loadConfig(false); } });
  }

  window.addEventListener('keydown', onKey, true);
  if (window.__DODA_HK_EXPOSE) {
    window.__DODA_HK_EXPOSE({ stripJsonc: stripJsonc, parseConfig: parseConfig, rewriteText: rewriteText, slotFor: slotFor, submenuSlot: submenuSlot, label: label,
      stepSlider: stepSlider, onKey: onKey, setCfg: function (c) { cfg = c; enabled = true; }, getCfg: function () { return cfg; } });
  } else if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
