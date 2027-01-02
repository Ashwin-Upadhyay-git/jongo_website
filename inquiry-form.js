/* E2M-inspired cascading Project Inquiry Brief inside JONGO's #contact band. */
(function () {
  const CUSTOM_OPT = 'Custom / Other';
  const JONGO_PHONE_DISPLAY = '+91 70411 15402';
  const JONGO_WHATSAPP_DIGITS = '917041115402';
  let currentChannel = 'email';

  // Country names and international dial codes for the phone prefix selector.
  const COUNTRY_CODES = (`Afghanistan|+93; Albania|+355; Algeria|+213; American Samoa|+1;
Andorra|+376; Angola|+244; Anguilla|+1; Antarctica|+672; Antigua & Barbuda|+1; Argentina|+54;
Armenia|+374; Aruba|+297; Australia|+61; Austria|+43; Azerbaijan|+994; Bahamas|+1; Bahrain|+973;
Bangladesh|+880; Barbados|+1; Belarus|+375; Belgium|+32; Belize|+501; Benin|+229; Bermuda|+1;
Bhutan|+975; Bolivia|+591; Bonaire|+599; Bosnia & Herzegovina|+387; Botswana|+267; Brazil|+55;
British Indian Ocean Territory|+246; British Virgin Islands|+1; Brunei|+673; Bulgaria|+359;
Burkina Faso|+226; Burundi|+257; Cambodia|+855; Cameroon|+237; Canada|+1; Cape Verde|+238;
Cayman Islands|+1; Central African Republic|+236; Chad|+235; Chile|+56; China|+86;
Christmas Island|+61; Cocos Islands|+61; Colombia|+57; Comoros|+269; Congo|+242; Cook Islands|+682;
Costa Rica|+506; Côte d'Ivoire|+225; Croatia|+385; Cuba|+53; Curaçao|+599; Cyprus|+357;
Czechia|+420; DR Congo|+243; Denmark|+45; Djibouti|+253; Dominica|+1; Dominican Republic|+1;
Ecuador|+593; Egypt|+20; El Salvador|+503; Equatorial Guinea|+240; Eritrea|+291; Estonia|+372;
Eswatini|+268; Ethiopia|+251; Falkland Islands|+500; Faroe Islands|+298; Fiji|+679; Finland|+358;
France|+33; French Guiana|+594; French Polynesia|+689; Gabon|+241; Gambia|+220; Georgia|+995;
Germany|+49; Ghana|+233; Gibraltar|+350; Greece|+30; Greenland|+299; Grenada|+1;
Guadeloupe|+590; Guam|+1; Guatemala|+502; Guernsey|+44; Guinea|+224; Guinea-Bissau|+245;
Guyana|+592; Haiti|+509; Honduras|+504; Hong Kong|+852; Hungary|+36; Iceland|+354;
India|+91; Indonesia|+62; Iran|+98; Iraq|+964; Ireland|+353; Isle of Man|+44; Israel|+972;
Italy|+39; Jamaica|+1; Japan|+81; Jersey|+44; Jordan|+962; Kazakhstan|+7; Kenya|+254;
Kiribati|+686; Kosovo|+383; Kuwait|+965; Kyrgyzstan|+996; Laos|+856; Latvia|+371;
Lebanon|+961; Lesotho|+266; Liberia|+231; Libya|+218; Liechtenstein|+423; Lithuania|+370;
Luxembourg|+352; Macau|+853; Madagascar|+261; Malawi|+265; Malaysia|+60; Maldives|+960;
Mali|+223; Malta|+356; Marshall Islands|+692; Martinique|+596; Mauritania|+222; Mauritius|+230;
Mayotte|+262; Mexico|+52; Micronesia|+691; Moldova|+373; Monaco|+377; Mongolia|+976;
Montenegro|+382; Montserrat|+1; Morocco|+212; Mozambique|+258; Myanmar|+95; Namibia|+264;
Nauru|+674; Nepal|+977; Netherlands|+31; New Caledonia|+687; New Zealand|+64; Nicaragua|+505;
Niger|+227; Nigeria|+234; Niue|+683; Norfolk Island|+672; North Korea|+850;
North Macedonia|+389; Northern Mariana Islands|+1; Norway|+47; Oman|+968; Pakistan|+92;
Palau|+680; Palestine|+970; Panama|+507; Papua New Guinea|+675; Paraguay|+595; Peru|+51;
Philippines|+63; Pitcairn Islands|+64; Poland|+48; Portugal|+351; Puerto Rico|+1; Qatar|+974;
Réunion|+262; Romania|+40; Russia|+7; Rwanda|+250; Saint Barthélemy|+590; Saint Helena|+290;
Saint Kitts & Nevis|+1; Saint Lucia|+1; Saint Martin|+590; Saint Pierre & Miquelon|+508;
Saint Vincent & the Grenadines|+1; Samoa|+685; San Marino|+378; São Tomé & Príncipe|+239;
Saudi Arabia|+966; Senegal|+221; Serbia|+381; Seychelles|+248; Sierra Leone|+232;
Singapore|+65; Sint Maarten|+1; Slovakia|+421; Slovenia|+386; Solomon Islands|+677;
Somalia|+252; South Africa|+27; South Korea|+82; South Sudan|+211; Spain|+34; Sri Lanka|+94;
Sudan|+249; Suriname|+597; Svalbard|+47; Sweden|+46; Switzerland|+41; Syria|+963;
Taiwan|+886; Tajikistan|+992; Tanzania|+255; Thailand|+66; Timor-Leste|+670; Togo|+228;
Tokelau|+690; Tonga|+676; Trinidad & Tobago|+1; Tunisia|+216; Turkey|+90; Turkmenistan|+993;
Turks & Caicos Islands|+1; Tuvalu|+688; Uganda|+256; Ukraine|+380;
United Arab Emirates|+971; United Kingdom|+44; United States|+1; Uruguay|+598;
Uzbekistan|+998; Vanuatu|+678; Vatican City|+39; Venezuela|+58; Vietnam|+84;
Virgin Islands (U.S.)|+1; Wallis & Futuna|+681; Yemen|+967; Zambia|+260; Zimbabwe|+263`)
    .trim().split(/;\s*/).map((pair) => pair.trim().split('|'));

  // Three-level capability tree: Core capability → Discipline → Specific focus.
  // Research-aligned with current practice (Core Web Vitals LCP/INP/CLS,
  // WCAG 2.2 AA, passkeys, headless commerce, local-first sync, MCP connectors,
  // agent evals & guardrails). Existing values are preserved for live prefill links.
  const TAXONOMY = {
    'Web Development': {
      'Custom Web Applications': [
        'React & Next.js', 'SaaS Platforms', 'Client Portals', 'API Backends', 'Auth & REST APIs', 'Role-Based UI',
        'Design Systems & Component Libraries', 'Passkeys & WebAuthn', 'Edge Rendering & Caching'
      ],
      'WordPress Development': [
        'Elementor', 'Oxygen Builder', 'Beaver Builder', 'Gutenberg',
        'Full WordPress Site Builds', 'Website Rebuilds & UI/UX Revamps',
        'WordPress eCommerce Development', 'WooCommerce Development',
        'Multi-Network Website Design & Development', 'Multilingual Website Development',
        'ADA & Accessibility Compliance', 'Reusable CMS Blocks (Editor-Friendly)',
        'WCAG 2.2 AA Accessibility', 'Headless WordPress'
      ],
      'E-Commerce Solutions': [
        'Shopify', 'WooCommerce', 'BigCommerce', 'Headless Stores', 'Storefront & Payments Setup', 'Smooth Checkout Optimization',
        'UPI & Payment Gateway Integration', 'Inventory & ERP Sync', 'Headless Checkout'
      ],
      'Website Builders & CMS': [
        'Webflow', 'Wix', 'Duda', 'Framer', 'Visual CMS Setup (Designer-Led)',
        'CMS Migration & Editor Training', 'Design Tokens & Reusable Sections'
      ],
      'AI-Powered Development': [
        'Figma to Code', 'Vibe-Coded to WP', 'LMS & Booking Portals', 'Design-to-Code Production Hardening',
        'Prototype to Production', 'AI-Assisted QA & Refactoring'
      ],
      'Hosting, Speed & Care': [
        'Core Web Vitals', 'Migrations', 'Security Hardening', 'Maintenance', 'CDN, Redirects & Clean Cutover',
        'INP & Interaction Performance', 'Uptime Monitoring & Observability', 'WAF, Backups & Incident Response'
      ]
    },
    'Mobile Applications': {
      'Cross-Platform Development': [
        'Flutter', 'React Native', 'Expo', 'Shared Codebases (One Roadmap)',
        'Expo Router & EAS Builds', 'Shared Design System'
      ],
      'Native App Engineering': [
        'iOS (Swift)', 'Android (Kotlin)', 'Device APIs', 'Widgets',
        'SwiftUI & Jetpack Compose', 'Biometrics & Device Security'
      ],
      'Offline & Sync Architecture': [
        'Local-First DB', 'Background Sync', 'Conflict Resolution', 'Offline-Safe Queue',
        'Local-First Sync Engine', 'CRDT & Conflict-Free Data'
      ],
      'Real-Time & Connected Apps': [
        'Live Tracking', 'In-App Chat', 'Push Alerts', 'WebSockets',
        'Live Activities & Rich Push', 'Real-Time Event Fan-Out'
      ],
      'AI-Powered Mobile Features': [
        'Voice & Vision', 'Smart Search', 'On-Device Models', 'Structured Capture Input',
        'On-Device LLM / Core ML', 'Multimodal Document Capture'
      ],
      'App Modernization & Release': [
        'UI Overhauls', 'Legacy Migrations', 'App Store Launch (TestFlight)', 'Play Console Release Pipeline',
        'Store Compliance & Privacy Labels', 'Staged Rollouts & Crash Monitoring'
      ]
    },
    'AI Automation': {
      'Workflow Orchestration': [
        'n8n', 'Make', 'Zapier', 'Custom Workers',
        'Self-Hosted n8n & Versioned Flows', 'Event-Driven Webhooks', 'AI-Assisted Workflows'
      ],
      'Deterministic Data Pipelines': [
        'CRM & ERP Sync', 'Webhooks', 'Deduplication', 'SQL Sync', 'Single-Source Data Sync',
        'ETL / ELT Pipelines', 'Idempotent Data Normalization'
      ],
      'Document & Vision AI': [
        'Invoice OCR', 'PDF Extraction', 'Form Parsing', 'Schema Validation', 'Review-Ready Exception Routing',
        'Multimodal Document Extraction', 'Layout & Table Parsing'
      ],
      'Sales & Marketing Ops': [
        'Lead Enrichment', 'Speed-to-Lead', 'Content Repurposing', 'SEO Audits', 'CRM & Messaging Automation',
        'Lead Scoring & Routing', 'Campaign Attribution'
      ],
      'Reporting & Alerting': [
        'Scheduled Digests', 'Anomaly Flags', 'Slack / Email Alerts',
        'Live Dashboards & BI', 'Executive Briefs'
      ],
      'Reliability & Governance': [
        'Retries & Backoff', 'Dead-Letter Queues', 'Audit Logs', 'Human Approvals',
        'Observability & Traces', 'Secrets & Access Control', 'SLA & Failure Playbooks'
      ]
    },
    'AI Agents': {
      'Multi-Agent Architectures': [
        'Orchestrator-Worker', 'Hierarchical', 'Parallel Fan-Out', 'CrewAI / LangGraph',
        'Supervisor & Delegation', 'Durable Checkpointing', 'MCP Tool Orchestration'
      ],
      'Conversational & Support Agents': [
        'WhatsApp AI', 'Web Chat Concierge', 'Multilingual', 'Human Handoff',
        'Omnichannel Messaging', 'Knowledge-Cited Replies', 'Sentiment & Escalation'
      ],
      'Voice AI Agents': [
        'STT–LLM–TTS', 'Inbound Reception', 'Call Routing', 'Outbound Reminders', 'Call Continuity',
        'Low-Latency Streaming Voice', 'Barge-In & Turn-Taking'
      ],
      'RAG & Knowledge Agents': [
        'Semantic Search', 'Cited Q&A', 'Drive / Notion / PDF', 'Policy Lookup', 'Embeddings & Vector DB',
        'Hybrid Search & Reranking', 'Grounding & Citation Checks', 'Document Ingestion Pipelines'
      ],
      'Tool-Use & Action Agents': [
        'API / MCP Servers', 'Browser / Computer Use', 'CRM & Calendar', 'Code Execution', 'Scoped Tool Actions',
        'MCP Servers & Connectors', 'Scoped OAuth & Approvals'
      ],
      'Agent Memory & Guardrails': [
        'Episodic Memory', 'ReAct & Plan-Execute', 'Reflexion Loops', 'Eval & Governance', 'Controlled Production Behaviour',
        'Agent Evals & Regression Suites', 'Prompt Injection Defenses', 'Cost & Token Controls', 'Audit Trails'
      ]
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
  const card = collapse.querySelector('.inquiry-card');
  const emailPreview = document.getElementById('emailPreview');
  const tabForm = document.getElementById('tabForm');
  const tabEmail = document.getElementById('tabEmail');
  const startBtn = document.getElementById('startProjectBtn');
  const startLabel = document.getElementById('startBtnLabel');
  const hideBtn = document.getElementById('hideFormBtn');
  const toast = document.getElementById('statusToast');
  const modeBadge = document.getElementById('modeBadge');
  const emailReqStar = document.getElementById('emailReqStar');
  const quickWhatsAppLink = document.getElementById('quickWhatsAppLink');
  const openMailClient = document.getElementById('openMailClient');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const projectNotes = document.getElementById('projectNotes');
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  const copyPhoneLabel = document.getElementById('copyPhoneLabel');
  const paneCall = document.getElementById('paneCall');

  const phoneCodeInput = document.getElementById('phoneCodeInput');
  const phoneCodeBtn = document.getElementById('phoneCodeBtn');
  const phoneMenu = document.getElementById('phoneMenu');
  const phoneSearch = document.getElementById('phoneSearch');
  const phoneList = document.getElementById('phoneList');
  const phoneNumber = document.getElementById('phoneNumber');
  const getDialCode = () => {
    const digits = phoneCodeInput?.value.replace(/\D/g, '').slice(0, 4) || '';
    return digits ? `+${digits}` : '';
  };
  phoneCodeInput?.addEventListener('input', () => {
    const clean = phoneCodeInput.value.replace(/\D/g, '').slice(0, 4);
    if (phoneCodeInput.value !== clean) phoneCodeInput.value = clean;
  });
  phoneCodeInput?.addEventListener('blur', () => {
    phoneCodeInput.value = phoneCodeInput.value.replace(/\D/g, '').slice(0, 4) || '91';
    refreshPreview();
  });
  let activeCountry = -1;

  function renderCountries(query = '') {
    const q = query.trim().toLowerCase();
    const qDigits = q.replace(/\D/g, '');
    const matches = COUNTRY_CODES.filter(([name, dial]) =>
      !q || name.toLowerCase().includes(q) || dial.includes(q) ||
      (qDigits && dial.replace(/\D/g, '').startsWith(qDigits)));
    phoneList.innerHTML = matches.length
      ? matches.map(([name, dial], i) =>
          `<button class="phone-option${i === 0 ? ' is-active' : ''}" type="button" role="option" aria-selected="false" data-dial="${dial}"><span>${name}</span><span class="phone-option-code">${dial}</span></button>`).join('')
      : '<div class="phone-empty">No matching country</div>';
    activeCountry = matches.length ? 0 : -1;
  }

  function openPhoneMenu() {
    phoneMenu.hidden = false;
    phoneCodeBtn.setAttribute('aria-expanded', 'true');
    phoneSearch.value = '';
    renderCountries();
    phoneSearch.focus();
  }

  function closePhoneMenu() {
    phoneMenu.hidden = true;
    phoneCodeBtn.setAttribute('aria-expanded', 'false');
  }

  function chooseCountry(dial) {
    phoneCodeInput.value = dial.replace(/\D/g, '');
    closePhoneMenu();
    refreshPreview();
    phoneNumber?.focus({ preventScroll: true });
  }

  phoneCodeBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    if (phoneMenu.hidden) openPhoneMenu(); else closePhoneMenu();
  });
  phoneSearch?.addEventListener('input', () => renderCountries(phoneSearch.value));
  phoneSearch?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { closePhoneMenu(); phoneCodeBtn.focus(); return; }
    const opts = [...phoneList.querySelectorAll('.phone-option')];
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!opts.length) return;
      activeCountry = (activeCountry + (event.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
      opts.forEach((o, i) => o.classList.toggle('is-active', i === activeCountry));
      opts[activeCountry].scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter' && opts[activeCountry]) {
      event.preventDefault();
      chooseCountry(opts[activeCountry].dataset.dial);
    }
  });
  phoneList?.addEventListener('click', (event) => {
    const opt = event.target.closest('.phone-option');
    if (opt) chooseCountry(opt.dataset.dial);
  });
  document.addEventListener('click', (event) => {
    if (!phoneMenu.hidden && !event.target.closest('#phoneField')) closePhoneMenu();
  }, true);

  const coreSel = document.getElementById('coreService');
  const coreCustom = document.getElementById('coreCustom');
  const subSel = document.getElementById('subField');
  const subSubSel = document.getElementById('subSubField');
  const subCustom = document.getElementById('subFieldCustom');
  const subSubCustom = document.getElementById('subSubCustom');

  const slotCoreCustom = document.getElementById('slotCoreCustom');
  const slotSub = document.getElementById('slotSubfield');
  const slotSubCustom = document.getElementById('slotSubfieldCustom');
  const slotSubSub = document.getElementById('slotSubSub');
  const slotSubSubCustom = document.getElementById('slotSubSubCustom');

  const toggleSlot = (el, show) => {
    el.classList.toggle('is-visible', show);
    el.setAttribute('aria-hidden', show ? 'false' : 'true');
    el.inert = !show;
  };
  [slotCoreCustom, slotSub, slotSubCustom, slotSubSub, slotSubSubCustom].forEach((el) => { el.inert = true; });

  const fillSelect = (sel, placeholder, items) => {
    sel.innerHTML = `<option value="">${placeholder}</option>` +
      items.map((v) => `<option value="${v.replace(/"/g, '&quot;')}">${v}</option>`).join('') +
      `<option value="${CUSTOM_OPT}">${CUSTOM_OPT}</option>`;
  };

  function syncLevel1() {
    const cap = coreSel.value;
    const isCustom = cap === CUSTOM_OPT;
    if (!isCustom) coreCustom.value = '';
    toggleSlot(slotCoreCustom, isCustom);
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

  function getFormValues() {
    const fullName = [document.getElementById('firstName').value.trim(), document.getElementById('lastName').value.trim()].filter(Boolean).join(' ') || 'Prospective Client';
    const emailRaw = document.getElementById('workEmail').value.trim();
    const phoneRaw = phoneNumber?.value.trim() || '';
    const dial = getDialCode();
    const phone = phoneRaw
      ? (phoneRaw.startsWith('+') ? phoneRaw : `${dial ? dial + ' ' : ''}${phoneRaw}`)
      : '';
    const notes = projectNotes.value.trim() || 'Would love to discuss scope and next steps.';
    const updates = document.getElementById('consentUpdates').checked ? 'Yes' : 'No';
    const followup = document.getElementById('consentFollowup').checked ? 'Yes' : 'No';

    let cap = coreSel.value || 'To be discussed';
    if (cap === CUSTOM_OPT) cap = coreCustom.value.trim() ? `Custom: ${coreCustom.value.trim()}` : 'Custom / Other';
    let sub = subSel.value;
    if (sub === CUSTOM_OPT) sub = subCustom.value.trim() ? `Custom: ${subCustom.value.trim()}` : 'Custom / Other';
    let subSub = subSubSel.value;
    if (subSub === CUSTOM_OPT) subSub = subSubCustom.value.trim() ? `Custom: ${subSubCustom.value.trim()}` : 'Custom / Other';

    return { fullName, emailRaw, phone, notes, updates, followup, cap, sub, subSub };
  }

  function buildEmailData() {
    const v = getFormValues();
    const email = v.emailRaw || 'you@company.com';
    const phone = v.phone || 'Not provided';
    const scopeLines = [`Core capability: ${v.cap}`, v.sub ? `Discipline: ${v.sub}` : null, v.subSub ? `Specific focus: ${v.subSub}` : null].filter(Boolean).join('\n');
    const subject = `Project Inquiry: ${[v.cap, v.sub, v.subSub].filter(Boolean).join(' › ')} — ${v.fullName}`;
    const body = `Hi JONGO team,\n\nI'd like to discuss a project.\n\nName: ${v.fullName}\nEmail: ${email}\nPhone: ${phone}\n${scopeLines}\nCapability updates opt-in: ${v.updates}\n\nProject summary:\n${v.notes}\n\nLooking forward to talking soon,\n${v.fullName}`;
    return { email, subject, body, mailto: `mailto:connect@jongo.co?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` };
  }

  function buildWhatsAppData() {
    const v = getFormValues();
    const infoLines = [
      `Name: ${v.fullName}`,
      `Email: ${v.emailRaw || 'Not provided'}`,
      v.phone ? `Phone: ${v.phone}` : null,
      `Core capability: ${v.cap}`,
      v.sub ? `Discipline: ${v.sub}` : null,
      v.subSub ? `Focus area: ${v.subSub}` : null,
      `Follow-up opt-in: ${v.followup}`,
      `Capability updates opt-in: ${v.updates}`,
    ].filter(Boolean);
    const text = `Hi JONGO team,\n\nI'd like to discuss a project.\n\nProject summary:\n${v.notes}\n\n${infoLines.join('\n')}\n\nLooking forward to talking soon,\n${v.fullName}`;
    return { text, href: `https://wa.me/${JONGO_WHATSAPP_DIGITS}?text=${encodeURIComponent(text)}` };
  }

  function autoGrowNotes() {
    projectNotes.style.height = 'auto';
    projectNotes.style.height = `${Math.max(74, projectNotes.scrollHeight)}px`;
  }

  function refreshPreview() {
    const meta = document.querySelector('#emailPreview .email-meta');
    const wa = buildWhatsAppData();
    if (quickWhatsAppLink) quickWhatsAppLink.href = wa.href;
    if (currentChannel === 'whatsapp') {
      meta.innerHTML = `<div><strong>WhatsApp To:</strong> ${JONGO_PHONE_DISPLAY}</div><div><strong>Prefilled chat:</strong> Ready to send inside WhatsApp</div>`;
      document.getElementById('prevBody').textContent = wa.text;
      openMailClient.href = wa.href;
    } else {
      const d = buildEmailData();
      meta.innerHTML = `<div><strong>To:</strong> connect@jongo.co</div><div><strong>From:</strong> ${d.email}</div><div><strong>Subject:</strong> ${d.subject}</div>`;
      document.getElementById('prevBody').textContent = d.body;
      openMailClient.href = d.mailto;
    }
  }

  function setMode(mode) {
    toast.textContent = '';
    const actionLabel = currentChannel === 'whatsapp' ? 'Open WhatsApp Chat' : 'Send Project Brief';
    if (mode === 'collapsed') {
      closePhoneMenu();
      collapse.classList.remove('is-open'); collapse.setAttribute('aria-hidden', 'true');
      startLabel.textContent = 'Start your project'; hideBtn.classList.remove('is-visible');
    } else if (mode === 'form') {
      collapse.classList.add('is-open'); collapse.setAttribute('aria-hidden', 'false');
      formEl.style.display = 'grid'; emailPreview.classList.remove('is-visible');
      tabForm.classList.add('is-active'); tabForm.setAttribute('aria-selected', 'true');
      tabEmail.classList.remove('is-active'); tabEmail.setAttribute('aria-selected', 'false');
      startLabel.textContent = actionLabel; hideBtn.classList.add('is-visible');
      requestAnimationFrame(autoGrowNotes);
    } else {
      refreshPreview();
      collapse.classList.add('is-open'); collapse.setAttribute('aria-hidden', 'false');
      formEl.style.display = 'none'; emailPreview.classList.add('is-visible');
      tabEmail.classList.add('is-active'); tabEmail.setAttribute('aria-selected', 'true');
      tabForm.classList.remove('is-active'); tabForm.setAttribute('aria-selected', 'false');
      startLabel.textContent = actionLabel; hideBtn.classList.add('is-visible');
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
    if (currentChannel === 'whatsapp') {
      refreshPreview();
      const link = document.createElement('a');
      link.href = buildWhatsAppData().href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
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

  copyEmailBtn.addEventListener('click', async () => {
    const isWa = currentChannel === 'whatsapp';
    const d = buildEmailData();
    const text = isWa
      ? buildWhatsAppData().text
      : `To: connect@jongo.co\nSubject: ${d.subject}\n\n${d.body}`;
    let copied = false;
    try {
      copied = await Promise.race([
        navigator.clipboard.writeText(text).then(() => true).catch(() => false),
        new Promise((resolve) => setTimeout(() => resolve(false), 700)),
      ]);
    } catch (_) {}
    if (!copied) copied = fallbackCopy(text);
    toast.style.color = copied ? '#31d795' : '#ff8701';
    toast.textContent = copied
      ? (isWa ? 'Copied formatted WhatsApp message to clipboard.' : 'Copied formatted inquiry email to clipboard.')
      : 'Select and copy the preview text above.';
  });

  copyPhoneBtn?.addEventListener('click', async () => {
    let copied = false;
    try { await navigator.clipboard.writeText(JONGO_PHONE_DISPLAY); copied = true; } catch (_) {}
    if (!copied) copied = fallbackCopy(JONGO_PHONE_DISPLAY);
    if (!copied) return;
    copyPhoneBtn.classList.add('is-copied');
    copyPhoneLabel.textContent = 'Copied';
    setTimeout(() => {
      copyPhoneBtn.classList.remove('is-copied');
      copyPhoneLabel.textContent = 'Copy';
    }, 2000);
  });

  projectNotes?.addEventListener('input', autoGrowNotes);

  function setChannel(ch) {
    currentChannel = ch;
    document.querySelectorAll('.channel-btn').forEach((btn) => {
      const active = btn.dataset.channel === ch;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (card) card.dataset.channel = ch;
    const isWa = ch === 'whatsapp';
    if (paneCall) paneCall.hidden = ch !== 'call';
    if (ch === 'call') {
      if (modeBadge) { modeBadge.textContent = 'Call'; modeBadge.className = 'mode-pill mode-pill--call'; }
      return;
    }
    if (modeBadge) {
      modeBadge.textContent = isWa ? 'WhatsApp' : 'Email';
      modeBadge.className = isWa ? 'mode-pill mode-pill--wa' : 'mode-pill';
    }
    tabEmail.textContent = isWa ? 'Preview Message' : 'Preview Email';
    if (emailReqStar) emailReqStar.hidden = isWa;
    document.getElementById('workEmail').required = !isWa;
    if (quickWhatsAppLink) quickWhatsAppLink.hidden = !isWa;
    if (copyEmailBtn) copyEmailBtn.textContent = isWa ? 'Copy WhatsApp Text' : 'Copy Email Text';
    if (openMailClient) openMailClient.textContent = isWa ? 'Open WhatsApp Chat ↗' : 'Open in Mail App ↗';
    refreshPreview();
    setMode(collapse.classList.contains('is-open')
      ? (emailPreview.classList.contains('is-visible') ? 'preview' : 'form')
      : 'collapsed');
  }

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('.channel-btn');
    if (!btn) return;
    event.preventDefault();
    setChannel(btn.dataset.channel);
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
    coreCustom.value = '';
    coreSel.dispatchEvent(new Event('change', { bubbles: true }));
    subSel.value = ''; subSubSel.value = '';
    subCustom.value = ''; subSubCustom.value = '';
    toggleSlot(slotSubCustom, false); toggleSlot(slotSubSub, false); toggleSlot(slotSubSubCustom, false);
    if (banner) banner.hidden = true;
    setMode('form');
    refreshPreview();
  }

  function clearForm() {
    ['firstName', 'lastName', 'workEmail', 'subFieldCustom', 'subSubCustom'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    if (phoneNumber) phoneNumber.value = '';
    if (phoneCodeInput) phoneCodeInput.value = '91';
    if (projectNotes) projectNotes.value = '';
    document.getElementById('consentFollowup').checked = true;
    document.getElementById('consentUpdates').checked = false;
    document.getElementById('workEmail').removeAttribute('aria-invalid');
    toast.textContent = '';
    if (banner) banner.hidden = true;
    resetCascade();
    autoGrowNotes();
    document.getElementById('firstName')?.focus({ preventScroll: true });
  }
  document.getElementById('clearFormBtn')?.addEventListener('click', clearForm);
  document.getElementById('prefillClearBtn')?.addEventListener('click', clearForm);

  window.JongoInquiry = { open: openPrefilled, setMode, resetCascade, setChannel, autoGrowNotes, clear: clearForm };

  // Delegated routing: any clickable element with data-inquiry-cap opens the
  // shared brief dialog with its capability (and optional discipline/specific)
  // preselected. Capture phase runs before inline onclick stopPropagation()
  // handlers on service-row CTAs.
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-inquiry-cap]');
    if (!trigger) return;
    event.preventDefault();
    event.stopPropagation();
    document.getElementById('methodDialog')?.classList.remove('is-open');
    const prefill = {
      capability: trigger.dataset.inquiryCap,
      discipline: trigger.dataset.inquirySub,
      specific: trigger.dataset.inquirySpecific,
    };
    if (window.JongoInquiryDialog) window.JongoInquiryDialog.open(trigger, prefill);
    else openPrefilled(prefill);
  }, true);

  // Clicking anywhere else on a capability/preview card body (not the top-right
  // "Preview →" hint and not a suboption pill) prefills the brief to that
  // card's stage — capability + discipline, leaving the specific level open.
  document.addEventListener('click', (event) => {
    const card = event.target.closest('.card[data-preview], .agent-card');
    if (!card) return;
    if (event.target.closest('a, button, .agent-expand-hint')) return;
    const source = card.querySelector('.tech-tag[data-inquiry-cap], .mini-action[data-inquiry-cap], [data-inquiry-cap]');
    if (!source) return;
    event.preventDefault();
    const prefill = {
      capability: source.dataset.inquiryCap,
      discipline: source.dataset.inquirySub,
    };
    if (window.JongoInquiryDialog) window.JongoInquiryDialog.open(card, prefill);
    else openPrefilled(prefill);
  });

  refreshPreview();
  autoGrowNotes();
})();
