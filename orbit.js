/*
 * Balanced scroll-sync capability orbit split/expand choreography.
 * Orange orbit theme, upright badges, dual split arcs, visible rejoined dot.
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

  // Balanced scroll-sync: starts at 85% vh, completes fully at 4% vh
  function getScrollTarget() {
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const startY = vh * 0.85;
    const endY = vh * 0.04;
    return clamp((startY - rect.top) / (startY - endY));
  }

  function renderTimeline(progress, nowSec) {
    const p = clamp(progress);

    // Phase 1 (0.00 -> 0.36): Single dot travels down curved incoming path
    const inP = clamp(p / 0.36);
    incomingPath.setAttribute('stroke-dasharray', `${inP.toFixed(4)} 1`);
    const ptIn = incomingPath.getPointAtLength(inP * incomingLen);
    singleDot.setAttribute('transform', `translate(${ptIn.x.toFixed(2)}, ${ptIn.y.toFixed(2)})`);
    const singleOpacity = p < 0.36 ? 1 : clamp(1 - (p - 0.36) / 0.04);
    singleDot.setAttribute('opacity', singleOpacity.toFixed(3));

    // Phase 2 (0.36 -> 0.62): Ring expands, badges glide outward, center text rises
    const openRaw = clamp((p - 0.36) / 0.28);
    const openEased = easeOutExpo(openRaw);

    const ringScale = lerp(0.42, 1, openEased);
    orbitRingWrap.style.transform = `scale(${ringScale.toFixed(4)})`;
    orbitRingWrap.style.opacity = clamp(openRaw * 2.4).toFixed(3);

    badgeSlots.forEach((slot, i) => {
      const { startAngle, endAngle } = BADGES[i];
      const angleRad = (lerp(startAngle, endAngle, openEased) * Math.PI) / 180;
      const r = lerp(START_R, END_R, openEased);
      const x = 50 + Math.cos(angleRad) * r;
      const y = 50 + Math.sin(angleRad) * r;
      const bob = openRaw > 0.6 && !reducedMotion ? Math.sin(nowSec * 2 + i * 1.4) * 3 : 0;
      slot.style.left = `${x.toFixed(3)}%`;
      slot.style.top = `${y.toFixed(3)}%`;
      slot.style.transform = `translate(-50%, calc(-50% + ${bob.toFixed(2)}px)) scale(${lerp(1.02, 0.94, openEased).toFixed(3)})`;
    });

    const text1 = easeOutExpo(clamp((p - 0.42) / 0.18));
    const text2 = easeOutExpo(clamp((p - 0.46) / 0.18));
    centerLine1.style.transform = `translateY(${lerp(108, 0, text1).toFixed(2)}%)`;
    centerLine1.style.opacity = clamp(text1 * 1.5).toFixed(3);
    centerLine2.style.transform = `translateY(${lerp(108, 0, text2).toFixed(2)}%)`;
    centerLine2.style.opacity = clamp(text2 * 1.5).toFixed(3);

    // Phase 3 (0.36 -> 0.88): Dual split dots race down left & right arcs
    const arcP = clamp((p - 0.36) / 0.52);
    const showArcs = p >= 0.36;
    arcLeft.setAttribute('opacity', showArcs ? '1' : '0');
    arcRight.setAttribute('opacity', showArcs ? '1' : '0');
    arcLeft.setAttribute('stroke-dasharray', `${arcP.toFixed(4)} 1`);
    arcRight.setAttribute('stroke-dasharray', `${arcP.toFixed(4)} 1`);

    const ptL = arcLeft.getPointAtLength(arcP * leftLen);
    const ptR = arcRight.getPointAtLength(arcP * rightLen);
    dotLeft.setAttribute('transform', `translate(${ptL.x.toFixed(2)}, ${ptL.y.toFixed(2)})`);
    dotRight.setAttribute('transform', `translate(${ptR.x.toFixed(2)}, ${ptR.y.toFixed(2)})`);
    const dualOpacity = showArcs && p < 0.88 ? 1 : (p >= 0.88 && p < 0.90 ? clamp(1 - (p - 0.88) / 0.02) : 0);
    dotLeft.setAttribute('opacity', dualOpacity.toFixed(2));
    dotRight.setAttribute('opacity', dualOpacity.toFixed(2));

    // Phase 4 (0.88 -> 1.00): Rejoined glowing dot travels down outgoing line & stays visible
    const outP = clamp((p - 0.88) / 0.12);
    outgoingPath.setAttribute('stroke-dasharray', `${outP.toFixed(4)} 1`);
    const ptOut = outgoingPath.getPointAtLength(outP * outgoingLen);
    rejoinDot.setAttribute('transform', `translate(${ptOut.x.toFixed(2)}, ${ptOut.y.toFixed(2)})`);
    const rejoinOpacity = p < 0.87 ? 0 : clamp((p - 0.87) / 0.02);
    rejoinDot.setAttribute('opacity', rejoinOpacity.toFixed(3));
  }

  let current = reducedMotion ? 1 : getScrollTarget();
  renderTimeline(current, 0);

  function tick(now) {
    if (reducedMotion) return;
    const target = getScrollTarget();
    current = lerp(current, target, 0.16);
    if (Math.abs(target - current) < 0.0005) current = target;
    renderTimeline(current, now * 0.001);
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
