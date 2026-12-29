/*
 * Balanced scroll-sync capability orbit split/expand choreography.
 * GPU-only transforms (no left/top writes), idle-write suppression, and a
 * single shared requestAnimationFrame loop via window.JongoFrame.
 */
(function () {
  const stage = document.getElementById('orbitStage');
  if (!stage) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

  const incomingLen = incomingPath.getTotalLength();
  const outgoingLen = outgoingPath.getTotalLength();
  const leftLen = arcLeft.getTotalLength();
  const rightLen = arcRight.getTotalLength();

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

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

  // Balanced scroll-sync: starts at 85% vh, completes fully at 4% vh
  function getScrollTarget() {
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    return clamp((vh * 0.85 - rect.top) / (vh * 0.81));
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
    incomingPath.style.visibility = started ? 'visible' : 'hidden';
    setAttr(incomingPath, 'stroke-dasharray', `${inP.toFixed(4)} 1`);
    const ptIn = incomingPath.getPointAtLength(inP * incomingLen);
    setAttr(singleDot, 'transform', `translate(${ptIn.x.toFixed(2)}, ${ptIn.y.toFixed(2)})`);
    setAttr(singleDot, 'opacity', (!started ? 0 : p < 0.36 ? 1 : clamp(1 - (p - 0.36) / 0.04)).toFixed(3));

    // Phase 2 (0.36 -> 0.62): Ring expands, badges glide outward, center text rises
    const openRaw = clamp((p - 0.36) / 0.28);
    const openEased = easeOutExpo(openRaw);
    const ringScale = lerp(0.42, 1, openEased);
    setStyle(orbitRingWrap, 'transform', `scale(${ringScale.toFixed(4)})`);
    setStyle(orbitRingWrap, 'opacity', clamp(openRaw * 2.4).toFixed(3));

    const size = stage.clientWidth || 396;
    const bobEnabled = openRaw > 0.6 && !reducedMotion;
    if (bobEnabled !== floating) {
      floating = bobEnabled;
      badgeSlots.forEach((slot) => slot.classList.toggle('is-floating', bobEnabled));
    }
    badgeSlots.forEach((slot, i) => {
      const { startAngle, endAngle } = BADGES[i];
      const angleRad = (lerp(startAngle, endAngle, openEased) * Math.PI) / 180;
      const r = lerp(START_R, END_R, openEased);
      const xPx = (50 + Math.cos(angleRad) * r) * size / 100;
      const yPx = (50 + Math.sin(angleRad) * r) * size / 100;
      const scale = lerp(1.02, 0.94, openEased).toFixed(3);
      const transform = `translate3d(${xPx.toFixed(2)}px, ${yPx.toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale})`;
      setStyle(slot, 'transform', transform);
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

    const ptL = arcLeft.getPointAtLength(arcP * leftLen);
    const ptR = arcRight.getPointAtLength(arcP * rightLen);
    setAttr(dotLeft, 'transform', `translate(${ptL.x.toFixed(2)}, ${ptL.y.toFixed(2)})`);
    setAttr(dotRight, 'transform', `translate(${ptR.x.toFixed(2)}, ${ptR.y.toFixed(2)})`);
    const dualOpacity = showArcs && p < 0.88 ? 1 : (p >= 0.88 && p < 0.90 ? clamp(1 - (p - 0.88) / 0.02) : 0);
    setAttr(dotLeft, 'opacity', dualOpacity.toFixed(2));
    setAttr(dotRight, 'opacity', dualOpacity.toFixed(2));

    // Phase 4 (0.88 -> 1.00): Rejoined glowing dot travels down outgoing line & stays visible
    const outP = clamp((p - 0.88) / 0.12);
    setAttr(outgoingPath, 'stroke-dasharray', `${outP.toFixed(4)} 1`);
    const ptOut = outgoingPath.getPointAtLength(outP * outgoingLen);
    setAttr(rejoinDot, 'transform', `translate(${ptOut.x.toFixed(2)}, ${ptOut.y.toFixed(2)})`);
    setAttr(rejoinDot, 'opacity', (p < 0.87 ? 0 : clamp((p - 0.87) / 0.02)).toFixed(3));

  }

  renderTimeline(current);

  function tick() {
    const target = reducedMotion ? 1 : getScrollTarget();
    const moving = Math.abs(target - current) >= 0.0005;
    if (moving) {
      current = lerp(current, target, 0.16);
      if (Math.abs(target - current) < 0.0005) current = target;
      renderTimeline(current);
    }
    return moving;
  }

  const frame = window.JongoFrame;
  if (frame) {
    frame.add(tick);
    window.addEventListener('scroll', frame.wake, { passive: true });
    window.addEventListener('resize', frame.wake, { passive: true });
  } else {
    (function loop(now) {
      const active = tick(now);
      if (active || !reducedMotion) requestAnimationFrame(loop);
    })(performance.now());
  }
})();
