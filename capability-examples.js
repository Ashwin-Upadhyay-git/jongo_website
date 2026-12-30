/*
 * Concrete, one-sentence example conversations for every capability discipline
 * and sub-field. Used by capability-view.js to make previews genuinely
 * explanatory as visitors explore sub-field pills.
 */
window.JONGO_CAPABILITY_EXAMPLES = {
  web: {
    "custom-web-apps": {
      pill: "REACT / NEXT.JS",
      ask: "We need a client portal where customers see live orders and invoices.",
      out: "We build a role-based Next.js portal backed by REST APIs and verify every view against real accounts.",
      meta1: "Auth · REST APIs", meta2: "Role-based UI",
      subfields: {
        "React & Next.js": { ask: "Can we render fast pages that still feel like an app?", out: "We use server-rendered Next.js routes with shared React components for quick loads and smooth navigation.", meta1: "React · Next.js", meta2: "Fast interaction" },
        "SaaS Platforms": { ask: "We need separate workspaces for each customer team.", out: "We model tenants, roles, and billing states cleanly so each workspace stays isolated and easy to extend.", meta1: "Multi-tenant data", meta2: "Isolated workspaces" },
        "Client Portals": { ask: "Our clients keep emailing for status updates.", out: "We give each client a signed-in view of their records, documents, and milestones pulled from your backend.", meta1: "Portal · Auth", meta2: "Self-serve updates" },
        "API Backends": { ask: "Our CRM, billing, and site need to share one source of truth.", out: "We design typed API endpoints with clear contracts, validation, and error handling between every system.", meta1: "REST / GraphQL", meta2: "Clean contracts" }
      }
    },
    "wordpress-dev": {
      pill: "WORDPRESS",
      ask: "Can our marketing team publish campaign pages without waiting on a developer?",
      out: "We build reusable editing blocks with locked design tokens so new pages stay on-brand.",
      meta1: "CMS blocks", meta2: "Editor-friendly",
      subfields: {
        "Elementor": { ask: "Our editors already know Elementor and want to keep using it.", out: "We create controlled Elementor templates and global widgets that preserve layout and typography.", meta1: "Elementor tokens", meta2: "Safe editing" },
        "Oxygen Builder": { ask: "We want lightweight pages without heavy theme overhead.", out: "We build clean Oxygen layouts with minimal scripts so editors get flexibility without slow renders.", meta1: "Oxygen Builder", meta2: "Lean output" },
        "Beaver Builder": { ask: "Can we hand over a builder our team can extend later?", out: "We assemble modular Beaver Builder rows and custom modules with clear styling rules.", meta1: "Beaver modules", meta2: "Extendable" },
        "Gutenberg": { ask: "We want native WordPress editing with no page-builder lock-in.", out: "We develop custom Gutenberg blocks that match your design system and keep content portable.", meta1: "Gutenberg blocks", meta2: "Portable content" }
      }
    },
    "ecommerce-solutions": {
      pill: "E-COMMERCE",
      ask: "Mobile shoppers leave our slow product and cart pages.",
      out: "We rebuild the storefront around lean media, clear product discovery, and dependable checkout sync.",
      meta1: "Storefront · Payments", meta2: "Smooth checkout",
      subfields: {
        "Shopify": { ask: "We want a Shopify store that matches our brand exactly.", out: "We customise the theme, app integrations, and checkout flow while keeping catalog management simple.", meta1: "Shopify theme", meta2: "Brand-consistent" },
        "WooCommerce": { ask: "We need full control over products and fulfillment inside WordPress.", out: "We configure WooCommerce with clean templates, reliable payment gateways, and inventory rules.", meta1: "WooCommerce", meta2: "Full control" },
        "BigCommerce": { ask: "Our catalog has complex variants and regional pricing.", out: "We structure BigCommerce product data and checkout rules so variants and regions stay accurate.", meta1: "BigCommerce", meta2: "Accurate catalog" },
        "Headless Stores": { ask: "We want a custom storefront with a separate commerce backend.", out: "We connect a tailored frontend to Shopify or WooCommerce through APIs for flexible presentation.", meta1: "Storefront API", meta2: "Custom UX" }
      }
    },
    "website-builders": {
      pill: "BUILDERS & CMS",
      ask: "We want a sharp marketing site our designers can update weekly.",
      out: "We implement reusable page sections and CMS collections inside the visual platform they already use.",
      meta1: "Visual CMS", meta2: "Designer-led",
      subfields: {
        "Webflow": { ask: "Can designers ship new landing pages without code?", out: "We build a Webflow system of symbols and CMS collections that keeps new pages consistent.", meta1: "Webflow CMS", meta2: "Reusable sections" },
        "Wix": { ask: "Our small team needs an editable site that stays tidy.", out: "We structure Wix pages and reusable components so edits never break spacing or mobile layouts.", meta1: "Wix components", meta2: "Tidy edits" },
        "Duda": { ask: "We manage several client sites from one place.", out: "We prepare Duda templates and content rules that make multi-site updates straightforward.", meta1: "Duda templates", meta2: "Multi-site ready" },
        "Framer": { ask: "We want modern motion without losing fast loading.", out: "We build Framer components with restrained animations and clean responsive breakpoints.", meta1: "Framer components", meta2: "Smooth motion" }
      }
    },
    "ai-powered-web": {
      pill: "AI-ASSISTED",
      ask: "We prototyped a site quickly and need it hardened for production.",
      out: "We refactor the generated markup into maintainable components with clean CMS structure and fast loads.",
      meta1: "Design to code", meta2: "Production-ready",
      subfields: {
        "Figma to Code": { ask: "Our designs are ready in Figma and we need a real site.", out: "We translate frames into responsive components with accurate spacing, states, and accessibility.", meta1: "Figma tokens", meta2: "Pixel-faithful" },
        "Vibe-Coded to WP": { ask: "An AI-generated prototype works but is messy inside.", out: "We clean the markup and rebuild the editable parts as maintainable WordPress blocks.", meta1: "WP blocks", meta2: "Maintainable" },
        "LMS & Booking Portals": { ask: "We need course access and appointment booking on one site.", out: "We connect enrollment, schedules, and payments into a single logged-in experience.", meta1: "LMS · Calendar", meta2: "Unified flow" }
      }
    },
    "hosting-speed-care": {
      pill: "HOSTING & CARE",
      ask: "We are moving hosts and cannot risk broken links or downtime.",
      out: "We prepare a redirect map, test the staged copy, and switch DNS after checking core pages.",
      meta1: "CDN · Redirects", meta2: "Clean cutover",
      subfields: {
        "Core Web Vitals": { ask: "Our pages feel sluggish on mobile networks.", out: "We tune images, fonts, caching, and rendering order to improve loading and interaction.", meta1: "LCP · CLS", meta2: "Faster pages" },
        "Migrations": { ask: "We are changing domain and platform at the same time.", out: "We map every old URL to its new route and verify redirects before switching DNS.", meta1: "301 mapping", meta2: "Search preserved" },
        "Security Hardening": { ask: "We want to reduce basic security risks on our site.", out: "We update dependencies, restrict admin access, and set up monitored backups and SSL.", meta1: "Backups · SSL", meta2: "Hardened" },
        "Maintenance": { ask: "We need someone to keep the site healthy after launch.", out: "We handle updates, uptime checks, and small content or feature changes on a clear schedule.", meta1: "Monitoring", meta2: "Ongoing care" }
      }
    }
  },
  mobile: {
    "cross-platform": {
      pill: "CROSS-PLATFORM",
      ask: "We need iPhone and Android features shipping on the same timeline.",
      out: "We share core logic and UI components across both platforms while respecting native gestures.",
      meta1: "Flutter · React Native", meta2: "One roadmap",
      subfields: {
        "Flutter": { ask: "Can one codebase give us consistent animation on both platforms?", out: "We build a shared Flutter widget system with platform-aware navigation and smooth rendering.", meta1: "Flutter widgets", meta2: "Consistent UI" },
        "React Native": { ask: "Our web team knows React and wants to build mobile too.", out: "We reuse familiar patterns while adding native modules where device performance matters.", meta1: "React Native", meta2: "Shared skills" },
        "Expo": { ask: "We want faster test builds and simpler updates.", out: "We use Expo tooling for repeatable builds, managed assets, and streamlined over-the-air updates.", meta1: "Expo builds", meta2: "Fast iteration" },
        "Shared Codebases": { ask: "We do not want to maintain two separate business logics.", out: "We isolate validation, API clients, and state in shared modules with thin platform shells.", meta1: "Shared core", meta2: "Less duplication" }
      }
    },
    "native-engineering": {
      pill: "NATIVE",
      ask: "Our workflow depends on home-screen widgets and reliable camera capture.",
      out: "We implement native modules for device features and bridge them cleanly into your app.",
      meta1: "Swift · Kotlin", meta2: "Device APIs",
      subfields: {
        "iOS (Swift)": { ask: "Our iPhone users expect native sheets and haptics.", out: "We build Swift screens that follow iOS navigation patterns and integrate system capabilities directly.", meta1: "Swift · SwiftUI", meta2: "Native feel" },
        "Android (Kotlin)": { ask: "We need reliable background work on Android devices.", out: "We use Kotlin with platform-approved background tasks and clear permission handling.", meta1: "Kotlin", meta2: "Reliable tasks" },
        "Device APIs": { ask: "The app needs camera, biometrics, and secure storage.", out: "We connect OS-level APIs with guarded permissions and safe fallback behaviour.", meta1: "Camera · Biometrics", meta2: "Guarded access" },
        "Widgets": { ask: "Users want key information without opening the app.", out: "We build home-screen and lock-screen widgets that refresh through a shared data layer.", meta1: "App extensions", meta2: "At-a-glance" }
      }
    },
    "offline-sync": {
      pill: "ARCHITECTURE",
      ask: "Field teams lose inspection entries whenever connectivity drops.",
      out: "Entries save to a local database immediately and sync safely once the connection returns.",
      meta1: "Local DB · Queue", meta2: "Offline-safe",
      subfields: {
        "Local-First DB": { ask: "Can the app open and edit records with no signal?", out: "We store records locally first so browsing and editing work without waiting on the network.", meta1: "SQLite", meta2: "Instant access" },
        "Background Sync": { ask: "We want uploads to continue after the user leaves the screen.", out: "We queue changes in the background and retry with clear status when connectivity returns.", meta1: "Background queue", meta2: "Automatic sync" },
        "Conflict Resolution": { ask: "Two devices edit the same record offline.", out: "We detect conflicting versions and apply explicit rules or ask the user before overwriting data.", meta1: "Version rules", meta2: "No silent loss" }
      }
    },
    "realtime-connected": {
      pill: "REAL-TIME",
      ask: "Customers expect live delivery or booking updates without refreshing.",
      out: "We stream events to the app and pair them with clear push notifications.",
      meta1: "Sockets · Push", meta2: "Live updates",
      subfields: {
        "Live Tracking": { ask: "We want customers to see status changes as they happen.", out: "We push location or workflow events into the screen through a lightweight live channel.", meta1: "Live events", meta2: "Current status" },
        "In-App Chat": { ask: "Users need to message support inside the app.", out: "We build threaded messaging with delivery states, typing feedback, and historical history.", meta1: "Messaging API", meta2: "In-app support" },
        "Push Alerts": { ask: "We need to reach users when the app is closed.", out: "We connect platform push services with preference-aware topics and clear notification copy.", meta1: "FCM · APNs", meta2: "Timely alerts" },
        "WebSockets": { ask: "Several users need the same dashboard to update together.", out: "We maintain authenticated socket channels that broadcast changes only to authorised clients.", meta1: "WebSockets", meta2: "Synchronised views" }
      }
    },
    "ai-mobile-features": {
      pill: "AI MOBILE",
      ask: "Can staff snap a photo or speak notes instead of typing long forms?",
      out: "We turn guided voice or image capture into structured entries with a quick review step.",
      meta1: "Vision · Voice", meta2: "Structured input",
      subfields: {
        "Voice & Vision": { ask: "Our field staff work with their hands full.", out: "We capture short voice notes or photos and extract structured fields for review before saving.", meta1: "Speech · Vision", meta2: "Hands-free capture" },
        "Smart Search": { ask: "Users cannot find the right item in a long catalog.", out: "We combine keywords, filters, and semantic matching so relevant results surface quickly.", meta1: "Indexed search", meta2: "Faster discovery" },
        "On-Device Models": { ask: "Some tasks must work without sending data off the phone.", out: "We run lightweight inference on-device for private, low-latency classification.", meta1: "On-device AI", meta2: "Private by default" }
      }
    },
    "modernization-release": {
      pill: "RELEASE OPS",
      ask: "Our older app crashes on newer OS releases and stalls during review.",
      out: "We update dependencies, refresh the UI, and prepare repeatable store builds.",
      meta1: "TestFlight · Play", meta2: "Store ready",
      subfields: {
        "UI Overhauls": { ask: "The interface feels dated compared with our web product.", out: "We refresh screens and navigation around a shared design system without breaking core flows.", meta1: "Design system", meta2: "Modern UX" },
        "Legacy Migrations": { ask: "Our app is stuck on an old framework.", out: "We move core flows to a supported stack in stages so users keep a working app throughout.", meta1: "Staged upgrade", meta2: "Continuity" },
        "App Store Launch": { ask: "We need our first iOS release approved cleanly.", out: "We prepare metadata, screenshots, privacy details, and TestFlight builds for review.", meta1: "App Store", meta2: "Review ready" },
        "Play Console": { ask: "We need a reliable Android release process.", out: "We configure signed builds, release tracks, and rollout checks in Play Console.", meta1: "Play Console", meta2: "Repeatable release" }
      }
    }
  },
  automation: {
    "workflow-orchestration": {
      pill: "WORKFLOWS",
      ask: "Our team copies the same form data into three tools every day.",
      out: "We connect the trigger to each destination with validation and a clear failure path.",
      meta1: "n8n · Make", meta2: "No manual steps",
      subfields: {
        "n8n": { ask: "We want workflows we can host and inspect ourselves.", out: "We build versioned n8n flows with typed nodes, error branches, and run history.", meta1: "Self-hosted n8n", meta2: "Inspectable" },
        "Make": { ask: "Our ops team wants to tweak scenarios visually.", out: "We structure Make scenarios with clear module names and guarded error routes.", meta1: "Make scenarios", meta2: "Ops-editable" },
        "Zapier": { ask: "We need a quick link between two existing SaaS tools.", out: "We configure Zapier automations with filters and formatting so only valid records pass through.", meta1: "Zapier", meta2: "Fast connection" },
        "Custom Workers": { ask: "No off-the-shelf tool handles our rules.", out: "We write small background workers with explicit inputs, retries, and logging.", meta1: "Background jobs", meta2: "Purpose-built" }
      }
    },
    "data-pipelines": {
      pill: "DATA SYNC",
      ask: "Leads and records drift out of sync across our CRM and spreadsheet.",
      out: "We define one canonical record and sync changes with deduplication and error alerts.",
      meta1: "APIs · Webhooks", meta2: "Single source",
      subfields: {
        "CRM & ERP Sync": { ask: "Sales and finance work from different customer records.", out: "We map fields between systems and keep updates consistent with conflict rules.", meta1: "CRM · ERP", meta2: "Aligned records" },
        "Webhooks": { ask: "We need updates the moment a form is submitted.", out: "We listen for signed webhook events and process them idempotently so retries never duplicate data.", meta1: "Signed webhooks", meta2: "Instant capture" },
        "Deduplication": { ask: "Three imported sheets contain the same contact many times.", out: "We normalise fields and merge duplicates using clear matching rules before loading records.", meta1: "Normalisation", meta2: "Clean lists" },
        "SQL Sync": { ask: "Our internal database and reporting views disagree.", out: "We schedule controlled SQL synchronisation with validation checks on every batch.", meta1: "SQL batches", meta2: "Consistent data" }
      }
    },
    "document-vision-ai": {
      pill: "DOCUMENT AI",
      ask: "Someone has to retype every vendor invoice into our tracker.",
      out: "We extract the fields, validate them against expected schemas, and route exceptions for review.",
      meta1: "OCR · Schema", meta2: "Review-ready",
      subfields: {
        "Invoice OCR": { ask: "Vendor PDFs and photos arrive in different layouts.", out: "We read invoice fields with OCR and map them into one consistent record structure.", meta1: "OCR extraction", meta2: "Uniform records" },
        "PDF Extraction": { ask: "We need tables and clauses pulled out of long reports.", out: "We parse document structure to extract tables and sections with source locations.", meta1: "PDF parsing", meta2: "Structured output" },
        "Form Parsing": { ask: "Paper-style forms still arrive as scans.", out: "We capture handwritten or printed fields and flag unclear values for a quick human check.", meta1: "Field capture", meta2: "Exception review" },
        "Schema Validation": { ask: "We cannot let malformed data reach production.", out: "We validate every extracted field against a defined schema before writing to the destination.", meta1: "Schema checks", meta2: "Guarded writes" }
      }
    },
    "sales-marketing-ops": {
      pill: "SALES OPS",
      ask: "New website inquiries wait hours before anyone follows up.",
      out: "We score the inquiry, route it to the right owner, and send an immediate acknowledgement.",
      meta1: "CRM · Messaging", meta2: "Fast response",
      subfields: {
        "Lead Enrichment": { ask: "Forms only give us a name and work email.", out: "We append public firmographic fields to each lead so routing has useful context.", meta1: "Enrichment API", meta2: "Better routing" },
        "Speed-to-Lead": { ask: "We want to reply while the visitor is still interested.", out: "A trigger sends a tailored first response and notifies the assigned owner immediately.", meta1: "Instant trigger", meta2: "Prompt contact" },
        "Content Repurposing": { ask: "One article could become several channel updates.", out: "We generate channel-ready drafts from approved source content for review before publishing.", meta1: "Content pipeline", meta2: "Review-first" },
        "SEO Audits": { ask: "We want a plain list of pages that need technical fixes.", out: "We check metadata, links, and indexability and produce a prioritised fix list.", meta1: "Crawl checks", meta2: "Clear priorities" }
      }
    },
    "reporting-alerting": {
      pill: "REPORTING",
      ask: "We build the same weekly status deck by hand every Monday.",
      out: "We pull live metrics into a scheduled brief and flag unusual changes automatically.",
      meta1: "Scheduled digest", meta2: "Always current",
      subfields: {
        "Scheduled Digests": { ask: "Leaders want a short summary without logging into tools.", out: "We assemble key metrics into a timed email or Slack brief from live sources.", meta1: "Email · Slack", meta2: "Automatic brief" },
        "Anomaly Flags": { ask: "We only notice a broken pipeline when someone complains.", out: "We compare each run against expected ranges and alert the owner when values drift.", meta1: "Threshold rules", meta2: "Early warning" },
        "Slack / Email Alerts": { ask: "We need the right person notified when a step fails.", out: "We route alerts by workflow and severity with direct links to the failing run.", meta1: "Routed alerts", meta2: "Clear ownership" }
      }
    },
    "reliability-governance": {
      pill: "GOVERNANCE",
      ask: "A temporary API outage once caused duplicate entries.",
      out: "We add retries with backoff, dead-letter queues, and audit logs around every critical step.",
      meta1: "Retries · Audit", meta2: "Dependable runs",
      subfields: {
        "Retries & Backoff": { ask: "Rate limits interrupt our nightly sync.", out: "We retry failed calls with increasing delays and preserve order where it matters.", meta1: "Backoff policy", meta2: "Gentle recovery" },
        "Dead-Letter Queues": { ask: "One bad record should not stop the whole batch.", out: "We isolate failing items in a review queue while healthy records continue processing.", meta1: "Isolated failures", meta2: "No blocked batches" },
        "Audit Logs": { ask: "We need to know what changed and who approved it.", out: "We record timestamps, inputs, and outcomes for every automated action.", meta1: "Run history", meta2: "Traceable" },
        "Human Approvals": { ask: "High-value actions need a person to confirm first.", out: "We pause the workflow at defined checkpoints and proceed only after explicit approval.", meta1: "Approval gates", meta2: "Human control" }
      }
    }
  },
  agents: {
    "multi-agent-arch": {
      pill: "MULTI-AGENT",
      ask: "One prompt is doing research, drafting, and checking all at once.",
      out: "We split the work into specialised agents with a clear handoff and a final verification step.",
      meta1: "LangGraph · CrewAI", meta2: "Structured work",
      subfields: {
        "Orchestrator-Worker": { ask: "We need one coordinator to assign focused tasks.", out: "An orchestrator breaks the request into steps and delegates each to a worker with a narrow role.", meta1: "Coordinator pattern", meta2: "Clear ownership" },
        "Hierarchical": { ask: "Different teams need different levels of authority.", out: "We define supervisor agents that delegate and review before passing results upward.", meta1: "Supervisor chain", meta2: "Reviewed output" },
        "Parallel Fan-Out": { ask: "Independent research is slowing the whole task down.", out: "We run separate research branches in parallel and merge their findings into one answer.", meta1: "Parallel branches", meta2: "Faster synthesis" },
        "CrewAI / LangGraph": { ask: "We want a durable workflow, not a single fragile prompt.", out: "We model explicit states and transitions so each step is observable and recoverable.", meta1: "State graphs", meta2: "Recoverable" }
      }
    },
    "conversational-agents": {
      pill: "CONVERSATIONAL",
      ask: "Our team answers the same WhatsApp questions every day.",
      out: "The agent replies from approved information and hands complex chats to a person with full context.",
      meta1: "WhatsApp · Web Chat", meta2: "Clean handoff",
      subfields: {
        "WhatsApp AI": { ask: "Can you confirm the delivery status of our latest order?", out: "The agent checks your live order data, replies with current status, and passes special requests to support.", meta1: "WhatsApp · Order data", meta2: "Live answers" },
        "Web Chat Concierge": { ask: "Can visitors get grounded answers on our site?", out: "We add a chat panel backed by your published pages with clear source references.", meta1: "Site content", meta2: "Grounded replies" },
        "Multilingual": { ask: "Customers write in more than one language.", out: "The agent detects the message language and responds in kind using the same approved knowledge base.", meta1: "Language detection", meta2: "Consistent tone" },
        "Human Handoff": { ask: "We do not want the agent guessing on edge cases.", out: "Escalation rules pass the full transcript and summary to the right teammate before they reply.", meta1: "Escalation rules", meta2: "In control" }
      }
    },
    "voice-ai-agents": {
      pill: "VOICE AI",
      ask: "Missed calls after hours go unanswered.",
      out: "The voice agent answers, captures the caller's details, and routes urgent requests immediately.",
      meta1: "STT · LLM · TTS", meta2: "Call continuity",
      subfields: {
        "STT–LLM–TTS": { ask: "Can a caller have a natural spoken conversation?", out: "Speech is transcribed, reasoned over, and spoken back with short, clear turns.", meta1: "Speech pipeline", meta2: "Natural flow" },
        "Inbound Reception": { ask: "We need basic questions answered when the front desk is busy.", out: "The agent confirms hours, services, and location, then books or logs the call.", meta1: "Inbound calls", meta2: "Always reachable" },
        "Call Routing": { ask: "Urgent calls should reach a real person right away.", out: "Intent detection sends priority calls to the right queue with a call summary attached.", meta1: "Intent routing", meta2: "Priority handled" },
        "Outbound Reminders": { ask: "Patients forget appointments and call back to reschedule.", out: "The agent places confirmation calls and updates the calendar when the caller chooses a new slot.", meta1: "Calendar sync", meta2: "Fewer no-shows" }
      }
    },
    "rag-knowledge-agents": {
      pill: "KNOWLEDGE",
      ask: "Our team cannot find answers buried across Notion, Drive, and PDFs.",
      out: "We index approved documents for semantic lookup and return answers with citations.",
      meta1: "Embeddings · Vector DB", meta2: "Cited answers",
      subfields: {
        "Semantic Search": { ask: "People search using different words than our document titles.", out: "We match meaning rather than exact keywords so relevant passages surface reliably.", meta1: "Embeddings", meta2: "Meaningful matches" },
        "Cited Q&A": { ask: "We need to verify where an answer came from.", out: "Each reply links to the source passage so teammates can check it directly.", meta1: "Source citations", meta2: "Verifiable" },
        "Drive / Notion / PDF": { ask: "Our knowledge lives in several tools.", out: "We sync approved spaces and documents into one index with consistent access controls.", meta1: "Connector sync", meta2: "Unified index" },
        "Policy Lookup": { ask: "Support needs exact policy wording before responding.", out: "The agent retrieves the current policy clause and quotes it instead of paraphrasing rules.", meta1: "Policy index", meta2: "Exact wording" }
      }
    },
    "tool-use-agents": {
      pill: "ACTION AGENTS",
      ask: "We want an agent that actually updates records, not just drafts text.",
      out: "We give it scoped tools with permissions and confirm high-impact actions before execution.",
      meta1: "API · MCP", meta2: "Scoped actions",
      subfields: {
        "API / MCP Servers": { ask: "The agent needs to read and update our internal systems.", out: "We expose narrow, authenticated tools through APIs or MCP with explicit input validation.", meta1: "MCP · REST APIs", meta2: "Scoped access" },
        "Browser / Computer Use": { ask: "One legacy portal has no API.", out: "We automate the portal through a controlled browser session with bounded steps and logging.", meta1: "Browser automation", meta2: "Legacy support" },
        "CRM & Calendar": { ask: "Qualified leads should become booked meetings.", out: "The agent updates the CRM, proposes available times, and confirms the calendar invite.", meta1: "CRM · Calendar", meta2: "Booked meetings" },
        "Code Execution": { ask: "We need reliable calculations or data transformations.", out: "Deterministic code handles the computation while the agent manages context and review.", meta1: "Sandboxed code", meta2: "Deterministic" }
      }
    },
    "agent-memory-guardrails": {
      pill: "GUARDRAILS",
      ask: "We need the agent to stay consistent across a long conversation.",
      out: "We manage short-term context, durable memory, and evaluation checks around each run.",
      meta1: "Memory · Evals", meta2: "Controlled behaviour",
      subfields: {
        "Episodic Memory": { ask: "The agent should remember earlier decisions in the same case.", out: "We store relevant case context between turns without carrying unnecessary conversation history.", meta1: "Case memory", meta2: "Continuity" },
        "ReAct & Plan-Execute": { ask: "Multi-step tasks need visible reasoning and safe execution.", out: "The agent outlines a plan, acts one step at a time, and checks each observation before continuing.", meta1: "Plan · Act", meta2: "Traceable steps" },
        "Reflexion Loops": { ask: "We want the agent to catch its own mistakes before replying.", out: "A review pass checks the draft against the source and constraints and revises when needed.", meta1: "Self-review", meta2: "Higher accuracy" },
        "Eval & Governance": { ask: "We need confidence before letting an agent run unsupervised.", out: "We test representative cases, set guardrails, and monitor live runs for drift.", meta1: "Evals · Monitoring", meta2: "Measured rollout" }
      }
    }
  }
};

