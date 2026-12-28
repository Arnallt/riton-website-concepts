(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PRESETS = [
  'We find out the launch date from the customer.',
  'Sales promise a date before anyone asks us.',
  'Every weekend goes on a date we never agreed.'
];
const OWN_OTHERS = ['Someone in Product says the same thing, in their own words.', 'So does someone else in Engineering.'];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* menu */
const menuBtn = $('.menu-btn'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
document.addEventListener('click', e => e.target.closest('.top') || setMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

/* the sentence: lives in this variable only, and only ever reaches the page through textContent */
const box = $('#say'), lead = $('.lead');
let sentence = PRESETS[0], words = [];

const grow = () => { box.style.height = 'auto'; box.style.height = box.scrollHeight + 'px'; };

function splitWords(el, text) {
  el.replaceChildren(...text.split(' ').flatMap((w, i) => {
    const s = document.createElement('span');
    s.className = 'word'; s.textContent = w;
    return i ? [' ', s] : [s];
  }));
}

function setSentence(raw) {
  sentence = raw.replace(/\s+/g, ' ').trim().slice(0, 140) || PRESETS[0];
  const own = !PRESETS.includes(sentence);
  const rest = own ? OWN_OTHERS : PRESETS.filter(p => p !== sentence);
  $$('[data-say]').forEach(el => { if (el !== lead) el.textContent = sentence; });
  $('.echo').classList.toggle('long', sentence.length > 70);
  splitWords(lead, sentence);
  $$('[data-other]').forEach((el, i) => splitWords(el, rest[i]));
  words = $$('.lead .word, .other .word').map((el, i) => ({
    el, lead: el.parentNode === lead,
    r: (Math.sin((i + 1) * 78.233) * 43758.5453 % 1 + 1) % 1   // same "random" every time, so scrolling back retraces it
  }));
  $$('.own').forEach(el => el.hidden = !own);
  $$('.picks button').forEach(b => b.setAttribute('aria-pressed', b.textContent === sentence));
  if (live) { measure(); draw(shown); }
}

const picks = $('.picks');
PRESETS.forEach(p => {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = p;
  b.addEventListener('click', () => { stopTyping(); box.value = p; grow(); setSentence(p); });
  picks.append(b);
});

let typing = 0;
function stopTyping() { if (typing) { clearTimeout(typing); typing = 0; box.value = sentence; box.style.minHeight = ''; grow(); } }
box.addEventListener('pointerdown', stopTyping);
// an untouched example is selected on entry, so typing replaces it
const selectExample = () => { stopTyping(); if (PRESETS.includes(box.value)) box.select(); };
box.addEventListener('focus', selectExample);
box.addEventListener('click', () => box.selectionStart === box.selectionEnd && selectExample());
let later;
box.addEventListener('input', () => {
  if (/[\r\n]/.test(box.value)) box.value = box.value.replace(/\s*[\r\n]+\s*/g, ' ');
  grow(); clearTimeout(later); later = setTimeout(setSentence, 120, box.value);
});
box.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); $('#composer').requestSubmit(); }
});
$('#composer').addEventListener('submit', e => {
  e.preventDefault(); stopTyping(); clearTimeout(later); setSentence(box.value);
  if (!box.value.trim()) { box.value = sentence; grow(); }
  journey.tabIndex = -1; journey.focus({ preventScroll: true });
  journey.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
});

/* the journey: everything on stage follows t, so scrolling back is the same film in reverse */
const journey = $('#how'), stage = $('.stage'), bar = $('.stage-bar'), panel = $('.s4');
const ids = $$('.who .id'), kept = $$('.who .kept'), slots = $$('.s1 .slots span');
const others = $$('.other'), rules = $$('.rule'), caps = $$('.steps > :not(.s4) .cap');
const shelf = $('.s1 .shelf'), who = $('.who'), result = $('.result'), jumps = $$('.jump button');
const END = 4.6, STOPS = [.9, 2.3, 3.35, 4.45];
let live = false, unit = 1, g = null, shown = 0, target = 0, raf = 0, last = 0, turn = 0;

// The change of line breaks runs on time (0 to 1 in 240ms) once t passes LINE, so nobody can stop scrolling halfway through it.
const LINE = 1.34;
const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const inOut = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const out = p => 1 - Math.pow(1 - p, 3);
const mix = (a, b, p) => a + (b - a) * p;

