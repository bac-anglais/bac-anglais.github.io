/* build 4 - syllabus units, bigger exercise bank, real icons */
/* BAC Anglais - a small offline study app. No account, no server: everything stays in this browser. */

const KEY = 'bac-anglais-v1';
const DAY = 86400000;
/* The word deck: the general list plus every unit's vocabulary, without duplicates. */
const DECK = (function () {
  const seen = {}, out = [];
  const add = (v) => { if (v && v.w && !seen[v.w]) { seen[v.w] = 1; out.push(v); } };
  VOCAB.forEach(add);
  UNITS.forEach((u) => u.vocab.forEach(add));
  return out;
})();


function arGloss(w) { return (typeof AR_GLOSS !== 'undefined' && AR_GLOSS[w]) ? AR_GLOSS[w] : ''; }
function showAr() { return state.ar !== false; }
function normQ(s) {
  return String(s).toLowerCase().replace(/_+/g, ' blank ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function arWhy(q) {
  if (!q) return '';
  if (typeof AR_WHY === 'undefined' || !AR_WHY) return '';
  return AR_WHY[normQ(q.q)] || '';
}
function arUnitWhy(id, i) {
  const m = (typeof AR_UNIT_WHY !== 'undefined') ? AR_UNIT_WHY[id] : null;
  return (m && m[i]) ? m[i] : '';
}
function arAudio(id) {
  return (showAr() && typeof AR_AUDIO !== 'undefined' && AR_AUDIO[id]) ? AR_AUDIO[id] : '';
}
function arUnit(id) { return (typeof AR_UNITS !== 'undefined' && AR_UNITS[id]) ? AR_UNITS[id] : null; }
function arLine(html) { return `<span class="ar-line">${html}</span>`; }
function arExam(title, i) {
  return (typeof AR_EXAMS !== 'undefined' && AR_EXAMS[title] && AR_EXAMS[title][i]) ? AR_EXAMS[title][i] : '';
}
function applyTheme() {
  const dark = state.theme === 'dark';
  document.body.classList.toggle('dark', dark);
  const b = document.getElementById('theme');
  if (b) b.textContent = dark ? 'Light' : 'Dark';
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const fresh = { v: {}, stats: { correct: 0, total: 0, days: [], exams: [] }, seeded: false };
  return fresh;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
function today() { return new Date().toISOString().slice(0, 10); }

/* ---------- FSRS (open-source spaced repetition scheduler, FSRS-4.5 weights) ---------- */
const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5, FACTOR = 19 / 81, RETENTION = 0.9;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const initS = (g) => W[g - 1];
const initD = (g) => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
const retrievability = (t, s) => Math.pow(1 + FACTOR * t / Math.max(s, 0.1), DECAY);

function nextD(d, g) { return clamp(W[7] * initD(4) + (1 - W[7]) * (d - W[6] * (g - 3)), 1, 10); }

function nextS(d, s, r, g) {
  if (g === 1) return W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r));
  const hard = g === 2 ? W[15] : 1;
  const easy = g === 4 ? W[16] : 1;
  return s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy);
}

function review(card, g, now) {
  now = now || Date.now();
  let s, d;
  if (!card.reps) {
    s = initS(g); d = initD(g);
  } else {
    const elapsed = Math.max(0, (now - card.last) / DAY);
    const r = retrievability(elapsed, card.S);
    d = nextD(card.D, g);
    s = Math.max(0.1, nextS(card.D, card.S, r, g));
  }
  const interval = Math.max(1, Math.round(s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1)));
  return {
    S: s, D: d, reps: (card.reps || 0) + 1,
    lapses: (card.lapses || 0) + (g === 1 ? 1 : 0),
    last: now, due: now + interval * DAY, interval
  };
}

function cardFor(id) {
  if (!state.v[id]) state.v[id] = { S: 0, D: 0, reps: 0, lapses: 0, last: 0, due: 0 };
  return state.v[id];
}
function dueCount() {
  const now = Date.now();
  return DECK.filter((v) => { const c = state.v[v.w]; return !c || !c.reps || c.due <= now; }).length;
}

/* ---------- helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function speak(text, rate) {
  if (!('speechSynthesis' in window)) { toast('This browser cannot read text aloud.'); return; }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB'; u.rate = rate || 0.95;
  const voices = window.speechSynthesis.getVoices().filter((v) => /^en(-|_)/i.test(v.lang));
  if (voices.length) u.voice = voices.find((v) => /GB|British/i.test(v.name + v.lang)) || voices[0];
  window.speechSynthesis.speak(u);
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- navigation ---------- */
const VIEWS = ['home', 'units', 'unit', 'lessons', 'practice', 'listen', 'speak', 'words', 'games', 'exam'];
function go(view) {
  VIEWS.forEach((v) => { const s = document.getElementById('view-' + v); if (s) s.hidden = v !== view; });
  document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
  window.scrollTo(0, 0);
  if (view === 'units') renderUnits();
  if (view === 'words') renderWords();
  if (view === 'home') renderHome();
  if (view === 'games') renderGames();
  if (view === 'exam') renderExam();
}

