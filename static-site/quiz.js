(function () {
  var dataEl = document.getElementById('infernal-quiz-data');
  if (!dataEl) return;
  var payload = JSON.parse(dataEl.textContent || '{}');
  var questions = payload.questions || [];
  var demons = payload.demons || [];
  var traitKeys = ['grandiosity', 'machiavellianism', 'spite', 'indolence', 'pedantry', 'appetite'];
  var letters = ['A', 'B', 'C', 'D'];

  var currentIndex = 0;
  var answers = {};
  var mount = document.getElementById('quiz-app');

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function scoreQuiz() {
    var raw = { grandiosity: 46, machiavellianism: 46, spite: 46, indolence: 46, pedantry: 46, appetite: 46 };
    var bonus = {};
    demons.forEach(function (d) { bonus[d.id] = 0; });

    questions.forEach(function (q) {
      var chosenId = answers[q.id];
      var opt = q.options.find(function (o) { return o.id === chosenId; });
      if (!opt) return;
      traitKeys.forEach(function (k) { raw[k] += (opt.traits && opt.traits[k]) || 0; });
      if (opt.affinities) {
        Object.keys(opt.affinities).forEach(function (id) {
          bonus[id] = (bonus[id] || 0) + (opt.affinities[id] || 0);
        });
      }
    });

    var userTraits = {};
    traitKeys.forEach(function (k) {
      userTraits[k] = Math.round(clamp((raw[k] - 58) * 1.12 + 56, 14, 98));
    });

    var ranked = demons.map(function (d) {
      var distSq = 0, dot = 0, magA = 0, magB = 0;
      traitKeys.forEach(function (k) {
        var a = userTraits[k];
        var b = d.traits[k];
        var diff = a - b;
        distSq += diff * diff;
        dot += a * b;
        magA += a * a;
        magB += b * b;
      });
      var rmse = Math.sqrt(distSq / traitKeys.length);
      var euclideanSim = Math.max(0, 100 - rmse * 1.15);
      var cosineSim = (dot / (Math.sqrt(magA) * Math.sqrt(magB) || 1)) * 100;
      var score = euclideanSim * 0.42 + cosineSim * 0.25 + (bonus[d.id] || 0) * 0.88;
      return { demon: d, score: score };
    }).sort(function (a, b) { return b.score - a.score; });

    var primary = ranked[0];
    var runnerUp = ranked[1];
    var matchPercent = Math.round(clamp(78 + (primary.score - 62) * 0.36, 79, 98));
    var flair = Math.round(clamp(userTraits.grandiosity * 0.65 + userTraits.appetite * 0.35, 18, 98));
    var guile = Math.round(clamp(userTraits.machiavellianism * 0.68 + userTraits.indolence * 0.32, 18, 98));
    var petty = Math.round(clamp(userTraits.spite * 0.52 + userTraits.pedantry * 0.48, 18, 98));

    return {
      demonId: primary.demon.id,
      demonName: primary.demon.name,
      rewardJsonUrl: './rewards/' + primary.demon.id + '.json',
      rewardPageUrl: './rewards/' + primary.demon.id + '.html',
      runnerUpId: runnerUp.demon.id,
      matchPercent: matchPercent,
      flair: flair,
      guile: guile,
      petty: petty,
      traits: userTraits,
    };
  }

  function submitResultToRewardFetch() {
    var result = scoreQuiz();
    mount.innerHTML =
      '<div class="quiz-card status-box">' +
        '<div class="spinner"></div>' +
        '<p class="eyebrow">Fetching your reward dossier</p>' +
        '<h1 style="margin-top:10px;">Auditing your petty impulses…</h1>' +
        '<p class="quiz-footnote" style="margin-bottom:0;">Loading ' + result.rewardJsonUrl + ' with your personalized scores.</p>' +
      '</div>';

    // Submit computed quiz results into sessionStorage and fetch the separate reward JSON file
    try {
      window.sessionStorage.setItem('infernal_last_result', JSON.stringify(result));
    } catch (e) {}

    fetch(result.rewardJsonUrl, { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (rewardData) {
        try {
          window.sessionStorage.setItem('infernal_reward_payload_' + result.demonId, JSON.stringify(rewardData));
        } catch (e) {}
        var params = new URLSearchParams({
          match: String(result.matchPercent),
          flair: String(result.flair),
          guile: String(result.guile),
          petty: String(result.petty),
          runner: result.runnerUpId,
          t: traitKeys.map(function (k) { return result.traits[k]; }).join(','),
        });
        window.location.href = result.rewardPageUrl + '?' + params.toString();
      })
      .catch(function () {
        // Fallback: still navigate straight to the static HTML reward page
        window.location.href = result.rewardPageUrl + '?match=' + encodeURIComponent(result.matchPercent);
      });
  }

  function render() {
    var q = questions[currentIndex];
    var pct = Math.max(4, Math.round(((currentIndex) / questions.length) * 100));
    var optionsHtml = q.options.map(function (opt, idx) {
      var selected = answers[q.id] === opt.id ? ' selected' : '';
      return (
        '<button type="button" class="option-btn' + selected + '" data-opt="' + opt.id + '">' +
          '<span class="option-key">' + letters[idx] + '</span>' +
          '<span>' + opt.label.replace(/</g, '&lt;') + '</span>' +
        '</button>'
      );
    }).join('');

    mount.innerHTML =
      '<div class="progress-meta">' +
        '<button type="button" id="quiz-back" class="text-link" style="background:none;border-top:0;border-left:0;border-right:0;cursor:pointer;">' +
          (currentIndex === 0 ? 'Back to overview' : 'Previous question') +
        '</button>' +
        '<span class="font-mono">Question ' + String(currentIndex + 1).padStart(2, '0') + ' of ' + String(questions.length).padStart(2, '0') + '</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<div class="quiz-card">' +
        '<p class="eyebrow eyebrow-accent">' + q.kicker.replace(/</g, '&lt;') + '</p>' +
        '<h1>' + q.prompt.replace(/</g, '&lt;') + '</h1>' +
        '<p class="quiz-footnote">' + q.footnote.replace(/</g, '&lt;') + '</p>' +
        '<div class="options-list">' + optionsHtml + '</div>' +
      '</div>';

    document.getElementById('quiz-back').addEventListener('click', function () {
      if (currentIndex > 0) {
        currentIndex -= 1;
        render();
      } else {
        window.location.href = './index.html';
      }
    });

    Array.prototype.slice.call(mount.querySelectorAll('.option-btn')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        answers[q.id] = btn.getAttribute('data-opt');
        btn.classList.add('selected');
        window.setTimeout(function () {
          if (currentIndex < questions.length - 1) {
            currentIndex += 1;
            render();
          } else {
            submitResultToRewardFetch();
          }
        }, 160);
      });
    });
  }

  render();
})();
