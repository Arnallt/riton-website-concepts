// Menu
const root = document.documentElement, $ = s => document.querySelector(s);
const menuBtn = $('.menu-btn'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

// The field. Positions are springs on the CPU (interruptible, keep their velocity); drawing is one instanced call.
const hero = $('#hero'), canvas = $('#field'), slotEl = $('#slot'), finds = [...document.querySelectorAll('#finds li')];
const leads = [...document.querySelectorAll('.leads path')], scatterBtn = $('#scatter'), statusEl = $('#status'), sayEl = $('#say');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// The logo's nine tiles. Three findings, three tiles each.
const TILES = [[0,0,143,0,72,124],[143,0,215,124,72,124],[143,0,286,0,215,124],[286,0,358,124,215,124],[215,124,358,124,286,248],[215,124,286,248,143,248],[143,248,286,248,215,372],[286,248,358,372,215,372],[72,124,143,248,1,248]];
const FACET = [1, .84, .94, 1.05, .9, .8, .97, .86, 1.03];
const APART = [[-24, -20], [26, -4], [4, 26]];            // where each finding waits before the R closes
const WORDS = [
  ['Weekends keep getting eaten by release week', 'Dates are promised before we’ve estimated', 'Crunch every sprint, then silence'],
  ['My 1:1s keep getting cancelled', 'I don’t know what “good” looks like here', 'Feedback only happens at review time'],
  ['Nobody owns the work between our two teams', 'Tickets bounce between teams for days', 'We hear about changes from customers'],
];
const hasHover = matchMedia('(hover:hover)').matches;
const IDLE = hasHover ? 'Move across the field. Comments that say the same thing pull together.' : 'Tap the field. Comments that say the same thing pull together.';

const small = innerWidth < 700, n = small ? 9 : 16, LOOSE = small ? 300 : 950;
const PER = n * n * 3, GROUPED = PER * 3, N = GROUPED + LOOSE;
let seed = 11;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const F = () => new Float32Array(N);
const x = F(), y = F(), vx = F(), vy = F(), hx = F(), hy = F(), rot = F(), rotT = F(), flip = F(), spin = F(), size = F(), gold = F(), ph = F(), lx = F(), ly = F(), facet = F(), far = F(), stiff = F();
const mode = new Uint8Array(N);                            // 0 loose, 1 held by the hand, 2 docked
const cell = new Int32Array(N).fill(-1);                   // which lattice cell of its finding a triangle took
const kindOf = i => i < GROUPED ? i / PER | 0 : 3;

// Lattice cells per finding, ordered tile by tile and from each tile's middle outwards.
const cells = [0, 1, 2].map(k => {
  const list = [];
  for (let t = k * 3; t < k * 3 + 3; t++) {
    const [ax, ay, bx, by, cx, cy] = TILES[t], mx = (ax + bx + cx) / 3, my = (ay + by + cy) / 3, one = [];
    for (let i = 0; i < n; i++) for (let j = 0; i + j < n; j++) for (const c of [1 / 3, 2 / 3]) {
      if (c > .5 && i + j >= n - 1) continue;
      const u = (i + c) / n, v = (j + c) / n, X = ax + (bx - ax) * u + (cx - ax) * v, Y = ay + (by - ay) * u + (cy - ay) * v;
      one.push({ x: X, y: Y, r: (ay === by) === (c < .5) ? 0 : Math.PI, f: FACET[t], d: Math.hypot(X - mx, Y - my) });
    }
    list.push(...one.sort((a, b) => a.d - b.d));
  }
  const x0 = Math.min(...list.map(c => c.x)), x1 = Math.max(...list.map(c => c.x)), y0 = Math.min(...list.map(c => c.y)), y1 = Math.max(...list.map(c => c.y));
  list.cx = (x0 + x1) / 2; list.cy = (y0 + y1) / 2;
  return list;
});
console.assert(cells.every(c => c.length === PER), 'lattice does not match particle count');

for (let i = 0; i < N; i++) { ph[i] = rnd() * 6.283; spin[i] = (.25 + rnd() * .6) * (rnd() < .5 ? -1 : 1); flip[i] = rnd() * 6.283; rot[i] = rnd() * 6.283; stiff[i] = 34 + rnd() * 60; size[i] = .55 + rnd() * .6; }
const talk = i => i < GROUPED && i % PER < 3;              // three triangles of each kind carry words

let W = 0, H = 0, dpr = 1, S = { x: 0, y: 0, k: 1 }, masks = [], stage, listBox;
function layout() {
  const b = hero.getBoundingClientRect(), rel = el => { const r = el.getBoundingClientRect(); return { l: r.left - b.left, t: r.top - b.top, r: r.right - b.left, b: r.bottom - b.top }; };
  const first = !W;
  W = b.width; H = b.height;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  const s = rel(slotEl), copy = rel($('#copy')), list = rel($('#finds')), line = rel($('#line'));
  S = { x: s.l, y: s.t, k: (s.r - s.l) / 358 };
  const wide = W > 900;
  listBox = list;
  masks = [copy, ...finds.map((li, k) => { const r = rel(li.querySelector('button')), q = rel(li); return { l: r.l, t: r.t, r: r.r, b: r.b, k, full: q }; }), { l: 0, t: line.t, r: W, b: wide ? H : line.b }, { l: 0, t: -40, r: W, b: wide ? 76 : 64 }];
  stage = wide ? { l: copy.r + 20, r: W - 40, t: 100, b: line.t - 30 } : { l: 14, r: W - 14, t: copy.b + 24, b: line.t - 12 };
  seed = 77;
  for (let i = 0; i < N; i++) {
    let X, Y, tries = 0;
    do {
      // Themed comments start in the open field; one-offs fill the rest.
      const inStage = i < GROUPED && rnd() < .72;
      X = inStage ? stage.l + rnd() * (stage.r - stage.l) : rnd() * W;
      Y = inStage ? stage.t + rnd() * (stage.b - stage.t) : rnd() * H;
    } while (++tries < 30 && (masks.some(m => X > m.l - 26 && X < m.r + 26 && Y > m.t - 20 && Y < m.b + 20)
      || (i >= GROUPED && X > listBox.l - 20 && Y > listBox.t - 50 - rnd() * 50 && Y < listBox.b + 30 + rnd() * 60)
      || (i >= GROUPED && X > s.l - 24 - rnd() * 50 && X < s.r + 24 + rnd() * 50 && Y > s.t - 24 - rnd() * 50 && Y < s.b + 24 + rnd() * 50)   // one-offs keep clear of the R
      || (wide && X < copy.r + 170 && rnd() > .12 + .88 * Math.max(0, X - copy.r) / 170)));
    if (talk(i)) {                                         // spread the readable ones so their words never collide
      const k = i / PER | 0, j = i % PER, w = (wide ? listBox.l : stage.r) - stage.l;
      X = stage.l + w * (wide ? [[.08, .5, .3], [.46, .1, .62], [.2, .56, .04]][k][j] : [[.05, .3, .1], [.4, .1, .3], [.12, .4, .2]][k][j]);
      Y = stage.t + (stage.b - stage.t) * [[.06, .3, .72], [.44, .24, .62], [.82, .12, .55]][k][j];
    }
    hx[i] = X; hy[i] = Y;
    if (first) { x[i] = X; y[i] = Y; }
  }
}

// WebGL
let gl, prog, buf, loc;
const FL = 9, data = new Float32Array(N * FL);
const VS = `#version 300 es
in vec2 v; in vec4 a; in vec4 b; in float c; uniform vec2 res; out vec4 col;
const vec3 K[4]=vec3[4](vec3(.612,.796,.827),vec3(.286,.604,.675),vec3(.878,.863,.804),vec3(.133,.353,.420));
void main(){
  float f=b.x, ca=cos(c), sa=sin(c);
  vec2 p=vec2(v.x*ca+v.y*sa, (-v.x*sa+v.y*ca)*cos(f)); p=vec2(p.x*ca-p.y*sa, p.x*sa+p.y*ca);
  float cr=cos(a.z), sr=sin(a.z); p=mat2(cr,sr,-sr,cr)*p*a.w+a.xy;
  gl_Position=vec4(p/res*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  int k=int(b.w); float al=fract(b.w)*1.0101;
  float lit=mix(.42+.58*abs(cos(f))+.16*sin(f)*ca, b.z, smoothstep(.9,1.,cos(f)));
  vec3 rgb=mix(K[k],vec3(.831,.659,.294),b.y)*lit; col=vec4(rgb*al,al);
}`;
const FS = `#version 300 es
precision mediump float; in vec4 col; out vec4 o; void main(){o=col;}`;
function initGL() {
  gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return false;
  prog = gl.createProgram();
  for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s); }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return false; }
  gl.useProgram(prog);
  const at = (name, size, stride, off, div) => { const l = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, off); gl.vertexAttribDivisor(l, div); };
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 1, -.866, -.5, .866, -.5]), gl.STATIC_DRAW);
  at('v', 2, 0, 0, 0);
  buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  at('a', 4, FL * 4, 0, 1); at('b', 4, FL * 4, 16, 1); at('c', 1, FL * 4, 32, 1);
  loc = gl.getUniformLocation(prog, 'res');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return true;
}

