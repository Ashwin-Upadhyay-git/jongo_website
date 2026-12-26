(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const listWrap = document.getElementById('listWrap');
  const railFill = document.getElementById('railFill');
  const railDot = document.getElementById('railDot');
  const rows = Array.from(document.querySelectorAll('.tech-row'));

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  let passedIndex = 0;

  function applyState(activeIdx, p) {
    if (activeIdx > passedIndex) passedIndex = activeIdx;
    rows.forEach((row, i) => {
      const isActive = i === activeIdx;
      row.classList.toggle('is-active', isActive);
      row.classList.toggle('is-passed', i <= passedIndex);
      const trigger = row.querySelector('.row-trigger');
      isActive ? trigger.setAttribute('aria-current', 'true') : trigger.removeAttribute('aria-current');
    });
    railFill.style.transform = `scaleY(${clamp(p).toFixed(4)})`;
    railDot.style.top = `${(clamp(p) * 100).toFixed(2)}%`;
  }

  function updateFromScroll() {
    if (reduced) {
      applyState(0, 0);
      return;
    }
    const rect = listWrap.getBoundingClientRect();
    // 100% pure scroll-position mapping — ZERO auto-loop timers
    const p = clamp((window.innerHeight * 0.56 - rect.top) / Math.max(1, rect.height));
    const activeIdx = Math.min(rows.length - 1, Math.floor(clamp(p, 0, 0.999) * rows.length));
    applyState(activeIdx, p);
  }

  rows.forEach((row, i) => {
    row.querySelector('.row-trigger').addEventListener('click', () => {
      const rect = listWrap.getBoundingClientRect();
      const targetP = (i + 0.5) / rows.length;
      const targetY = window.scrollY + rect.top - (window.innerHeight * 0.56 - targetP * rect.height);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { updateFromScroll(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener('resize', updateFromScroll, { passive: true });

  updateFromScroll();
})();