/* ---------- home ---------- */
function renderHome() {
  const due = dueCount();
  const st = state.stats;
  const acc = st.total ? Math.round((st.correct / st.total) * 100) : 0;
  $('#due-count').textContent = due;
  $('#home-stats').innerHTML = [
    ['Words due now', due],
    ['Exercises answered', st.total],
    ['Correct so far', acc + '%'],
    ['Mistakes to review', mistakeList().length],
    ['Days studied', st.days.length]
  ].map(([k, v]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join('');
}

/* ---------- lessons ---------- */
function renderLessons() {
  const wrap = $('#lesson-list');
  const units = [...new Set(LESSONS.map((l) => l.unit))];
  wrap.innerHTML = '';
  units.forEach((unit) => {
    wrap.appendChild(el('h3', 'unit', unit));
    LESSONS.filter((l) => l.unit === unit).forEach((l) => {
      const cls = unit === 'Grammar' ? 'grammar' : (unit === 'Vocabulary' ? 'vocab' : (unit === 'Functions' ? 'functions' : 'practice'));
      const card = el('article', 'card ' + cls);
      card.innerHTML =
        `<h4>${esc(l.title)}</h4><p class="muted">${l.minutes} min read</p>` +
        l.body.map((p) => `<p>${p}</p>`).join('') +
        `<div class="ex">${l.examples.map((e) => `<div class="ex-row"><span class="en">${esc(e.en)}</span><span class="note">${esc(e.note)}</span><button class="mini" data-say="${esc(e.en)}">Listen</button></div>`).join('')}</div>` +
        `<p class="tip"><b>Tip:</b> ${esc(l.tip)}</p>` +
        ((showAr() && typeof AR_LESSONS !== 'undefined' && AR_LESSONS[l.id]) ? arLine(esc(AR_LESSONS[l.id])) : '');
      wrap.appendChild(card);
    });
  });
  wrap.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => speak(b.dataset.say)));
}

/* ---------- mistakes ---------- */
function trackAnswer(q, right) {
  state.miss = state.miss || {};
  if (right) { if (state.miss[q.q]) delete state.miss[q.q]; return; }
  const e = state.miss[q.q] || { n: 0, q: q };
  e.n++; e.q = q;
  state.miss[q.q] = e;
}

function mistakeList() {
  const m = state.miss || {};
  return Object.keys(m).map((k) => m[k]).filter((e) => e && e.q).sort((a, b) => b.n - a.n);
}

function renderMistakes() {
  const all = mistakeList();
  if (!all.length) return '';
  const items = all.slice(0, 8);
  return `<div class="card"><h4>Your mistakes (${all.length})</h4>
    <p class="muted">Questions you answered wrongly. A question leaves this list once you answer it correctly. Most repeated first.</p>
    ${items.map((e) => `<div class="examq"><p><b>${esc(e.q.q)}</b></p>
      <p class="muted">Correct answer: <span class="ok">${esc(e.q.o[e.q.a])}</span> &middot; missed ${e.n} time${e.n === 1 ? '' : 's'}</p>
      <p class="muted">${esc(e.q.w)}</p></div>`).join('')}
    <div class="row-actions"><button class="btn small" id="drill-miss">Practise these again</button><button class="mini" id="clear-miss">Clear the list</button></div></div>`;
}

function wireMistakes() {
  const d = document.getElementById('drill-miss');
  if (d) d.addEventListener('click', () => {
    const items = mistakeList().map((e) => e.q);
    quizState = { items: shuffle(items).slice(0, 10), i: 0, score: 0, answered: false };
    renderQuiz();
  });
  const c = document.getElementById('clear-miss');
  if (c) c.addEventListener('click', () => { state.miss = {}; save(); renderQuiz(); });
}

/* ---------- practice ---------- */
let quizState = { items: [], i: 0, score: 0, answered: false };

function startQuiz() {
  quizState = { items: shuffle(QUIZ).slice(0, 10), i: 0, score: 0, answered: false };
  renderQuiz();
}

function renderQuiz() {
  const box = $('#quiz');
  const q = quizState.items[quizState.i];
  if (!q) {
    box.innerHTML = `<div class="card"><h4>Session finished</h4><p>You scored <b>${quizState.score} / ${quizState.items.length}</b>.</p><button class="btn" id="again">Another set</button></div>` + renderMistakes();
    $('#again').addEventListener('click', startQuiz);
    wireMistakes();
    return;
  }
  quizState.answered = false;
  box.innerHTML = renderMistakes() + `<div class="card"><p class="muted">${q.u} - question ${quizState.i + 1} of ${quizState.items.length}</p>
    <h4>${esc(q.q)}</h4><div class="opts">${q.o.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
    <div id="fb" class="fb" hidden></div></div>`;
  box.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => answer(parseInt(b.dataset.k, 10))));
  wireMistakes();
}

