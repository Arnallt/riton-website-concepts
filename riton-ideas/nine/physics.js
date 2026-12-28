// Small 2D rigid-body step for rounded triangles sliding on a table. No DOM in here.
import { SLOTS } from './clay.js';

const ROUND = 0.105, SQ3 = Math.sqrt(3), INNER = 1 / SQ3 - 2 * ROUND;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function makeBody(ids) {
  const cx = ids.reduce((s, i) => s + SLOTS[i].x, 0) / ids.length, cy = ids.reduce((s, i) => s + SLOTS[i].y, 0) / ids.length;
  return { ids, off: ids.map((i) => ({ x: SLOTS[i].x - cx, y: SLOTS[i].y - cy, up: SLOTS[i].up })), cx, cy,
    x: 0, y: 0, a: 0, vx: 0, vy: 0, w: 0, rest: 0, im: 1 / ids.length, ii: ids.length > 1 ? 0.6 : 5, goal: null, held: null, ghost: false };
}

export function outline(b, S) { // inner corners of each part; the round corners are a radius around them
  const c = Math.cos(b.a), s = Math.sin(b.a), R = INNER * S;
  return b.off.map((o) => {
    const f = o.up ? 1 : -1;
    return [[0, -R * f], [R * SQ3 / 2, R * f / 2], [-R * SQ3 / 2, R * f / 2]].map(([x, y]) => {
      x += o.x * S; y += o.y * S; return [b.x + x * c - y * s, b.y + x * s + y * c];
    });
  });
}

function onEdge(p, a, b) {
  const ex = b[0] - a[0], ey = b[1] - a[1], t = clamp(((p[0] - a[0]) * ex + (p[1] - a[1]) * ey) / (ex * ex + ey * ey), 0, 1);
  return [a[0] + ex * t, a[1] + ey * t];
}
const inside = (p, poly) => {
  let sign = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], z = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    if (z && sign && Math.sign(z) !== sign) return false; sign = Math.sign(z) || sign;
  }
  return true;
};
export function pointGap(p, b, S) { // distance from a point to a body's surface, negative inside
  let best = 1e9;
  for (const poly of outline(b, S)) {
    if (inside(p, poly)) return -ROUND * S;
    for (let i = 0; i < 3; i++) { const q = onEdge(p, poly[i], poly[(i + 1) % 3]); best = Math.min(best, Math.hypot(p[0] - q[0], p[1] - q[1]) - ROUND * S); }
  }
  return best;
}

function separate(A, B) { // convex polygons, normal points from A to B
  let pen = 1e9, n = null, apart = false;
  for (const [P, flip] of [[A, 1], [B, -1]]) for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length]; let nx = b[1] - a[1], ny = a[0] - b[0]; const l = Math.hypot(nx, ny); nx /= l; ny /= l;
    const c = P[(i + 2) % P.length]; if ((c[0] - a[0]) * nx + (c[1] - a[1]) * ny > 0) { nx = -nx; ny = -ny; }
    const Q = P === A ? B : A; let m = 1e9;
    for (const q of Q) m = Math.min(m, (q[0] - a[0]) * nx + (q[1] - a[1]) * ny);
    if (m > 0) apart = true; else if (-m < pen) { pen = -m; n = [nx * flip, ny * flip]; }
  }
  let best = 1e9; const c = [];
  for (const [P, Q, f] of [[A, B, 1], [B, A, -1]]) for (const p of P) for (let i = 0; i < Q.length; i++) {
    const q = onEdge(p, Q[i], Q[(i + 1) % Q.length]), d = Math.hypot(p[0] - q[0], p[1] - q[1]);
    best = Math.min(best, d); c.push([d, p, q, f]);
  }
  // average near-equal contacts, so flat sides meet flat
  let px = 0, py = 0, k = 0, nx = 0, ny = 0;
  for (const [d, p, q, f] of c) if (d < best + 1.5) { px += (p[0] + q[0]) / 2; py += (p[1] + q[1]) / 2; k++; nx += (q[0] - p[0]) * f; ny += (q[1] - p[1]) * f; }
  const l = Math.hypot(nx, ny);
  if (apart && l > 1e-6) n = [nx / l, ny / l];
  return { d: apart ? best : -pen, n, p: [px / k, py / k] };
}

export function gapBetween(a, b, S) {
  let best = { d: 1e9 };
  for (const P of outline(a, S)) for (const Q of outline(b, S)) { const s = separate(P, Q); if (s.d < best.d) best = s; }
  best.d -= 2 * ROUND * S; return best;
}

