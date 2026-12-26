/*
 * Scroll thread: an orange line that runs into the top of the capability
 * orbit and leaves from underneath. It draws itself as the visitor scrolls and "activates" each stop when its tip arrives. Scrolling back up reverses it.
 * The route is measured from the live layout, so it follows resizes,
 * font loading and opening/closing service panels.
 */
(() => {
  const main = document.querySelector("#main");
  const about = document.querySelector("#about");
  const contact = document.querySelector("#contact");
  const orbitStub = document.querySelector(".outgoing-svg");
  const services = document.querySelector("#services");
  const capabilities = document.querySelector("#capabilities");
  const orbitScene = document.querySelector(".orbit-scene");
  const orbitArcs = document.querySelector(".orbit-arcs-svg");
  const steps = [...document.querySelectorAll(".process-step")];
  if (!main || !about || !contact || !steps.length || !orbitStub || !services || !capabilities || !orbitScene || !orbitArcs || !("ResizeObserver" in window)) return;

  const TIP_AT = 0.65;          // the tip sits this far down the viewport
  const SIDEWAYS_SCROLL = 0.45; // px of scroll per px of horizontal line
  const CORNER = 18;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const create = (tag, className) => {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    element.setAttribute("class", className);
    return element;
  };
  const svg = create("svg", "thread");
  svg.setAttribute("aria-hidden", "true");
  const track = create("path", "thread__track");
  // Dashes restart on every sub-path, so each side of the orbit is its own path.
  const lines = [create("path", "thread__line"), create("path", "thread__line")];
  const route = create("path", "thread__route"); // unpainted, used for measuring
  const nodes = create("g", "thread__nodes");
  const head = create("circle", "thread__head");
  head.setAttribute("r", "6");
  svg.append(track, route, ...lines, nodes, head);
  main.append(svg);
  main.classList.add("thread-ready");

  let keys = [];  // [{ at: scroll position in main, length: drawn length }]
  let stops = []; // [{ element, node, length }]
  let total = 0;
  let split = 0; // drawn length at which the line enters the orbit
  let frame = 0;

  // offsetTop/Left ignore CSS transforms, so reveal animations don't skew this.
  function box(element) {
    let x = 0;
    let y = 0;
    for (let el = element; el && el !== main; el = el.offsetParent) {
      x += el.offsetLeft;
      y += el.offsetTop;
    }
    return { x, y, width: element.offsetWidth, height: element.offsetHeight };
  }

  function plan() {
    const shell = box(about);
    const gutter = Math.max(10, shell.x - 32);
    const origin = main.getBoundingClientRect();
    const ring = orbitArcs.getBoundingClientRect();
    const stub = orbitStub.getBoundingClientRect();
    const scene = box(orbitScene);
    const stacked = scene.y > box(capabilities.querySelector(".capabilities__copy")).y + 100;
    // Cross over to the orbit in the empty space above it.
    const entryY = stacked ? scene.y - 16 : box(capabilities).y + 40;
    const orbitX = ring.left + ring.width / 2 - origin.left;
    const ringTop = ring.top - origin.top + (ring.height * 2) / 396;
    const exitY = Math.max(stub.bottom - origin.top + CORNER, box(services).y + 36);
    const points = [{ x: gutter, y: shell.y }];
    const targets = [];
    const stop = (element, x, y) => {
      points.push({ x, y });
      targets.push({ element, x, y });
    };
    const downGutter = (selector, anchor) => {
      main.querySelectorAll(selector).forEach((element) => {
        const at = box(anchor ? element.querySelector(anchor) : element);
        stop(element, gutter, at.y + at.height / 2);
      });
    };

    downGutter("#about .statement__content", ".eyebrow");
    points.push({ x: gutter, y: entryY }, { x: orbitX, y: entryY });
    stop(capabilities, orbitX, ringTop);
    // The orbit carries the journey from here; the line resumes at its stub.
    points.push(
      { x: orbitX, y: stub.top - origin.top, jump: true },
      { x: orbitX, y: exitY },
      { x: gutter, y: exitY },
    );
    downGutter(".service-item", "summary");
    downGutter(".why-point");

    const boxes = steps.map(box);
    const oneRow = boxes.every((step) => step.y === boxes[0].y);
    const end = box(contact);
    const turnY = end.y - 34;
    let lastX = gutter;

    if (oneRow) {
      const rowY = boxes[0].y - 20;
      points.push({ x: gutter, y: rowY });
      steps.forEach((step, index) => stop(step, boxes[index].x + 5, rowY));
      lastX = shell.x + shell.width + Math.min(32, shell.x / 2);
      points.push({ x: lastX, y: rowY });
    } else {
      steps.forEach((step, index) => stop(step, gutter, boxes[index].y + 6));
    }

    const endX = oneRow ? end.x + end.width / 2 : end.x + 28;
    points.push({ x: lastX, y: turnY }, { x: endX, y: turnY });
    stop(contact, endX, end.y);
    return { points, targets };
  }

  function towards(from, to, distance) {
    const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    const t = Math.min(distance, length / 2) / length;
    return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
  }

  function build() {
    const { points, targets } = plan();
    svg.setAttribute("width", main.clientWidth);
    svg.setAttribute("height", main.offsetHeight);

    let d = `M${points[0].x} ${points[0].y}`;
    let at = points[0].y;
    keys = [{ at, length: 0 }];
    const lengthAt = new Map();
    let splitAt = 0;

    for (let i = 1; i < points.length; i += 1) {
      const previous = points[i - 1];
      const point = points[i];
      const next = points[i + 1];
      if (point.jump) {
        d += ` M${point.x} ${point.y}`;
        split = keys[keys.length - 1].length;
        splitAt = d.lastIndexOf(" M");
        at = Math.max(point.y, at + 1);
        keys.push({ at, length: keys[keys.length - 1].length });
        continue;
      }

      const turns = next && !next.jump &&
        Math.abs((point.x - previous.x) * (next.y - point.y) - (point.y - previous.y) * (next.x - point.x)) > 0.5;

      if (turns) {
        const before = towards(point, previous, CORNER);
        const after = towards(point, next, CORNER);
        d += ` L${before.x} ${before.y} Q${point.x} ${point.y} ${after.x} ${after.y}`;
      } else {
        d += ` L${point.x} ${point.y}`;
      }
      route.setAttribute("d", d);
      const length = route.getTotalLength();

      const dx = Math.abs(point.x - previous.x);
      const dy = Math.abs(point.y - previous.y);
      at = dy < 1 ? at + dx * SIDEWAYS_SCROLL : Math.max(point.y, at + dy * 0.4);
      keys.push({ at, length });
      lengthAt.set(`${point.x},${point.y}`, length);
    }

    total = route.getTotalLength();
    track.setAttribute("d", d);
    lines[0].setAttribute("d", d.slice(0, splitAt));
    lines[1].setAttribute("d", d.slice(splitAt));
    [split, total - split].forEach((length, index) => {
      lines[index].style.strokeDasharray = `${length} ${length}`;
    });

    stops.forEach(({ element }) => element.classList.remove("is-live"));
    nodes.replaceChildren();
    stops = targets.map(({ element, x, y }) => {
      const node = create("circle", "thread__node");
      node.setAttribute("cx", x);
      node.setAttribute("cy", y);
      node.setAttribute("r", "5");
      nodes.append(node);
      return { element, node, length: lengthAt.get(`${x},${y}`) };
    });
    render();
  }

  function drawnLength() {
    if (reducedMotion.matches) return total;
    const viewport = window.innerHeight;
    const maxScroll = document.documentElement.scrollHeight - viewport;
    // Over the last screen of scrolling, the tip catches up so the line can always finish.
    const nearEnd = Math.min(1, Math.max(0, (window.scrollY - (maxScroll - viewport)) / viewport));
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    const base = window.scrollY - mainTop + viewport * TIP_AT;
    const tip = base + Math.max(0, keys[keys.length - 1].at - base) * nearEnd;

    if (tip <= keys[0].at) return 0;
    const index = keys.findIndex((key) => key.at >= tip);
    if (index === -1) return total;
    const from = keys[index - 1];
    const to = keys[index];
    return from.length + (to.length - from.length) * ((tip - from.at) / Math.max(1, to.at - from.at));
  }

  function render() {
    frame = 0;
    if (!total) return;
    const drawn = drawnLength();
    [[0, split], [split, total]].forEach(([from, to], index) => {
      const shown = Math.min(to, Math.max(from, drawn)) - from;
      lines[index].style.strokeDashoffset = String(to - from - shown);
      lines[index].style.visibility = shown > 0 ? "visible" : "hidden";
    });
    const point = route.getPointAtLength(drawn);
    head.setAttribute("cx", point.x);
    head.setAttribute("cy", point.y);
    head.style.opacity = !reducedMotion.matches && drawn > 0 && drawn < total - 1 ? "1" : "0";
    stops.forEach(({ element, node, length }) => {
      const live = drawn >= length - 1;
      element.classList.toggle("is-live", live);
      node.classList.toggle("is-live", live);
    });
  }

  const requestRender = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  window.addEventListener("scroll", requestRender, { passive: true });
  reducedMotion.addEventListener?.("change", requestRender);
  new ResizeObserver(build).observe(main);
  document.fonts?.ready.then(build);
})();
