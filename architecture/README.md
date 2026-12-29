# JONGO Website Architecture

## Overview

This is a responsive marketing website implemented with semantic HTML, CSS, and dependency-free browser JavaScript. It has no build step or backend. `index.html` hosts the homepage plus four seamless in-page views (`/about`, `/capabilities`, `/services`, `/process`) switched instantly via `history.pushState` with no page reload; standalone copies of those four pages also exist for direct loads. A non-blocking Google Fonts stylesheet loads Plus Jakarta Sans and Inter, with system font fallbacks when unavailable offline.

Performance model: one shared `requestAnimationFrame` hub (`frame-hub.js`) drives all scroll/animation work, pauses when the tab is hidden, and stays idle when nothing moves. Scroll-frame code uses cached document-space geometry and pre-sampled SVG paths instead of per-frame layout reads; the dot canvas caches element rects and static dot attributes and batches arcs by fill style. Damping is time-normalized so motion feels identical at 60Hz, 120Hz, and on slower devices. `prefers-reduced-motion` is respected everywhere.

## Files

- `index.html` contains the page structure, navigation, capability orbit, scroll-focus technology rows, Why JONGO spotlight, How We Work rail and cards, contact links, and a local inline SVG icon set for all technology chips.
- `styles.css` defines light and dark theme tokens, responsive layouts, brand gradients, reduced-motion behavior, icon chips, the full-width hero with its CSS 3D interface fan, and the scroll-driven styles for sections 02–05.
- `script.js` controls the one-session intro, sequential hero typewriter and accent reveal, theme preference, mobile navigation, word color sweep, reveal effects, and the tip-synced choreography for the technology rows, Why JONGO spotlight, and How We Work cards.
- `orbit.js` drives the orange capability orbit's balanced scroll-sync timeline (85vh → 4vh): incoming single dot, split/expand ring with 4 upright exact-color capability badges and center text, dual glowing semicircle arcs, and a visible rejoined outgoing dot. Reduced motion shows the finished orbit.
- `dot-matrix.js` draws the fixed readability-first 5-color Dot Matrix background (`#dotCanvas`) behind `header, main, footer`. Locked config: 24px spacing, 57px clear zone, 0.66 max fade, 1.15px base dot radius, 35% deterministic colored dots (from the 5 non-black JONGO logo colors) and 65% subtle neutral. Dots use a deterministic `hash2D(c, r)` so they never flicker, and include a 75%-max pointer spotlight (128px reach) restricted to empty space: hovering any `SELECTOR` element zeroes the boost, and `pBoost * (1 - prox)` ensures text/element fade always wins. Geometry is cached in document coordinates and refreshed only on layout/theme/view changes (via `ResizeObserver`-style event hooks and a debounced `MutationObserver`); scroll frames use subtraction, quantized alpha, and batched canvas arcs. Touch pointer moves do not trigger spotlight repaints.
- `thread.js` draws one orange path and travel point through the page: About, connecting pixel-exactly into the orbit's incoming curve start and resuming from the outgoing line end (handing the glowing dot to `orbit.js` during the split/expand phases), then down the services rail, the Why JONGO rail and the How We Work curve, ending at the contact panel. It hides those three section rails and times its tip to match each section's reveal. Below 920px the How We Work stretch stays in the outer gutter. Styles are at the end of `styles.css`. Reduced motion shows the finished line and point.
- The transparent `.jongo-footer` stacks a 3-column link grid (`.footer-grid`), a 1px `.footer-divider-bar`, a `.footer-utility-bar` (copyright, Terms/Privacy, and 5 circular inline-SVG social buttons), and the giant scroll-driven `#wmStage` wordmark, in that order. Grid links point to real section IDs or `mailto:connect@jongo.co`.
- `pages.css`, `pages.js`, `catalog-data.js`, `home-views.js`, and `service-explore.js` power the four shared sub-page views and their standalone counterparts: capability pills with a moving JONGO gradient and a boxy floating tech-stack suggestion, explorable core service rows whose chat preview changes per hovered pill/CTA, and a 60-item filterable automation catalog with 8 track filters (`All (7 tracks)` first by default).
- `architecture/build-pages.py`, `architecture/integrate-views.py`, and `architecture/upgrade_service_tags.py` generate and synchronize the standalone pages and the integrated views from the shared chrome partials and local reference HTML.
- `assets/jongo-wordmark.png` is the backgroundless HD Jongo wordmark used in the header, preloader, and inline in the About trust heading; `assets/jongo-wordmark-0.png` is the backgroundless J mark used in About, contact, and the mobile hero preview; `assets/jongo-favicon.png` is the transparent J favicon. `assets/Pasted image.png` and `assets/extended_image.png` are the original supplied artwork.
- `assets/jongo-wordmark-0.png` through `jongo-wordmark-4.png` are the five HD transparent letter slices used by the scroll-driven footer wordmark (`#wmStage`). `updateFooterWordmark()` in `script.js` slides each slice up through its `.wm-mask` with a left-to-right stagger, using the healthus.ai progress formula; reduced motion shows the full wordmark.
- `agents.md` and `INTENT.md` remain the local brand and content sources. Reference animation studies live in `animation/`.

## Run locally

Open `index.html` directly in a modern browser or serve this directory with any static file server. No package installation is required.

## Editing

- Edit section copy and the confirmed contact address in `index.html`.
- The floating WhatsApp action opens a prefilled share draft; update its `href` to a JONGO `wa.me` number when one is available.
- The technology lists in the service details are illustrative options, not a claim that every project uses one fixed stack.
- The hero's interface panels are CSS-built visual studies, not screenshots or claims about shipped client work.
- Adjust theme colors and the five-stop JONGO gradients (`--jongo-grad-vivid` for surfaces and `--jongo-grad-contrast` for readable text) near the top of `styles.css`.
- The capability orbit's scroll phases, time-normalized easing, cached stage geometry, and pre-sampled SVG paths are in `orbit.js`; its incoming line, arcs, outgoing line, and independent badge stack are in `index.html`. The orbit accent aliases in `styles.css` use JONGO's Coral and Amber tokens and adapt to the active theme.
- Section 03 (`#services`) is a list of `.tech-row` items driven by `updateServicesRows()`; clicking a row scrolls it into the active band. Update service slogans and technology-chip labels in `index.html`; each chip references a local SVG symbol in the inline icon sprite there. Preserve the chip spans and icon references when editing copy.
- Section 04 (`#why`) is the clickable `.spotlight-item` list driven by `updateWhySpotlight()`. Section 05 (`#process`) builds its continuous rail from measured node centers in `rebuildHowPath()` and drives the card reveal in `updateHowWeWork()`; below 920px the rail/nodes hide and cards stack in their settled state. All four scroll systems run from the single rAF-throttled `updateScrollState()` flow and honor `prefers-reduced-motion`.
- Scroll and intro timing behavior is in `script.js`. Shared animation tokens (`--accent-strong`, `--accent-soft`, `--ink-faded`, `--ink-inactive`, `--track`, `--ease-out-expo`, and the `--card-r*/g*/b*` ramps) are near the top of `styles.css` in the light and dark theme blocks.

`connect@jongo.co` is the only official contact address used on the website.
