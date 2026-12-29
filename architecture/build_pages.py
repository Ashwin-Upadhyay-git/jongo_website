"""Generate the 4 cohesive JONGO sub-pages from shared chrome partials and page content."""
import re
from pathlib import Path
from upgrade_service_tags import upgrade as upgrade_service_tags

def wrap_tech_labels(html):
    return re.sub(
        r'(<a\b[^>]*\bclass="tech-tag"[^>]*>)(.*?)(</a>)',
        lambda m: f'{m.group(1)}<span class="tech-tag-label">{m.group(2)}</span>{m.group(3)}',
        html,
        flags=re.S,
    )

def polish_services(html):
    """Drop the Hot Picks badge and use a restrained catalog heading."""
    html = html.replace('            <span class="hot-badge">&#128293; Hot Picks — Automation in Demand</span>\n', '')
    html = html.replace('Preempt what your team needs — by industry.', 'Explore automations by the work your team does.')
    html = html.replace('Pick a track to explore ready-to-build automations across our core 4 capabilities.', 'Choose a track to see practical automations across our four capabilities.')
    return html

FILTER_ORDER = ["all", "sales", "marketing", "support", "research", "ops", "healthcare", "education"]

def reorder_filter_pills(html):
    """Show All (7 tracks) first and active, then Sales & Leads and the rest."""
    m = re.search(r'(?P<indent>[ \t]*)<div class="filter-bar"[^>]*>(?P<body>.*?)</div>', html, re.S)
    if not m:
        return html
    pills = re.findall(r'[ \t]*<button type="button" class="filter-pill[^\"]*" data-filter="([^"]+)"[^>]*>.*?</button>', m.group("body"), re.S)
    if not pills or set(pills) != set(FILTER_ORDER):
        return html
    by_cat = {}
    for full in re.findall(r'[ \t]*<button type="button" class="filter-pill[^\"]*" data-filter="[^"]+"[^>]*>.*?</button>', m.group("body"), re.S):
        key = re.search(r'data-filter="([^"]+)"', full).group(1)
        by_cat[key] = full.strip().replace(' class="filter-pill is-active"', ' class="filter-pill"')
    indent = m.group("indent")
    ordered = "\n".join(f'{indent}  {by_cat[cat].replace("filter-pill\"", "filter-pill is-active\"", 1) if cat == "all" else by_cat[cat]}' for cat in FILTER_ORDER)
    return html[:m.start("body")] + "\n" + ordered + "\n" + indent + html[m.end("body"):]

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / "untracked-reference(its_just_for temporary_reference)" / "JONGO — About · Capabilities · Services · Process.html"

NAV_ITEMS = [
    ("web", "/web-development", "#31d795", "Web Development"),
    ("mobile", "/mobile-applications", "#00ccfe", "Mobile Applications"),
    ("automation", "/ai-automation", "#ff8701", "AI Automation"),
    ("agents", "/ai-agents", "#fe9e17", "AI Agents"),
]

def build_header(asset_prefix="../", active_cap=""):
    items = "\n".join(
        f'''          <div class="nav-item" data-cap="{key}" style="--item-accent:{accent};">
            <a class="nav-trigger" href="{url}" aria-expanded="false"><span class="nav-dot"></span>{label}<svg class="nav-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          </div>'''
        for key, url, accent, label in NAV_ITEMS
    )
    if active_cap:
        items = items.replace(f'data-cap="{active_cap}"', f'data-cap="{active_cap}" data-active="true"', 1)
    return f'''    <header class="site-header" id="top">
      <div class="header-inner">
        <a class="brand" href="/" aria-label="JONGO home">
          <img class="brand__wordmark" src="{asset_prefix}assets/jongo-wordmark.png" alt="JONGO" fetchpriority="high" decoding="async">
        </a>
        <nav class="primary-nav" id="site-navigation" aria-label="Core capabilities">
{items}
        </nav>
        <div class="header-actions">
          <button class="theme-toggle" type="button" aria-label="Switch theme" title="Switch theme">
            <svg class="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>
            <svg class="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"></path></svg>
          </button>
          <a class="button button--small button--gradient header-cta" href="#contact">Let's talk <span aria-hidden="true">↗</span></a>
          <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="mobileDrawer"><span></span><span></span></button>
        </div>
        <div class="mega-panel" id="megaPanel" role="region" aria-label="Capability supersections menu"></div>
      </div>
    </header>
    <div class="mobile-drawer" id="mobileDrawer" aria-label="Mobile navigation"></div>'''

