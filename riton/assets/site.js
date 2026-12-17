// RITON · site.js · enhancement only. Every page works and reads fully without it.
// 1 nav "you are here" + mobile index dialog · 2 headcount locator (RITON.locate) · 3 scale map · 4 line draw-in.
(() => {
  // ---------- 2a. Pricing logic (pure, shared). ToS 5.1–5.2: plan by active employee count, 40% off first commitment.
  const PLANS = [
    { id: 'starter', name: 'Starter', range: '0–49 employees', max: 49, month: 399 },
    { id: 'growth', name: 'Growth', range: '50–199 employees', max: 199, month: 799 },
    { id: 'scale', name: 'Scale', range: '200–499 employees', max: 499, month: 1599 },
    { id: 'enterprise', name: 'Enterprise', range: '500+ employees', max: Infinity, month: null },
  ];
  const STOPS = [0, 50, 200, 500, 2000]; // scale-bar divisions; the open segment runs to 2000 for placement only
  const money = (v) => '£' + v.toLocaleString('en-GB', Number.isInteger(v) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const r2 = (v) => Math.round(v * 100) / 100;
  // Returns the plan for a headcount, its prices and its position (0–1) on the scale bar; null for invalid input.
  const locate = (n) => {
    n = Math.floor(Number(n));
    if (!Number.isFinite(n) || n < 1) return null;
    const i = PLANS.findIndex((p) => n <= p.max), p = PLANS[i];
    const at = Math.min(0.98, (i + Math.min(1, (n - STOPS[i]) / (STOPS[i + 1] - STOPS[i]))) / 4);
    if (!p.month) return { ...p, n, at, monthly: null, annual: null };
    return {
      ...p, n, at,
      monthly: { offer: r2(p.month * 0.6), then: p.month },        // first 3 months, then standard
      annual: { offer: r2(p.month * 10 * 0.6), then: p.month * 10 }, // 12 months for the price of 10, 40% off the first year
    };
  };
  const describe = (loc, billing) => {
    if (!loc) return 'Enter your active employee count to see your plan, its opening price and the price afterwards.';
    const head = `<b>${loc.name}</b> (${loc.range}). `;
    if (!loc.monthly) return head + 'Pricing is by agreement. <a href="mailto:hello@riton.co.uk?subject=RITON%20Enterprise">Get in touch</a>.';
    return head + (billing === 'annual'
      ? `Opening offer: ${money(loc.annual.offer)} for your first year, then ${money(loc.annual.then)} a year. Excl. VAT.`
      : `Opening offer: ${money(loc.monthly.offer)} a month for your first 3 months, then ${money(loc.monthly.then)} a month. Excl. VAT.`);
  };
  globalThis.RITON = { locate, describe, money };
  if (typeof document === 'undefined') return; // allows the node self-check

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- 1. Nav: mark the current sheet, run the mobile index dialog
  const sheet = document.body.dataset.sheet;
  $$('.keymap a[data-sheet], .index-grid a[data-sheet]').forEach((a) => { if (a.dataset.sheet === sheet) a.setAttribute('aria-current', 'page'); });
  const dlg = $('#index-sheet'), openBtn = $('.locator-btn');
  if (dlg && openBtn && dlg.showModal) {
    openBtn.addEventListener('click', () => dlg.showModal());
    $('.index-close', dlg).addEventListener('click', () => dlg.close());
    // Backdrop click (the dialog itself is the target) or following a link closes it.
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('a')) dlg.close(); });
  }

  // ---------- 2b. Pricing sections: billing toggle + headcount locator
  $$('[data-pricing]').forEach((root) => {
    const input = $('input[type="number"]', root), out = $('.locate-out', root), bar = $('.scalebar-wrap', root);
    const billing = () => ($('input[name="billing"]:checked', root) || {}).value || 'monthly';
    const render = () => {
      const loc = input && input.value !== '' ? locate(input.value) : null;
      if (out) out.innerHTML = describe(loc, billing());
      if (bar) { bar.classList.toggle('located', !!loc); if (loc) bar.style.setProperty('--at', loc.at); }
      $$('tr[data-plan]', root).forEach((tr) => tr.classList.toggle('is-here', !!loc && tr.dataset.plan === loc.id));
    };
    $$('input[name="billing"]', root).forEach((r) => r.addEventListener('change', render));
    if (input) input.addEventListener('input', render);
    // Browsers restore form values on Back/Forward after scripts run; pageshow fires after that.
    render();
    addEventListener('pageshow', render);
  });

  // ---------- 3. Signature: change the scale
  const grid = $('.scale-grid');
  if (grid) {
    const zoomG = $('#zoom'), cap = $('#scale-cap'), zin = $('[data-zoom="in"]'), zout = $('[data-zoom="out"]');
    const ORDER = ['org', 'team', 'person'];
    // [translateX, translateY, scale] in viewBox units, centred on the area of interest.
    const VIEW = { org: [0, 0, 1], team: [500 - 490 * 1.55, 320 - 240 * 1.55, 1.55], person: [500 - 440 * 5, 320 - 236 * 5, 5] };
    const CAPTION = {
      org: 'What your leadership sees each week: a short list of prioritised findings, each with a root cause, a three-step plan, an owner, a timeline and an urgency rating.',
      team: 'Patterns are clustered across team, seniority, category and manager. A finding can name a team or a seniority level. It is drawn at team scale, not person scale.',
      person: 'Not drawn at this scale. Managers and HR see findings, not individual submissions, and a single submission doesn’t become a finding on its own.',
    };
    const set = (v) => {
      const [x, y, s] = VIEW[v];
      grid.dataset.scale = v;
      zoomG.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
      cap.textContent = CAPTION[v];
      $$('input[name="scale"]', grid).forEach((r) => { r.checked = r.value === v; });
      zin.disabled = v === 'person';
      zout.disabled = v === 'org';
      // Keep focus on a usable control when the pressed button disables itself.
      if (document.activeElement && document.activeElement.disabled) (v === 'person' ? zout : zin).focus();
    };
    $$('input[name="scale"]', grid).forEach((r) => r.addEventListener('change', () => set(r.value)));
    const step = (d) => set(ORDER[Math.min(2, Math.max(0, ORDER.indexOf(grid.dataset.scale) + d))]);
    zin.addEventListener('click', () => step(1));
    zout.addEventListener('click', () => step(-1));
  }

  // ---------- 4. Line draw-in (Web Animations API). Maps are static SVG; this only animates them once, if motion is allowed.
  if (RM || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const EASE = 'cubic-bezier(.23, 1, .32, 1)';
  const prep = (p) => { p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1'; };
  const draw = (p, delay, duration) => p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration, delay, easing: EASE, fill: 'forwards' })
    .finished.then((a) => { a.cancel(); p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; }); // clear: dashes break under non-scaling strokes when zoomed
  const groups = $$('[data-draw], [data-route]');
  groups.forEach((g) => $$('path', g).forEach(prep));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const route = e.target.hasAttribute('data-route');
    // Contours: a 50ms stagger. Route: one leg after another, like walking the traverse.
    $$('path', e.target).forEach((p, i) => draw(p, route ? 250 + i * 380 : 150 + i * 50, route ? 420 : 1100));
  }), { threshold: 0.15 });
  groups.forEach((g) => io.observe(g));
})();
