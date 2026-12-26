# Task: Rebuild `04 — WHY JONGO` (Single-Line Centered Title + 100% Scroll-Driven Translucent-to-Dark Spotlight)

## Rules (Follow Exactly)
1. **NO auto-play timers or `setInterval`.** Your scroll position alone moves the orange glowing dot, fills the vertical trail (`scaleY`), and activates the matching bold slogan.
2. **Single-line centered title on top:** **`Good work comes from working well.`** (no `<br />`), with `04 — WHY JONGO` above and the subtitle centered below.
3. **NO images and NO orange horizontal divider bars.**
4. **Translucent → Dark pop-right effect:** Inactive slogans sit faded (`--ink-faded`) at `translateX(0) scale(0.96)` with collapsed descriptions. The single active slogan (under the glowing dot) shifts right (`translateX(26px)`), scales slightly (`scale(1.02)`), turns crisp dark ink (`var(--ink)`), lights up its colored dot, and slides its description open (`grid-template-rows: 1fr; opacity: 1`).
5. **Clicking any slogan** smoothly scrolls the page to bring that pillar under the dot. Preserve light/dark theme toggle, `agents.md` brand colors, and `@media (prefers-reduced-motion: reduce)`.
