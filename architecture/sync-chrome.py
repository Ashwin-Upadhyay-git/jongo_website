"""Synchronize the shared mega-nav header and updated footer across all pages."""
import re
from pathlib import Path
from build_pages import FOOTER, build_header

ROOT = Path(__file__).resolve().parents[1]

for rel, prefix in [
    ("index.html", ""),
    ("about/index.html", "../"),
    ("capabilities/index.html", "../"),
    ("services/index.html", "../"),
    ("process/index.html", "../"),
]:
    path = ROOT / rel
    s = path.read_text()
    header = build_header(prefix, active_cap="")
    s, n1 = re.subn(r'    <header class="site-header" id="top">.*?</header>\s*(?:<div class="mobile-drawer" id="mobileDrawer"[^>]*></div>)?',
                    lambda _: header, s, count=1, flags=re.S)
    assert n1 == 1, f"header not found in {rel}"
    footer = FOOTER.replace("../assets/", prefix + "assets/")
    s, n2 = re.subn(r'    <footer class="site-footer jongo-footer" id="jongoFooter">.*?    </footer>',
                    lambda _: footer, s, count=1, flags=re.S)
    assert n2 == 1, f"footer not found in {rel}"
    if prefix:
        if 'href="../mega-nav.css"' not in s:
            s = s.replace('<link rel="stylesheet" href="../pages.css">',
                          '<link rel="stylesheet" href="../pages.css">\n  <link rel="stylesheet" href="../mega-nav.css">')
        if 'src="../capabilities-data.js"' not in s:
            s = s.replace('  <script src="../catalog-data.js" defer></script>',
                          '  <script src="../capabilities-data.js" defer></script>\n  <script src="../mega-nav.js" defer></script>\n  <script src="../catalog-data.js" defer></script>')
    path.write_text(s)
    print("synced", rel, len(s))
