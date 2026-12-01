// Problem Pathfinder: expeditions of five multi-step word problems, with hints and worked solutions.
import { Classroom, creditsFor, creditCap, gradeLabel, fmtNum } from './classroom.js';
import { $, $$, esc, pick, store, Sfx, buzz, confetti, toast, gradePicker, show, muteButton } from './kit.js';
import { sameNum, GRADE_COURSES } from './mathlib.js';
import { makeProblem, cleanAnswer } from './problems.js';

Classroom.init({ id: 'problem-pathfinder', subject: 'math', title: 'Problem Pathfinder' });
const db = store('pathfinder');
const state = {
  grade: db.get('grade', null),
  trips: db.get('trips', {}), // { grade: expeditions completed }
  stats: db.get('stats', { solved: 0, first: 0, tried: 0 }),
  journal: db.get('journal', []), // last 40 solved problems
};
const save = () => Object.entries(state).forEach(([k, v]) => db.set(k, v));
const STOPS = 5, PER_SUMMIT = 5;

/* ───────────── trail map ───────────── */

function trailSvg(done) {
  // A winding path with 5 camps per summit; shows the current leg of the climb.
  const leg = Math.floor(done / PER_SUMMIT), into = done % PER_SUMMIT;
  const pts = Array.from({ length: PER_SUMMIT + 1 }, (_, i) => [40 + i * 104, 140 - i * 22 + (i % 2 ? -18 : 14)]);
  const d = pts.map(([x, y], i) => (i ? `L${x} ${y}` : `M${x} ${y}`)).join(' ');
  const passed = pts.slice(0, into + 1).map(([x, y], i) => (i ? `L${x} ${y}` : `M${x} ${y}`)).join(' ');
  return `
    <path d="M0 170 L120 90 L210 130 L330 40 L430 110 L520 20 L600 80 V170Z" fill="rgba(255,255,255,.05)"/>
    <path d="${d}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
    ${into ? `<path d="${passed}" fill="none" stroke="#ffd35e" stroke-width="5" stroke-linecap="round"/>` : ''}
    ${pts.map(([x, y], i) => i === PER_SUMMIT
      ? `<g transform="translate(${x} ${y})"><path d="M0-34V0" stroke="#fff" stroke-width="3"/><path d="M0-34 22-27 0-20z" fill="#ff7a59"/><circle r="9" fill="#ffd35e"/></g>`
      : `<g transform="translate(${x} ${y})"><circle r="${i === into ? 13 : 10}" fill="${i < into ? '#ffd35e' : i === into ? '#fff' : '#2b4a73'}" stroke="#0b1838" stroke-width="3"/>${i === into ? '<circle r="20" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>' : ''}</g>`).join('')}
    <text x="12" y="24" fill="#cfe3ff" font-size="14" font-weight="700" font-family="Sora, sans-serif">Summit ${leg + 1}</text>`;
}

function renderHome() {
  const g = state.grade;
  $('[data-trail]').hidden = g == null;
  if (g == null) return;
  const done = state.trips[g] || 0;
  $('[data-trail-title]').textContent = `${gradeLabel(g)}${GRADE_COURSES[g] ? ` · ${GRADE_COURSES[g]}` : ''}`;
  $('[data-trail-sub]').textContent = `${done} expedition${done === 1 ? '' : 's'} done · up to ${fmtNum(creditCap(g))} credits each`;
  $('[data-start]').textContent = `Start expedition ${done + 1}`;
  $('[data-trail-svg]').innerHTML = trailSvg(done);
  $('[data-st-solved]').textContent = fmtNum(state.stats.solved);
  $('[data-st-first]').textContent = state.stats.tried ? `${Math.round((state.stats.first / state.stats.tried) * 100)}%` : '—';
  $('[data-st-summits]').textContent = Object.values(state.trips).reduce((n, t) => n + Math.floor(t / PER_SUMMIT), 0);
}

gradePicker($('[data-grades]'), {
  selected: state.grade,
  labels: GRADE_COURSES,
  onPick: g => { state.grade = g; save(); renderHome(); Sfx.tick(); $('[data-trail]').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); },
});
muteButton($('[data-mute]'));
Classroom.mount($('[data-classroom]'));
$$('[data-go]').forEach(b => b.addEventListener('click', () => { renderHome(); show(b.dataset.go); }));