// State
const count = [0, 0, 0], formedAt = [0, 0, 0], docked = [false, false, false], apart = [1, 1, 1], reachAt = [0, 0, 0];
let now = 0, active = -1, fullAt = 0, done = false, closeAt = 0, lastInput = 0, breath = 0, nextAt = 0, cursor = 0;
const hand = { by: '', x: 0, y: 0, ax: 0, ay: 0, avx: 0, avy: 0, want: -1, off: 0, since: 0 };
const setBy = by => { if (hand.by !== by) { hand.by = by; hero.dataset.by = by; } };
const say = t => { if (statusEl.textContent !== t) statusEl.textContent = t; };

function buildControls() {
  const tri = '<path d="M0 0H10L5 9Z"/><path d="M12 0H22L17 9Z"/><path d="M24 0H34L29 9Z"/>';
  finds.forEach((li, k) => {
    const p = li.querySelector('.theme'), b = document.createElement('button');
    b.type = 'button'; b.innerHTML = `<svg viewBox="0 0 34 9" aria-hidden="true">${tri}</svg><span>${p.textContent}</span>`;
    b.setAttribute('aria-label', `${p.textContent}: gather these comments`);
    b.addEventListener('click', () => { if (!root.classList.contains('gl') || formedAt[k]) return; lastInput = now; start('key', k); });
    p.replaceWith(b); li._pips = b.querySelectorAll('path');
  });
}
function mark(k, on) {
  finds[k].classList.toggle('formed', on); leads[k].classList.toggle('formed', on);
}
function release(k) { for (let i = k * PER; i < (k + 1) * PER; i++) if (mode[i] === 1) { mode[i] = 0; cell[i] = -1; } count[k] = 0; }
function pickKind(px, py) {                                // the kind with most loose triangles near the hand
  const near = [0, 0, 0];
  for (let i = 0; i < GROUPED; i++) { const dx = x[i] - px, dy = y[i] - py; if (!mode[i] && dx * dx + dy * dy < 25600) near[i / PER | 0]++; }
  let best = -1; for (let k = 0; k < 3; k++) if (!formedAt[k] && (best < 0 || near[k] > near[best])) best = k;
  return best;
}
// A tap, a theme button or the self-running demo: a hand that isn't the mouse.
function start(by, k, px, py) {
  if (done) return;
  if (k >= 0 && active >= 0 && active !== k) { release(active); active = -1; }
  if (active < 0) { hand.ax = px ?? S.x + 179 * S.k; hand.ay = py ?? (stage.t + stage.b) / 2; }
  hand.want = k; hand.x = px ?? hand.ax; hand.y = py ?? hand.ay; hand.since = now; nextAt = 0; setBy(by);
}
function reset() {
  for (let i = 0; i < GROUPED; i++) { mode[i] = 0; cell[i] = -1; const a = rnd() * 6.283, p = 120 + rnd() * 380; vx[i] += Math.cos(a) * p; vy[i] += Math.sin(a) * p; }
  for (let k = 0; k < 3; k++) { count[k] = formedAt[k] = 0; docked[k] = false; apart[k] = 1; mark(k, false); }
  active = -1; done = false; closeAt = 0; nextAt = now + .5; setBy(''); root.classList.remove('done');
  if (document.activeElement === scatterBtn) finds[0].querySelector('button').focus({ preventScroll: true });
  scatterBtn.hidden = true; lastInput = now; autoLeft = false; say(IDLE);
}
let autoLeft = true;

