/*
 * Pause decorative moving gradients while off-screen without resetting their
 * animation position (animation-play-state), so scroll-in never jumps.
 */
(function () {
  const SELECTOR = '.grad-text, .gradient-text, .hero-title__accent-copy, .contact-band__real, .tech-tag-label, .row-title, .service-row-cta';
  document.documentElement.classList.add('gradient-perf');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('gradient-live', entry.isIntersecting));
  }, { rootMargin: '120px 0px' });

  function scan(root) {
    (root || document).querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
  }
  window.JongoGradientPerf = { scan };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scan());
  else scan();
})();