/*
 * Associated tools, engineering principles, and methodologies shown in the
 * rounded gradient-edge suggestion badge on each capability sub-field pill.
 */
window.JONGO_CAPABILITY_STACK = {
  "React & Next.js": ["React Server Components", "App Router", "TypeScript", "SOLID"],
  "SaaS Platforms": ["Multi-tenancy", "RBAC", "12-Factor App", "Stripe Billing"],
  "Client Portals": ["OAuth2 / SSO", "Role Scoping", "Audit Logs", "SDLC"],
  "API Backends": ["OpenAPI", "Idempotency Keys", "REST / GraphQL", "Rate Limiting"],
  "Elementor": ["Global Widgets", "Design Tokens", "Container Layouts"],
  "Oxygen Builder": ["Dynamic Data", "Conditional Logic", "Clean Markup"],
  "Beaver Builder": ["Modular Rows", "Theme Builder", "Reusable Templates"],
  "Gutenberg": ["Block Patterns", "ACF", "Block Tokens", "WPGraphQL"],
  "Shopify": ["Liquid", "Shopify CLI", "Checkout Extensibility", "Webhooks"],
  "WooCommerce": ["HPOS", "Woo REST API", "Payment Gateways", "Stock Sync"],
  "BigCommerce": ["Stencil", "Storefront GraphQL", "Catalog Rules"],
  "Headless Stores": ["Storefront API", "Edge Caching", "ISR", "Webhooks"],
  "Webflow": ["CMS Collections", "Symbols", "Client-First"],
  "Wix": ["Velo", "Repeater", "Global Styles"],
  "Duda": ["Dynamic Pages", "Client Manager", "Site Templates"],
  "Framer": ["Variants", "CMS", "Responsive Breakpoints"],
  "Figma to Code": ["Design Tokens", "Auto Layout", "Component Mapping"],
  "Vibe-Coded to WP": ["Code Review", "Refactoring", "Gutenberg Blocks", "PHP Standards"],
  "LMS & Booking Portals": ["LTI / SCORM", "Calendar API", "Enrollment Workflow"],
  "Core Web Vitals": ["LCP", "CLS", "INP", "Critical CSS"],
  "Migrations": ["301 Redirect Map", "Staged Cutover", "Crawl Verification"],
  "Security Hardening": ["OWASP Top 10", "WAF", "MFA", "Versioned Backups"],
  "Maintenance": ["CI Checks", "Uptime Monitoring", "Dependency Audits"],
  "Flutter": ["Widget Tree", "Riverpod", "GoRouter", "Impeller"],
  "React Native": ["Expo", "Metro", "Native Modules", "Reanimated"],
  "Expo": ["EAS Build", "Expo Router", "OTA Updates", "Dev Client"],
  "Shared Codebases": ["Monorepo", "Turborepo", "Shared Contracts", "Clean Architecture"],
  "iOS (Swift)": ["SwiftUI", "Combine", "Swift Concurrency", "Human Interface Guidelines"],
  "Android (Kotlin)": ["Kotlin Coroutines", "Jetpack Compose", "WorkManager", "Material 3"],
  "Device APIs": ["CameraX / AVFoundation", "Biometrics", "Keychain / Keystore"],
  "Widgets": ["WidgetKit", "App Intents", "Glance", "Shared Data Layer"],
  "Local-First DB": ["SQLite", "Dragons / WatermelonDB", "Optimistic UI"],
  "Background Sync": ["Retry Queue", "WorkManager", "BGTaskScheduler", "Outbox Pattern"],
  "Conflict Resolution": ["Vector Clocks", "Last-Write-Wins Rules", "Version Vectors"],
  "Live Tracking": ["WebSockets", "Geofencing", "Event Streams"],
  "In-App Chat": ["Message Queues", "Delivery Receipts", "WebSockets"],
  "Push Alerts": ["FCM", "APNs", "Topic Subscriptions", "Preference Guards"],
  "WebSockets": ["Authenticated Channels", "Reconnect Backoff", "Event Replay"],
  "Voice & Vision": ["Speech-to-Text", "Vision API", "Structured Extraction"],
  "Smart Search": ["Embeddings", "Fuzzy Matching", "Faceted Filters"],
  "On-Device Models": ["Core ML", "TensorFlow Lite", "Quantisation"],
  "UI Overhauls": ["Design System", "Component Audit", "Accessibility"],
  "Legacy Migrations": ["Strangler Pattern", "Feature Flags", "Phased Rollout"],
  "App Store Launch": ["TestFlight", "App Review Guidelines", "Privacy Labels"],
  "Play Console": ["Signed AAB", "Release Tracks", "Staged Rollout"],
  "n8n": ["Self-Hosted Workers", "Versioned Flows", "Error Branches"],
  "Make": ["Scenarios", "Module Guardrails", "Error Routes"],
  "Zapier": ["Filters", "Formatters", "Idempotent Actions"],
  "Custom Workers": ["Queue Workers", "Cron / Scheduled Jobs", "Structured Logging"],
  "CRM & ERP Sync": ["Field Mapping", "Conflict Rules", "HubSpot / Zoho APIs"],
  "Webhooks": ["HMAC Signatures", "Idempotency Keys", "Replay Protection"],
  "Deduplication": ["Normalisation", "Fuzzy Matching", "Canonical Records"],
  "SQL Sync": ["Transactional Outbox", "Change Data Capture", "Batch Validation"],
  "Invoice OCR": ["OCR Pipeline", "Line-Item Parsing", "Confidence Thresholds"],
  "PDF Extraction": ["Layout Parsing", "Table Detection", "Source Anchors"],
  "Form Parsing": ["Field Detection", "Exception Review", "Schema Mapping"],
  "Schema Validation": ["JSON Schema", "Type Guards", "Guarded Writes"],
  "Lead Enrichment": ["Public Firmographics", "Field Normalisation", "CRM Mapping"],
  "Speed-to-Lead": ["Instant Triggers", "Routing Rules", "Tailored Acks"],
  "Content Repurposing": ["Approved Sources", "Channel Templates", "Review Gates"],
  "SEO Audits": ["Crawl Analysis", "Metadata Checks", "Indexability"],
  "Scheduled Digests": ["Cron Schedules", "Live Metric Queries", "Email / Slack"],
  "Anomaly Flags": ["Baseline Ranges", "Threshold Rules", "Owner Routing"],
  "Slack / Email Alerts": ["Severity Routing", "Run Links", "Escalation Paths"],
  "Retries & Backoff": ["Exponential Backoff", "Jitter", "Circuit Breakers"],
  "Dead-Letter Queues": ["Isolated Failures", "Replay Tools", "Review Queues"],
  "Audit Logs": ["Immutable Events", "Timestamps", "Actor Attribution"],
  "Human Approvals": ["Approval Gates", "Timeouts", "Context Summaries"],
  "Orchestrator-Worker": ["Task Decomposition", "Role Boundaries", "State Handoff"],
  "Hierarchical": ["Supervisor Pattern", "Delegation Rules", "Review Checkpoints"],
  "Parallel Fan-Out": ["Concurrent Branches", "Result Merging", "Dedup"],
  "CrewAI / LangGraph": ["State Graphs", "Durable Checkpoints", "Tool Boundaries"],
  "WhatsApp AI": ["WhatsApp Cloud API", "Order Lookup", "Human Handoff"],
  "Web Chat Concierge": ["Source Citations", "Context Window", "Fallback Rules"],
  "Multilingual": ["Language Detection", "Approved KB", "Tone Consistency"],
  "Human Handoff": ["Escalation Rules", "Transcript Summary", "Owner Routing"],
  "STT–LLM–TTS": ["Speech Pipeline", "Turn-Taking", "Latency Budgets"],
  "Inbound Reception": ["Intent Detection", "Calendar Sync", "Call Logging"],
  "Call Routing": ["Priority Queues", "Context Transfer", "Fallback Paths"],
  "Outbound Reminders": ["Calendar API", "Confirmation Loops", "Reschedule Flow"],
  "Semantic Search": ["Embeddings", "Vector DB", "Hybrid Retrieval"],
  "Cited Q&A": ["Source Anchors", "Grounding Checks", "Abstention Rules"],
  "Drive / Notion / PDF": ["Connector Sync", "Access Controls", "Incremental Indexing"],
  "Policy Lookup": ["Versioned Policies", "Exact Clause Retrieval", "Citations"],
  "API / MCP Servers": ["MCP", "Scoped Tokens", "Input Validation"],
  "Browser / Computer Use": ["Bounded Steps", "Session Logging", "DOM Guardrails"],
  "CRM & Calendar": ["OAuth2", "Webhook Callbacks", "Confirmation States"],
  "Code Execution": ["Sandboxed Runtime", "Deterministic Libraries", "Output Checks"],
  "Episodic Memory": ["Case Context", "Memory Pruning", "Retrieval Windows"],
  "ReAct & Plan-Execute": ["Plan-Act-Observe", "Step Budgets", "Traceability"],
  "Reflexion Loops": ["Self-Review", "Constraint Checks", "Revision Passes"],
  "Eval & Governance": ["Golden Datasets", "Guardrails", "Drift Monitoring"]
};
