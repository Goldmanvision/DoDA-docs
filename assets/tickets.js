/* DoDA-docs asset: tickets.js (ticket hub) */
(function () {
  var data = window.DODA_TICKETS || {};
  var form = document.getElementById('ticket-form');
  if (!form) { return; }
  var input = document.getElementById('ticket-number');
  var view = document.getElementById('ticket-view');
  var toc = document.getElementById('ticket-toc');
  var md = document.getElementById('ticket-md');
  var status = document.getElementById('ticket-status');
  var mode = document.getElementById('ticket-mode');
  var showMarkdown = false;

  function normalize(value) {
    var n = parseInt(String(value).replace(/\D/g, ''), 10);
    return isNaN(n) ? null : String(n);
  }
  function applyMode() {
    view.hidden = showMarkdown;
    md.hidden = !showMarkdown;
    mode.textContent = showMarkdown ? 'Show rendered' : 'Show Markdown';
  }
  function clear(message) {
    view.innerHTML = '';
    toc.innerHTML = '';
    md.textContent = '';
    status.textContent = message;
  }
  function render() {
    var key = normalize(input.value);
    if (key === null) { clear('Enter a ticket number.'); return; }
    var ticket = data[key];
    if (!ticket) { clear('No ticket ' + key + ' was found.'); return; }
    view.innerHTML = ticket.html;
    toc.innerHTML = ticket.toc;
    md.textContent = ticket.md;
    status.textContent = 'Loaded ticket ' + key + ': ' + ticket.title + ' (' + ticket.file + ')';
    try { history.replaceState(null, '', '#ticket-' + key); } catch (e) {}
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); render(); });
  input.addEventListener('input', render);
  mode.addEventListener('click', function () { showMarkdown = !showMarkdown; applyMode(); });
  var hash = /^#ticket-(\d+)$/.exec(location.hash);
  if (hash) { input.value = hash[1]; }
  applyMode();
  render();
})();