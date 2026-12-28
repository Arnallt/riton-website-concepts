// The menu, and the one big moment: status strips that peel off the report.
(() => {
  const menu = document.querySelector('.menu-btn');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true'));
  document.getElementById('menu').addEventListener('click', () => menu.setAttribute('aria-expanded', 'false'));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { menu.setAttribute('aria-expanded', 'false'); menu.focus(); }
  });

  // Reduced motion keeps the no-JS layout: each status beside its finding.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  reduce.addEventListener('change', () => location.reload());
  if (reduce.matches) return;

  const report = document.getElementById('report');
  const foot = report.querySelector('.sheet-foot'), rule = report.querySelector('.rule'), finish = report.querySelector('.finish');
  document.documentElement.classList.add('peel');

  /* Geometry. The loose end is the strip's bottom-right corner. `a` is how far it has been
     pulled left, `b` how far up. The crease is the perpendicular bisector between where the
     corner was and where it is now, so the corner is always exactly under the pointer.
     Everything past the crease is mirrored across it: that is the flap. */
  const REST = [34, 20], HOVER = [58, 33], SLOPE = .6;
  const limit = (a, b) => Math.max(-Math.min(SLOPE * a, a * a / 400), Math.min(SLOPE * a, b));

  function cut(pts, mx, my, nx, ny, side) { // keep the part of a polygon on one side of the crease
    const out = [], d = p => side * ((p[0] - mx) * nx + (p[1] - my) * ny);
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], dp = d(p), dq = d(q);
      if (dp >= 0) out.push(p);
      if ((dp > 0 && dq < 0) || (dp < 0 && dq > 0)) { const t = dp / (dp - dq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    });
    return out.length ? `polygon(${out.map(p => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`)})` : 'polygon(0 0)';
  }

  const tapes = [...report.querySelectorAll('.slot')].map((slot, i) => {
    const under = slot.querySelector('.under'), words = slot.querySelector('.strip').innerHTML;
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'tape';
    el.innerHTML = `<span class="face">${words}<span class="vh">. Peel to see what is behind it.</span></span><span class="lift" aria-hidden="true"><span class="flap"><span class="ghost">${words}</span></span></span>`;
    slot.append(el);
    under.tabIndex = -1; under.setAttribute('aria-hidden', 'true');
    const face = el.firstChild, lift = el.lastChild, flap = lift.firstChild;

    const t = { el, under, a: REST[0], b: REST[1], va: 0, vb: 0, to: REST, k: 320, c: 30, o: 1, W: 0, H: 0, off: false, held: false, gone: false };
    let raf = 0, last = 0, press = null, dragged = false;

    t.draw = () => {
      const { W, H, a, b } = t; if (!W) return;
      const len = Math.hypot(a, b) || 1, nx = a / len, ny = b / len, mx = W - a / 2, my = H - b / 2;
      const box = [[0, 0], [W, 0], [W, H], [0, H]], k = 2 * (mx * nx + my * ny);
      face.style.clipPath = cut(box, mx, my, nx, ny, -1);
      flap.style.clipPath = cut(box, mx, my, nx, ny, 1);
      flap.style.transform = `matrix(${1 - 2 * nx * nx},${-2 * nx * ny},${-2 * nx * ny},${1 - 2 * ny * ny},${k * nx},${k * ny})`;
      // Light across the bend: dark where the paper turns over, a highlight at the top of the curl.
      const at = (Math.abs(W * nx) + Math.abs(H * ny)) / 2 + (mx - W / 2) * nx + (my - H / 2) * ny, r = Math.min(30, 5 + a * .11);
      flap.style.backgroundImage = `linear-gradient(${Math.atan2(nx, -ny)}rad,#6f9ba3 ${at}px,#a9c7ca ${at + r * .3}px,#e9f2f1 ${at + r * .8}px,#c3d8d9 ${at + r * 1.9}px,#b4cdd0 100%)`;
      lift.style.opacity = face.style.opacity = t.o;
    };

    function done() {
      t.gone = true; cancelAnimationFrame(raf); raf = 0;
      const focused = document.activeElement === el;
      el.hidden = true; under.removeAttribute('aria-hidden');
      if (focused) under.focus({ preventScroll: true });
      if (tapes.every(x => x.gone)) { rule.hidden = true; finish.hidden = false; }
    }

    function tick(now) {
      const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now;
      if (!t.held) for (let left = dt; left > 0; left -= .004) { // small fixed steps keep the spring stable
        const s = Math.min(.004, left);
        t.va += (t.k * (t.to[0] - t.a) - t.c * t.va) * s; t.a += t.va * s;
        t.vb += (t.k * (t.to[1] - t.b) - t.c * t.vb) * s; t.b += t.vb * s;
      }
      if (t.a < 6) { t.a = 6; t.va = Math.max(0, t.va); }
      if (t.off && t.a > t.W * 1.55) t.o -= dt / .16; else t.o = Math.min(1, t.o + dt / .1);
      if (t.off && t.o <= 0) { t.draw(); return done(); }
      const still = !t.held && !t.off && t.o === 1 && Math.abs(t.va) + Math.abs(t.vb) < 4 && Math.hypot(t.to[0] - t.a, t.to[1] - t.b) < .3;
      if (still) [t.a, t.b] = t.to;
      t.draw();
      raf = still ? 0 : requestAnimationFrame(tick);
    }
    t.run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    t.go = (to, k, c) => { t.to = to; t.k = k; t.c = c; t.run(); };
    t.settle = () => { t.off = false; t.go(REST, 320, 30); };
    t.peel = () => { t.off = true; t.go([t.W * 2.2, Math.min(t.b + 60, 160)], 60, 15.5); };

    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !t.off && !t.held) { touched = true; t.go(HOVER, 320, 30); } });
    el.addEventListener('pointerleave', () => { if (!t.off && !t.held) t.settle(); });

    el.addEventListener('pointerdown', e => {
      if (press || e.button) return;
      touched = true; dragged = false;
      press = { id: e.pointerId, x: e.clientX, y: e.clientY, a: t.a, b: t.b, s: [[e.timeStamp, e.clientX, e.clientY]], wasOff: t.off };
      if (t.off) { hold(e); dragged = true; } // caught in mid-air
    });
    function hold(e) { t.held = true; t.off = false; t.va = t.vb = 0; el.setPointerCapture(e.pointerId); el.classList.add('held'); t.run(); }
    el.addEventListener('pointermove', e => {
      if (!press || e.pointerId !== press.id) return;
      const dx = press.x - e.clientX, dy = press.y - e.clientY;
      if (!t.held) {
        if (Math.hypot(dx, dy) < 5) return;
        press.a = t.a; press.b = t.b; dragged = true; hold(e);
      }
      press.s.push([e.timeStamp, e.clientX, e.clientY]);
      while (press.s.length > 2 && e.timeStamp - press.s[0][0] > 90) press.s.shift();
      t.a = Math.max(6, press.a + dx); t.b = limit(t.a, press.b + dy);
      t.run();
    });
    function up(e) {
      if (!press || e.pointerId !== press.id) return;
      const [t0, x0, y0] = press.s[0]; press = null;
      if (!t.held) return;
      t.held = false; el.classList.remove('held');
      const ms = e.timeStamp - t0, moving = ms > 0 && ms < 200 && e.type === 'pointerup';
      t.va = moving ? (x0 - e.clientX) / ms * 1000 : 0; t.vb = moving ? (y0 - e.clientY) / ms * 1000 : 0;
      // Far enough, or flicked left. A flick back to the right always lays it down again.
      const far = t.a > Math.min(t.W * .6, 320) && t.va > -300, flicked = t.va > 400;
      if (e.type === 'pointerup' && (far || flicked)) t.peel(); else t.settle();
    }
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up); // the browser took over to scroll: lay it back down
    el.addEventListener('click', e => { if (dragged && e.detail) { dragged = false; return; } t.va = 0; t.peel(); });

    t.put = delay => { // lay the strip back over the finding
      el.hidden = false; t.gone = false; t.off = false; t.o = 0; t.a = t.W * 1.6; t.b = 40; t.va = t.vb = 0;
      under.setAttribute('aria-hidden', 'true'); t.draw();
      setTimeout(() => t.go(REST, 130, 23), delay);
    };
    new ResizeObserver(() => { if (el.offsetWidth) { ({ width: t.W, height: t.H } = el.getBoundingClientRect()); t.draw(); } }).observe(el);
    ({ width: t.W, height: t.H } = el.getBoundingClientRect()); t.draw();
    return t;
  });

  finish.querySelector('button').addEventListener('click', () => {
    finish.hidden = true; rule.hidden = false;
    tapes.forEach((t, i) => t.put([0, 45, 80, 105][i]));
    tapes[0].el.focus({ preventScroll: true });
  });

  // Once, shortly after load: the first strip lifts its corner, so people know it can.
  var touched = false;
  setTimeout(() => {
    if (touched || document.hidden) return;
    tapes[0].go([190, 84], 90, 17);
    setTimeout(() => { if (!touched) tapes[0].settle(); }, 620);
  }, 1000);
})();
