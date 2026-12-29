"""Integrate the four sub-page views into index.html as seamless in-page views."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
index = ROOT / "index.html"
s = index.read_text()

# 1. Assets
if 'href="pages.css"' not in s:
    s = s.replace('<link rel="stylesheet" href="styles.css">',
                  '<link rel="stylesheet" href="styles.css">\n  <link rel="stylesheet" href="pages.css">')
if 'src="catalog-data.js"' not in s:
    s = s.replace('<script src="orbit.js" defer></script>',
                  '<script src="orbit.js" defer></script>\n  <script src="catalog-data.js" defer></script>\n  <script src="home-views.js" defer></script>')

# 2. Wrap homepage sections before the shared contact band
start = s.index('<main id="main">') + len('<main id="main">')
cta = s.index('<section class="contact-band', start)
home_content = s[start:cta]
if '<div id="view-home"' not in home_content:
    s = s[:start] + '\n      <div id="view-home" class="pages-view is-active">\n' + home_content + '\n      </div>\n' + s[cta:]

# 3. Insert the four generated page views after the shared contact band
cta_end = s.index('</main>', s.index('<section class="contact-band'))
if 'id="view-about"' not in s:
    views = []
    for name in ['about', 'capabilities', 'services', 'process']:
        page = (ROOT / name / 'index.html').read_text()
        m = re.search(r'<main id="main" class="pages-main">(.*?)(?=<section class="cta-band")', page, re.S)
        assert m, f'missing main content in {name}'
        body = m.group(1).strip()
        body = body.replace('class="pages-view"', 'class="pages-view-inner"')
        views.append(f'      <section class="pages-view" id="view-{name}" aria-label="{name.title()}">\n{body}\n      </section>')
    s = s[:cta_end] + '\n' + '\n'.join(views) + '\n' + s[cta_end:]

# 4. Floating tech-stack badge
if 'id="techFlash"' not in s:
    s = s.replace('</body>', '    <div class="tech-flash" id="techFlash" aria-hidden="true"><span class="tech-flash-text" id="techFlashText"></span></div>\n  </body>')

index.write_text(s)
print('integrated index.html', len(s))
