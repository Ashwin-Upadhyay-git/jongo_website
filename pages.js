/*
 * Shared behavior for the 4 cohesive JONGO pages.
 * Relies on frame-hub.js (single rAF loop) and dot-matrix.js (shared #dotCanvas).
 */
(function () {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const frame = window.JongoFrame;
  const wake = () => (frame ? frame.wake() : requestAnimationFrame(update));

  // ---------- Mobile navigation ----------
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-navigation");
  function closeMenu() {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }
  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    navigation?.classList.toggle("is-open", open);
  });
  navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("pointerdown", (event) => {
    if (navigation?.classList.contains("is-open") && !event.target.closest("#site-navigation, .menu-toggle")) closeMenu();
  });

  // ---------- Theme ----------
  const toggle = document.querySelector(".theme-toggle");
  function applyTheme(theme) {
    root.dataset.theme = theme;
    const next = theme === "dark" ? "light" : "dark";
    toggle?.setAttribute("aria-label", `Switch to ${next} theme`);
    toggle?.setAttribute("title", `Switch to ${next} theme`);
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", theme === "dark" ? "#0f1113" : "#faf9f5");
    try { localStorage.setItem("jongo-theme", theme); } catch (_) {}
    wake();
  }
  let saved = null;
  try { saved = localStorage.getItem("jongo-theme"); } catch (_) {}
  applyTheme(saved === "dark" || saved === "light" ? saved : "light");
  toggle?.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  // ---------- Smooth anchor clicks only ----------
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      const behavior = reducedMotion.matches ? "auto" : "smooth";
      if (id === "#top") window.scrollTo({ top: 0, behavior });
      else target.scrollIntoView({ behavior, block: "start" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });

  // ---------- Shared scroll-driven chrome ----------
  const header = document.querySelector(".site-header");
  const scrollTop = document.querySelector(".scroll-top");
  const scrollCircle = document.querySelector(".scroll-top__progress");
  const wmStage = document.getElementById("wmStage");
  const wmInks = [...document.querySelectorAll("#wmStage .wm-ink")];
  const main = document.querySelector("#main");
  scrollTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" }));

  let maxScroll = 1;
  let wmTop = 0;
  let metricsDirty = true;
  let lastHeaderScrolled = null;
  let lastScrollVisible = null;
  let lastCircleOffset = "";
  const lastInkTransforms = [];
  function refreshMetrics() {
    metricsDirty = false;
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (wmStage) wmTop = wmStage.getBoundingClientRect().top + window.scrollY;
  }
  function update() {
    const y = window.scrollY;
    if (metricsDirty) refreshMetrics();
    const scrolled = y > 12;
    if (lastHeaderScrolled !== scrolled) {
      lastHeaderScrolled = scrolled;
      header?.classList.toggle("is-scrolled", scrolled);
    }
    const visible = y > 420;
    if (lastScrollVisible !== visible) {
      lastScrollVisible = visible;
      scrollTop?.classList.toggle("is-visible", visible);
    }
    const pageProgress = Math.min(1, y / maxScroll);
    if (scrollCircle) {
      const offset = (125.66 * (1 - pageProgress)).toFixed(2);
      if (lastCircleOffset !== offset) {
        scrollCircle.style.strokeDashoffset = offset;
        lastCircleOffset = offset;
      }
    }
    if (wmStage && wmInks.length) {
      if (reducedMotion.matches) {
        wmInks.forEach((el, i) => {
          if (lastInkTransforms[i] !== "none") {
            el.style.transform = "none";
            lastInkTransforms[i] = "none";
          }
        });
      } else {
        const start = wmTop - window.innerHeight;
        const p = Math.max(0, Math.min(1, (y - start) / Math.max(1, maxScroll - start)));
        const spread = 0.42;
        wmInks.forEach((el, i) => {
          const s = (i / (wmInks.length - 1)) * spread;
          const local = 1 - Math.pow(1 - Math.max(0, Math.min(1, (p - s) / (1 - spread))), 3);
          const transform = local >= 0.999 ? "none" : `translateY(${(105 - 105 * local).toFixed(2)}%)`;
          if (lastInkTransforms[i] !== transform) {
            el.style.transform = transform;
            lastInkTransforms[i] = transform;
          }
        });
      }
    }
  }

  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", () => { metricsDirty = true; wake(); }, { passive: true });
  reducedMotion.addEventListener?.("change", wake);
  document.fonts?.ready.then(() => { metricsDirty = true; wake(); });
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => { metricsDirty = true; wake(); }).observe(document.body);
  }

  // ---------- 0.5s dwell-hover + click-to-pin interactive previews ----------
  function wireInteractiveCards(rootEl) {
    rootEl.querySelectorAll(".agent-card, .service-row").forEach((card) => {
      if (card.dataset.wired === "1") return;
      card.dataset.wired = "1";
      let timer = null;
      const setExpanded = (open, pinned) => {
        card.classList.toggle("is-expanded", open);
        if (pinned !== undefined) card.classList.toggle("is-pinned", pinned);
        card.setAttribute("aria-expanded", String(open));
      };
      card.addEventListener("pointerenter", () => {
        if (card.classList.contains("is-pinned")) return;
        card.classList.add("is-dwelling");
        timer = setTimeout(() => {
          card.classList.remove("is-dwelling");
          setExpanded(true);
        }, 500);
      });
      card.addEventListener("pointerleave", () => {
        clearTimeout(timer);
        timer = null;
        card.classList.remove("is-dwelling");
        if (!card.classList.contains("is-pinned")) setExpanded(false);
      });
      // Only the top-right "Preview →" hint toggles expand/pin; clicking
      // anywhere else on the card body prefills the form to this stage.
      card.addEventListener("click", (event) => {
        if (!event.target.closest(".agent-expand-hint")) return;
        clearTimeout(timer);
        timer = null;
        card.classList.remove("is-dwelling");
        const next = !(card.classList.contains("is-expanded") && card.classList.contains("is-pinned"));
        setExpanded(next, next);
      });
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          card.click();
        }
      });
    });
  }
  wireInteractiveCards(document);

  // ---------- Floating tech-stack slideshow on capability pills ----------
  const flash = document.getElementById("techFlash");
  const flashText = document.getElementById("techFlashText");
  let flashTimer = null;
  let flashSwapTimer = null;
  function stopFlash() {
    if (flashTimer) clearInterval(flashTimer);
    if (flashSwapTimer) clearTimeout(flashSwapTimer);
    flashTimer = null;
    flashSwapTimer = null;
    flash?.classList.remove("is-visible");
  }
  if (flash && flashText) {
    document.querySelectorAll(".tech-tag[data-stack], .service-row-cta[data-stack]").forEach((tag) => {
      let items = [];
      try { items = JSON.parse(tag.dataset.stack || "[]"); } catch (_) {}
      if (!items.length) return;
      const show = () => {
        stopFlash();
        let idx = 0;
        const rect = tag.getBoundingClientRect();
        flash.style.left = `${(rect.left + rect.width / 2).toFixed(1)}px`;
        flash.style.top = `${rect.top.toFixed(1)}px`;
        flashText.textContent = items[0];
        flashText.classList.remove("is-swapping");
        flash.classList.add("is-visible");
        if (items.length > 1) {
          flashTimer = setInterval(() => {
            idx = (idx + 1) % items.length;
            flashText.classList.add("is-swapping");
            flashSwapTimer = setTimeout(() => {
              flashText.textContent = items[idx];
              flashText.classList.remove("is-swapping");
              flashSwapTimer = null;
            }, 220);
          }, 1150);
        }
      };
      tag.addEventListener("pointerenter", show);
      tag.addEventListener("focusin", show);
      tag.addEventListener("pointerleave", stopFlash);
      tag.addEventListener("focusout", stopFlash);
    });
    window.addEventListener("scroll", stopFlash, { passive: true });
  }

  // ---------- Filterable Preempted Automation Catalog ----------
  const CATALOG_CAP = { sales: "AI Automation", marketing: "AI Automation", support: "AI Agents", research: "AI Automation", ops: "AI Automation", healthcare: "AI Agents", education: "Web Development" };
  const catalogMount = document.getElementById("catalogMount");
  const filterPills = [...document.querySelectorAll(".filter-pill")];
  const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  function renderCatalog(cat) {
    if (!catalogMount || !Array.isArray(window.CATALOG_DATA)) return;
    const groups = cat === "all" ? window.CATALOG_DATA : window.CATALOG_DATA.filter((g) => g.cat === cat);
    catalogMount.innerHTML = groups.map((g) => `
      <div class="catalog-group" data-cat="${esc(g.cat)}">
        <div class="catalog-group-head">
          <h3 class="catalog-group-title">${esc(g.title)}</h3>
          <span class="catalog-group-count">${g.items.length} solutions</span>
        </div>
        <div class="catalog-cards-grid">
          ${g.items.map(([pill, title, desc, userMsg, aiMsg, tag1, tag2]) => `
            <article class="agent-card" tabindex="0" role="button" aria-expanded="false">
              <div class="agent-top"><span class="agent-pill">${esc(pill)}</span><span class="agent-expand-hint">Preview &#8594;</span></div>
              <h4 class="card-title">${esc(title)}</h4>
              <p class="card-copy">${esc(desc)}</p>
              <div class="agent-preview"><div class="agent-preview-inner"><div class="agent-chat">
                <div class="bubble-user">${esc(userMsg)}</div>
                <div class="bubble-ai">${esc(aiMsg)}</div>
                <div class="agent-meta"><span>${esc(tag1)}</span><span>${esc(tag2)}</span></div>
                <button class="mini-action" type="button" data-inquiry-cap="${CATALOG_CAP[g.cat] || 'AI Automation'}">Inquire about this &#8599;</button>
              </div></div></div>
            </article>`).join("")}
        </div>
      </div>`).join("");
    wireInteractiveCards(catalogMount);
    window.dispatchEvent(new Event('jongo:home-ready'));
    wake();
  }
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      renderCatalog(pill.dataset.filter);
    });
  });
  if (catalogMount) renderCatalog("all");

  if (frame) frame.add(() => { update(); return false; });
  else update();
})();