/* ───────────── expedition ───────────── */

let X = null;
function startTrip() {
  const g = state.grade;
  const seen = new Set();
  const problems = [];
  for (let i = 0; i < STOPS; i++) {
    let p = makeProblem(g);
    // Prefer five different kinds of story in one expedition.
    for (let k = 0; k < 12 && seen.has(p.theme); k++) p = makeProblem(g);
    seen.add(p.theme);
    problems.push(p);
  }
  X = { grade: g, problems, i: 0, points: [], started: performance.now() };
  show('trek');
  ask();
}

function ask() {
  const p = X.problems[X.i];
  X.cur = { p, tries: 0, hints: 0, done: false };
  $('[data-stops]').innerHTML = X.problems.map((_, i) => `<span class="${i < X.i ? (X.points[i] >= 1 ? 'full' : X.points[i] > 0 ? 'part' : 'miss') : i === X.i ? 'now' : ''}">${i + 1}</span>`).join('');
  $('[data-theme]').textContent = `Stop ${X.i + 1} · ${p.theme}`;
  $('[data-text]').innerHTML = p.text;
  $('[data-ask]').innerHTML = p.ask;
  const pre = p.unit === '$';
  $('[data-pre]').textContent = pre ? '$' : '';
  $('[data-unit]').textContent = pre ? '' : p.unit;
  const inp = $('#ans');
  inp.value = '';
  inp.disabled = false;
  $('[data-form] button').disabled = false;
  $('[data-tips]').innerHTML = '';
  $('[data-feedback]').innerHTML = '';
  $('[data-feedback]').className = 'feedback';
  $('[data-solution]').hidden = true;
  $('[data-next]').hidden = true;
  updateHintBtn();
  setTimeout(() => inp.focus(), 80);
}

function updateHintBtn() {
  const left = X.cur.p.hints.length - X.cur.hints;
  const b = $('[data-hint]');
  b.hidden = X.cur.done || left <= 0;
  b.textContent = `💡 Trail hint (${left} left)`;
}

$('[data-hint]').addEventListener('click', () => {
  const c = X.cur;
  if (c.done || c.hints >= c.p.hints.length) return;
  $('[data-tips]').insertAdjacentHTML('beforeend', `<p class="tip"><b>Hint ${c.hints + 1}:</b> ${c.p.hints[c.hints]}</p>`);
  c.hints++;
  Sfx.tick();
  updateHintBtn();
});

$('[data-form]').addEventListener('submit', e => {
  e.preventDefault();
  const c = X.cur;
  if (c.done) return;
  const raw = e.target.ans.value.trim();
  if (!raw) return;
  c.tries++;
  const ok = sameNum(cleanAnswer(raw), c.p.a);
  const fb = $('[data-feedback]');
  if (ok) {
    const base = c.tries === 1 ? 1 : 0.5;
    finishStop(Math.max(base / 2, base - 0.25 * c.hints), true);
    fb.className = 'feedback feedback--ok';
    fb.innerHTML = `<b>${c.tries === 1 && !c.hints ? pick(['Right on the trail!', 'Spot on!', 'You found it!']) : 'Correct!'}</b>`;
    Sfx.good(X.i + 1);
    buzz(12);
  } else if (c.tries === 1) {
    fb.className = 'feedback feedback--no';
    fb.innerHTML = '<b>Not quite. Check your steps and try once more.</b>' + (c.hints < c.p.hints.length ? ' A trail hint might help.' : '');
    Sfx.bad();
    buzz([30, 40, 30]);
    e.target.ans.select();
  } else {
    finishStop(0, false);
    fb.className = 'feedback feedback--no';
    fb.innerHTML = `<b>The answer is ${c.p.unit === '$' ? '$' : ''}${esc(c.p.a.replace(/-/g, '−'))}${c.p.unit && c.p.unit !== '$' ? ` ${esc(c.p.unit)}` : ''}.</b> Follow the steps below.`;
    Sfx.bad();
  }
});

