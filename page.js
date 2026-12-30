{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const clock = t => [t / 3600, t / 60 % 60, t % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const DIMS = ['History', 'Field', 'State', 'Progress'], COL = ['var(--h)', 'var(--f)', 'var(--s)', 'var(--p)'];
const LONG = ['Procedural history retrospection', 'Surgical field perception', 'Procedural state understanding', 'Procedural progress anticipation'];
const SHOWN = ['GPT-5.4 mini', 'GPT-5.6-Sol', 'Gemini-3.7-Flash', 'Qwen3.8-Max', 'Qwen3-VL-32B', 'Qwen3.6-27B', 'Qwen3.5-27B', 'HealthGPT-Pro-27B'];
const CATS = [
  ['AO', 0, 'Anatomical outcome tracking', 'Identify the anatomical result of an earlier action.'],
  ['DR', 0, 'Decision rationale explanation', 'Explain why an earlier operative decision was made.'],
  ['OS', 0, 'Operative segment summarization', 'Summarize how a sequence of actions unfolded over a preceding segment.'],
  ['PE', 0, 'Prior event retrieval', 'Recall a specific earlier event, action, step or instrument use.'],
  ['AT', 1, 'Anatomy and tissue identification', 'Identify a structure, tissue, layer or plane visible when the question is asked.'],
  ['IN', 1, 'Instrument and material recognition', 'Identify an instrument, device or material in the operative field.'],
  ['SR', 1, 'Spatial relation perception', 'Determine how instruments and structures are placed relative to each other.'],
  ['FC', 1, 'Field condition assessment', 'Characterize tissue tension, perfusion, bleeding or visibility.'],
  ['SP', 2, 'Step and phase localization', 'Locate the current point in the surgical workflow.'],
  ['OA', 2, 'Operative action interpretation', 'Identify the maneuver or instrument-tissue interaction under way.'],
  ['OI', 2, 'Operative intent inference', 'Infer the immediate objective of an ongoing action.'],
  ['RA', 2, 'Readiness assessment', 'Decide whether the current state allows a proposed action.'],
  ['ST', 2, 'Surgical technique analysis', 'Describe how a maneuver is performed.'],
  ['PC', 3, 'Prerequisite condition verification', 'Identify what must be checked or corrected before a planned action.'],
  ['RP', 3, 'Risk and precaution anticipation', 'Anticipate a complication, a structure at risk or a precaution.'],
  ['WT', 3, 'Workflow transition prediction', 'Predict what comes next in the procedure.']];
const SRC = {rarp: ['PSI-AVA', 'Robot-assisted radical prostatectomy'], lc: ['Cholec80', 'Laparoscopic cholecystectomy'], ets: ['PitVQA', 'Endoscopic transsphenoidal surgery'], 
  kidney: ['SVU-31K', 'Partial nephrectomy, instructional video'], lung: ['SVU-31K', 'Thoracoscopic lobectomy, instructional video'],
  uterus: ['SurgeryVideoQA', 'Abdominal hysterectomy, instructional video']};

function segment(el, names, on) {
  el.innerHTML = names.map(n => `<button type="button" aria-pressed="false">${esc(n)}</button>`).join('');
  const set = i => { [...el.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); on(i); };
  [...el.children].forEach((b, i) => b.addEventListener('click', () => set(i)));
  set(0);
}

// Plays the observed footage, stops at the query, and shows later footage only on request.
function player(host, id, autoplay) {
  const c = CLIPS[id], x = 100 * c.t / c.d, src = SRC[id.split('-')[0]];
  host.innerHTML = `<div class="player"><div class="screen"><video muted playsinline preload="metadata" poster="media/${id}.jpg" src="media/${id}.mp4" aria-label="Surgical clip ending when the question is asked"></video><span class="badge"></span></div>
  <div class="under"><div class="track"><i style="width:${x}%"></i><u style="left:${x}%"></u></div>
  <div class="ends"><span>Video so far</span><span>Asked at ${clock(c.t)} of ${clock(c.d)}</span></div>
  <p class="from">${src[1]}, ${src[0]}</p>
  <div class="row"><button type="button" class="play">Play last ${c.pre} s</button><button type="button" class="next"${c.post ? '' : ' hidden'}>Reveal next ${c.post} s</button></div></div></div>`;
  const v = host.querySelector('video'), badge = host.querySelector('.badge');
  let after = false;
  const label = () => {
    const left = Math.max(0, Math.ceil(c.pre - v.currentTime));
    const stop = !after && (v.ended || (v.paused && v.currentTime === 0));
    badge.className = 'badge' + (after ? ' after' : stop ? ' stop' : '');
    badge.textContent = after ? `${Math.floor(v.currentTime)} s later, not shown to models` : stop ? `Question asked at ${clock(c.t)}` : `Question in ${left} s`;
  };
  const start = later => {
    if (after !== later || !v.src) { after = later; v.src = `media/${id}${later ? '-after' : ''}.mp4`; }
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  ['timeupdate', 'ended', 'play', 'loadedmetadata'].forEach(e => v.addEventListener(e, label));
  host.querySelector('.play').addEventListener('click', () => start(false));
  host.querySelector('.next').addEventListener('click', () => start(true));
  label();
  if (autoplay && !calm) v.play().catch(() => {});
}

function question(host, s, d, extra) {
  host.className = 'qa';
  host.style.setProperty('--c', COL[d]);
  host.innerHTML = `<div class="dim">${extra || LONG[d]}</div><h3>${esc(s.q)}</h3>
  <div class="opts">${s.o.map((o, i) => `<button type="button"><b>${'ABCDEFGH'[i]}</b><span>${esc(o)}</span></button>`).join('')}</div>
  <div class="verdict" aria-live="polite"><button type="button" class="show">Show answer</button></div>`;
  const opts = [...host.querySelectorAll('.opts button')], ref = s.a.charCodeAt(0) - 65;
  const reveal = pick => {
    opts.forEach((b, i) => { b.disabled = true; if (i === ref) b.classList.add('right'); else if (i === pick) b.classList.add('wrong'); });
    const own = pick < 0 ? '' : pick === ref ? 'Correct. ' : `You chose ${'ABCDEFGH'[pick]}. `;
    host.querySelector('.verdict').innerHTML = `<p>${own}The answer is ${s.a}. ${s.n} of 33 models answered correctly.</p>
    <div class="preds">${SHOWN.map((m, i) => `<span class="${s.p[i] === s.a ? 'y' : ''}"><b>${s.p[i]} ${s.p[i] === s.a ? '\u2713' : '\u2717'}</b>${m}</span>`).join('')}</div>${s.short ? '<p class="note">Options are shortened for display, as in the paper.</p>' : ''}`;
  };
  opts.forEach((b, i) => b.addEventListener('click', () => reveal(i)));
  host.querySelector('.show').addEventListener('click', () => reveal(-1));
}

// Sample explorer: one question per category, grouped by dimension
const LIST = CATS.map(c => [c, SAMPLES[c[0]]]);
$('cats').innerHTML = DIMS.map((d, k) => `<div class="group" style="--c:${COL[k]};--n:${CATS.filter(c => c[1] === k).length}"><h3>${LONG[k]}</h3><div class="thumbs">${LIST.map(([c, s], i) => c[1] === k ? `<button type="button" data-i="${i}"><span class="pic"><img src="media/${s.clip}.jpg" alt="" loading="lazy"></span><span class="cap">${c[2]} (${c[0]})</span></button>` : '').join('')}</div></div>`).join('');
let cur = 0;
const pick = i => {
  cur = (i + LIST.length) % LIST.length;
  const [c, s] = LIST[cur];
  $('grid').hidden = true;
  $('viewer').hidden = false;
  player($('samplePlayer'), s.clip, true);
  question($('sampleQ'), s, c[1], `${c[2]}<br><span style="color:var(--soft);font-weight:400">${c[3]}</span>`);
};
const showGrid = () => { $('viewer').hidden = true; $('grid').hidden = false; $('samplePlayer').innerHTML = ''; };
$('cats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick(+b.dataset.i); scrollTo({top: 0, behavior: 'instant'}); $('back').focus({preventScroll: true}); } });
$('back').addEventListener('click', () => { showGrid(); $('cats').querySelector(`[data-i="${cur}"]`).focus(); });
$('prevS').addEventListener('click', () => pick(cur - 1));
$('nextS').addEventListener('click', () => pick(cur + 1));
// Thumbnails play while pointed at
if (!calm) $('cats').querySelectorAll('button').forEach(b => {
  b.addEventListener('mouseenter', () => {
    const v = Object.assign(document.createElement('video'), {muted: true, loop: true, playsInline: true, src: `media/${LIST[b.dataset.i][1].clip}.mp4`});
    b.querySelector('.pic').append(v);
    v.play().catch(() => {});
  });
  b.addEventListener('mouseleave', () => b.querySelector('video')?.remove());
});
const wall = $('wall'), wallText = () => { $('wallBtn').textContent = wall.paused ? 'Play background' : 'Pause background'; };
['play', 'pause'].forEach(e => wall.addEventListener(e, wallText));
$('wallBtn').addEventListener('click', () => wall.paused ? wall.play() : wall.pause());
if (!calm) wall.play().catch(() => {});
wallText();

// Leaderboard
const models = ROWS.slice(1);
const HEAD = ['Model', 'Group', 'Size', ...CATS.map(c => c[0]), 'Micro', 'Macro'], GROUPS = ['All models', 'Proprietary', 'Medical', 'Generalist'];
let sort = 19, desc = true, group = 0;
const max = HEAD.map((_, i) => Math.max(...models.map(r => +r[i] || 0))), min = HEAD.map((_, i) => Math.min(...ROWS.map(r => +r[i] || 99)));
const size = s => parseFloat(s) || -1;
// Rank by Micro accuracy over all models, whatever the current sort
const place = new Map(models.map(r => [r, 1 + models.filter(o => o[19] > r[19]).length]));
function board() {
  const rows = models.filter(r => !group || r[1] === GROUPS[group]).sort((a, b) => {
    const d = sort === 2 ? size(a[2]) - size(b[2]) : sort < 2 ? a[sort].localeCompare(b[sort]) : a[sort] - b[sort];
    return desc ? -d : d;
  });
  const cell = (r, i) => {
    if (i < 3) return `<td class="${i ? 'l' : 'name'}">${i === 2 && !size(r[2]) || i === 2 && size(r[2]) < 0 ? '–' : (i ? '' : `<span class="rk${place.get(r) < 4 ? ' lead' : ''}">${place.get(r) || '–'}</span>`) + esc(r[i])}</td>`;
    const k = Math.max(0, (r[i] - min[i]) / (max[i] - min[i]));
    return `<td style="background:rgba(87,217,195,${(k * .4).toFixed(2)});${i > 18 ? 'font-weight:700' : ''}">${r[i].toFixed(1)}</td>`;
  };
  $('lb').innerHTML = `<thead><tr class="dims"><td colspan="3"></td>${DIMS.map((d, k) => `<th scope="colgroup" colspan="${CATS.filter(c => c[1] === k).length}" style="--c:${COL[k]}">${d}</th>`).join('')}<th scope="colgroup" colspan="2" style="--c:var(--ink)">Overall</th></tr><tr>${HEAD.map((h, i) => `<th class="${i ? i < 3 ? 'l' : '' : 'name'}" ${i === sort ? `aria-sort="${desc ? 'descending' : 'ascending'}"` : ''}><button type="button" data-i="${i}" title="${i > 2 && i < 19 ? CATS[i - 3][2] : h}">${h}</button></th>`).join('')}</tr></thead><tbody>${rows.concat([ROWS[0]]).map(r => `<tr>${HEAD.map((_, i) => cell(r, i)).join('')}</tr>`).join('')}</tbody>`;
}
segment($('lbTabs'), GROUPS, i => { group = i; board(); });
$('lb').addEventListener('click', e => {
  const b = e.target.closest('th button');
  if (!b) return;
  const i = +b.dataset.i;
  desc = i === sort ? !desc : i > 1;
  sort = i;
  board();
  $('lb').querySelector(`button[data-i="${i}"]`).focus({preventScroll: true});
});

$('copy').addEventListener('click', async e => {
  try { await navigator.clipboard.writeText($('bib').textContent); e.target.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('bib')); e.target.textContent = 'Selected'; }
});

// One view at a time; every view and tab has its own address
const order = [['samples', 'Samples'], ['statistics', 'What is in it'], ['construction', 'How it was built'], ['results', 'Leaderboard'], ['operation', 'Demo'], ['cite', 'Release and citation']];
const views = [...document.querySelectorAll('.view')];
function route(e) {
  const id = location.hash.slice(1);
  const panel = document.querySelector(`.panel[data-id="${CSS.escape(id)}"]`);
  const view = panel ? panel.closest('.view') : views.find(v => v.dataset.view === id) || views[0];
  const show = panel || view.querySelector('.panel');
  document.querySelectorAll('video').forEach(v => { if (e) v.pause(); });
  views.forEach(v => v.classList.toggle('on', v === view));
  view.querySelectorAll('.panel').forEach(p => p.classList.toggle('on', p === show));
  document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === view.dataset.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  view.querySelectorAll('.tabs a').forEach(a => a.hash.slice(1) === show.dataset.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  const next = order[order.findIndex(o => o[0] === show?.dataset.id || o[0] === view.dataset.view) + 1], go = view.querySelector('.onward a');
  if (go && next) { go.hash = next[0]; go.textContent = `Next: ${next[1]}`; }
  if (id === 'categories' || id === 'samples') showGrid();
  if (e && view === views[0] && !calm) wall.play().catch(() => {});
  document.querySelectorAll('[data-nav][aria-current], .view.on .tabs [aria-current]').forEach(a => {
    a.parentElement.scrollLeft += a.getBoundingClientRect().left - a.parentElement.getBoundingClientRect().left - 40;
  });
  if (e) scrollTo({top: 0, behavior: 'instant'});
}
document.documentElement.classList.add('js');
addEventListener('hashchange', route);
route();
}
