# Task: Rebuild `05 — HOW WE WORK` to Match Healthus.ai's `#framework` Scroll-Driven Curved Line & Rising Cards

## Reference Visuals
- **Target JONGO section:** `https://jongo-website-xq0y.onrender.com/` (`05 — HOW WE WORK`: `01 Understand`, `02 Plan`, `03 Build`, `04 Refine`)
- **Live animation blueprint:** `https://healthus.ai/` (`#framework` / `{ Our Growth Framework }`)

## Exact Behavior Requirements (Do NOT deviate)
1. **100% scroll-dependent** — **NO** auto-loop timers, **NO** `position: sticky`, and **NO** CSS transition lag on card `transform`/`opacity`/`background-color` (update inline per frame via `requestAnimationFrame`).
2. **Do NOT pre-fill Node 01 on entry:** Start `p = 0` on the incoming left vertical line **above Node 01**, with all 4 milestone circles empty and all 4 cards lowered at `translateY(73px)` and inner `opacity: 0.27`.
3. **Single continuous curved `<svg>` path** (`viewBox` dynamically sized on load & resize):
   - Vertical drop down the left edge → smooth rounded left elbow (`r = 34`) → straight horizontal rail passing directly through **all 4 node centers** → smooth rounded right elbow → vertical exit down the right edge.
4. **Exact node-hit timing:** Measure each `.node-outer`'s center `x` with `getBoundingClientRect()` and convert to a normalized `0..1` fraction along `litPath.getTotalLength()` (`nodeThresholds[i]`). Position the glowing dot `<g>` with `litPath.getPointAtLength(p * totalLen)`.
5. **Two-ring circular milestone nodes:**
   - **Unreached:** `22px` outer ring (`inset 0 0 0 1px var(--rule-soft)`), `15px` inner dot matching page background at `scale(0.55)`.
   - **Reached (`p >= nodeThresholds[i]`):** outer ring turns `--accent`, inner dot fills solid `--accent` and scales to `scale(1)`.
6. **Per-frame card interpolation as dot approaches & hits each node:**
   - `localP = clamp((p - (nodeThresholds[i] - 0.04)) / 0.16)`
   - `transform`: `translateY(73px)` → `translateY(0)` (`none`)
   - Inner icon / number / `h3` / `p` `opacity`: `0.27` → `1.0`
   - `background-color`: RGB ramp from muted unreached surface to crisp active surface
7. **Preserve JONGO brand colors from `agents.md`**, light/dark theme toggle, responsive mobile stacking (`< 920px` hides SVG and stacks cards), and `@media (prefers-reduced-motion: reduce)` fallbacks (show all cards settled at `p = 1`).

## Core CSS
```css
:root {
  --bg-page: #f7f5f0;
  --ink: #17191c;
  --ink-muted: #5d6166;
  --rule-soft: #ddd9d0;
  --accent: #f26a1b;        /* Swap with JONGO accent from agents.md */
  --accent-glow: #ff8e3c;   /* Swap with JONGO glow tint */
  --track: rgba(23, 25, 28, 0.14);
  --card-r0: 245; --card-g0: 242; --card-b0: 236;
  --card-r1: 233; --card-g1: 227; --card-b1: 217;
}
[data-theme="dark"] {
  --bg-page: #111316;
  --ink: #f4f2ed;
  --ink-muted: #a2a8b2;
  --rule-soft: #2c313b;
  --track: rgba(244, 242, 237, 0.16);
  --card-r0: 23; --card-g0: 26; --card-b0: 32;
  --card-r1: 35; --card-g1: 40; --card-b1: 49;
}

.how-stage { position: relative; padding-top: 24px; }
.framework-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 2; }

.nodes-row {
  position: relative; z-index: 3; height: 24px; margin: 0 28px 24px 54px;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; align-items: center;
}
.node-slot { display: flex; align-items: center; padding-left: 20px; }
.node-outer {
  width: 22px; height: 22px; border-radius: 999px; background: var(--bg-page);
  display: grid; place-items: center; box-shadow: inset 0 0 0 1px var(--rule-soft);
  transition: box-shadow 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}
.node-outer.is-reached { box-shadow: inset 0 0 0 1px var(--accent); }
.node-inner {
  width: 15px; height: 15px; border-radius: 999px; background: var(--bg-page);
  transform: scale(0.55); transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.35s ease;
}
.node-outer.is-reached .node-inner { background: var(--accent); transform: scale(1); }

.steps-grid {
  position: relative; z-index: 3; list-style: none; margin: 0 28px 0 54px;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px;
}
.step-card {
  display: flex; flex-direction: column; border-radius: 15px; padding: 20px 22px 24px; min-height: 208px;
  background-color: rgb(var(--card-r0), var(--card-g0), var(--card-b0));
  transform: translateY(73px); will-change: transform, background-color;
}
.step-icon, .step-num, .step-title, .step-desc { opacity: 0.27; will-change: opacity; }

@media (max-width: 920px) {
  .framework-svg, .nodes-row { display: none; }
  .steps-grid { margin: 0; grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) { .steps-grid { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) {
  .step-card { transform: none !important; }
  .step-icon, .step-num, .step-title, .step-desc { opacity: 1 !important; }
}