function answer(k) {
  if (quizState.answered) return;
  quizState.answered = true;
  const q = quizState.items[quizState.i];
  const right = k === q.a;
  trackAnswer(q, right);
  state.stats.total++; if (right) state.stats.correct++;
  if (right) quizState.score++;
  if (!state.stats.days.includes(today())) state.stats.days.push(today());
  save();
  document.querySelectorAll('#quiz .opt').forEach((b) => {
    const kk = parseInt(b.dataset.k, 10);
    if (kk === q.a) b.classList.add('right');
    else if (kk === k) b.classList.add('wrong');
    b.disabled = true;
  });
  const fb = $('#fb');
  fb.hidden = false;
  const arq2 = (showAr() && arWhy(q)) ? arLine(esc(arWhy(q))) : '';
  fb.innerHTML = `<p class="${right ? 'ok' : 'no'}">${right ? 'Correct.' : 'Not quite.'} ${esc(q.w)}</p>` + arq2 + `
    <button class="btn" id="next-q">${quizState.i + 1 < quizState.items.length ? 'Next question' : 'See score'}</button>`;
  $('#next-q').addEventListener('click', () => { quizState.i++; renderQuiz(); });
}

/* ---------- listening ---------- */
function renderListen() {
  const box = $('#listen');
  box.innerHTML = LISTEN.map((l, i) => `<div class="card row"><div><p class="muted">Sentence ${i + 1}</p>
    <p class="hidden-text" id="lt-${l.id}" hidden>${esc(l.text)}${arAudio(l.id) ? arLine(esc(arAudio(l.id))) : ''}</p></div>
    <div class="row-actions"><button class="btn small" data-play="${l.id}">Play</button>
    <button class="mini" data-slow="${l.id}">Slow</button>
    <button class="mini" data-show="${l.id}">Show text</button></div></div>`).join('');
  box.querySelectorAll('[data-play]').forEach((b) => b.addEventListener('click', () => {
    const item = LISTEN.find((x) => x.id === b.dataset.play); speak(item.text);
  }));
  box.querySelectorAll('[data-slow]').forEach((b) => b.addEventListener('click', () => {
    const item = LISTEN.find((x) => x.id === b.dataset.slow); speak(item.text, 0.7);
  }));
  box.querySelectorAll('[data-show]').forEach((b) => b.addEventListener('click', () => {
    const p = document.getElementById('lt-' + b.dataset.show); p.hidden = !p.hidden;
    b.textContent = p.hidden ? 'Show text' : 'Hide text';
  }));
}

/* ---------- speaking ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

function renderSpeak() {
  const box = $('#speak');
  if (!SR) {
    box.innerHTML = `<div class="card"><h4>Pronunciation practice needs Chrome</h4>
      <p>The microphone recognition this uses is not available in this browser. Chrome on Android or on a computer supports it. Everything else on this site still works.</p></div>`;
    return;
  }
  box.innerHTML = `<p class="muted">Listen to the sentence, then say it. The browser listens and marks the words it heard.</p>` +
    SPEAK.map((s) => `<div class="card" id="sp-${s.id}">
      <p class="target">${esc(s.text)}</p>${arAudio(s.id) ? arLine(esc(arAudio(s.id))) : ''}
      <div class="row-actions"><button class="mini" data-model="${s.id}">Hear it</button>
      <button class="btn small" data-rec="${s.id}">Say it</button></div>
      <div class="result" id="res-${s.id}"></div></div>`).join('');
  box.querySelectorAll('[data-model]').forEach((b) => b.addEventListener('click', () => {
    speak(SPEAK.find((x) => x.id === b.dataset.model).text, 0.9);
  }));
  box.querySelectorAll('[data-rec]').forEach((b) => b.addEventListener('click', () => record(b.dataset.rec, b)));
}

function normalise(text) {
  return text.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
}

function record(id, btn) {
  const item = SPEAK.find((x) => x.id === id);
  const out = document.getElementById('res-' + id);
  const rec = new SR();
  rec.lang = 'en-GB'; rec.interimResults = false; rec.maxAlternatives = 1;
  btn.disabled = true; btn.textContent = 'Listening...';
  out.innerHTML = '<p class="muted">Speak now.</p>';
  let done = false;
  const finish = () => { if (!done) { done = true; btn.disabled = false; btn.textContent = 'Say it'; } };
  rec.onresult = (ev) => {
    const said = ev.results[0][0].transcript;
    const target = normalise(item.text), heard = normalise(said);
    const hits = target.map((w) => heard.includes(w));
    const score = Math.round((hits.filter(Boolean).length / target.length) * 100);
    out.innerHTML = `<p class="muted">You said: ${esc(said)}</p>
      <p class="words">${item.text.split(/\s+/).map((w, k) => `<span class="${hits[k] ? 'hit' : 'miss'}">${esc(w)}</span>`).join(' ')}</p>
      <p class="${score >= 80 ? 'ok' : 'no'}">${score}% of the words were recognised.${score >= 80 ? ' Clear.' : ' Green words were heard, red ones were not.'}</p>`;
    finish();
  };
  rec.onerror = (e) => { out.innerHTML = `<p class="no">The microphone did not give a result (${esc(e.error)}). Allow microphone access and try again.</p>`; finish(); };
  rec.onend = finish;
  try { rec.start(); } catch (e) { out.innerHTML = '<p class="no">Could not start the microphone.</p>'; finish(); }
}

/* ---------- words (FSRS) ---------- */
let wordSession = null;

