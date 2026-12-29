/* Exact JONGO capability data: 4 core disciplines, 24 parent solutions, 83 sub-fields. */
window.JONGO_CAPABILITIES = {
  web: {
    num: '01',
    title: 'Web Development',
    accent: '#31d795',
    accentInk: 'var(--acc-web-ink)',
    tagline: 'Custom web apps, WordPress, e-commerce, visual builders, AI-assisted builds, and ongoing care.',
    heroHeadline: 'Web platforms built for speed, clarity, and scale.',
    heroLead: 'From custom SaaS products and Shopify storefronts to editable WordPress and Webflow sites, we deliver maintainable code your team controls.',
    deliverables: [
      'Responsive UI tested across desktop, tablet, and mobile viewports.',
      'Clean CMS editing blocks or modular component architecture.',
      'Performance tuning, redirects, and Core Web Vitals checks.',
      'Full repository access and concise handover documentation.'
    ],
    standards: [
      { title: 'Architecture first', desc: 'Data models, CMS structure, and routes are mapped clearly before interface work starts.' },
      { title: 'Built for editors', desc: 'Marketing and ops teams update pages smoothly without risking broken layouts.' },
      { title: 'Safe migrations', desc: 'URL redirects, metadata, and staged QA protect search equity through launch.' }
    ],
    solutions: [
      {
        id: 'custom-web-apps',
        tag: '01 · ENGINEERING',
        title: 'Custom Web Applications',
        desc: 'Tailored SaaS apps, client portals, and internal dashboards engineered to scale.',
        subfields: ['React & Next.js', 'SaaS Platforms', 'Client Portals', 'API Backends'],
        ask: 'We need a multi-role portal syncing live customer and billing data.',
        out: 'Structured web app with auth, REST/GraphQL APIs, and responsive UI.',
        stack: 'React · Next.js · Postgres'
      },
      {
        id: 'wordpress-dev',
        tag: '02 · WORDPRESS',
        title: 'WordPress Development',
        desc: 'Custom themes, plugins, and modular builder setups built for everyday editing.',
        subfields: ['Elementor', 'Oxygen Builder', 'Beaver Builder', 'Gutenberg'],
        ask: 'Can our team publish campaign pages without waiting on a developer?',
        out: 'Reusable design tokens and clean Gutenberg or Elementor section blocks.',
        stack: 'Elementor · Gutenberg · PHP'
      },
      {
        id: 'ecommerce-solutions',
        tag: '03 · E-COMMERCE',
        title: 'E-Commerce Solutions',
        desc: 'Fast online storefronts tailored for clear product discovery and reliable checkout.',
        subfields: ['Shopify', 'WooCommerce', 'BigCommerce', 'Headless Stores'],
        ask: 'Mobile shoppers abandon slow product and cart pages.',
        out: 'Lean storefront theme, optimized media, and reliable payment/inventory sync.',
        stack: 'Shopify · WooCommerce'
      },
      {
        id: 'website-builders',
        tag: '04 · BUILDERS & CMS',
        title: 'Website Builders & CMS',
        desc: 'Design-forward marketing sites implemented cleanly on modern visual platforms.',
        subfields: ['Webflow', 'Wix', 'Duda', 'Framer'],
        ask: 'We want a sharp marketing site our designers can iterate on weekly.',
        out: 'Responsive Webflow or Framer CMS wired with reusable page sections.',
        stack: 'Webflow · Framer · Duda'
      },
      {
        id: 'ai-powered-web',
        tag: '05 · AI-POWERED',
        title: 'AI-Powered Development',
        desc: 'Turn Figma designs and early prototypes into production-ready websites and portals.',
        subfields: ['Figma to Code', 'Vibe-Coded to WP', 'LMS & Booking Portals'],
        ask: 'We prototyped a site quickly and need it hardened for production.',
        out: 'Refactored responsive build with clean CMS structure and fast load times.',
        stack: 'Figma · AI workflows · LMS'
      },
      {
        id: 'hosting-speed-care',
        tag: '06 · HOSTING & CARE',
        title: 'Hosting, Speed & Care',
        desc: 'Ongoing maintenance, Core Web Vitals optimization, security hardening, and migrations.',
        subfields: ['Core Web Vitals', 'Migrations', 'Security Hardening', 'Maintenance'],
        ask: 'We are moving hosts and cannot risk broken links or downtime.',
        out: 'Complete redirect map, tuned caching, security checks, and clean cutover.',
        stack: 'CDN · Backups · SEO checks'
      }
    ],
    tech: [
      { label: 'Custom Apps', cycle: ['React', 'Next.js', 'Node · Postgres'] },
      { label: 'WordPress', cycle: ['Elementor', 'Oxygen', 'Gutenberg'] },
      { label: 'E-Commerce', cycle: ['Shopify', 'WooCommerce', 'BigCommerce'] },
      { label: 'Builders', cycle: ['Webflow', 'Framer', 'Duda · Wix'] },
      { label: 'Ops & Speed', cycle: ['Core Web Vitals', 'Migrations', 'Security'] }
    ],
    industries: [
      { title: 'Healthcare', desc: 'Clinic sites, booking portals, and clear patient intake experiences.' },
      { title: 'Education & LMS', desc: 'Course portals, student dashboards, and accessible school websites.' },
      { title: 'Retail & D2C', desc: 'Fast catalogs, smooth carts, and dependable inventory sync.' },
      { title: 'B2B & SaaS', desc: 'Sharp marketing sites paired with scalable logged-in web apps.' }
    ],
    faqs: [
      { q: 'How should we decide between custom code, Webflow, and WordPress?', a: 'Choose custom code when you need unique workflows or logged-in apps, and choose Webflow or WordPress when speed of content editing matters most.' },
      { q: 'Do we keep full ownership of the codebase and hosting?', a: 'Yes—everything is built inside your own repositories, domain, and cloud or CMS accounts.' },
      { q: 'Can you redesign our existing site without hurting search visibility?', a: 'Yes—we map old URLs to new routes, preserve core metadata, and verify redirects before switching DNS.' },
      { q: 'What happens after launch?', a: 'We hand over concise documentation and can stay on for updates, speed checks, and incremental feature work.' }
    ]
  },
  mobile: {
    num: '02',
    title: 'Mobile Applications',
    accent: '#00ccfe',
    accentInk: 'var(--acc-mobile-ink)',
    tagline: 'Cross-platform, native, offline-first, real-time, AI-enabled features, and store release engineering.',
    heroHeadline: 'Mobile apps engineered for everyday reliability.',
    heroLead: 'We build fluid iOS and Android applications that respond instantly, tolerate weak networks, and connect cleanly to your backend systems.',
    deliverables: [
      'Consistent iOS and Android builds from a maintainable codebase.',
      'Offline-safe local storage and reliable background sync.',
      'Integrated push alerts, authentication, and crash reporting.',
      'Prepared App Store and Google Play release pipelines.'
    ],
    standards: [
      { title: 'Native feel', desc: 'Navigation patterns, gestures, and typography respect each platform’s expectations.' },
      { title: 'Resilient by default', desc: 'Local queues, loading states, and retry logic handle spotty mobile networks gracefully.' },
      { title: 'Release discipline', desc: 'Automated test builds and store checklists remove last-minute launch surprises.' }
    ],
    solutions: [
      {
        id: 'cross-platform',
        tag: '01 · CROSS-PLATFORM',
        title: 'Cross-Platform Development',
        desc: 'Ship iOS and Android apps together from one clean, maintainable codebase.',
        subfields: ['Flutter', 'React Native', 'Expo', 'Shared Codebases'],
        ask: 'We need iPhone and Android features shipping on the same timeline.',
        out: 'Unified codebase with smooth navigation, shared logic, and native feel.',
        stack: 'Flutter · React Native'
      },
      {
        id: 'native-engineering',
        tag: '02 · NATIVE',
        title: 'Native App Engineering',
        desc: 'Access deep platform APIs when hardware performance or widgets matter most.',
        subfields: ['iOS (Swift)', 'Android (Kotlin)', 'Device APIs', 'Widgets'],
        ask: 'Our workflow depends on home-screen widgets and reliable camera capture.',
        out: 'Clean native modules bridged cleanly into your main application.',
        stack: 'Swift · Kotlin · APIs'
      },
      {
        id: 'offline-sync',
        tag: '03 · ARCHITECTURE',
        title: 'Offline & Sync Architecture',
        desc: 'Keep forms, catalogs, and checklists working smoothly when signal drops.',
        subfields: ['Local-First DB', 'Background Sync', 'Conflict Resolution'],
        ask: 'Field teams lose inspection entries whenever connectivity drops.',
        out: 'Local queue saves immediately and syncs safely once back online.',
        stack: 'SQLite · Retry queues'
      },
      {
        id: 'realtime-connected',
        tag: '04 · REAL-TIME',
        title: 'Real-Time & Connected Apps',
        desc: 'Stream live status, notifications, and messaging across users and teams.',
        subfields: ['Live Tracking', 'In-App Chat', 'Push Alerts', 'WebSockets'],
        ask: 'Customers expect live delivery or booking updates without refreshing.',
        out: 'Event-driven socket updates paired with clear push notifications.',
        stack: 'WebSockets · FCM · APNs'
      },
      {
        id: 'ai-mobile-features',
        tag: '05 · AI MOBILE',
        title: 'AI-Powered Mobile Features',
        desc: 'Integrate voice, vision, and smart search cleanly inside everyday mobile flows.',
        subfields: ['Voice & Vision', 'Smart Search', 'On-Device Models'],
        ask: 'Can staff snap a photo or speak notes instead of typing long forms?',
        out: 'Guided capture flow that turns voice or images into structured entries.',
        stack: 'Vision · Voice · Search'
      },
      {
        id: 'modernization-release',
        tag: '06 · RELEASE OPS',
        title: 'App Modernization & Release',
        desc: 'Upgrade legacy apps smoothly and manage App Store and Play Store readiness.',
        subfields: ['UI Overhauls', 'Legacy Migrations', 'App Store Launch', 'Play Console'],
        ask: 'Our older app crashes on newer OS releases and stalls during review.',
        out: 'Updated dependencies, refreshed UI, and repeatable TestFlight/Play builds.',
        stack: 'CI/CD · Store readiness'
      }
    ],
    tech: [
      { label: 'Cross-Platform', cycle: ['Flutter', 'React Native', 'Expo'] },
      { label: 'Native', cycle: ['Swift', 'Kotlin', 'Widgets'] },
      { label: 'Offline Sync', cycle: ['SQLite', 'Queued Sync', 'Conflicts'] },
      { label: 'Real-Time', cycle: ['WebSockets', 'Push Alerts', 'Chat'] },
      { label: 'Release Ops', cycle: ['TestFlight', 'Play Console', 'CI Builds'] }
    ],
    industries: [
      { title: 'Healthcare', desc: 'Tele-visit apps, appointment reminders, and calm patient updates.' },
      { title: 'Education & LMS', desc: 'Mobile learning companions, quizzes, and instant class alerts.' },
      { title: 'Retail & D2C', desc: 'One-tap reorders, order tracking, and mobile loyalty wallets.' },
      { title: 'B2B & SaaS', desc: 'On-the-go approvals, field checklists, and offline job capture.' }
    ],
    faqs: [
      { q: 'Should we build with Flutter, React Native, or fully native code?', a: 'Cross-platform works well for most product launches, while native modules are added whenever specific OS hardware features require them.' },
      { q: 'Can you connect the app to our existing website or backend?', a: 'Yes—we integrate directly with your existing REST/GraphQL APIs, authentication, and payment providers.' },
      { q: 'Do you help with App Store and Google Play submissions?', a: 'Yes—we prepare release builds, compliance checklists, and store metadata so reviews proceed smoothly.' },
      { q: 'How do updates work after the first release?', a: 'Clean CI builds and modular screens let us ship bug fixes and new features incrementally without full rewrites.' }
    ]
  },
  automation: {
    num: '03',
    title: 'AI Automation',
    accent: '#ff8701',
    accentInk: 'var(--acc-automation-ink)',
    tagline: 'Workflow orchestration, deterministic pipelines, document AI, growth ops, reporting, and governance.',
    heroHeadline: 'Reliable workflows built to outlast quick zaps.',
    heroLead: 'We pair predictable API logic with bounded AI steps so your operations run quietly with schema checks, retries, and clear ownership.',
    deliverables: [
      'Workflows hosted inside your own company-owned accounts.',
      'Structured input validation and deduplication before every write.',
      'Retry policies, error alerts, and human approval checkpoints.',
      'Clear runbooks showing triggers, outputs, and failure handling.'
    ],
    standards: [
      { title: 'Deterministic backbone', desc: 'Exact routing, matching, and record updates stay rule-based and testable.' },
      { title: 'Bounded AI steps', desc: 'Language models parse messy text into validated schemas with exception paths.' },
      { title: 'Visible operations', desc: 'Structured logs and alerts surface issues immediately instead of failing silently.' }
    ],
    solutions: [
      {
        id: 'workflow-orchestration',
        tag: '01 · ORCHESTRATION',
        title: 'Workflow Orchestration',
        desc: 'Connect your software stack using the right engine for volume and maintainability.',
        subfields: ['n8n', 'Make', 'Zapier', 'Custom Workers'],
        ask: 'We outgrew fragile point-to-point zaps scattered across team accounts.',
        out: 'Unified workflow inside your workspace with documented logic and run logs.',
        stack: 'n8n · Make · Workers'
      },
      {
        id: 'data-pipelines',
        tag: '02 · PIPELINES',
        title: 'Deterministic Data Pipelines',
        desc: 'Keep CRMs, ERPs, and databases cleanly synchronized without duplicate records.',
        subfields: ['CRM & ERP Sync', 'Webhooks', 'Deduplication', 'SQL Sync'],
        ask: 'Sales, ops, and billing hold conflicting versions of customer data.',
        out: 'Idempotent webhook sync that validates fields before writing updates.',
        stack: 'Webhooks · SQL · APIs'
      },
      {
        id: 'document-vision-ai',
        tag: '03 · DOCUMENT AI',
        title: 'Document & Vision AI',
        desc: 'Convert vendor PDFs, forms, and receipts into verified structured records.',
        subfields: ['Invoice OCR', 'PDF Extraction', 'Form Parsing', 'Schema Validation'],
        ask: 'Staff manually copy line items from vendor PDFs into spreadsheets.',
        out: 'OCR extraction checks totals and routes exceptions straight to review.',
        stack: 'OCR · Validation · ERP'
      },
      {
        id: 'sales-marketing-ops',
        tag: '04 · GROWTH OPS',
        title: 'Sales & Marketing Ops',
        desc: 'Streamline lead enrichment, instant follow-up, and content repurposing.',
        subfields: ['Lead Enrichment', 'Speed-to-Lead', 'Content Repurposing', 'SEO Audits'],
        ask: 'Inbound inquiries wait hours while marketing repurposes content by hand.',
        out: 'Instant enrichment, routed alerts, and ready-to-edit draft assets.',
        stack: 'CRM · Slack · CMS'
      },
      {
        id: 'reporting-alerting',
        tag: '05 · ANALYTICS',
        title: 'Reporting & Alerting',
        desc: 'Send scheduled KPI digests and anomaly flags before small issues grow.',
        subfields: ['Scheduled Digests', 'Anomaly Flags', 'Slack / Email Alerts'],
        ask: 'We only spot campaign drops or error spikes during monthly reviews.',
        out: 'Automated daily summaries ping Slack whenever baselines shift sharply.',
        stack: 'SQL · Slack · Email'
      },
      {
        id: 'reliability-governance',
        tag: '06 · GOVERNANCE',
        title: 'Reliability & Governance',
        desc: 'Operational safeguards that keep every workflow observable and dependable.',
        subfields: ['Retries & Backoff', 'Dead-Letter Queues', 'Audit Logs', 'Human Approvals'],
        ask: 'What happens if an upstream API times out or sends malformed data?',
        out: 'Automatic backoff retries, fallback queues, and approval gates.',
        stack: 'Observability · Approvals'
      }
    ],
    tech: [
      { label: 'Engines', cycle: ['n8n', 'Make', 'Zapier · Workers'] },
      { label: 'Pipelines', cycle: ['Webhooks', 'CRM Sync', 'SQL'] },
      { label: 'Document AI', cycle: ['Invoice OCR', 'PDF Parse', 'Schemas'] },
      { label: 'Growth Ops', cycle: ['Enrichment', 'Speed-to-Lead', 'SEO'] },
      { label: 'Reliability', cycle: ['Retries', 'Audit Logs', 'Approvals'] }
    ],
    industries: [
      { title: 'Healthcare', desc: 'Intake routing, follow-up nudges, and billing prep workflows.' },
      { title: 'Education & LMS', desc: 'Admission inquiry sorting, fee reminders, and attendance digests.' },
      { title: 'Retail & D2C', desc: 'Low-stock alerts, order sync, and supplier purchase drafts.' },
      { title: 'B2B & SaaS', desc: 'Lead enrichment, onboarding checklists, and renewal reminders.' }
    ],
    faqs: [
      { q: 'How do you choose between n8n, Make, Zapier, and custom code?', a: 'We match the tool to your volume, hosting requirements, branching complexity, and who will maintain it day to day.' },
      { q: 'Will sensitive records be modified automatically without oversight?', a: 'Actions affecting money, external customers, or key records include schema checks and optional human approval gates.' },
      { q: 'Can you audit and stabilize automations we already built?', a: 'Yes—we refactor brittle chains into documented flows with deduplication, retries, and centralized credentials.' },
      { q: 'Where do the workflows live?', a: 'Every workflow runs inside your organization’s own cloud or automation accounts, never on a personal login.' }
    ]
  },
  agents: {
    num: '04',
    title: 'AI Agents',
    accent: '#fe9e17',
    accentInk: 'var(--acc-agents-ink)',
    tagline: 'Multi-agent architectures, conversational & voice agents, RAG knowledge, tool-use/MCP, and guardrails.',
    heroHeadline: 'Governed AI agents built for real business tools.',
    heroLead: 'We engineer agents that reason over grounded knowledge, execute scoped API or MCP actions, and escalate cleanly to your team when needed.',
    deliverables: [
      'Right-sized single or multi-agent design matched to task complexity.',
      'Cited RAG retrieval connected to approved docs and knowledge bases.',
      'Scoped API/MCP tool permissions with approval gates on risky actions.',
      'Loop breakers, evaluation checks, and clear human handoff flows.'
    ],
    standards: [
      { title: 'Simple before multi-agent', desc: 'We start with single-agent or deterministic flows and introduce multi-agent teams only when parallelism helps.' },
      { title: 'Grounded responses', desc: 'Retrieval and citations anchor factual answers inside your actual policies, catalogs, and SOPs.' },
      { title: 'Supervised execution', desc: 'Circuit breakers, input screening, and escalation paths keep production behavior predictable.' }
    ],
    solutions: [
      {
        id: 'multi-agent-arch',
        tag: '01 · ARCHITECTURE',
        title: 'Multi-Agent Architectures',
        desc: 'Coordinate specialized agents in parallel or hierarchical layers for complex work.',
        subfields: ['Orchestrator-Worker', 'Hierarchical', 'Parallel Fan-Out', 'CrewAI / LangGraph'],
        ask: 'One overloaded prompt tries to research, draft, verify, and update our CRM.',
        out: 'Supervisor delegates to focused sub-agents with validation at every handoff.',
        stack: 'LangGraph · CrewAI · Subagents'
      },
      {
        id: 'conversational-agents',
        tag: '02 · CONVERSATIONAL',
        title: 'Conversational & Support Agents',
        desc: 'Answer 24/7 customer inquiries across messaging channels with smooth escalation.',
        subfields: ['WhatsApp AI', 'Web Chat Concierge', 'Multilingual', 'Human Handoff'],
        ask: 'Is order #4021 out for delivery?',
        out: 'Yes—it is with the courier today. Want me to notify a support specialist?',
        stack: 'WhatsApp API · Web Widget'
      },
      {
        id: 'voice-ai-agents',
        tag: '03 · VOICE AI',
        title: 'Voice AI Agents',
        desc: 'Responsive phone agents that answer, qualify, route, and confirm appointments.',
        subfields: ['STT–LLM–TTS', 'Inbound Reception', 'Call Routing', 'Outbound Reminders'],
        ask: 'Caller asks to reschedule tomorrow’s visit to Friday afternoon.',
        out: 'Checks open slots, updates the calendar, and sends confirmation text.',
        stack: 'Voice stack · Calendar API'
      },
      {
        id: 'rag-knowledge-agents',
        tag: '04 · RAG & MEMORY',
        title: 'RAG & Knowledge Agents',
        desc: 'Answer questions strictly from approved internal documents with clear citations.',
        subfields: ['Semantic Search', 'Cited Q&A', 'Drive / Notion / PDF', 'Policy Lookup'],
        ask: 'What is our refund window for custom-built orders?',
        out: '14 days before production starts — cited directly from Policy SOP v2.',
        stack: 'Embeddings · Citations'
      },
      {
        id: 'tool-use-agents',
        tag: '05 · ACTION & MCP',
        title: 'Tool-Use & Action Agents',
        desc: 'Read APIs, run code, and update systems safely through governed tool interfaces.',
        subfields: ['API / MCP Servers', 'Browser / Computer Use', 'CRM & Calendar', 'Code Execution'],
        ask: 'Can an agent check live inventory and draft a CRM quote?',
        out: 'Calls scoped MCP tools under strict permissions and queues for approval.',
        stack: 'MCP · REST APIs · Sandbox'
      },
      {
        id: 'agent-memory-guardrails',
        tag: '06 · AGENT OPS',
        title: 'Agent Memory & Guardrails',
        desc: 'Prevent loops, drift, and prompt injection so agents stay reliable in production.',
        subfields: ['Episodic Memory', 'ReAct & Plan-Execute', 'Reflexion Loops', 'Eval & Governance'],
        ask: 'How do we stop an agent from looping or following untrusted PDF text?',
        out: 'Tool circuit breakers, isolated readers, eval suites, and human gates.',
        stack: 'Evals · Circuit breakers'
      }
    ],
    tech: [
      { label: 'Multi-Agent', cycle: ['LangGraph', 'CrewAI', 'Hierarchical'] },
      { label: 'RAG & Memory', cycle: ['Vector DB', 'Episodic', 'Procedural'] },
      { label: 'Tool Layer', cycle: ['MCP Servers', 'REST APIs', 'Browser Use'] },
      { label: 'Reasoning Loops', cycle: ['ReAct', 'Plan-Execute', 'Reflexion'] },
      { label: 'Guardrails', cycle: ['Human Gates', 'Evals', 'Audit Logs'] }
    ],
    industries: [
      { title: 'Healthcare', desc: 'Intake Q&A, appointment booking, and reminder voice agents.' },
      { title: 'Education & LMS', desc: 'Admissions helpers and cited course-material Q&A assistants.' },
      { title: 'Retail & D2C', desc: 'Order tracking, returns help, and catalog guidance on WhatsApp.' },
      { title: 'B2B & SaaS', desc: 'Multi-agent research workflows, internal wiki Q&A, and ticket triage.' }
    ],
    faqs: [
      { q: 'How is an AI agent different from a standard FAQ chatbot?', a: 'A chatbot replies with static text, while an agent can look up live records, use approved tools via API/MCP, and hand off complex threads.' },
      { q: 'Do we always need a multi-agent setup?', a: 'No—single-agent workflows are simpler and more reliable for most tasks; we add multi-agent layers only for genuinely parallel or multi-role work.' },
      { q: 'How do you keep agents from inventing answers?', a: 'We ground responses in retrieval over approved documents, require source citations, and configure fallbacks when confidence is low.' },
      { q: 'Can humans take over a conversation at any point?', a: 'Yes—escalation triggers hand off full context immediately to your support or operations team.' }
    ]
  }
};
