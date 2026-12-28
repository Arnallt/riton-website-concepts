(() => {
  // menu
  const btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  const setMenu = open => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); btn.focus(); } });

  // the line. x is 0 (all your side) to 1 (all their side); EDGE keeps the grip on screen.
  const scene = document.getElementById('scene'), night = document.getElementById('night');
  const seam = document.getElementById('seam'), range = document.getElementById('range');
  let EDGE = 32; const turned = matchMedia('(max-width: 760px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
  let x = .5, v = 0, raf = 0, box, vertical, touched = false;

  const measure = () => {
    box = scene.getBoundingClientRect(); vertical = turned.matches; EDGE = vertical ? 26 : 32;
    range.setAttribute('aria-orientation', vertical ? 'vertical' : 'horizontal');
  };
  const size = () => vertical ? box.height : box.width;
  const travel = () => size() - EDGE * 2;
  const say = p => p <= 2 ? 'Manager’s side only' : p >= 98 ? 'Employee’s side only' : `${p}% employee’s side, ${100 - p}% manager’s side`;

  function draw() {
    const px = EDGE + x * travel(), rest = size() - px;
    night.style.clipPath = vertical ? `inset(0 0 ${rest}px 0)` : `inset(0 ${rest}px 0 0)`;
    seam.style.transform = vertical ? `translate3d(0,${px}px,0)` : `translate3d(${px}px,0,0)`;
  }
  function report(p) { range.value = p; range.setAttribute('aria-valuetext', say(+range.value)); }
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  function spring(to, velocity, damping) {
    stop(); v = velocity; report(Math.round(to * 100));
    if (still.matches) { x = to; v = 0; return draw(); }
    let last = performance.now();
    raf = requestAnimationFrame(function step(now) {
      let dt = Math.min(now - last, 64) / 1000; last = now;
      for (; dt > 0; dt -= .004) { const h = Math.min(dt, .004); v += (-230 * (x - to) - damping * v) * h; x += v * h; }
      if (Math.abs(x - to) < .0004 && Math.abs(v) < .004) { x = to; v = 0; raf = 0; return draw(); }
      draw(); raf = requestAnimationFrame(step);
    });
  }
  // rest where both sides, or one whole side, can be read
  const settle = p => [0, .5, 1].find(s => Math.abs(s - p) < .07) ?? Math.max(0, Math.min(1, p));
  const at = e => ((vertical ? e.clientY - box.top : e.clientX - box.left) - EDGE) / travel();
  const friction = p => { // past an end, the line gives a little and then holds
    const over = p < 0 ? -p : p > 1 ? p - 1 : 0; if (!over) return p;
    const px = over * travel(), give = 22 * px / (px + 90) / travel();
    return p < 0 ? -give : 1 + give;
  };

  let id = null, grab = 0, trail = [];
  seam.addEventListener('pointerdown', e => {
    if (id !== null || e.button) return;
    touched = true; stop(); measure(); id = e.pointerId; seam.setPointerCapture(id);
    grab = at(e) - x; trail = [[e.timeStamp, x]];
    seam.classList.add('held'); document.documentElement.classList.add('dragging');
  });
  seam.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    x = friction(at(e) - grab); draw(); report(Math.round(x * 100));
    trail.push([e.timeStamp, x]); while (trail.length > 2 && e.timeStamp - trail[0][0] > 80) trail.shift();
  });
  const release = e => {
    if (e.pointerId !== id) return;
    id = null; seam.classList.remove('held'); document.documentElement.classList.remove('dragging');
    const [t0, x0] = trail[0], [t1, x1] = trail.at(-1);
    const speed = t1 > t0 && e.timeStamp - t1 < 60 ? (x1 - x0) / (t1 - t0) * 1000 : 0;
    spring(settle(x + speed * .12), speed, 25);
  };
  seam.addEventListener('pointerup', release);
  seam.addEventListener('pointercancel', release);
  seam.addEventListener('click', e => { e.stopPropagation(); range.focus({ preventScroll: true }); });

  // tap or click anywhere in the room to bring the line there
  scene.addEventListener('click', e => {
    if (String(getSelection())) return;
    touched = true; measure(); spring(settle(at(e)), v, 30);
  });

  // keyboard and assistive tech: the native range, no animation
  range.addEventListener('input', () => { touched = true; stop(); v = 0; measure(); x = range.value / 100; report(range.value); draw(); });
  range.addEventListener('keydown', e => {
    const d = { ArrowRight: 5, ArrowLeft: -5, ArrowDown: vertical ? 5 : -5, ArrowUp: vertical ? -5 : 5 }[e.key];
    if (!d) return;
    e.preventDefault(); range.value = +range.value + d; range.dispatchEvent(new Event('input'));
  });

  new ResizeObserver(() => { measure(); draw(); }).observe(scene);
  measure(); draw(); report(50);

  // one small nudge, once per person, to show the line moves
  const KEY = 'riton-two-views-nudged';
  let seen = true; try { seen = localStorage.getItem(KEY); } catch {}
  if (!seen && !still.matches) setTimeout(() => {
    if (touched || document.hidden || scene.getBoundingClientRect().bottom < 200) return;
    try { localStorage.setItem(KEY, 1); } catch {}
    spring(.5, vertical ? .7 : -.7, 14);
  }, 1100);
})();