const free = e => !e.target.closest('a,button,.hero-copy');
let touch = false;
hero.addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; });
hero.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || !root.classList.contains('gl')) return;
  lastInput = now;
  if (!free(e)) { if (hand.by === 'mouse') { setBy(''); hand.off = now; } else if (hand.by === 'auto') { setBy(''); hand.off = now; } return; }
  const b = hero.getBoundingClientRect(), px = e.clientX - b.left, py = e.clientY - b.top;
  if (hand.by !== 'mouse') { if (active < 0) { hand.ax = px; hand.ay = py; } hand.want = -1; setBy('mouse'); }
  hand.x = px; hand.y = py;
});
hero.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch' && hand.by === 'mouse') { setBy(''); hand.off = lastInput = now; } });
hero.addEventListener('click', e => {                      // click, not touchstart: the page always scrolls
  if (!touch || !free(e)) return;
  lastInput = now; const b = hero.getBoundingClientRect(); start('tap', -1, e.clientX - b.left, e.clientY - b.top);
});
scatterBtn.addEventListener('click', reset);

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
function step(dt) {
  now += dt;
  // Nobody has touched it for a few seconds: play it once, slowly.
  if (autoLeft && !done && !hand.by && now - lastInput > 3.5) start('auto', -1);
  if (hand.by === 'auto') {
    const t = now - hand.since, w = listBox.l > stage.l + 200 ? listBox.l - stage.l : stage.r - stage.l, h = stage.b - stage.t;
    hand.x = stage.l + w * (.5 + .27 * Math.sin(t * .8)); hand.y = stage.t + h * (.5 + .24 * Math.sin(t * 1.15 + .6));
  }

  if (hand.by && active < 0 && !done && now > nextAt) {
    active = hand.want >= 0 ? hand.want : pickKind(hand.x, hand.y);
    if (active >= 0) { reachAt[active] = now; hand.ax = hand.x; hand.ay = hand.y; hand.avx = hand.avy = 0; }
  }
  if (!hand.by && active >= 0 && now - hand.off > .9) { release(active); active = -1; say('Let go too soon and it falls apart. A few alike aren’t enough.'); }

  // the hand's own spring, so a held group trails the cursor
  const stepHand = 90 * dt; hand.avx += (hand.x - hand.ax) * stepHand; hand.avy += (hand.y - hand.ay) * stepHand;
  const hd = Math.exp(-17 * dt); hand.avx *= hd; hand.avy *= hd; hand.ax += hand.avx * dt; hand.ay += hand.avy * dt;

  if (active >= 0 && hand.by) {
    const k = active, held = now - reachAt[k], quick = hand.by === 'key' || hand.by === 'tap' ? 1.7 : hand.by === 'auto' ? .8 : 1;
    const speed = Math.hypot(hand.avx, hand.avy), reach = 120 + held * held * 150 * quick + speed * .08, r2 = reach * reach;
    let quota = Math.ceil(PER * dt * (.42 + Math.min(speed / 2600, .35)) * quick);
    for (let s = 0; s < PER && quota > 0 && count[k] < PER; s++) {
      cursor = (cursor + 7) % PER; const i = k * PER + cursor;
      if (mode[i]) continue; const dx = x[i] - hand.ax, dy = y[i] - hand.ay; if (dx * dx + dy * dy > r2) continue;
      const c = cells[k][count[k]]; mode[i] = 1; cell[i] = count[k]++; lx[i] = c.x; ly[i] = c.y; rotT[i] = c.r; facet[i] = c.f; far[i] = Math.hypot(c.x - cells[k].cx, c.y - cells[k].cy); quota--;
    }
    if (count[k] < PER) fullAt = now;
    else if (now - fullAt > .4) {                          // let the last ones land before it lights

      formedAt[k] = now; active = -1; nextAt = now + 1.1;
      if (hand.by === 'key' || hand.by === 'tap') { setBy(''); lastInput = now; }
    } else say(count[k] < PER / 3 ? 'One on its own stays quiet.' : count[k] < PER * 2 / 3 ? 'A few alike. Not enough yet.' : 'Nearly a pattern.');
  }

  for (let k = 0; k < 3; k++) {
    if (finds[k]._pips) for (let j = 0; j < 3; j++) finds[k]._pips[j].classList.toggle('on', count[k] >= PER * (j + 1) / 3 - .5);
    if (formedAt[k] && !docked[k] && now - formedAt[k] > .45) {
      docked[k] = true; for (let i = k * PER; i < (k + 1) * PER; i++) mode[i] = 2;
      mark(k, true); const left = 3 - docked.filter(Boolean).length;
      const title = finds[k].querySelector('.find').textContent;
      say(left ? `Enough of them agree. That’s a finding. ${left} to go.` : 'Three findings. The one-offs stay loose.');
      sayEl.textContent = `Finding: ${title}.`;
      if (!left) closeAt = now + 1;
    }
    apart[k] += ((done ? 0 : 1) - apart[k]) * (1 - Math.exp(-3.2 * dt));
  }
  if (closeAt && now > closeAt) { closeAt = 0; done = true; setBy(''); root.classList.add('done'); scatterBtn.hidden = false; }
  breath += ((done ? 1 : 0) - breath) * (1 - Math.exp(-1.5 * dt));

  const unit = 143 * S.k / n / 1.732, mouse = hand.by === 'mouse', sortR = 150, k2 = sortR * sortR;
  for (let i = 0; i < N; i++) {
    const m = mode[i], kd = kindOf(i); let tx, ty, K, C;
    if (m === 0) {
      const p = ph[i], amp = done ? 9 : 20;
      tx = hx[i] + Math.sin(now * .33 + p) * amp + Math.sin(now * .9 + p * 3) * 5; ty = hy[i] + Math.cos(now * .27 + p * 2) * amp + Math.cos(now * .8 + p * 5) * 5; K = 5; C = 3.2;
      if (active >= 0 && kd !== active) {                  // other kinds make room for the group
        const dx = x[i] - hand.ax, dy = y[i] - hand.ay, d2 = dx * dx + dy * dy;
        if (d2 < k2 && d2 > 1) { const d = Math.sqrt(d2), f = (1 - d / sortR) * 120; tx += dx / d * f; ty += dy / d * f; }
      }
      flip[i] += spin[i] * dt;
    } else {
      const c = cells[kd];
      if (m === 1) { tx = hand.ax + (lx[i] - c.cx) * S.k; ty = hand.ay + (ly[i] - c.cy) * S.k; K = stiff[i]; C = 10; }
      else { tx = S.x + (lx[i] + APART[kd][0] * apart[kd]) * S.k; ty = S.y + (ly[i] + APART[kd][1] * apart[kd]) * S.k; K = stiff[i] * .7; C = 11; }
      if (m === 2 && mouse) {                              // the finished R still gives under the cursor
        const dx = tx - hand.x, dy = ty - hand.y, d2 = dx * dx + dy * dy;
        if (d2 < 8100 && d2 > 1) { const d = Math.sqrt(d2), f = (1 - d / 90) ** 2 * 26; tx += dx / d * f; ty += dy / d * f; }
      }
      const flat = Math.round(flip[i] / 6.2832) * 6.2832, e = 1 - Math.exp(-7 * dt);
      flip[i] += (flat - flip[i]) * e; let dr = (rotT[i] - rot[i]) % 6.2832; if (dr > 3.1416) dr -= 6.2832; if (dr < -3.1416) dr += 6.2832; rot[i] += dr * e;
    }
    const damp = Math.exp(-C * dt);
    vx[i] = (vx[i] + (tx - x[i]) * K * dt) * damp; vy[i] = (vy[i] + (ty - y[i]) * K * dt) * damp;
    x[i] += vx[i] * dt; y[i] += vy[i] * dt;
    const lit = kd < 3 && formedAt[kd] && now - formedAt[kd] > far[i] * .0022 ? 1 : 0;
    gold[i] += (lit - gold[i]) * (1 - Math.exp(-12 * dt));

    let al = m ? 1 : kd === 3 ? .85 : .92;
    if (!m) for (const f of frags) if (f.a > .02) {
      const d = Math.max(f.x - x[i], x[i] - f.x - f.w, f.y - y[i], y[i] - f.y - f.h);
      if (d < 20) al *= 1 - f.a * (1 - clamp((d - 7) / 13, 0, 1));
    }
    for (const m of masks) {                               // text always wins
      const q = m.full && docked[m.k] ? m.full : m;
      const d = Math.max(q.l - x[i], x[i] - q.r, q.t - y[i], y[i] - q.b);
      if (d < 34) al *= clamp((d - 6) / 28, .04, 1);
    }
    const word = talk(i) && !m, sz = unit * (m ? .88 + breath * .07 * Math.sin(now * 1.1 + (lx[i] + ly[i]) * .012) : word ? 1.5 : size[i]);
    const o = i * FL;
    data[o] = x[i]; data[o + 1] = y[i]; data[o + 2] = rot[i]; data[o + 3] = sz;
    data[o + 4] = word ? 0 : flip[i]; data[o + 5] = gold[i]; data[o + 6] = m ? facet[i] : 1; data[o + 7] = kd + clamp(al, 0, 1) * .99; data[o + 8] = ph[i];
  }
}