function seedCards() {
  let added = false;
  DECK.forEach((v) => { if (!state.v[v.w]) { state.v[v.w] = { S: 0, D: 0, reps: 0, lapses: 0, last: 0, due: 0 }; added = true; } });
  if (added || !state.seeded) { state.seeded = true; save(); }
}

function pickCard() {
  const now = Date.now();
  const due = DECK.filter((v) => { const c = state.v[v.w]; return !c || !c.reps || c.due <= now; });
  if (!due.length) return null;
  const fresh = due.filter((v) => !(state.v[v.w] && state.v[v.w].reps));
  return (fresh.length ? fresh : due)[Math.floor(Math.random() * (fresh.length ? fresh.length : due.length))];
}

function renderWords() {
  seedCards();
  const box = $('#words');
  const due = dueCount();
  const learned = DECK.filter((v) => state.v[v.w] && state.v[v.w].reps).length;
  box.innerHTML = `<div class="card"><div class="statbar">
      <div class="stat"><b>${due}</b><span>due now</span></div>
      <div class="stat"><b>${learned}</b><span>in the schedule</span></div>
      <div class="stat"><b>${DECK.length}</b><span>words in the deck</span></div>
    </div><p class="muted">The scheduler is FSRS: it estimates when you would forget each word and brings it back just before that. Rate honestly, the timing depends on it.</p>
    <button class="btn" id="start-words">${due ? 'Review now' : 'Nothing due - review anyway'}</button>
    <p class="muted" style="margin-top:10px">Arabic meaning: <button class="mini" id="ar-toggle">${showAr() ? 'hide' : 'show'}</button></p></div><div id="word-card"></div>`;
  $('#start-words').addEventListener('click', () => { wordSession = true; nextWord(); });
  $('#ar-toggle').addEventListener('click', () => { state.ar = !showAr(); save(); renderWords(); });
}

function nextWord() {
  const box = $('#word-card');
  let v = pickCard();
  if (!v) { box.innerHTML = `<div class="card"><h4>All caught up</h4><p>Every word in the deck is scheduled for later. Come back tomorrow.</p></div>`; return; }
  const c = state.v[v.w];
  box.innerHTML = `<div class="card wordcard">
    <p class="muted">${v.pos}</p>
    <h3 class="word">${esc(v.w)}</h3>
    <button class="btn" id="reveal">Show meaning</button>
    <div id="answer" hidden>
      <p class="def">${esc(v.d)}</p>
      ${showAr() && arGloss(v.w) ? `<p><span class="ar" dir="rtl">${esc(arGloss(v.w))}</span></p>` : ''}
      <p class="ex-en">${esc(v.e)}</p>
      <div class="row-actions"><button class="mini" data-say="${esc(v.e)}">Hear the example</button></div>
      <p class="muted">How did that feel?</p>
      <div class="rates">
        <button class="rate r1" data-g="1">Again</button>
        <button class="rate r2" data-g="2">Hard</button>
        <button class="rate r3" data-g="3">Good</button>
        <button class="rate r4" data-g="4">Easy</button>
      </div>
      <p class="muted" id="nextint"></p>
    </div></div>`;
  $('#reveal').addEventListener('click', () => {
    $('#answer').hidden = false; $('#reveal').hidden = true;
    const base = state.v[v.w];
    const preview = [1, 2, 3, 4].map((g) => {
      const r = review(base.reps ? base : { S: 0, D: 0, reps: 0 }, g);
      return r.interval + 'd';
    });
    $('#nextint').textContent = 'Next review: Again ' + preview[0] + ', Hard ' + preview[1] + ', Good ' + preview[2] + ', Easy ' + preview[3];
    box.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => speak(b.dataset.say)));
  box.querySelectorAll('[data-play]').forEach((b) => b.addEventListener('click', () => {
    const item = LISTEN.find((x) => x.id === b.dataset.play); if (item) speak(item.text);
  }));
  box.querySelectorAll('[data-slow]').forEach((b) => b.addEventListener('click', () => {
    const item = LISTEN.find((x) => x.id === b.dataset.slow); if (item) speak(item.text, 0.7);
  }));
  box.querySelectorAll('[data-model]').forEach((b) => b.addEventListener('click', () => {
    const item = SPEAK.find((x) => x.id === b.dataset.model); if (item) speak(item.text, 0.9);
  }));
  box.querySelectorAll('[data-rec]').forEach((b) => b.addEventListener('click', () => record(b.dataset.rec, b)));
  });
  box.querySelectorAll('.rate').forEach((b) => b.addEventListener('click', () => {
    state.v[v.w] = review(state.v[v.w], parseInt(b.dataset.g, 10));
    save(); nextWord();
  }));
}

