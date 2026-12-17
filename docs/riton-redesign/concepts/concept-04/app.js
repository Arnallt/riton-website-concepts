import { skeletonHTML, injectSkeletonCSS, createReveal } from './skeleton-dither.js';

/* ---------- mobile menu ---------- */
const menuBtn = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
const setMenu = (open) => { nav.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', String(open)); };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });

/* ---------- the Transcription: remarks heard as noise, then scored as a chord ---------- */
const stave = document.querySelector('.stave');
const voices = [...stave.querySelectorAll('.v')];
const motif = voices.filter((v) => v.classList.contains('motif'));
const slot = document.querySelector('.finding-slot');
const finding = slot.querySelector('.finding-mini');
const toggle = document.querySelector('.score-toggle');
const status = document.getElementById('score-status');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pos = new Map(); // element -> { heard:{x,y}, scored:{x,y} }

function rng(seed) { // mulberry32: deterministic scatter, same layout on every load
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function layout() {
  stave.classList.add('is-laid');
  const cs = getComputedStyle(stave), gap = parseFloat(cs.getPropertyValue('--gap')), top = parseFloat(cs.getPropertyValue('--top'));
  const W = stave.clientWidth;
  // eight text rows: two above the staff, the four spaces, two below (words never sit on a line)
  const bot = top + gap * 4;
  const rows = [top * 0.27, top * 0.73, ...[0, 1, 2, 3].map((k) => top + gap * (k + 0.5)), bot + top * 0.27, bot + top * 0.73];
  const lab = stave.querySelector('.chord-label');
  const placed = [{ x: 0, y: 0, w: lab.offsetLeft + lab.offsetWidth, h: lab.offsetTop + lab.offsetHeight - 6 }]; // keep the chord label clear
  const hit = (a) => placed.some((b) => a.x < b.x + b.w + 12 && a.x + a.w + 12 > b.x && a.y < b.y + b.h + 4 && a.y + a.h + 4 > b.y);
  const chordW = Math.max(...motif.map((m) => m.offsetWidth)) + 40;
  const r = rng(11);
  for (const v of [...motif, ...voices.filter((v) => !motif.includes(v))]) {
    const w = v.offsetWidth, h = v.offsetHeight;
    // every free slot (row × 12px steps), then a seeded pick: dense but never overlapping
    const free = [];
    for (const y of rows) for (let x = 6; x + w <= W; x += 12) { const c = { x, y: y - h / 2, w, h }; if (!hit(c)) free.push(c); }
    let spot = free.length ? free[Math.floor(r() * free.length)] : null;
    const isMotif = motif.includes(v);
    v.classList.toggle('is-dropped', !spot && !isMotif); // no room at this width: hide visually, keep in the list for screen readers
    if (!spot) spot = { x: 10, y: rows[0] - h / 2, w, h };
    placed.push(spot);
    const k = motif.indexOf(v);
    pos.set(v, { heard: spot, scored: isMotif ? { x: 30, y: rows[k + 2] - h / 2 } : spot });
    v.style.setProperty('--dl', isMotif ? `${k * 0.07}s` : '0s');
    // noise that would sit under the chord steps aside when the chord forms
    v.classList.toggle('under', !isMotif && spot.x < chordW && spot.y > top && spot.y < top + gap * 4);
  }
}

function apply(state) {
  stave.dataset.state = state;
  for (const v of voices) { const p = pos.get(v)[state]; v.style.setProperty('--x', `${p.x}px`); v.style.setProperty('--y', `${p.y}px`); }
  toggle.textContent = state === 'scored' ? 'Show as heard' : 'Show as scored';
}

let run = 0; // cancels stale timers when the visitor toggles quickly
async function reveal(token) {
  await document.fonts.ready;
  if (token !== run) return;
  slot.classList.remove('is-pending');
  if (!reduce) await createReveal(finding, { preset: 'decode', duration: 'fast', origin: 'top-left' }).reveal();
}
function score(announce) {
  const token = ++run;
  apply('scored');
  if (announce) status.textContent = 'Scored: four remarks share one theme. Finding: new starters have no owner for their first fortnight.';
  if (reduce) return reveal(token);
  setTimeout(() => reveal(token), 1050);
}
function hear() {
  ++run;
  apply('heard');
  slot.classList.add('is-pending');
  status.textContent = 'Showing the remarks as heard: separate, unconnected.';
}

injectSkeletonCSS();
slot.querySelector('.fm-skeleton').innerHTML = skeletonHTML({ variant: 'dither', lines: 4, widths: ['36%', '88%', '62%', '74%'], seed: 5 });
layout();
toggle.hidden = false;
toggle.addEventListener('click', () => (stave.dataset.state === 'scored' ? hear() : score(true)));
if (reduce) { apply('scored'); } else { hear(); status.textContent = ''; setTimeout(() => run === 1 && score(false), 1400); }

let lastW = stave.clientWidth;
new ResizeObserver(() => {
  if (stave.clientWidth === lastW) return;
  lastW = stave.clientWidth;
  layout();
  apply(stave.dataset.state);
}).observe(stave);
// web fonts change word widths: lay out again once they land
document.fonts.ready.then(() => { layout(); apply(stave.dataset.state); });