CTA = '''    <section class="cta-band">
      <div class="pages-container">
        <p class="pages-eyebrow"><span class="pages-eyebrow-dot"></span>05 — Start a project</p>
        <h2 class="cta-title">Let&apos;s make your next idea <span class="grad-text">real.</span></h2>
        <p class="cta-line">Tell us what you want to build, and we&apos;ll help you choose the cleanest way to ship it.</p>
        <a href="mailto:connect@jongo.co" class="button button--gradient">Start your project <span aria-hidden="true">↗</span></a>
      </div>
    </section>'''

FOOTER = '''    <footer class="site-footer jongo-footer" id="jongoFooter">
      <div class="footer-inner">
        <div class="footer-grid">
          <nav class="footer-col" aria-label="Navigate">
            <h3 class="footer-col-title">Navigate</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/capabilities">Capabilities</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/process">Process</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <nav class="footer-col" aria-label="Capabilities">
            <h3 class="footer-col-title">Capabilities</h3>
            <ul>
              <li><a href="/web-development">Web Development</a></li>
              <li><a href="/mobile-applications">Mobile Applications</a></li>
              <li><a href="/ai-automation">AI Automation</a></li>
              <li><a href="/ai-agents">AI Agents</a></li>
            </ul>
          </nav>
          <div class="footer-col">
            <h3 class="footer-col-title">Contact</h3>
            <ul>
              <li><a href="mailto:connect@jongo.co">connect@jongo.co</a></li>
              <li><a href="#contact">Start a conversation</a></li>
              <li><a href="https://www.linkedin.com/company/jongo-tech" target="_blank" rel="noopener noreferrer">linkedin.com/company/jongo-tech</a></li>
            </ul>
          </div>
        </div>
        <hr class="footer-divider-bar" />
        <div class="footer-utility-bar">
          <span>&copy; 2026 JONGO. All rights reserved.</span>
          <div class="footer-utility-right">
            <nav class="footer-legal" aria-label="Legal">
              <a href="mailto:connect@jongo.co?subject=Terms%20and%20Conditions">Terms and Conditions</a>
              <span class="sep" aria-hidden="true"></span>
              <a href="mailto:connect@jongo.co?subject=Privacy%20Policy">Privacy Policy</a>
            </nav>
            <div class="footer-socials" aria-label="Social media">
              <a class="social-circle" href="https://www.linkedin.com/company/jongo-tech" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z"/></svg></a>
              <a class="social-circle" href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
              <a class="social-circle" href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21V13.2H16.2L16.6 10.1H13.5V8.1C13.5 7.2 13.8 6.6 15.1 6.6H16.7V3.8C16.4 3.8 15.4 3.7 14.3 3.7C11.9 3.7 10.3 5.1 10.3 7.8V10.1H7.6V13.2H10.3V21H13.5Z"/></svg></a>
              <a class="social-circle" href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2C21.4 6.3 20.7 5.6 19.8 5.4C18.2 5 12 5 12 5C12 5 5.8 5 4.2 5.4C3.3 5.6 2.6 6.3 2.4 7.2C2 8.8 2 12 2 12C2 12 2 15.2 2.4 16.8C2.6 17.7 3.3 18.4 4.2 18.6C5.8 19 12 19 12 19C12 19 18.2 19 19.8 18.6C20.7 18.4 21.4 17.7 21.6 16.8C22 15.2 22 12 22 12C22 12 22 8.8 21.6 7.2ZM10 15V9L15.2 12L10 15Z"/></svg></a>
              <a class="social-circle" href="https://slack.com" target="_blank" rel="noopener noreferrer" aria-label="Slack channel"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zm10.122 2.521a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.268 0a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zm-2.523 10.122a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zm0-1.268a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"/></svg></a>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-wordmark-stage" id="wmStage">
        <div class="footer-wordmark-row" role="img" aria-label="Jongo">
          <span class="sr-only">Jongo</span>
          <span aria-hidden="true" class="wm-mask" style="flex:179 1 0%;aspect-ratio:179/323"><img class="wm-ink" src="../assets/jongo-wordmark-0.png" alt="" draggable="false" decoding="async"></span>
          <span aria-hidden="true" class="wm-mask" style="flex:200 1 0%;aspect-ratio:200/323"><img class="wm-ink" src="../assets/jongo-wordmark-1.png" alt="" draggable="false" decoding="async"></span>
          <span aria-hidden="true" class="wm-mask" style="flex:166 1 0%;aspect-ratio:166/323"><img class="wm-ink" src="../assets/jongo-wordmark-2.png" alt="" draggable="false" decoding="async"></span>
          <span aria-hidden="true" class="wm-mask" style="flex:183 1 0%;aspect-ratio:183/323"><img class="wm-ink" src="../assets/jongo-wordmark-3.png" alt="" draggable="false" decoding="async"></span>
          <span aria-hidden="true" class="wm-mask" style="flex:197 1 0%;aspect-ratio:197/323"><img class="wm-ink" src="../assets/jongo-wordmark-4.png" alt="" draggable="false" decoding="async"></span>
        </div>
      </div>
    </footer>

    <a class="whatsapp-float" href="mailto:connect@jongo.co" aria-label="Message JONGO" title="Message JONGO">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/></svg>
    </a>
    <button class="scroll-top" type="button" aria-label="Scroll to top" title="Scroll to top">
      <svg viewBox="0 0 48 48" aria-hidden="true"><circle class="scroll-top__track" cx="24" cy="24" r="20"></circle><circle class="scroll-top__progress" cx="24" cy="24" r="20"></circle></svg>
      <span aria-hidden="true">↑</span>
    </button>
    <div class="tech-flash" id="techFlash" aria-hidden="true"><span class="tech-flash-text" id="techFlashText"></span></div>'''

