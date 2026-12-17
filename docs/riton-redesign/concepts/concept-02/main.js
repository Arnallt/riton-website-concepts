// RITON · Field Record. Plate 1 sampling frame + mobile menu. No libraries.
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    const set = (open) => { nav.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); btn.focus(); } });
  }

  // Film: solid play button instead of native controls until the visitor asks to watch
  const film = document.querySelector('.film video');
  const play = document.querySelector('.film-play');
  if (film && play) {
    film.controls = false;
    play.hidden = false;
    play.addEventListener('click', () => { film.controls = true; play.hidden = true; film.play(); film.focus(); });
  }

  const plate = document.getElementById('plate1');
  if (!plate) return;

  // Grid lines: an 8 × 8 quadrat
  const grid = document.getElementById('q-grid');
  for (let i = 1; i < 8; i++) {
    const v = i * 50;
    [[v, 0, v, 400], [0, v, 400, v]].forEach(([x1, y1, x2, y2]) => {
      const l = document.createElementNS(NS, 'line');
      Object.entries({ x1, y1, x2, y2 }).forEach(([k, val]) => l.setAttribute(k, val));
      grid.appendChild(l);
    });
  }

  // Deterministic sample so every visit shows the same illustrative plot
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const glyphs = ['g-c', 'g-s', 'g-t', 'g-d'];
  const cx = 274, cy = 128;
  const pts = [{ x: 92, y: 300, g: 'g-c', cl: false }]; // d0: the first, lone observation
  for (let i = 0; i < 10; i++) { // the pattern: same theme, independent submissions
    const a = rnd() * Math.PI * 2, r = 10 + rnd() * 40;
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, g: 'g-t', cl: true });
  }
  while (pts.length < 52) { // background noise, kept clear of the cluster
    const x = 18 + rnd() * 364, y = 18 + rnd() * 364;
    if (Math.hypot(x - cx, y - cy) < 74 || Math.hypot(x - 92, y - 300) < 16) continue;
    pts.push({ x, y, g: glyphs[Math.floor(rnd() * 4)], cl: false });
  }

  const dots = document.getElementById('q-dots');
  pts.forEach((p, i) => {
    const u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#' + p.g);
    u.setAttribute('x', (p.x - 7).toFixed(1));
    u.setAttribute('y', (p.y - 7).toFixed(1));
    u.setAttribute('width', 14);
    u.setAttribute('height', 14);
    u.setAttribute('class', 'dot' + (i === 0 ? ' d0' : '') + (p.cl ? ' cl' : ''));
    if (!reduced) u.style.transitionDelay = (i * 0.022).toFixed(3) + 's, 0s';
    dots.appendChild(u);
  });
  const ring = document.createElementNS(NS, 'circle');
  Object.entries({ cx: 92, cy: 300, r: 13, class: 'd0-ring' }).forEach(([k, v]) => ring.setAttribute(k, v));
  dots.appendChild(ring);

  // Stages
  const captions = {
    1: 'One submission arrives. Its identity goes to a separate table. On its own, it never becomes a finding.',
    2: 'Weeks of submissions fill the frame, keyed by category. Most of it is ordinary noise.',
    3: 'Independent submissions on the same theme recur across two teams. That recurrence is the pattern.',
    4: 'The pattern becomes a finding: a title, an urgency rating, and a plan with an owner by role.'
  };
  const cap = document.getElementById('p1-cap');
  const buttons = plate.querySelectorAll('[data-go]');
  const go = (n) => {
    plate.dataset.stage = n;
    cap.textContent = captions[n];
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.go === n)));
  };

  let timer = null;
  const stop = () => { clearTimeout(timer); timer = null; };
  buttons.forEach((b) => b.addEventListener('click', () => { stop(); go(+b.dataset.go); }));

  if (reduced) { go(4); return; }

  // Play once, only while the plate is on screen
  let n = 0;
  const step = () => { go(++n); if (n < 4) timer = setTimeout(step, n === 1 ? 2600 : 3000); };
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && n === 0) { timer = setTimeout(step, 500); io.disconnect(); }
  }, { threshold: 0.35 });
  io.observe(plate);
})();
