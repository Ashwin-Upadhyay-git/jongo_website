/*
 * Project Inquiry Brief dialog.
 * Reuses the exact #contact form by relocating its .inquiry-collapse node into
 * a method-sheet-style dialog and returning it on close, so every listener,
 * ID, cascade, prefill and mailto behavior stays single-source and identical.
 */
(function () {
  const collapse = document.getElementById('inquiryCollapse');
  if (!collapse) return;
  const originalParent = collapse.parentElement;
  const originalNext = collapse.nextSibling;

  const brandSrc = document.querySelector('.brand__wordmark')?.getAttribute('src') || 'assets/jongo-wordmark-opt.webp';

  let dialog = document.getElementById('inquiryDialog');
  if (!dialog) {
    dialog = document.createElement('div');
    dialog.className = 'inquiry-dialog';
    dialog.id = 'inquiryDialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'inquiryDialogTitle');
    dialog.hidden = true;
    dialog.innerHTML = `
      <div class="inquiry-dialog__sheet">
        <button class="inquiry-dialog__close" type="button" aria-label="Close inquiry form">×</button>
        <img class="dialog-brand" src="${brandSrc}" alt="JONGO" width="920" height="316" decoding="async">
        <div class="inquiry-dialog__kicker" id="inquiryDialogTitle">Let’s connect</div>
        <div class="inquiry-dialog__mount" id="inquiryModalMount"></div>
      </div>`;
    document.body.appendChild(dialog);
  }
  const mount = dialog.querySelector('#inquiryModalMount');
  let isOpen = false;
  let closeTimer = 0;
  let lastTrigger = null;

  function open(trigger, prefill) {
    clearTimeout(closeTimer);
    lastTrigger = trigger || null;
    document.getElementById('methodDialog')?.classList.remove('is-open');
    if (collapse.parentElement !== mount) mount.appendChild(collapse);
    dialog.hidden = false;
    document.documentElement.classList.add('inquiry-modal-open');
    isOpen = true;
    void dialog.offsetWidth;
    dialog.classList.add('is-open');
    if (prefill) window.JongoInquiry?.open(prefill);
    else window.JongoInquiry?.resetCascade?.();
    window.dispatchEvent(new Event('jongo:home-ready'));
    requestAnimationFrame(() => {
      const target = collapse.classList.contains('is-open')
        ? document.getElementById('workEmail')
        : document.getElementById('startProjectBtn');
      target?.focus({ preventScroll: true });
    });
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    dialog.classList.remove('is-open');
    closeTimer = setTimeout(() => {
      dialog.hidden = true;
      if (collapse.parentElement !== originalParent) {
        originalParent.insertBefore(collapse, originalNext && originalNext.parentNode === originalParent ? originalNext : null);
      }
      document.documentElement.classList.remove('inquiry-modal-open');
      window.dispatchEvent(new Event('jongo:home-ready'));
      lastTrigger?.focus?.({ preventScroll: true });
      lastTrigger = null;
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200);
  }

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('.inquiry-dialog__close')) close();
  });
  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;
    if (event.key === 'Escape') { close(); return; }
    if (event.key === 'Tab') {
      const focusables = [...dialog.querySelectorAll('a[href], button, input, select, textarea')]
        .filter((el) => !el.disabled && el.offsetParent !== null && !el.closest('.cascade-slot:not(.is-visible)'));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // General contact CTAs ("Let's talk", "Start your project", "Book a quick
  // intro", "Discuss your scope", "Kick off step 01", "Start a conversation")
  // open the dialog instead of scrolling to the bottom or launching bare mailto.
  // Capability-specific [data-inquiry-cap] triggers are routed by inquiry-form.js.
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('a[href="#contact"], [data-open-inquiry], a[href="mailto:connect@jongo.co"].button--gradient');
    if (!trigger || trigger.hasAttribute('data-inquiry-cap')) return;
    // Capture phase intercepts before global smooth-anchor handlers scroll the page.
    event.preventDefault();
    event.stopPropagation();
    open(trigger);
  }, true);

  window.JongoInquiryDialog = { open, close, isOpen: () => isOpen };
})();
