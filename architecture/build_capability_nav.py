"""Add the 4 core capability links and seamless views using the shared JONGO section system."""
import html
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
DATA_JS = ROOT / "capabilities-data.js"
EXAMPLES_JS = ROOT / "capability-examples.js"
DELIVERY_JS = ROOT / "delivery-methods.js"

CAP_ROUTES = [
    ("web", "web-development", "Web Development", "Web Development — JONGO"),
    ("mobile", "mobile-applications", "Mobile Applications", "Mobile Applications — JONGO"),
    ("automation", "ai-automation", "AI Automation", "AI Automation — JONGO"),
    ("agents", "ai-agents", "AI Agents", "AI Agents — JONGO"),
]
CARD_NUMS = ["coral", "orange", "cyan", "mint", "violet"]
GRADIENT_PHRASES = {
    "web": "speed, clarity, and scale.",
    "mobile": "everyday reliability.",
    "automation": "Reliable workflows",
    "agents": "real business tools.",
}


def load_data():
    script = f"global.window={{}}; eval(require('fs').readFileSync({json.dumps(str(DATA_JS))},'utf8')); process.stdout.write(JSON.stringify(window.JONGO_CAPABILITIES));"
    return json.loads(subprocess.check_output(["node", "-e", script], text=True))


def load_examples():
    script = f"global.window={{}}; eval(require('fs').readFileSync({json.dumps(str(EXAMPLES_JS))},'utf8')); process.stdout.write(JSON.stringify({{'examples': window.JONGO_CAPABILITY_EXAMPLES, 'stack': window.JONGO_CAPABILITY_STACK}}));"
    return json.loads(subprocess.check_output(["node", "-e", script], text=True))


def load_delivery():
    script = f"global.window={{}}; eval(require('fs').readFileSync({json.dumps(str(DELIVERY_JS))},'utf8')); process.stdout.write(JSON.stringify(window.JONGO_DELIVERY_METHODS));"
    return json.loads(subprocess.check_output(["node", "-e", script], text=True))


def esc(v):
    return html.escape(str(v), quote=True)


CAP_ACCENTS = {"web": "#31d795", "mobile": "#00ccfe", "automation": "#9b72f2", "agents": "#6f9dff"}
NAV_EXTRA = "\n".join(
    f'''          <div class="nav-item" data-cap="{key}" style="--item-accent:{CAP_ACCENTS[key]};">
            <a class="nav-trigger" href="/{slug}" aria-expanded="false" aria-controls="megaPanel">{label}</a>
          </div>'''
    for key, slug, label, _ in CAP_ROUTES
)
NAV_BLOCK = f'''        <nav class="nav-links" id="site-navigation" aria-label="Core capabilities">
{NAV_EXTRA}
        </nav>
        <div class="mega-panel" id="megaPanel" role="region" aria-label="Capability supersections menu"></div>'''

FOOTER_NAV_LIST = '''<ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/capabilities">Capabilities</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/process">Process</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>'''
FOOTER_CAPS_LIST = '''<ul>
              <li><a href="/web-development">Web Development</a></li>
              <li><a href="/mobile-applications">Mobile Applications</a></li>
              <li><a href="/ai-automation">AI Automation</a></li>
              <li><a href="/ai-agents">AI Agents</a></li>
            </ul>'''


