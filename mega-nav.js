/*
 * E2M-style supersection hover mega-menu and mobile accordion drawer.
 * Desktop: 110ms open delay, 180ms close grace, 40ms switch when already open.
 * Data source: window.JONGO_CAPABILITIES (capabilities-data.js).
 */
(function () {
  const data = window.JONGO_CAPABILITIES;
  const megaPanel = document.getElementById('megaPanel');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navItems = [...document.querySelectorAll('.nav-item')];
  const menuToggle = document.querySelector('.menu-toggle');
  if (!data || !megaPanel || !navItems.length) return;

  const CAP_URL = { web: '/web-development', mobile: '/mobile-applications', automation: '/ai-automation', agents: '/ai-agents' };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  let openTimer = null;
  let closeTimer = null;
  let activeKey = null;

  function renderMega(key) {
    const c = data[key];
    const url = CAP_URL[key];
    const subCount = c.solutions.reduce((sum, s) => sum + s.subfields.length, 0);
    megaPanel.style.setProperty('--mega-accent', c.accent);
    megaPanel.style.setProperty('--mega-accent-ink', c.accentInk);
    megaPanel.innerHTML = `
      <div class="mega-grid">
        <div class="mega-categories">
          ${c.solutions.map((s) => `
            <div class="mega-cat">
              <a class="mega-cat-head" href="${url}#sol-${esc(s.id)}"><span>${esc(s.title)}</span><span class="mega-cat-arrow" aria-hidden="true">→</span></a>
              <div class="mega-sublist">
                ${s.subfields.map((sf) => `<a class="mega-subchip" href="${url}#sol-${esc(s.id)}">${esc(sf)}</a>`).join('')}
              </div>
            </div>`).join('')}
        </div>
        <div class="mega-spotlight">
          <div>
            <div class="mega-spotlight__eyebrow">${esc(c.num)} — OVERVIEW</div>
            <div class="mega-spotlight__title">${esc(c.title)}</div>
            <p class="mega-spotlight__copy">${esc(c.tagline)}</p>
            <div class="mega-spotlight__meta">${c.solutions.length} disciplines · ${subCount} sub-fields</div>
          </div>
          <a class="mega-spotlight__cta" href="${url}">Explore ${esc(c.title.split(' ')[0])} ↗</a>
        </div>
      </div>`;
  }

  function openMega(key) {
    clearTimeout(closeTimer);
    if (activeKey === key && megaPanel.classList.contains('is-open')) return;
    activeKey = key;
    renderMega(key);
    navItems.forEach((item) => {
      const match = item.dataset.cap === key;
      item.classList.toggle('is-open', match);
      item.querySelector('.nav-trigger')?.setAttribute('aria-expanded', String(match));
    });
    megaPanel.classList.add('is-open');
  }

  function closeMega() {
    clearTimeout(openTimer);
    activeKey = null;
    megaPanel.classList.remove('is-open');
    navItems.forEach((item) => {
      item.classList.remove('is-open');
      item.querySelector('.nav-trigger')?.setAttribute('aria-expanded', 'false');
    });
  }

  navItems.forEach((item) => {
    const key = item.dataset.cap;
    item.addEventListener('mouseenter', () => {
      clearTimeout(closeTimer);
      openTimer = setTimeout(() => openMega(key), activeKey ? 40 : 110);
    });
    item.addEventListener('mouseleave', () => {
      clearTimeout(openTimer);
      closeTimer = setTimeout(closeMega, 180);
    });
    item.querySelector('.nav-trigger')?.addEventListener('focus', () => openMega(key));
  });
  megaPanel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  megaPanel.addEventListener('mouseleave', () => { closeTimer = setTimeout(closeMega, 180); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { closeMega(); closeDrawer(); }
  });
  document.addEventListener('pointerdown', (event) => {
    if (activeKey && !event.target.closest('.header-inner')) closeMega();
  });

  // ---------- Mobile accordion drawer ----------
  if (mobileDrawer) {
    mobileDrawer.innerHTML = Object.entries(data).map(([key, c]) => {
      const url = CAP_URL[key];
      return `
        <div class="mob-acc" data-mob-cap="${key}">
          <button class="mob-acc-btn" type="button" aria-expanded="false">
            <span style="display:inline-flex;align-items:center;gap:8px;"><span style="width:7px;height:7px;border-radius:50%;background:${c.accent};"></span>${esc(c.title)}</span>
            <span aria-hidden="true">+</span>
          </button>
          <div class="mob-acc-body"><div class="mob-acc-inner">
            <a class="mob-cat-label" href="${url}" style="color:var(--ink);">View full ${esc(c.title)} page →</a>
            ${c.solutions.map((s) => `
              <a class="mob-cat-label" href="${url}#sol-${esc(s.id)}">${esc(s.title)}</a>
              <div class="mob-sub-wrap">${s.subfields.map((sf) => `<span class="mob-sub-tag">${esc(sf)}</span>`).join('')}</div>
            `).join('')}
          </div></div>
        </div>`;
    }).join('') + `
      <div class="mob-footer-row">
        <a href="/about">About</a>
        <a href="/capabilities">Capabilities</a>
        <a href="/services">Services</a>
        <a href="/process">Process</a>
      </div>`;

    function closeDrawer() {
      mobileDrawer.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Open navigation');
    }
    mobileDrawer.addEventListener('click', (event) => {
      const accBtn = event.target.closest('.mob-acc-btn');
      if (accBtn) {
        const acc = accBtn.parentElement;
        const open = !acc.classList.contains('is-open');
        acc.classList.toggle('is-open', open);
        accBtn.setAttribute('aria-expanded', String(open));
        return;
      }
      if (event.target.closest('a')) closeDrawer();
    });
    menuToggle?.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    document.addEventListener('pointerdown', (event) => {
      if (mobileDrawer.classList.contains('is-open') && !event.target.closest('.header-inner') && !event.target.closest('.mobile-drawer')) closeDrawer();
    });
  }
})();