/* ---------- units (syllabus coverage) ---------- */
function renderUnits() {
  const wrap = $('#unit-list');
  if (!wrap) return;
  const opened = state.units || {};
  wrap.innerHTML = UNITS.map((u) => `<article class="card">
        <p class="unit-n">Unit ${u.n}<span class="sem">Semester ${u.semester}</span></p>
        <h4>${esc(u.title)}</h4>
        <p class="muted">${esc(u.lead)}</p>
        <p class="muted">${u.reading.minutes} min reading &middot; ${u.vocab.length} words &middot; ${u.practice.length} practice questions${opened[u.id] ? ' &middot; <span class="ok">opened</span>' : ''}</p>
        <div class="row-actions">
          <button class="btn small" data-unit="${u.id}">Open unit ${u.n}</button>
          <button class="mini" data-practise="${u.id}">Practise this unit</button>
        </div>
      </article>`).join('');
  wrap.querySelectorAll('[data-unit]').forEach((b) => b.addEventListener('click', () => openUnit(b.dataset.unit)));
  wrap.querySelectorAll('[data-practise]').forEach((b) => b.addEventListener('click', () => startUnitQuiz(b.dataset.practise)));
}

function lessonBlock(l, label, arHtml) {
  const ar = (arHtml && showAr()) ? arLine(arHtml) : '';
  const cls = label === 'Grammar' ? 'grammar' : (label === 'Functions' ? 'functions' : '');
  return `<div class="card ${cls}"><p class="unit">${label}</p><h4>${esc(l.title)}</h4>
    <p class="muted">${l.minutes} min read</p>
    ${l.body.map((p) => `<p>${p}</p>`).join('')}
    <div class="ex">${l.examples.map((e) => `<div class="ex-row"><span class="en">${esc(e.en)}</span><span class="note">${esc(e.note)}</span><button class="mini" data-say="${esc(e.en)}">Listen</button></div>`).join('')}</div>
    <p class="tip"><b>Tip:</b> ${esc(l.tip)}</p>${ar}</div>`;
}

function questionHTML(q, id) {
  const label = q.u ? `<p class="muted">${esc(q.u)}</p>` : '';
  return `<div class="examq">${label}<p><b>${esc(q.q)}</b></p>
    <div class="opts">${q.o.map((o, k) => `<button class="opt" data-qid="${id}" data-k="${k}">${esc(o)}</button>`).join('')}</div>
    <div class="fb" id="fb-${id}" hidden></div></div>`;
}

function wireQuestions(container, list, prefix, arList) {
  container.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.qid, k = parseInt(b.dataset.k, 10);
    const i = parseInt(id.slice(prefix.length), 10);
    const q = list[i];
    if (!q) return;
    container.querySelectorAll(`.opt[data-qid="${id}"]`).forEach((x) => {
      const kk = parseInt(x.dataset.k, 10);
      if (kk === q.a) x.classList.add('right'); else if (kk === k) x.classList.add('wrong');
      x.disabled = true;
    });
    const fb = document.getElementById('fb-' + id);
    fb.hidden = false;
    const arText = (arList && arList[i]) ? arList[i] : arWhy(q);
    const arq = (showAr() && arText) ? arLine(esc(arText)) : '';
    fb.innerHTML = `<p class="${k === q.a ? 'ok' : 'no'}">${k === q.a ? 'Correct.' : 'Not quite.'} ${esc(q.w)}</p>` + arq;
    trackAnswer(q, k === q.a);
    state.stats.total++; if (k === q.a) state.stats.correct++;
    if (!state.stats.days.includes(today())) state.stats.days.push(today());
    save();
  }));
}


function unitAudioBlock(u) {
  const a = (typeof UNIT_AUDIO !== 'undefined') ? UNIT_AUDIO[u.id] : null;
  if (!a) return '';
  const listen = a.listen.map((id) => {
    const item = LISTEN.find((x) => x.id === id);
    if (!item) return '';
    return `<div class="ex-row"><span class="en">${esc(item.text)}${arAudio(id) ? arLine(esc(arAudio(id))) : ''}</span>
      <div class="row-actions"><button class="mini" data-play="${id}">Play</button><button class="mini" data-slow="${id}">Slow</button></div></div>`;
  }).join('');
  const speak = a.speak.map((id) => {
    const item = SPEAK.find((x) => x.id === id);
    if (!item) return '';
    return `<div class="ex-row"><span class="en">${esc(item.text)}${arAudio(id) ? arLine(esc(arAudio(id))) : ''}</span>
      <div class="row-actions"><button class="mini" data-model="${id}">Hear it</button>${SR ? `<button class="btn small" data-rec="${id}">Say it</button>` : ''}</div></div>
      <div class="result" id="res-${id}"></div>`;
  }).join('');
  return `<div class="card listening"><h4>Listening for this unit</h4>
      <p class="muted">Play each sentence. Slow mode is for the first listening.</p>${listen}</div>
    <div class="card speaking"><h4>Speaking for this unit</h4>
      <p class="muted">Hear the sentence, then say it and see which words the browser recognised.</p>${speak}${SR ? '' : '<p class="muted">Pronunciation practice needs Chrome; the rest works here.</p>'}</div>`;
}

