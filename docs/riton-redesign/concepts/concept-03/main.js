// RITON concept 03: Terra Cognita.
// All copy lives in index.html. This file draws the maps and runs the navigation, the scale map,
// the traverse and the billing toggle. Motion (UMD, window.Motion) is optional: it only animates line drawing.
(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const M = window.Motion;
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // ---------- geometry ----------
  // Deterministic PRNG so the maps are identical on every load.
  const rng = (seed) => () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  // Catmull-Rom segment p1→p2 as a cubic Bézier.
  const seg = (p0, p1, p2, p3) =>
    `C${pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${pt(p2)}`;
  const closed = (P) => {
    const n = P.length, at = (i) => P[(i + n) % n];
    let d = `M${pt(P[0])}`;
    for (let i = 0; i < n; i++) d += seg(at(i - 1), at(i), at(i + 1), at(i + 2));
    return d + 'Z';
  };
  const blob = (cx, cy, rx, ry, seed, amp = 0.16, n = 14) => {
    const r = rng(seed), ph = [r(), r(), r()].map((v) => v * Math.PI * 2), P = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const k = 1 + amp * (0.6 * Math.sin(2 * a + ph[0]) + 0.3 * Math.sin(3 * a + ph[1]) + 0.2 * Math.sin(5 * a + ph[2]));
      P.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    return closed(P);
  };
  const add = (parent, tag, attrs) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };
  // Nested rings drifting toward a peak read as contour lines; every third is an index contour.
  const contours = (g, cx, cy, rx, ry, seed, rings, peak = [0, 0]) => {
    for (let k = 0; k < rings; k++) {
      const t = k / rings, s = 1 - t * 0.86;
      add(g, 'path', { d: blob(cx + peak[0] * t, cy + peak[1] * t, rx * s, ry * s, seed, 0.15 + 0.05 * t), class: k % 3 === 0 ? 'index' : '' });
    }
  };
  const graticule = (g, w, h, step) => {
    for (let x = step; x < w; x += step) add(g, 'line', { x1: x, y1: 0, x2: x, y2: h });
    for (let y = step; y < h; y += step) add(g, 'line', { x1: 0, y1: y, x2: w, y2: y });
  };

  // Line drawing on first view. Skipped entirely without Motion or with reduced motion.
  const drawIn = (group, delay = 0) => {
    if (!M || RM || !group) return;
    const paths = $$('path', group);
    paths.forEach((p) => { p.setAttribute('pathLength', '1'); p.setAttribute('stroke-dashoffset', '1'); });
    group.classList.add('will-draw');
    M.inView(group.closest('svg'), () => {
      M.animate(paths, { strokeDashoffset: [1, 0] }, { duration: 1.1, delay: M.stagger(0.05, { startDelay: delay }), ease: [0.2, 0.7, 0.2, 1] })
        // Clear the normalised dash afterwards: it breaks under the scale map's non-scaling strokes.
        .then(() => { group.classList.remove('will-draw'); paths.forEach((p) => p.removeAttribute('stroke-dashoffset')); });
    }, { amount: 0.3 });
  };

  // ---------- hero map ----------
  graticule($('#hero-grat'), 800, 540, 80);
  $('#hero-boundary').setAttribute('d', blob(400, 285, 340, 215, 7, 0.12, 16));
  contours($('#hero-contours'), 561, 172, 96, 62, 3, 7, [-4, 6]);
  drawIn($('#hero-contours'), 0.2);

  // ---------- signature: change the scale ----------
  graticule($('#scale-grat'), 1000, 640, 80);
  $('#scale-boundary').setAttribute('d', blob(500, 322, 448, 262, 11, 0.07, 16));
  const sc = $('#scale-contours');
  contours(sc, 380, 240, 120, 80, 21, 6, [20, -6]);
  contours(sc, 600, 214, 112, 70, 22, 7, [-14, 4]);
  contours(sc, 742, 446, 100, 62, 23, 5, [6, 2]);
  contours(sc, 236, 438, 82, 52, 24, 4, [0, 0]);
  drawIn(sc, 0.1);

  const scaleGrid = $('.scale-grid');
  const zoomG = $('#zoom');
  const scaleCap = $('#scale-cap');
  const zin = $('[data-zoom="in"]'), zout = $('[data-zoom="out"]');
  const ORDER = ['org', 'team', 'person'];
  // [translateX, translateY, scale] in viewBox units, centred on the area of interest.
  const VIEW = { org: [0, 0, 1], team: [500 - 490 * 1.55, 320 - 240 * 1.55, 1.55], person: [500 - 440 * 5, 320 - 236 * 5, 5] };
  const CAPTION = {
    org: 'What your leadership sees each week: a short list of prioritised findings, each with a root cause, a three-step plan, an owner, a timeline and an urgency rating.',
    team: 'Patterns are clustered across team, seniority, category and manager. A finding can name a team. It never names a person.',
    person: 'Not drawn at this scale. Managers and HR see synthesised findings, never individual submissions, and a single submission doesn’t become a finding on its own.',
  };
  const setScale = (v) => {
    const [x, y, s] = VIEW[v];
    scaleGrid.dataset.scale = v;
    zoomG.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    scaleCap.textContent = CAPTION[v];
    $$('input[name="scale"]').forEach((r) => { r.checked = r.value === v; });
    zin.disabled = v === 'person';
    zout.disabled = v === 'org';
    // Keep focus on a usable control when the pressed button becomes disabled.
    if (document.activeElement && document.activeElement.disabled) (v === 'person' ? zout : zin).focus();
  };
  $$('input[name="scale"]').forEach((r) => r.addEventListener('change', () => setScale(r.value)));
  const step = (d) => setScale(ORDER[clamp(ORDER.indexOf(scaleGrid.dataset.scale) + d, 0, 2)]);
  zin.addEventListener('click', () => step(1));
  zout.addEventListener('click', () => step(-1));

  // ---------- traverse (how it works) ----------
  const P = [[190, 455], [150, 300], [210, 165], [330, 108], [452, 200], [456, 372], [330, 482]];
  const NAMES = ['SUBMIT', 'SEPARATE', 'ANALYSE', 'PRIORITISE', 'PLAN', 'ROUTE', 'SHOW CHANGE'];
  graticule($('#trav-grat'), 600, 600, 60);
  const route = $('#trav-route'), stG = $('#trav-stations');
  const at = (i) => P[(i + P.length) % P.length];
  add(route, 'path', { d: closed(P), class: 'ghost' });
  const legs = P.map((_, i) => add(route, 'path', { d: `M${pt(at(i))}${seg(at(i - 1), at(i), at(i + 1), at(i + 2))}`, pathLength: 1 }));
  const marks = P.map(([x, y], i) => {
    const g = add(stG, 'g', { class: 'st-mark', transform: `translate(${x} ${y})` });
    add(g, 'path', { d: 'M0 -14L13 9H-13Z', class: 'tri' });
    add(g, 'circle', { r: 2.6, cy: 1.5, class: 'dot' });
    const dx = x - 300, dy = y - 300, len = Math.hypot(dx, dy);
    const tx = (dx / len) * 30, ty = (dy / len) * 30 + 4;
    const t = add(g, 'text', { x: tx.toFixed(0), y: ty.toFixed(0), 'text-anchor': dx < -40 ? 'end' : dx > 40 ? 'start' : 'middle' });
    t.textContent = `${i + 1} ${NAMES[i]}`;
    return g;
  });
  const stationLis = $$('.stations li');
  const stationsOl = $('.stations');

  const updateTraverse = (vh) => {
    const r = stationsOl.getBoundingClientRect();
    // v runs 0→7 as the list passes the middle of the viewport; the 7th leg closes the loop.
    const v = clamp((vh * 0.55 - r.top) / r.height, 0, 1) * 7;
    const cur = Math.min(6, Math.floor(v));
    legs.forEach((l, k) => { l.style.strokeDashoffset = RM ? (v > k ? 0 : 1) : 1 - clamp(v - k); });
    marks.forEach((m, i) => { m.classList.toggle('done', v >= i + 0.02 && i !== cur); m.classList.toggle('on', i === cur && v > 0); });
    stationLis.forEach((li, i) => li.classList.toggle('on', i === cur && v > 0));
  };

  // ---------- key map navigation ----------
  const SHEETS = ['top', 'gap', 'scale', 'how', 'privacy', 'pricing', 'questions', 'start'];
  const LABELS = ['Overview', 'The gap', 'What you see', 'How it works', 'Who sees what', 'Pricing', 'Questions', 'Get started'];
  const secs = SHEETS.map((id) => document.getElementById(id));
  const keymap = $('.keymap'), here = $('.km-here');
  const kmLinks = $$('.keymap a');
  const miniTiles = $$('.loc-mini i');
  const locNo = $('.loc-no'), locLabel = $('.loc-label');
  const idxLinks = $$('.index-grid a');
  let lastActive = -1;

  const update = () => {
    const vh = innerHeight, mid = vh * 0.45;
    let active = 0;
    const prog = secs.map((s, i) => {
      const r = s.getBoundingClientRect();
      if (r.top <= mid) active = i;
      return clamp((mid - r.top) / r.height);
    });
    // Sheets 01–06 map to key-map tiles 0–5.
    kmLinks.forEach((a, i) => a.style.setProperty('--p', prog[i + 1].toFixed(3)));
    miniTiles.forEach((t, i) => { t.style.setProperty('--p', prog[i + 1].toFixed(3)); t.classList.toggle('on', active === i + 1); });
    if (active !== lastActive) {
      lastActive = active;
      const mark = (a, on) => (on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
      kmLinks.forEach((a, i) => mark(a, i + 1 === active));
      idxLinks.forEach((a, i) => mark(a, i === active));
      const tile = kmLinks[active - 1];
      keymap.classList.toggle('has-here', !!tile);
      if (tile) here.style.setProperty('--x', `${tile.offsetLeft + tile.offsetWidth / 2 - 7}px`);
      locNo.textContent = `Sheet ${String(active).padStart(2, '0')} of 07`;
      locLabel.textContent = LABELS[active];
    }
    updateTraverse(vh);
  };
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { lastActive = -1; onScroll(); });
  document.fonts && document.fonts.ready.then(() => { lastActive = -1; update(); });
  update();

  // ---------- mobile index sheet ----------
  const dlg = $('#index-sheet');
  $('.locator-btn').addEventListener('click', () => dlg.showModal());
  $('.index-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('a')) dlg.close(); });

  // ---------- billing toggle ----------
  const tiers = $('.tiers');
  $$('input[name="billing"]').forEach((r) => r.addEventListener('change', () => { tiers.dataset.billing = r.value; }));

  // ---------- closing sheet contours ----------
  const fc = $('#final-contours');
  contours(fc, 980, 140, 300, 200, 41, 9, [30, 20]);
  contours(fc, 200, 460, 260, 160, 42, 7, [-10, -20]);
  contours(fc, 720, 520, 180, 110, 43, 5);
  drawIn(fc, 0);
})();
