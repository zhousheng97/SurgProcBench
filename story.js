{
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const L = 'ABCDEFGH';

// Steps that play by themselves while in view. A click on a step, or Pause, hands control to the reader.
function stepper(bar, seen, names, ms, render) {
  let i = 0, timer, on = !calm, visible = false;
  bar.innerHTML = `<button type="button" class="toggle"></button><div class="steps">${names.map((n, k) => `<button type="button" data-k="${k}"><i></i>${n}</button>`).join('')}</div>`;
  const toggle = bar.querySelector('.toggle'), dots = [...bar.querySelectorAll('.steps button')];
  const paint = () => {
    toggle.textContent = on ? 'Pause' : i === names.length - 1 ? 'Replay' : 'Play';
    bar.classList.toggle('run', on && visible);
    const cur = dots[i], box = cur.parentElement;
    box.scrollLeft += cur.getBoundingClientRect().left - box.getBoundingClientRect().left - 40;
    dots.forEach((d, k) => { d.classList.toggle('done', k < i); k === i ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current'); });
    bar.style.setProperty('--ms', ms + 'ms');
  };
  const go = k => { i = k; render(i); paint(); queue(); };
  const queue = () => {
    clearTimeout(timer);
    if (!on || !visible) return;
    timer = setTimeout(() => { if (i < names.length - 1) go(i + 1); else { on = false; paint(); } }, ms);
  };
  toggle.addEventListener('click', () => { on = !on; if (on && i === names.length - 1) go(0); else { paint(); queue(); } });
  dots.forEach(d => d.addEventListener('click', () => { on = false; go(+d.dataset.k); }));
  const eye = new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v === visible) return; visible = v; if (v && on) go(i); else { paint(); queue(); } }, {threshold: .15});
  eye.observe(seen);
  go(0);
  return {restart() { on = !calm; go(0); }};
}

function count(el, from, to) {
  const f = v => Math.round(v).toLocaleString('en-US');
  if (calm) { el.textContent = f(to); return; }
  const t0 = performance.now();
  const tick = t => { const k = Math.min(1, (t - t0) / 1300); el.textContent = f(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1 && el.isConnected) requestAnimationFrame(tick); };
  el.textContent = f(from);
  requestAnimationFrame(tick);
}

