// Tournament overlays: the one shared data reader. Built 2026-12-04 for the HCS Winter Major.
// Every page loads config.js, then this file, then calls RL.onData(render).
//
// What it does:
//   - reads overlay.json from the Gist named in config.js, every poll_ms (a cache-busting query keeps it fresh);
//   - keeps the last good copy in memory and in localStorage, so a refresh, an outage or an OBS restart
//     still shows the last good data. A copy that doesn't parse, or isn't shaped like overlay.json, is ignored;
//   - ignores a copy whose "rev" is lower than the last good one (an old cached copy coming back). A hand
//     edit on github.com leaves rev as it is and is accepted. Three lower revs in a row are taken as a real
//     reset (a new Gist) and accepted;
//   - calls each page's render again once the fonts are in, so text that shrinks to fit is measured right.
// It never writes anywhere but this browser's own localStorage, and it never logs to the console.
(function () {
  var C = window.RL_CONFIG || {};
  var KEY = 'hcs-overlay-last-good';
  var good = null, low = 0, subs = [];
  // Test hook, outside OBS only (a local-file source can't carry a query): page.html?src=<url of an overlay.json>
  var src = null;
  try { src = new URLSearchParams(location.search).get('src'); } catch (e) {}
  var url = src || C.url;

  try { good = JSON.parse(localStorage.getItem(KEY)); } catch (e) { good = null; }
  if (!valid(good)) good = null;

  function valid(d) { return !!d && typeof d === 'object' && !Array.isArray(d) && Array.isArray(d.standings); }
  function emit() { subs.forEach(function (fn) { try { fn(good); } catch (e) {} }); }
  function accept(d) {
    good = d;
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
    emit();
  }
  function poll() {
    if (!url) return;
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 10000) : null;
    var u = url + (url.indexOf('?') < 0 ? '?' : '&') + 't=' + Date.now();
    fetch(u, { cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); })
      .then(function (t) {
        var d = JSON.parse(t);
        if (!valid(d)) return;
        var rev = Number(d.rev) || 0, cur = good ? Number(good.rev) || 0 : -1;
        if (good && rev < cur) { if (++low < 3) return; }
        low = 0;
        if (!good || JSON.stringify(d) !== JSON.stringify(good)) accept(d);
      })
      .catch(function () { /* unreachable or unreadable: keep showing the last good data */ })
      .then(function () { if (timer) clearTimeout(timer); });
  }

  window.RL = {
    onData: function (fn) { subs.push(fn); if (good) { try { fn(good); } catch (e) {} } },
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); },
    // Shrinks one-line text until it fits its box. Never an ellipsis.
    fit: function (el, max, min) {
      var fs = max; el.style.fontSize = fs + 'px';
      while (el.scrollWidth > el.clientWidth + 0.5 && fs > min) { fs -= 0.5; el.style.fontSize = fs + 'px'; }
    }
  };
  // A font finishes loading only after the first render asks for it, so render again each time one arrives
  if (document.fonts && document.fonts.addEventListener) {
    var again = null;
    document.fonts.addEventListener('loadingdone', function () {
      clearTimeout(again);
      again = setTimeout(function () { if (good) emit(); }, 60);
    });
  }
  poll();
  setInterval(poll, Math.max(5000, Number(C.poll_ms) || 15000));
})();
