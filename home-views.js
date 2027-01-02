/*
 * Seamless in-page views (About / Capabilities / Services / Process) hosted in
 * index.html. Nav clicks switch views instantly with history.pushState — no
 * full page reload and no jarring transition back to the homepage.
 */
(function () {
  const names = ["about", "capabilities", "services", "process", "web-development", "mobile-applications", "ai-automation", "ai-agents"];
  const views = names.map((name) => document.getElementById("view-" + name));
  const home = document.getElementById("view-home");
  const navLinks = [...document.querySelectorAll('.nav-links a[href^="/"]')];
  const viewTitles = {
    "about": "About — JONGO", "capabilities": "Capabilities — JONGO",
    "services": "Services — JONGO", "process": "Process — JONGO",
    "web-development": "Web Development — JONGO",
    "mobile-applications": "Mobile Applications — JONGO",
    "ai-automation": "AI Automation — JONGO",
    "ai-agents": "AI Agents — JONGO",
  };
  const frame = window.JongoFrame;
  const wake = () => (frame ? frame.wake() : window.dispatchEvent(new Event("scroll")));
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

  function viewFromPath() {
    const part = location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
    return names.includes(part) ? part : "home";
  }

  let currentView = "home";
  function showView(name, push = true, hashPart = "") {
    const target = name === "home" ? "home" : name;
    window.JongoInquiryDialog?.close?.();
    currentView = target;
    home?.classList.toggle("is-active", target === "home");
    document.body.classList.toggle("home-subpage", target !== "home");
    views.forEach((view, i) => view?.classList.toggle("is-active", names[i] === target));
    navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === "/" + target));
    document.querySelectorAll(".nav-item").forEach((item) => {
      if (item.dataset.cap === target) item.setAttribute("data-active", "true");
      else item.removeAttribute("data-active");
    });
    document.title = target === "home" ? "JONGO — Building Digital Experiences" : (viewTitles[target] || `${target[0].toUpperCase()}${target.slice(1)} — JONGO`);
    const hash = hashPart ? "#" + hashPart : location.hash;
    if (push && location.pathname !== "/" + target) {
      history.pushState({ view: target }, "", target === "home" ? "/" : "/" + target);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
    stopFlash();
    document.getElementById("megaPanel")?.classList.remove("is-open");
    // Capability views place the shared contact band just above their FAQ;
    // other views keep it third-last, above the footer and wordmark reveal.
    const contactBand = document.getElementById("contact");
    const activeFaq = views[names.indexOf(target)]?.querySelector('[id$="-faq"]');
    if (contactBand) {
      if (activeFaq) activeFaq.parentNode.insertBefore(contactBand, activeFaq);
      else document.getElementById("jongoFooter")?.before(contactBand);
    }
    if (target === "services") renderCatalog("all");
    if (views[names.indexOf(target)]) {
      window.JongoCapabilityView?.wire(views[names.indexOf(target)]);
      window.JongoGradientPerf?.scan(views[names.indexOf(target)]);
    }
    // Flush layout and rebuild the global thread synchronously so no stale
    // hidden-state geometry can flash at the corner when returning home.
    void document.body.offsetHeight;
    window.dispatchEvent(new Event("jongo:home-ready"));
    window.dispatchEvent(new Event("resize"));
    wake();
    if (hash) {
      requestAnimationFrame(() => {
        const scope = views[names.indexOf(target)] || home;
        let anchor = scope.querySelector(hash);
        if (hash && !anchor) {
          const ID_PREFIX = { "web-development": "web", "mobile-applications": "mobile", "ai-automation": "automation", "ai-agents": "agents" };
          if (ID_PREFIX[target]) anchor = scope.querySelector("#" + ID_PREFIX[target] + hash.slice(1));
        }
        anchor?.scrollIntoView({ behavior: "auto", block: "start" });
      });
    }
  }

  // Homepage capability row triggers navigate to their dedicated capability
  // page; text selection and "Discuss ..." buttons are left untouched.
  const ROW_SLUG = {
    "Web Development": "web-development",
    "Mobile Applications": "mobile-applications",
    "AI Automation": "ai-automation",
    "AI Agents": "ai-agents",
  };
  document.querySelectorAll("#servicesWrap .row-trigger").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      if (window.getSelection()?.toString()) return;
      const row = btn.closest(".tech-row");
      const slug = ROW_SLUG[row?.querySelector(".row-title")?.textContent.trim()];
      if (!slug) return;
      event.preventDefault();
      event.stopPropagation();
      showView(slug);
    }, true);
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="/"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const [pathPart, hashPart] = link.getAttribute("href").split("#");
    const name = pathPart === "/" ? "home" : pathPart.replace(/^\/+|\/+$/g, "").toLowerCase();
    if (name !== "home" && !names.includes(name)) return;
    event.preventDefault();
    if (name === currentView) {
      if (hashPart) {
        const scope = views[names.indexOf(name)] || home;
        scope.querySelector("#" + hashPart)?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    showView(name, true, hashPart);
  });

  window.addEventListener("popstate", () => showView(viewFromPath(), false));
  showView(viewFromPath(), false);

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
  views.forEach((view) => view && wireInteractiveCards(view));

  // ---------- Floating tech-stack slideshow on capability pills & service rows ----------
  if (flash && flashText) {
    // Derive each service row's tech stack from its own tech tags so its buttons
    // show the same floating boxy suggestion as the core capability pills.
    document.querySelectorAll(".tech-row").forEach((row) => {
      const stack = [...row.querySelectorAll(".service-tech-tag > span")].map((el) => el.textContent.trim()).filter(Boolean);
      if (!stack.length) return;
      const json = JSON.stringify(stack);
      row.querySelector(".row-trigger")?.setAttribute("data-stack", json);
      row.querySelector(".row-link")?.setAttribute("data-stack", json);
    });
    document.querySelectorAll(".tech-tag[data-stack], .row-trigger[data-stack], .service-row-cta[data-stack]").forEach((tag) => {
      let items = [];
      try { items = JSON.parse(tag.dataset.stack || "[]"); } catch (_) {}
      if (!items.length) return;
      const show = () => {
        stopFlash();
        let idx = 0;
        const anchor = tag.classList.contains("row-trigger") ? (tag.querySelector(".row-title") || tag) : tag;
        const rect = anchor.getBoundingClientRect();
        flash.style.left = `${(rect.left + rect.width / 2).toFixed(1)}px`;
        flash.style.top = `${(rect.top - (tag.classList.contains("row-trigger") ? 4 : 0)).toFixed(1)}px`;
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
  const catalogMarkup = new Map();
  function renderCatalog(cat) {
    if (!catalogMount || !Array.isArray(window.CATALOG_DATA)) return;
    let markup = catalogMarkup.get(cat);
    if (markup === undefined) {
      const groups = cat === "all" ? window.CATALOG_DATA : window.CATALOG_DATA.filter((g) => g.cat === cat);
      markup = groups.map((g) => `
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
      catalogMarkup.set(cat, markup);
    }
    if (catalogMount.innerHTML !== markup) catalogMount.innerHTML = markup;
    wireInteractiveCards(catalogMount);
    window.dispatchEvent(new Event('jongo:home-ready'));
    wake();
  }
  filterPills.forEach((pill) => pill.addEventListener("click", () => {
    filterPills.forEach((p) => p.classList.toggle("is-active", p === pill));
    renderCatalog(pill.dataset.filter);
  }));
  renderCatalog("all");
})();
