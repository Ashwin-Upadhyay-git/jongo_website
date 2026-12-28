/*
 * Readability-first, 5-color Dot Matrix background with a pointer spotlight
 * restricted to empty space. Locked config:
 * SPACING 24, REACH 57, MAX_FADE 0.66, BASE_RADIUS 1.15, COLOR_MIX 0.35,
 * CURSOR_REACH 128, CURSOR_MAX_ALPHA 0.75.
 * Text/element fade always wins: hovering a SELECTOR element zeroes the boost,
 * and pBoost is scaled by (1 - prox) so nearby dots never brighten.
 * Deterministic hash2D keeps dot colors stable; rAF + MutationObserver only.
 */
(function () {
  const canvas = document.getElementById('dotCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const SELECTOR = 'h1, h2, h3, p, button, a, img, .button, .row-title, .spotlight-text, .step-title, .eyebrow, [data-dot-clear]';
  const SPACING = 24;
  const REACH = 57;
  const MAX_FADE = 0.66;
  const BASE_RADIUS = 1.15;
  const COLOR_MIX = 0.35;
  const CURSOR_REACH = 128;
  const CURSOR_MAX_ALPHA = 0.75;

  // Exact 5 NON-BLACK JONGO logo colors
  const JONGO_COLORS = [
    [255, 86, 92],   // #ff565c coral
    [254, 158, 23],  // #fe9e17 amber
    [255, 135, 1],   // #ff8701 orange
    [0, 204, 254],   // #00ccfe cyan
    [49, 215, 149],  // #31d795 mint
  ];

  let pointerX = -9999;
  let pointerY = -9999;
  let pointerActive = false;
  let overElement = false;
  let boostCurrent = 0;
  let needsDraw = true;

  function hash2D(c, r) {
    let n = (c * 374761393 + r * 668265263) ^ 0x5bf03635;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  const styleCache = new Map();
  function fillStyle(rgb, alpha) {
    const key = `${rgb[0]},${rgb[1]},${rgb[2]}:${alpha}`;
    let value = styleCache.get(key);
    if (!value) {
      value = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
      styleCache.set(key, value);
    }
    return value;
  }

  function draw() {
    needsDraw = false;
    const boostTarget = (pointerActive && !overElement) ? 1 : 0;
    if (Math.abs(boostTarget - boostCurrent) >= 0.004) {
      boostCurrent += (boostTarget - boostCurrent) * 0.16;
      needsDraw = true;
    } else {
      boostCurrent = boostTarget;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const isDark =
      document.documentElement.getAttribute('data-theme') === 'dark' ||
      document.body.getAttribute('data-theme') === 'dark';

    const rects = Array.from(document.querySelectorAll(SELECTOR))
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.width > 0 && r.height > 0 && r.bottom > -REACH && r.top < h + REACH)
      .sort((a, b) => a.top - b.top);

    const cols = Math.ceil(w / SPACING) + 1;
    const rows = Math.ceil(h / SPACING) + 1;
    const ox = (w - (cols - 1) * SPACING) / 2;
    const oy = (h - (rows - 1) * SPACING) / 2;

    const baseNeutralAlpha = isDark ? 0.14 : 0.16;
    const baseColorAlpha = isDark ? 0.44 : 0.40;
    const neutralRgb = isDark ? [244, 242, 237] : [23, 25, 28];
    let firstRect = 0;

    for (let r = 0; r < rows; r++) {
      const y = oy + r * SPACING;
      // Only rects whose vertical band overlaps this dot row can be within REACH.
      while (firstRect < rects.length && rects[firstRect].bottom + REACH < y) firstRect += 1;
      const rowRects = [];
      for (let i = firstRect; i < rects.length; i += 1) {
        if (rects[i].top - REACH > y) break;
        rowRects.push(rects[i]);
      }
      for (let c = 0; c < cols; c++) {
        const x = ox + c * SPACING;

        let minDist = Infinity;
        for (let i = 0; i < rowRects.length; i++) {
          const rect = rowRects[i];
          const dx = Math.max(rect.left - x, 0, x - rect.right);
          if (dx >= minDist) continue;
          const dy = Math.max(rect.top - y, 0, y - rect.bottom);
          if (dy >= minDist) continue;
          minDist = Math.hypot(dx, dy);
          if (minDist === 0) break;
        }
        const t = Math.max(0, Math.min(1, 1 - minDist / REACH));
        const prox = t * t * (3 - 2 * t);
        const vis = 1 - prox * MAX_FADE;

        // STRICT PRIORITY: (1 - prox) guarantees text fade beats pointer spotlight
        let pBoost = 0;
        if (boostCurrent > 0.005 && prox < 1) {
          const pd = Math.hypot(x - pointerX, y - pointerY);
          if (pd < CURSOR_REACH) {
            const pt = 1 - pd / CURSOR_REACH;
            pBoost = pt * pt * (3 - 2 * pt) * boostCurrent * (1 - prox);
          }
        }

        const isColored = hash2D(c, r) < COLOR_MIX;
        const baseR = BASE_RADIUS * (isColored ? 1.08 : 1.0) * (0.55 + 0.45 * vis);
        const radius = baseR + pBoost * 0.9;

        const rgb = isColored
          ? JONGO_COLORS[Math.floor(hash2D(c + 101, r + 211) * JONGO_COLORS.length)]
          : neutralRgb;
        const restAlpha = isColored ? baseColorAlpha * vis : baseNeutralAlpha * vis;
        const alpha = restAlpha + Math.max(0, CURSOR_MAX_ALPHA - restAlpha) * pBoost;
        if (alpha < 0.008) continue;
        ctx.fillStyle = fillStyle(rgb, alpha.toFixed(3));

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    return needsDraw;
  }

  const frame = window.JongoFrame;
  function schedule() {
    needsDraw = true;
    if (frame) frame.wake();
    else if (!rafId) rafId = requestAnimationFrame(draw);
  }
  let rafId = 0;
  function standaloneDraw() {
    rafId = 0;
    if (draw()) rafId = requestAnimationFrame(standaloneDraw);
  }

  window.addEventListener('pointermove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    pointerActive = true;
    overElement = !!(e.target && e.target.closest && e.target.closest(SELECTOR));
    schedule();
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointerActive = false;
    overElement = false;
    schedule();
  }, { passive: true });

  const mo = new MutationObserver(schedule);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  mo.observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  if (frame) {
    frame.add(() => (needsDraw ? draw() : false));
  } else {
    schedule();
  }
})();
