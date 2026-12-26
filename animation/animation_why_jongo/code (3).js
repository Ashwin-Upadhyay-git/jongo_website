(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap = document.getElementById('spotlightWrap');
  const railFill = document.getElementById('railFill');
  const railDot = document.getElementById('railDot');
  const items = Array.from(document.querySelectorAll('.spotlight-item'));

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

  function applyState(activeIdx, p) {
    items.forEach((btn, i) => {
      const isActive = i === activeIdx;
      btn.classList.toggle('is-active', isActive);
      isActive ? btn.setAttribute('aria-current', 'true') : btn.removeAttribute('aria-current');
    });
    railFill.style.transform = `scaleY(${clamp(p).toFixed(4)})`;
    railDot.style.top = `${(clamp(p) * 100).toFixed(2)}%`;
  }

  function updateFromScroll() {
    if (reduced) {
      applyState(0, 0);
      return;
    }
    const rect = wrap.getBoundingClientRect();
    const vh = window.innerHeight;
    // 100% pure scroll-position mapping — ZERO auto-loop timers
    const p = clamp((vh * 0.58 - rect.top) / Math.max(1, rect.height));
    const activeIdx = Math.min(items.length - 1, Math.floor(clamp(p, 0, 0.999) * items.length));
    applyState(activeIdx, p);
  }

  // Clicking any pillar scrolls smoothly to bring it under the glowing dot
  items.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      const rect = wrap.getBoundingClientRect();
      const targetP = (i + 0.5) / items.length;
      const targetY = window.scrollY + rect.top - (window.innerHeight * 0.58 - targetP * rect.height);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        updateFromScroll();
        ticking = false;
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updateFromScroll, { passive: true });

  updateFromScroll();
})();
