(function () {
  var bodyEl = document.querySelector('[data-demon-id]');
  if (!bodyEl) return;
  var demonId = bodyEl.getAttribute('data-demon-id');
  var params = new URLSearchParams(window.location.search);

  // Hydrate reward JSON via fetch so edits to rewards/<id>.json appear automatically
  fetch('./' + demonId + '.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data) return;
      var qEl = document.getElementById('reward-quote');
      if (qEl && data.quote) qEl.textContent = '“' + data.quote + '”';
      var eEl = document.getElementById('reward-essay');
      if (eEl && data.psychologyEssay) eEl.textContent = data.psychologyEssay;
      var sEl = document.getElementById('reward-share-line');
      if (sEl && data.shareLine) sEl.textContent = '“' + data.shareLine + '”';
      var copyBtn = document.getElementById('copy-share-btn');
      if (copyBtn) {
        copyBtn.setAttribute('data-share', (data.shareLine || '') + ' ' + window.location.href);
      }
    })
    .catch(function () {});

  // Apply personalized scores passed from quiz submission
  var match = params.get('match');
  var flair = params.get('flair');
  var guile = params.get('guile');
  var petty = params.get('petty');
  var tRaw = params.get('t');

  if (match) {
    var mEl = document.getElementById('match-badge');
    if (mEl) mEl.textContent = match + '% canon match';
  }
  if (flair && guile && petty) {
    var fEl = document.getElementById('triad-flair');
    var gEl = document.getElementById('triad-guile');
    var pEl = document.getElementById('triad-petty');
    if (fEl) fEl.textContent = flair + '%';
    if (gEl) gEl.textContent = guile + '%';
    if (pEl) pEl.textContent = petty + '%';
  }
  if (tRaw) {
    var vals = tRaw.split(',').map(function (n) { return parseInt(n, 10); });
    var keys = ['grandiosity', 'machiavellianism', 'spite', 'indolence', 'pedantry', 'appetite'];
    keys.forEach(function (k, i) {
      var val = vals[i];
      if (!isNaN(val)) {
        var fill = document.getElementById('bar-' + k);
        var lbl = document.getElementById('val-' + k);
        if (fill) fill.style.width = Math.max(4, Math.min(100, val)) + '%';
        if (lbl) lbl.textContent = val + '%';
      }
    });
    var heading = document.getElementById('trait-section-heading');
    if (heading) heading.textContent = 'Your six-axis profile';
  }

  var copyBtn = document.getElementById('copy-share-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var txt = copyBtn.getAttribute('data-share') || window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          copyBtn.textContent = 'Copied share link';
          window.setTimeout(function () { copyBtn.textContent = 'Copy share text'; }, 2000);
        });
      }
    });
  }
})();
