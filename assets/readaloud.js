/* DoDA-docs asset: readaloud.js (read aloud controls for the reader toolbar, icon version) */
(function () {
  var KEY_RATE = 'doda-readaloud-rate';
  var RATES = [1, 1.25, 1.5, 2, 0.75];
  var ICON_PREV = '\u25C0\uFE0E\u25C0\uFE0E';
  var ICON_NEXT = '\u25B6\uFE0E\u25B6\uFE0E';
  var ICON_PLAY = '\u25B6\uFE0E';
  var ICON_PAUSE = '\u275A\u275A';
  var ICON_STOP = '\u25A0';
  var BLOCK_SEL = 'h1,h2,h3,h4,p,li,td,th,pre,blockquote';
  var SKIP_SEL = '.reader-bar,.reader-marks,details.toc-top,footer,.breadcrumbs,.nextprev,.crumb,.ticket-form,[hidden]';
  var NESTED_SEL = 'ul,ol,p,pre,blockquote,table';
  var supported = !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
  var hasHighlight = !!(window.CSS && window.CSS.highlights && window.Highlight);

  var KEY_MEMO_VOICES = 'doda-readaloud-memo-voices-2';
  function memoVoicesOn() { return load(KEY_MEMO_VOICES, '0') === '1'; }
  var DEFAULT_VOICE_NAME = 'Christopher';
  function defaultNamedVoice() {
    var list = [];
    try { list = window.speechSynthesis.getVoices() || []; } catch (e) { list = []; }
    var re = new RegExp('\\b' + DEFAULT_VOICE_NAME + '\\b', 'i');
    var fallback = null;
    for (var i = 0; i < list.length; i++) {
      var nm = String(list[i].name);
      if (String(list[i].lang || '').toLowerCase().indexOf('en') !== 0 || !re.test(nm)) { continue; }
      if (/multilingual/i.test(nm)) { if (!fallback) { fallback = list[i]; } continue; }
      return list[i];
    }
    return fallback;
  }
  var KEY_VOICE_OVERRIDE = 'doda-readaloud-voice-override';
  function shortVoiceName(n) {
    return String(n).replace(/^Microsoft\s+/i, '').replace(/\s+-\s+.*$/, '').replace(/\s*\(Natural\)/i, '').replace(/\s+Online$/i, '');
  }
  function englishVoiceNames() {
    var list = [];
    try { list = window.speechSynthesis.getVoices() || []; } catch (e) { list = []; }
    var all = [], nat = [];
    for (var i = 0; i < list.length; i++) {
      var nm = String(list[i].name);
      if (String(list[i].lang || '').toLowerCase().indexOf('en') !== 0) { continue; }
      if (/multilingual/i.test(nm) || /\b(Ana|Ava|Guy)\b/.test(nm)) { continue; }
      if (all.indexOf(nm) < 0) { all.push(nm); }
      if (/natural|online/i.test(nm) && nat.indexOf(nm) < 0) { nat.push(nm); }
    }
    var r = nat.length ? nat : all;
    r.sort(function (a, b) { var x = shortVoiceName(a), y = shortVoiceName(b); return x < y ? -1 : (x > y ? 1 : 0); });
    return r;
  }
  function overrideVoice() {
    var n = load(KEY_VOICE_OVERRIDE, '');
    if (!n) { return null; }
    var list = [];
    try { list = window.speechSynthesis.getVoices() || []; } catch (e) { list = []; }
    for (var i = 0; i < list.length; i++) { if (String(list[i].name) === n) { return list[i]; } }
    return null;
  }
  var MEMO_VOICES = {
    'StoryMemo01.html': 'bureau1928',
    'StoryMemo02.html': 'navy1929',
    'StoryMemo03.html': 'cia1959',
    'StoryMemo04.html': 'cia1959',
    'StoryMemo05.html': 'cia1959',
    'StoryMemo06.html': 'cia1975',
    'StoryMemo07.html': 'cia1975',
    'StoryMemo08.html': 'darpa',
    'StoryMemo09.html': 'darpa',
    'StoryMemo10.html': 'darpastaff',
    'StoryMemo11.html': 'darpa',
    'StoryMemo12.html': 'sierraliaison',
    'StoryMemo13.html': 'darpa',
    'StoryMemo14.html': 'fbicalloway',
    'StoryMemo15.html': 'fbijordan',
    'StoryMemo16.html': 'almanac',
    'StoryMemo17.html': 'lab',
    'StoryMemo18.html': 'cia1994'
  };
  var VOICE_GROUPS = {
    bureau1928: { name: 'Roger', pitch: 1, rate: 1 },
    navy1929: { name: 'Eric', pitch: 1, rate: 1 },
    cia1959: { name: 'Christopher', pitch: 1, rate: 1 },
    cia1975: { name: 'Brian', pitch: 1, rate: 1 },
    cia1994: { name: 'Christopher', pitch: 0.85, rate: 0.9 },
    darpa: { name: 'Andrew', pitch: 1, rate: 1 },
    darpastaff: { name: 'Emma', pitch: 1, rate: 1 },
    sierraliaison: { name: 'Michelle', pitch: 1, rate: 1 },
    fbicalloway: { name: 'Steffan', pitch: 1, rate: 1 },
    fbijordan: { name: 'Eric', pitch: 1.06, rate: 1 },
    almanac: { name: 'Aria', pitch: 1, rate: 1 },
    lab: { name: 'Jenny', pitch: 1, rate: 1 }
  };
  function memoVoice() {
    if (overrideVoice()) { return null; }
    var file = String(window.location.pathname || '').split('/').pop();
    var key = MEMO_VOICES[file];
    if (!key || !VOICE_GROUPS[key] || !memoVoicesOn()) { return null; }
    var g = VOICE_GROUPS[key];
    var list = [];
    try { list = window.speechSynthesis.getVoices() || []; } catch (e) { list = []; }
    var re = new RegExp('\\b' + g.name + '\\b', 'i');
    var fallback = null;
    for (var i = 0; i < list.length; i++) {
      var v = list[i];
      if (String(v.lang || '').toLowerCase().indexOf('en') !== 0) { continue; }
      var nm = String(v.name);
      if (!re.test(nm)) { continue; }
      if (/multilingual/i.test(nm)) { if (!fallback) { fallback = v; } continue; }
      return { voice: v, pitch: g.pitch, rate: g.rate };
    }
    return fallback ? { voice: fallback, pitch: g.pitch, rate: g.rate } : null;
  }

  function store(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function load(k, d) {
    try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; }
  }
  function mk(label, title) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'rb';
    b.textContent = label;
    b.title = title;
    return b;
  }

  function collapse(raw) {
    var text = '';
    var map = [];
    var prevSpace = true;
    for (var i = 0; i < raw.length; i++) {
      var ch = raw.charAt(i);
      if (/\s/.test(ch)) {
        if (!prevSpace) { text += ' '; map.push(i); prevSpace = true; }
      } else {
        text += ch; map.push(i); prevSpace = false;
      }
    }
    if (text.length && text.charAt(text.length - 1) === ' ') { text = text.slice(0, -1); map.pop(); }
    return { text: text, map: map };
  }
  function toCollapsed(map, rawIndex) {
    if (!map.length) { return 0; }
    var lo = 0;
    var hi = map.length - 1;
    var ans = map.length - 1;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (map[mid] >= rawIndex) { ans = mid; hi = mid - 1; } else { lo = mid + 1; }
    }
    return ans;
  }
  function wordStart(text, ci) {
    if (ci < 0) { ci = 0; }
    if (ci > text.length) { ci = text.length; }
    while (ci > 0 && text.charAt(ci - 1) !== ' ') { ci--; }
    return ci;
  }
  function splitFrom(text, from) {
    var tail = text.slice(from);
    var re = /[^.!?]+[.!?]*\s*/g;
    var ends = [];
    var m;
    while ((m = re.exec(tail)) !== null) { ends.push(m.index + m[0].length); }
    if (!ends.length || ends[ends.length - 1] < tail.length) { ends.push(tail.length); }
    var out = [];
    var s = 0;
    var lastEnd = 0;
    for (var i = 0; i < ends.length; i++) {
      var e = ends[i];
      if (e - s > 280 && lastEnd > s) {
        out.push({ start: from + s, text: tail.slice(s, lastEnd) });
        s = lastEnd;
      }
      lastEnd = e;
    }
    if (lastEnd > s) { out.push({ start: from + s, text: tail.slice(s, lastEnd) }); }
    return out;
  }

  function makeBlock(el) {
    var segs = [];
    var raw = '';
    var n;
    var tw = document.createTreeWalker(el, 4, null, false);
    while ((n = tw.nextNode())) {
      var p = n.parentNode;
      if (!p || /^(script|style|noscript)$/i.test(p.nodeName)) { continue; }
      var a = p.closest ? p.closest(NESTED_SEL) : null;
      if (a && a !== el && el.contains(a)) { continue; }
      segs.push({ node: n, start: raw.length, end: raw.length + n.data.length });
      raw += n.data;
    }
    var c = collapse(raw);
    return { el: el, segs: segs, raw: raw, text: c.text, map: c.map };
  }
  function collectBlocks(main) {
    var out = [];
    var nodes = main.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.closest && n.closest(SKIP_SEL)) { continue; }
      if (n.tagName.toLowerCase() !== 'li' && n.querySelector('p,li,pre,blockquote,table,h1,h2,h3,h4')) { continue; }
      var b = makeBlock(n);
      if (b.text) { out.push(b); }
    }
    return out;
  }
  function locate(blocks, node, offset) {
    if (!node) { return null; }
    var i;
    var j;
    if (node.nodeType === 3) {
      for (i = 0; i < blocks.length; i++) {
        var segs = blocks[i].segs;
        for (j = 0; j < segs.length; j++) {
          if (segs[j].node === node) {
            var ci = toCollapsed(blocks[i].map, segs[j].start + offset);
            return { bi: i, ci: wordStart(blocks[i].text, ci) };
          }
        }
      }
    }
    var el = node.nodeType === 1 ? node : node.parentNode;
    var host = (el && el.closest) ? el.closest(BLOCK_SEL) : null;
    if (!host) { return null; }
    for (i = 0; i < blocks.length; i++) {
      if (blocks[i].el === host || host.contains(blocks[i].el)) { return { bi: i, ci: 0 }; }
    }
    return null;
  }
  function caretAt(x, y) {
    try {
      if (document.caretPositionFromPoint) {
        var p = document.caretPositionFromPoint(x, y);
        if (p && p.offsetNode) { return { node: p.offsetNode, offset: p.offset }; }
      }
      if (document.caretRangeFromPoint) {
        var r = document.caretRangeFromPoint(x, y);
        if (r) { return { node: r.startContainer, offset: r.startOffset }; }
      }
    } catch (e) {}
    return null;
  }
  function rawToPos(b, rawIdx) {
    for (var j = 0; j < b.segs.length; j++) {
      var s = b.segs[j];
      if (rawIdx >= s.start && rawIdx < s.end) { return { node: s.node, offset: rawIdx - s.start }; }
    }
    return null;
  }
  function showWord(b, ci, len) {
    if (!hasHighlight) { return; }
    try {
      var end = ci + (len > 0 ? len : 0);
      if (!(len > 0)) {
        end = b.text.indexOf(' ', ci);
        if (end < 0) { end = b.text.length; }
      }
      if (end > b.text.length) { end = b.text.length; }
      if (end <= ci) { return; }
      var a = rawToPos(b, b.map[ci]);
      var z = rawToPos(b, b.map[end - 1]);
      if (!a || !z) { return; }
      var r = document.createRange();
      r.setStart(a.node, a.offset);
      r.setEnd(z.node, z.offset + 1);
      window.CSS.highlights.set('ra-word', new window.Highlight(r));
    } catch (e) {}
  }
  function clearWord() {
    if (hasHighlight) { try { window.CSS.highlights['delete']('ra-word'); } catch (e) {} }
  }

  function init() {
    var bar = document.querySelector('.reader-bar');
    var main = document.querySelector('main');
    if (!bar || !main || bar.querySelector('.ra-btn')) { return; }
    var S = { blocks: [], bi: 0, ci: 0, state: 'idle', epoch: 0, panelOpen: false, rateIx: 0, mark: null, noScroll: false, selSig: '' };
    var saved = parseFloat(load(KEY_RATE, '1'));
    for (var q = 0; q < RATES.length; q++) { if (RATES[q] === saved) { S.rateIx = q; } }

    var btn = mk('\u266A', 'Read aloud: open or close the read aloud controls');
    btn.className = 'rb ra-btn';
    var panel = document.createElement('div');
    panel.className = 'ra-panel';
    panel.hidden = true;
    var prevB = mk(ICON_PREV, 'Skip back one passage (press again to go back further)');
    var playB = mk(ICON_PLAY, 'Play from your selection, or from the top (memo pages start at the Memo text section). Click a word while these controls are open to start there.');
    var stopB = mk(ICON_STOP, 'Stop reading');
    var nextB = mk(ICON_NEXT, 'Skip forward one passage');
    var speedB = mk(RATES[S.rateIx] + '\u00D7', 'Reading speed (click to change)');
    var isMemo = !!MEMO_VOICES[String(window.location.pathname || '').split('/').pop()];
    var voiceB = null;
    var allB = [prevB, playB, stopB, nextB, speedB];
    if (isMemo) { voiceB = mk('\u266B\uFE0E', 'Memo voices'); allB.push(voiceB); }
    var pickB = mk('\u266C', 'Voice'); allB.push(pickB);
    for (var z = 0; z < allB.length; z++) {
      allB[z].setAttribute('aria-label', allB[z].title);
      panel.appendChild(allB[z]);
    }

    function rate() { return RATES[S.rateIx]; }
    function setUi() {
      var idle = (S.state === 'idle');
      playB.textContent = S.state === 'playing' ? ICON_PAUSE : ICON_PLAY;
      playB.title = S.state === 'playing' ? 'Pause' : (S.state === 'paused' ? 'Resume' : 'Play from your selection, or from the top (memo pages start at the Memo text section). Click a word while these controls are open to start there.');
      playB.classList.toggle('on', S.state === 'playing');
      prevB.disabled = idle || !supported;
      nextB.disabled = idle || !supported;
      stopB.disabled = idle || !supported;
      playB.disabled = !supported;
      if (voiceB) {
        var mvOn = memoVoicesOn();
        voiceB.classList.toggle('on', mvOn);
        voiceB.title = 'Memo voices (key M): ' + (mvOn ? 'a different voice for each agency (click to use one voice)' : 'one voice (click to use a different voice for each agency)');
        voiceB.setAttribute('aria-label', voiceB.title);
      }
      speedB.textContent = rate() + '\u00D7';
      var ovName = load(KEY_VOICE_OVERRIDE, '');
      pickB.classList.toggle('on', !!ovName);
      pickB.title = 'Voice (key V): ' + (ovName ? shortVoiceName(ovName) + ' (click or press V for the next voice)' : 'Auto: Christopher (click or press V to choose a voice)');
      pickB.setAttribute('aria-label', pickB.title);
    }
    function placePanel() {
      var w = btn.offsetWidth || 60;
      var gap = 6;
      var total = allB.length * w + (allB.length - 1) * gap + 14;
      var left = btn.offsetLeft + (w / 2) - (total / 2);
      var maxLeft = (bar.clientWidth || total) - total;
      if (left > maxLeft) { left = maxLeft; }
      if (left < 0) { left = 0; }
      panel.style.setProperty('--ra-w', w + 'px');
      panel.style.left = left + 'px';
    }
    function pickVoice() {
      var ovv = overrideVoice(); if (ovv) { return ovv; }
      var dnv = defaultNamedVoice(); if (dnv) { return dnv; }
      var list = [];
      try { list = window.speechSynthesis.getVoices() || []; } catch (e) { list = []; }
      var lang = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
      var best = null;
      for (var i = 0; i < list.length; i++) {
        var v = list[i];
        if (String(v.lang || '').toLowerCase().indexOf(lang) !== 0) { continue; }
        if (/natural|online/i.test(String(v.name))) { return v; }
        if (!best && v['default']) { best = v; }
      }
      return best;
    }
    function clearMarks() {
      if (S.mark) { S.mark.classList.remove('ra-now'); S.mark = null; }
      clearWord();
    }
    function markBlock(b) {
      if (S.mark && S.mark !== b.el) { S.mark.classList.remove('ra-now'); }
      b.el.classList.add('ra-now');
      S.mark = b.el;
    }
    function currentBlocks() {
      if (S.state === 'idle' || !S.blocks.length) { S.blocks = collectBlocks(main); }
      return S.blocks;
    }
    function stopAll() {
      S.epoch++;
      S.state = 'idle';
      S.selSig = '';
      clearMarks();
      try { window.speechSynthesis.cancel(); window.speechSynthesis.resume(); } catch (e) {}
      setUi();
    }
    function speakChunk(ep, b, chunks, k) {
      if (ep !== S.epoch || S.state === 'idle') { return; }
      if (k >= chunks.length) { S.bi++; S.ci = 0; speakBlock(ep); return; }
      var c = chunks[k];
      S.ci = c.start;
      var u = new window.SpeechSynthesisUtterance(c.text);
      u.rate = rate();
      var mv = memoVoice();
      var v = (mv && mv.voice) ? mv.voice : pickVoice();
      if (mv && mv.voice) { u.pitch = mv.pitch; u.rate = rate() * mv.rate; }
      if (v) { u.voice = v; u.lang = v.lang; }
      u.onboundary = function (ev) {
        if (ep !== S.epoch) { return; }
        if (ev && ev.name && ev.name !== 'word') { return; }
        var i = c.start + ((ev && ev.charIndex) || 0);
        S.ci = i;
        showWord(b, i, ev && ev.charLength);
      };
      u.onend = function () {
        if (ep === S.epoch && S.state !== 'idle') { speakChunk(ep, b, chunks, k + 1); }
      };
      u.onerror = function (ev) {
        var er = ev && ev.error;
        if (ep === S.epoch && er !== 'interrupted' && er !== 'canceled') { stopAll(); }
      };
      window.speechSynthesis.speak(u);
    }
    function speakBlock(ep) {
      if (ep !== S.epoch || S.state === 'idle') { return; }
      if (S.bi >= S.blocks.length) { stopAll(); return; }
      var b = S.blocks[S.bi];
      if (S.ci >= b.text.length) { S.bi++; S.ci = 0; speakBlock(ep); return; }
      markBlock(b);
      if (!S.noScroll) {
        try { b.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
      }
      S.noScroll = false;
      speakChunk(ep, b, splitFrom(b.text, S.ci), 0);
    }
    function startAt(bi, ci, noScroll) {
      if (!supported) { return; }
      if (S.state === 'idle' || !S.blocks.length) { S.blocks = collectBlocks(main); }
      if (!S.blocks.length) { return; }
      if (bi < 0) { bi = 0; ci = 0; }
      if (bi >= S.blocks.length) { stopAll(); return; }
      S.epoch++;
      try { window.speechSynthesis.cancel(); } catch (e) {}
      S.bi = bi;
      S.ci = ci || 0;
      S.state = 'playing';
      S.noScroll = !!noScroll;
      setUi();
      var ep = S.epoch;
      setTimeout(function () { speakBlock(ep); }, 60);
    }
    function selectionStart(blocks) {
      var sel = null;
      try { sel = window.getSelection ? window.getSelection() : null; } catch (e) { sel = null; }
      if (!sel || sel.isCollapsed || !sel.rangeCount) { S.selSig = ''; return null; }
      var rg = sel.getRangeAt(0);
      if (!main.contains(rg.startContainer)) { return null; }
      var loc = locate(blocks, rg.startContainer, rg.startOffset);
      if (!loc) { return null; }
      var sig = loc.bi + ':' + loc.ci + ':' + String(sel).length;
      if (sig === S.selSig) { return null; }
      S.selSig = sig;
      return loc;
    }

    function defaultStart(blocks) {
      var h = document.getElementById('memo-text');
      if (!h) { return 0; }
      for (var i = 0; i < blocks.length; i++) { if (blocks[i].el === h) { return i; } }
      return 0;
    }

    btn.addEventListener('click', function () {
      S.panelOpen = !S.panelOpen;
      panel.hidden = !S.panelOpen;
      btn.classList.toggle('on', S.panelOpen);
      if (S.panelOpen) { placePanel(); }
    });
    window.addEventListener('resize', function () { if (S.panelOpen) { placePanel(); } });
    playB.addEventListener('click', function () {
      if (!supported) { return; }
      if (S.state === 'playing') {
        S.state = 'paused';
        try { window.speechSynthesis.pause(); } catch (e) {}
        setUi();
        return;
      }
      if (S.state === 'paused') {
        S.state = 'playing';
        try { window.speechSynthesis.resume(); } catch (e) {}
        setUi();
        return;
      }
      var blocks = currentBlocks();
      var loc = selectionStart(blocks);
      if (loc) { startAt(loc.bi, loc.ci, true); } else { startAt(defaultStart(blocks), 0, false); }
    });
    if (voiceB) { voiceB.addEventListener('click', function () { store(KEY_MEMO_VOICES, memoVoicesOn() ? '0' : '1'); setUi(); }); }
    pickB.addEventListener('click', function () {
      var names = englishVoiceNames();
      var cur = load(KEY_VOICE_OVERRIDE, '');
      var ix = names.indexOf(cur);
      var nextName = '';
      if (!cur) { nextName = names.length ? names[0] : ''; }
      else if (ix < 0 || ix + 1 >= names.length) { nextName = ''; }
      else { nextName = names[ix + 1]; }
      store(KEY_VOICE_OVERRIDE, nextName);
      setUi();
      if (S.state === 'playing') { startAt(S.bi, S.ci, true); }
    });
    stopB.addEventListener('click', function () { stopAll(); });
    nextB.addEventListener('click', function () {
      if (S.state === 'idle') { return; }
      try { window.speechSynthesis.resume(); } catch (e) {}
      startAt(S.bi + 1, 0, false);
    });
    prevB.addEventListener('click', function () {
      if (S.state === 'idle') { return; }
      try { window.speechSynthesis.resume(); } catch (e) {}
      if (S.ci > 30) { startAt(S.bi, 0, false); } else { startAt(S.bi - 1, 0, false); }
    });
    speedB.addEventListener('click', function () {
      S.rateIx = (S.rateIx + 1) % RATES.length;
      store(KEY_RATE, rate());
      setUi();
      if (S.state === 'playing') { startAt(S.bi, S.ci, true); }
    });
    main.addEventListener('click', function (e) {
      if (!S.panelOpen || !supported) { return; }
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) { return; }
      var t = e.target;
      if (!t || !t.closest || t.closest('a,button,input,select,textarea,summary,label,.reader-bar,.reader-marks,details.toc-top,.ticket-form')) { return; }
      var sel = window.getSelection ? window.getSelection() : null;
      if (sel && !sel.isCollapsed) { return; }
      var pt = caretAt(e.clientX, e.clientY);
      if (!pt) { return; }
      var loc = locate(currentBlocks(), pt.node, pt.offset);
      if (loc) { startAt(loc.bi, loc.ci, true); }
    });
    document.addEventListener('mouseup', function (e) {
      if (!S.panelOpen || !supported) { return; }
      if (e.target && e.target.closest && e.target.closest('.reader-bar,.reader-marks')) { return; }
      setTimeout(function () {
        var loc = selectionStart(currentBlocks());
        if (loc) { startAt(loc.bi, loc.ci, true); }
      }, 0);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && S.state !== 'idle') { stopAll(); }
    });
    document.addEventListener('keydown', function (e) {
      if (!S.panelOpen || !supported) { return; }
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) { return; }
      var t = e.target;
      var tag = (t && t.tagName) ? String(t.tagName).toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (t && t.isContentEditable)) { return; }
      var k = String(e.key || '').toLowerCase();
      if (k === 'v') { e.preventDefault(); pickB.click(); }
      else if (k === 'm' && voiceB) { e.preventDefault(); voiceB.click(); }
    });
    window.addEventListener('pagehide', function () {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    });
    if (!supported) {
      btn.disabled = true;
      btn.title = 'Read aloud is not available in this browser';
    }

    var anchor = null;
    var all = bar.querySelectorAll('button');
    for (var i = 0; i < all.length; i++) { if (all[i].title === 'Text size') { anchor = all[i]; break; } }
    if (anchor && anchor.parentNode) { anchor.parentNode.insertBefore(btn, anchor.nextSibling); } else { bar.appendChild(btn); }
    bar.appendChild(panel);
    setUi();
  }

  if (window.__DODA_RA_EXPOSE) {
    window.__DODA_RA_EXPOSE({ collapse: collapse, toCollapsed: toCollapsed, wordStart: wordStart, splitFrom: splitFrom });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
