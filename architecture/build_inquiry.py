"""Inject the inline cascading Project Inquiry Brief into #contact on every page."""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    "index.html", "about/index.html", "capabilities/index.html", "services/index.html",
    "process/index.html", "web-development/index.html", "mobile-applications/index.html",
    "ai-automation/index.html", "ai-agents/index.html", "terms/index.html", "privacy/index.html",
]

FORM_HTML = '''        <div class="inquiry-collapse is-open" id="inquiryCollapse" aria-hidden="false">
          <div class="inquiry-inner">
            <div class="inquiry-card">
              <div class="inquiry-head">
                <div class="inquiry-head-title">Project Inquiry Brief</div>
                <div class="tab-switch" role="tablist">
                  <button class="tab-btn is-active" id="tabForm" type="button" role="tab" aria-selected="true" aria-controls="inquiryForm">Fill Form</button>
                  <button class="tab-btn" id="tabEmail" type="button" role="tab" aria-selected="false" aria-controls="emailPreview">Preview Email</button>
                </div>
              </div>

              <div class="prefill-banner" id="prefillBanner" role="status" hidden>
                <span id="prefillBannerText"></span>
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
                  <label for="workEmail">Email Address <span class="req">*</span></label>
                  <input id="workEmail" type="email" placeholder="you@company.com" required autocomplete="email" aria-describedby="emailHelper" />
                  <p class="field-helper" id="emailHelper">We’ll reply to this address; your mail app sends from your own account to connect@jongo.co.</p>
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
                  <label for="websiteUrl">Website / Project Link</label>
                  <input id="websiteUrl" type="text" placeholder="yourcompany.com" />
                </div>

                <div class="field field--full">
                  <label for="coreService">What core capability do you need? <span class="lvl-badge">Recommended</span></label>
                  <select id="coreService">
                    <option value="">Pick one for now, you can add more later</option>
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
              <button class="button button--gradient inquiry-submit" id="startProjectBtn" type="button">
                <span id="startBtnLabel">Send Project Brief</span> <span aria-hidden="true">↗</span>
              </button>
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
