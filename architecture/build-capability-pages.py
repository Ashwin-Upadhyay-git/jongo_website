"""Generate the 4 dedicated capability webpages and their integrated views."""
import html
import json
import re
import subprocess
from pathlib import Path
from build_pages import FOOTER, build_header

ROOT = Path(__file__).resolve().parents[1]
DATA_JS = ROOT / "capabilities-data.js"
INDEX = ROOT / "index.html"

CAP_ROUTES = {
    "web": ("web-development", "Web Development — JONGO"),
    "mobile": ("mobile-applications", "Mobile Applications — JONGO"),
    "automation": ("ai-automation", "AI Automation — JONGO"),
    "agents": ("ai-agents", "AI Agents — JONGO"),
}


def load_data():
    script = f"global.window={{}}; eval(require('fs').readFileSync({json.dumps(str(DATA_JS))},'utf8')); process.stdout.write(JSON.stringify(window.JONGO_CAPABILITIES));"
    return json.loads(subprocess.check_output(["node", "-e", script], text=True))


def esc(value):
    return html.escape(str(value), quote=True)


def render_capability_view(key, data, asset_prefix="assets/"):
    c = data[key]
    solutions = "\n".join(f'''            <article class="sol-card" id="sol-{esc(s['id'])}" tabindex="0" role="button" aria-expanded="false">
              <div class="sol-progress" aria-hidden="true"></div>
              <div class="sol-top"><span class="sol-tag">{esc(s['tag'])}</span><span class="sol-hint">Hover 0.5s / Click</span></div>
              <h3>{esc(s['title'])}</h3>
              <p>{esc(s['desc'])}</p>
              <div class="sol-subfields">
                {''.join(f'<span class="sol-subchip">{esc(sf)}</span>' for sf in s['subfields'])}
              </div>
              <div class="sol-preview-wrap"><div class="sol-preview-inner"><div class="sol-preview-box">
                <div class="bubble bubble--in">{esc(s['ask'])}</div>
                <div class="bubble bubble--out">{esc(s['out'])}</div>
                <div class="preview-meta"><span>{esc(s['stack'])}</span><span>Example workflow</span></div>
              </div></div></div>
            </article>''' for s in c["solutions"])
    standards = "\n".join(f'''            <article class="standard-card">
              <div class="standard-num">0{i + 1}</div>
              <h3>{esc(st['title'])}</h3>
              <p>{esc(st['desc'])}</p>
            </article>''' for i, st in enumerate(c["standards"]))
    tech = "\n".join(f'''            <button class="tech-pill" type="button" data-cycle="{esc(json.dumps(t['cycle']))}">
              <span class="tech-pill__float">{esc(t['cycle'][0])}</span>{esc(t['label'])}
            </button>''' for t in c["tech"])
    industries = "\n".join(f'''            <article class="ind-card"><div class="ind-dot" aria-hidden="true"></div>
              <h3>{esc(ind['title'])}</h3><p>{esc(ind['desc'])}</p>
            </article>''' for ind in c["industries"])
    faqs = "\n".join(f'''            <div class="faq-item{' is-open' if i == 0 else ''}">
              <button class="faq-q" type="button" aria-expanded="{'true' if i == 0 else 'false'}"><span>{esc(f['q'])}</span><span class="faq-plus" aria-hidden="true">+</span></button>
              <div class="faq-a-wrap"><div class="faq-a-inner"><p class="faq-a">{esc(f['a'])}</p></div></div>
            </div>''' for i, f in enumerate(c["faqs"]))
    deliverables = "\n".join(f'''              <li><span class="check-icon" aria-hidden="true">✓</span><span>{esc(d)}</span></li>''' for d in c["deliverables"])

    return f'''      <div class="cap-container">
        <section class="cap-hero" aria-labelledby="cap-title-{key}">
          <div>
            <p class="cap-eyebrow">{esc(c['num'])} — {esc(c['title'])}</p>
            <h1 id="cap-title-{key}">{esc(c['heroHeadline'])}</h1>
            <p class="cap-lead">{esc(c['heroLead'])}</p>
            <div class="cap-actions">
              <a class="button button--gradient" href="#contact">Start your project <span aria-hidden="true">↗</span></a>
              <a class="ghost-btn" href="#solutions">Explore disciplines <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <aside class="deliverables-card" aria-label="Standard Deliverables">
            <div class="deliverables-card__eyebrow">Standard Deliverables</div>
            <ul class="check-list">
{deliverables}
            </ul>
          </aside>
        </section>
        <nav class="jump-bar" aria-label="Section shortcuts">
          <a class="jump-chip" href="#standards">Approach</a>
          <a class="jump-chip" href="#solutions">Disciplines</a>
          <a class="jump-chip" href="#stack">Tech Stack</a>
          <a class="jump-chip" href="#industries">Industries</a>
          <a class="jump-chip" href="#process-mini">Process</a>
          <a class="jump-chip" href="#faq">FAQ</a>
        </nav>
      </div>

      <section class="cap-band" id="standards" aria-labelledby="std-{key}">
        <div class="cap-container">
          <div class="section-head"><div class="section-head-left">
            <div class="section-kicker">01 — Approach</div>
            <h2 id="std-{key}">Engineered for long-term clarity.</h2>
            <p>Three practical standards that keep every engagement straightforward and maintainable.</p>
          </div></div>
          <div class="standards-grid">
{standards}
          </div>
        </div>
      </section>

      <section class="cap-band" id="solutions" aria-labelledby="sol-{key}">
        <div class="cap-container">
          <div class="section-head"><div class="section-head-left">
            <div class="section-kicker">02 — Disciplines &amp; Sub-fields</div>
            <h2 id="sol-{key}">What we build inside {esc(c['title'])}.</h2>
            <p>Hover any discipline for 0.5 seconds or click to inspect a concise real-world example.</p>
          </div></div>
          <div class="sol-grid">
{solutions}
          </div>
        </div>
      </section>

      <section class="cap-band cap-band--tight" id="stack" aria-labelledby="stack-{key}">
        <div class="cap-container">
          <div class="section-head"><div class="section-head-left">
            <div class="section-kicker">03 — Tech &amp; Frameworks</div>
            <h2 id="stack-{key}">Tools we pair thoughtfully.</h2>
            <p>Hover any pill to cycle through representative technologies in that layer.</p>
          </div></div>
          <div class="tech-strip">
{tech}
          </div>
        </div>
      </section>

      <section class="cap-band" id="industries" aria-labelledby="ind-{key}">
        <div class="cap-container">
          <div class="section-head"><div class="section-head-left">
            <div class="section-kicker">04 — Sectors</div>
            <h2 id="ind-{key}">Applied across real industries.</h2>
            <p>Concrete ways this capability supports day-to-day workflows in different fields.</p>
          </div></div>
          <div class="ind-grid">
{industries}
          </div>
        </div>
      </section>

      <section class="cap-band cap-band--tight" id="process-mini" aria-labelledby="proc-{key}">
        <div class="cap-container">
          <div class="section-head"><div class="section-head-left">
            <div class="section-kicker">05 — Delivery</div>
            <h2 id="proc-{key}">From conversation to production.</h2>
          </div>
          <a class="ghost-btn" href="/process">Full Process page →</a></div>
          <div class="proc-strip">
            <div class="proc-step"><span>01</span><h4>Understand</h4><p>Align on goals, users, and real constraints first.</p></div>
            <div class="proc-step"><span>02</span><h4>Plan</h4><p>Scope lean milestones and clean architecture.</p></div>
            <div class="proc-step"><span>03</span><h4>Build</h4><p>Ship working increments with crisp UX and APIs.</p></div>
            <div class="proc-step"><span>04</span><h4>Refine</h4><p>Test carefully, polish details, and monitor launch.</p></div>
          </div>
        </div>
      </section>

      <section class="cap-band" id="faq" aria-labelledby="faq-{key}">
        <div class="cap-container">
          <div class="section-head"><div class="section-head-left">
            <div class="section-kicker">06 — FAQ</div>
            <h2 id="faq-{key}">Common questions.</h2>
            <p>Direct answers on stack choices, ownership, and working together.</p>
          </div></div>
          <div class="faq-list">
{faqs}
          </div>
        </div>
      </section>'''


