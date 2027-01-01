"""Inject the inline cascading Project Inquiry Brief into #contact on every page."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    "index.html", "about/index.html", "capabilities/index.html", "services/index.html",
    "process/index.html", "web-development/index.html", "mobile-applications/index.html",
    "ai-automation/index.html", "ai-agents/index.html", "terms/index.html", "privacy/index.html",
]

FORM_HTML = '''        <div class="contact-band__channels">
      <div class="channel-switch" role="tablist" aria-label="Choose how to connect">
        <button type="button" class="channel-btn is-active" data-channel="email" role="tab" aria-selected="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
          Email
        </button>
        <button type="button" class="channel-btn" data-channel="whatsapp" role="tab" aria-selected="false">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.86 9.86 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.51-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.75 1.24 1.61 2.01 1.1.98 2.04 1.29 2.33 1.43.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z"/>
          </svg>
          WhatsApp
        </button>
        <button type="button" class="channel-btn" data-channel="call" role="tab" aria-selected="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          Call us
        </button>
      </div>
    </div>
    <div class="inquiry-collapse is-open" id="inquiryCollapse" aria-hidden="false">
          <div class="inquiry-inner">
            <div class="inquiry-card">
              <div class="inquiry-head">
                <div class="inquiry-head-title">Project Inquiry Brief <span class="mode-pill" id="modeBadge">Email</span></div>
                <div class="tab-switch" role="tablist">
                  <button class="tab-btn is-active" id="tabForm" type="button" role="tab" aria-selected="true" aria-controls="inquiryForm">Fill Form</button>
                  <button class="tab-btn" id="tabEmail" type="button" role="tab" aria-selected="false" aria-controls="emailPreview">Preview Email</button>
                </div>
              </div>

              <div class="prefill-banner" id="prefillBanner" role="status" hidden>
                <span id="prefillBannerText"></span>
                <button class="prefill-clear" id="prefillClearBtn" type="button">Clear form</button>
                <button class="prefill-dismiss" id="prefillDismiss" type="button" aria-label="Dismiss prefill notice">×</button>
              </div>

              <form id="inquiryForm" class="form-grid" role="tabpanel" aria-labelledby="tabForm" novalidate>
                <div class="field">
                  <label for="firstName">First Name</label>
                  <input id="firstName" type="text" placeholder="Enter your first name" autocomplete="given-name" />
                </div>
                <div class="field">
                  <label for="lastName">Last Name</label>
                  <input id="lastName" type="text" placeholder="Enter your last name" autocomplete="family-name" />
                </div>

                <div class="field field--full">
                  <label for="workEmail">Email Address <span class="req" id="emailReqStar">*</span></label>
                  <input id="workEmail" type="email" placeholder="you@company.com" required autocomplete="email" />
                </div>

                <div class="field field--full">
                  <label for="phoneNumber">Phone Number</label>
                  <div class="phone-field" id="phoneField">
                    <div class="phone-code-wrap">
                      <span class="phone-code-plus" aria-hidden="true">+</span>
                      <input id="phoneCodeInput" type="text" value="91" inputmode="numeric" autocomplete="tel-country-code" aria-label="Country code" />
                      <button class="phone-code-btn" id="phoneCodeBtn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Choose country from list">▾</button>
                    </div>
                    <input id="phoneNumber" type="tel" placeholder="Enter your phone number" autocomplete="tel-national" />
                    <div class="phone-menu" id="phoneMenu" hidden>
                      <input class="phone-search" id="phoneSearch" type="text" placeholder="Search country or code" aria-label="Search country" autocomplete="off" />
                      <div class="phone-list" id="phoneList" role="listbox" aria-label="Countries"></div>
                    </div>
                  </div>
                </div>

                <div class="field field--full">
                  <label for="coreService">What core capability do you need? <span class="lvl-badge">Recommended</span></label>
                  <select id="coreService">
                    <option value="">Select capabilities</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile Applications">Mobile Applications</option>
                    <option value="AI Automation">AI Automation</option>
                    <option value="AI Agents">AI Agents</option>
                    <option value="Custom / Other">Custom / Other</option>
                  </select>
                </div>

                <div class="cascade-group">
                  <div class="cascade-slot" id="slotCoreCustom" aria-hidden="true">
                    <div class="cascade-inner">
                      <div class="cascade-box cascade-box--custom">
                        <div class="field">
                          <label for="coreCustom">Tell us what you need</label>
                          <input id="coreCustom" type="text" placeholder="e.g., Internal ERP portal, brand system, or something else" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="cascade-slot" id="slotSubfield" aria-hidden="true">
                    <div class="cascade-inner">
                      <div class="cascade-box">
                        <div class="field">
                          <label for="subField" id="subFieldLabel">Which discipline fits best?</label>
                          <select id="subField"><option value="">Select a discipline (optional)</option></select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="cascade-slot" id="slotSubfieldCustom" aria-hidden="true">
                    <div class="cascade-inner">
                      <div class="cascade-box cascade-box--custom">
                        <div class="field">
                          <label for="subFieldCustom">Specify your custom discipline</label>
                          <input id="subFieldCustom" type="text" placeholder="e.g., Internal ERP portal or custom integration" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="cascade-slot" id="slotSubSub" aria-hidden="true">
                    <div class="cascade-inner">
                      <div class="cascade-box cascade-box--l3">
                        <div class="field">
                          <label for="subSubField">
                            <span id="subSubLabelText">Exact focus area</span>
                            <span class="lvl-badge lvl-badge--cyan">Specific</span>
                          </label>
                          <select id="subSubField"><option value="">Choose the closest match (optional)</option></select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="cascade-slot" id="slotSubSubCustom" aria-hidden="true">
                    <div class="cascade-inner">
                      <div class="cascade-box cascade-box--custom">
                        <div class="field">
                          <label for="subSubCustom">Specify your custom focus</label>
                          <input id="subSubCustom" type="text" placeholder="Describe the exact deliverable or feature you need" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="field field--full">
                  <label for="hearAbout">How did you hear about us?</label>
                  <input id="hearAbout" type="text" placeholder="Google, LinkedIn, referral…" />
                </div>

                <div class="field field--full">
                  <label for="projectNotes">Message / Project Summary</label>
                  <textarea id="projectNotes" placeholder="Tell us what you want to build or automate."></textarea>
                </div>

                <div class="consent-footer">
                  <div class="consent-list">
                    <label class="consent-row">
                      <input id="consentFollowup" type="checkbox" checked />
                      <span>Yes, email me a reply and scheduling options regarding this inquiry.</span>
                    </label>
                    <label class="consent-row">
                      <input id="consentUpdates" type="checkbox" />
                      <span>Optional: keep me posted on relevant JONGO notes and capability updates.</span>
                    </label>
                  </div>
                  <button class="clear-form-btn" id="clearFormBtn" type="button">Clear form</button>
                </div>

              </form>

              <div class="email-preview" id="emailPreview" role="tabpanel" aria-labelledby="tabEmail">
                <div class="email-meta">
                  <div><strong>To:</strong> connect@jongo.co</div>
                  <div><strong>From:</strong> <span id="prevFrom">you@company.com</span></div>
                  <div><strong>Subject:</strong> <span id="prevSubject">Project Inquiry — JONGO</span></div>
                </div>
                <pre class="email-body" id="prevBody"></pre>
                <div class="preview-tools">
                  <button class="mini-action" id="copyEmailBtn" type="button">Copy Email Text</button>
                  <a class="mini-action" id="openMailClient" href="mailto:connect@jongo.co">Open in Mail App ↗</a>
                </div>
              </div>

              <div class="status-toast" id="statusToast" role="status" aria-live="polite"></div>
              <div class="inquiry-actions">
                <button class="button button--gradient inquiry-submit" id="startProjectBtn" type="button">
                  <span id="startBtnLabel">Send Project Brief</span> <span aria-hidden="true">↗</span>
                </button>
                <a class="mini-action" id="quickWhatsAppLink" href="https://wa.me/917041115402?text=" target="_blank" rel="noopener noreferrer" hidden>Open WhatsApp directly ↗</a>
              </div>

              <div class="call-pane" id="paneCall" hidden>
                <div class="call-card-box">
                  <div class="call-eyebrow">DIRECT LINE</div>
                  <div class="call-number-row">
                    <p class="call-number" id="jongoPhoneDisplay">+91 70411 15402</p>
                    <button class="copy-phone-btn" id="copyPhoneBtn" type="button" aria-label="Copy phone number +91 70411 15402">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                      <span id="copyPhoneLabel">Copy</span>
                    </button>
                  </div>
                  <div class="call-cta-row">
                    <a class="button button--gradient call-dial-btn" href="tel:+917041115402">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                      Call +91 70411 15402
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>'''


def upgrade(contact_html):
    if 'id="inquiryCollapse"' in contact_html:
        return contact_html
    contact_html = contact_html.replace(
        '        <div class="contact-band__actions">',
        FORM_HTML + '\n        <div class="contact-band__actions">', 1)
    contact_html = contact_html.replace(
        '<a class="contact-band__email" href="mailto:connect@jongo.co">connect@jongo.co</a>',
        '<a class="contact-band__email" href="mailto:connect@jongo.co">connect@jongo.co</a>\n            <button class="hide-form-btn is-visible" id="hideFormBtn" type="button">Hide form</button>', 1)
    contact_html = contact_html.replace('>Open Gmail &#8599;</a>', '>Prefer Gmail? &#8599;</a>', 1)
    return contact_html


def add_assets(s, prefix=""):
    if f'href="{prefix}inquiry-form.css"' not in s:
        s = s.replace(f'<link rel="stylesheet" href="{prefix}styles.css">',
                      f'<link rel="stylesheet" href="{prefix}styles.css">\n  <link rel="stylesheet" href="{prefix}inquiry-form.css">', 1)
    if f'src="{prefix}inquiry-form.js"' not in s:
        s = s.replace(f'<script src="{prefix}frame-hub.js',
                      f'<script src="{prefix}inquiry-form.js" defer></script>\n  <script src="{prefix}inquiry-dialog.js" defer></script>\n  <script src="{prefix}frame-hub.js', 1)
    return s


for rel in PAGES:
    p = ROOT / rel
    s = p.read_text()
    prefix = "" if rel == "index.html" else "../"
    s, n = re.subn(r'<section class="contact-band section-shell" id="contact".*?      </section>',
                   lambda m: upgrade(m.group(0)), s, count=1, flags=re.S)
    assert n == 1, f"#contact not found in {rel}"
    s = add_assets(s, prefix)
    p.write_text(s)
    print("upgraded", rel, len(s))