function openUnit(id) {
  const u = UNITS.find((x) => x.id === id);
  if (!u) return;
  state.units = state.units || {};
  state.units[u.id] = true; save();
  const A = arUnit(u.id);
  const box = $('#unit-body');
  box.innerHTML = `<div class="row-actions" style="margin:14px 0 0"><button class="mini" id="unit-back">All units</button></div>
    <div class="hero"><span class="badge">Unit ${u.n} &middot; Semester ${u.semester}</span><h1>${esc(u.title)}</h1><p>${esc(u.lead)}</p></div>
    <div class="card reading"><h4>Reading: ${esc(u.reading.title)}</h4>
      <p class="muted">${u.reading.minutes} min &middot; written for this site</p>
      <button class="mini" id="unit-read">Hear the text</button></div>
    <div class="card passage">${u.reading.passage.map((p, i) => `<p>${esc(p)}</p>${(showAr() && A && A.reading && A.reading[i]) ? arLine(esc(A.reading[i])) : ''}`).join('')}</div>
    <div class="card reading"><h4>Comprehension</h4><div id="unit-reading-q"></div></div>
    <div class="card vocab"><h4>Vocabulary</h4>
      <p class="muted">These ${u.vocab.length} words are in the Words deck and come back on the FSRS schedule. Arabic meaning: <button class="mini" id="unit-ar">${showAr() ? 'hide' : 'show'}</button></p>
      ${u.vocab.map((v) => `<div class="ex-row"><span class="en">${esc(v.w)} <span class="muted">(${esc(v.pos)})</span></span><span class="note">${esc(v.d)}${showAr() && arGloss(v.w) ? ` <span class="ar" dir="rtl">${esc(arGloss(v.w))}</span>` : ''}<br><i>${esc(v.e)}</i></span><button class="mini" data-say="${esc(v.e)}">Listen</button></div>`).join('')}
      <div class="row-actions" style="margin-top:12px"><button class="btn small" id="unit-words">Review words now</button></div></div>
    ${lessonBlock(u.grammar, 'Grammar', A && A.grammar)}
    ${lessonBlock(u.functions, 'Functions', A && A.functions)}
    ${unitAudioBlock(u)}
    <div class="card writing"><h4>Writing task</h4><p>${esc(u.writing.prompt)}</p>
      <ul class="tips">${u.writing.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <p class="muted">Useful language</p>
      <p class="ex-en">${u.writing.useful.map(esc).join(' &middot; ')}</p>
      <textarea id="unit-draft" rows="7" placeholder="Write your answer here. It stays in this browser."></textarea>
      <p class="muted"><span id="unit-wc">0</span> words</p></div>
    <div class="card practice"><h4>Practice: ${esc(u.title)}</h4><p class="muted">Answer, then read why.</p><div id="unit-quiz"></div></div>`;

  $('#unit-back').addEventListener('click', () => go('units'));
  $('#unit-read').addEventListener('click', () => speak(u.reading.passage.join(' '), 0.95));
  $('#unit-words').addEventListener('click', () => go('words'));
  $('#unit-ar').addEventListener('click', () => { state.ar = !showAr(); save(); openUnit(u.id); });
  box.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', () => speak(b.dataset.say)));

  const qbox = $('#unit-reading-q');
  qbox.innerHTML = u.reading.questions.map((q, i) => questionHTML(q, 'rq' + i)).join('');
  wireQuestions(qbox, u.reading.questions, 'rq');

  const pq = $('#unit-quiz');
  pq.innerHTML = u.practice.map((q, i) => questionHTML(q, 'pq' + i)).join('');
  wireQuestions(pq, u.practice, 'pq');

  const draft = $('#unit-draft');
  const key = 'bac-draft-' + u.id;
  draft.value = localStorage.getItem(key) || '';
  const count = () => { $('#unit-wc').textContent = draft.value.trim() ? draft.value.trim().split(/\s+/).length : 0; };
  count();
  draft.addEventListener('input', () => { localStorage.setItem(key, draft.value); count(); });

  go('unit');
  window.scrollTo(0, 0);
}

function startUnitQuiz(id) {
  const u = UNITS.find((x) => x.id === id);
  if (!u) return;
  quizState = { items: shuffle(u.practice.concat(u.reading.questions)).slice(0, 10), i: 0, score: 0, answered: false };
  go('practice');
  renderQuiz();
}

/* ---------- exam ---------- */
function examPapers() {
  const list = [EXAM];
  if (typeof EXAM2 !== 'undefined' && EXAM2) list.push(EXAM2);
  if (typeof EXAM3 !== 'undefined' && EXAM3) list.push(EXAM3);
  return list;
}

function renderExam() {
  const papers = examPapers();
  const box = $('#exam');
  if (papers.length < 2) { renderExamPaper(papers[0], box, 'bac-draft'); return; }
  box.innerHTML = `<div class="card"><h4>${papers.length} papers</h4>
      <p class="muted">Each one is written for this site, in the shape of the national reading and writing test. Thirty-five minutes each, and your draft is kept per paper.</p>
      <div class="row-actions">${papers.map((p, i) => `<button class="btn small" data-paper="${i}">${esc(p.title)}</button>`).join('')}</div>
    </div><div id="exam-paper"></div>`;
  box.querySelectorAll('[data-paper]').forEach((b) => b.addEventListener('click', () => {
    const i = parseInt(b.dataset.paper, 10);
    renderExamPaper(papers[i], $('#exam-paper'), i === 0 ? 'bac-draft' : 'bac-draft-p' + (i + 1));
    window.scrollTo(0, 0);
  }));
}