CONTACT_BAND = '''    <section class="contact-band section-shell" id="contact" aria-labelledby="contact-title">
      <div class="contact-band__glow" aria-hidden="true"></div>
      <div class="contact-band__content">
        <p class="eyebrow">06 — START A PROJECT</p>
        <h2 id="contact-title">Let’s make your<br><span>next idea <span class="contact-band__real">real.</span></span></h2>
        <p>Tell us what you’re working on. We’ll start with a thoughtful conversation.</p>
        <div class="contact-band__actions">
          <a class="button button--gradient" href="mailto:connect@jongo.co?subject=Let%27s%20build%20something">Start your project <span aria-hidden="true">↗</span></a>
          <a class="contact-band__email" href="mailto:connect@jongo.co">connect@jongo.co</a>
        </div>
      </div>
      <div class="contact-band__mark">
        <div class="brand-glyph brand-glyph--contact"><img src="../assets/jongo-wordmark-0.png" alt=""></div>
        <span>THINK. CRAFT. DELIVER.</span>
      </div>
    </section>'''

FABS = '''    <a class="whatsapp-float" href="mailto:connect@jongo.co" aria-label="Message JONGO" title="Message JONGO">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>
    </a>
    <button class="scroll-top" type="button" aria-label="Scroll to top" title="Scroll to top">
      <svg viewBox="0 0 48 48" aria-hidden="true"><circle class="scroll-top__track" cx="24" cy="24" r="20"></circle><circle class="scroll-top__progress" cx="24" cy="24" r="20"></circle></svg>
      <span aria-hidden="true">↑</span>
    </button>
    <div class="tech-flash" id="techFlash" aria-hidden="true"><span class="tech-flash-text" id="techFlashText"></span></div>'''


