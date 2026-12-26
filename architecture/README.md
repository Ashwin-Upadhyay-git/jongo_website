# JONGO Website Architecture

## Overview

This is a responsive, single-page marketing website implemented with semantic HTML, CSS, and dependency-free browser JavaScript. It has no build step or backend. A Google Fonts stylesheet loads Plus Jakarta Sans and Inter, with system font fallbacks when unavailable offline.

## Files

- `index.html` contains the page structure, navigation, capability orbit, scroll-focus technology rows, Why JONGO spotlight, How We Work cards, contact links, the `[data-thread]` anchors that route the page thread, and a local inline SVG icon set for all technology chips.
- `styles.css` defines light and dark theme tokens, responsive layouts, brand gradients, reduced-motion behavior, icon chips, the full-width hero with its CSS 3D interface fan, and the scroll-driven styles for sections 02–05.
- `script.js` controls the one-session intro, sequential hero typewriter and accent reveal, theme preference, mobile navigation, word color sweep, reveal effects, and the scroll choreography for the orbit, technology rows, Why JONGO spotlight, and How We Work cards.
- `thread.js` draws the page-level orange scroll thread and its single orange travel point, the only orange scroll marker on the page. It measures the ordered `[data-thread]` anchors in every section (with separate desktop and compact anchor sets), builds one rounded continuous SVG path, and samples it every few pixels so a 60vh scanline maps scroll to the lit tip and dot. Horizontal runs consume less scroll than vertical ones, and the geometry rebuilds on resize, font load, and `#main` height changes. Reduced motion shows the finished line and point. Styles are at the end of `styles.css`.
- `assets/Pasted image.png` is the supplied J mark; `assets/extended_image.png` is the supplied JONGO wordmark. The page uses the J mark on dark surfaces to preserve the artwork's black background.
- `agents.md` and `INTENT.md` remain the local brand and content sources. Reference animation studies live in `animation/`.

## Run locally

Open `index.html` directly in a modern browser or serve this directory with any static file server. No package installation is required.

## Editing

- Edit section copy and the confirmed contact address in `index.html`.
- The floating WhatsApp action opens a prefilled share draft; update its `href` to a JONGO `wa.me` number when one is available.
- The technology lists in the service details are illustrative options, not a claim that every project uses one fixed stack.
- The hero's interface panels are CSS-built visual studies, not screenshots or claims about shipped client work.
- Adjust theme colors and the five-stop JONGO gradients (`--jongo-grad-vivid` for surfaces and `--jongo-grad-contrast` for readable text) near the top of `styles.css`.
- The capability orbit's scroll phases and easing are in `script.js`; its arcs and independent badge stack are in `index.html`. The orbit accent aliases in `styles.css` use JONGO's Coral and Amber tokens and adapt to the active theme.
- Section 03 (`#services`) is a list of `.tech-row` items driven by `updateServicesRows()`; clicking a row scrolls it into the active band. Update service slogans and technology-chip labels in `index.html`; each chip references a local SVG symbol in the inline icon sprite there. Preserve the chip spans and icon references when editing copy.
- Section 04 (`#why`) is the clickable `.spotlight-item` list driven by `updateWhySpotlight()`. Section 05 (`#process`) drives the card reveal in `updateHowWeWork()`; below 920px the cards stack in their settled state. All four section choreographies and the page thread honor `prefers-reduced-motion`; the section systems share the single rAF-throttled `updateScrollState()` flow.
- To adjust the thread's route, edit the `[data-thread]` anchors in `index.html` (keep the order numbers sequential; desktop and compact sets are toggled at the 1040px breakpoint). The thread is the only scroll-progress line on the page; do not add separate rail or marker systems.
- Scroll and intro timing behavior is in `script.js`. Shared animation tokens (`--accent-strong`, `--accent-soft`, `--ink-faded`, `--ink-inactive`, `--track`, `--ease-out-expo`, and the `--card-r*/g*/b*` ramps) are near the top of `styles.css` in the light and dark theme blocks.

The contact address used in this implementation is `jongo.team@gmail.com`, the address present on the supplied existing JONGO website. `hello@jongo.co` was not present in the local intent document or the retrieved site content and is therefore not presented as verified.