function renderExamPaper(ex, box, draftKey) {
  box.innerHTML = `<div class="card"><h4>${esc(ex.title)}</h4>
    <p class="muted">${ex.minutes} minutes - original practice, written for this site</p>
    <button class="mini" id="read-passage">Hear the passage</button></div>
    <div class="card passage">${ex.passage.map((p, i) => `<p>${esc(p)}</p>${(showAr() && AR_EXAMS[ex.title] && AR_EXAMS[ex.title][i]) ? arLine(esc(AR_EXAMS[ex.title][i])) : ''}`).join('')}</div>
    <div class="card"><h4>Comprehension</h4><div id="exam-q"></div></div>
    <div class="card writing"><h4>Writing</h4><p>${esc(ex.writing.prompt)}</p>${(showAr() && typeof AR_EXAM_PROMPTS !== 'undefined' && AR_EXAM_PROMPTS[ex.title]) ? arLine(esc(AR_EXAM_PROMPTS[ex.title])) : ''}
      <ul class="tips">${ex.writing.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <textarea id="draft" rows="8" placeholder="Write your answer here. It stays in this browser."></textarea>
      <p class="muted"><span id="wc">0</span> words</p></div>`;
  $('#read-passage').addEventListener('click', () => speak(ex.passage.join(' '), 0.95));
  const qbox = $('#exam-q');
  qbox.innerHTML = ex.questions.map((q, i) => `<div class="examq" data-i="${i}"><p><b>${i + 1}.</b> ${esc(q.q)}</p>
    <div class="opts">${q.o.map((o, k) => `<button class="opt" data-q="${i}" data-k="${k}">${esc(o)}</button>`).join('')}</div>
    <div class="fb" id="efb-${i}" hidden></div></div>`).join('');
  qbox.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
    const i = parseInt(b.dataset.q, 10), k = parseInt(b.dataset.k, 10);
    const q = ex.questions[i];
    qbox.querySelectorAll(`[data-q="${i}"]`).forEach((x) => {
      const kk = parseInt(x.dataset.k, 10);
      if (kk === q.a) x.classList.add('right'); else if (kk === k) x.classList.add('wrong');
      x.disabled = true;
    });
    const fb = document.getElementById('efb-' + i);
    fb.hidden = false; fb.innerHTML = `<p class="${k === q.a ? 'ok' : 'no'}">${esc(q.w)}</p>`;
    trackAnswer(q, k === q.a);
    state.stats.total++; if (k === q.a) state.stats.correct++;
    if (!state.stats.days.includes(today())) state.stats.days.push(today());
    save();
  }));
  const draft = $('#draft');
  draft.value = localStorage.getItem(draftKey) || '';
  const count = () => { $('#wc').textContent = draft.value.trim() ? draft.value.trim().split(/\s+/).length : 0; };
  count();
  draft.addEventListener('input', () => { localStorage.setItem(draftKey, draft.value); count(); });
}

/* ---------- install + boot ---------- */
let installEvent = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); installEvent = e;
  const b = $('#install'); if (b) b.hidden = false;
});
function wireInstall() {
  const b = $('#install');
  if (!b) return;
  b.addEventListener('click', async () => {
    if (!installEvent) { toast('Open the browser menu and choose "Add to Home screen".'); return; }
    installEvent.prompt(); await installEvent.userChoice; installEvent = null; b.hidden = true;
  });
}

function boot() {
  document.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => go(t.dataset.view)));
  document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => go(b.dataset.goto)));
  renderLessons(); renderUnits(); renderListen(); renderSpeak(); startQuiz(); renderHome(); renderGames(); wireInstall();
  if ('serviceWorker' in navigator) {
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then((reg) => {
      if (reg) reg.update().catch(() => {});
    }).catch(() => {});
  }
  document.getElementById('year').textContent = new Date().getFullYear();
  applyTheme();
  const tb = document.getElementById('theme');
  if (tb) tb.addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme(); });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

/* ---------- games ---------- */
const BEST_KEY = 'bac-anglais-best';
let rf = { left: 45, score: 0, streak: 0, timer: null, lock: false, q: null };

function best() { return parseInt(localStorage.getItem(BEST_KEY) || '0', 10); }

function rfPickQuestion() {
  if (Math.random() < 0.5) {
    const q = QUIZ[Math.floor(Math.random() * QUIZ.length)];
    const order = shuffle(q.o.map((t, i) => ({ t, i })));
    return { prompt: q.q, opts: order.map((o) => o.t), ans: order.findIndex((o) => o.i === q.a), why: q.w };
  }
  const v = DECK[Math.floor(Math.random() * DECK.length)];
  const wrong = shuffle(DECK.filter((x) => x.w !== v.w)).slice(0, 3).map((x) => x.d);
  const opts = shuffle([v.d, ...wrong]);
  return { prompt: 'What does "' + v.w + '" mean?', opts, ans: opts.indexOf(v.d), why: v.w + ': ' + v.d };
}

