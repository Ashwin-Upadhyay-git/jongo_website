/*
 * Readability-first, 5-color Dot Matrix background with a pointer spotlight
 * restricted to empty space. Locked config:
 * SPACING 24, REACH 57, MAX_FADE 0.66, BASE_RADIUS 1.15, COLOR_MIX 0.35,
 * CURSOR_REACH 128, CURSOR_MAX_ALPHA 0.75.
 *
 * Performance model:
 * - The full repeating dot grid is pre-rendered once to an offscreen canvas
 *   (rebuilt only on resize, DPR change, or data-theme change). Scroll frames
 *   blit that bitmap with drawImage instead of thousands of ctx.arc() calls.
 * - Only dots inside text/element clear zones are faded (destination-out in
 *   quantized alpha batches), plus dots inside the cursor spotlight.
 * - Element geometry is cached in document coordinates on layout/theme changes;
 *   scroll frames do arithmetic only, with reads registered in frame-hub's
 *   'read' phase before any writes.
 * - Reduced motion renders once statically and skips scroll/pointer redraws.
 */
(function () {
  const canvas = document.getElementById('dotCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const SELECTOR = 'h1, h2, h3, p, button, a, img, .button, .row-title, .spotlight-text, .step-title, .eyebrow, [data-dot-clear]';
  const NAV_CLEAR = '.header-inner';
  const NAV_CLEAR_PAD = 18;
  const FIXED_ANCESTOR = '.site-header, .whatsapp-float, .scroll-top, .tech-flash, .preloader, .footer-wordmark-stage';
  const SPACING = 24;
  const REACH = 57;
  const REACH2 = REACH * REACH;
  const MAX_FADE = 0.66;
  const BASE_RADIUS = 1.15;
  const COLOR_MIX = 0.35;
  const CURSOR_REACH = 128;
  const CURSOR_REACH2 = CURSOR_REACH * CURSOR_REACH;
  const CURSOR_MAX_ALPHA = 0.75;
  const ALPHA_STEP = 100;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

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
  let cacheDirty = true;
  let navDirty = true;
  let navClearRect = null;
  let docMetrics = [];
  let dotCache = null;
  let isDarkNow = false;
  let baseCanvas = document.createElement('canvas');
  let baseCtx = baseCanvas.getContext('2d', { alpha: true });
  const styleCache = new Map();
  const eraseBatches = new Map();
  const boostBatches = new Map();

  function hash2D(c, r) {
    let n = (c * 374761393 + r * 668265263) ^ 0x5bf03635;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function fillStyle(rgbIndex, isColored, alphaStep) {
    const key = (rgbIndex << 9) | (isColored ? 256 : 0) | alphaStep;
    let value = styleCache.get(key);
    if (!value) {
      const rgb = isColored ? JONGO_COLORS[rgbIndex] : (isDarkNow ? [244, 242, 237] : [23, 25, 28]);
      value = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(alphaStep / ALPHA_STEP).toFixed(2)})`;
      styleCache.set(key, value);
    }
    return value;
  }

  function measure() {
    cacheDirty = false;
    docMetrics = [];
    const elements = document.querySelectorAll(SELECTOR);
    for (let i = 0; i < elements.length; i += 1) {
      const el = elements[i];
      if (el.closest(FIXED_ANCESTOR)) continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      const y = window.scrollY;
      docMetrics.push({ left: r.left, right: r.right, top: r.top + y, bottom: r.bottom + y });
    }
  }

  function measureNav() {
    navDirty = false;
    const navClear = document.querySelector(NAV_CLEAR);
    navClearRect = null;
    if (navClear) {
      const r = navClear.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        navClearRect = {
          left: r.left - NAV_CLEAR_PAD,
          right: r.right + NAV_CLEAR_PAD,
          top: r.top - NAV_CLEAR_PAD,
          bottom: r.bottom + NAV_CLEAR_PAD,
        };
      }
    }
  }

  function buildDotCache(w, h, isDark) {
    const cols = Math.ceil(w / SPACING) + 1;
    const rows = Math.ceil(h / SPACING) + 1;
    const ox = (w - (cols - 1) * SPACING) / 2;
    const oy = (h - (rows - 1) * SPACING) / 2;
    const baseNeutralAlpha = isDark ? 0.14 : 0.16;
    const baseColorAlpha = isDark ? 0.44 : 0.40;
    const dots = new Array(cols * rows);
    let k = 0;
    for (let r = 0; r < rows; r += 1) {
      const y = oy + r * SPACING;
      for (let c = 0; c < cols; c += 1) {
        const x = ox + c * SPACING;
        const isColored = hash2D(c, r) < COLOR_MIX;
        const colorIdx = isColored ? Math.floor(hash2D(c + 101, r + 211) * JONGO_COLORS.length) : 0;
        const baseR = BASE_RADIUS * (isColored ? 1.08 : 1.0);
        const restAlpha = isColored ? baseColorAlpha : baseNeutralAlpha;
        dots[k++] = { x, y, colorIdx, isColored, baseR, restAlpha };
      }
    }
    return { w, h, cols, rows, dots };
  }

  function buildBaseBitmap(w, h, dpr) {
    baseCanvas.width = Math.floor(w * dpr);
    baseCanvas.height = Math.floor(h * dpr);
    baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    baseCtx.clearRect(0, 0, w, h);
    const { dots } = dotCache;
    for (let i = 0; i < dots.length; i += 1) {
      const dot = dots[i];
      baseCtx.fillStyle = fillStyle(dot.colorIdx, dot.isColored, Math.round(dot.restAlpha * ALPHA_STEP));
      baseCtx.beginPath();
      baseCtx.arc(dot.x, dot.y, dot.baseR, 0, Math.PI * 2);
      baseCtx.fill();
    }
  }

  function scheduleMeasure() {
    cacheDirty = true;
    navDirty = true;
    schedule();
  }

  let lastDrawTime = performance.now();
  function draw(now) {
    needsDraw = false;
    now = now || performance.now();
    const dt = Math.min(64, Math.max(0, now - lastDrawTime));
    lastDrawTime = now;
    const boostTarget = (pointerActive && !overElement) ? 1 : 0;
    if (Math.abs(boostTarget - boostCurrent) >= 0.004) {
      boostCurrent += (boostTarget - boostCurrent) * (1 - Math.pow(0.84, dt / 16.667));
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
    isDarkNow =
      document.documentElement.getAttribute('data-theme') === 'dark' ||
      document.body.getAttribute('data-theme') === 'dark';

    if (!dotCache || dotCache.w !== w || dotCache.h !== h || dotCache.isDark !== isDarkNow) {
      dotCache = buildDotCache(w, h, isDarkNow);
      dotCache.isDark = isDarkNow;
      buildBaseBitmap(w, h, dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(baseCanvas, 0, 0, w, h);

    const scrollY = window.scrollY;
    const rects = [];
    for (let i = 0; i < docMetrics.length; i += 1) {
      const m = docMetrics[i];
      const top = m.top - scrollY;
      const bottom = m.bottom - scrollY;
      if (bottom > -REACH && top < h + REACH) {
        rects.push({ left: m.left, right: m.right, top, bottom });
      }
    }
    if (navClearRect) rects.push(navClearRect);
    rects.sort((a, b) => a.top - b.top);

    eraseBatches.clear();
    boostBatches.clear();
    const { dots } = dotCache;
    let firstRect = 0;
    const boostActive = boostCurrent > 0.005;

    for (let i = 0; i < dots.length; i += 1) {
      const dot = dots[i];
      const x = dot.x;
      const y = dot.y;

      while (firstRect < rects.length && rects[firstRect].bottom + REACH < y) firstRect += 1;
      let minDist2 = REACH2;
      for (let j = firstRect; j < rects.length; j += 1) {
        const rect = rects[j];
        if (rect.top - REACH > y) break;
        const dx = Math.max(rect.left - x, 0, x - rect.right);
        if (dx * dx >= minDist2) continue;
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        const d2 = dx * dx + dy * dy;
        if (d2 < minDist2) {
          minDist2 = d2;
          if (d2 === 0) break;
        }
      }

      const t = 1 - Math.sqrt(minDist2) / REACH;
      const prox = t <= 0 ? 0 : (t >= 1 ? 1 : t * t * (3 - 2 * t));
      let pBoost = 0;
      if (boostActive && prox < 1) {
        const pdx = x - pointerX;
        const pdy = y - pointerY;
        const pd2 = pdx * pdx + pdy * pdy;
        if (pd2 < CURSOR_REACH2) {
          const pt = 1 - Math.sqrt(pd2) / CURSOR_REACH;
          pBoost = pt * pt * (3 - 2 * pt) * boostCurrent * (1 - prox);
        }
      }
      if (prox <= 0.004 && pBoost <= 0.004) continue;

      const vis = 1 - prox * MAX_FADE;
      // Fade (or fully erase before boosting) dots near clear zones.
      const eraseStep = pBoost > 0.004 ? 100 : Math.round(prox * MAX_FADE * ALPHA_STEP);
      if (eraseStep > 0) {
        let erase = eraseBatches.get(eraseStep);
        if (!erase) { erase = []; eraseBatches.set(eraseStep, erase); }
        erase.push(x, y, dot.baseR * (0.55 + 0.45 * vis));
      }
      if (pBoost > 0.004) {
        const radius = dot.baseR * (0.55 + 0.45 * vis) + pBoost * 0.9;
        const alpha = dot.restAlpha * vis + Math.max(0, CURSOR_MAX_ALPHA - dot.restAlpha * vis) * pBoost;
        const step = Math.round(alpha * ALPHA_STEP);
        if (step >= 1) {
          const key = (dot.colorIdx << 9) | (dot.isColored ? 256 : 0) | step;
          let batch = boostBatches.get(key);
          if (!batch) {
            batch = { style: fillStyle(dot.colorIdx, dot.isColored, step), arcs: [] };
            boostBatches.set(key, batch);
          }
          batch.arcs.push(x, y, radius);
        }
      }
    }

    if (eraseBatches.size) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#ffffff';
      eraseBatches.forEach((arcs, step) => {
        ctx.globalAlpha = step / ALPHA_STEP;
        ctx.beginPath();
        for (let j = 0; j < arcs.length; j += 3) {
          const x = arcs[j], y = arcs[j + 1], r = arcs[j + 2];
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    boostBatches.forEach((batch) => {
      ctx.fillStyle = batch.style;
      ctx.beginPath();
      const arcs = batch.arcs;
      for (let j = 0; j < arcs.length; j += 3) {
        const x = arcs[j], y = arcs[j + 1], r = arcs[j + 2];
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    });

    return needsDraw;
  }

  const frame = window.JongoFrame;
  function schedule() {
    needsDraw = true;
    if (frame) frame.wake();
    else if (!rafId) rafId = requestAnimationFrame(standaloneDraw);
  }
  let rafId = 0;
  function standaloneDraw(now) {
    rafId = 0;
    if (draw(now)) rafId = requestAnimationFrame(standaloneDraw);
  }

  // Reads run in frame-hub's read phase; draw runs in the write phase.
  function readPhase() {
    if (cacheDirty) measure();
    if (navDirty) measureNav();
    return false;
  }

  window.addEventListener('pointermove', (e) => {
    if (reducedMotion.matches || e.pointerType === 'touch') return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    pointerActive = true;
    overElement = !!(e.target && e.target.closest && e.target.closest(SELECTOR));
    if (overElement && boostCurrent === 0) return;
    schedule();
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    if (reducedMotion.matches) return;
    pointerActive = false;
    overElement = false;
    schedule();
  }, { passive: true });

  // Narrow attribute observation to data-theme only; ignore scroll-driven class toggles.
  const mo = new MutationObserver(scheduleMeasure);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  mo.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });

  window.addEventListener('scroll', () => {
    if (reducedMotion.matches) return;
    schedule();
  }, { passive: true });
  window.addEventListener('resize', scheduleMeasure, { passive: true });
  window.addEventListener('jongo:home-ready', scheduleMeasure);
  document.fonts?.ready.then(scheduleMeasure);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(scheduleMeasure);
    const headerInner = document.querySelector(NAV_CLEAR);
    if (headerInner) ro.observe(headerInner);
    ro.observe(document.body);
  }
  reducedMotion.addEventListener?.('change', scheduleMeasure);

  if (frame) {
    frame.add(readPhase, 'read');
    frame.add((now) => (needsDraw ? draw(now) : false));
  } else {
    schedule();
  }
})();
