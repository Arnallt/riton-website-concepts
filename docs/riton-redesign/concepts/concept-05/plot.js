// Concept 05: plotting geometry, the classify instrument, heading readout, menu and price finder.
const NS = 'http://www.w3.org/2000/svg';
const rad = (d) => (d * Math.PI) / 180;

function el(tag, attrs, parent) {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}

// A bearing line: nautical angle (0 = up, clockwise), shifted sideways by `off` from the fix point.
function bearing(F, deg, off) {
  const u = [Math.sin(rad(deg)), -Math.cos(rad(deg))];
  const n = [-u[1], u[0]];
  return { p: [F[0] + off * n[0], F[1] + off * n[1]], u };
}

function intersect(a, b) {
  const det = a.u[0] * -b.u[1] - a.u[1] * -b.u[0];
  const dx = b.p[0] - a.p[0], dy = b.p[1] - a.p[1];
  const t = (dx * -b.u[1] - dy * -b.u[0]) / det;
  return [a.p[0] + t * a.u[0], a.p[1] + t * a.u[1]];
}

function at(l, t) { return [l.p[0] + t * l.u[0], l.p[1] + t * l.u[1]]; }

// Protractor bezel: ticks every 5°, labels every 30°.
function bezel(svg, F, r, labels = true) {
  const g = el('g', {}, svg);
  el('circle', { cx: F[0], cy: F[1], r, class: 'bz-c' }, g);
  el('circle', { cx: F[0], cy: F[1], r: r / 2, class: 'bz-c bz-in' }, g);
  for (let d = 0; d < 360; d += 5) {
    const major = d % 30 === 0, len = major ? 12 : 5;
    const s = Math.sin(rad(d)), c = -Math.cos(rad(d));
    el('line', { x1: F[0] + s * r, y1: F[1] + c * r, x2: F[0] + s * (r - len), y2: F[1] + c * (r - len), class: major ? 'bz-T' : 'bz-t' }, g);
    if (major && labels) {
      const t = el('text', { x: F[0] + s * (r + 16), y: F[1] + c * (r + 16) + 4, 'text-anchor': 'middle', class: 'bz-l' }, g);
      t.textContent = String(d).padStart(3, '0');
    }
  }
  return g;
}

function hatPoints(ls) {
  return [intersect(ls[0], ls[1]), intersect(ls[1], ls[2]), intersect(ls[2], ls[0])];
}
const ptsAttr = (pts) => pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
const centroid = (pts) => [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3];

// Self-check: two perpendicular lines through the origin meet at the origin.
console.assert(Math.hypot(...intersect(bearing([0, 0], 0, 0), bearing([0, 0], 90, 0))) < 1e-9, 'intersect broken');

// ---------- Hero plot ----------
(function hero() {
  const svg = document.getElementById('hero-plot');
  if (!svg) return;
  const F = [400, 360], R = 280;
  bezel(svg, F, R);
  const spec = [[52, 38], [163, -44], [291, 40]];
  const ls = spec.map(([d, o]) => bearing(F, d, o));
  // clutter: one-off returns that never echo
  [[70, 110], [735, 640], [690, 70], [90, 650], [760, 330]].forEach(([x, y]) => {
    el('path', { d: `M${x - 5},${y - 5}L${x + 5},${y + 5}M${x + 5},${y - 5}L${x - 5},${y + 5}`, class: 'clutter' }, svg);
  });
  el('circle', { cx: 610, cy: 560, r: 6, class: 'brg-dot' }, svg); // a lone contact that never echoes
  ls.forEach((l, i) => {
    const a = at(l, -215), b = at(l, 300);
    el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], pathLength: 1, class: `brg-line b${i + 1}` }, svg);
    el('circle', { cx: a[0], cy: a[1], r: 5, class: `brg-dot l${i + 1}` }, svg);
    const t = el('text', { x: a[0] + (a[0] < F[0] ? -10 : 10), y: a[1] + (a[1] < F[1] ? -10 : 18), 'text-anchor': a[0] < F[0] ? 'end' : 'start', class: `brg-lab l${i + 1}` }, svg);
    t.textContent = `B${i + 1} ${String(spec[i][0]).padStart(3, '0')}°`;
  });
  const pts = hatPoints(ls), c = centroid(pts);
  const g = el('g', { class: 'fixg', style: `--fx:${c[0]}px;--fy:${c[1]}px` }, svg);
  el('circle', { cx: c[0], cy: c[1], r: 30, class: 'hat-ring' }, g);
  el('polygon', { points: ptsAttr(pts), class: 'hat' }, g);
  const lab = el('text', { x: c[0] + 6, y: c[1] - 70, class: 'hat-lab' }, g);
  lab.textContent = 'FIX';
})();