TITLES = {
    "about": ("About — JONGO", "01 — About JONGO"),
    "capabilities": ("Capabilities — JONGO", "02 — Capabilities"),
    "services": ("Services — JONGO", "03 — Services"),
    "process": ("Process — JONGO", "04 — Process"),
}

def build():
    src = REF.read_text()
    for name in TITLES:
        m = re.search(rf'<section class="page-view[^>]* id="page-{name}".*?</section>', src, re.S)
        assert m, f"missing {name}"
        content = m.group(0)
        # Convert reference page triggers to real links to the new pages.
        content = re.sub(r'<button([^>]*?)data-page="([^"]+)"([^>]*)>(.*?)</button>',
                         lambda mm: f'<a{mm.group(1)}href="/{mm.group(2)}"{mm.group(3)}>{mm.group(4)}</a>',
                         content, flags=re.S)
        content = content.replace('class="page-view is-active"', 'class="pages-view-inner"')
        content = content.replace('class="page-view"', 'class="pages-view-inner"')
        content = content.replace('class="container"', 'class="pages-container"')
        content = content.replace('class="jongo-edge-btn"', 'class="button button--gradient"')
        if name == "services":
            content = upgrade_service_tags(content)
            content = polish_services(content)
        content = wrap_tech_labels(content)
        content = reorder_filter_pills(content)
        content = content.replace('Built around your goals, not hype.', 'Built around <span class="grad-text">your goals.</span>')
        content = content.replace('Why teams entrust projects to JONGO.', 'Why teams entrust projects to <img class="inline-wordmark" src="../assets/jongo-wordmark.png" alt="Jongo">')
        content = content.replace('<p class="eyebrow">', '<p class="pages-eyebrow">')
        header = build_header()
        title, _ = TITLES[name]
        html = f'''<!DOCTYPE html>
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
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet"></noscript>
  <script src="../frame-hub.js" defer></script>
  <script src="../dot-matrix.js" defer></script>
  <script src="../capabilities-data.js" defer></script>
  <script src="../mega-nav.js" defer></script>
  <script src="../catalog-data.js" defer></script>
  <script src="../service-explore.js" defer></script>
  <script src="../pages.js" defer></script>
</head>
<body class="pages-body">
  <canvas id="dotCanvas" aria-hidden="true"></canvas>
{header}
  <main id="main" class="pages-main">
{content}
  </main>
{FOOTER}
</body>
</html>
'''
        out = ROOT / name / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(html)
        print("wrote", out, len(html))

if __name__ == "__main__":
    if REF.exists():
        build()
    else:
        print("reference HTML unavailable; keeping existing generated pages unchanged")
