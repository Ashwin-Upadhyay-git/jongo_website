# JONGO Website Architecture

## Overview

This is a responsive, single-page marketing website implemented with semantic HTML, CSS, and dependency-free browser JavaScript. It has no build step, backend, or external runtime dependencies.

## Files

- `index.html` contains the page structure, navigation, capability content, service slogans and technology options with a local inline SVG icon set, process, and contact links.
- `styles.css` defines light and dark theme tokens, responsive layouts, brand gradients, reduced-motion behavior, icon chips, and the full-width hero with its CSS 3D interface fan.
- `script.js` controls the one-session intro, sequential hero typewriter and accent reveal, theme preference, mobile navigation, scroll-driven progress, word color sweep, reveal effects, and orbit choreography. The accent's black/white noise overlay is styled with the active page color in `styles.css`.
- `thread.js` draws the orange scroll thread. It starts at the top of About, enters the top of the capability orbit, resumes at the orbit's stub (replacing it), crosses to the left margin above Services, runs across the process steps on wide screens and ends at the contact panel. It maps scroll position to drawn length and toggles `is-live` on each stop. Styles are at the end of `styles.css`. Reduced motion shows the finished line.
- `assets/Pasted image.png` is the supplied J mark; `assets/extended_image.png` is the supplied JONGO wordmark. The page uses the J mark on dark surfaces to preserve the artwork's black background.
- `agents.md` and `INTENT.md` remain the local brand and content sources.

## Run locally

Open `index.html` directly in a modern browser or serve this directory with any static file server. No package installation is required.

## Editing

- Edit section copy and the confirmed contact address in `index.html`.
- The floating WhatsApp action opens a prefilled share draft; update its `href` to a JONGO `wa.me` number when one is available.
- The technology lists in the service details are illustrative options, not a claim that every project uses one fixed stack.
- The hero's interface panels are CSS-built visual studies, not screenshots or claims about shipped client work.
- Adjust theme colors and the five-stop JONGO gradients (`--jongo-grad-vivid` for surfaces and `--jongo-grad-contrast` for readable text) near the top of `styles.css`.
- The capability orbit's scroll phases and easing are in `script.js`; its SVG paths and independent badge stack are in `index.html`. The orbit accent aliases in `styles.css` use JONGO's Coral and Amber tokens and adapt to the active theme.
- Update service slogans and technology-chip labels in `index.html`; each chip references a local SVG symbol in the inline icon sprite there.
- Scroll and intro timing behavior is in `script.js`.

The contact address used in this implementation is `jongo.team@gmail.com`, the address present on the supplied existing JONGO website. `hello@jongo.co` was not present in the local intent document or the retrieved site content and is therefore not presented as verified.
