// Mobile menu: the only script on the page. Everything else is HTML and CSS.
const btn = document.querySelector('.menu-btn');
const list = document.getElementById('nav-list');
const setOpen = (open) => { btn.setAttribute('aria-expanded', open); list.classList.toggle('open', open); };
btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
list.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); } });
