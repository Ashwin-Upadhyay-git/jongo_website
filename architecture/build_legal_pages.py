"""Generate honest, minimal Terms and Privacy pages using the shared site chrome."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
src = INDEX.read_text()
from build_inquiry import upgrade as upgrade_contact, add_assets

header = re.search(r'    <header class="site-header" id="top">.*?    </header>', src, re.S).group(0)
contact = upgrade_contact(re.search(r'<section class="contact-band section-shell" id="contact".*?      </section>', src, re.S).group(0))
footer = re.search(r'    <footer class="site-footer jongo-footer" id="jongoFooter">.*?    </footer>', src, re.S).group(0)
fabs = re.search(r'<a\s+class="whatsapp-float".*?<div class="tech-flash".*?</div>', src, re.S).group(0)

PAGES = {
    "terms": ("Terms and Conditions — JONGO", "Terms and Conditions", "Plain terms for using this website.", [
        ("Use of this site", "This website describes JONGO's services and provides a way to start a project conversation."),
        ("Project engagements", "Project scope, deliverables, timelines, and fees are agreed separately in writing before work begins."),
        ("Content ownership", "Text, diagrams, and visual material on this site belong to JONGO unless stated otherwise."),
        ("Questions", "Write to connect@jongo.co if you need clarification about any part of this site."),
    ]),
    "privacy": ("Privacy Policy — JONGO", "Privacy Policy", "What happens when you get in touch.", [
        ("Information you send", "We receive only the details you include when you email connect@jongo.co."),
        ("How we use it", "We use that information to reply to your enquiry and discuss the work you described."),
        ("Cookies and tracking", "This static site sets no advertising or analytics cookies and does not sell personal data."),
        ("External resources", "Fonts are loaded from Google Fonts, and social links open on their respective platforms."),
        ("Your choices", "Ask us to delete any correspondence you have sent by writing to connect@jongo.co."),
    ]),
}

for slug, (title, heading, lead, sections) in PAGES.items():
    body = "\n".join(
        f'''          <article class="card">
            <h2 class="card-title">{name}</h2>
            <p class="card-copy">{text}</p>
          </article>'''
        for name, text in sections
    )
    page = add_assets(f'''<!doctype html>
<html lang="en" data-theme="light">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f5f4f0">
    <title>{title}</title>
    <style>html{{background:#f5f4f0}}html[data-theme="dark"]{{background:#111312}}</style>
    <script>(function(){{try{{var t=localStorage.getItem('jongo-theme');if(t==='dark'||t==='light'){{document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'#111312':'#f5f4f0';}}}}catch(_){{}}}})();</script>
    <link rel="icon" href="../assets/jongo-favicon.png" type="image/png">
    <link rel="apple-touch-icon" href="../assets/jongo-favicon.png">
    <link rel="stylesheet" href="../styles.css">
    <link rel="stylesheet" href="../pages.css">
    <link rel="stylesheet" href="../mega-nav.css">
    <script src="../capabilities-data.js" defer></script>
    <script src="../mega-nav.js" defer></script>
    <script src="../gradient-perf.js" defer></script>
    <script src="../frame-hub.js" defer></script>
    <script src="../dot-matrix.js" defer></script>
    <script src="../pages.js" defer></script>
  </head>
<body class="pages-body">
  <canvas id="dotCanvas" aria-hidden="true"></canvas>
{header.replace('assets/', '../assets/')}
  <main id="main" class="pages-main">
    <div class="pages-container">
      <section class="page-hero">
        <p class="pages-eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>JONGO — LEGAL</p>
        <h1 class="hero-title">{heading}</h1>
        <p class="hero-sub">{lead}</p>
      </section>
    </div>
    <section class="band">
      <div class="pages-container">
        <div class="grid-2">
{body}
        </div>
      </div>
    </section>
  </main>
{contact.replace('assets/', '../assets/')}
{footer.replace('assets/', '../assets/')}
{fabs}
</body>
</html>
''', "../")
    out = ROOT / slug / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page)
    print("wrote", out, len(page))