def render_capability_view(key, data, examples, stack, delivery):
    """Same .page-hero/.band/.card/.tech-tag/.agent-chat system as the other sub-pages."""
    c = data[key]
    num = lambda i: CARD_NUMS[i % len(CARD_NUMS)]

    headline = c["heroHeadline"]
    accent = GRADIENT_PHRASES[key]
    assert accent in headline, f"gradient phrase missing in {headline}"
    idx = headline.index(accent)
    prefix, suffix = headline[:idx], headline[idx + len(accent):]

    standards = "\n".join(
        f'''            <article class="card">
              <span class="card-num {num(i)}">0{i + 1}</span>
              <h3 class="card-title">{esc(st['title'])}</h3>
              <p class="card-copy">{esc(st['desc'])}</p>
            </article>'''
        for i, st in enumerate(c["standards"])
    )

    solutions = "\n".join(
        f'''            <article class="card" data-preview data-example-key="{esc(key)}:{esc(s['id'])}" id="sol-{esc(s['id'])}" tabindex="0" role="button" aria-expanded="false">
              <div class="agent-top"><span class="agent-pill">{esc(examples[key][s['id']]['pill'])}</span><span class="agent-expand-hint">Preview &#8594;</span></div>
              <h3 class="card-title">{esc(s['title'])}</h3>
              <p class="card-copy">{esc(s['desc'])}</p>
              <div class="tag-row">
                {''.join(f'<a type="button" class="tech-tag" href="#sol-{esc(s["id"])}" data-stack="{esc(json.dumps(stack.get(sf, [sf])))}" data-example-field="{esc(sf)}"><span class="tech-tag-label">{esc(sf)}</span></a>' for sf in s['subfields'])}
              </div>
              <div class="agent-preview"><div class="agent-preview-inner"><div class="agent-chat">
                <div class="bubble-user">{esc(examples[key][s['id']]['ask'])}</div>
                <div class="bubble-ai">{esc(examples[key][s['id']]['out'])}</div>
                <div class="agent-meta"><span>{esc(examples[key][s['id']]['meta1'])}</span><span>{esc(examples[key][s['id']]['meta2'])}</span></div>
              </div></div></div>
            </article>'''
        for i, s in enumerate(c["solutions"])
    )

    tech = "\n".join(
        f'''            <a type="button" class="tech-tag" href="#stack" data-stack="{esc(json.dumps(t['cycle']))}"><span class="tech-tag-label">{esc(t['label'])}</span></a>'''
        for t in c["tech"]
    )

    industries = "\n".join(
        f'''            <article class="slogan-card">
              <span class="slogan-sector">{esc(ind['title'])}</span>
              <p class="slogan-line">{esc(ind['desc'])}</p>
            </article>'''
        for ind in c["industries"]
    )

    process = "\n".join(
        f'''            <article class="card delivery-card" data-delivery="{esc(key)}:{step_key}" tabindex="0" role="button" aria-controls="methodDialog" aria-expanded="false">
              <span class="card-num {num(i)}">{i + 1:02d}</span>
              <h3 class="card-title">{esc(step['title'])}</h3>
              <p class="card-copy">{esc(step['lead'])}</p>
              <span class="agent-expand-hint">Engineering method &#8594;</span>
            </article>'''
        for i, (step_key, step) in enumerate(delivery[key]["steps"].items())
    )

    faqs = "\n".join(
        f'''            <article class="card faq-item{' is-open' if i == 0 else ''}">
              <button class="faq-q" type="button" aria-expanded="{'true' if i == 0 else 'false'}"><span class="card-title">{esc(f['q'])}</span><span class="faq-plus" aria-hidden="true">+</span></button>
              <div class="faq-a-wrap"><div class="faq-a-inner"><p class="card-copy">{esc(f['a'])}</p></div></div>
            </article>'''
        for i, f in enumerate(c["faqs"])
    )

    return f'''      <div class="pages-container">
        <section class="page-hero">
          <p class="pages-eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>{esc(c['num'])} — {esc(c['title'])}</p>
          <h1 class="hero-title">{esc(prefix)}<span class="grad-text">{esc(accent)}</span>{esc(suffix)}</h1>
          <p class="hero-sub">{esc(c['heroLead'])}</p>
          <div class="hero-cta-row">
            <a class="button button--gradient" href="#contact">Start your project <span aria-hidden="true">&#8599;</span></a>
            <a class="link-subtle" href="#solutions">Explore disciplines <span aria-hidden="true">&#8595;</span></a>
          </div>
          <div class="tag-row" style="margin-top: 26px;">
            <a class="tag" href="#standards">Approach</a>
            <a class="tag" href="#solutions">Disciplines</a>
            <a class="tag" href="#stack">Tech Stack</a>
            <a class="tag" href="#industries">Industries</a>
            <a class="tag" href="#process-mini">Process</a>
            <a class="tag" href="#faq">FAQ</a>
          </div>
        </section>
      </div>

      <section class="band" id="standards">
        <div class="pages-container">
          <div class="band-head">
            <h2 class="band-title">Engineered for long-term clarity.</h2>
            <p class="band-lead">Three practical standards that keep every engagement straightforward and maintainable.</p>
          </div>
          <div class="grid-3">
{standards}
          </div>
        </div>
      </section>

      <section class="band" id="solutions">
        <div class="pages-container">
          <div class="band-head">
            <h2 class="band-title">What we build inside {esc(c['title'])}.</h2>
            <p class="band-lead">Hover any discipline for 0.5 seconds or click to inspect a concise real-world example.</p>
          </div>
          <div class="grid-2">
{solutions}
          </div>
        </div>
      </section>

      <section class="band" id="stack">
        <div class="pages-container">
          <div class="band-head">
            <h2 class="band-title">Tools we pair thoughtfully.</h2>
            <p class="band-lead">Hover any pill to cycle through representative technologies in that layer.</p>
          </div>
          <div class="tag-row">
{tech}
          </div>
        </div>
      </section>

      <section class="band" id="industries">
        <div class="pages-container">
          <div class="band-head">
            <h2 class="band-title">Applied across real industries.</h2>
            <p class="band-lead">Concrete ways this capability supports day-to-day workflows in different fields.</p>
          </div>
          <div class="slogan-grid">
{industries}
          </div>
        </div>
      </section>

      <section class="band" id="process-mini">
        <div class="pages-container">
          <div class="band-head">
            <h2 class="band-title">From conversation to production.</h2>
            <a class="link-subtle" href="/process">Full Process page <span aria-hidden="true">&#8594;</span></a>
          </div>
          <div class="grid-4">
{process}
          </div>
        </div>
      </section>

      <section class="band" id="faq">
        <div class="pages-container">
          <div class="band-head">
            <h2 class="band-title">Common questions.</h2>
            <p class="band-lead">Direct answers on stack choices, ownership, and working together.</p>
          </div>
          <div class="grid-2">
{faqs}
          </div>
        </div>
      </section>'''