const NOBODY = { x: 0, y: 0, vx: 0, vy: 0, w: 0, im: 0, ii: 0 };
function hit(a, b, n, p, depth, S, e) {
  const fixed = (o) => o.held || o.goal, ima = fixed(a) ? 0 : a.im, imb = fixed(b) ? 0 : b.im, iia = fixed(a) ? 0 : a.ii / (S * S), iib = fixed(b) ? 0 : b.ii / (S * S);
  if (ima + imb === 0) return;
  const push = depth * 0.45 / (ima + imb);
  a.x -= n[0] * push * ima; a.y -= n[1] * push * ima; b.x += n[0] * push * imb; b.y += n[1] * push * imb;
  const ax = p[0] - a.x, ay = p[1] - a.y, bx = p[0] - b.x, by = p[1] - b.y;
  const rel = () => [b.vx - b.w * by - a.vx + a.w * ay, b.vy + b.w * bx - a.vy - a.w * ax];
  const apply = (nx, ny, j) => { a.vx -= nx * j * ima; a.vy -= ny * j * ima; a.w -= (ax * ny - ay * nx) * j * iia; b.vx += nx * j * imb; b.vy += ny * j * imb; b.w += (bx * ny - by * nx) * j * iib; };
  const mass = (nx, ny) => ima + imb + (ax * ny - ay * nx) ** 2 * iia + (bx * ny - by * nx) ** 2 * iib;
  const v = rel(), vn = v[0] * n[0] + v[1] * n[1]; if (vn > 0) return;
  const j = -(1 + (vn < -60 ? e : 0)) * vn / mass(...n); apply(n[0], n[1], j);
  const v2 = rel(), vt = -v2[0] * n[1] + v2[1] * n[0]; apply(-n[1], n[0], clamp(-vt / mass(-n[1], n[0]), -0.25 * j, 0.25 * j));
}

export function walls(b, W) {
  const { S, box, block } = W, r = ROUND * S;
  if (block) for (let i = 0; i < b.off.length; i++) {
    const s = separate(outline(b, S)[i], block); if (s.d < r) hit(b, { ...NOBODY }, s.n, s.p, (r - s.d) * 1.6, S, 0.25);
  }
  for (const poly of outline(b, S)) for (const [x, y] of poly) {
    for (const [d, nx, ny] of [[box.l + r - x, -1, 0], [x - box.r + r, 1, 0], [box.t + r - y, 0, -1], [y - box.b + r, 0, 1]])
      if (d > 0) hit(b, { ...NOBODY }, [nx, ny], [x + nx * r, y + ny * r], d * 1.6, S, 0.25);
  }
}

export function step(W, bodies, dt) {
  const { S } = W;
  for (const b of bodies) {
    if (b.held) {
      const nx = b.held.x, ny = b.held.y; // follows the hand exactly
      b.vx = clamp((nx - b.x) / dt, -1600, 1600); b.vy = clamp((ny - b.y) / dt, -1600, 1600); b.x = nx; b.y = ny;
      b.w += (-(b.a - b.held.a) * 160 - b.w * 24) * dt; b.a += b.w * dt; continue;
    }
    if (b.goal) {
      const g = b.goal, k = g.k || 10;
      b.vx += (k * k * (g.x - b.x) - 2 * k * b.vx) * dt; b.vy += (k * k * (g.y - b.y) - 2 * k * b.vy) * dt; b.w += (k * k * (g.a - b.a) - 2 * k * b.w) * dt;
    } else {
      // sliding friction, so pieces stop with weight; and a slow sway back to upright, so words stay readable
      const v = Math.hypot(b.vx, b.vy), f = Math.exp(-2.4 * dt) * Math.max(0, 1 - 420 * dt / (v || 1)); b.vx *= f; b.vy *= f;
      b.w += (-(b.a - b.rest) * 26 - b.w * 5) * dt;
      const m = 1500 / (v || 1); if (m < 1) { b.vx *= m; b.vy *= m; } b.w = clamp(b.w, -7, 7);
    }
    b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt;
  }
  for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
    const a = bodies[i], b = bodies[j]; if (a.ghost || b.ghost) continue;
    const reach = ((a.ids.length > 1 ? 1.35 : 0.6) + (b.ids.length > 1 ? 1.35 : 0.6)) * S;
    if (Math.abs(a.x - b.x) > reach || Math.abs(a.y - b.y) > reach) continue;
    for (const P of outline(a, S)) for (const Q of outline(b, S)) { const s = separate(P, Q), d = 2 * ROUND * S - s.d; if (d > 0) hit(a, b, s.n, s.p, d, S, 0.3); }
  }
  for (const b of bodies) {
    if (!b.ghost && !b.held) walls(b, W);
    if (!(Number.isFinite(b.x + b.y + b.a + b.vx + b.vy + b.w))) { b.x = (W.box.l + W.box.r) / 2; b.y = (W.box.t + W.box.b) / 2; b.a = b.vx = b.vy = b.w = 0; }
    b.x = clamp(b.x, W.box.l, W.box.r); b.y = clamp(b.y, W.box.t, W.box.b); // last resort, never off the table
  }
}

// Where a held body may go: the pointer, stopped by the edges and the headline.
export function reachable(b, x, y, W) {
  const g = { ...b, x, y, vx: 0, vy: 0, w: 0, held: null, goal: null };
  for (let i = 0; i < 24; i++) walls(g, W);
  return g;
}
