const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
let passedIndex = 0;

function updateRowsFromScroll() {
  const rect = listWrap.getBoundingClientRect();
  const p = clamp((window.innerHeight * 0.55 - rect.top) / Math.max(1, rect.height));
  const activeIdx = Math.min(rows.length - 1, Math.floor(clamp(p, 0, 0.999) * rows.length));
  if (activeIdx > passedIndex) passedIndex = activeIdx;

  railFill.style.transform = `scaleY(${p.toFixed(4)})`;
  railDot.style.top = `${(p * 100).toFixed(2)}%`;

  rows.forEach((row, i) => {
    const isActive = i === activeIdx;
    row.classList.toggle('is-active', isActive);
    row.classList.toggle('is-passed', i <= passedIndex);
    const trigger = row.querySelector('.row-trigger');
    isActive ? trigger.setAttribute('aria-current', 'true') : trigger.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', () => requestAnimationFrame(updateRowsFromScroll), { passive: true });
updateRowsFromScroll();
