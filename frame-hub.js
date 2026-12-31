/*
 * Single shared requestAnimationFrame loop for all scroll/animation modules.
 * Two phases per frame: all DOM reads run first, then all DOM writes, so no
 * callback can force a synchronous layout after another callback's mutations.
 * Pauses completely while the tab is hidden and idles when nothing moves.
 */
(function () {
  const reads = [];
  const writes = [];
  let rafId = 0;

  function run(now) {
    rafId = 0;
    if (document.hidden) return;
    let keepGoing = false;
    for (let i = 0; i < reads.length; i += 1) {
      if (reads[i](now) === true) keepGoing = true;
    }
    for (let i = 0; i < writes.length; i += 1) {
      if (writes[i](now) === true) keepGoing = true;
    }
    if (keepGoing && !document.hidden) rafId = requestAnimationFrame(run);
  }

  window.JongoFrame = {
    version: 3,
    add(callback, phase = 'write') {
      const list = phase === 'read' ? reads : writes;
      if (list.indexOf(callback) === -1) list.push(callback);
      this.wake();
    },
    wake() {
      if (!rafId && !document.hidden) rafId = requestAnimationFrame(run);
    },
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    } else {
      window.JongoFrame.wake();
    }
  });
})();