def build_standalone(key, data):
    slug, title = CAP_ROUTES[key]
    out = ROOT / slug / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    html_text = f'''<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#faf8f4">
  <title>{title}</title>
  <style>html{{background:#faf8f4}}html[data-theme="dark"]{{background:#0d121a}}</style>
  <script>(function(){{try{{var t=localStorage.getItem('jongo-theme');if(t==='dark'||t==='light'){{document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'#0d121a':'#faf8f4';}}}}catch(_){{}}}})();</script>
  <link rel="icon" href="../assets/jongo-favicon.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="../styles.css">
  <link rel="stylesheet" href="../pages.css">
  <link rel="stylesheet" href="../mega-nav.css">
  <link rel="stylesheet" href="../capabilities.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet"></noscript>
  <script src="../frame-hub.js" defer></script>
  <script src="../dot-matrix.js" defer></script>
  <script src="../capabilities-data.js" defer></script>
  <script src="../mega-nav.js" defer></script>
  <script src="../capabilities.js" defer></script>
  <script src="../pages.js" defer></script>
</head>
<body class="pages-body cap-page" data-cap-page="{key}">
  <canvas id="dotCanvas" aria-hidden="true"></canvas>
{build_header('../', active_cap=key)}
  <main id="main" class="pages-main cap-page" data-cap-page="{key}">
{render_capability_view(key, data)}
  </main>
{CONTACT_BAND}
{FOOTER}
{FABS}
</body>
</html>
'''
    out.write_text(html_text)
    print("wrote", out, len(html_text))


def build_integrated(data):
    s = INDEX.read_text()
    s = s.replace('<link rel="stylesheet" href="pages.css">',
                  '<link rel="stylesheet" href="pages.css">\n  <link rel="stylesheet" href="mega-nav.css">\n  <link rel="stylesheet" href="capabilities.css">')
    s = s.replace('  <script src="catalog-data.js" defer></script>',
                  '  <script src="capabilities-data.js" defer></script>\n  <script src="mega-nav.js" defer></script>\n  <script src="capabilities.js" defer></script>\n  <script src="catalog-data.js" defer></script>')
    # Replace any previously generated integrated capability views cleanly.
    s = re.sub(r'      <section class="pages-view cap-page" id="view-(?:web|mobile|automation|agents)" data-cap-page="[^"]+" aria-label="[^"]+">.*?\n      </section>\n', '', s, flags=re.S)
    for key, (slug, _) in CAP_ROUTES.items():
        tag = f'id="view-{slug}"'
        if tag in s:
            continue
        view = f'''      <section class="pages-view cap-page" {tag} data-cap-page="{key}" aria-label="{CAP_ROUTES[key][1].split(' —')[0]}">
{render_capability_view(key, data)}
      </section>'''
        s = s.replace('</main>', view + '\n    </main>', 1)
    assert all(f'id="view-{slug}"' in s for slug, _ in CAP_ROUTES.values()), "missing integrated capability views"
    INDEX.write_text(s)
    print("integrated capability views into index.html", len(s))


if __name__ == "__main__":
    cap_data = load_data()
    for cap_key in CAP_ROUTES:
        build_standalone(cap_key, cap_data)
    build_integrated(cap_data)
