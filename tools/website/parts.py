"""Menu, footer and the pieces pages share."""
MENU = [
 ('Product', [
   [('Platform', [('product', 'Product overview', 'The whole thing, in five minutes'), ('product/how-it-works', 'How it works', 'From one comment to a fix'), ('product/anonymous-feedback', 'Anonymous feedback', 'What your people see'), ('product/weekly-findings', 'Weekly findings', 'What’s wrong, in order'), ('product/action-plans', 'Action plans', 'Who does what, by when'), ('product/outcomes', 'Outcomes and health score', 'Whether it worked')])],
   [('Rollout', [('enterprise', 'Enterprise', 'For 500 people or more')])],
   [('Featured', 'sample')]]),
 ('Solutions', [
   [('By role', [('solutions/founders-ceos', 'Founders and CEOs', ''), ('solutions/hr-people', 'HR and People leaders', ''), ('solutions/coos', 'COOs', ''), ('solutions/managers', 'Managers', '')]),
    ('By company size', [('solutions/growing-companies', 'Growing companies', ''), ('enterprise', 'Enterprise', '')])],
   [('By use case', [('solutions/retention', 'Retention risk', 'Hear it before they resign'), ('solutions/team-friction', 'Team friction', 'Work stuck between teams'), ('solutions/manager-blind-spots', 'Manager blind spots', 'What nobody says to you'), ('solutions/close-the-loop', 'Closing the loop', 'Show people it changed')])],
   [('By employee need', [('characters/#listener', 'Be heard', ''), ('characters/#intrapreneur', 'Take initiative', ''), ('characters/#coach', 'Build skills', ''), ('characters/#guide', 'Make decisions', ''), ('characters/#friend', 'Talk it through', ''), ('characters', 'Meet the characters', '')])]]),
 ('Resources', [
   [('Learn', [('knowledge', 'Resource hub', 'Start here'), ('knowledge/blog', 'Nothing to Report', 'The RITON blog')])],
   [('Evaluate', [('product/sample-report', 'Sample report', 'One made-up week, in full')]),
    ('Explore', [('https://riton.co.uk/lq1', 'Leadership Quotient', 'A short quiz, on riton.co.uk')])]]),
 ('Trust', [
   [('Trust Centre', [('trust', 'Trust Centre', 'The short version'), ('trust/anonymity', 'How anonymity works', 'Who sees what'), ('trust/security', 'Security overview', 'Controls and suppliers'), ('trust/data-privacy', 'Data and privacy', 'What’s kept, and for how long'), ('trust/responsible-ai', 'Responsible AI', 'What the AI does and doesn’t do')])],
   [('Policies', [('legal', 'Legal', 'Terms, DPA and policies'), ('faq', 'FAQ', 'Straight answers')])]]),
]
def href(p):
    if p.startswith('http'): return p
    path, _, frag = p.partition('#')
    return '@/' + (path.rstrip('/') + '/' if path else '') + ('#' + frag if frag else '')

def header(dark):
    items = ''
    for name, cols in MENU:
        inner = ''
        for col in cols:
            inner += '<div class="col">'
            for title, links in col:
                inner += f'<p>{title}</p>'
                if links == 'sample':
                    inner += '<a class="feat" href="@/product/sample-report/"><b>Sample report</b><span>See how a complaint becomes a job with a name on it.</span></a>'
                else:
                    inner += '<ul>' + ''.join(f'<li><a href="{href(p)}">{t}{f"<span>{d}</span>" if d else ""}</a></li>' for p, t, d in links) + '</ul>'
            inner += '</div>'
        items += f'<li class="item"><button type="button" aria-expanded="false" aria-controls="m-{name.lower()}">{name}</button><div class="panel" id="m-{name.lower()}"><div class="sheet-in">{inner}</div></div></li>\n'
    return f'''<header class="top {'on-dark' if dark else 'on-light'}">
<a class="logo" href="@/" aria-label="RITON home"><img src="@/assets/logo-{'linen' if dark else 'steel'}.png" alt="" width="120" height="26"></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
<nav id="menu" aria-label="Main"><ul>
{items}<li class="item"><a href="@/pricing/">Pricing</a></li>
</ul></nav>
<a class="signin" href="https://app.riton.co.uk/auth">Sign in</a>
<a class="btn" href="@/contact/#demo">Book a demo</a>
</header>'''

FOOT = [
 ('Product', [('product', 'Overview'), ('product/how-it-works', 'How it works'), ('product/sample-report', 'Sample report'), ('enterprise', 'Enterprise'), ('pricing', 'Pricing'), ('pilot', 'Opening offer')]),
 ('Solutions', [('solutions/founders-ceos', 'Founders and CEOs'), ('solutions/hr-people', 'HR and People'), ('solutions/coos', 'COOs'), ('solutions/managers', 'Managers'), ('solutions/growing-companies', 'Growing companies'), ('characters', 'Meet the characters')]),
 ('Resources', [('knowledge', 'Resource hub'), ('knowledge/blog', 'Nothing to Report'), ('https://riton.co.uk/lq1', 'Leadership Quotient'), ('faq', 'FAQ')]),
 ('Company', [('about', 'About'), ('advisors', 'Team and advisors'), ('contact', 'Contact'), ('accessibility', 'Accessibility'), ('https://app.riton.co.uk/signup', 'Get started'), ('https://app.riton.co.uk/auth', 'Sign in')]),
 ('Trust and legal', [('trust', 'Trust Centre'), ('https://riton.co.uk/legal#privacy', 'Privacy'), ('https://riton.co.uk/legal#terms', 'Terms'), ('https://riton.co.uk/legal#dpa', 'DPA'), ('https://riton.co.uk/legal#cookies', 'Cookies'), ('https://riton.co.uk/legal#wellbeing', 'Safeguarding')]),
]
def footer():
    cols = ''.join(f'<div><p class="h">{t}</p><ul>' + ''.join(f'<li><a href="{href(p)}">{n}</a></li>' for p, n in ls) + '</ul></div>' for t, ls in FOOT)
    return f'''<footer class="end"><div class="wrap"><div class="cols">
<div><img src="@/assets/logo-linen.png" alt="RITON" width="120" height="26"><p style="margin-top:16px"><a href="mailto:hello@riton.co.uk">hello@riton.co.uk</a></p></div>{cols}</div>
<p class="legal">RITON is run by NexusKCG Ltd, registered in England and Wales, company no. 17215737.</p></div></footer>'''

