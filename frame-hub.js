/*
 * Single shared requestAnimationFrame loop for all scroll/animation modules.
 * Subscribers return true while they need another frame; otherwise the hub idles
 * until woken by scroll/resize/pointer/theme events. No timers or competing loops.
 */
(function () {
  const callbacks = [];
  let rafId = 0;

  function run(now) {
    rafId = 0;
    let keepGoing = false;
    for (let i = 0; i < callbacks.length; i += 1) {
      if (callbacks[i](now) === true) keepGoing = true;
    }
    if (keepGoing) rafId = requestAnimationFrame(run);
  }

  window.JongoFrame = {
    version: 1,
    add(callback) {
      callbacks.push(callback);
      this.wake();
    },
    wake() {
      if (!rafId) rafId = requestAnimationFrame(run);
    }
  };
})();
