// Floating version switcher shared by every RITON concept page.
(() => {
  const versions = [
    ['v1-buyers-case', "The Buyer's Case"],
    ['v2-heard', 'Heard, never named'],
    ['v3-gallery', 'Portraits of the Unsaid'],
    ['v4-look-up', 'Look Up'],
    ['v5-every-room', 'Every Room'],
    ['v6-times', 'The RITON Times'],
    ['v7-letter', 'The Redacted Letter'],
    ['v8-terminal', 'Signal Terminal'],
    ['v9-conversation', 'The Conversation'],
    ['v10-paper-riot', 'Paper Riot'],
    ['v11-dot-matrix', 'Dot Matrix'],
    ['v12-foil', 'Foil'],
    ['v13-everything', 'Everything at Once'],
  ];
  const parts = location.pathname.split('/').filter(Boolean);
  const i = versions.findIndex(([slug]) => parts.includes(slug));
  if (i < 0) return;
  const go = (n) => `../${versions[(n + versions.length) % versions.length][0]}/`;

  const css = `
  .rv-switch{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;
    display:flex;align-items:center;gap:2px;padding:4px;border-radius:999px;background:rgba(12,16,18,.88);color:#f5f4ef;
    font:500 13px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
    box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:calc(100vw - 24px)}
  .rv-switch a,.rv-switch button{all:unset;cursor:pointer;display:flex;align-items:center;justify-content:center;min-width:36px;height:36px;border-radius:999px;color:inherit;box-sizing:border-box}
  .rv-switch a:hover,.rv-switch button:hover{background:rgba(255,255,255,.12)}
  .rv-switch a:focus-visible,.rv-switch button:focus-visible{outline:2px solid #6fc3d4;outline-offset:1px}
  .rv-switch .rv-name{padding:0 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;gap:8px}
  .rv-switch .rv-num{font-variant-numeric:tabular-nums;opacity:.6}
  .rv-menu{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);min-width:250px;padding:6px;border-radius:14px;background:rgba(12,16,18,.95);
    box-shadow:0 10px 30px rgba(0,0,0,.3);display:none}
  .rv-menu[data-open]{display:block}
  .rv-menu a{display:flex !important;justify-content:flex-start !important;gap:10px;padding:0 12px;width:100%;border-radius:8px !important}
  .rv-menu a[aria-current]{background:rgba(255,255,255,.14)}
  .rv-menu .rv-hub{border-top:1px solid rgba(255,255,255,.12);margin-top:4px;padding-top:4px}
  @media print{.rv-switch{display:none}}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const bar = document.createElement('nav');
  bar.className = 'rv-switch';
  bar.setAttribute('aria-label', 'Switch design version');
  const items = versions
    .map(([slug, name], n) => `<a href="../${slug}/"${n === i ? ' aria-current="page"' : ''}><span class="rv-num">${n + 1}</span>${name}</a>`)
    .join('');
  bar.innerHTML = `
    <a href="${go(i - 1)}" aria-label="Previous version" title="Previous ( [ )">&#8592;</a>
    <button class="rv-name" aria-expanded="false" aria-haspopup="true"><span class="rv-num">${i + 1}/${versions.length}</span><span>${versions[i][1]}</span></button>
    <a href="${go(i + 1)}" aria-label="Next version" title="Next ( ] )">&#8594;</a>
    <div class="rv-menu" role="menu">${items}<div class="rv-hub"><a href="../">All versions</a></div></div>`;
  document.body.appendChild(bar);

  const btn = bar.querySelector('.rv-name');
  const menu = bar.querySelector('.rv-menu');
  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', open);
    open ? menu.setAttribute('data-open', '') : menu.removeAttribute('data-open');
  };
  btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(!menu.hasAttribute('data-open')); });
  document.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input,textarea,select,[contenteditable]')) return;
    if (e.key === 'Escape') setOpen(false);
    if (e.key === '[') location.href = go(i - 1);
    if (e.key === ']') location.href = go(i + 1);
  });
})();
