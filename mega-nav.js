/*
 * E2M-style supersection hover mega-menu for the 4 core capability nav items.
 * 110ms open delay, 180ms close grace, 40ms switch when already open.
 * Data source: window.JONGO_CAPABILITIES (capabilities-data.js).
 */
(function () {
  const data = window.JONGO_CAPABILITIES;
  const megaPanel = document.getElementById('megaPanel');
  const navItems = [...document.querySelectorAll('.nav-item')];
  if (!data || !megaPanel || !navItems.length) return;

  const CAP_URL = { web: '/web-development', mobile: '/mobile-applications', automation: '/ai-automation', agents: '/ai-agents' };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Mobile/touch accordion: full discipline + sub-field layer inside the dropdown.
  navItems.forEach((item) => {
    const c = data[item.dataset.cap];
    if (!c) return;
    const url = CAP_URL[item.dataset.cap];
    const acc = document.createElement('button');
    acc.className = 'nav-acc-btn';
    acc.type = 'button';
    acc.setAttribute('aria-expanded', 'false');
    acc.setAttribute('aria-label', `Explore ${c.title} disciplines`);
    acc.textContent = '+';
    const body = document.createElement('div');
    body.className = 'nav-acc-body';
    body.innerHTML = `<div class="nav-acc-inner">${c.solutions.map((s) => `
      <a class="nav-acc-cat" href="${url}#sol-${esc(s.id)}">${esc(s.title)}</a>
      <div class="nav-acc-subs">${s.subfields.map((sf) => `<span class="nav-acc-tag">${esc(sf)}</span>`).join('')}</div>`).join('')}
    </div>`;
    item.appendChild(acc);
    item.appendChild(body);
    acc.addEventListener('click', () => {
      const open = !item.classList.contains('is-acc-open');
      item.classList.toggle('is-acc-open', open);
      acc.setAttribute('aria-expanded', String(open));
      acc.textContent = open ? '−' : '+';
    });
  });

  let openTimer = null;
  let closeTimer = null;
  let activeKey = null;
  const megaCache = new Map();

  function renderMega(key) {
    const c = data[key];
    const url = CAP_URL[key];
    const subCount = c.solutions.reduce((sum, s) => sum + s.subfields.length, 0);
    megaPanel.style.setProperty('--mega-accent', c.accent);
    megaPanel.style.setProperty('--mega-accent-ink', c.accentInk);
    let markup = megaCache.get(key);
    if (markup === undefined) {
      markup = `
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
      megaCache.set(key, markup);
    }
    if (megaPanel.innerHTML !== markup) megaPanel.innerHTML = markup;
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
    if (event.key === 'Escape') closeMega();
  });
  document.addEventListener('pointerdown', (event) => {
    if (activeKey && !event.target.closest('.header-inner')) closeMega();
  });
})();
