(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = document.getElementById('howStage');
  const svg = document.getElementById('frameworkSvg');
  const trackPath = document.getElementById('trackPath');
  const litPath = document.getElementById('litPath');
  const travelDot = document.getElementById('travelDot');
  const nodes = Array.from(document.querySelectorAll('.node-outer'));
  const cards = Array.from(document.querySelectorAll('.step-card'));

  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const readVar = (n) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n));

  let totalLen = 1;
  let nodeThresholds = [0.22, 0.42, 0.62, 0.82];

  function rebuildPath() {
    const sr = stage.getBoundingClientRect();
    if (!sr.width || getComputedStyle(svg).display === 'none') return;
    svg.setAttribute('viewBox', `0 0 ${sr.width} ${sr.height}`);

    const railX = 16, rightX = sr.width - 10, r = 34;
    const nr0 = nodes[0].getBoundingClientRect();
    const railY = nr0.top + nr0.height / 2 - sr.top;

    const d = `M ${railX} -60 L ${railX} ${railY - r} Q ${railX} ${railY} ${railX + r} ${railY} L ${rightX - r} ${railY} Q ${rightX} ${railY} ${rightX} ${railY + r} L ${rightX} ${sr.height + 50}`;
    trackPath.setAttribute('d', d);
    litPath.setAttribute('d', d);
    totalLen = litPath.getTotalLength();

    const lead = (railY - r) + 60 + r * 1.45;
    nodeThresholds = nodes.map((node) => {
      const nr = node.getBoundingClientRect();
      const cx = nr.left + nr.width / 2 - sr.left;
      return clamp((lead + (cx - (railX + r))) / totalLen, 0.05, 0.95);
    });
  }

  function updateFromScroll() {
    const sr = stage.getBoundingClientRect();
    const vh = window.innerHeight;
    // Starts cleanly at p = 0 above Node 01 on initial entry
    const p = reduced ? 1 : clamp((vh * 0.48 - sr.top) / (vh * 0.9));

    if (getComputedStyle(svg).display !== 'none' && totalLen > 1) {
      litPath.setAttribute('stroke-dasharray', `${p.toFixed(4)} 1`);
      const pt = litPath.getPointAtLength(p * totalLen);
      travelDot.setAttribute('transform', `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)})`);
    }

    const r0 = readVar('--card-r0'), g0 = readVar('--card-g0'), b0 = readVar('--card-b0');
    const r1 = readVar('--card-r1'), g1 = readVar('--card-g1'), b1 = readVar('--card-b1');

    cards.forEach((card, i) => {
      const hit = nodeThresholds[i];
      const localP = reduced ? 1 : clamp((p - (hit - 0.04)) / 0.16);
      card.style.transform = localP >= 0.999 ? 'none' : `translateY(${lerp(73, 0, localP).toFixed(2)}px)`;
      card.style.backgroundColor = `rgb(${Math.round(lerp(r0, r1, localP))}, ${Math.round(lerp(g0, g1, localP))}, ${Math.round(lerp(b0, b1, localP))})`;
      card.querySelectorAll('.step-icon, .step-num, .step-title, .step-desc').forEach((el) => {
        el.style.opacity = lerp(0.27, 1, localP).toFixed(3);
      });
      nodes[i].classList.toggle('is-reached', p >= hit);
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => { updateFromScroll(); ticking = false; });
    }
  }, { passive: true });
  window.addEventListener('resize', () => { rebuildPath(); updateFromScroll(); }, { passive: true });

  rebuildPath();
  updateFromScroll();
})();
