const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- menu
const menuBtn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', (e) => e.target.closest('a') && (menu.classList.remove('open'), menuBtn.setAttribute('aria-expanded', false)));

// ---- comment board: drag comments into their cluster; three make a finding
const FINDINGS = {
  release: 'Finding: release dates are set before work is estimated. Owner: Head of Product.',
  manager: 'Finding: managers lack time for 1:1s and clear expectations. Owner: Head of People.',
  handover: 'Finding: work between two teams has no owner. Owner: COO.',
};
const out = document.getElementById('board-out'), board = document.getElementById('board');
const counts = { release: 0, manager: 0, handover: 0 };
const wellOf = (t) => board.querySelector(`.well[data-theme="${t}"]`);
const chips = [...board.querySelectorAll('.chip')];

chips.forEach((c, i) => c.style.setProperty('--r', `${((i * 37) % 7) - 3}deg`));

function place(chip, well) {
  const t = chip.dataset.theme;
  if (well.dataset.theme !== t) {
    chip.classList.remove('nope'); void chip.offsetWidth; chip.classList.add('nope');
    out.textContent = `Not quite: that one belongs with “${wellOf(t).querySelector('.well-name').textContent}”.`;
    return;
  }
  const rest = chips.filter((c) => c !== chip && !c.classList.contains('placed')).map((c) => [c.parentElement, c.parentElement.getBoundingClientRect()]);
  chip.classList.add('placed'); chip.setAttribute('aria-hidden', 'true'); chip.tabIndex = -1;
  // the remaining comments slide into the gap instead of jumping
  if (!reduce) rest.forEach(([li, from]) => {
    const to = li.getBoundingClientRect(), dx = from.left - to.left, dy = from.top - to.top;
    if (dx || dy) li.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
  });
  counts[t]++;
  well.querySelector('.well-count').textContent = `${counts[t]} / 3`;
  if (counts[t] === 3) { well.classList.add('hot'); out.textContent = FINDINGS[t]; window.dispatchEvent(new CustomEvent('riton:finding')); }
  else out.textContent = counts[t] === 1 ? 'One comment is a contact, not a finding yet.' : 'Two. One more and it’s a pattern.';
  const next = chips.find((c) => !c.classList.contains('placed'));
  if (!next) out.textContent = 'Three findings, each with an owner. That’s your Monday list.';
  else if (document.activeElement === chip) next.focus();
}

// keyboard / tap without drag: send the chip to its own cluster
chips.forEach((chip) => chip.addEventListener('click', (e) => { if (!chip.dataset.moved) place(chip, wellOf(chip.dataset.theme)); delete chip.dataset.moved; }));

// pointer drag
let drag = null;
board.addEventListener('pointerdown', (e) => {
  const chip = e.target.closest('.chip'); if (!chip) return;
  e.preventDefault(); drag = { chip, x0: e.clientX, y0: e.clientY };
  chip.setPointerCapture(e.pointerId);
});
board.addEventListener('pointermove', (e) => {
  if (drag) {
    const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (Math.hypot(dx, dy) > 6) { drag.chip.dataset.moved = 1; drag.chip.classList.add('dragging'); }
    drag.chip.style.setProperty('--x', dx + 'px'); drag.chip.style.setProperty('--y', dy + 'px');
    board.querySelectorAll('.well').forEach((w) => w.classList.toggle('over', hit(w, e)));
    return;
  }
  if (reduce || e.pointerType !== 'mouse') return;
  // loose comments shy away from the cursor
  const under = e.target.closest('.chip');
  chips.forEach((c) => {
    if (c.classList.contains('placed') || c === under) return;
    const r = c.getBoundingClientRect(), cx = r.left + r.width / 2 - parseFloat(c.style.getPropertyValue('--x') || 0), cy = r.top + r.height / 2 - parseFloat(c.style.getPropertyValue('--y') || 0);
    const dx = cx - e.clientX, dy = cy - e.clientY, d = Math.hypot(dx, dy), f = Math.max(0, 1 - d / 140) * 10;
    c.style.setProperty('--x', (dx / (d || 1)) * f + 'px'); c.style.setProperty('--y', (dy / (d || 1)) * f + 'px');
  });
});
const hit = (el, e) => { const r = el.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; };
board.addEventListener('pointerup', (e) => {
  if (!drag) return;
  const { chip } = drag; drag = null;
  chip.classList.remove('dragging');
  board.querySelectorAll('.well').forEach((w) => w.classList.remove('over'));
  const well = [...board.querySelectorAll('.well')].find((w) => hit(w, e));
  chip.style.setProperty('--x', '0px'); chip.style.setProperty('--y', '0px');
  if (well && chip.dataset.moved) place(chip, well);
});
// the browser took the gesture over to scroll: put the comment back
board.addEventListener('pointercancel', () => {
  if (!drag) return;
  const { chip } = drag; drag = null;
  chip.classList.remove('dragging'); delete chip.dataset.moved;
  chip.style.setProperty('--x', '0px'); chip.style.setProperty('--y', '0px');
  board.querySelectorAll('.well').forEach((w) => w.classList.remove('over'));
});