// Words: at most three, nearest the cursor, or one of each kind when nobody is there.
const frags = [];
function buildWords() {
  WORDS.forEach((w, k) => w.forEach((t, j) => { const s = document.createElement('span'); s.className = 'frag'; s.setAttribute('aria-hidden', 'true'); s.textContent = t; hero.insertBefore(s, $('#copy')); frags.push({ s, i: k * PER + j, j, w: 0, h: 0, a: 0, x: 0, y: 0 }); }));
  sizeWords();
}
const sizeWords = () => frags.forEach(f => { f.w = f.s.offsetWidth; f.h = f.s.offsetHeight; });
function words() {
  const loose = frags.filter(f => !mode[f.i] && (active < 0 || kindOf(f.i) === active));
  let show;
  if (hand.by) show = loose.map(f => [f, Math.hypot(x[f.i] - hand.ax, y[f.i] - hand.ay)]).filter(a => a[1] < 300).sort((a, b) => a[1] - b[1]).slice(0, small ? 1 : 3).map(a => a[0]);
  else show = loose.filter(f => f.j === 0).slice(small ? 1 : 0);
  if (done || now < nextAt) show = [];                       // let a new finding dock before more words appear
  for (const f of frags) {
    const on = show.includes(f); f.s.classList.toggle('on', on); f.a += ((on ? 1 : 0) - f.a) * .14;
    if (mode[f.i]) continue;
    const right = x[f.i] + 16 + f.w < W - 12;
    f.x = clamp(right ? x[f.i] + 16 : x[f.i] - 16 - f.w, 12, W - 12 - f.w); f.y = y[f.i] - 9;
    f.s.style.transform = `translate(${f.x.toFixed(1)}px,${f.y.toFixed(1)}px)`;
  }
}

