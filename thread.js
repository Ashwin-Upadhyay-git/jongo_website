/*
 * Scroll thread: one orange path through the whole page. It runs into the
 * capability orbit, then takes over the rails of sections 03-05 (their own
 * rails are hidden in styles.css) and ends at the contact panel.
 * The route is measured from the live layout, so it follows resizes and fonts.
 */
(() => {
  const main = document.querySelector("#main");
  const about = document.querySelector("#about");
  const contact = document.querySelector("#contact");
  const orbitStub = document.querySelector(".outgoing-svg");
  const orbitIncoming = document.querySelector(".incoming-svg");
  const services = document.querySelector("#services");
  const capabilities = document.querySelector("#capabilities");
  const orbitScene = document.querySelector(".orbit-scene");
  const orbitArcs = document.querySelector(".orbit-arcs-svg");
  const scrollCue = document.querySelector(".hero__scroll span");
  const servicesRail = document.querySelector(".left-rail");
  const whyRail = document.querySelector(".spotlight-rail");
  const howStage = document.querySelector("#howStage");
  if (!main || !about || !contact || !orbitStub || !orbitIncoming || !services || !capabilities || !orbitScene || !orbitArcs || !scrollCue || !servicesRail || !whyRail || !howStage || !("ResizeObserver" in window)) return;

  const TIP_AT = 0.65;          // the tip sits this far down the viewport
  const SIDEWAYS_SCROLL = 0.45; // px of scroll per px of horizontal line
  const CORNER = 34;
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
  const mask = create("mask", "");
  mask.id = "thread-mask";
  mask.setAttribute("maskUnits", "userSpaceOnUse");
  const head = create("circle", "thread__head");
  head.setAttribute("r", "6");
  const painted = create("g", "");
  painted.setAttribute("mask", "url(#thread-mask)");
  painted.append(track, ...lines);
  svg.append(mask, route, painted, head);
  main.append(svg);
  main.classList.add("thread-ready");

  let keys = [];  // [{ at: scroll position in main, length: drawn length }]
  let total = 0;
  let split = 0; // drawn length at which the line enters the orbit
  let gaps = [];
  let seenOrbit;
  const marks = {};
  let samples = null; // cached path points so scroll frames never query SVG geometry
  let cachedScrollHeight = 0;
  let cachedMainTop = 0;
  function cacheDocumentMetrics() {
    cachedScrollHeight = document.documentElement.scrollHeight;
    cachedMainTop = main.getBoundingClientRect().top + window.scrollY;
  }
  let renderDirty = false;
  let buildDirty = false;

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
    const scale = ring.width / 396;
    const stageTop = ring.top - origin.top;
    const viewport = window.innerHeight;
    // Hand off exactly at the orbit's incoming start and outgoing end.
    // orbit.js maps 85vh -> 4vh of stage top; TIP_AT = 0.65 converts that to scan coords.
    const incomingX = ring.left - origin.left + 48 * scale;
    // Inline SVGs use xMidYMid meet, so account for vertical letterboxing on scaled stages.
    const entryY = orbitIncoming.getBoundingClientRect().top + (124 - 124 * scale) / 2 - origin.top;
    const outgoingX = ring.left - origin.left + 198 * scale;
    const exitY = stub.bottom - origin.top - (76 - 76 * scale) / 2;
    const incomingAt = stageTop - viewport * (0.85 - TIP_AT);
    const outgoingAt = stageTop + viewport * (TIP_AT - 0.04);
    // Start under "Scroll to explore" and stay in that column unless About's content needs it.
    const cue = box(scrollCue);
    const cueX = cue.x + cue.width / 2;
    const points = [{ x: cueX, y: cue.y + cue.height + 4 }];
    let lane = cueX;
    const crowded = [...about.querySelectorAll(".eyebrow, h2, p, img")].some((el) => box(el).x < cueX + 16);
    if (crowded) {
      points.push({ x: cueX, y: shell.y + 36 }, { x: gutter, y: shell.y + 36 });
      lane = gutter;
    }
    points.push(
      { x: lane, y: entryY, at: incomingAt - 140 },
      { x: incomingX, y: entryY, at: incomingAt },
    );
    // The orbit owns the split arcs and outgoing path until the rejoined dot.
    points.push({ x: outgoingX, y: exitY, jump: true, at: outgoingAt });

    // Where the tip should sit on screen to stay in step with each section's own reveal.
    const focus = (y, share) => y + viewport * (TIP_AT - share);

    // 03 and 04: run straight from one rail to the next.
    const railX = (rail) => box(rail).x + box(rail).width / 2;
    const servicesX = railX(servicesRail);
    const whyX = railX(whyRail);
    const services3 = box(servicesRail);
    const why4 = box(whyRail);
    const crossToWhy = box(document.querySelector("#why .eyebrow")).y - 80;
    const whyBottom = why4.y + why4.height + 24;
    points.push(
      { x: outgoingX, y: exitY + CORNER * 2 },
      { x: servicesX, y: exitY + CORNER * 2, at: outgoingAt + 220 },
      { x: servicesX, y: services3.y - 12, at: focus(services3.y - 12, 0.56), mark: "railStart" },
      { x: servicesX, y: services3.y + services3.height, at: focus(services3.y + services3.height, 0.56), mark: "railEnd" },
      { x: servicesX, y: crossToWhy },
      { x: whyX, y: crossToWhy },
      { x: whyX, y: why4.y, at: focus(why4.y, 0.58) },
      { x: whyX, y: whyBottom, at: focus(whyBottom, 0.58) },
    );

    // 05: the same curve the section used to draw itself (wide screens only).
    const end = box(contact);
    let lastX = gutter;
    if (window.innerWidth > 920) {
      const stage = box(howStage);
      const node = howStage.querySelector(".node-outer").getBoundingClientRect();
      const railY = stage.y + node.top + node.height / 2 - howStage.getBoundingClientRect().top;
      const left = stage.x + 16;
      const right = stage.x + stage.width - 10;
      const top = whyBottom;
      const bottom = stage.y + stage.height + 50;
      // Matches updateHowWeWork(): progress = (48% of viewport - stage top) / 90% of viewport.
      const length = (railY - top) + (right - left) + (bottom - railY);
      const when = (travelled) => stage.y + viewport * (TIP_AT - 0.48 + 0.9 * (travelled / length));
      points.push(
        { x: left, y: whyBottom },
        { x: left, y: railY, at: when(railY - top), radius: 34 },
        { x: right, y: railY, at: when(railY - top + right - left), radius: 34 },
        { x: right, y: bottom, at: when(length) },
      );
      lastX = right;
    } else {
      points.push({ x: gutter, y: whyBottom });
    }

    const turnY = end.y - 34;
    const endX = window.innerWidth > 920 ? end.x + end.width / 2 : end.x + 28;
    points.push({ x: lastX, y: turnY }, { x: endX, y: turnY }, { x: endX, y: end.y });
    return points;
  }

  // Where a rail would cross a heading, the line passes behind it instead.
  function gapsBehindHeadings() {
    return [["#services", servicesRail], ["#why", whyRail]].flatMap(([section, rail]) => {
      const x = box(rail).x + box(rail).width / 2;
      const crossed = [...document.querySelectorAll(`${section} :is(.section-heading, .why-header) :is(h2, p)`)].filter((element) => {
        const own = element.getBoundingClientRect();
        const left = box(element).x;
        const range = document.createRange();
        range.selectNodeContents(element);
        return [...range.getClientRects()].some((r) => x > left + r.left - own.left - 12 && x < left + r.right - own.left + 12);
      }).map(box);
      if (!crossed.length) return [];
      const top = Math.min(...crossed.map((c) => c.y)) - 14;
      const bottom = Math.max(...crossed.map((c) => c.y + c.height)) + 14;
      return [{ x: x - 14, y: top, width: 28, height: bottom - top }];
    });
  }

  function towards(from, to, distance) {
    const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    const t = Math.min(distance, length / 2) / length;
    return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
  }

  function build() {
    // Never measure geometry while the homepage view is hidden by a sub-view;
    // hidden sections report zero offsets and would draw a stray segment at (0,0).
    if (document.body.classList.contains("home-subpage") || !about.offsetWidth) return;
    const points = plan();
    svg.setAttribute("width", main.clientWidth);
    svg.setAttribute("height", main.offsetHeight);

    let d = `M${points[0].x} ${points[0].y}`;
    let at = points[0].y;
    keys = [{ at, length: 0 }];
    let splitAt = 0;

    for (let i = 1; i < points.length; i += 1) {
      const previous = points[i - 1];
      const point = points[i];
      const next = points[i + 1];
      if (point.jump) {
        d += ` M${point.x} ${point.y}`;
        split = keys[keys.length - 1].length;
        splitAt = d.lastIndexOf(" M");
        at = point.at ?? Math.max(point.y, at + 1);
        keys.push({ at, length: keys[keys.length - 1].length });
        continue;
      }

      const turns = next && !next.jump && !next.curve && !point.curve &&
        Math.abs((point.x - previous.x) * (next.y - point.y) - (point.y - previous.y) * (next.x - point.x)) > 0.5;

      if (point.curve) {
        const dx = point.x - previous.x;
        const dy = point.y - previous.y;
        d += ` C${previous.x + dx * 0.5} ${previous.y} ${point.x - dx * 0.1} ${previous.y + dy * 0.35} ${point.x} ${point.y}`;
      } else if (turns) {
        const before = towards(point, previous, point.radius || CORNER);
        const after = towards(point, next, point.radius || CORNER);
        d += ` L${before.x} ${before.y} Q${point.x} ${point.y} ${after.x} ${after.y}`;
      } else {
        d += ` L${point.x} ${point.y}`;
      }
      route.setAttribute("d", d);
      const length = route.getTotalLength();

      const dx = Math.abs(point.x - previous.x);
      const dy = Math.abs(point.y - previous.y);
      if (point.at) at = point.at;
      else at = dy < 1 ? at + dx * SIDEWAYS_SCROLL : Math.max(point.y, at + dy * 0.4);
      keys.push({ at, length });
      if (point.mark) marks[point.mark] = length;
    }

    total = route.getTotalLength();
    // Sample the full path once per build; scroll frames read only these arrays.
    const STEP = 8;
    const count = Math.max(2, Math.ceil(total / STEP) + 1);
    const sL = new Float32Array(count);
    const sX = new Float32Array(count);
    const sY = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      const dist = Math.min(total, i * STEP);
      const pt = route.getPointAtLength(dist);
      sL[i] = dist;
      sX[i] = pt.x;
      sY[i] = pt.y;
    }
    samples = { sL, sX, sY, step: STEP };
    gaps = gapsBehindHeadings();
    const rect = (at, fill) => {
      const element = create("rect", "");
      Object.entries({ ...at, fill }).forEach(([name, value]) => element.setAttribute(name, value));
      return element;
    };
    const all = { x: 0, y: 0, width: main.clientWidth, height: main.offsetHeight };
    Object.entries(all).forEach(([name, value]) => mask.setAttribute(name, value));
    mask.replaceChildren(rect(all, "white"), ...gaps.map((gap) => rect(gap, "black")));
    // Fixed timings (point.at) win: hurry the stretch before them if it runs late.
    for (let i = keys.length - 2; i >= 0; i -= 1) {
      const run = keys[i + 1].length - keys[i].length;
      keys[i].at = Math.min(keys[i].at, keys[i + 1].at - Math.max(1, run * 0.15));
    }
    track.setAttribute("d", d);
    lines[0].setAttribute("d", d.slice(0, splitAt));
    lines[1].setAttribute("d", d.slice(splitAt));
    [split, total - split].forEach((length, index) => {
      lines[index].style.strokeDasharray = `${length} ${length}`;
    });
    cacheDocumentMetrics();
    cacheRowMetrics();
    render();
  }

  function drawnLength() {
    if (reducedMotion.matches) return total;
    const viewport = window.innerHeight;
    const maxScroll = cachedScrollHeight - viewport;
    // Over the last screen of scrolling, the tip catches up so the line can always finish.
    const nearEnd = Math.min(1, Math.max(0, (window.scrollY - (maxScroll - viewport)) / viewport));
    const base = window.scrollY - cachedMainTop + viewport * TIP_AT;
    const tip = base + Math.max(0, keys[keys.length - 1].at - base) * nearEnd;

    if (tip <= keys[0].at) return 0;
    const index = keys.findIndex((key) => key.at >= tip);
    if (index === -1) return total;
    const from = keys[index - 1];
    const to = keys[index];
    return from.length + (to.length - from.length) * ((tip - from.at) / Math.max(1, to.at - from.at));
  }

  // A service row lights only when the line actually gets to it.
  // Row/node metrics are cached in build() so scroll frames do zero layout reads.
  const rows = [...document.querySelectorAll("#servicesWrap .tech-row")];
  let rowMetrics = [];
  function cacheRowMetrics() {
    rowMetrics = rows.map((row) => {
      const node = row.querySelector(".row-node");
      return { top: box(row).y, nodeTop: node ? node.offsetTop : 0 };
    });
  }
  function lightRows(drawn, tipY) {
    const onRail = drawn >= marks.railStart;
    const past = drawn > marks.railEnd;
    rows.forEach((row, i) => {
      const m = rowMetrics[i];
      if (!m) return;
      // The branch leaves the rail 40px above the row; the dot sits 40px below its top.
      const atRow = past || (onRail && tipY >= m.top - 40);
      const reached = past || (onRail && tipY >= m.top + m.nodeTop - 1);
      if (row._atRow !== atRow) { row._atRow = atRow; row.classList.toggle("thread-at-row", atRow); }
      if (row._reached !== reached) { row._reached = reached; row.classList.toggle("is-reached", reached); }
    });
  }

  let lastDrawn = -1;
  let lastHeadOpacity = "";
  let lastLeftOrbit = null;
  function render() {
    if (!total || document.body.classList.contains("home-subpage")) return;
    // The line waits at the orbit until the orbit's own dot has finished its journey.
    const orbit = reducedMotion.matches ? 1 : (window.JongoOrbitProgress ?? 1);
    seenOrbit = window.JongoOrbitProgress;
    // Reduced motion shows the completed line and point without scroll tracking.
    let drawn = reducedMotion.matches ? total : drawnLength();
    if (!reducedMotion.matches && orbit < 0.999) drawn = Math.min(drawn, split);
    const leftOrbit = drawn > split + 1;
    if (lastLeftOrbit !== leftOrbit) {
      lastLeftOrbit = leftOrbit;
      main.classList.toggle("thread-left-orbit", leftOrbit);
    }
    const moved = Math.abs(drawn - lastDrawn) >= 0.4;
    if (moved) {
      lastDrawn = drawn;
      [[0, split], [split, total]].forEach(([from, to], index) => {
        const shown = Math.min(to, Math.max(from, drawn)) - from;
        const offset = String(to - from - shown);
        if (lines[index].style.strokeDashoffset !== offset) lines[index].style.strokeDashoffset = offset;
        const visibility = shown > 0 ? "visible" : "hidden";
        if (lines[index].style.visibility !== visibility) lines[index].style.visibility = visibility;
      });
    }
    const { sL, sX, sY, step } = samples;
    const idx = Math.min(sL.length - 2, Math.max(0, Math.floor(drawn / step)));
    const span = sL[idx + 1] - sL[idx];
    const mix = span > 0 ? (drawn - sL[idx]) / span : 0;
    // Never interpolate across the orbit's M-jump: that would place the head in
    // empty space between the incoming line end and the outgoing line start.
    const jump = Math.hypot(sX[idx + 1] - sX[idx], sY[idx + 1] - sY[idx]) > step * 3;
    const px = jump ? sX[mix < 0.5 ? idx : idx + 1] : sX[idx] + (sX[idx + 1] - sX[idx]) * mix;
    const py = jump ? sY[mix < 0.5 ? idx : idx + 1] : sY[idx] + (sY[idx + 1] - sY[idx]) * mix;
    // Always sync head to the current sampled geometry, even if drawn did not
    // change after a rebuild (otherwise stale coordinates linger off-track).
    lightRows(drawn, py);
    const cx = px.toFixed(2);
    const cy = py.toFixed(2);
    if (head.getAttribute("cx") !== cx) head.setAttribute("cx", cx);
    if (head.getAttribute("cy") !== cy) head.setAttribute("cy", cy);
    const behind = gaps.some((g) => px > g.x && px < g.x + g.width && py > g.y && py < g.y + g.height);
    // During the orbit handoff no dot is shown (orbit SVG dots are hidden), so
    // the line finishes and resumes cleanly without a parked or detached ball.
    const inOrbit = !reducedMotion.matches && !leftOrbit && drawn >= split - 1 && orbit > 0.002;
    const opacity = drawn > 0 && !behind && !inOrbit ? "1" : "0";
    if (opacity !== lastHeadOpacity) {
      head.style.opacity = opacity;
      lastHeadOpacity = opacity;
    }
  }

  const frame = window.JongoFrame;
  const requestRender = () => {
    renderDirty = true;
    if (frame) frame.wake();
    else if (!standaloneFrame) standaloneFrame = requestAnimationFrame(standaloneRun);
  };
  let standaloneFrame = 0;
  function standaloneRun() {
    standaloneFrame = 0;
    if (buildDirty) { buildDirty = false; build(); }
    if (renderDirty) { renderDirty = false; render(); }
  }

  // Rebuild geometry once after layout height settles, not on every
  // transition frame of expanding rows and pillars.
  let buildTimer = 0;
  function scheduleBuild() {
    clearTimeout(buildTimer);
    buildTimer = setTimeout(() => {
      if (document.body.classList.contains("home-subpage")) return;
      buildDirty = true;
      requestRender();
    }, 140);
  }

  build();
  if (frame) {
    // Geometry reads happen in the read phase; SVG attribute writes in the write phase.
    frame.add(() => {
      if (buildDirty) { buildDirty = false; build(); renderDirty = false; }
      if (window.JongoOrbitProgress !== seenOrbit) renderDirty = true;
      return false;
    }, 'read');
    frame.add(() => {
      if (renderDirty) { renderDirty = false; render(); }
      return false;
    });
  }
  window.addEventListener("jongo:home-ready", () => {
    clearTimeout(buildTimer);
    build();
    render();
  });
  window.addEventListener("scroll", () => {
    if (!reducedMotion.matches) requestRender();
  }, { passive: true });
  reducedMotion.addEventListener?.("change", () => { requestRender(); });
  const observer = new ResizeObserver(scheduleBuild);
  // Observe the orbit stage too: font/layout shifts move its top even when main's
  // total height stays fixed, which otherwise leaves a stale handoff point.
  [main, orbitScene, servicesRail.parentElement, whyRail.parentElement, howStage].forEach((el) => el && observer.observe(el));
  window.addEventListener("resize", scheduleBuild);
  function settleGeometry() {
    if (document.body.classList.contains("home-subpage")) return;
    clearTimeout(buildTimer);
    build();
    render();
  }
  document.fonts?.ready.then(() => { settleGeometry(); setTimeout(scheduleBuild, 500); });
  window.addEventListener("load", () => { settleGeometry(); setTimeout(settleGeometry, 600); }, { once: true });
})();