def final(h='What are they not telling you?', p='We’ll take you through a made-up company from start to finish. Bring the question you think we won’t want to answer.'):
    return f'''<section class="final dark" aria-labelledby="last"><div class="wrap"><h2 id="last">{h}</h2><div><p>{p}</p>
<div class="cta"><a class="btn" href="@/contact/#demo">Book a demo</a><a class="link" href="@/product/sample-report/">See a sample report</a></div></div></div></section>'''

CTA = '<div class="cta"><a class="btn" href="@/contact/#demo">Book a demo</a><a class="link" href="@/product/sample-report/">See a sample report</a></div>'

def sec(title, body, intro='', cls='', id='', over=False):
    import re
    hid = 'h-' + (id or re.sub(r'\W+', '-', re.sub('<[^>]+>', '', title).lower()).strip('-')[:40])
    head = f'<div class="head"><h2 id="{hid}">{title}</h2>{f"<p>{intro}</p>" if intro else ""}</div>'
    inner = f'{head}<div>{body}</div>'
    return f'<section class="sec {cls}"{f" id={chr(34)}{id}{chr(34)}" if id else ""} aria-labelledby="{hid}"><div class="wrap {"over" if over else ""}">{inner if over else f"<div class=grid>{inner}</div>"}</div></section>\n'

def field(shape, h1, lede, read, cta=CTA):
    return f'''<section class="hero dark two field-hero" data-shape="{shape}"><canvas aria-hidden="true"></canvas>
<div class="copy"><h1>{h1}</h1><p>{lede}</p>{cta}</div><div class="stage"></div><p class="read">{read}</p></section>\n'''

def wall(h1, lede, pane, cta=CTA):
    return f'''<section class="hero light wall two"><div class="copy"><h1>{h1}</h1><p>{lede}</p>{cta}</div><div class="pane">{pane}</div></section>\n'''

def plain(h1, lede, tone='light', extra=''):
    bg = ('hero dark plain field-hero" data-shape="scatter', '<canvas aria-hidden="true"></canvas>') if tone == 'dark' else ('hero light plain wall', '')
    return f'<section class="{bg[0]}">{bg[1]}<div class="copy wrap" style="padding:0"><h1>{h1}</h1><p>{lede}</p>{extra}</div></section>\n'

def steps(plan):
    return '<ol class="steps3">' + ''.join(f'<li><b>{o}</b><span>{s}</span><i>{t}</i></li>' for o, s, t in plan) + '</ol>'

def rows(*r):
    return '<dl class="rows">' + ''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a, b in r) + '</dl>'

def finding(title, r, label='A made-up finding, to show you the format'):
    return f'<article class="find-sheet"><p class="made">{label}</p><h3>{title}</h3>{rows(*r)}</article>'

def weeks(*w):
    return '<ol class="weeks">' + ''.join(f'<li><small>{a}</small><b>{b}</b><span>{c}</span></li>' for a, b, c in w) + '</ol>'

def go(*links):
    return '<div class="go">' + ''.join(f'<a href="{href(p)}"><b>{t}</b><span>{d}</span></a>' for p, t, d in links) + '</div>'

def three(*c):
    return '<div class="three">' + ''.join(f'<div><h3>{a}</h3><p class="soft">{b}</p></div>' for a, b in c) + '</div>'

def faq(*qa):
    return '<div class="faq">' + ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in qa) + '</div>'

APP = '''<div class="app" role="img" aria-label="A picture of RITON’s weekly screen with made-up content. Three findings are listed in order. The first is open, with its cause, three steps with owners, and the update staff will see.">
<div class="app-side" aria-hidden="true"><img src="@/assets/logo-linen.png" alt="" width="84" height="18"><span class="on">Findings</span><span>Plans</span><span>Outcomes</span><span>Members</span></div>
<div class="app-list" aria-hidden="true"><b>This week</b><div class="row on"><b>Dates promised before estimates</b><span>Product, Engineering</span><em>High</em></div><div class="row"><b>One-to-ones cancelled when busy</b><span>Operations, Support</span><em>Medium</em></div><div class="row"><b>Nobody owns the handover</b><span>Sales, Delivery</span><em>Medium</em></div></div>
<div class="app-open" aria-hidden="true"><b>Dates are promised before the work is estimated</b><p>They’re agreed on sales calls. The estimate comes later.</p><ol class="steps3"><li><b>Head of Product</b><span>Signs off an estimate first</span><i>2 weeks</i></li><li><b>Sales lead</b><span>Gives a range, not a date</span><i>3 weeks</i></li><li><b>Engineering managers</b><span>Check next quarter’s dates</span><i>4 weeks</i></li></ol><div class="say"><span>What staff will see</span>Customer dates now need an engineering estimate first.</div></div></div>'''

FACES = [('listener', 1, 'Sana', 'the Listener'), ('intrapreneur', 4, 'Tony', 'the Intrapreneur'), ('coach', 2, 'Rio', 'the Coach'), ('guide', 3, 'Marcus', 'the Guide'), ('friend', 5, 'Pip', 'the Friend')]
