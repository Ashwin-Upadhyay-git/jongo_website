/*
 * Single shared requestAnimationFrame loop for all scroll/animation modules.
 * Subscribers return true while they need another frame; otherwise the hub idles
 * until woken by scroll/resize/pointer/theme events. No timers or competing loops.
 *
 * Pauses completely while the tab is hidden and resumes cleanly on return.
 */
(function () {
  const callbacks = [];
  let rafId = 0;

  function run(now) {
    rafId = 0;
    if (document.hidden) return;
    let keepGoing = false;
    for (let i = 0; i < callbacks.length; i += 1) {
      if (callbacks[i](now) === true) keepGoing = true;
    }
    if (keepGoing && !document.hidden) rafId = requestAnimationFrame(run);
  }

  window.JongoFrame = {
    version: 2,
    add(callback) {
      if (callbacks.indexOf(callback) === -1) callbacks.push(callback);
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
