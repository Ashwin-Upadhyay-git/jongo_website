# JONGO Website Architecture

## Overview

This is a responsive, single-page marketing website implemented with semantic HTML, CSS, and dependency-free browser JavaScript. It has no build step or backend. A Google Fonts stylesheet loads Plus Jakarta Sans and Inter, with system font fallbacks when unavailable offline.

## Files

- `index.html` contains the page structure, navigation, capability orbit, scroll-focus technology rows, Why JONGO spotlight, How We Work rail and cards, contact links, and a local inline SVG icon set for all technology chips.
- `styles.css` defines light and dark theme tokens, responsive layouts, brand gradients, reduced-motion behavior, icon chips, the full-width hero with its CSS 3D interface fan, and the scroll-driven styles for sections 02–05.
- `script.js` controls the one-session intro, sequential hero typewriter and accent reveal, theme preference, mobile navigation, scroll-driven progress, word color sweep, reveal effects, and the scroll choreography for the orbit, technology rows, Why JONGO spotlight, and How We Work curved rail/cards.
- `thread.js` draws the page-level orange scroll thread and its single orange travel point, the only orange scroll marker on the page. The line starts at the top of About, enters the top of the capability orbit, resumes at the orbit's stub (replacing it), crosses to the left margin above Services and follows the outer gutter into the contact panel. Sections 03–05 keep their own internal scroll rails and line fills without additional orange markers, so the thread leaves their row and card choreography untouched. Styles are at the end of `styles.css`. Reduced motion shows the finished line and point.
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
- The capability orbit's scroll phases and easing are in `script.js`; its incoming line, arcs, outgoing line, and independent badge stack are in `index.html`. The orbit accent aliases in `styles.css` use JONGO's Coral and Amber tokens and adapt to the active theme.
- Section 03 (`#services`) is a list of `.tech-row` items driven by `updateServicesRows()`; clicking a row scrolls it into the active band. Update service slogans and technology-chip labels in `index.html`; each chip references a local SVG symbol in the inline icon sprite there. Preserve the chip spans and icon references when editing copy.
- Section 04 (`#why`) is the clickable `.spotlight-item` list driven by `updateWhySpotlight()`. Section 05 (`#process`) builds its continuous rail from measured node centers in `rebuildHowPath()` and drives the card reveal in `updateHowWeWork()`; below 920px the rail/nodes hide and cards stack in their settled state. All four scroll systems run from the single rAF-throttled `updateScrollState()` flow and honor `prefers-reduced-motion`.
- Scroll and intro timing behavior is in `script.js`. Shared animation tokens (`--accent-strong`, `--accent-soft`, `--ink-faded`, `--ink-inactive`, `--track`, `--ease-out-expo`, and the `--card-r*/g*/b*` ramps) are near the top of `styles.css` in the light and dark theme blocks.

The contact address used in this implementation is `jongo.team@gmail.com`, the address present on the supplied existing JONGO website. `hello@jongo.co` was not present in the local intent document or the retrieved site content and is therefore not presented as verified.