function fit(el, max, min, ok) {
  let f = max;
  for (el.style.fontSize = f + 'px'; f > min && !ok(f); el.style.fontSize = f + 'px') f = Math.max(min, f * .95);
  return f;
}

function measure() {
  const W = stage.clientWidth, H = stage.clientHeight, small = W < 900;
  const zt = lead.offsetTop, capTop = Math.min(...caps.map(c => c.offsetTop));
  const zone = (small ? shelf.offsetTop : Math.min(capTop, shelf.offsetTop)) - zt - (small ? 14 : 28);
  const own = $$('.word', lead), pos = () => own.map(e => [e.offsetLeft, e.offsetTop]);
  // an ordinary word must stay on one line; only a very long one may break
  const whole = f => own.every(e => e.textContent.length > 18 || e.offsetHeight < f * 1.6);

  // three rows: one size for all of them
  const tag = small ? 42 : 60, lines = others.map(o => $('.line', o));
  let f = Math.min(W * (small ? .076 : .048), 84), hs;
  for (;; f *= .95) {
    [lead, ...lines].forEach(l => l.style.fontSize = f + 'px');
    hs = [lead, ...lines].map(l => l.offsetHeight + tag);
    // on wide screens, prefer one line per person while the type stays large
    const oneLine = small || f < 34 || hs.every(h => h - tag < f * 1.6);
    if (f < 15 || oneLine && hs[0] + hs[1] + hs[2] + 24 <= zone) break;
  }
  const gap = Math.min((zone - hs[0] - hs[1] - hs[2]) / 2, small ? 26 : 52);
  const tops = [zt, zt + hs[0] + gap, zt + hs[0] + hs[1] + 2 * gap];
  const B = pos(), wide = [lead, ...lines].map(l =>
    Math.max(...$$('.word', l).map(e => e.offsetLeft + e.offsetWidth)) );
  others.forEach((o, i) => o.style.top = tops[i + 1] + 'px');

  // the sentence alone: as large as the space allows
  const whoH = who.offsetHeight + (small ? 18 : 32);
  const F = fit(lead, Math.min(W * (small ? .16 : .128), 210), 20, f => lead.offsetHeight + whoH <= zone && whole(f));
  const A = pos(), big = lead.offsetHeight;
  who.style.top = zt + big + whoH - who.offsetHeight + 'px';
  const wx = who.offsetLeft, wy = who.offsetTop;
  g = {
    H, W, zt, A, B, ratio: f / F, full: rules[0].offsetWidth, small,
    fly: ids.map((e, i) => [shelf.offsetLeft + slots[i].offsetLeft - wx - e.offsetLeft, shelf.offsetTop + slots[i].offsetTop - wy - e.offsetTop]),
    // where team and seniority sit: under the shrunken block, then under the finished row
    keep: [big * f / F, hs[0] - tag].map(h => zt + h + (small ? 14 : 24) - wy),
    moves: A.map((a, i) => Math.hypot(a[0] * f / F - B[i][0], a[1] * f / F - B[i][1]) > 2),
    under: tops.map((y, i) => [y + hs[i] - tag + (small ? 4 : 9), wide[i] / rules[0].offsetWidth])
  };
}