// ---------- Final mark (static, small) ----------
(function mark() {
  const svg = document.getElementById('final-mark');
  if (!svg) return;
  const F = [100, 100];
  bezel(svg, F, 88, false);
  const ls = [[52, 10], [163, -12], [291, 11]].map(([d, o]) => bearing(F, d, o));
  ls.forEach((l) => { const a = at(l, -95), b = at(l, 95); el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'brg-line', style: 'stroke:#7FB5C3' }, svg); });
  el('polygon', { points: ptsAttr(hatPoints(ls)), class: 'hat', style: 'stroke:none' }, svg);
})();

// ---------- Clutter scatter for the night section ----------
(function scatter() {
  const svg = document.getElementById('scatter');
  if (!svg) return;
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 34; i++) {
    const x = 10 + rnd() * 580, y = 10 + rnd() * 320;
    if (i % 11 === 0) el('circle', { cx: x, cy: y, r: 5, class: 'sc' }, svg);
    else el('path', { d: `M${x - 4},${y - 4}L${x + 4},${y + 4}M${x + 4},${y - 4}L${x - 4},${y + 4}`, class: 'sx' }, svg);
  }
})();

// ---------- Signature: classify the contact ----------
(function classify() {
  const svg = document.getElementById('cls-plot');
  const input = document.getElementById('n');
  if (!svg || !input) return;
  const out = document.getElementById('n-out'), state = document.getElementById('state'), card = document.getElementById('finding');
  const F = [300, 300], R = 230;
  bezel(svg, F, R);
  const angles = [40, 118, 172, 75, 145], offs = [16, -20, 18, -14, 12];
  const lines = angles.map((d, i) => {
    const ln = el('line', { class: 'brg-line' }, svg);
    const dot = el('circle', { r: 5, class: 'brg-dot' }, svg);
    const t = el('text', { class: 'brg-lab' }, svg);
    t.textContent = `${String(d).padStart(3, '0')}°`;
    return { ln, dot, t, d, o: offs[i] };
  });
  const contact = el('circle', { r: 9, class: 'brg-dot', style: 'fill:none;stroke-width:2' }, svg);
  const cLab = el('text', { class: 'brg-lab' }, svg);
  const hat = el('polygon', { class: 'hat' }, svg);
  const hLab = el('text', { class: 'hat-lab' }, svg);

  const copy = {
    1: '<b>One bearing: a contact.</b> One person has raised something. On its own it gives a direction, not a position, and RITON treats it that way: a single submission never becomes a finding on its own.',
    2: '<b>Two bearings cross.</b> Different words, same pressure. A navigator still wouldn&rsquo;t call one crossing a fix, so on this plot it stays a contact.',
    3: '<b>Fix.</b> The theme is echoed. In the weekly analysis it is classified as a finding, with a root cause, a plan, an owner and a success metric.',
    4: '<b>A tighter fix.</b> More echoes, a smaller triangle, more confidence. The finding describes the pattern; the AI is instructed not to reproduce anyone&rsquo;s phrasing.',
  };
  copy[5] = copy[4];

  function render() {
    const n = Math.min(5, Math.max(1, +input.value || 1));
    const shrink = [1, 1, 1, 0.65, 0.4][n - 1];
    const ls = lines.map((L) => bearing(F, L.d, L.o * shrink));
    lines.forEach((L, i) => {
      const l = ls[i], a = at(l, -175), b = at(l, 215);
      L.ln.setAttribute('x1', a[0]); L.ln.setAttribute('y1', a[1]); L.ln.setAttribute('x2', b[0]); L.ln.setAttribute('y2', b[1]);
      L.dot.setAttribute('cx', a[0]); L.dot.setAttribute('cy', a[1]);
      L.t.setAttribute('x', a[0] + (a[0] < F[0] ? -10 : 10)); L.t.setAttribute('y', a[1] + (a[1] < F[1] ? -8 : 16));
      L.t.setAttribute('text-anchor', a[0] < F[0] ? 'end' : 'start');
      const on = i < n ? 1 : 0;
      [L.ln, L.dot, L.t].forEach((e) => (e.style.opacity = on));
    });
    // contact marker: where we think it is before a fix
    const cp = n === 1 ? at(ls[0], 60) : intersect(ls[0], ls[1]);
    contact.setAttribute('cx', cp[0]); contact.setAttribute('cy', cp[1]);
    cLab.setAttribute('x', cp[0] + 16); cLab.setAttribute('y', cp[1] + 4);
    cLab.textContent = n === 1 ? 'CONTACT · UNCLASSIFIED' : 'CROSSING · NOT A FIX';
    const fix = n >= 3;
    contact.style.opacity = cLab.style.opacity = fix ? 0 : 1;
    const pts = hatPoints(ls), c = centroid(pts);
    hat.setAttribute('points', ptsAttr(pts));
    hLab.setAttribute('x', c[0] + 34); hLab.setAttribute('y', c[1] - 30);
    hLab.textContent = n === 3 ? 'FIX' : 'FIX · TIGHTER';
    hat.style.opacity = hLab.style.opacity = fix ? 1 : 0;
    out.textContent = n;
    state.innerHTML = copy[n];
    card.dataset.on = fix;
    card.setAttribute('aria-hidden', String(!fix));
  }
  input.addEventListener('input', render);
  render();
})();

