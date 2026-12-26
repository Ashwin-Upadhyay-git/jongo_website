# Task: Rebuild `03 — WHAT WE DO: Technology chosen with intention.` (Single-Line Title + 100% Scroll-Driven Row Enlargement & Logos Intact)

## Reference Visuals
- **Current JONGO section:** `https://jongo-website-xq0y.onrender.com/` (`03 — WHAT WE DO`: `01 Web Development`, `02 Mobile Applications`, `03 AI Solutions`, `04 AI Agents`)
- **Animation blueprint:** `https://healthus.ai/` (`{ Who We Help }` scroll-linked single active row)

## Rules (Follow Exactly)
1. **NO auto-play timers or `setInterval`.** Your scroll position alone moves the glowing orange dot, fills the vertical trail (`scaleY`), and enlarges/activates the matching row.
2. **Extend the section title onto a single horizontal line:** **`Technology chosen with intention.`** (no `<br />`, use `font-size: clamp(24px, 3.6vw, 46px)`).
3. **Preserve ALL existing tech stack logos/icons inside the pills** — never remove or convert them to plain text. Apply `filter: grayscale(1); opacity: 0.7` when inactive and `filter: grayscale(0); opacity: 1` when active (and on hover).
4. **Single active row (`aria-current="true"` + `.is-active`):** Smoothly expand its description & tech stack pills via CSS Grid `grid-template-rows: 0fr → 1fr` (`opacity: 0 → 1`, `0.5s cubic-bezier(0.16, 1, 0.3, 1)`), enlarge its heading (`scale(1.03)` in `--accent-strong`), and nudge the arrow (`translateX(5px)`).
5. **One-way branching corner curve & top border wipe (`.is-passed`):** Once the dot passes a row, animate its `40×40` SVG corner (`M0.5 0 Q0.5 40.5 40 40.5`) and horizontal top wipe (`scaleX(0 → 1)`) and keep them revealed.
6. **Clicking any row** smoothly scrolls the page to bring it under the glowing dot. Preserve light/dark theme toggle, `agents.md` brand colors, and `@media (prefers-reduced-motion: reduce)`.