// ---------- How the dataset was built ----------
const tile = (img, name, n, i) => `<div class="tile pop" style="--i:${i}">${img ? `<img src="media/${img}.jpg" alt="">` : '<span class="teach"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M14 9l18 11-18 11z" fill="currentColor"/></svg></span>'}<b>${name}</b><small>${n}</small></div>`;
const PH = ['#5b9bea', '#d18432', '#2fa36b', '#a981de', '#a8942f', '#d9668a'], PN = ['Calot triangle dissection', 'Clipping and cutting', 'Gallbladder dissection', 'Gallbladder packaging', 'Cleaning and coagulation', 'Gallbladder retraction'];
const pct = t => 100 * t / CASE.end;
const SCENES = [
  ['Collect', 'Six public datasets', 'Four contain procedure videos and two contain instructional videos. They cover laparoscopic, endoscopic, robotic and open surgery.', 'videos in the final benchmark', 0, 422,
    () => `<div class="tiles">${tile('lc-202', 'Cholec80', '11 videos', 0)}${tile('ets-2472', 'PitVQA', '5 videos', 1)}${tile('rarp-7938', 'PSI-AVA', '4 videos', 2)}${tile('esd-854', 'CoPESD', '3 videos', 3)}${tile('cover-svqa', 'SurgeryVideoQA', '196 videos', 4)}${tile('cover-svu', 'SVU-31K', '203 videos', 5)}</div>`],
  ['Pick moments', 'Ask while the operation is under way', 'Questions fall within each stage and near its boundaries. In this gallbladder removal, blocks are phases and marks are question moments.', 'question moments across 24 videos', 0, 1994,
    () => `<div class="case"><div class="phases">${CASE.phases.map((p, i) => `<span class="grow" style="--i:${i};left:${pct(p[1])}%;width:${pct(p[2] - p[1])}%;background:${PH[i]}"></span>`).join('')}</div><div class="marks">${CASE.times.map((t, i) => `<i class="drop" style="--i:${8 + i / 3};left:${pct(t)}%"></i>`).join('')}</div><div class="ends"><span>0 min</span><span>${CASE.n} questions at ${CASE.times.length} moments</span><span>${Math.round(CASE.end / 60)} min</span></div><ul>${CASE.phases.map((p, i) => `<li><i style="background:${PH[i]}"></i>${PN[i]}</li>`).join('')}</ul></div>`],
  ['Screen', 'Keep only questions that need the video', 'For new questions, at least two of three models must agree on the answer. Any question that all three models answer correctly without the video is removed, and so are near-duplicates.', 'questions left after screening', 7005, 5339,
    () => `<div class="tests">${[['With the video', 'At least 2 of 3 models agree', 'Kept', 'ok', 0], ['Without the video', 'All 3 models still answer correctly', 'Removed', 'no', 5]].map(([h, p, r, c, i]) => `<div class="pop" style="--i:${i}"><div class="pane"><img src="media/lc-1442.jpg" alt="">${i ? '<span class="shutter"></span>' : ''}</div><b>${h}</b><p>${p}</p><em class="pop ${c}" style="--i:${i + 4}">${r}</em></div>`).join('')}</div>`],
  ['Clinical audit', 'Checked by surgical residents', 'Six licensed residents each review 50 questions in their own specialty. They endorse 96% of the answers to questions they judge relevant, and their feedback guides the final screening.', 'questions in the final benchmark', 5339, 4876,
    () => `<div class="audit">${['General surgery', 'Neurosurgery', 'Urology'].map((s, k) => `<div>${[0, 1].map(j => `<div class="doc pop" style="--i:${k * 2 + j}"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="15" r="9"/><path d="M6 46c0-12 8-18 18-18s18 6 18 18z"/><path d="M24 33v9M19.5 37.5h9" stroke="#fff" stroke-width="3"/></svg><span class="fill"><i style="--i:${k * 2 + j}"></i></span><small>50 questions</small></div>`).join('')}<b>${s}</b></div>`).join('')}</div>`]];
stepper($('buildBar'), $('build'), SCENES.map(s => s[0]), 5600, i => {
  const [, t, p, unit, a, b, draw] = SCENES[i];
  $('buildTxt').innerHTML = `<h2>${t}</h2><p>${p}</p><p class="tally"><b></b>${unit}</p>`;
  $('buildPic').innerHTML = draw();
  count($('buildTxt').querySelector('.tally b'), a, b);
});

