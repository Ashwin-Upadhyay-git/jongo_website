/*
 * Scroll thread: one continuous orange line that snakes through the page,
 * built from ordered [data-thread] anchors placed in each section. The path
 * is a rounded polyline sampled every few pixels; scroll maps a 60vh
 * scanline to the lit tip of the line and the single orange travel point.
 * The geometry is rebuilt from the live layout on resize, font load, and
 * whenever the main column changes height (for example as rows expand).
 */
(() => {
  const main = document.querySelector("#main");
  if (!main || !("ResizeObserver" in window)) return;

  const NS = "http://www.w3.org/2000/svg";
  const STEP = 6;             // sample spacing along the path, in px
  const SIDEWAYS = 0.45;      // px of scroll per px of horizontal line
  const SCANLINE = 0.6;       // the tip sits this far down the viewport
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const create = (tag, className) => {
    const element = document.createElementNS(NS, tag);
    element.setAttribute("class", className);
    return element;
  };
  const svg = create("svg", "thread");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", "none");
  const track = create("path", "thread__track");
  const line = create("path", "thread__line");
  line.setAttribute("pathLength", "1");
  line.setAttribute("stroke-dasharray", "0 1");
  const dot = create("circle", "thread__dot");
  dot.setAttribute("r", "4");
  svg.append(track, line, dot);
  main.append(svg);

  const vector = (from, to) => ({ x: from.x - to.x, y: from.y - to.y });
  const distance = (v) => Math.hypot(v.x, v.y);
  const unit = (v) => {
    const length = distance(v) || 1;
    return { x: v.x / length, y: v.y / length };
  };
  const round10 = (value) => Math.round(value * 10) / 10;

  let geometry = null; // { d, total, l, x, y, at }
  let frame = 0;
  let buildFrame = 0;

  // Build straight segments with rounded corners from ordered anchors.
  function buildSegments(points) {
    const count = points.length;
    const angles = points.map((point, index) => {
      if (index === 0 || index === count - 1) return 0;
      const incoming = unit(vector(point, points[index - 1]));
      const outgoing = unit(vector(points[index + 1], point));
      return Math.acos(Math.max(-1, Math.min(1, incoming.x * outgoing.x + incoming.y * outgoing.y)));
    });
    const radii = points.map((point, index) => (angles[index] > 0 ? point.r : 0));
    const tangent = (index) => radii[index] * Math.tan(angles[index] / 2);

    for (let i = 0; i < count - 1; i += 1) {
      const segmentLength = distance(vector(points[i + 1], points[i]));
      const totalTangent = tangent(i) + tangent(i + 1);
      if (totalTangent > segmentLength && totalTangent > 0) {
        const scale = segmentLength / totalTangent;
        radii[i] *= scale;
        radii[i + 1] *= scale;
      }
    }

    const segments = [];
    let cursor = points[0];
    const lineTo = (to) => {
      const length = distance(vector(to, cursor));
      if (length > 0.001) segments.push({ kind: "line", a: cursor, b: to, length });
      cursor = to;
    };

    for (let i = 1; i < count - 1; i += 1) {
      const point = points[i];
      const incoming = unit(vector(point, points[i - 1]));
      const outgoing = unit(vector(points[i + 1], point));
      const cross = incoming.x * outgoing.y - incoming.y * outgoing.x;
      const radius = radii[i];
      if (Math.abs(cross) < 0.001 || radius < 0.5) {
        lineTo(point);
        continue;
      }
      const t = tangent(i);
      const before = { x: point.x - incoming.x * t, y: point.y - incoming.y * t };
      const after = { x: point.x + outgoing.x * t, y: point.y + outgoing.y * t };
      lineTo(before);
      const normal = cross > 0 ? { x: -incoming.y, y: incoming.x } : { x: incoming.y, y: -incoming.x };
      const center = { x: before.x + normal.x * radius, y: before.y + normal.y * radius };
      const from = Math.atan2(before.y - center.y, before.x - center.x);
      const sweep = cross > 0 ? angles[i] : -angles[i];
      segments.push({
        kind: "arc",
        c: center,
        r: radius,
        from,
        sweep,
        length: Math.abs(sweep) * radius
      });
      cursor = after;
    }
    lineTo(points[count - 1]);
    return segments;
  }

  function pathData(segments, first) {
    let d = `M${round10(first.x)} ${round10(first.y)}`;
    for (const segment of segments) {
      if (segment.kind === "line") {
        d += ` L${round10(segment.b.x)} ${round10(segment.b.y)}`;
      } else {
        const end = {
          x: segment.c.x + Math.cos(segment.from + segment.sweep) * segment.r,
          y: segment.c.y + Math.sin(segment.from + segment.sweep) * segment.r
        };
        d += ` A${round10(segment.r)} ${round10(segment.r)} 0 0 ${segment.sweep > 0 ? 1 : 0} ${round10(end.x)} ${round10(end.y)}`;
      }
    }
    return d;
  }

  // Sample the path into points and compute the scroll coordinate of each
  // sample. Horizontal runs consume less scroll than vertical ones.
  function samplePath(segments) {
    const total = segments.reduce((sum, segment) => sum + segment.length, 0);
    const count = Math.max(2, Math.ceil(total / STEP) + 1);
    const l = new Float32Array(count);
    const x = new Float32Array(count);
    const y = new Float32Array(count);
    let segmentIndex = 0;
    let segmentStart = 0;

    for (let i = 0; i < count; i += 1) {
      const dist = Math.min(total, i * STEP);
      while (
        segmentIndex < segments.length - 1 &&
        dist > segmentStart + segments[segmentIndex].length
      ) {
        segmentStart += segments[segmentIndex].length;
        segmentIndex += 1;
      }
      const segment = segments[segmentIndex];
      const t = segment.length ? Math.min(1, (dist - segmentStart) / segment.length) : 0;
      if (segment.kind === "line") {
        x[i] = segment.a.x + (segment.b.x - segment.a.x) * t;
        y[i] = segment.a.y + (segment.b.y - segment.a.y) * t;
      } else {
        const angle = segment.from + segment.sweep * t;
        x[i] = segment.c.x + Math.cos(angle) * segment.r;
        y[i] = segment.c.y + Math.sin(angle) * segment.r;
      }
      l[i] = dist;
    }

    const at = new Float32Array(count);
    let index = 0;
    while (index < count) {
      let end = index;
      while (
        end + 1 < count &&
        Math.abs(y[end + 1] - y[end]) < 0.2 * Math.abs(x[end + 1] - x[end])
      ) {
        end += 1;
      }
      if (end > index + 2) {
        const span = l[end] - l[index];
        for (let k = index; k <= end; k += 1) {
          at[k] = y[k] + ((l[k] - l[index]) / span - 0.5) * span * SIDEWAYS;
        }
        index = end + 1;
      } else {
        at[index] = y[index];
        index += 1;
      }
    }
    for (let k = 1; k < count; k += 1) at[k] = Math.max(at[k], at[k - 1]);

    return { l, x, y, at, total };
  }

  function collectAnchors() {
    const parentRect = main.getBoundingClientRect();
    const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;
    const anchors = [];
    main.querySelectorAll("[data-thread]").forEach((element) => {
      const style = getComputedStyle(element);
      if (!element.offsetParent && style.position !== "fixed") return;
      if (style.display === "none" || style.visibility === "hidden") return;
      const rect = element.getBoundingClientRect();
      anchors.push({
        order: Number(element.dataset.thread),
        x: rect.left - parentRect.left,
        y: rect.top - parentRect.top,
        r: Number(element.dataset.r || 0) * rem
      });
    });
    anchors.sort((a, b) => a.order - b.order);
    return anchors;
  }

  function build() {
    buildFrame = 0;
    const anchors = collectAnchors();
    if (anchors.length < 2) return;
    const segments = buildSegments(anchors);
    const d = pathData(segments, anchors[0]);
    const samples = samplePath(segments);
    geometry = { d, ...samples };
    svg.setAttribute("width", main.clientWidth);
    svg.setAttribute("height", main.offsetHeight);
    track.setAttribute("d", d);
    line.setAttribute("d", d);
    render();
  }

  function requestBuild() {
    if (!buildFrame) buildFrame = requestAnimationFrame(build);
  }

  function drawnLength(samples) {
    if (reducedMotion.matches) return samples.total;
    const scan = SCANLINE * window.innerHeight - main.getBoundingClientRect().top;
    const { at, l, total } = samples;
    const count = at.length;
    if (scan <= at[0]) return 0;
    if (scan >= at[count - 1]) return total;
    let low = 0;
    let high = count - 1;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (at[mid] <= scan) low = mid;
      else high = mid;
    }
    const span = at[high] - at[low];
    const t = span > 0 ? (scan - at[low]) / span : 1;
    return l[low] + (l[high] - l[low]) * t;
  }

  function render() {
    frame = 0;
    if (!geometry) return;
    const { l, x, y, total } = geometry;
    const drawn = drawnLength(geometry);
    const fraction = total > 0 ? Math.min(1, Math.max(0, drawn / total)) : 0;
    line.setAttribute("stroke-dasharray", `${fraction.toFixed(5)} 1`);
    line.style.opacity = fraction > 0.0005 ? "1" : "0";

    const last = l.length - 1;
    const index = Math.min(last, Math.max(0, Math.floor(drawn / STEP)));
    const next = Math.min(last, index + 1);
    const t = l[next] > l[index] ? (drawn - l[index]) / (l[next] - l[index]) : 0;
    const px = x[index] + (x[next] - x[index]) * t;
    const py = y[index] + (y[next] - y[index]) * t;
    dot.setAttribute("cx", px.toFixed(2));
    dot.setAttribute("cy", py.toFixed(2));
    dot.style.opacity = drawn > 0.001 ? "1" : "0";
  }

  function requestRender() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  window.addEventListener("scroll", requestRender, { passive: true });
  window.addEventListener("resize", requestBuild, { passive: true });
  reducedMotion.addEventListener?.("change", requestRender);
  new ResizeObserver(requestBuild).observe(main);
  if (document.fonts?.ready) document.fonts.ready.then(requestBuild);
  window.addEventListener("load", requestBuild, { once: true });
  build();
})();