function renderGames() {
  $('#rf-best').textContent = best();
  const start = $('#rf-start');
  const sb = $('#sb-start');
  if (start) start.onclick = startRapid;
  if (sb) sb.onclick = startSentence;
}

function startRapid() {
  rf = { left: 45, score: 0, streak: 0, timer: null, lock: false, q: null };
  $('#rf-score').textContent = '0';
  $('#rf-streak').textContent = '0';
  $('#rf-time').textContent = '45';
  $('#rf-play').innerHTML = '<div id="rf-q"></div>';
  clearInterval(rf.timer);
  rf.timer = setInterval(() => {
    rf.left--;
    $('#rf-time').textContent = Math.max(0, rf.left);
    if (rf.left <= 0) endRapid();
  }, 1000);
  nextRapid();
}

function nextRapid() {
  if (rf.left <= 0) return;
  rf.lock = false;
  rf.q = rfPickQuestion();
  const box = $('#rf-q');
  if (!box) return;
  box.innerHTML = `<p class="muted">${esc(rf.q.prompt)}</p><div class="opts">${rf.q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
  box.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
    if (rf.lock) return;
    rf.lock = true;
    const k = parseInt(b.dataset.k, 10);
    const right = k === rf.q.ans;
    b.classList.add(right ? 'right' : 'wrong');
    if (right) { rf.score++; rf.streak++; } else { rf.streak = 0; }
    $('#rf-score').textContent = rf.score;
    $('#rf-streak').textContent = rf.streak;
    setTimeout(nextRapid, right ? 260 : 900);
  }));
}

function endRapid() {
  clearInterval(rf.timer);
  const b = Math.max(best(), rf.score);
  localStorage.setItem(BEST_KEY, String(b));
  $('#rf-best').textContent = b;
  $('#rf-play').innerHTML = `<div class="card" style="margin:0;background:#0f1930">
    <h4>Time</h4><p>You scored <b>${rf.score}</b> with a best streak of <b>${rf.streak}</b>.</p>
    <p class="muted">Your best on this device: ${b}. There are no other players and no leaderboard - it is only you against your own best.</p>
    <button class="btn" id="rf-again">Play again</button></div>`;
  $('#rf-again').addEventListener('click', startRapid);
}

const SENTENCES = [
  'I have studied English for three years.',
  'If I had more time, I would read more books in English.',
  'The homework was given to us on Monday.',
  'She told me she had already finished the project.',
  'You should revise a little every day instead of everything at once.',
  'The film was so boring that I fell asleep.',
  'In my opinion, learning a language takes patience.',
  'I am looking forward to the summer holidays.'
];

let sbState = null;

function startSentence() {
  const text = SENTENCES[Math.floor(Math.random() * SENTENCES.length)];
  const words = text.split(' ');
  sbState = { text, words, picked: [] };
  const pool = shuffle(words.map((w, i) => ({ w, i })));
  $('#sb-play').innerHTML = `<p class="muted">Build the sentence:</p>
    <div class="answer-line" id="sb-answer"></div>
    <div class="pool" id="sb-pool">${pool.map((p) => `<button class="chip" data-i="${p.i}">${esc(p.w)}</button>`).join('')}</div>
    <div class="row-actions" style="margin-top:12px">
      <button class="mini" id="sb-check">Check</button>
      <button class="mini" id="sb-clear">Clear</button>
      <button class="mini" id="sb-hint">Hear it</button>
    </div>
    <div id="sb-fb"></div>`;
  const answer = $('#sb-answer');
  const draw = () => {
    answer.innerHTML = sbState.picked.length
      ? sbState.picked.map((i) => `<button class="chip picked" data-r="${i}">${esc(words[i])}</button>`).join('')
      : '<span class="muted">Tap words below</span>';
    answer.querySelectorAll('[data-r]').forEach((b) => b.addEventListener('click', () => {
      sbState.picked = sbState.picked.filter((x) => x !== parseInt(b.dataset.r, 10));
      document.querySelectorAll(`#sb-pool [data-i="${b.dataset.r}"]`).forEach((p) => { p.disabled = false; p.style.opacity = 1; });
      draw();
    }));
  };
  draw();
  document.querySelectorAll('#sb-pool .chip').forEach((b) => b.addEventListener('click', () => {
    sbState.picked.push(parseInt(b.dataset.i, 10));
    b.disabled = true; b.style.opacity = .35;
    draw();
  }));
  $('#sb-clear').addEventListener('click', () => startSentence());
  $('#sb-hint').addEventListener('click', () => speak(text, 0.9));
  $('#sb-check').addEventListener('click', () => {
    const made = sbState.picked.map((i) => words[i]).join(' ');
    const fb = $('#sb-fb');
    if (made === text) {
      fb.innerHTML = `<p class="ok">Correct. That is the sentence.</p><button class="btn" id="sb-next">Another one</button>`;
      $('#sb-next').addEventListener('click', startSentence);
    } else {
      fb.innerHTML = `<p class="no">Not yet. You wrote: ${esc(made)}</p>`;
    }
  });
}