def add_gradient_perf(s, prefix=""):
    if f'src="{prefix}gradient-perf.js"' not in s:
        s = s.replace(f'<script src="{prefix}frame-hub.js',
                      f'<script src="{prefix}gradient-perf.js" defer></script>\n  <script src="{prefix}frame-hub.js', 1)
    return s


def add_mega_assets(s, prefix=""):
    if f'href="{prefix}mega-nav.css"' not in s:
        s = s.replace(f'<link rel="stylesheet" href="{prefix}pages.css">',
                      f'<link rel="stylesheet" href="{prefix}pages.css">\n  <link rel="stylesheet" href="{prefix}mega-nav.css">', 1)
    if f'src="{prefix}mega-nav.js"' not in s:
        s = s.replace(f'<script src="{prefix}frame-hub.js',
                      f'<script src="{prefix}capabilities-data.js" defer></script>\n  <script src="{prefix}mega-nav.js" defer></script>\n  <script src="{prefix}frame-hub.js', 1)
    return s


def update_nav(s):
    s, n = re.subn(r'        <nav class="nav-links" id="site-navigation" aria-label="(?:Main navigation|Core capabilities)">.*?        </nav>(?:\s*<div class="mega-panel" id="megaPanel"[^>]*></div>)*',
                   lambda _: NAV_BLOCK, s, count=1, flags=re.S)
    assert n == 1, "nav-links not found"
    return s


def update_footer_nav(s):
    s, n = re.subn(r'(<h3 class="footer-col-title">Navigate</h3>\s*)<ul>.*?</ul>',
                   lambda m: m.group(1) + FOOTER_NAV_LIST, s, count=1, flags=re.S)
    assert n == 1, "footer Navigate column not found"
    s, n = re.subn(r'(<nav class="footer-col" aria-label=")(?:Services|Capabilities)(">\s*<h3 class="footer-col-title">)(?:Services|Capabilities)(</h3>\s*)<ul>.*?</ul>',
                   lambda m: m.group(1) + 'Capabilities' + m.group(2) + 'Capabilities' + m.group(3) + FOOTER_CAPS_LIST, s, count=1, flags=re.S)
    assert n == 1, "footer Capabilities column not found"
    return s


