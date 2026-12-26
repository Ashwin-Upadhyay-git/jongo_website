# Task: Upgrade `03 — WHAT WE DO: Technology chosen with intention.` to Match Healthus.ai's `{ Who We Help }` Scroll-Focus Rows
## Preserve All Existing Tech Stack Logos (Critical)
- **DO NOT remove, replace, or convert existing tech stack pill logos/icons** (`TypeScript`, `React`, `Next.js`, `Node.js`, `.NET`, `PostgreSQL`, `Redis`, `Docker`, `Azure`, `AWS`, `Kotlin`, `Swift`, `SwiftUI`, `Flutter`, `React Native`, `SQLite`, `REST APIs`, `FCM`, `APNs`, and all AI/Agent logos) into plain text.
- Keep their exact existing markup and icon elements intact; apply the inactive/active visual transition (`filter: grayscale(1); opacity: 0.7;` → `filter: grayscale(0); opacity: 1;`) directly to each existing pill/logo element so the logos turn vibrant in full color when the glowing dot activates their row (and on hover).


## Reference URLs
- **Live target section:** `https://jongo-website-xq0y.onrender.com/` (`03 — WHAT WE DO`: `01 Web Development`, `02 Mobile Applications`, `03 AI Solutions`, `04 AI Agents`)
- **Animation blueprint:** `https://healthus.ai/` (`{ Who We Help }` / *"Healthcare Marketing Services, From a Team that Speaks Fluent Healthcare"*)

## Exact Verified Behavior to Implement
Do **NOT** leave all rows expanded statically. As the glowing dot travels down the left vertical scroll rail:
1. **Single active row (`aria-current="true"` + `.is-active`):** Only **one** row is expanded and lit up at any scroll position.
2. **Smooth zero-jank expand/collapse:** Wrap each row's description + tech stack pills in `.row-body-grid` using CSS Grid `grid-template-rows: 0fr` (inactive) → `1fr` (active), `opacity: 0 → 1`, with an inner `.row-body-clip { overflow: hidden; }`. Transition with `0.5s cubic-bezier(0.16, 1, 0.3, 1)`.
3. **Active vs. Inactive contrast:**
   - **Active row:** Heading enlarges (`transform: scale(1.03)`) in JONGO's accent color (`--accent-strong`), tech pills switch to `filter: grayscale(0); opacity: 1`, right arrow shifts `translateX(5px)` in accent color, left rail node lights up (`scale(1.3)`).
   - **Inactive rows:** Heading dimmed (`var(--ink-inactive)` / `scale(0.96)`), body collapsed (`0fr`), pills dimmed (`filter: grayscale(1); opacity: 0.7`), faint arrow.
   - **Hover override:** Hovering any inactive row smoothly previews its heading color, number, and arrow nudge (matching Healthus.ai).
4. **One-way branching corner curve & top border wipe (`.is-passed`):**
   - Each row has an absolute `40×40` SVG curve (`d="M0.5 0 Q0.5 40.5 40 40.5"`, `pathLength="1"`) at its top-left touching the vertical rail, plus a `1.5px` horizontal top line (`.row-top-wipe`) with `transform-origin: 0% 50%`.
   - When the glowing dot passes a row, add `.is-passed` so `stroke-dashoffset: 1 → 0` and `.row-top-wipe` animates `scaleX(0) → scaleX(1)`. Keep `.is-passed` ON even after the dot moves down to the next row.
5. **Alternating subtle row tint:** Odd rows get `background: linear-gradient(90deg, var(--bg-page) 0%, var(--row-tint) 100%)`.
6. **Keep existing colors from `agents.md`**, preserve light/dark theme toggle, allow clicking any row to jump/open it, and include `@media (prefers-reduced-motion: reduce)` fallbacks.

## Required Core CSS Rules
```css
:root { --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1); }

/* Smooth expand/collapse */
.row-body-grid {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.5s var(--ease-out-expo), opacity 0.45s var(--ease-out-expo);
}
.tech-row.is-active .row-body-grid { grid-template-rows: 1fr; opacity: 1; }
.row-body-clip { overflow: hidden; }

/* Enlarge & light up active heading */
.row-title {
  color: var(--ink-inactive);
  transform-origin: 0% 50%;
  transform: scale(0.96);
  transition: color 0.5s ease, transform 0.55s var(--ease-out-expo);
}
.tech-row.is-active .row-title,
.tech-row:hover .row-title { color: var(--accent-strong); transform: scale(1.03); }

/* One-way curved branch + top line wipe */
.row-branch path {
  fill: none; stroke: var(--accent); stroke-width: 1.4;
  stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: 0;
  transition: stroke-dashoffset 0.55s var(--ease-out-expo), opacity 0.3s ease;
}
.tech-row.is-passed .row-branch path { stroke-dashoffset: 0; opacity: 1; }

.row-top-wipe {
  transform-origin: 0% 50%; transform: scaleX(0);
  transition: transform 0.65s var(--ease-out-expo) 0.12s;
}
.tech-row.is-passed .row-top-wipe { transform: scaleX(1); }

/* Desaturated pills when inactive */
.pill {
  filter: grayscale(1); opacity: 0.7;
  transition: filter 0.6s var(--ease-out-expo), opacity 0.6s var(--ease-out-expo);
}
.tech-row.is-active .pill { filter: grayscale(0); opacity: 1; }