// ---------- What is in it ----------
const N = {AO: 187, DR: 149, OS: 141, PE: 281, AT: 402, IN: 244, SR: 207, FC: 133, SP: 449, OA: 541, OI: 546, RA: 561, ST: 158, PC: 103, RP: 459, WT: 315};
const NAMES = {AO: 'Anatomical outcome tracking', DR: 'Decision rationale explanation', OS: 'Operative segment summarization', PE: 'Prior event retrieval', AT: 'Anatomy and tissue identification', IN: 'Instrument and material recognition', SR: 'Spatial relation perception', FC: 'Field condition assessment', SP: 'Step and phase localization', OA: 'Operative action interpretation', OI: 'Operative intent inference', RA: 'Readiness assessment', ST: 'Surgical technique analysis', PC: 'Prerequisite condition verification', RP: 'Risk and precaution anticipation', WT: 'Workflow transition prediction'};
const row = (n, v, top, c, txt) => `<div class="bar" style="--c:${c}"><span>${n}</span><b>${txt || v}</b><div><i style="width:${100 * v / top}%"></i></div></div>`;
const GR = [['Procedural history retrospection', 'h', '15.5%', ['AO', 'DR', 'OS', 'PE']], ['Surgical field perception', 'f', '20.2%', ['AT', 'IN', 'SR', 'FC']], ['Procedural state understanding', 's', '46.2%', ['SP', 'OA', 'OI', 'RA', 'ST']], ['Procedural progress anticipation', 'p', '18.0%', ['PC', 'RP', 'WT']]];
const sun = $('sun'), TOTAL = 4876, CX = 430, CY = 300;
const at = (r, a) => [CX + r * Math.sin(a), CY - r * Math.cos(a)].map(v => v.toFixed(1));
const wedge = (r0, r1, a0, a1) => { const big = a1 - a0 > Math.PI ? 1 : 0; return `M${at(r1, a0)}A${r1} ${r1} 0 ${big} 1 ${at(r1, a1)}L${at(r0, a1)}A${r0} ${r0} 0 ${big} 0 ${at(r0, a0)}Z`; };
const share = v => (100 * v / TOTAL).toFixed(1) + '%';
let turn = 0, inner = '', outer = '';
const tags = [];
GR.forEach(g => {
  const from = turn, sum = g[3].reduce((t, k) => t + N[k], 0);
  g[3].forEach(k => {
    const a0 = turn, a1 = turn += 2 * Math.PI * N[k] / TOTAL, mid = (a0 + a1) / 2, [x, y] = at(195, mid);
    outer += `<g class="slice" tabindex="0" role="img" aria-label="${NAMES[k]}, ${N[k]} questions" data-n="${NAMES[k]}" data-v="${N[k]}"><path d="${wedge(166, 224, a0, a1)}" fill="color-mix(in srgb,var(--${g[1]}) 42%,#0a343b)"/><text class="code" x="${x}" y="${y}">${k}</text></g>`;
    tags.push({k, mid, right: Math.sin(mid) >= 0, y: CY - 250 * Math.cos(mid)});
  });
  const short = g[0].split(' ').find(w => /history|field|state|progress/.test(w)), [x, y] = at(124, (from + turn) / 2);
  inner += `<g class="slice" tabindex="0" role="img" aria-label="${g[0]}, ${sum} questions" data-n="${g[0]}" data-v="${sum}"><path d="${wedge(84, 164, from, turn)}" fill="var(--${g[1]})"/><text class="dimn" x="${x}" y="${+y - 9}">${short[0].toUpperCase() + short.slice(1)}</text><text class="dimv" x="${x}" y="${+y + 12}">${share(sum)}</text></g>`;
});
// spread labels on each side so that none overlap
let names = '';
[true, false].forEach(side => {
  const l = tags.filter(t => t.right === side).sort((p, q) => p.y - q.y), gap = 41;
  for (let n = 0; n < 60; n++) l.forEach((t, i) => { const u = l[i + 1]; if (u && u.y - t.y < gap) { const d = (gap - u.y + t.y) / 2; t.y -= d; u.y += d; } t.y = Math.max(22, Math.min(578, t.y)); });
  l.forEach(t => {
    const w = NAMES[t.k].split(' '), cut = w.length > 3 ? 2 : w.length - 1, d = side ? 1 : -1;
    // the label column hugs the circle
    const x = CX + d * Math.max(118, Math.sqrt(Math.max(0, 250 ** 2 - (t.y - CY) ** 2)) + 4);
    names += `<g class="name"><path d="M${at(226, t.mid)}L${at(238, t.mid)}L${(x - d * 4).toFixed(1)} ${t.y.toFixed(1)}"/><text x="${(x + d * 3).toFixed(1)}" y="${(t.y - 4).toFixed(1)}" text-anchor="${side ? 'start' : 'end'}">${w.slice(0, cut).join(' ')}<tspan x="${(x + d * 3).toFixed(1)}" dy="17">${w.slice(cut).join(' ')} <tspan class="num">${N[t.k]}</tspan></tspan></text></g>`;
  });
});
sun.innerHTML = `${inner}${outer}${names}<g class="hub" aria-live="polite"><text class="hubv" x="${CX}" y="${CY - 4}"></text><text class="hubn" x="${CX}" y="${CY + 20}"></text><text class="hubn" x="${CX}" y="${CY + 38}"></text></g>`;
const hub = sun.querySelectorAll('.hub text');
const tell = g => {
  sun.classList.toggle('focusing', !!g);
  sun.querySelectorAll('.slice').forEach(e => e.classList.toggle('hit', e === g));
  const w = g ? g.dataset.n.split(' ') : ['questions'], c = w.length > 2 ? 2 : 1;
  hub[0].textContent = g ? (+g.dataset.v).toLocaleString('en-US') : '4,876';
  hub[1].textContent = w.slice(0, c).join(' ');
  hub[2].textContent = w.slice(c).join(' ');
};
sun.querySelectorAll('.slice').forEach(g => ['pointerenter', 'focus', 'click'].forEach(e => g.addEventListener(e, () => tell(g))));
sun.addEventListener('pointerleave', () => tell());
sun.addEventListener('focusout', () => tell());
const small = matchMedia('(max-width:640px)'), fit = () => sun.setAttribute('viewBox', small.matches ? '200 70 460 460' : '0 0 860 600');
small.addEventListener('change', fit); fit(); tell();
$('statTable').innerHTML = '<thead><tr><th class="l">Dimension</th><th class="l">Category</th><th>Questions</th><th>Share</th></tr></thead><tbody>' + GR.map(g => g[3].map((k, i) => `<tr><td class="l">${i ? '' : g[0]}</td><td class="l">${NAMES[k]} (${k})</td><td>${N[k]}</td><td>${share(N[k])}</td></tr>`).join('')).join('') + '</tbody>';
$('statSpec').innerHTML = [['Endoscopic transsphenoidal surgery', 983], ['Laparoscopic cholecystectomy', 895], ['Robot-assisted radical prostatectomy', 873], ['Endoscopic submucosal dissection', 325]].map(d => row(d[0], d[1], 983, 'var(--deep2)')).join('');

