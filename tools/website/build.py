"""Builds site/website/ from pages.py: python tools/website/build.py
'@/' in any link becomes the right relative path, so the site works from any folder."""
import html, pathlib, re
from pages import PAGES
from parts import header, footer, final

OUT = pathlib.Path(__file__).resolve().parents[2] / 'website'

def page(p):
    dark = p.get('tone', 'dark') == 'dark'
    if 'data-shape' in p['body']: p['js'] = 'field'
    depth = len([x for x in p['path'].split('/') if x])
    root = '../' * depth or './'
    js = "document.documentElement.classList.add('js')"
    if p.get('js') == 'signal':
        js += ";if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('live')"
    css = f'<link rel="stylesheet" href="@/assets/{p["css"]}.css">\n' if p.get('css') else ''
    mod = f'<script type="module" src="@/assets/{p["js"]}.js"></script>\n' if p.get('js') else ''
    end = '' if p.get('no_final') else final(*p.get('final', ()))
    out = f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>{html.escape(p['title'])}</title>
<meta name="description" content="{html.escape(p['desc'])}">
<link rel="icon" href="@/assets/favicon.svg">
<link rel="preload" href="@/assets/funnel-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>{js}</script>
<link rel="stylesheet" href="@/assets/site.css">
{css}<script type="module" src="@/assets/site.js"></script>
{mod}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
{header(dark)}
<main id="main">
{p['body'].strip()}
{end}
</main>
{footer()}
</body>
</html>
'''
    if p['path'] == '404':  # served from any address, so it can't use relative links once live
        root = './'
    out = out.replace('href="@/"', f'href="{root}"').replace('@/', root)
    f = OUT / ('404.html' if p['path'] == '404' else p['path'] + '/index.html' if p['path'] else 'index.html')
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(out, encoding='utf-8', newline='\n')

for p in PAGES:
    page(p)
urls = [p['path'] for p in PAGES if p['path'] not in ('404', 'demo')]
(OUT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>https://riton.co.uk/{u}</loc></url>\n' for u in urls) + '</urlset>\n', encoding='utf-8', newline='\n')

# self-check: every internal link and #anchor must exist
ids, bad = {}, []
files = list(OUT.rglob('*.html'))
for f in files:
    ids[f] = set(re.findall(r'\sid="([^"]+)"', f.read_text(encoding='utf-8')))
for f in files:
    for link in re.findall(r'(?:href|src|srcset)="([^"]+)"', f.read_text(encoding='utf-8')):
        if re.match(r'https?:|mailto:|tel:|sms:', link): continue
        path, _, frag = link.partition('#')
        t = (f.parent / path).resolve() if path else f
        if t.is_dir(): t = t / 'index.html'
        if not t.exists() or (frag and t.suffix == '.html' and frag not in ids.get(t, ())): bad.append(f'{f.relative_to(OUT)} -> {link}')
assert not bad, '\n'.join(bad)
print(len(PAGES), 'pages, all internal links work')
