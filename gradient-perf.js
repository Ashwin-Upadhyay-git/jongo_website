/*
 * Pause ALL decorative infinite animations while off-screen or while the tab
 * is hidden, without resetting their animation position (animation-play-state),
 * so scroll-in never jumps. Detection runs once per DOM/view change, never
 * during a scroll frame.
 */
(function () {
  const root = document.documentElement;
  root.classList.add('gradient-perf');
  const observed = new WeakSet();

  function animatedElements() {
    // Scan every element once at load so no animated text is missed; only
    // elements with a real CSS animation are registered with the observer.
    return document.querySelectorAll('*');
  }

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('gradient-live', entry.isIntersecting));
    }, { rootMargin: '120px 0px' });
  }

  function scan(host) {
    const base = host || document;
    const list = host ? base.querySelectorAll('*') : animatedElements();
    for (let i = 0; i < list.length; i += 1) {
      const el = list[i];
      if (observed.has(el)) continue;
      const name = getComputedStyle(el).animationName;
      if (!name || name === 'none') continue;
      observed.add(el);
      el.dataset.jAnim = '1';
      if (io) io.observe(el);
      else el.classList.add('gradient-live');
    }
  }

  function setHidden(hidden) {
    root.classList.toggle('jongo-anim-paused', hidden);
  }
  document.addEventListener('visibilitychange', () => setHidden(document.hidden));
  setHidden(document.hidden);

  window.JongoGradientPerf = { scan };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scan());
  else scan();
  window.addEventListener('jongo:home-ready', () => scan());
})();
