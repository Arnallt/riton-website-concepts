// Signature: item 0417's record fills in as the reader moves through the seven stages.
(() => {
  const card = document.getElementById('live');
  const stages = [...document.querySelectorAll('#stages .stage')];
  if (!card || !stages.length) return;

  const stamps = ['Handed in', 'Name kept off', 'Shelved', 'Finding', 'Planned', 'Owned', 'Returned'];
  const fields = [...card.querySelectorAll('.f[data-from]')];
  const pos = document.getElementById('pos');
  const stamp = document.getElementById('live-stamp');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const wide = matchMedia('(min-width: 981px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  // On narrow screens the stage list is hidden and its text is shown inside the card.
  const stageText = document.createElement('div');
  stageText.className = 'record__stage';
  stageText.setAttribute('aria-live', 'polite');
  card.querySelector('.record__ctl').before(stageText);

  let step = 0;
  function render(n) {
    if (n === step) return;
    const old = step;
    step = n;
    card.dataset.step = n;
    for (const f of fields) {
      const from = +f.dataset.from;
      f.classList.toggle('is-empty', from > n);
      f.classList.toggle('is-new', from === n && n > old && old > 0);
    }
    stages.forEach((s, i) => s.classList.toggle('is-on', i === n - 1));
    stamp.textContent = stamps[n - 1];
    pos.textContent = `Stage ${n} of 7: ${stamps[n - 1]}`;
    prev.disabled = n === 1;
    next.disabled = n === 7;
    const src = stages[n - 1];
    stageText.innerHTML = `<p class="stage__no mono">${src.querySelector('.stage__no').textContent}</p>` +
      `<h3>${src.querySelector('h3').textContent}</h3><p>${src.querySelector('p:last-child').textContent}</p>`;
  }

  function go(n) {
    n = Math.max(1, Math.min(7, n));
    render(n);
    if (wide.matches) stages[n - 1].scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
  }
  prev.addEventListener('click', () => go(step - 1));
  next.addEventListener('click', () => go(step + 1));

  // Desktop: the stage crossing the middle of the viewport drives the record.
  const io = new IntersectionObserver((entries) => {
    if (!wide.matches) return;
    for (const e of entries) if (e.isIntersecting) render(+e.target.dataset.step);
  }, { rootMargin: '-45% 0px -50% 0px' });
  stages.forEach((s) => io.observe(s));

  render(1);
})();
