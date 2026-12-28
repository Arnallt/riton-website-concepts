import { createClay, SLOTS } from './clay.js';
import { makeBody, step, gapBetween, pointGap, reachable } from './physics.js';

const $ = (s) => document.querySelector(s);

/* ---------- page bits ---------- */
const menuBtn = $('.menu-btn'), menu = $('#menu');
const setMenu = (open) => { menu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; };
menuBtn.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = (e) => e.target.closest('a') && setMenu(false);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

const sheets = [...document.querySelectorAll('.sheet')], tabs = [...document.querySelectorAll('.picker-tabs button')], groups = [...document.querySelectorAll('.picker g')];
function showFinding(i, made) {
  sheets.forEach((s, k) => s.classList.toggle('on', k === i)); groups.forEach((g, k) => g.classList.toggle('on', k === i));
  tabs.forEach((t, k) => t.setAttribute('aria-pressed', k === i));
  $('#finding-title').textContent = made ? 'The finding you just made, opened up.' : 'One finding, opened up.';
}
for (const el of [...tabs, ...groups]) el.onclick = () => showFinding(+el.dataset.i, fusedOrder.includes(+el.dataset.i));
const fusedOrder = [];
showFinding(0);

/* ---------- the nine comments ---------- */
const FINDINGS = [
  { lines: ['Customer dates are promised', 'before engineering has', 'estimated the work'], x: 143, y: 47, slant: 0, edge: [[[0, 0], [286, 0], [215, 124], [72, 124]]] },
  { lines: ['1:1s get', 'cancelled, so', 'feedback waits', 'for reviews'], x: 250.5, y: 160, slant: -0.577, edge: [[[286, 0], [358, 124], [286, 248], [143, 248], [215, 124]]] },
  { lines: ['Work between', 'teams has no', 'owner, so', 'it waits'], x: 250.5, y: 308, slant: 0.577, edge: [[[143, 248], [286, 248], [358, 372], [215, 372]], [[72, 124], [143, 248], [1, 248]]] },
];
const hero = $('#hero'), stage = $('#stage'), canvas = $('#clay'), hint = $('#hint-text'), live = $('#live'), sortBtn = $('#sort');
const buttons = [...document.querySelectorAll('.piece')], words = buttons.map((b) => b.querySelector('span').innerHTML.split('<br>'));
const reduce = matchMedia('(prefers-reduced-motion: reduce)'), theme = (i) => Math.floor(i / 3), mates = (t) => [t * 3, t * 3 + 1, t * 3 + 2];
let clay = null;
try { clay = createClay(canvas); } catch (e) { console.warn('Clay renderer unavailable, showing still pieces.', e); }
if (clay) play(); else document.documentElement.classList.add('still');

