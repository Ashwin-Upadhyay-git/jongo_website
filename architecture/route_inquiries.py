"""Route capability-specific clickables to the shared #contact brief form with prefill."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

CAPS = {
    "01": "Web Development", "02": "Mobile Applications",
    "03": "AI Automation", "04": "AI Agents",
}
PILL_MAP = {
    "Custom Web Apps": ("Web Development", "Custom Web Applications", ""),
    "E-Commerce &amp; CMS": ("Web Development", "E-Commerce Solutions", ""),
    "Redesigns &amp; Migrations": ("Web Development", "Hosting, Speed &amp; Care", ""),
    "Speed &amp; Core Web Vitals": ("Web Development", "Hosting, Speed &amp; Care", "Core Web Vitals"),
    "iOS &amp; Android": ("Mobile Applications", "Cross-Platform Development", ""),
    "Offline-First Sync": ("Mobile Applications", "Offline &amp; Sync Architecture", ""),
    "Real-Time Updates": ("Mobile Applications", "Real-Time &amp; Connected Apps", ""),
    "Store Readiness": ("Mobile Applications", "App Modernization &amp; Release", ""),
    "Workflow Automation": ("AI Automation", "Workflow Orchestration", ""),
    "CRM &amp; API Sync": ("AI Automation", "Deterministic Data Pipelines", ""),
    "Automated Reporting": ("AI Automation", "Reporting &amp; Alerting", ""),
    "Ongoing Care &amp; Security": ("AI Automation", "Reliability &amp; Governance", ""),
    "WhatsApp AI Handler": ("AI Agents", "Conversational &amp; Support Agents", "WhatsApp AI"),
    "Website Chat Concierge": ("AI Agents", "Conversational &amp; Support Agents", "Web Chat Concierge"),
    "Booking &amp; Reminders": ("AI Agents", "Voice AI Agents", "Outbound Reminders"),
    "RAG Knowledge Q&amp;A": ("AI Agents", "RAG &amp; Knowledge Agents", "Cited Q&amp;A"),
    "Human Handoff": ("AI Agents", "Conversational &amp; Support Agents", "Human Handoff"),
}
HOT_PICKS = {
    "WhatsApp Customer Handler": ("AI Agents", "Conversational &amp; Support Agents", "WhatsApp AI"),
    "Lead Response &amp; Outbound Workflow": ("AI Automation", "Sales &amp; Marketing Ops", "Speed-to-Lead"),
    "AI Voice Receptionist": ("AI Agents", "Voice AI Agents", "Inbound Reception"),
    "Internal Wiki &amp; PDF Assistant": ("AI Agents", "RAG &amp; Knowledge Agents", "Drive / Notion / PDF"),
    "Invoice &amp; Receipt OCR Capture": ("AI Automation", "Document &amp; Vision AI", "Invoice OCR"),
    "Custom School &amp; College LMS": ("Web Development", "AI-Powered Development", "LMS &amp; Booking Portals"),
}
CAP_PAGE = {
    "web-development": "Web Development",
    "mobile-applications": "Mobile Applications",
    "ai-automation": "AI Automation",
    "ai-agents": "AI Agents",
}
CAP_KEY = {"web": "Web Development", "mobile": "Mobile Applications",
           "automation": "AI Automation", "agents": "AI Agents"}
CAP_BY_NAME = set(CAP_PAGE.values())


def attrs(cap, sub="", specific=""):
    out = f'data-inquiry-cap="{cap}"'
    if sub:
        out += f' data-inquiry-sub="{sub}"'
    if specific:
        out += f' data-inquiry-specific="{specific}"'
    return out


def replace_chunks(s, pattern, fn):
    """Apply fn to non-overlapping matches from end to start."""
    matches = list(re.finditer(pattern, s, re.S))
    for m in reversed(matches):
        s = s[:m.start()] + fn(m.group(0)) + s[m.end():]
    return s


def route_home_service_rows(s):
    def repl(block):
        name_m = re.search(r'<span class="row-title">([^<]+)</span>', block)
        name = name_m.group(1).strip() if name_m else ""
        cap = name if name in CAP_BY_NAME else None
        if not cap:
            return block
        return re.sub(r'href="mailto:[^"]+"', f'href="#contact" {attrs(cap)}', block, count=1)
    return replace_chunks(s, r'<li class="tech-row" data-index="\d+">.*?</li>', repl)


def route_service_view(s):
    def row_repl(block):
        name_m = re.search(r'<h3 class="service-row-name">([^<]+)</h3>', block)
        name = name_m.group(1).strip() if name_m else ""
        cap = name if name in CAP_BY_NAME else None
        if not cap:
            return block
        block = re.sub(r'(<a\s+href=")[^"]+(" class="link-subtle service-row-cta")',
                       lambda m: m.group(1) + '#contact" ' + attrs(cap) + m.group(2), block, count=1)
        def pill(m):
            tag = m.group(0)
            lm = re.search(r'<span class="tech-tag-label">(.*?)</span>', tag, re.S)
            label = re.sub(r'<[^>]+>', '', lm.group(1)).strip() if lm else ""
            info = PILL_MAP.get(label)
            if not info:
                return tag
            return re.sub(r'href="[^"]+"', 'href="#contact" ' + attrs(*info), tag, count=1)
        return re.sub(r'<a type="button" class="tech-tag"[^>]*>.*?</a>', pill, block, flags=re.S)

    s = replace_chunks(s, r'<div class="service-row agent-card-like".*?(?=\n          </div>\n        </div>|\n          <div class="service-row agent-card-like")', row_repl)

    def hot_repl(card):
        title_m = re.search(r'<h3 class="card-title">([^<]+)</h3>', card)
        if not title_m or 'data-inquiry-cap' in card:
            return card
        info = HOT_PICKS.get(title_m.group(1).strip())
        if not info:
            return card
        btn = f'                <button class="mini-action" type="button" {attrs(*info)}>Inquire about this &#8599;</button>\n'
        return card.replace('              </div></div></div>', '              </div>\n' + btn + '            </div></div>', 1)

    return replace_chunks(s, r'<article class="agent-card" tabindex="0">.*?</article>', hot_repl)


def route_capability_views(s, standalone_cap=None):
    hero_caps = iter(CAP_PAGE.values())
    s = re.sub(
        r'(<div class="cap-actions">\s*<a class="button button--gradient" href="#contact")(?!\s+data-inquiry-cap)',
        lambda m: m.group(1) + f' data-inquiry-cap="{standalone_cap or next(hero_caps, "")}"', s, flags=re.S)

    def card_repl(card):
        if 'data-inquiry-cap' in card:
            return card
        key_m = re.search(r'data-example-key="([a-z]+):', card)
        cap = standalone_cap or CAP_KEY.get(key_m.group(1)) if key_m else standalone_cap
        if not cap:
            return card
        discipline = re.search(r'<h3 class="card-title">([^<]+)</h3>', card)
        disc = discipline.group(1).strip() if discipline else ""
        def pill(tm):
            tag = tm.group(0)
            sf_m = re.search(r'data-example-field="([^"]+)"', tag)
            sf = sf_m.group(1) if sf_m else ""
            return re.sub(r'href="#sol-[^"]+"', 'href="#contact" ' + attrs(cap, disc, sf), tag, count=1)
        return re.sub(r'<a type="button" class="tech-tag"[^>]*>.*?</a>', pill, card, flags=re.S)

    return replace_chunks(s, r'<article class="card" data-preview[^>]*>.*?</article>', card_repl)


def main():
    s = (ROOT / "index.html").read_text()
    s = route_home_service_rows(s)
    s = route_service_view(s)
    s = route_capability_views(s)
    (ROOT / "index.html").write_text(s)
    print("routed index.html", s.count("data-inquiry-cap"))

    p = ROOT / "services/index.html"
    s = route_service_view(p.read_text())
    p.write_text(s)
    print("routed services/index.html", s.count("data-inquiry-cap"))

    for slug, cap in CAP_PAGE.items():
        p = ROOT / slug / "index.html"
        s = route_capability_views(p.read_text(), standalone_cap=cap)
        p.write_text(s)
        print("routed", rel, s.count("data-inquiry-cap")) if (rel := f"{slug}/index.html") else None


if __name__ == "__main__":
    main()
