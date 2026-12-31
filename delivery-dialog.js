/*
 * Delivery cards: clicking a card opens the full engineering method sheet.
 */
(function () {
  const methods = window.JONGO_DELIVERY_METHODS;
  if (!methods) return;
  let dialog = document.getElementById('methodDialog');
  let closeTimer = null;
  let lastTrigger = null;

  if (!dialog) {
    dialog = document.createElement('div');
    dialog.className = 'method-dialog';
    dialog.id = 'methodDialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'methodSheetTitle');
    dialog.hidden = true;
    document.body.appendChild(dialog);
  }
  const brandSrc = document.querySelector('.brand__wordmark')?.getAttribute('src') || 'assets/jongo-wordmark-opt.webp';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function getEntry(card) {
    const [capKey, stepKey] = (card.dataset.delivery || '').split(':');
    const cap = methods[capKey];
    const step = cap && cap.steps[stepKey];
    return cap && step ? { cap, step } : null;
  }

  function showDialog(card) {
    const entry = getEntry(card);
    if (!entry) return;
    const { cap, step } = entry;
    clearTimeout(closeTimer);
    lastTrigger = card;
    card.setAttribute('aria-expanded', 'true');
    dialog.innerHTML = `
      <div class="method-sheet">
        <button class="method-sheet__close" type="button" aria-label="Close method sheet">×</button>
        <img class="dialog-brand" src="${esc(brandSrc)}" alt="JONGO" width="920" height="316" decoding="async">
        <div class="method-sheet__kicker">${esc(cap.num || '')} ${esc(cap.label)} · ${esc(step.title)}</div>
        <h2 class="method-sheet__title" id="methodSheetTitle">${esc(step.title)}: ${esc(cap.label)} method</h2>
        <p class="method-sheet__lead">${esc(step.lead)}</p>
        <div class="method-list">
          ${step.techniques.map((t, i) => `
            <div class="method-row">
              <span class="method-row__num">0${i + 1}</span>
              <div><h3 class="method-row__name">${esc(t.name)}</h3><p class="method-row__detail">${esc(t.detail)}</p></div>
              <span class="method-row__kind">${esc(t.kind)}</span>
            </div>`).join('')}
        </div>
        <div class="method-sheet__outcome"><span>OUTCOME</span>${esc(step.outcome)}</div>
        <a class="method-sheet__cta" href="#contact" data-inquiry-cap="${esc(cap.label)}">${esc(cap.cta)}</a>
      </div>`;
    dialog.hidden = false;
    void dialog.offsetWidth;
    dialog.classList.add('is-open');
    dialog.querySelector('.method-sheet__close')?.focus({ preventScroll: true });
  }

  function close() {
    if (dialog.hidden) return;
    dialog.classList.remove('is-open');
    closeTimer = setTimeout(() => { dialog.hidden = true; }, 200);
    lastTrigger?.setAttribute('aria-expanded', 'false');
    lastTrigger?.focus?.({ preventScroll: true });
    lastTrigger = null;
  }

  function wire(root) {
    const scope = root === document ? document.documentElement : root;
    if (!scope || scope.dataset.methodWired === '1') return;
    scope.dataset.methodWired = '1';
    scope.querySelectorAll('.delivery-card[data-delivery]').forEach((card) => {
      card.addEventListener('click', () => showDialog(card));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          showDialog(card);
        }
      });
    });
  }

  dialog.addEventListener('click', (event) => {
    if (event.target.closest('.method-sheet__close') || event.target === dialog) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { close(); return; }
    if (event.key === 'Tab' && !dialog.hidden) {
      const focusables = [...dialog.querySelectorAll('a, button')];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.JongoDeliveryDialog = { wire };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => wire(document));
  else wire(document);
})();
