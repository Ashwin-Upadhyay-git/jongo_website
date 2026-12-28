(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = document.getElementById('wmStage');
  if (!stage) return;
  const items = Array.from(stage.querySelectorAll('.wm-ink'));

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function updateWordmark() {
    if (reduced) {
      items.forEach((el) => (el.style.transform = 'none'));
      return;
    }
    const sr = stage.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh - sr.top) / Math.max(1, sr.height * 0.95));
    const count = items.length;
    const spread = count > 1 ? 0.42 : 0;

    items.forEach((el, i) => {
      const start = count > 1 ? (i / (count - 1)) * spread : 0;
      const localP = easeOutCubic(clamp((p - start) / (1 - spread)));
      const yPct = lerp(105, 0, localP);
      el.style.transform = localP >= 0.999 ? 'none' : `translateY(${yPct.toFixed(2)}%)`;
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        updateWordmark();
        ticking = false;
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updateWordmark, { passive: true });

  updateWordmark();
})();
