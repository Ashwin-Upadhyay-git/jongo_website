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
        <div class="connect-bar">
          <div class="inquiry-dialog__kicker" id="inquiryDialogTitle">Let’s connect</div>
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
    window.JongoInquiry?.setChannel?.('email');
    if (prefill) window.JongoInquiry?.open(prefill);
    else window.JongoInquiry?.resetCascade?.();
    window.JongoInquiry?.autoGrowNotes?.();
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