// ---------- One operation, followed online ----------
const op = $('op'), DIM = [['History', 'h'], ['Field', 'f'], ['State', 's'], ['Progress', 'p']];
const mmss = t => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const phase = t => CASE.phases.findIndex(p => t < p[2]);
op.innerHTML = `<div class="or"><div class="screen"><video muted playsinline preload="auto" aria-label="Cholecystectomy video up to the question"></video><span class="tag"></span><span class="clock"></span></div>
  <div class="line"><div class="phases">${CASE.phases.map((p, i) => `<span style="left:${pct(p[1])}%;width:${pct(p[2] - p[1])}%;background:${PH[i]}"></span>`).join('')}<b class="unseen"></b></div>${OP.map(o => `<i style="left:${pct(o.t)}%"></i>`).join('')}<u></u></div>
  <div class="ends"><span>Operation so far</span><span>Still to come</span></div></div>
  <div class="talk" aria-live="polite"></div>`;
const film = op.querySelector('video'), talk = op.querySelector('.talk'), marks = [...op.querySelectorAll('.line i')];
const opBar = $('opBar');
opBar.innerHTML = `<button type="button" class="toggle"></button><div class="steps">${OP.map(o => `<button type="button"><i></i>${o.n}</button>`).join('')}</div><div class="rate" role="group" aria-label="Playback speed">${[1, 1.5, 2].map(r => `<button type="button" data-r="${r}" aria-pressed="${r === 1}">${r}\u00d7</button>`).join('')}</div>`;
const flip = opBar.querySelector('.toggle'), stops = [...opBar.querySelectorAll('.steps button')];
let now = 0, stage = 0, auto = !calm, seen = false, speed = 1, wait;
const place = () => {
  const t = OP[now].t - 10 + (stage ? 10 : Math.min(10, film.currentTime || 0));
  op.style.setProperty('--x', pct(t) + '%');
  op.querySelector('.clock').textContent = mmss(t) + (stage || speed === 1 ? '' : ` \u00b7 ${speed}\u00d7`);
  op.querySelector('.tag').textContent = PN[phase(t)];
};
// stage 0: watching, 1: question asked, 2: answers shown
function draw() {
  const o = OP[now], d = DIM[o.k];
  talk.style.setProperty('--c', `var(--${d[1]})`);
  talk.innerHTML = stage === 0 ? `<p class="watch"><span class="dots"><i></i><i></i><i></i></span>Watching the operation</p>${now ? `<ol class="log">${OP.slice(0, now).map(p => `<li><small>${mmss(p.t)}</small><b>${p.q}</b>${p.a}</li>`).reverse().slice(0, 4).join('')}</ol>` : '<p class="log">The video pauses when a question is asked. Our model then answers from what has happened so far.</p>'}` :
    `<div class="ask pop" style="--i:0"><small>${d[0]}, asked at ${mmss(o.t)}</small><p>${o.q}</p></div>` + (stage === 1 ? `<p class="watch"><span class="dots"><i></i><i></i><i></i></span>Reviewing the video so far</p>` :
    `<div class="reply main pop" style="--i:0"><small>Our model</small><p>${o.a}</p></div>
     ${o.why ? `<div class="proof pop" style="--i:4"><small>What it saw from ${mmss(o.span[0])} to ${mmss(o.span[1])}</small><p>${o.why}</p></div>` : ''}
     ${o.then ? `<div class="proof next pop" style="--i:8"><small>What happened next</small><p>${o.then}</p></div>` : ''}`);
  marks.forEach((m, i) => m.className = i < now || (i === now && stage === 2) ? 'done' : i === now ? 'cur' : '');
  stops.forEach((b, i) => { b.classList.toggle('done', i < now); i === now ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
  const s = stops[now], box = s.parentElement;
  box.scrollLeft += s.getBoundingClientRect().left - box.getBoundingClientRect().left - 40;
  flip.textContent = auto ? 'Pause' : now === OP.length - 1 && stage === 2 ? 'Replay' : 'Play';
  place();
}
function later() {
  clearTimeout(wait);
  if (!auto || !seen) { film.pause(); return; }
  if (stage === 0) film.play().catch(() => {});
  if (stage === 1) wait = setTimeout(() => { stage = 2; draw(); later(); }, 2000 / speed);
  if (stage === 2) wait = setTimeout(() => { if (now < OP.length - 1) start(now + 1); else { auto = false; draw(); } }, (OP[now].why || OP[now].then ? 9000 : 7000) / Math.sqrt(speed));
}
function start(k) {
  now = k; stage = calm ? 2 : 0;
  film.poster = `media/op-${OP[k].t}.jpg`;
  film.src = `media/op-${OP[k].t}.mp4`;
  film.defaultPlaybackRate = film.playbackRate = speed;
  draw(); later();
}
film.addEventListener('timeupdate', () => { if (!stage) place(); });
film.addEventListener('ended', () => { if (stage) return; stage = 1; draw(); later(); });
flip.addEventListener('click', () => { auto = !auto; if (auto && now === OP.length - 1 && stage === 2) start(0); else { draw(); later(); } });
stops.forEach((b, k) => b.addEventListener('click', () => { auto = true; start(k); }));
new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v !== seen) { seen = v; later(); } }, {threshold: .15}).observe(op);
opBar.querySelectorAll('.rate button').forEach(b => b.addEventListener('click', () => {
  speed = +b.dataset.r;
  film.defaultPlaybackRate = film.playbackRate = speed;
  opBar.querySelectorAll('.rate button').forEach(x => x.setAttribute('aria-pressed', x === b));
  place();
}));
start(0);
}