function draw(t) {
  if (!g) return;
  // the whole block shrinks as one, then only the words that change line fade out and back in at their new place
  const k = inOut(seg(t, 1.02, 1.3)), swapped = turn > .5;
  const swap = swapped ? seg(turn, .55, 1) : 1 - seg(turn, 0, .45), drop = seg(t, 2.5, 2.62);
  ids.forEach((e, i) => {
    const p = inOut(seg(t, .36 - i * .1, .7 - i * .1)), swing = Math.sin(Math.PI * p);
    e.style.transform = `translate(${g.fly[i][0] * p}px,${g.fly[i][1] * p}px) rotate(${swing * [-5, 4, -7][i]}deg)`;
  });
  shelf.style.opacity = seg(t, .1, .24);
  kept.forEach(e => {
    e.style.transform = `translateY(${mix(g.keep[0] * k, g.keep[1], seg(turn, .45, .55))}px)`;
    e.style.opacity = 1 - drop;
  });
  let n = 0;
  for (const w of words) {
    const p = seg(t, 2.5 + w.r * .18, 2.7 + w.r * .18);
    let x = 0, y = p * p * g.H * .12, s = 1, o = 1 - p;
    if (w.lead) {
      const a = g.A[n], b = g.B[n];
      s = mix(1, g.ratio, k);
      x = swapped ? b[0] - a[0] : a[0] * (s - 1);
      y += swapped ? b[1] - a[1] : a[1] * (s - 1);
      if (g.moves[n++]) o *= swap;
    }
    w.el.style.transform = `translate(${x}px,${y}px) rotate(${(w.r - .5) * 50 * p}deg) scale(${s})`;
    w.el.style.opacity = o;
  }
  others.forEach((o, i) => {
    const p = out(seg(t, 1.64 + i * .16, 1.92 + i * .16));
    o.style.transform = `translateX(${(1 - p) * g.W * .12}px)`;
    o.style.opacity = p;
    $('.tags', o).style.opacity = 1 - drop;
  });
  rules.forEach((r, i) => {
    const grown = out(seg(t, 2.1 + i * .04, 2.26 + i * .04)), m = inOut(seg(t, 2.84, 3.06)), [y, w] = g.under[i];
    r.style.transform = `translateY(${mix(y, g.zt, m)}px) scaleX(${grown * mix(w, 1, m)})`;
  });
  const r = out(seg(t, 3.02, 3.2));
  result.style.opacity = r;
  result.style.transform = `translateY(${(1 - r) * 28}px)`;
  [[-1, 1], [1.1, 2.5], [2.62, 9]].forEach(([a, b], i) => caps[i].style.opacity = Math.min(seg(t, a, a + .1), 1 - seg(t, b, b + .08)));
  panel.style.transform = `translateY(${(1 - seg(t, 3.62, 4.22)) * 101}%)`;
  bar.classList.toggle('day', t > 4.19);
  const now = t < 1.05 ? 0 : t < 2.56 ? 1 : t < 3.92 ? 2 : 3;
  jumps.forEach((b, i) => i === now ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
}

// Smooths the notches of a mouse wheel. The page itself scrolls natively.
function tick(ts) {
  const dt = Math.min(50, ts - last || 16); last = ts;
  shown += (target - shown) * (1 - Math.exp(-dt / 70));
  if (Math.abs(target - shown) < .0008) shown = target;
  const side = shown > LINE ? 1 : 0;
  turn = side ? Math.min(1, turn + dt / 240) : Math.max(0, turn - dt / 240);
  draw(shown);
  raf = shown === target && turn === side ? 0 : requestAnimationFrame(tick);
}
function onScroll() {
  if (!live) return;
  target = Math.min(END, Math.max(0, -journey.getBoundingClientRect().top / unit));
  if (!raf && target !== shown) { last = 0; raf = requestAnimationFrame(tick); }
}

function layout() {
  const want = !calm.matches && innerHeight >= 560 && innerWidth >= 320;
  if (want !== live) {
    live = want;
    journey.classList.toggle('live', live);
    bar.hidden = !live;
    if (!live) {
      cancelAnimationFrame(raf); raf = 0;
      [lead, who, shelf, panel, result, ...ids, ...kept, ...others, ...rules, ...caps, ...$$('.word, .other .line, .other .tags', stage)].forEach(e => e.removeAttribute('style'));
    }
  }
  if (!live) return;
  const per = innerWidth < 900 ? .8 : .95;
  journey.style.setProperty('--len', END * per + 1);
  unit = stage.clientHeight * per;
  measure(); onScroll(); shown = target; turn = shown > LINE ? 1 : 0; draw(shown);
}
jumps.forEach((b, i) => b.addEventListener('click', e => scrollTo({
  top: journey.getBoundingClientRect().top + scrollY + STOPS[i] * unit,
  behavior: e.detail ? 'smooth' : 'auto'
})));

box.value = sentence; setSentence(sentence);
addEventListener('scroll', onScroll, { passive: true });
new ResizeObserver(() => { grow(); layout(); }).observe(stage);
addEventListener('resize', () => live !== (!calm.matches && innerHeight >= 560) && layout());
calm.addEventListener('change', layout);
layout();

document.fonts.ready.then(() => {
  grow(); layout();
  if (calm.matches || scrollY > 40 || document.activeElement === box || box.value !== sentence) return;
  box.style.minHeight = box.offsetHeight + 'px';
  let n = 0;
  const type = () => {
    box.value = sentence.slice(0, ++n);
    if (n < sentence.length) typing = setTimeout(type, sentence[n - 1] === ' ' ? 60 : 26);
    else { typing = 0; box.style.minHeight = ''; }
  };
  typing = setTimeout(type, 250);
});
})();
