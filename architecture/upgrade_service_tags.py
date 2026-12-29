"""Turn every tag in the 4 core Service rows into an explorable capability pill.

Each pill carries its own tech stack (boxy floating suggestion) and its own
conversational preview, so hovering from one pill to another updates the chat
preview underneath in real time.
"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# key: (row index 0-3, visible label) -> (stack, user, ai, meta1, meta2)
DATA = {
    (0, "Custom Web Apps"): (
        ["HTML5", "CSS3", "JavaScript", "MERN Stack", "Next.js", "REST APIs"],
        "Build a custom web app for our customers",
        "Designed a responsive React and Next.js app with clean REST APIs and role-based access.",
        "Web app", "Launch ready",
    ),
    (0, "E-Commerce & CMS"): (
        ["Shopify", "WooCommerce", "Webflow", "Headless CMS", "Stripe"],
        "Set up a storefront our team can edit easily",
        "Shipped a Shopify storefront with a flexible CMS and smooth checkout.",
        "Commerce", "CMS ready",
    ),
    (0, "Redesigns & Migrations"): (
        ["Figma → Code", "301 Redirects", "Zero Downtime", "SEO Preserved"],
        "Refresh our site without losing search rankings",
        "Redesigned the experience and migrated pages with redirects and SEO preserved.",
        "Migration", "SEO safe",
    ),
    (0, "Speed & Core Web Vitals"): (
        ["LCP Tuning", "Lazy Assets", "Edge Caching", "GPU Motion"],
        "Make our slow pages feel instant on mobile",
        "Tuned images, caching, and rendering for faster loads and smoother interaction.",
        "Performance", "Optimized",
    ),
    (1, "iOS & Android"): (
        ["Kotlin", "Swift", "SwiftUI", "Flutter", "React Native"],
        "Launch one great app for iOS and Android",
        "Built native-quality apps for both platforms with a shared design system.",
        "iOS + Android", "Cross-platform",
    ),
    (1, "Offline-First Sync"): (
        ["Local Cache", "Conflict Sync", "Background Queue", "REST / GraphQL"],
        "Keep the app usable when the connection drops",
        "Added local caching with conflict-safe background sync when connectivity returns.",
        "Offline", "Auto-sync",
    ),
    (1, "Real-Time Updates"): (
        ["FCM", "APNs", "WebSockets", "Live Alerts"],
        "Send instant alerts and live updates to users",
        "Connected push notifications and live channels for timely in-app updates.",
        "Push", "Live",
    ),
    (1, "Store Readiness"): (
        ["Play Console", "TestFlight", "Store Assets", "Crash Alerts"],
        "Get our app ready for both app stores",
        "Prepared store assets, release builds, and crash monitoring for submission.",
        "Release", "Store ready",
    ),
    (2, "Workflow Automation"): (
        ["n8n", "Power Automate", "Zapier", "Webhooks"],
        "Stop copying data between our tools by hand",
        "Connected your tools with automated workflows that run on every trigger.",
        "Workflows", "No manual steps",
    ),
    (2, "CRM & API Sync"): (
        ["HubSpot", "Zoho", "REST APIs", "OAuth2"],
        "Keep leads and records in sync across systems",
        "Synced forms, CRM, and internal APIs with clean error handling and retries.",
        "CRM", "Synced",
    ),
    (2, "Automated Reporting"): (
        ["GA4 / Ads", "Sheets Sync", "Slack Briefs", "Anomaly Alerts"],
        "Send a clear weekly performance brief automatically",
        "Pulled live metrics into scheduled Slack briefs with anomaly alerts.",
        "Reports", "Scheduled",
    ),
    (2, "Ongoing Care & Security"): (
        ["Audit Traces", "Access Controls", "Monitoring", "Alerts"],
        "Keep our automations reliable and secure",
        "Added audit trails, guarded access, and monitoring with instant failure alerts.",
        "Monitored", "Guarded",
    ),
    (3, "WhatsApp AI Handler"): (
        ["WhatsApp API", "Web Chat", "Human Handoff", "Message Templates"],
        "Answer common WhatsApp questions automatically",
        "Configured an agent that replies accurately and hands off edge cases to your team.",
        "WhatsApp", "Handoff",
    ),
    (3, "Website Chat Concierge"): (
        ["Web Chat", "Knowledge Base", "Cited Answers", "Context"],
        "Guide visitors on our site with instant answers",
        "Added a chat concierge backed by your content with source-cited replies.",
        "Web chat", "Cited",
    ),
    (3, "Booking & Reminders"): (
        ["Calendar API", "Reminders", "Confirmation", "Rescheduling"],
        "Let people book slots and get reminders",
        "Connected calendar availability with automated confirmations and reminders.",
        "Scheduling", "Automated",
    ),
    (3, "RAG Knowledge Q&A"): (
        ["Embeddings", "Vector DB", "OpenAI / Claude", "Citations"],
        "Let our team ask questions about internal docs",
        "Indexed your docs for grounded answers with clear source citations.",
        "Knowledge", "Grounded",
    ),
    (3, "Human Handoff"): (
        ["Escalation Rules", "Slack Alerts", "Context Summary", "Ownership"],
        "Escalate tricky conversations to a real person",
        "Set up escalation rules that pass full context to the right teammate.",
        "Escalation", "In control",
    ),
}

CTA_DATA = {
    0: (["React", "Next.js", "Node.js", "PostgreSQL"], "We're ready to start a web project", "Tell us your goals and we'll map the cleanest path to a reliable launch.", "Web", "Let's talk"),
    1: (["Flutter", "React Native", "Swift", "Kotlin"], "We need an app our customers love using", "Share your use cases and we'll shape a smooth cross-platform experience.", "Mobile", "Let's talk"),
    2: (["n8n", "REST APIs", "Webhooks", "Python"], "We want to automate repetitive workflows", "Tell us what slows your team down and we'll design dependable automations.", "Automation", "Let's talk"),
    3: (["LangGraph", "MCP", "WhatsApp API", "Human approvals"], "We want an agent our team can trust", "Describe the busywork and we'll build an agent with people in control.", "Agents", "Let's talk"),
}


def esc(value):
    return html.escape(str(value), quote=True)


def attrs(row_idx, entry):
    stack, user, ai, meta1, meta2 = entry
    return (
        f'data-stack="{esc(json.dumps(stack, ensure_ascii=False))}" '
        f'data-user="{esc(user)}" data-ai="{esc(ai)}" '
        f'data-meta1="{esc(meta1)}" data-meta2="{esc(meta2)}"'
    )


def upgrade(text):
    rows = list(re.finditer(r'<div class="service-row agent-card-like".*?(?=\n          <div class="service-row agent-card-like"|\n        </div>)', text, re.S))
    assert len(rows) == 4, f"expected 4 core service rows, found {len(rows)}"
    out = []
    last = 0
    for idx, m in enumerate(rows):
        block = m.group(0)
        # Replace every .tag or .tech-tag item inside the tag-row
        def repl_tag(tm):
            tag_html = tm.group(0)
            label_m = re.search(r'<span class="tech-tag-label">(.*?)</span>', tag_html, re.S) or re.search(r'<span class="tag">(.*?)</span>', tag_html, re.S)
            label = html.unescape(re.sub(r'<[^>]+>', '', label_m.group(1) if label_m else re.sub(r'^<[^>]+>|</a>$', '', tag_html)).strip())
            assert label, tag_html
            key = (idx, label)
            assert key in DATA, f"missing preview data for {key}"
            return f'<a type="button" class="tech-tag" {attrs(idx, DATA[key])} href="/services"><span class="tech-tag-label">{esc(label)}</span></a>'
        block, n = re.subn(
            r'<(?:a\b[^>]*\bclass="tech-tag"[^>]*>.*?</a>|span\b[^>]*\bclass="tag"[^>]*>.*?</span>)',
            repl_tag, block, flags=re.S,
        )
        assert n == (5 if idx == 3 else 4), f"row {idx}: expected {5 if idx == 3 else 4} tags, replaced {n}"
        # CTA gets the same hover suggestion and preview data
        block = re.sub(
            r'(<a\b[^>]*\bclass="link-subtle service-row-cta"[^>]*)(>)',
            lambda cm: f'{cm.group(1)} {attrs(idx, CTA_DATA[idx])}{cm.group(2)}',
            block,
            count=1,
        )
        block = block.replace("</a></a>", "</a>")
        out.append(text[last:m.start()])
        out.append(block)
        last = m.end()
    out.append(text[last:])
    return "".join(out)


for rel in ["services/index.html", "index.html"]:
    path = ROOT / rel
    src = path.read_text()
    dst = upgrade(src)
    path.write_text(dst)
    print("upgraded", rel, "tech-tag count:", dst.count('class="tech-tag"'))