def build():
    data = load_data()
    loaded = load_examples()
    examples, stack = loaded["examples"], loaded["stack"]
    delivery = load_delivery()
    s = INDEX.read_text()
    s = add_gradient_perf(add_mega_assets(update_footer_nav(update_nav(s))))
    if 'src="capability-view.js"' not in s:
        s = s.replace('  <script src="home-views.js" defer></script>',
                      '  <script src="capability-view.js" defer></script>\n  <script src="home-views.js" defer></script>')
    if 'src="capability-examples.js"' not in s:
        s = s.replace('  <script src="capability-view.js" defer></script>',
                      '  <script src="capability-examples.js" defer></script>\n  <script src="capability-view.js" defer></script>')
    if 'href="delivery-dialog.css"' not in s:
        s = s.replace('<link rel="stylesheet" href="pages.css">',
                      '<link rel="stylesheet" href="pages.css">\n  <link rel="stylesheet" href="delivery-dialog.css">')
    if 'src="delivery-methods.js"' not in s:
        s = s.replace('  <script src="capability-view.js" defer></script>',
                      '  <script src="delivery-methods.js" defer></script>\n  <script src="delivery-dialog.js" defer></script>\n  <script src="capability-view.js" defer></script>')
    s = re.sub(r'      <section class="pages-view" id="view-(?:web-development|mobile-applications|ai-automation|ai-agents)".*?(?=\n      <section class="pages-view"|\n    </main>)', '', s, flags=re.S)
    for key, slug, label, title in CAP_ROUTES:
        view = f'''      <section class="pages-view" id="view-{slug}" aria-label="{label}">
<section class="pages-view-inner" id="page-{slug}" aria-label="{label} — JONGO">
{render_capability_view(key, data, examples, stack, delivery)}
</section>
      </section>'''
        s = s.replace('</main>', view + '\n    </main>', 1)
    INDEX.write_text(s)
    print("updated index.html", len(s))

    for rel in ["about/index.html", "capabilities/index.html", "services/index.html", "process/index.html"]:
        p = ROOT / rel
        p.write_text(add_gradient_perf(add_mega_assets(update_footer_nav(update_nav(p.read_text())), "../"), "../"))
        print("updated nav", rel)

    base = INDEX.read_text()
    header = re.search(r'    <header class="site-header" id="top">.*?    </header>', base, re.S).group(0)
    contact = re.search(r'<section class="contact-band section-shell" id="contact".*?      </section>', base, re.S).group(0)
    footer = re.search(r'    <footer class="site-footer jongo-footer" id="jongoFooter">.*?    </footer>', base, re.S).group(0)
    fabs = re.search(r'<a\s+class="whatsapp-float".*?<div class="tech-flash".*?</div>', base, re.S).group(0)
    head_start = re.search(r'  <meta charset="utf-8">.*?<title>.*?</title>', base, re.S).group(0)

    for key, slug, label, title in CAP_ROUTES:
        hdr = update_nav(header).replace('assets/', '../assets/')
        hdr = hdr.replace(f'data-cap="{key}"', f'data-cap="{key}" data-active="true"', 1)
        content = render_capability_view(key, data, examples, stack, delivery)
        content = content.replace('      <section class="band" id="faq">',
                                  contact.replace('assets/', '../assets/') + '\n      <section class="band" id="faq">', 1)
        page = f'''<!doctype html>
<html lang="en" data-theme="light">
{head_start.replace('<title>JONGO — Building Digital Experiences</title>', f'<title>{title}</title>')}
  <style>html{{background:#f5f4f0}}html[data-theme="dark"]{{background:#111312}}</style>
  <script>(function(){{try{{var t=localStorage.getItem('jongo-theme');if(t==='dark'||t==='light'){{document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'#111312':'#f5f4f0';}}}}catch(_){{}}}})();</script>
  <link rel="icon" href="../assets/jongo-favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="../assets/jongo-favicon.png">
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="../pages.css">
  <link rel="stylesheet" href="../mega-nav.css">
  <link rel="stylesheet" href="../delivery-dialog.css">
  <script src="../capabilities-data.js" defer></script>
  <script src="../mega-nav.js" defer></script>
  <script src="../gradient-perf.js" defer></script>
  <script src="../frame-hub.js" defer></script>
  <script src="../dot-matrix.js" defer></script>
  <script src="../delivery-methods.js" defer></script>
  <script src="../delivery-dialog.js" defer></script>
  <script src="../capability-examples.js" defer></script>
  <script src="../capability-view.js" defer></script>
  <script src="../pages.js" defer></script>
</head>
<body class="pages-body">
  <canvas id="dotCanvas" aria-hidden="true"></canvas>
{hdr}
  <main id="main" class="pages-main">
{content}
  </main>
{update_footer_nav(footer).replace('assets/', '../assets/')}
{fabs}
</body>
</html>
'''
        out = ROOT / slug / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page)
        print("wrote", out, len(page))


if __name__ == "__main__":
    build()
    from route_inquiries import main as route_inquiries
    route_inquiries()
