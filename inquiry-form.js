/* E2M-inspired cascading Project Inquiry Brief inside JONGO's #contact band. */
(function () {
  const CUSTOM_OPT = 'Custom / Other';

  const TAXONOMY = {
    'Web Development': {
      'Custom Web Applications': ['React & Next.js', 'SaaS Platforms', 'Client Portals', 'API Backends', 'Auth & REST APIs', 'Role-Based UI'],
      'WordPress Development': [
        'Elementor', 'Oxygen Builder', 'Beaver Builder', 'Gutenberg',
        'Full WordPress Site Builds', 'Website Rebuilds & UI/UX Revamps',
        'WordPress eCommerce Development', 'WooCommerce Development',
        'Multi-Network Website Design & Development', 'Multilingual Website Development',
        'ADA & Accessibility Compliance', 'Reusable CMS Blocks (Editor-Friendly)'
      ],
      'E-Commerce Solutions': ['Shopify', 'WooCommerce', 'BigCommerce', 'Headless Stores', 'Storefront & Payments Setup', 'Smooth Checkout Optimization'],
      'Website Builders & CMS': ['Webflow', 'Wix', 'Duda', 'Framer', 'Visual CMS Setup (Designer-Led)'],
      'AI-Powered Development': ['Figma to Code', 'Vibe-Coded to WP', 'LMS & Booking Portals', 'Design-to-Code Production Hardening'],
      'Hosting, Speed & Care': ['Core Web Vitals', 'Migrations', 'Security Hardening', 'Maintenance', 'CDN, Redirects & Clean Cutover']
    },
    'Mobile Applications': {
      'Cross-Platform Development': ['Flutter', 'React Native', 'Expo', 'Shared Codebases (One Roadmap)'],
      'Native App Engineering': ['iOS (Swift)', 'Android (Kotlin)', 'Device APIs', 'Widgets'],
      'Offline & Sync Architecture': ['Local-First DB', 'Background Sync', 'Conflict Resolution', 'Offline-Safe Queue'],
      'Real-Time & Connected Apps': ['Live Tracking', 'In-App Chat', 'Push Alerts', 'WebSockets'],
      'AI-Powered Mobile Features': ['Voice & Vision', 'Smart Search', 'On-Device Models', 'Structured Capture Input'],
      'App Modernization & Release': ['UI Overhauls', 'Legacy Migrations', 'App Store Launch (TestFlight)', 'Play Console Release Pipeline']
    },
    'AI Automation': {
      'Workflow Orchestration': ['n8n', 'Make', 'Zapier', 'Custom Workers'],
      'Deterministic Data Pipelines': ['CRM & ERP Sync', 'Webhooks', 'Deduplication', 'SQL Sync', 'Single-Source Data Sync'],
      'Document & Vision AI': ['Invoice OCR', 'PDF Extraction', 'Form Parsing', 'Schema Validation', 'Review-Ready Exception Routing'],
      'Sales & Marketing Ops': ['Lead Enrichment', 'Speed-to-Lead', 'Content Repurposing', 'SEO Audits', 'CRM & Messaging Automation'],
      'Reporting & Alerting': ['Scheduled Digests', 'Anomaly Flags', 'Slack / Email Alerts'],
      'Reliability & Governance': ['Retries & Backoff', 'Dead-Letter Queues', 'Audit Logs', 'Human Approvals']
    },
    'AI Agents': {
      'Multi-Agent Architectures': ['Orchestrator-Worker', 'Hierarchical', 'Parallel Fan-Out', 'CrewAI / LangGraph'],
      'Conversational & Support Agents': ['WhatsApp AI', 'Web Chat Concierge', 'Multilingual', 'Human Handoff'],
      'Voice AI Agents': ['STT–LLM–TTS', 'Inbound Reception', 'Call Routing', 'Outbound Reminders', 'Call Continuity'],
      'RAG & Knowledge Agents': ['Semantic Search', 'Cited Q&A', 'Drive / Notion / PDF', 'Policy Lookup', 'Embeddings & Vector DB'],
      'Tool-Use & Action Agents': ['API / MCP Servers', 'Browser / Computer Use', 'CRM & Calendar', 'Code Execution', 'Scoped Tool Actions'],
      'Agent Memory & Guardrails': ['Episodic Memory', 'ReAct & Plan-Execute', 'Reflexion Loops', 'Eval & Governance', 'Controlled Production Behaviour']
    }
  };

  const L2_PROMPTS = {
    'Web Development': 'Which web discipline fits best?',
    'Mobile Applications': 'Which mobile track fits best?',
    'AI Automation': 'Which automation layer fits best?',
    'AI Agents': 'Which type of AI agent fits best?'
  };
  const L3_PROMPTS = {
    'WordPress Development': 'What describes your WordPress site best?',
    'Custom Web Applications': 'What describes your web app best?',
    'E-Commerce Solutions': 'What describes your online store best?',
    'Website Builders & CMS': 'What describes your website best?',
    'AI-Powered Development': 'What describes your portal or build best?',
    'Hosting, Speed & Care': 'What kind of site care do you need?'
  };
  const L3_CAP_FALLBACK = {
    'Web Development': 'What describes your website best?',
    'Mobile Applications': 'What describes your mobile app best?',
    'AI Automation': 'Which workflow outcome fits best?',
    'AI Agents': 'What should your agent handle?'
  };

  const collapse = document.getElementById('inquiryCollapse');
  const formEl = document.getElementById('inquiryForm');
  if (!collapse || !formEl) return;
  const emailPreview = document.getElementById('emailPreview');
  const tabForm = document.getElementById('tabForm');
  const tabEmail = document.getElementById('tabEmail');
  const startBtn = document.getElementById('startProjectBtn');
  const startLabel = document.getElementById('startBtnLabel');
  const hideBtn = document.getElementById('hideFormBtn');
  const toast = document.getElementById('statusToast');

  const coreSel = document.getElementById('coreService');
  const subSel = document.getElementById('subField');
  const subSubSel = document.getElementById('subSubField');
  const subCustom = document.getElementById('subFieldCustom');
  const subSubCustom = document.getElementById('subSubCustom');

  const slotSub = document.getElementById('slotSubfield');
  const slotSubCustom = document.getElementById('slotSubfieldCustom');
  const slotSubSub = document.getElementById('slotSubSub');
  const slotSubSubCustom = document.getElementById('slotSubSubCustom');

  const toggleSlot = (el, show) => {
    el.classList.toggle('is-visible', show);
    el.setAttribute('aria-hidden', show ? 'false' : 'true');
    el.inert = !show;
  };
  [slotSub, slotSubCustom, slotSubSub, slotSubSubCustom].forEach((el) => { el.inert = true; });

  const fillSelect = (sel, placeholder, items) => {
    sel.innerHTML = `<option value="">${placeholder}</option>` +
      items.map((v) => `<option value="${v.replace(/"/g, '&quot;')}">${v}</option>`).join('') +
      `<option value="${CUSTOM_OPT}">${CUSTOM_OPT}</option>`;
  };

  function syncLevel1() {
    const cap = coreSel.value;
    subCustom.value = ''; subSubCustom.value = '';
    toggleSlot(slotSubCustom, false); toggleSlot(slotSubSub, false); toggleSlot(slotSubSubCustom, false);
    if (!cap || !TAXONOMY[cap]) { toggleSlot(slotSub, false); return; }
    document.getElementById('subFieldLabel').textContent = L2_PROMPTS[cap] || 'Which discipline fits best?';
    fillSelect(subSel, 'Select a discipline (optional)', Object.keys(TAXONOMY[cap]));
    toggleSlot(slotSub, true);
  }

  function syncLevel2() {
    const cap = coreSel.value, sub = subSel.value;
    subSubCustom.value = ''; toggleSlot(slotSubSubCustom, false);
    if (!sub) { toggleSlot(slotSubCustom, false); toggleSlot(slotSubSub, false); return; }
    if (sub === CUSTOM_OPT) { toggleSlot(slotSubCustom, true); toggleSlot(slotSubSub, false); return; }
    toggleSlot(slotSubCustom, false);
    const list = TAXONOMY[cap]?.[sub] || [];
    document.getElementById('subSubLabelText').textContent = L3_PROMPTS[sub] || L3_CAP_FALLBACK[cap] || 'Exact focus area';
    fillSelect(subSubSel, 'Choose the closest match (optional)', list);
    toggleSlot(slotSubSub, list.length > 0);
  }

  function buildEmailData() {
    const fullName = [document.getElementById('firstName').value.trim(), document.getElementById('lastName').value.trim()].filter(Boolean).join(' ') || 'Prospective Client';
    const email = document.getElementById('workEmail').value.trim() || 'you@company.com';
    const website = document.getElementById('websiteUrl').value.trim() || 'Not provided';
    const source = document.getElementById('hearAbout').value.trim() || 'Not specified';
    const notes = document.getElementById('projectNotes').value.trim() || 'Would love to discuss scope and next steps.';
    const updates = document.getElementById('consentUpdates').checked ? 'Yes' : 'No';

    const cap = coreSel.value || 'To be discussed';
    let sub = subSel.value;
    if (sub === CUSTOM_OPT) sub = subCustom.value.trim() ? `Custom: ${subCustom.value.trim()}` : 'Custom / Other';
    let subSub = subSubSel.value;
    if (subSub === CUSTOM_OPT) subSub = subSubCustom.value.trim() ? `Custom: ${subSubCustom.value.trim()}` : 'Custom / Other';

    const scopeLines = [`Core capability: ${cap}`, sub ? `Discipline: ${sub}` : null, subSub ? `Specific focus: ${subSub}` : null].filter(Boolean).join('\n');
    const subject = `Project Inquiry: ${[cap, sub, subSub].filter(Boolean).join(' › ')} — ${fullName}`;
    const body = `Hi JONGO team,\n\nI'd like to discuss a project.\n\nName: ${fullName}\nEmail: ${email}\nWebsite: ${website}\n${scopeLines}\nHow I found JONGO: ${source}\nCapability updates opt-in: ${updates}\n\nProject summary:\n${notes}\n\nLooking forward to talking soon,\n${fullName}`;
    return { email, subject, body, mailto: `mailto:connect@jongo.co?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
  }

  function refreshPreview() {
    const d = buildEmailData();
    document.getElementById('prevFrom').textContent = d.email;
    document.getElementById('prevSubject').textContent = d.subject;
    document.getElementById('prevBody').textContent = d.body;
    document.getElementById('openMailClient').href = d.mailto;
  }

  function setMode(mode) {
    toast.textContent = '';
    if (mode === 'collapsed') {
      collapse.classList.remove('is-open'); collapse.setAttribute('aria-hidden', 'true');
      startLabel.textContent = 'Start your project'; hideBtn.classList.remove('is-visible');
    } else if (mode === 'form') {
      collapse.classList.add('is-open'); collapse.setAttribute('aria-hidden', 'false');
      formEl.style.display = 'grid'; emailPreview.classList.remove('is-visible');
      tabForm.classList.add('is-active'); tabForm.setAttribute('aria-selected', 'true');
      tabEmail.classList.remove('is-active'); tabEmail.setAttribute('aria-selected', 'false');
      startLabel.textContent = 'Send Project Brief'; hideBtn.classList.add('is-visible');
    } else {
      refreshPreview();
      collapse.classList.add('is-open'); collapse.setAttribute('aria-hidden', 'false');
      formEl.style.display = 'none'; emailPreview.classList.add('is-visible');
      tabEmail.classList.add('is-active'); tabEmail.setAttribute('aria-selected', 'true');
      tabForm.classList.remove('is-active'); tabForm.setAttribute('aria-selected', 'false');
      startLabel.textContent = 'Open in Mail App'; hideBtn.classList.add('is-visible');
    }
  }

  document.getElementById('prefillDismiss')?.addEventListener('click', () => { if (banner) banner.hidden = true; });
  document.getElementById('workEmail')?.addEventListener('input', (e) => {
    if (e.target.value.trim()) e.target.removeAttribute('aria-invalid');
  });
  const origSetMode = setMode;
  setMode = function (mode) {
    if (mode === 'collapsed' && banner) banner.hidden = true;
    return origSetMode(mode);
  };

  coreSel.addEventListener('change', () => { syncLevel1(); refreshPreview(); });
  subSel.addEventListener('change', () => { syncLevel2(); refreshPreview(); });
  subSubSel.addEventListener('change', () => { toggleSlot(slotSubSubCustom, subSubSel.value === CUSTOM_OPT); refreshPreview(); });
  formEl.addEventListener('input', refreshPreview);
  formEl.addEventListener('change', refreshPreview);

  tabForm.addEventListener('click', () => setMode('form'));
  tabEmail.addEventListener('click', () => setMode('preview'));
  hideBtn.addEventListener('click', () => setMode('collapsed'));

  startBtn.addEventListener('click', () => {
    if (!collapse.classList.contains('is-open')) { setMode('form'); return; }
    const emailInput = document.getElementById('workEmail');
    const email = emailInput.value.trim();
    if (!email || !emailInput.checkValidity()) {
      setMode('form');
      emailInput.setAttribute('aria-invalid', 'true');
      toast.style.color = '#ff8701';
      toast.textContent = 'Please add a valid email address so we can reply.';
      emailInput.focus();
      return;
    }
    emailInput.removeAttribute('aria-invalid');
    refreshPreview();
    const d = buildEmailData();
    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=connect@jongo.co&subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
    toast.style.color = '#31d795';
    toast.innerHTML = `Draft ready — opening your mail app to send to connect@jongo.co. If it did not open, <a class="status-gmail" href="${gmailHref}" target="_blank" rel="noopener noreferrer">Open in Gmail ↗</a>`;
    window.location.href = d.mailto;
  });

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) {}
    ta.remove();
    return ok;
  }

  document.getElementById('copyEmailBtn').addEventListener('click', async () => {
    const d = buildEmailData();
    const text = `To: connect@jongo.co\nSubject: ${d.subject}\n\n${d.body}`;
    let copied = false;
    try {
      copied = await Promise.race([
        navigator.clipboard.writeText(text).then(() => true).catch(() => false),
        new Promise((resolve) => setTimeout(() => resolve(false), 700)),
      ]);
    } catch (_) {}
    if (!copied) copied = fallbackCopy(text);
    toast.style.color = copied ? '#31d795' : '#ff8701';
    toast.textContent = copied ? 'Copied formatted inquiry email to clipboard.' : 'Select and copy the preview text above.';
  });

  const banner = document.getElementById('prefillBanner');
  const bannerText = document.getElementById('prefillBannerText');

  function openPrefilled(prefill) {
    if (!prefill) { setMode('form'); return; }
    // Reset cascading levels first so general CTAs never inherit stale specifics.
    subSel.value = ''; subSubSel.value = '';
    subCustom.value = ''; subSubCustom.value = '';
    toggleSlot(slotSubCustom, false); toggleSlot(slotSubSub, false); toggleSlot(slotSubSubCustom, false);
    coreSel.value = prefill.capability || '';
    coreSel.dispatchEvent(new Event('change', { bubbles: true }));
    if (prefill.discipline) {
      subSel.value = prefill.discipline;
      subSel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (prefill.specific) {
      subSubSel.value = prefill.specific;
      subSubSel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    setMode('form');
    refreshPreview();
    if (banner && bannerText && prefill.capability) {
      const chain = [coreSel.value, subSel.value, subSubSel.value].filter(Boolean).join(' · ');
      bannerText.textContent = `Pre-filled for ${chain} — edit anything before sending.`;
      banner.hidden = false;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const inDialog = document.documentElement.classList.contains('inquiry-modal-open');
    if (!inDialog) {
      const band = document.getElementById('contact');
      band?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
    setTimeout(() => document.getElementById('workEmail')?.focus({ preventScroll: true }), reduce || inDialog ? 0 : 320);
  }

  function resetCascade() {
    coreSel.value = '';
    coreSel.dispatchEvent(new Event('change', { bubbles: true }));
    subSel.value = ''; subSubSel.value = '';
    subCustom.value = ''; subSubCustom.value = '';
    toggleSlot(slotSubCustom, false); toggleSlot(slotSubSub, false); toggleSlot(slotSubSubCustom, false);
    if (banner) banner.hidden = true;
    setMode('form');
    refreshPreview();
  }

  window.JongoInquiry = { open: openPrefilled, setMode, resetCascade };

  // Delegated routing: any clickable element with data-inquiry-cap opens the
  // shared brief form with its capability (and optional discipline/specific)
  // preselected. Capture phase runs before inline onclick stopPropagation()
  // handlers on service-row CTAs.
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-inquiry-cap]');
    if (!trigger) return;
    event.preventDefault();
    event.stopPropagation();
    document.getElementById('methodDialog')?.classList.remove('is-open');
    openPrefilled({
      capability: trigger.dataset.inquiryCap,
      discipline: trigger.dataset.inquirySub,
      specific: trigger.dataset.inquirySpecific,
    });
  }, true);

  refreshPreview();
})();
