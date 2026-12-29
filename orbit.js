/*
 * Balanced scroll-sync capability orbit split/expand choreography.
 * GPU-only transforms (no left/top writes), idle-write suppression, cached
 * stage geometry and pre-sampled SVG paths, and the single shared rAF loop.
 */
(function () {
  const stage = document.getElementById('orbitStage');
  if (!stage) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;
  const incomingPath = document.getElementById('incomingPath');
  const outgoingPath = document.getElementById('outgoingPath');
  const singleDot = document.getElementById('singleDot');
  const rejoinDot = document.getElementById('rejoinDot');
  const orbitRingWrap = document.getElementById('orbitRingWrap');
  const arcLeft = document.getElementById('arcLeft');
  const arcRight = document.getElementById('arcRight');
  const dotLeft = document.getElementById('dotLeft');
  const dotRight = document.getElementById('dotRight');
  const centerLine1 = document.getElementById('centerLine1');
  const centerLine2 = document.getElementById('centerLine2');
  const badgeSlots = Array.from(stage.querySelectorAll('.orbit-badge-slot'));

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

  // Pre-sample static SVG paths once so scroll frames never query path geometry.
  const SAMPLES = 160;
  function samplePath(path, len) {
    const xs = new Float32Array(SAMPLES + 1);
    const ys = new Float32Array(SAMPLES + 1);
    for (let i = 0; i <= SAMPLES; i += 1) {
      const pt = path.getPointAtLength((i / SAMPLES) * len);
      xs[i] = pt.x;
      ys[i] = pt.y;
    }
    return (t, out) => {
      const f = clamp(t) * SAMPLES;
      const i = Math.min(SAMPLES - 1, Math.floor(f));
      const m = f - i;
      out.x = xs[i] + (xs[i + 1] - xs[i]) * m;
      out.y = ys[i] + (ys[i + 1] - ys[i]) * m;
      return out;
    };
  }
  const atIncoming = samplePath(incomingPath, incomingPath.getTotalLength());
  const atOutgoing = samplePath(outgoingPath, outgoingPath.getTotalLength());
  const atLeftArc = samplePath(arcLeft, arcLeft.getTotalLength());
  const atRightArc = samplePath(arcRight, arcRight.getTotalLength());
  const pt = { x: 0, y: 0 };

  const BADGES = [
    { startAngle: -90, endAngle: -135 }, // Top-Left: Web Development
    { startAngle: 0,   endAngle: -45  }, // Top-Right: Mobile Applications
    { startAngle: 90,  endAngle: 45   }, // Bottom-Right: Automation
    { startAngle: 180, endAngle: 135  }  // Bottom-Left: AI Agents
  ];
  const START_R = 22.4;
  const END_R = 49.4;

  const setAttr = (el, name, value) => {
    const next = String(value);
    if (el.getAttribute(name) !== next) el.setAttribute(name, next);
  };
  const setStyle = (el, name, value) => {
    if (el.style[name] !== value) el.style[name] = value;
  };

  let stageTop = 0;
  let stageWidth = 396;
  function measureStage() {
    const rect = stage.getBoundingClientRect();
    stageTop = rect.top + window.scrollY;
    stageWidth = rect.width || 396;
  }
  measureStage();

  function getScrollTarget() {
    const vh = window.innerHeight || 1;
    return clamp((vh * 0.85 - (stageTop - window.scrollY)) / (vh * 0.81));
  }

  let current = reducedMotion ? 1 : getScrollTarget();
  let floating = false;
  function renderTimeline(progress) {
    const p = clamp(progress);

    // Phase 1 (0.00 -> 0.36): Single dot travels down curved incoming path
    const inP = clamp(p / 0.36);
    // No waiting dot: it appears only once the page thread has reached the orbit.
    const started = p > 0.002;
    window.JongoOrbitProgress = p;
    setStyle(incomingPath, 'visibility', started ? 'visible' : 'hidden');
    setAttr(incomingPath, 'stroke-dasharray', `${inP.toFixed(4)} 1`);
    atIncoming(inP, pt);
    setAttr(singleDot, 'transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
    setAttr(singleDot, 'opacity', (!started ? 0 : p < 0.36 ? 1 : clamp(1 - (p - 0.36) / 0.04)).toFixed(3));

    // Phase 2 (0.36 -> 0.62): Ring expands, badges glide outward, center text rises
    const openRaw = clamp((p - 0.36) / 0.28);
    const openEased = easeOutExpo(openRaw);
    const ringScale = lerp(0.42, 1, openEased);
    setStyle(orbitRingWrap, 'transform', `scale(${ringScale.toFixed(4)})`);
    setStyle(orbitRingWrap, 'opacity', clamp(openRaw * 2.4).toFixed(3));

    const bobEnabled = openRaw > 0.6 && !reducedMotion;
    if (bobEnabled !== floating) {
      floating = bobEnabled;
      badgeSlots.forEach((slot) => slot.classList.toggle('is-floating', bobEnabled));
    }
    badgeSlots.forEach((slot, i) => {
      const { startAngle, endAngle } = BADGES[i];
      const angleRad = (lerp(startAngle, endAngle, openEased) * Math.PI) / 180;
      const r = lerp(START_R, END_R, openEased);
      const xPx = (50 + Math.cos(angleRad) * r) * stageWidth / 100;
      const yPx = (50 + Math.sin(angleRad) * r) * stageWidth / 100;
      const scale = lerp(1.02, 0.94, openEased).toFixed(3);
      setStyle(slot, 'transform', `translate3d(${xPx.toFixed(2)}px, ${yPx.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale})`);
    });

    const text1 = easeOutExpo(clamp((p - 0.42) / 0.18));
    const text2 = easeOutExpo(clamp((p - 0.46) / 0.18));
    setStyle(centerLine1, 'transform', `translateY(${lerp(108, 0, text1).toFixed(2)}%)`);
    setStyle(centerLine1, 'opacity', clamp(text1 * 1.5).toFixed(3));
    setStyle(centerLine2, 'transform', `translateY(${lerp(108, 0, text2).toFixed(2)}%)`);
    setStyle(centerLine2, 'opacity', clamp(text2 * 1.5).toFixed(3));

    // Phase 3 (0.36 -> 0.88): Dual split dots race down left & right arcs
    const arcP = clamp((p - 0.36) / 0.52);
    const showArcs = p >= 0.36;
    setAttr(arcLeft, 'opacity', showArcs ? '1' : '0');
    setAttr(arcRight, 'opacity', showArcs ? '1' : '0');
    setAttr(arcLeft, 'stroke-dasharray', `${arcP.toFixed(4)} 1`);
    setAttr(arcRight, 'stroke-dasharray', `${arcP.toFixed(4)} 1`);

    atLeftArc(arcP, pt);
    setAttr(dotLeft, 'transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
    atRightArc(arcP, pt);
    setAttr(dotRight, 'transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
    const dualOpacity = showArcs && p < 0.88 ? 1 : (p >= 0.88 && p < 0.90 ? clamp(1 - (p - 0.88) / 0.02) : 0);
    setAttr(dotLeft, 'opacity', dualOpacity.toFixed(2));
    setAttr(dotRight, 'opacity', dualOpacity.toFixed(2));

    // Phase 4 (0.88 -> 1.00): Rejoined glowing dot travels down outgoing line & stays visible
    const outP = clamp((p - 0.88) / 0.12);
    setAttr(outgoingPath, 'stroke-dasharray', `${outP.toFixed(4)} 1`);
    atOutgoing(outP, pt);
    setAttr(rejoinDot, 'transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
    setAttr(rejoinDot, 'opacity', (p < 0.87 ? 0 : clamp((p - 0.87) / 0.02)).toFixed(3));
  }

  renderTimeline(current);

  let lastTick = performance.now();
  function tick(now) {
    now = now || performance.now();
    // Frame-rate independent smoothing: identical feel at 60Hz, 120Hz, or on a slow device.
    const dt = Math.min(64, Math.max(0, now - lastTick));
    lastTick = now;
    const target = reducedMotion ? 1 : getScrollTarget();
    const moving = Math.abs(target - current) >= 0.0005;
    if (moving) {
      const alpha = 1 - Math.pow(0.84, dt / 16.667);
      current = lerp(current, target, alpha);
      if (Math.abs(target - current) < 0.0005) current = target;
      renderTimeline(current);
    }
    return moving;
  }

  const frame = window.JongoFrame;
  if (frame) {
    frame.add(tick);
    window.addEventListener('scroll', frame.wake, { passive: true });
    window.addEventListener('resize', () => { measureStage(); frame.wake(); }, { passive: true });
    window.addEventListener('jongo:home-ready', () => { measureStage(); frame.wake(); });
    document.fonts?.ready.then(() => { measureStage(); frame.wake(); });
    reducedMotionQuery.addEventListener?.('change', (e) => {
      reducedMotion = e.matches;
      frame.wake();
    });
  } else {
    (function loop(now) {
      const active = tick(now);
      if (active || !reducedMotion) requestAnimationFrame(loop);
    })(performance.now());
  }
})();
