// The Signal triangles, in a different arrangement on each page. One triangle is one thing somebody said.
const hero = document.querySelector('[data-shape]'), canvas = hero.querySelector('canvas'), box = hero.querySelector('.stage'), ctx = canvas.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let seed = 41;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Shapes return [x, y, gold] in a 1 x 1 box.
const disc = (n, cx, cy, r, gold = 0) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, d = r * Math.sqrt((i + .5) / n); return [cx + Math.cos(a) * d, cy + Math.sin(a) * d, gold]; });
const R_BODY = [[0, 0], [286, 0], [358, 124], [286, 248], [358, 372], [215, 372], [143, 248], [215, 124], [72, 124]], R_TRI = [[72, 124], [143, 248], [1, 248]];
const inside = (p, x, y) => p.reduce((c, [ax, ay], i) => { const [bx, by] = p[(i + 1) % p.length]; return (ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax ? !c : c; }, false);
const SHAPES = {
  // many know at the bottom, few hear at the top
  pyramid() { const o = []; for (let r = 0; r < 13; r++) { const n = 2 + r * 2; for (let i = 0; i < n; i++) o.push([.5 + (i - (n - 1) / 2) * .036, .06 + r * .07, r > 9 && (i * 7 + r) % 5 === 0 ? 1 : 0]); } return o; },
  // a survey with holes in it: gold marks the people who left it blank
  gaps() { const o = []; for (let y = 0; y < 13; y++) for (let x = 0; x < 15; x++) o.push([.03 + x * .067, .04 + y * .077, Math.hypot(x - 10, (y - 4) * 1.1) < 2.3 || Math.hypot(x - 4, y - 9) < 1.8 ? 1 : 0]); return o; },
  // work arriving faster than one point can pass it on
  neck() { const o = []; for (let i = 0; i < 250; i++) { const x = rnd(), w = x < .56 ? .46 * (1 - x / .56) ** .8 + .035 : .035 + (x - .56) * .3; if (x > .56 && rnd() < .55) continue; o.push([x, .5 + (rnd() * 2 - 1) * w, x > .38 && x < .57 ? 1 : 0]); } return o; },
  // one manager, several teams talking among themselves
  around() { const o = [[.5, .5, 2]]; for (let k = 0; k < 7; k++) { const a = k * .8976 - 1.2; o.push(...disc(26, .5 + Math.cos(a) * .39, .5 + Math.sin(a) * .39, .095)); } return o; },
  // people peeling away from the edge of a team
  leaving() { const o = disc(170, .33, .54, .31); for (let i = 0; i < 17; i++) o.push([.62 + i * .024 + (i * i) * .0002, .5 - i * .024 + Math.sin(i * 1.7) * .05, 1]); return o; },
  // work stuck between two teams
  between() { const o = [...disc(120, .23, .5, .23), ...disc(120, .77, .5, .23)]; for (let i = 0; i < 16; i++) o.push([.5 + Math.sin(i * 2.1) * .022, .22 + i * .037, 1]); return o; },
  // the part a manager can't see
  blind() { return disc(330, .5, .5, .47).map(([x, y]) => { const a = Math.atan2(y - .5, x - .5); return [x, y, a > -.95 && a < .1 && Math.hypot(x - .5, y - .5) > .13 ? 1 : 0]; }); },
  // a loop, and the piece that closes it
  loop() { const o = []; for (let i = 0; i < 270; i++) { const a = i / 270 * 6.283 - 1.2, r = .4 + (rnd() - .5) * .13; o.push([.5 + Math.cos(a) * r, .5 + Math.sin(a) * r, i > 238 ? 1 : 0]); } return o; },
  // ten people, forty, a hundred and forty
  growing() { return [...disc(10, .06, .74, .055), ...disc(40, .28, .64, .105), ...disc(140, .75, .47, .225)].map((p, i) => [p[0], p[1], [4, 27, 71, 72, 73, 90, 91].includes(i) ? 1 : 0]); },
  // the same problem in several places at once
  sites() { const o = []; for (let k = 0; k < 12; k++) o.push(...disc(24, .14 + (k % 4) * .24, .18 + (k / 4 | 0) * .32, .085).map((p, i) => [p[0], p[1], [1, 6, 7, 8].includes(k) && i < 7 ? 1 : 0])); return o; },
  // the logo
  r() { const o = []; for (let y = 10; y < 372; y += 17) for (let x = 6 + (y / 17 & 1) * 9; x < 358; x += 18) { const t = inside(R_TRI, x, y); if (t || inside(R_BODY, x, y)) o.push([.03 + x / 382, .01 + y / 380, t ? 1 : 0]); } return o; },
  scatter() { return []; },
  // one triangle per employee; pricing sets how many
  people() { return disc(500, .5, .5, .48); },
};
const pts = SHAPES[hero.dataset.shape](), P = pts.length, LOOSE = innerWidth < 700 ? 70 : P ? 190 : 260, N = P + LOOSE;
let shown = +document.querySelector('#heads')?.value || P;
const T = Array.from({ length: N }, (_, i) => ({ gold: i < P && pts[i][2], loose: i >= P, x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0, r: rnd() * 6.3, ph: rnd() * 6.3, flip: rnd() * 6.3, spin: .3 + rnd() * .5, s: .6 + rnd() * .6, k: 14 + rnd() * 26, a: 1, tone: i % 9 === 0 ? '#E0DCCD' : i % 3 ? '#499AAC' : '#9CCBD3' }));
let W, H, dpr, unit, masks, placed = false, scale = 1;

function layout() {
  const b = hero.getBoundingClientRect(), rel = el => { const r = el.getBoundingClientRect(); return [r.left - b.left, r.top - b.top, r.right - b.left, r.bottom - b.top]; };
  W = b.width; H = b.height; dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = W * dpr; canvas.height = H * dpr;
  masks = [...hero.querySelectorAll('.copy > *'), ...hero.querySelectorAll('.read'), ...document.querySelectorAll('.top .logo, .top .menu-btn, .item > button, .item > a, .top > a')].map(rel).filter(m => m[2] > m[0]);
  const s = rel(box || hero), size = Math.min(s[2] - s[0], s[3] - s[1]), ox = (s[0] + s[2] - size) / 2, oy = (s[1] + s[3] - size) / 2;
  unit = box ? size * .0128 : 6.5; seed = 9;
  // fewer people stand closer together, so ten still reads as a group
  scale = hero.dataset.shape === 'people' ? Math.min(1, .22 + .78 * Math.sqrt(shown / P)) : 1;
  T.forEach((t, i) => {
    if (t.loose) { t.hx = rnd() * W; t.hy = rnd() * H; } else {
      const spread = hero.dataset.shape === 'people' ? scale * Math.sqrt(P / shown) : 1;
      t.hx = ox + (.5 + (pts[i][0] - .5) * spread) * size; t.hy = oy + (.5 + (pts[i][1] - .5) * spread) * size;
    }
    if (!placed) { t.x = calm.matches || t.loose ? t.hx : rnd() * W; t.y = calm.matches || t.loose ? t.hy : rnd() * H; }
  });
  placed = true;
}
const hand = { x: -999, y: -999 };
let now = 0;
function step(dt) {
  now += dt;
  for (let i = 0; i < N; i++) {
    const t = T[i], amp = t.loose ? 16 : 2.4;
    let tx = t.hx + Math.sin(now * .4 + t.ph) * amp, ty = t.hy + Math.cos(now * .33 + t.ph * 2) * amp;
    const dx = t.x - hand.x, dy = t.y - hand.y, d = Math.hypot(dx, dy);
    if (d < 95 && d > 1) { const f = (1 - d / 95) * 60; tx += dx / d * f; ty += dy / d * f; }
    const damp = Math.exp(-7 * dt);
    t.vx = (t.vx + (tx - t.x) * t.k * dt) * damp; t.vy = (t.vy + (ty - t.y) * t.k * dt) * damp; t.x += t.vx * dt; t.y += t.vy * dt;
    if (t.loose) t.flip += t.spin * dt; else { t.flip += (Math.round(t.flip / 6.2832) * 6.2832 - t.flip) * (1 - Math.exp(-2 * dt)); }
    t.a += ((t.loose || i < shown ? 1 : 0) - t.a) * (1 - Math.exp(-9 * dt));
  }
}
function draw() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  for (const t of T) {
    let a = t.a * (t.loose ? .5 : 1); if (a < .02) continue;
    for (const m of masks) { const d = Math.max(m[0] - t.x, t.x - m[2], m[1] - t.y, t.y - m[3]); if (d < 30) a *= Math.min(1, Math.max(.03, (d - 6) / 24)); }
    const s = unit * (t.loose ? t.s : 1.12) * (t.gold > 1 ? 3.4 : 1) * (scale < 1 && !t.loose ? 1 + (1 - scale) * .9 : 1), up = t.loose ? t.r : (t.ph * 7 | 0) % 2 ? 0 : 3.1416, f = Math.cos(t.flip);
    ctx.globalAlpha = a * (.5 + .5 * Math.abs(f)); ctx.fillStyle = t.loose ? '#2F6C7C' : t.gold ? '#D4A84B' : t.tone; ctx.beginPath();
    for (let k = 0; k < 3; k++) { const q = k * 2.0944 - 1.5708, X = Math.cos(q) * s * f, Y = Math.sin(q) * s, c = Math.cos(up), n = Math.sin(up); ctx.lineTo(t.x + X * c - Y * n, t.y + X * n + Y * c); }
    ctx.fill();
  }
}
let raf = 0, last = 0, seen = true;
function frame(ms) { raf = requestAnimationFrame(frame); const dt = Math.min(.04, last ? (ms - last) / 1000 : .016); last = ms; step(dt); draw(); }
function still() { T.forEach((t, i) => { t.x = t.hx; t.y = t.hy; t.vx = t.vy = 0; t.flip = 0; t.a = t.loose || i < shown ? 1 : 0; }); draw(); }
function play() {
  cancelAnimationFrame(raf); raf = 0;
  if (calm.matches) return still();
  if (seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); }
}
hero.addEventListener('people', e => { shown = Math.max(1, Math.min(P, e.detail)); layout(); if (calm.matches) still(); });
if (matchMedia('(hover:hover)').matches) {
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(); hand.x = e.clientX - b.left; hand.y = e.clientY - b.top; });
  hero.addEventListener('pointerleave', () => { hand.x = hand.y = -999; });
}
new ResizeObserver(() => { layout(); if (calm.matches) still(); }).observe(hero);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); }).observe(hero);
document.addEventListener('visibilitychange', play); calm.addEventListener('change', play);
document.fonts.ready.then(() => { layout(); play(); });
