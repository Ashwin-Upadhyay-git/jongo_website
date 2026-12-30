/*
 * Readability-first, 5-color Dot Matrix background with a pointer spotlight
 * restricted to empty space. Locked config:
 * SPACING 24, REACH 57, MAX_FADE 0.66, BASE_RADIUS 1.15, COLOR_MIX 0.35,
 * CURSOR_REACH 128, CURSOR_MAX_ALPHA 0.75.
 *
 * Smooth-scroll design:
 * - Element geometry is measured once per layout change in document coordinates,
 *   so scroll frames use subtraction instead of hundreds of getBoundingClientRect calls.
 * - Per-dot color/radius/base alpha are cached per viewport & theme.
 * - Alpha is quantized and arcs are batched into one path per fillStyle.
 * - Pointer moves over text/buttons never repaint the canvas when boost is zero.
 */
(function () {
  const canvas = document.getElementById('dotCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const SELECTOR = 'h1, h2, h3, p, button, a, img, .button, .row-title, .spotlight-text, .step-title, .eyebrow, [data-dot-clear]';
  // The fixed header counts as one fade element so the dot matrix dims cleanly
  // behind the navigation without changing nav appearance or dot-matrix config.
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
  const ALPHA_STEP = 100; // 0.01 quantization keeps fillStyle cache small and reusable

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
  let lastHeaderScrolled = null;
  let measureTimer = 0;

  function hash2D(c, r) {
    let n = (c * 374761393 + r * 668265263) ^ 0x5bf03635;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  const styleCache = new Map();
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

  let isDarkNow = false;
  let docMetrics = [];
  let dotCache = null;
  const batches = new Map();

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
        dots[k++] = { x, y, colorIdx, isColored, baseR, restAlpha: isColored ? baseColorAlpha : baseNeutralAlpha };
      }
    }
    return { w, h, cols, rows, dots };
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
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    isDarkNow =
      document.documentElement.getAttribute('data-theme') === 'dark' ||
      document.body.getAttribute('data-theme') === 'dark';

    if (cacheDirty) measure();
    if (!dotCache || dotCache.w !== w || dotCache.h !== h || dotCache.isDark !== isDarkNow) {
      dotCache = buildDotCache(w, h, isDarkNow);
      dotCache.isDark = isDarkNow;
    }

    // Scroll translates fixed-position document geometry; no layout reads per frame.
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
    // Fixed clear zone around the navigation pane; measured only when its
    // geometry changes (resize or header pill state), never on every frame.
    const headerScrolled = scrollY > 80;
    if (navDirty || headerScrolled !== lastHeaderScrolled) {
      navDirty = false;
      lastHeaderScrolled = headerScrolled;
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
    if (navClearRect) rects.push(navClearRect);
    rects.sort((a, b) => a.top - b.top);

    const { cols, dots } = dotCache;
    batches.clear();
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
      const vis = 1 - prox * MAX_FADE;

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

      const radius = dot.baseR * (0.55 + 0.45 * vis) + pBoost * 0.9;
      const alpha = dot.restAlpha * vis + Math.max(0, CURSOR_MAX_ALPHA - dot.restAlpha * vis) * pBoost;
      const step = Math.round(alpha * ALPHA_STEP);
      if (step < 1) continue;
      const key = (dot.colorIdx << 9) | (dot.isColored ? 256 : 0) | step;
      let batch = batches.get(key);
      if (!batch) {
        batch = { style: fillStyle(dot.colorIdx, dot.isColored, step), arcs: [] };
        batches.set(key, batch);
      }
      batch.arcs.push(x, y, radius);
    }

    batches.forEach((batch) => {
      ctx.fillStyle = batch.style;
      ctx.beginPath();
      const arcs = batch.arcs;
      for (let j = 0; j < arcs.length; j += 3) {
        const x = arcs[j];
        const y = arcs[j + 1];
        const r = arcs[j + 2];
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

  window.addEventListener('pointermove', (e) => {
    // Touch scrolling should never trigger spotlight repaints.
    if (e.pointerType === 'touch') return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    pointerActive = true;
    overElement = !!(e.target && e.target.closest && e.target.closest(SELECTOR));
    // No visual change when hovering text/buttons with boost already settled at zero.
    if (overElement && boostCurrent === 0) return;
    schedule();
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointerActive = false;
    overElement = false;
    schedule();
  }, { passive: true });

  const mo = new MutationObserver(() => {
    if (measureTimer) clearTimeout(measureTimer);
    measureTimer = setTimeout(scheduleMeasure, 60);
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  mo.observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  if (document.body) mo.observe(document.body, { childList: true, subtree: true });

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', scheduleMeasure, { passive: true });
  window.addEventListener('jongo:home-ready', scheduleMeasure);
  document.fonts?.ready.then(scheduleMeasure);
  if (frame) {
    frame.add((now) => (needsDraw ? draw(now) : false));
  } else {
    schedule();
  }
})();