function finishStop(points, solved) {
  const c = X.cur;
  c.done = true;
  X.points[X.i] = points;
  state.stats.tried++;
  if (solved) {
    state.stats.solved++;
    if (c.tries === 1 && !c.hints) state.stats.first++;
    state.journal.unshift({ theme: c.p.theme, text: c.p.text, ask: c.p.ask, a: c.p.a, unit: c.p.unit, g: X.grade, at: Date.now() });
    state.journal = state.journal.slice(0, 40);
  }
  save();
  $('#ans').disabled = true;
  $('[data-form] button').disabled = true;
  updateHintBtn();
  const sol = $('[data-solution]');
  sol.innerHTML = `<h3>Worked solution</h3><ol>${c.p.steps.map(s => `<li>${s}</li>`).join('')}</ol>`;
  sol.hidden = false;
  const nx = $('[data-next]');
  nx.textContent = X.i + 1 < STOPS ? 'Next stop' : 'Make camp';
  nx.hidden = false;
  nx.focus();
}

$('[data-next]').addEventListener('click', () => {
  X.i++;
  if (X.i < STOPS) ask();
  else camp();
});
$('[data-quit]').addEventListener('click', () => {
  if (X.points.length && !confirm('Leave this expedition? It won\'t count toward your trail or credits.')) return;
  renderHome();
  show('home');
});

/* ───────────── camp ───────────── */

function camp() {
  const g = X.grade;
  const pts = X.points.reduce((a, b) => a + b, 0);
  const credits = creditsFor({ grade: g, correct: pts, answered: STOPS, target: STOPS });
  const s = Classroom.record({ grade: g, correct: Math.round(pts), answered: STOPS, target: STOPS, seconds: (performance.now() - X.started) / 1000, mode: 'expedition', credits });
  const before = state.trips[g] || 0;
  state.trips[g] = before + 1;
  save();
  const summit = state.trips[g] % PER_SUMMIT === 0;
  $('[data-c-title]').textContent = summit ? `Summit ${state.trips[g] / PER_SUMMIT} reached!` : 'Expedition complete!';
  $('[data-c-sub]').textContent = `${gradeLabel(g)} · expedition ${state.trips[g]}`;
  $('[data-c-stops]').innerHTML = X.points.map((p, i) => `<span class="${p >= 1 ? 'full' : p > 0 ? 'part' : 'miss'}" title="Stop ${i + 1}">${p >= 1 ? '★' : p > 0 ? '☆' : '·'}</span>`).join('');
  $('[data-c-score]').textContent = `${+pts.toFixed(2)} / ${STOPS}`;
  $('[data-c-credits]').textContent = `+${fmtNum(s.credits)}`;
  $('[data-c-note]').textContent = pts / STOPS < 0.5
    ? 'Expeditions need at least half the trail points to earn credits. Read the worked solutions, then try another trail.'
    : `Full points on every stop earns the full ${fmtNum(creditCap(g))} credits at this grade.`;
  show('camp');
  if (pts >= 3) { Sfx.win(); confetti({ colors: ['#ffd35e', '#ff7a59', '#3df2c4', '#8fd3ff'] }); }
  if (summit) setTimeout(() => toast('🏔️ Summit flag planted!'), 700);
}

$('[data-again]').addEventListener('click', startTrip);
$('[data-start]').addEventListener('click', startTrip);

/* ───────────── journal ───────────── */

$('[data-journal]').addEventListener('click', () => {
  $('[data-entries]').innerHTML = state.journal.length
    ? state.journal.map(j => `
      <article class="entry">
        <span class="entry__meta">${esc(j.theme)} · ${j.g === 0 ? 'K' : `Grade ${j.g}`} · ${new Date(j.at).toLocaleDateString()}</span>
        <p>${j.text} ${j.ask}</p>
        <p class="entry__a">Answer: <b>${j.unit === '$' ? '$' : ''}${esc(j.a.replace(/-/g, '−'))}${j.unit && j.unit !== '$' ? ` ${esc(j.unit)}` : ''}</b></p>
      </article>`).join('')
    : '<p class="muted center">Solve a problem and it will be logged here.</p>';
  show('journal');
});

renderHome();
show('home');
