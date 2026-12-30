/*
 * Tested engineering and design practices grouped into the four delivery stages
 * for each core capability. One concise sentence per item; no invented claims.
 */
window.JONGO_DELIVERY_METHODS = {
  web: {
    label: "Web Development",
    cta: "Discuss your web build ↗",
    subject: "Web Development — Delivery discussion",
    steps: {
      understand: {
        title: "Understand",
        lead: "We map the product's users, content, and technical constraints before designing a single screen.",
        techniques: [
          { name: "User Journey Mapping", kind: "PRACTICE", detail: "We trace key tasks from entry to completion so each page has a clear purpose." },
          { name: "Content & Information Architecture", kind: "PRACTICE", detail: "We group pages, navigation, and records around how your users actually look for things." },
          { name: "Accessibility Baseline (WCAG)", kind: "STANDARD", detail: "We set contrast, keyboard, and semantic structure requirements at the start." }
        ],
        outcome: "A shared map of users, content, and constraints."
      },
      plan: {
        title: "Plan",
        lead: "We define the architecture and editing model so the site stays maintainable long after launch.",
        techniques: [
          { name: "Component-Driven Design System", kind: "PRACTICE", detail: "Reusable sections and tokens keep layouts consistent across every page." },
          { name: "Route & Data Modeling", kind: "ENGINEERING", detail: "We define routes, entities, and API contracts before interface work begins." },
          { name: "URL & Redirect Mapping", kind: "STANDARD", detail: "Old routes are mapped to new ones to protect existing search visibility." },
          { name: "Performance Budgets", kind: "ENGINEERING", detail: "We set limits for image weight, scripts, and fonts before build starts." }
        ],
        outcome: "A clear technical blueprint and editing model."
      },
      build: {
        title: "Build",
        lead: "We implement in working increments with clean code and practical content controls.",
        techniques: [
          { name: "Server-Side Rendering / ISR", kind: "ENGINEERING", detail: "Pages render quickly while dynamic data stays current where it matters." },
          { name: "Contract-First APIs (OpenAPI)", kind: "STANDARD", detail: "Typed contracts keep frontend and backend teams aligned as features grow." },
          { name: "CMS Block Architecture", kind: "PRACTICE", detail: "Editors assemble pages from guarded blocks that preserve the design system." }
        ],
        outcome: "A working site your team can extend with confidence."
      },
      refine: {
        title: "Refine",
        lead: "We test, tune, and cut over carefully so the launch feels calm and the site stays healthy.",
        techniques: [
          { name: "Core Web Vitals Tuning", kind: "STANDARD", detail: "We measure LCP, CLS, and INP and fix the slowest real interactions first." },
          { name: "Responsive & Cross-Browser QA", kind: "PRACTICE", detail: "Layouts and states are checked across desktop, tablet, and mobile viewports." },
          { name: "OWASP Security Review", kind: "STANDARD", detail: "Dependencies, headers, and access controls are reviewed before go-live." },
          { name: "Staged Cutover & Monitoring", kind: "PRACTICE", detail: "Redirects and uptime are verified during a controlled launch window." }
        ],
        outcome: "A fast, dependable launch with clear handover."
      }
    }
  },
  mobile: {
    label: "Mobile Applications",
    cta: "Discuss your mobile app ↗",
    subject: "Mobile Applications — Delivery discussion",
    steps: {
      understand: {
        title: "Understand",
        lead: "We study the device contexts, gestures, and network conditions your app must handle.",
        techniques: [
          { name: "Device & Platform Matrix", kind: "PRACTICE", detail: "We define supported screen sizes, OS versions, and hardware capabilities early." },
          { name: "User Flow & Gesture Mapping", kind: "PRACTICE", detail: "Core tasks are mapped to natural mobile gestures and clear loading states." },
          { name: "Connectivity & Offline Review", kind: "ENGINEERING", detail: "We identify which actions must work when signal drops or latency rises." }
        ],
        outcome: "A grounded view of users, devices, and network realities."
      },
      plan: {
        title: "Plan",
        lead: "We choose the right architecture and release path before writing app code.",
        techniques: [
          { name: "Cross-Platform vs Native Assessment", kind: "ENGINEERING", detail: "We weigh shared code against deep device access for your specific features." },
          { name: "Offline-First Data Model", kind: "ENGINEERING", detail: "Local storage, queues, and conflict rules are designed before sync begins." },
          { name: "Platform Guidelines (HIG / Material)", kind: "STANDARD", detail: "Navigation and typography follow each operating system's expectations." },
          { name: "Release & Versioning Strategy", kind: "PRACTICE", detail: "Test tracks, signing, and rollout steps are planned from the first sprint." }
        ],
        outcome: "A maintainable architecture and clear release plan."
      },
      build: {
        title: "Build",
        lead: "We ship structured app increments with clean separation between interface, state, and data.",
        techniques: [
          { name: "Clean Architecture / MVVM", kind: "ENGINEERING", detail: "Presentation, domain logic, and storage stay separated so features can evolve." },
          { name: "Local-First Persistence", kind: "ENGINEERING", detail: "Entries save immediately and sync through a retryable queue when online." },
          { name: "Native Module Bridging", kind: "ENGINEERING", detail: "Device APIs are wrapped behind stable interfaces with guarded permissions." },
          { name: "CI Builds & Test Automation", kind: "PRACTICE", detail: "Every change produces repeatable test builds for iOS and Android." }
        ],
        outcome: "Working builds with dependable offline and sync behavior."
      },
      refine: {
        title: "Refine",
        lead: "We profile real device behavior and prepare a clean, monitored store release.",
        techniques: [
          { name: "Frame & Memory Profiling", kind: "ENGINEERING", detail: "We check scrolling, animations, and memory use on representative devices." },
          { name: "Network & Battery Testing", kind: "PRACTICE", detail: "Apps are tested on weak connections and background states before release." },
          { name: "Crash & Performance Monitoring", kind: "STANDARD", detail: "Telemetry highlights failures without collecting unnecessary personal data." },
          { name: "Staged Store Rollout", kind: "PRACTICE", detail: "TestFlight and Play Console tracks let us release in controlled stages." }
        ],
        outcome: "A smooth, observable release ready for real users."
      }
    }
  },
  automation: {
    label: "AI Automation",
    cta: "Discuss your automation ↗",
    subject: "AI Automation — Delivery discussion",
    steps: {
      understand: {
        title: "Understand",
        lead: "We document the actual workflow, its exceptions, and the systems that hold the data.",
        techniques: [
          { name: "Process Discovery", kind: "PRACTICE", detail: "We walk through the current steps to find delays, handoffs, and manual rework." },
          { name: "System & API Inventory", kind: "ENGINEERING", detail: "We map available endpoints, credentials, and rate limits before designing flows." },
          { name: "Exception & Approval Mapping", kind: "PRACTICE", detail: "Cases that need human judgement are identified before automation begins." }
        ],
        outcome: "A precise map of the workflow and its boundaries."
      },
      plan: {
        title: "Plan",
        lead: "We separate deterministic steps from model-assisted ones so outcomes stay predictable.",
        techniques: [
          { name: "Deterministic vs AI Separation", kind: "ENGINEERING", detail: "Rules and database writes stay deterministic while AI handles unstructured input." },
          { name: "Idempotency & Failure Design", kind: "ENGINEERING", detail: "Each step is safe to retry so outages never create duplicate records." },
          { name: "Schema & Integration Contracts", kind: "STANDARD", detail: "Every payload is validated against an agreed shape before it moves downstream." },
          { name: "Access & Governance Rules", kind: "STANDARD", detail: "Credentials, approvals, and audit requirements are defined up front." }
        ],
        outcome: "A reliable workflow design with explicit guardrails."
      },
      build: {
        title: "Build",
        lead: "We implement the orchestration with validation, retries, and clear ownership at each step.",
        techniques: [
          { name: "Event-Driven Orchestration", kind: "ENGINEERING", detail: "Triggers and queues start work only when the underlying data is ready." },
          { name: "Transactional Outbox / CDC", kind: "ENGINEERING", detail: "Source changes are captured consistently without polling or lost updates." },
          { name: "Document & Schema Validation", kind: "PRACTICE", detail: "Extracted fields are checked against expected types before writing to systems." },
          { name: "Retries & Dead-Letter Queues", kind: "ENGINEERING", detail: "Failing items are isolated for review while healthy work continues." }
        ],
        outcome: "An automated pipeline that handles real-world exceptions."
      },
      refine: {
        title: "Refine",
        lead: "We validate against real payloads and make every run traceable after launch.",
        techniques: [
          { name: "Payload Regression Testing", kind: "PRACTICE", detail: "Representative real inputs are replayed to verify every branch behaves correctly." },
          { name: "Audit Logs & Traceability", kind: "STANDARD", detail: "Timestamps, inputs, and outcomes are recorded for each automated action." },
          { name: "Anomaly & Failure Alerting", kind: "PRACTICE", detail: "Owners are notified with direct links when runs drift or fail." },
          { name: "Incremental Rollout", kind: "PRACTICE", detail: "Automation starts in shadow or limited mode before taking full ownership." }
        ],
        outcome: "A monitored workflow with clear human control."
      }
    }
  },
  agents: {
    label: "AI Agents",
    cta: "Discuss an AI agent ↗",
    subject: "AI Agents — Delivery discussion",
    steps: {
      understand: {
        title: "Understand",
        lead: "We define the agent's scope, knowledge sources, and the points where a person stays in control.",
        techniques: [
          { name: "Task & Authority Boundaries", kind: "PRACTICE", detail: "We list what the agent may decide, what it may execute, and what it must escalate." },
          { name: "Knowledge Source Audit", kind: "ENGINEERING", detail: "Approved documents and access permissions are reviewed before indexing." },
          { name: "Human-in-the-Loop Mapping", kind: "STANDARD", detail: "High-impact actions are assigned explicit approval checkpoints." }
        ],
        outcome: "A defined operating boundary for the agent."
      },
      plan: {
        title: "Plan",
        lead: "We choose the agent architecture, tool permissions, and evaluation criteria before building.",
        techniques: [
          { name: "Agent Architecture Patterns", kind: "ENGINEERING", detail: "Single-agent, orchestrator-worker, or state-graph flows are selected to fit the task." },
          { name: "Scoped Tool & MCP Design", kind: "ENGINEERING", detail: "Each tool has narrow inputs, authentication, and explicit permission boundaries." },
          { name: "Retrieval & Chunking Strategy", kind: "ENGINEERING", detail: "Documents are structured so source passages can be cited accurately." },
          { name: "Evaluation Dataset Design", kind: "PRACTICE", detail: "Representative cases are prepared to measure quality before release." }
        ],
        outcome: "A testable agent design with clear permissions."
      },
      build: {
        title: "Build",
        lead: "We connect grounded knowledge, scoped tools, and durable state into a controlled agent.",
        techniques: [
          { name: "RAG with Cited Grounding", kind: "ENGINEERING", detail: "Answers are grounded in retrieved passages and include source references." },
          { name: "State Graphs & Checkpointing", kind: "ENGINEERING", detail: "Multi-step runs record state so failures can resume without starting over." },
          { name: "ReAct & Plan-Execute Loops", kind: "PRACTICE", detail: "The agent acts in bounded steps and checks observations before continuing." },
          { name: "Context & Memory Management", kind: "ENGINEERING", detail: "Relevant case context is retained while unnecessary history is pruned." }
        ],
        outcome: "An agent that reasons transparently and acts within scope."
      },
      refine: {
        title: "Refine",
        lead: "We evaluate against real cases and expand autonomy only when behaviour is dependable.",
        techniques: [
          { name: "Golden-Set Evaluations", kind: "PRACTICE", detail: "Known cases are run repeatedly to catch regressions as prompts or tools change." },
          { name: "Guardrail & Abstention Testing", kind: "STANDARD", detail: "We verify that uncertain or out-of-scope requests escalate instead of guessing." },
          { name: "Trace & Drift Monitoring", kind: "PRACTICE", detail: "Tool calls, citations, and outcomes are monitored after launch." },
          { name: "Phased Autonomy Rollout", kind: "PRACTICE", detail: "The agent starts with review gates before earning broader permissions." }
        ],
        outcome: "A measured rollout with people in control."
      }
    }
  }
};