function draw() {
  gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(loc, W, H); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data); gl.drawArraysInstanced(gl.TRIANGLES, 0, 3, N);
}
let raf = 0, last = 0, seen = true, slow = 0;
function frame(t) {
  raf = requestAnimationFrame(frame);
  const raw = last ? (t - last) / 1000 : 1 / 60; last = t;
  slow = raw > .024 ? slow + 1 : 0;
  if (slow > 45 && dpr > 1) { dpr = 1; slow = 0; layout(); }  // struggling: drop resolution once
  const dt = Math.min(raw, .05), k = dt > .02 ? 2 : 1;
  for (let i = 0; i < k; i++) step(dt / k);
  words(); draw();
}
function play() {
  const on = root.classList.contains('gl') && seen && !document.hidden;
  if (on && !raf) { last = 0; raf = requestAnimationFrame(frame); }
  if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
}
// Static version: the drawn SVG with all three findings showing.
function goStatic() {
  root.classList.remove('live', 'gl', 'done'); play(); scatterBtn.hidden = true;
  frags.forEach(f => f.s.classList.remove('on')); finds.forEach((li, k) => { mark(k, true); const b = li.querySelector('button'); if (b) b.disabled = true; });
  statusEl.textContent = 'Comments that say the same thing lock together. One-offs stay loose.';
}
function goLive() {
  if (!initGL()) return goStatic();
  root.classList.add('live', 'gl'); finds.forEach((li, k) => { mark(k, docked[k]); li.querySelector('button').disabled = false; });
  scatterBtn.hidden = !done; root.classList.toggle('done', done); say(done ? 'Three findings. The one-offs stay loose.' : IDLE);
  lastInput = now; layout(); play();
}
if (!calm.matches) {
  dpr = Math.min(devicePixelRatio || 1, 2);
  buildControls(); buildWords(); goLive();
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); goStatic(); });
  canvas.addEventListener('webglcontextrestored', () => { if (!calm.matches) goLive(); });
  calm.addEventListener('change', () => calm.matches ? goStatic() : goLive());
  new IntersectionObserver(e => { seen = e[0].isIntersecting; play(); }).observe(hero);
  document.addEventListener('visibilitychange', play);
  new ResizeObserver(() => { if (Math.abs(hero.offsetWidth - W) > 1 || Math.abs(hero.offsetHeight - H) > 1) layout(); }).observe(hero);
  document.fonts.ready.then(() => { layout(); sizeWords(); });
}