// ---------- Heading readout + current nav item ----------
(function heading() {
  const read = document.getElementById('hdg');
  const links = [...document.querySelectorAll('#nav ul a')];
  const secs = [...document.querySelectorAll('[data-hdg]')];
  if (!read || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      read.textContent = e.target.dataset.hdg === '360' ? '000' : e.target.dataset.hdg;
      links.forEach((a) => (a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => io.observe(s));
})();

// ---------- Mobile menu ----------
(function menu() {
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (!btn) return;
  const set = (open) => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
})();

// ---------- Price finder ----------
(function price() {
  const input = document.getElementById('heads'), out = document.getElementById('finder-out');
  const ledger = document.querySelector('.ledger');
  if (!input || !ledger) return;
  const rows = [...ledger.children];
  const segs = [...document.querySelectorAll('.seg')];
  const tiers = { Starter: ['£239.40', '£399', '£2,394', '£3,990'], Growth: ['£479.40', '£799', '£4,794', '£7,990'], Scale: ['£959.40', '£1,599', '£9,594', '£15,990'] };
  function render() {
    const h = Math.floor(+input.value);
    rows.forEach((r) => r.classList.remove('here'));
    if (!(h >= 1)) { out.textContent = 'Enter your number of employees.'; return; }
    const row = rows.find((r) => h >= +r.dataset.min && h <= +r.dataset.max);
    row.classList.add('here');
    const name = row.querySelector('h3').textContent, t = tiers[name];
    const annual = ledger.dataset.bill === 'a';
    out.innerHTML = !t
      ? `<b>${h} people: Enterprise.</b> Pricing by agreement.`
      : annual
        ? `<b>${h} people: ${name}.</b> ${t[2]} for your first year with the opening offer, then ${t[3]} a year. Excl. VAT.`
        : `<b>${h} people: ${name}.</b> ${t[0]} a month for your first 3 months with the opening offer, then ${t[1]}. Excl. VAT.`;
  }
  segs.forEach((b) => b.addEventListener('click', () => {
    segs.forEach((s) => s.setAttribute('aria-pressed', String(s === b)));
    ledger.dataset.bill = b.dataset.bill;
    render();
  }));
  input.addEventListener('input', render);
  render();
})();
