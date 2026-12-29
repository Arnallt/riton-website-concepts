const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* menu: one panel at a time, by hover, click or keyboard */
const top_ = $('.top'), burger = $('.menu-btn'), menu = $('#menu'), items = $$('.item').filter(i => $('.panel', i)), wide = matchMedia('(min-width:1000px)');
const setItem = (it, on) => { it.classList.toggle('open', on); $('button', it).setAttribute('aria-expanded', on); };
const only = it => items.forEach(i => setItem(i, i === it));
const setMenu = on => { menu.classList.toggle('open', on); top_.classList.toggle('menu-open', on); burger.setAttribute('aria-expanded', on); document.documentElement.classList.toggle('locked', on); if (!on) only(null); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
let timer;
items.forEach(it => {
  // a mouse has already opened it by hovering, so its click must not shut it again
  $('button', it).addEventListener('click', e => only(it.classList.contains('open') && !(e.pointerType === 'mouse' && wide.matches) ? null : it));
  it.addEventListener('pointerenter', e => { if (e.pointerType === 'touch' || !wide.matches) return; clearTimeout(timer); only(it); });
  it.addEventListener('pointerleave', e => { if (e.pointerType === 'touch' || !wide.matches) return; timer = setTimeout(() => only(null), 220); });
});
top_.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !top_.contains(e.relatedTarget)) only(null); });
addEventListener('pointerdown', e => { if (!top_.contains(e.target)) only(null); });
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const it = items.find(i => i.classList.contains('open'));
  if (it && wide.matches) { only(null); $('button', it).focus(); } else if (menu.classList.contains('open')) { setMenu(false); burger.focus(); }
});
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
wide.addEventListener('change', () => setMenu(false));

/* choices: a radio shows the parts whose data-for lists its value */
$$('[data-choose]').forEach(box => {
  const parts = $$('[data-for]', box), set = () => { const v = $('.choose input:checked', box).value; box.dataset.view = v; parts.forEach(p => { p.hidden = !p.dataset.for.split(' ').includes(v); }); };
  box.addEventListener('change', set); set();
});

/* how many people have said it */
const said = $('#said');
if (said) {
  const out = $('#said-out'), dots = $('#said-dots');
  const set = () => {
    const n = +said.value;
    dots.innerHTML = Array.from({ length: 12 }, (_, i) => `<i${i < n ? ' class="on"' : ''}></i>`).join(''); dots.dataset.lit = n > 2;
    $('#said-n').textContent = n === 1 ? '1 person' : `${n} people`; said.setAttribute('aria-valuetext', $('#said-n').textContent);
    out.innerHTML = n === 1 ? '<b>You won’t see this one.</b> One person on their own is never turned into a finding. That protects them. It also means RITON can miss something only one person knows.'
      : n === 2 ? '<b>Still quiet.</b> RITON needs at least three submissions before it will analyse anything.'
      : n < 10 ? '<b>Now it can become a finding.</b> If they’re pointing at the same problem, it’s on your list on Monday.'
      : '<b>Now you can trust the pattern more.</b> RITON’s own guide is that patterns get clearer from about ten submissions a week.';
  };
  said.addEventListener('input', set); set();
}

/* pricing: headcount picks the plan */
const heads = $('#heads');
if (heads) {
  const PLANS = [[50, 'Starter', 399, 3990], [200, 'Growth', 799, 7990], [500, 'Scale', 1599, 15990]], hero = $('.hero');
  const money = n => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const set = () => {
    const n = +heads.value, plan = PLANS.find(p => n < p[0]), annual = $('[name=bill]:checked').value === 'year';
    $('#heads-n').textContent = n >= 500 ? '500+' : n; heads.setAttribute('aria-valuetext', `${n >= 500 ? '500 or more' : n} employees`);
    $('#plan').textContent = plan ? plan[1] : 'Enterprise';
    $('#price').textContent = plan ? money(annual ? plan[3] : plan[2]) : 'Let’s talk';
    $('#per').textContent = plan ? (annual ? 'a year + VAT' : 'a month + VAT') : 'Priced by agreement';
    $('#offer').textContent = plan ? (annual ? `With the opening offer: ${money(plan[3] * .6)} for your first year.` : `With the opening offer: ${money(plan[2] * .6)} a month for the first three.`) : 'Setup, access and support are agreed with you.';
    $$('.plans [data-plan]').forEach(c => c.toggleAttribute('data-on', c.dataset.plan === $('#plan').textContent));
    hero.dispatchEvent(new CustomEvent('people', { detail: n }));
  };
  heads.addEventListener('input', set); $$('[name=bill]').forEach(r => r.addEventListener('change', set)); set();
}

/* contact: writes the email, never sends anything itself */
const form = $('#enquiry');
if (form) {
  const pick = () => { const r = $(`[name=about][value="${location.hash.slice(1)}"]`, form); if (r) r.checked = true; };
  addEventListener('hashchange', pick); pick();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form), about = $('[name=about]:checked', form).closest('label').textContent.trim();
    location.href = `mailto:hello@riton.co.uk?subject=${encodeURIComponent(`${about}: ${d.get('company')}`)}&body=${encodeURIComponent(`${d.get('message') || ''}\n\n${d.get('name')}\n${d.get('company')}\nPeople: ${d.get('size')}`)}`;
    $('#sent').textContent = 'Your email app should have opened with the message filled in. Press send there. If nothing opened, write to hello@riton.co.uk.';
  });
}
