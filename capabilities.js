/*
 * Interactions for the 4 dedicated capability pages:
 * 0.5s dwell-hover / click-to-expand discipline previews, 680ms tech-pill
 * cycling label, FAQ accordion, and smooth in-view jump chips.
 */
(function () {
  const dwellTimers = new WeakMap();
  const cycleTimers = new WeakMap();

  function wire(root) {
    const scope = root === document ? document.documentElement : root;
    if (!scope || scope.dataset.capWired === '1') return;
    scope.dataset.capWired = '1';

    root.querySelectorAll('.sol-card').forEach((card) => {
      card.addEventListener('pointerenter', () => {
        if (card.classList.contains('is-expanded') || card.classList.contains('is-pinned')) return;
        card.classList.add('is-dwelling');
        dwellTimers.set(card, setTimeout(() => {
          card.classList.remove('is-dwelling');
          card.classList.add('is-expanded');
          card.setAttribute('aria-expanded', 'true');
        }, 500));
      });
      card.addEventListener('pointerleave', () => {
        clearTimeout(dwellTimers.get(card));
        card.classList.remove('is-dwelling');
        if (!card.classList.contains('is-pinned')) {
          card.classList.remove('is-expanded');
          card.setAttribute('aria-expanded', 'false');
        }
      });
      card.addEventListener('click', () => {
        clearTimeout(dwellTimers.get(card));
        card.classList.remove('is-dwelling');
        const pinned = !(card.classList.contains('is-expanded') && card.classList.contains('is-pinned'));
        card.classList.toggle('is-expanded', pinned);
        card.classList.toggle('is-pinned', pinned);
        card.setAttribute('aria-expanded', String(pinned));
      });
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); card.click(); }
      });
    });

    root.querySelectorAll('.tech-pill').forEach((pill) => {
      let cycle = [];
      try { cycle = JSON.parse(pill.dataset.cycle || '[]'); } catch (_) {}
      const floater = pill.querySelector('.tech-pill__float');
      if (!cycle.length || !floater) return;
      const start = () => {
        clearInterval(cycleTimers.get(pill));
        let idx = 0;
        floater.textContent = cycle[0];
        if (cycle.length > 1) {
          cycleTimers.set(pill, setInterval(() => {
            idx = (idx + 1) % cycle.length;
            floater.classList.add('is-swapping');
            setTimeout(() => {
              floater.textContent = cycle[idx];
              floater.classList.remove('is-swapping');
            }, 120);
          }, 680));
        }
      };
      const stop = () => clearInterval(cycleTimers.get(pill));
      pill.addEventListener('pointerenter', start);
      pill.addEventListener('focusin', start);
      pill.addEventListener('pointerleave', stop);
      pill.addEventListener('focusout', stop);
    });

    root.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const willOpen = !item.classList.contains('is-open');
        root.querySelectorAll('.faq-item.is-open').forEach((o) => {
          o.classList.remove('is-open');
          o.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    root.querySelectorAll('.jump-chip').forEach((chip) => {
      chip.addEventListener('click', (event) => {
        const id = chip.getAttribute('href');
        if (!id || !id.startsWith('#')) return;
        const target = root.querySelector(id);
        if (!target) return;
        event.preventDefault();
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  window.JongoCapabilities = { wire };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => wire(document));
  else wire(document);
})();
