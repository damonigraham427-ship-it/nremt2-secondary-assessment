/* Secondary Assessment subtest engine (Scene pattern). test.html?section=<slug>&view=test|missed|correct.
   Progress CARRIES OVER: bare "<Q>" entries in the existing state blob,
   same numbers/merge as the mainline. Bullets are
   'subtest-<slug>-<view>:<Q>' in the existing comment blob, fresh ts,
   tombstone when emptied. Old bullets untouched; Tier 1 epoch filter hides pre-epoch. */
var SubtestEngine = (function () {
  'use strict';
  var KEY = 'nremt2-state-v2-secondary-assessment';
  var COMMENT_KEY = 'nremt2-comments-secondary-assessment';
  var BEACON_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScYrlXlf78Ba9O72MuGe3WTfD0zzgCr5krczguU8C_8BpbS9g/formResponse';
  var BEACON_SUBJECT = 'Secondary Assessment';
  var ENTRY_PREFIX = ''; /* bare Q = carry-over */
  function stateKey(num) { return ENTRY_PREFIX + String(num); }

  var SECTIONS = [{"slug":"secondary-assessment-process-and-trends","name":"Secondary Assessment Process, Vitals, Trends, and ECG","scope":"Purpose and timing of the detailed head-to-toe and focused exams, reassessment order and intervals, vital-sign trending and normal ranges, skin signs, and 12-lead electrode placement.","questions":[7,9,14,31,32,51,60,63,67,87,106,115,139,162,165,168,174,185,229,248,249,255,273,277,286,314,331,335,336,367,375,389,400,405]},{"slug":"history-opqrst-and-sample","name":"History Taking: OPQRST and SAMPLE","scope":"Mapping onset, provocation, quality, radiation, severity, and time; SAMPLE components; respiratory history; and what prevents a reliable focused history.","questions":[26,42,66,126,131,132,136,149,150,159,160,190,193,228,253,271,303,315,348,353,368,378,396,401,408,420]},{"slug":"communication-bystanders-and-scene-safety","name":"Communication, Bystanders, and Scene Safety","scope":"Hearing loss, communication boards, dementia, autism, visual impairment, and intimate-partner violence; filming bystanders, crowds and coworkers; staging for police, weapons, gunshots, agitation, and crime scenes.","questions":[6,22,23,34,37,79,81,95,96,98,100,109,111,128,140,145,195,215,233,235,247,250,251,257,284,288,307,318,328,334,355,363,393,415]},{"slug":"command-resources-and-transport","name":"Command, Resources, and Transport Decisions","scope":"Unified command and span of control, triage and treatment roles, collapse and extrication resources, mutual aid, bariatric and arrest staffing, air medical and landing zones, and transport priority.","questions":[46,49,75,97,117,120,148,154,173,182,213,225,227,269,281,301,321,325,333,345,387,394]},{"slug":"airway-and-ventilation","name":"Airway Obstruction and Ventilation Adequacy","scope":"Stridor, gurgling, snoring, and cyanosis as stop-and-recheck signs; bag-mask effectiveness, chest rise, tidal volume and ETCO2; airway-device placement, gastric distention, and burn/inhalation airway swelling.","questions":[8,28,30,61,64,65,72,94,99,104,147,170,197,223,232,282,292,293,297,313,332,340,352,357,376,380,414]},{"slug":"respiratory-failure","name":"Respiratory Failure: COPD, Asthma, Pneumonia, Altitude, and Carbon Monoxide","scope":"Tiring COPD and asthma patients and the silent chest, pneumonia with falling consciousness, high-altitude pulmonary edema, carbon monoxide and false pulse-oximeter readings, home ventilators, and oxygen targets.","questions":[10,25,29,33,35,39,86,105,114,124,156,201,205,239,256,258,276,300,304,311,319,370,407]},{"slug":"heart-failure-and-pulmonary-edema","name":"Heart Failure and Pulmonary Edema","scope":"Pink frothy sputum, new crackles, pedal edema, orthopnea, CPAP and upright positioning, cerebral hypoperfusion, and heart failure dropping into cardiogenic shock.","questions":[2,3,16,21,24,68,101,125,171,179,184,199,207,226,296,302,305,317,324,342,347,361,366,409]},{"slug":"chest-pain-and-cardiac-shock","name":"Chest Pain, Cardiac Deterioration, and Shock","scope":"Angina versus infarction, nitroglycerin, aortic dissection, irregular rhythms, compensated versus decompensated and cardiogenic shock trends, circulation reassessment, and when CPR may stop.","questions":[43,44,70,90,93,103,119,122,152,158,167,169,175,178,191,198,203,206,220,241,243,245,246,263,274,280,290,291,323,339,341,350,362,381,403]},{"slug":"stroke-and-seizures","name":"Stroke and Seizures","scope":"Focal deficits, Cincinnati scale, last known well, TIA and hemorrhagic stroke, stroke airway loss, retinal detachment, status epilepticus, focal and tonic-clonic seizures, and the postictal phase.","questions":[1,48,53,71,108,112,130,133,141,142,146,161,189,208,210,222,244,259,261,275,294,343,346,360,373,379,386,395,411]},{"slug":"head-and-spine-trauma","name":"Head and Spine Trauma","scope":"Rising intracranial pressure and Cushing's triad, unequal pupils, GCS, basilar skull fracture, subdural hematoma, neurologic exam, spinal motion restriction, neurogenic shock, and quadriplegia.","questions":[27,38,45,52,55,80,89,107,116,134,138,163,164,176,186,187,196,234,237,240,242,267,279,283,312,316,322,356,358,364,374,385,390,406]},{"slug":"chest-trauma","name":"Chest Trauma: Tamponade, Tension Pneumothorax, and Flail Chest","scope":"Beck's triad, chest seals, absent one-sided breath sounds and tracheal deviation, paradoxical movement and pulmonary contusion, and lethal chest injuries found on detailed exam.","questions":[12,18,20,56,58,69,74,88,92,102,121,153,188,221,260,265,285,295,344,359,397,412,416,417,418]},{"slug":"abdominal-trauma-and-internal-bleeding","name":"Abdominal Trauma and Internal Bleeding","scope":"Ruptured spleen, Kehr's and Cullen's signs, rigid and distending abdomen, kidney injury, impalement, unstable pelvis, closed femur fracture, and hemorrhagic shock trends.","questions":[13,15,40,41,50,54,57,73,85,118,127,155,194,211,212,219,231,238,262,266,270,326,327,337,369,372,384,392,402,404,413]},{"slug":"medical-abdomen","name":"Medical Abdomen, GI Bleeding, Aneurysm, and Abruption","scope":"Hepatitis, gallbladder disease, appendicitis and rupture, pancreatitis, acute abdomen, referred pain, tarry stools, ruptured abdominal aortic aneurysm, and abruptio placentae.","questions":[4,59,123,135,137,144,151,172,181,183,214,217,254,287,289,320,330,351,382,383,391,410]},{"slug":"diabetes-hypoglycemia-and-dka","name":"Diabetes: Hypoglycemia and Ketoacidosis","scope":"Glucose checks for sudden confusion, cool clammy skin, oral glucose failure and ALS dextrose, recurring lows, and DKA dehydration, fruity breath, Kussmaul breathing, vomiting, and airway risk.","questions":[11,17,47,62,77,82,83,91,110,113,129,143,157,177,180,200,230,236,252,264,268,272,306,309,329,338,388,398,399,419]},{"slug":"limbs-burns-and-environment","name":"Limbs, Burns, Heat, Cold, Bites, and Anaphylaxis","scope":"Pulse, motor, and sensation before and after splinting, hip fracture exam, rule of nines and burn shock, heat exhaustion and heat stroke, hypothermia, rattlesnake bite, and jellyfish anaphylaxis.","questions":[5,19,36,76,78,84,166,192,202,204,209,216,218,224,278,298,299,308,310,349,354,365,371,377]}];

  /* ---- pure logic (unit-tested in Node with fixture entries only) ---- */
  function classify(saved) {
    if (!saved || !saved.judged) return 'unanswered';
    return saved.correct ? 'correct' : 'missed';
  }
  function viewShows(view, saved) {
    var c = classify(saved);
    return view === 'index' ? c === 'unanswered' : c === view;
  }
  function counts(nums, questionsState) {
    var out = { total: nums.length, unanswered: 0, missed: 0, correct: 0 };
    nums.forEach(function (n) { out[classify(questionsState[stateKey(n)])]++; });
    return out;
  }
  /* Merge rule matching the existing subject pages: a judged entry beats
     an unjudged one, otherwise the in-memory entry wins, and entries
     present on only one side are kept. Consequence: deleting a question
     here would be undone by the merge -- which is why there is no reset. */
  function betterQuestion(mine, theirs) {
    if (!theirs) return mine;
    if (!mine) return theirs;
    if (theirs.judged && !mine.judged) return theirs;
    return mine;
  }
  function mergeQuestions(mine, theirs) {
    var out = {}, keys = {};
    Object.keys(mine || {}).forEach(function (k) { keys[k] = true; });
    Object.keys(theirs || {}).forEach(function (k) { keys[k] = true; });
    Object.keys(keys).forEach(function (k) {
      var v = betterQuestion((mine || {})[k], (theirs || {})[k]);
      if (v) out[k] = v;
    });
    return out;
  }
  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    var s = {};
    a.forEach(function (x) { s[x] = true; });
    return b.every(function (x) { return s[x]; });
  }
  function sameArray(a, b) {
    return !!a && !!b && a.length === b.length &&
      a.every(function (x, i) { return x === b[i]; });
  }
  function judgePicked(q, picked) {
    if (q.kind === 'regular') return sameSet(picked, q.correctLetters);
    if (q.kind === 'build-list') return sameArray(picked, q.answerOrder);
    return q.rows.every(function (r, i) { return picked[i] === r.answer; });
  }
  function pickedComplete(q, picked) {
    if (q.kind === 'regular') return picked.length > 0;
    if (q.kind === 'build-list') return picked.length === q.options.length;
    return q.rows.every(function (r, i) { return !!picked[i]; });
  }
  /* One colon only: Tier 1 splits a comment key at the FIRST colon into
     page + qnum, so the page part carries the section and the qnum part
     stays the plain original question number. */
  function commentPage(slug, view) { return 'subtest-' + slug + '-' + view; }
  function commentEntryKey(slug, view, num) { return commentPage(slug, view) + ':' + num; }
  function makeCommentEntry(slug, view, num, text, now) {
    return { text: text, ts: now, section: slug, qnum: Number(num), view: view };
  }
  function bulletItems(entry) {
    var text = typeof entry === 'string' ? entry : (entry && entry.text ? entry.text : '');
    return text.split(/\r?\n/).map(function (l) { return l.trim(); })
      .filter(function (l) { return l.length > 0; });
  }

  /* URL routing. The public view name is 'test'; the internal view stays
     'index', so bullet entry keys keep their original shape
     ('subtest-<slug>-index:<Q>') and Tier 1 reads them unchanged. */
  function sectionUrl(slug, viewParam) {
    return 'test.html?section=' + encodeURIComponent(slug) +
      '&view=' + encodeURIComponent(viewParam);
  }
  function resolveRoute(search) {
    var params = new URLSearchParams(search || '');
    var slug = params.get('section') || '';
    var viewParam = params.get('view') || 'test';
    var views = { test: 'index', missed: 'missed', correct: 'correct' };
    var section = null;
    SECTIONS.forEach(function (s) { if (s.slug === slug) section = s; });
    if (!section) return { error: 'unknown-section', slug: slug };
    if (!Object.prototype.hasOwnProperty.call(views, viewParam)) {
      return { error: 'unknown-view', slug: slug, section: section };
    }
    return { section: section, view: views[viewParam], viewParam: viewParam };
  }

  var api = { KEY: KEY, COMMENT_KEY: COMMENT_KEY, SECTIONS: SECTIONS, stateKey: stateKey,
    sectionUrl: sectionUrl, resolveRoute: resolveRoute, classify: classify,
    viewShows: viewShows, counts: counts, betterQuestion: betterQuestion,
    mergeQuestions: mergeQuestions, judgePicked: judgePicked,
    pickedComplete: pickedComplete, commentPage: commentPage,
    commentEntryKey: commentEntryKey, makeCommentEntry: makeCommentEntry,
    bulletItems: bulletItems };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return api;

  /* ---- browser ---- */
  var config = window.SUBTEST || {};
  var route = config.page === 'test'
    ? resolveRoute(window.location && window.location.search) : null;
  var view = (route && route.view) || 'index';
  var section = (route && !route.error) ? route.section : null;

  function readStored() {
    try {
      var p = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (p && typeof p === 'object') return { questions: p.questions || {}, scrollY: p.scrollY || 0 };
    } catch (e) {}
    return { questions: {}, scrollY: 0 };
  }
  var state = readStored();
  function save() {
    var stored = readStored();
    /* scrollY belongs to the mainline page: always keep the stored one. */
    var merged = { questions: mergeQuestions(state.questions, stored.questions),
                   scrollY: stored.scrollY };
    state = merged;
    try { localStorage.setItem(KEY, JSON.stringify(merged)); } catch (e) {}
  }
  function record(num, picked, judged, correct) {
    state.questions[stateKey(num)] =
      { picked: picked.slice(), judged: !!judged, correct: !!correct, ts: Date.now() };
    save(); updateCount();
  }
  function countText(c) {
    return c.total + ' questions \u00b7 ' + c.unanswered + ' unanswered \u00b7 ' +
      c.missed + ' incorrect \u00b7 ' + c.correct + ' correct';
  }
  function updateCount() {
    var el = document.getElementById('count');
    if (el && section) el.textContent = countText(counts(section.questions, state.questions));
  }

  /* Bullets (BULLET-SPEC box + Submit). Every add/remove/Submit stamps a
     fresh ts so the Tier 1 epoch/reset filter sees only new bullets. */
  function readComments() {
    try {
      var p = JSON.parse(localStorage.getItem(COMMENT_KEY) || '{}');
      return (p && typeof p === 'object' && !Array.isArray(p)) ? p : {};
    } catch (e) { return {}; }
  }
  function saveComment(num, text) {
    var all = readComments();
    var k = commentEntryKey(section.slug, view, num);
    if (text && text.trim()) all[k] = makeCommentEntry(section.slug, view, num, text, Date.now());
    else all[k] = makeCommentEntry(section.slug, view, num, '', Date.now()); /* tombstone */
    try { localStorage.setItem(COMMENT_KEY, JSON.stringify(all)); } catch (e) {}
  }
  function beaconComment(num, text, card, action) {
    try {
      var s = card ? card.querySelector('.stem') : null;
      var p = new URLSearchParams();
      p.set('entry.219176494', BEACON_SUBJECT);
      p.set('entry.1287257947', commentPage(section.slug, view));
      p.set('entry.1912735562', String(num));
      p.set('entry.2063218730', s ? s.textContent.replace(/^Q\d+\.\s*/, '') : '');
      p.set('entry.1152892490', text);
      p.set('entry.1649403813', action || (text && text.trim() ? 'save' : 'delete'));
      fetch(BEACON_URL, { method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: p.toString() }).catch(function () {});
    } catch (e) {}
  }
  function buildCommentBox(num) {
    var box = document.createElement('div'); box.className = 'comment-box';
    var lab = document.createElement('label'); lab.className = 'comment-label';
    lab.textContent = 'Words / items to review:';
    var list = document.createElement('ul'); list.className = 'comment-bullets';
    var row = document.createElement('div'); row.className = 'comment-row';
    var input = document.createElement('input');
    input.type = 'text'; input.className = 'comment-input';
    input.placeholder = "Type a word or item you don't know";
    input.setAttribute('aria-label', 'Word or item to review for Q' + num);
    var addBtn = document.createElement('button');
    addBtn.type = 'button'; addBtn.className = 'comment-add-btn'; addBtn.textContent = 'Add';
    var submitBtn = document.createElement('button');
    submitBtn.type = 'button'; submitBtn.className = 'comment-submit-btn';
    submitBtn.textContent = 'Submit';
    var status = document.createElement('div');
    status.className = 'comment-status'; status.setAttribute('aria-live', 'polite');
    var timer = null;
    function showStatus(m) {
      status.textContent = m;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = ''; }, 4000);
    }
    function items() {
      return bulletItems(readComments()[commentEntryKey(section.slug, view, num)]);
    }
    function render() {
      list.textContent = '';
      items().forEach(function (item) {
        var li = document.createElement('li');
        var span = document.createElement('span'); span.textContent = item;
        var rem = document.createElement('button');
        rem.type = 'button'; rem.className = 'bullet-remove'; rem.textContent = '\u2715';
        rem.setAttribute('aria-label', 'Remove ' + item);
        rem.addEventListener('click', function () {
          var arr = items(), i = arr.indexOf(item);
          if (i !== -1) arr.splice(i, 1);
          saveComment(num, arr.join('\n'));
          beaconComment(num, arr.join('\n'), box.parentNode);
          render();
        });
        li.appendChild(span); li.appendChild(rem); list.appendChild(li);
      });
    }
    function add() {
      var v = input.value.trim();
      if (!v) return;
      var arr = items(); arr.push(v);
      saveComment(num, arr.join('\n'));
      beaconComment(num, arr.join('\n'), box.parentNode);
      input.value = ''; render();
    }
    addBtn.addEventListener('click', add);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') add(); });
    submitBtn.addEventListener('click', function () {
      var arr = items();
      if (!arr.length) { showStatus('Add a bullet first.'); return; }
      saveComment(num, arr.join('\n')); /* fresh ts on Submit too */
      beaconComment(num, arr.join('\n'), box.parentNode, 'submit');
      showStatus('Submitted \u2713');
    });
    row.appendChild(input); row.appendChild(addBtn); row.appendChild(submitBtn);
    box.appendChild(lab); box.appendChild(list); box.appendChild(row);
    box.appendChild(status); render();
    return box;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function button(cls, text) { var b = el('button', cls, text); b.type = 'button'; return b; }

  /* One card. Modes: index = answer (partial picks saved), missed = redo
     from blank and STAY in place when judged (sorting applies next load),
     correct = locked with the teaching Point shown. No hint field exists
     in the source; the Point is the teaching text, as on the live pages. */
  function buildCard(q) {
    var saved = state.questions[stateKey(q.num)] || null;
    var locked = view === 'correct';
    var judged = locked;
    var picked = (view === 'missed' || !saved || !saved.picked) ? [] : saved.picked.slice();
    var d = el('article', 'question'); d.id = 'q' + q.num;
    d.appendChild(el('p', 'stem', 'Q' + q.num + '. ' + q.stem));
    if (q.kind !== 'regular') {
      d.appendChild(el('p', 'format-kind',
        { 'options-table': 'Options table', 'build-list': 'Build list',
          'drag-drop-label': 'Drag and drop - label',
          'drag-drop': 'Drag and drop' }[q.kind]));
    }
    var wrap = el('div'); d.appendChild(wrap);
    var feedback = el('p', 'feedback'); feedback.hidden = true; d.appendChild(feedback);
    var point = null;
    if (q.point) {
      point = el('p', 'point');
      point.appendChild(el('span', 'label', 'Point: '));
      point.appendChild(document.createTextNode(q.point));
      point.hidden = !locked; d.appendChild(point);
    }
    function finish() {
      if (judged || !pickedComplete(q, picked)) return;
      judged = true;
      var ok = judgePicked(q, picked);
      record(q.num, picked, true, ok);
      feedback.textContent = ok ? 'Correct' : 'Incorrect';
      feedback.classList.add(ok ? 'correct' : 'wrong');
      feedback.hidden = false;
      if (point) point.hidden = false;
      renderAnswers(); /* stays in place, judged styling, never removed */
    }
    function partial() { if (view === 'index') record(q.num, picked, false, false); }
    var checkBtn = null;
    function addCheck() {
      if (locked) return;
      checkBtn = button('check-btn', 'Check answer');
      checkBtn.disabled = judged;
      checkBtn.addEventListener('click', finish);
      wrap.appendChild(checkBtn);
    }
    function renderAnswers() {
      wrap.textContent = '';
      if (q.kind === 'regular') {
        var box = el('div', 'choices');
        q.choices.forEach(function (c) {
          var b = button('choice', c.letter + '. ' + c.text);
          var isKey = q.correctLetters.indexOf(c.letter) >= 0;
          var isPicked = picked.indexOf(c.letter) >= 0;
          if (judged) {
            if (isKey && isPicked) b.classList.add('correct');
            else if (isPicked) b.classList.add('wrong');
            else if (isKey) b.classList.add('missed');
            b.disabled = true;
          } else if (isPicked) b.classList.add('selected');
          b.addEventListener('click', function () {
            if (judged) return;
            if (q.isMulti) {
              var i = picked.indexOf(c.letter);
              if (i >= 0) picked.splice(i, 1); else picked.push(c.letter);
              partial(); renderAnswers();
            } else { picked = [c.letter]; finish(); }
          });
          box.appendChild(b);
        });
        wrap.appendChild(box);
        if (q.isMulti) addCheck();
      } else if (q.kind === 'options-table' || q.kind === 'drag-drop-label') {
        q.rows.forEach(function (row, i) {
          var rowEl = el('div', 'format-row');
          rowEl.appendChild(el('p', null, row.text));
          var opts = el('div', 'format-opts');
          q.columns.forEach(function (col) {
            var b = button('choice format-opt', col);
            var shown = locked ? row.answer : picked[i];
            if (judged) {
              if (col === row.answer) b.classList.add('correct');
              if (col === shown && shown !== row.answer) b.classList.add('wrong');
              b.disabled = true;
            } else if (picked[i] === col) b.classList.add('selected');
            b.addEventListener('click', function () {
              if (judged) return;
              picked[i] = col; partial(); renderAnswers();
            });
            opts.appendChild(b);
          });
          rowEl.appendChild(opts); wrap.appendChild(rowEl);
        });
        addCheck();
      } else if (q.kind === 'build-list') {
        var shownList = locked ? q.answerOrder : picked;
        if (!judged) {
          wrap.appendChild(el('p', 'format-label', 'Options:'));
          var pool = el('div', 'format-pool');
          q.options.forEach(function (o) {
            if (picked.indexOf(o) >= 0) return;
            var b = button('format-chip', o);
            b.addEventListener('click', function () {
              picked.push(o); partial(); renderAnswers();
            });
            pool.appendChild(b);
          });
          wrap.appendChild(pool);
        }
        wrap.appendChild(el('p', 'format-label', locked ? 'Correct order:' : 'Your list:'));
        var list = el('ol', 'your-list');
        shownList.forEach(function (o, idx) {
          var li = el('li');
          var b = button('format-chip', (idx + 1) + '. ' + o);
          if (judged) {
            b.classList.add(o === q.answerOrder[idx] ? 'correct' : 'wrong');
            b.disabled = true;
          }
          b.addEventListener('click', function () {
            if (judged) return;
            picked.splice(idx, 1); partial(); renderAnswers();
          });
          li.appendChild(b); list.appendChild(li);
        });
        wrap.appendChild(list);
        if (judged && !locked && !sameArray(picked, q.answerOrder)) {
          wrap.appendChild(el('p', 'correct-answer',
            'Correct order: ' + q.answerOrder.join(' \u2192 ')));
        }
        addCheck();
      } else { /* drag-drop: tap an item, then tap its target */
        if (picked.length !== q.rows.length) {
          picked = q.rows.map(function (r, i) { return picked[i] || null; });
        }
        var selected = buildCard._sel === q.num ? buildCard._selIdx : -1;
        if (!judged) {
          wrap.appendChild(el('p', 'format-label', 'Items:'));
          var pool2 = el('div', 'format-pool');
          q.rows.forEach(function (item, i) {
            if (picked[i]) return;
            var b = button('format-chip', item.text);
            if (selected === i) b.classList.add('selected');
            b.addEventListener('click', function () {
              buildCard._sel = q.num;
              buildCard._selIdx = selected === i ? -1 : i;
              renderAnswers();
            });
            pool2.appendChild(b);
          });
          wrap.appendChild(pool2);
        }
        wrap.appendChild(el('p', 'format-label', 'Targets:'));
        var targets = el('div', 'format-targets');
        q.columns.forEach(function (target) {
          var boxEl = el('div', 'format-box');
          boxEl.appendChild(el('h3', null, target));
          q.rows.forEach(function (item, i) {
            var place = locked ? item.answer : picked[i];
            if (place !== target) return;
            var b = button('format-chip', item.text);
            if (judged) {
              b.classList.add(place === item.answer ? 'correct' : 'wrong');
              b.disabled = true;
            }
            b.addEventListener('click', function () {
              if (judged) return;
              picked[i] = null; partial(); renderAnswers();
            });
            boxEl.appendChild(b);
          });
          boxEl.addEventListener('click', function (e) {
            if (judged || selected < 0) return;
            if (e.target !== boxEl && e.target.tagName !== 'H3') return;
            picked[selected] = target;
            buildCard._selIdx = -1; partial(); renderAnswers();
          });
          targets.appendChild(boxEl);
        });
        wrap.appendChild(targets);
        if (judged && !locked && !judgePicked(q, picked)) {
          wrap.appendChild(el('p', 'correct-answer', 'Correct placements: ' +
            q.rows.map(function (r) { return r.text + ' - ' + r.answer; }).join('; ')));
        }
        addCheck();
      }
    }
    renderAnswers();
    d.appendChild(buildCommentBox(q.num)); /* usable in every view */
    return d;
  }

  function boot() {
    if (config.page === 'index') { /* Secondary Assessment index */
      var host = document.getElementById('sections');
      var totalEl = document.getElementById('count');
      if (totalEl) {
        var allNums = [];
        SECTIONS.forEach(function (s) { allNums = allNums.concat(s.questions); });
        totalEl.textContent = countText(counts(allNums, state.questions));
      }
      SECTIONS.forEach(function (s) {
        var row = el('section', 'section-row');
        row.appendChild(el('h2', null, s.name));
        if (s.scope) row.appendChild(el('p', 'scope', s.scope));
        row.appendChild(el('p', null, countText(counts(s.questions, state.questions))));
        var nav = el('nav');
        [[sectionUrl(s.slug, 'test'), 'Test'],
         [sectionUrl(s.slug, 'missed'), 'Incorrect'],
         [sectionUrl(s.slug, 'correct'), 'Correct']].forEach(function (pair) {
          var a = el('a', null, pair[1]); a.href = pair[0]; nav.appendChild(a);
        });
        row.appendChild(nav); host.appendChild(row);
      });
      return;
    }
    var wrap = document.getElementById('questions');
    if (!section) { /* unknown section (or view): say so, link back */
      var badTitle = document.getElementById('title');
      if (badTitle) badTitle.textContent = 'Subtest not found';
      document.title = 'Subtest not found \u2014 Secondary Assessment';
      wrap.appendChild(el('p', null, route && route.error === 'unknown-view'
        ? 'That subtest view does not exist. Use Test, Incorrect, or Correct.'
        : 'That subtest does not exist. Pick one from the Secondary Assessment subtests list.'));
      var backP = el('p');
      var backA = el('a', null, '\u2190 Secondary Assessment subtests');
      backA.href = 'index.html'; backP.appendChild(backA); wrap.appendChild(backP);
      return;
    }
    var viewLabel = { index: 'Test', missed: 'Incorrect', correct: 'Correct' }[view];
    document.title = section.name + ' \u2014 ' + viewLabel + ' \u2014 Secondary Assessment';
    var titleEl = document.getElementById('title');
    if (titleEl) titleEl.textContent = section.name + ' \u2014 ' + viewLabel;
    var navEl = document.getElementById('section-nav');
    if (navEl) {
      [['index.html', '\u2190 Secondary Assessment subtests'],
       [sectionUrl(section.slug, 'test'), 'Test'],
       [sectionUrl(section.slug, 'missed'), 'Incorrect'],
       [sectionUrl(section.slug, 'correct'), 'Correct']].forEach(function (pair) {
        var a = el('a', null, pair[1]); a.href = pair[0]; navEl.appendChild(a);
      });
    }
    var shown = 0;
    section.questions.forEach(function (n) {
      var q = (window.SUBTEST_QUESTIONS || {})[String(n)];
      if (q && viewShows(view, state.questions[stateKey(n)])) {
        wrap.appendChild(buildCard(q)); shown++;
      }
    });
    if (!shown) {
      wrap.appendChild(el('p', null, view === 'index' ? 'Nothing unanswered here.'
        : view === 'missed' ? 'No incorrect questions yet.' : 'No correct answers yet.'));
    }
    updateCount();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  return api;
})();