function play() {
  document.documentElement.classList.add('play');
  const W = { S: 160, box: null, block: null };
  let width = 0, height = 0, quality = 1, cells, wide = true, centre = { x: 0, y: 0 };
  let bodies = [], links = new Set(), state = 'loose', timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const pieces = buttons.map((el, i) => ({ i, el, x: 0, y: 0, a: 0, vx: 0, vy: 0, w: 0, ink: 1 })); // x,y,a: drift away from the slot while fusing
  const findingBtns = FINDINGS.map((f, t) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'piece group'; b.hidden = true;
    b.innerHTML = `<span>Finding: ${f.lines.join(' ')}. Open it in full.</span>`; b.onclick = () => open(t);
    buttons[t * 3].parentElement.append(b); return b;
  });
  for (const b of [...buttons, ...findingBtns]) b.insertAdjacentHTML('beforeend', '<svg class="ring" aria-hidden="true"><path/></svg>');

  const single = (i) => Object.assign(makeBody([i]), { theme: theme(i), seed: i * 3.7 + 1, gold: 0, warm: 0, lift: 0, k: 0.004, ink: 0, hot: -1e9 });
  const bodyOf = (i) => bodies.find((b) => b.ids.includes(i));
  const key = (i, j) => (i < j ? `${i}-${j}` : `${j}-${i}`);
  const linkedMate = (i) => mates(theme(i)).find((j) => j !== i && links.has(key(i, j)));

  /* ----- layout ----- */
  // Loose arrangement as fractions of the free area. The first two agree and already touch: that is the hint.
  const LAYOUT = {
    wide: [[.2, .19], [0, 0], [.6, .5], [.15, .52], [.88, .5], [.62, .86], [.62, .17], [.89, .17], [.3, .86]],
    under: [[.3, .16], [0, 0], [.66, .5], [.13, .5], [.89, .52], ['u', .72, .6], [.7, .16], [.42, .86], ['u', .22, .5]],
    narrow: [[.23, .13], [0, 0], [.72, .39], [.21, .4], [.78, .87], [.2, .88], [.79, .14], [.47, .62], [.47, .88]],
    neat: [[.18, .17], [.5, .17], [.18, .5], [.82, .17], [.5, .5], [.82, .5], [.18, .84], [.5, .84], [.82, .84]],
  };
  const TILT = [.06, .06, -.1, .12, .09, -.08, -.12, .1, -.14];
  function homes() {
    const { S, box, block } = W, L = wide && block ? block[1][0] : box.l, under = wide && block && box.b - block[2][1] > S * 1.12 && L - box.l > S * 2.4;
    const set = reduce.matches ? LAYOUT.neat : !wide ? LAYOUT.narrow : under ? LAYOUT.under : LAYOUT.wide;
    const pos = set.map((p) => p[0] === 'u' ? { x: box.l + (L - box.l) * p[1], y: block[2][1] + (box.b - block[2][1]) * p[2] } : { x: L + (box.r - L) * p[0], y: box.t + (box.b - box.t) * p[1] });
    if (!reduce.matches) { // the touching pair, turned as one
      const dx = (SLOTS[1].x - SLOTS[0].x) * S * 1.01, dy = (SLOTS[1].y - SLOTS[0].y) * S, c = Math.cos(TILT[0]), s = Math.sin(TILT[0]);
      pos[1] = { x: pos[0].x + dx * c - dy * s, y: pos[0].y + dx * s + dy * c };
    }
    return pos.map((p, i) => ({ ...p, a: reduce.matches ? 0 : TILT[i] }));
  }
  function reset() {
    links = new Set(reduce.matches ? [] : ['0-1']); state = 'loose'; fusedOrder.length = 0;
    const h = homes();
    bodies = pieces.map((p, i) => { p.x = p.y = p.a = p.vx = p.vy = p.w = 0; p.ink = 1; return Object.assign(single(i), h[i], { rest: h[i].a, warm: linkedMate(i) != null ? 1 : 0 }); });
    calm();
  }
  function calm(n = 90) { for (let i = 0; i < n; i++) { step(W, bodies, 1 / 120); for (const b of bodies) if (!b.goal) b.vx = b.vy = b.w = 0; } }

  function measure() {
    const r = stage.getBoundingClientRect(), old = { S: W.S, box: W.box };
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || (w === width && h === height)) return;
    width = w; height = h; wide = matchMedia('(min-width: 901px)').matches;
    if (wide) {
      const c = $('#copy').getBoundingClientRect(), x = c.right - r.left + 18, H = height - 60; let y = c.bottom - r.top + 18;
      W.S = Math.max(130, Math.min((width - x - 20) / 3.45, H / 3.3, 216));
      if (H - 8 - y < W.S * 1.02) y = 5000;
      W.box = { l: 14, t: 10, r: width - 14, b: H - W.S * 0.1 };
      W.block = [[-9000, -9000], [x, -9000], [x, y], [-9000, y]];
      centre = { x: x + (width - 14 - x) / 2, y: 6 + (H - W.S * 0.1) / 2 };
    } else {
      W.S = Math.min((width - 14) / 2.56, height / 3.45, 200); W.block = null;
      W.box = { l: 6, t: 6, r: width - 6, b: height - 10 - W.S * 0.1 }; centre = { x: width / 2, y: height / 2 - 6 };
    }
    paintWords(); sizeCanvas(); handles();
    if (!old.box) return reset();
    for (const b of bodies) { // keep each piece where it was, in proportion
      b.x = W.box.l + (b.x - old.box.l) / (old.box.r - old.box.l) * (W.box.r - W.box.l); b.y = W.box.t + (b.y - old.box.t) / (old.box.b - old.box.t) * (W.box.b - W.box.t);
      if (state === 'done') Object.assign(b, slotOf(b), { vx: 0, vy: 0 });
    }
    for (const p of pieces) p.x = p.y = p.a = 0;
    if (state !== 'done') { drop(); for (const b of bodies) b.goal = b.goal && null; calm(300); }
    wake();
  }
  const sizeCanvas = () => clay.resize(width, height, Math.min(devicePixelRatio || 1, 2) * quality);

  function paintWords() { // words are drawn once at full resolution, then stamped into the clay
    const { S } = W, d = Math.min(devicePixelRatio || 1, 2), c = document.createElement('canvas'), x = c.getContext('2d');
    const w = S * 5 + 8, h = S * 3 + 6; c.width = Math.ceil(w * d); c.height = Math.ceil(h * d); x.scale(d, d);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000';
    const cell = (cx, cy, w2, h2) => ({ uv: [cx / (c.width / d), cy / (c.height / d), w2 / (c.width / d), h2 / (c.height / d)], w: w2, h: h2 });
    cells = { word: [], find: [] };
    const fs = Math.max(13, S * 0.083), lh = fs * 1.2;
    words.forEach((lines, i) => {
      const ox = (i % 3) * (S + 2), oy = Math.floor(i / 3) * (S + 2), f = SLOTS[i].up ? 1 : -1; x.font = `600 ${fs}px Instrument, sans-serif`;
      lines.forEach((t, k) => x.fillText(t, ox + S / 2, oy + S / 2 + f * S * 0.03 + (k - 1) * lh)); cells.word.push(cell(ox, oy, S, S));
    });
    FINDINGS.forEach((f, t) => {
      const ox = 3 * (S + 2), oy = t * (S + 2), n = f.lines.length, ff = Math.max(t ? 13.4 : 13.6, S * (t ? 0.096 : 0.105)); x.font = `650 ${ff}px Instrument, sans-serif`;
      f.lines.forEach((l, k) => { const dy = (k - (n - 1) / 2) * ff * 1.19; x.fillText(l, ox + S + dy * f.slant, oy + S / 2 + dy); }); cells.find.push(cell(ox, oy, S * 2, S));
    });
    clay.setAtlas(c);
  }
  function handles() {
    const { S } = W; stage.style.setProperty('--s', `${S}px`);
    // focus rings follow the logo's own outlines, drawn from the centre of each piece
    const ring = (el, polys, b) => el.querySelector('path').setAttribute('d', polys.map((p) => 'M' + p.map(([x, y]) => `${(((x - 179) / 143 - b.cx) * S).toFixed(1)} ${(((y - 186) / 143 - b.cy) * S).toFixed(1)}`).join('L') + 'Z').join(''));
    buttons.forEach((el, i) => { const b = makeBody([i]), f = SLOTS[i].up ? 1 : -1, x = b.cx * 143 + 179, y = b.cy * 143 + 186; ring(el, [[[x, y - 86 * f], [x + 74, y + 43 * f], [x - 74, y + 43 * f]]], b); });
    findingBtns.forEach((el, t) => ring(el, FINDINGS[t].edge, makeBody(mates(t))));
  }
  const slotOf = (b) => ({ x: centre.x + b.cx * W.S, y: centre.y + b.cy * W.S, a: 0 });

  /* ----- what happens ----- */
  const say = (visible, spoken = visible) => { hint.textContent = visible; live.textContent = spoken; };
  const idleHint = () => matchMedia('(pointer: coarse)').matches ? 'Drag or tap comments until three that agree meet.' : 'Push three comments that agree together.';

  function link(i, j) {
    if (links.has(key(i, j))) return; links.add(key(i, j)); bodyOf(i).goal = bodyOf(j).goal = null;
    const t = theme(i); if (mates(t).filter((m) => links.has(key(m, t * 3 + (m % 3 + 1) % 3))).length > 1) return fuse(t);
    say('Two agree. One more makes a finding.');
  }
  function fuse(t) {
    if (bodies.some((b) => b.theme === t && b.ids.length > 1)) return;
    const parts = mates(t).map(bodyOf), S = W.S; if (drag && parts.includes(drag.b)) drop(true);
    const b = Object.assign(makeBody(mates(t)), { theme: t, seed: parts[0].seed, gold: 0, warm: 1, lift: 0, k: 0.004, ink: 0, hot: 0, rest: 0, set: false });
    b.x = parts.reduce((s, p) => s + p.x, 0) / 3; b.y = parts.reduce((s, p) => s + p.y, 0) / 3; b.vx = parts.reduce((s, p) => s + p.vx, 0) / 3; b.vy = parts.reduce((s, p) => s + p.vy, 0) / 3;
    const g = reachable(b, b.x, b.y, W); b.x = g.x; b.y = g.y; // fuse where there is room
    parts.forEach((p, k) => Object.assign(pieces[t * 3 + k], { x: p.x - b.x - b.off[k].x * S, y: p.y - b.y - b.off[k].y * S, a: p.a, vx: p.vx - b.vx, vy: p.vy - b.vy, w: p.w }));
    bodies = bodies.filter((p) => !parts.includes(p)).concat(b); fusedOrder.push(t);
    const focused = mates(t).some((i) => buttons[i] === document.activeElement);
    mates(t).forEach((i) => { buttons[i].hidden = true; }); findingBtns[t].hidden = false; if (focused) findingBtns[t].focus({ preventScroll: true });
    showFinding(t, true);
    say('That’s a finding. Leaders get this sentence, not the comments.', `Finding made: ${FINDINGS[t].lines.join(' ')}. Leaders get this sentence, not the comments. ${fusedOrder.length} of 3.`);
    if (fusedOrder.length === 3) { state = 'closing'; sortBtn.style.visibility = 'hidden'; reduce.matches ? lock() : later(lock, 1500); }
    wake();
  }
  function lock() {
    state = 'done'; drop();
    [...bodies].sort((a, b) => a.theme - b.theme).forEach((b, n) => { b.ghost = true; b.rest = 0; later(() => { b.goal = { ...slotOf(b), k: 7.5 }; wake(); }, reduce.matches ? 0 : n * 90); });
    if (reduce.matches) bodies.forEach((b) => Object.assign(b, slotOf(b), { goal: null }));
    sortBtn.textContent = 'Start again'; sortBtn.style.visibility = '';
    say('Nine comments, three findings. Pick one to open it.', 'All three findings made. Together they form the RITON R. Choose a finding to open it in full.');
    wake();
  }
  function send(i) { // a tap or Enter: go to the comments that agree
    if (state !== 'loose' || bodyOf(i).ids.length > 1) return;
    const m = linkedMate(i), t = theme(i), third = mates(t).find((j) => j !== i && j !== m);
    if (m != null || links.has(key(...mates(t).filter((j) => j !== i)))) return change(() => fuse(t));
    const mine = bodyOf(i), to = [m, third].concat(mates(t)).filter((j) => j != null && j !== i).sort((a, b) => dist(mine, bodyOf(a)) - dist(mine, bodyOf(b)))[0];
    change(() => { mine.goal = { mate: to, x: 0, y: 0, a: 0, until: performance.now() + 1300 }; aim(mine); if (reduce.matches) { Object.assign(mine, { x: mine.goal.x, y: mine.goal.y, a: 0 }); link(i, to); } });
  }
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  function aim(b) { const m = bodyOf(b.goal.mate); if (!m) { b.goal = null; return; } b.goal.x = m.x + (b.cx - m.cx) * W.S; b.goal.y = m.y + (b.cy - m.cy) * W.S; b.goal.a = m.a; }
  function sortAll() {
    if (state === 'done') return again();
    const left = [0, 1, 2].filter((t) => !fusedOrder.includes(t)); sortBtn.style.visibility = 'hidden';
    if (reduce.matches) return change(() => left.forEach(fuse));
    left.forEach((t, n) => n ? later(() => { if (state === 'loose') fuse(t); }, n * 950) : fuse(t));
  }
  function again() {
    timers.forEach(clearTimeout); timers = [];
    const go = () => {
      const from = pieces.map((p) => { const b = bodyOf(p.i), o = b.off[b.ids.indexOf(p.i)]; return { x: b.x + o.x * W.S, y: b.y + o.y * W.S, gold: b.gold }; });
      reset();
      buttons.forEach((b) => { b.hidden = false; }); findingBtns.forEach((b) => { b.hidden = true; });
      if (!reduce.matches) bodies.forEach((b, i) => { b.goal = { x: b.x, y: b.y, a: b.rest, k: 7, home: true }; b.ghost = true; Object.assign(b, from[i], { a: 0 }); pieces[i].ink = 0; });
      showFinding(0); sortBtn.textContent = 'Sort them for me'; sortBtn.style.visibility = ''; say(idleHint(), 'Started again. Nine loose comments.');
    };
    change(go);
  }
  function open(t) {
    showFinding(t, true); $('#finding').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' }); $('#f' + t).focus({ preventScroll: true });
  }
  function change(fn) { // with reduced motion a change is a crossfade, not a journey
    if (!reduce.matches) { fn(); return wake(); }
    canvas.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 130, fill: 'forwards' }).finished.then((a) => { fn(); if (state === 'loose') calm(200); wake(); canvas.animate([{ opacity: 0 }, { opacity: 1 }], 200); a.cancel(); });
  }

  /* ----- the step ----- */
  const ease = (from, to, rate, dt) => (Math.abs(to - from) < 0.004 ? to : from + (to - from) * (reduce.matches ? 1 : 1 - Math.exp(-rate * dt)));
  function advance(dt) { // returns true while anything still moves
    let busy = false; const now = performance.now(), S = W.S, reach = S * (wide ? 0.24 : 0.13);
    if (cursor.live) {
      const soft = Math.max(dt, 0.035); // smooths coarse mouse reports into a speed
      cursor.vx = (cursor.tx - cursor.x) / soft; cursor.vy = (cursor.ty - cursor.y) / soft; if (Math.hypot(cursor.vx, cursor.vy) > 8) busy = true;
    }
    const n = 4, h = dt / n;
    for (let s = 0; s < n; s++) {
      if (cursor.live) { cursor.x += cursor.vx * h; cursor.y += cursor.vy * h; shove(h, now); }
      for (const b of bodies) if (b.goal?.mate != null) aim(b);
      if (state === 'loose') pullTogether(h, now, reach);
      step(W, bodies, h);
    }
    for (const b of bodies) {
      if (b.goal) {
        busy = true;
        if (b.goal.mate != null) { if (gapBetween(b, bodyOf(b.goal.mate), S).d < S * 0.04 || now > b.goal.until) { link(b.ids[0], b.goal.mate); break; } }
        else if (Math.hypot(b.goal.x - b.x, b.goal.y - b.y) < 0.15 && Math.hypot(b.vx, b.vy) < 2) { Object.assign(b, { x: b.goal.x, y: b.goal.y, a: b.goal.a, vx: 0, vy: 0, w: 0, ghost: !b.goal.home, goal: null }); }
      }
      const group = b.ids.length > 1, warm = group || linkedMate(b.ids[0]) != null ? 1 : 0;
      let far = 0;
      if (group) for (const i of b.ids) {
        const p = pieces[i], k = 13;
        if (reduce.matches) p.x = p.y = p.a = p.vx = p.vy = p.w = 0;
        for (let s = 0; s < n; s++) for (const [q, v] of [['x', 'vx'], ['y', 'vy'], ['a', 'w']]) { p[v] += (-k * k * p[q] - 2 * k * p[v]) * h; p[q] += p[v] * h; }
        far = Math.max(far, Math.hypot(p.x, p.y)); if (far < 0.05) p.x = p.y = p.a = p.vx = p.vy = p.w = 0; else busy = true;
      }
      if (group && far < S * 0.07) b.set = true;
      const was = b.gold + b.warm + b.lift + b.k + b.ink;
      b.gold = ease(b.gold, b.set ? 1 : 0, 6, dt); b.warm = ease(b.warm, warm, 8, dt); b.k = ease(b.k, b.set ? 0.2 : 0.004, 7, dt); b.lift = ease(b.lift, b.held ? 1 : 0, b.held ? 22 : 14, dt);
      let inked = 0;
      for (const i of b.ids) { const p = pieces[i], w0 = p.ink; p.ink = ease(p.ink, group ? 0 : 1, group ? 9 : 5, dt); inked = Math.max(inked, p.ink); if (p.ink !== w0) busy = true; }
      b.ink = ease(b.ink, b.set && inked < 0.12 ? 1 : 0, 7, dt);
      if (b.gold + b.warm + b.lift + b.k + b.ink !== was || b.held || Math.hypot(b.vx, b.vy) > 1.5 || Math.abs(b.w) > 0.01) busy = true;
    }
    return busy;
  }
  function shove(h, now) { // the cursor drags whatever it passes over; a slow hand can still pick a piece up
    const v = Math.hypot(cursor.vx, cursor.vy); if (v < 150 || reduce.matches || state === 'done' || drag) return;
    for (const b of bodies) {
      if (b.goal || pointGap([cursor.x, cursor.y], b, W.S) > 9) continue;
      const rx = cursor.x - b.x, ry = cursor.y - b.y, k = Math.min(1, (v - 150) / 260) * (1 - Math.exp(-h * 26)) * (b.ids.length > 1 ? 0.55 : 1), cap = Math.min(1, 1500 / v);
      const dx = (cursor.vx * cap - b.vx + b.w * ry) * k, dy = (cursor.vy * cap - b.vy - b.w * rx) * k;
      b.vx += dx; b.vy += dy; b.w += (rx * dy - ry * dx) * 1.6 / (W.S * W.S); b.hot = now;
    }
  }
  function pullTogether(h, now, reach) {
    for (let t = 0; t < 3; t++) {
      const m = mates(t); if (bodyOf(m[0]).ids.length > 1) continue;
      for (const [i, j] of [[m[0], m[1]], [m[1], m[2]], [m[0], m[2]]]) {
        const a = bodyOf(i), b = bodyOf(j), on = links.has(key(i, j)); if (a.ghost || b.ghost || dist(a, b) > W.S * 2.2) { if (on) links.delete(key(i, j)); continue; }
        const g = gapBetween(a, b, W.S);
        if (on && g.d > W.S * 0.5) { links.delete(key(i, j)); say(idleHint(), ''); continue; }
        if (!on && g.d < reach && now - Math.max(a.hot, b.hot) < 2500) { link(i, j); if (bodyOf(i).ids.length > 1) break; continue; }
        if (!on || g.d < 0.5 || !g.n) continue;
        const f = Math.min(1, g.d / 16) * 1900 * h, rx = (b.vx - a.vx) * 5 * h, ry = (b.vy - a.vy) * 5 * h;
        if (!a.held) { a.vx += g.n[0] * f + rx; a.vy += g.n[1] * f + ry; } if (!b.held) { b.vx -= g.n[0] * f + rx; b.vy -= g.n[1] * f + ry; }
      }
    }
  }

  /* ----- drawing ----- */
  function draw() {
    const S = W.S;
    clay.draw(bodies.map((b) => {
      const c = Math.cos(b.a), s = Math.sin(b.a), at = (x, y) => [b.x + x * c - y * s, b.y + x * s + y * c];
      const parts = b.ids.map((i, k) => { const p = pieces[i], [x, y] = at(b.off[k].x * S + p.x, b.off[k].y * S + p.y); return { x, y, a: b.a + p.a, up: b.off[k].up, cell: cells.word[i], ink: p.ink }; });
      let label; if (b.ids.length > 1) { const f = FINDINGS[b.theme], [x, y] = at(((f.x - 179) / 143 - b.cx) * S, ((f.y - 186) / 143 - b.cy) * S); label = { x, y, a: b.a, cell: cells.find[b.theme], ink: b.ink }; }
      const el = label ? findingBtns[b.theme] : buttons[b.ids[0]]; el.style.transform = `translate(${b.x}px,${b.y}px) rotate(${b.a}rad)`;
      return { parts, label, k: b.k, gold: b.gold, warm: b.warm, lift: b.lift, seed: b.seed, y: b.y };
    }), S);
  }

  /* ----- loop: only while something moves, on screen, in a visible tab ----- */
  let raf = 0, last = 0, seen = true, slow = 0, running = false;
  function frame(t) {
    raf = 0; const gap = t - last, dt = Math.min(1 / 30, Math.max(1 / 240, gap / 1000)); last = t;
    const busy = advance(dt); draw();
    slow = running && gap > 26 ? slow + (gap > 80 ? 6 : 1) : Math.max(0, slow - 1);
    if (slow > 24 && quality > 0.35) { quality *= 0.75; slow = 0; sizeCanvas(); draw(); } // weaker graphics get fewer pixels, not fewer frames
    running = busy; if (busy) wake();
  }
  function wake() { if (!raf && seen && !document.hidden) { if (performance.now() - last > 200) last = performance.now() - 16; raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(stage);
  document.addEventListener('visibilitychange', wake);

  /* ----- hands ----- */
  const cursor = { live: false, x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 };
  let drag = null;
  const at = (e) => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const pick = (p, slack = 0) => bodies.map((b) => [pointGap(p, b, W.S), b]).filter(([d]) => d < slack).sort((a, b) => a[0] - b[0])[0]?.[1];
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return; const [x, y] = at(e);
    if (!cursor.live) Object.assign(cursor, { live: true, x, y }); cursor.tx = x; cursor.ty = y;
    if (!drag) { const b = pick([x, y]); stage.style.cursor = !b ? '' : state === 'done' ? 'pointer' : 'grab'; }
    wake();
  });
  hero.addEventListener('pointerleave', () => { cursor.live = false; });
  stage.addEventListener('pointerdown', (e) => {
    if (e.button || drag) return; const p = at(e), b = pick(p, e.pointerType === 'mouse' ? 0 : 6); if (!b) return;
    drag = { id: e.pointerId, b, p, dx: b.x - p[0], dy: b.y - p[1], moved: false, log: [], mouse: e.pointerType === 'mouse', t: e.timeStamp };
    if (drag.mouse) { e.preventDefault(); stage.setPointerCapture(e.pointerId); stage.style.cursor = state === 'done' ? 'pointer' : 'grabbing'; if (state !== 'done') grab(); }
  });
  function grab() { const { b } = drag; b.goal = null; b.ghost = false; b.held = { x: b.x, y: b.y, a: b.a * 0.5 }; b.vx = b.vy = 0; b.hot = performance.now(); wake(); }
  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return; const p = at(e);
    if (!drag.moved) {
      if (Math.hypot(p[0] - drag.p[0], p[1] - drag.p[1]) < (drag.mouse ? 4 : 8)) return;
      drag.moved = true; if (state === 'done') return; if (!drag.b.held) { drag.dx = drag.b.x - p[0]; drag.dy = drag.b.y - p[1]; stage.setPointerCapture(e.pointerId); grab(); }
    }
    if (!drag.b.held) return;
    const g = reachable(drag.b, p[0] + drag.dx, p[1] + drag.dy, W); drag.b.held.x = g.x; drag.b.held.y = g.y; drag.b.hot = performance.now();
    drag.log.push([e.timeStamp, g.x, g.y]); if (drag.log.length > 8) drag.log.shift(); wake();
  });
  function drop(taken) {
    if (!drag) return; const { b, log } = drag; drag = null; stage.style.cursor = ''; if (!b.held) return; b.held = null;
    const end = log.at(-1), from = log.find((l) => end[0] - l[0] < 90), ms = end && end[0] - from[0], still = !end || performance.now() - end[0] > 80;
    if (ms > 4 && !still && !reduce.matches) { b.vx = (end[1] - from[1]) / ms * 1000; b.vy = (end[2] - from[2]) / ms * 1000; } else b.vx = b.vy = 0;
    b.hot = performance.now(); if (taken) return;
    for (const o of bodies) if (o !== b && o.theme !== b.theme) { // the wrong company doesn't stick
      const g = gapBetween(b, o, W.S); if (g.d < W.S * 0.06 && g.n) { const f = reduce.matches ? 0 : 150; b.vx -= g.n[0] * f; b.vy -= g.n[1] * f; o.vx += g.n[0] * f * 0.4 * o.im; o.vy += g.n[1] * f * 0.4 * o.im; }
    }
    wake();
  }
  stage.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.id) return; const { b, moved, t } = drag; drop();
    if (!moved && e.timeStamp - t < 600) b.ids.length > 1 ? open(b.theme) : send(b.ids[0]);
  });
  stage.addEventListener('pointercancel', (e) => { if (drag?.id === e.pointerId) drop(); });
  stage.addEventListener('lostpointercapture', (e) => { if (e.target === stage && drag?.id === e.pointerId) drop(); });
  buttons.forEach((b, i) => { b.onclick = () => send(i); });
  sortBtn.onclick = sortAll;

  /* ----- start ----- */
  hint.textContent = idleHint();
  measure(); draw();
  new ResizeObserver(measure).observe(stage);
  document.fonts.load('600 16px Instrument').then(() => { paintWords(); width = 0; measure(); if (state === 'loose' && !fusedOrder.length && !cursor.live) reset(); wake(); });
  reduce.addEventListener('change', () => { if (state === 'loose') { reset(); wake(); } });
  clay.onlost(() => { cancelAnimationFrame(raf); raf = 1; }, () => { raf = 0; sizeCanvas(); wake(); });
  if (new URLSearchParams(location.search).has('test')) window.nine = { W, get bodies() { return bodies; }, get links() { return links; }, get state() { return state; }, fused: fusedOrder };
}
