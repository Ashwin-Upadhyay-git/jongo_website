/*
 * Interactions for the 4 capability views built with the shared JONGO section
 * system: 0.5s dwell / click-to-expand discipline cards with live 2-bubble
 * previews, and GPU-smooth FAQ accordion.
 */
(function () {
  const dwellTimers = new WeakMap();
  let documentWired = false;

  function wire(root) {
    // Once document-level wiring has run, every integrated view is already
    // wired; re-wiring a subview would attach duplicate click listeners and
    // make FAQ accordions (and discipline cards) toggle twice per click.
    if (documentWired) return;
    const scope = root === document ? document.documentElement : root;
    if (!scope || scope.dataset.capViewWired === "1") return;
    scope.dataset.capViewWired = "1";
    if (root === document) documentWired = true;

    scope.querySelectorAll(".card[data-preview]").forEach((card) => {
      if (card.dataset.capWired === "1") return;
      card.dataset.capWired = "1";
      const chat = card.querySelector(".agent-chat");
      const userEl = chat?.querySelector(".bubble-user");
      const aiEl = chat?.querySelector(".bubble-ai");
      const metas = chat ? [...chat.querySelectorAll(".agent-meta span")] : [];
      const defaults = {
        user: userEl?.textContent,
        ai: aiEl?.textContent,
        meta: metas.map((el) => el.textContent),
      };
      const restore = () => {
        if (userEl) userEl.textContent = defaults.user;
        if (aiEl) aiEl.textContent = defaults.ai;
        metas.forEach((el, i) => { if (defaults.meta[i] !== undefined) el.textContent = defaults.meta[i]; });
        card.querySelectorAll(".is-exploring").forEach((el) => el.classList.remove("is-exploring"));
      };

      card.addEventListener("pointerenter", () => {
        if (card.classList.contains("is-pinned")) return;
        card.classList.add("is-dwelling");
        dwellTimers.set(card, setTimeout(() => {
          card.classList.remove("is-dwelling");
          card.classList.add("is-expanded");
          card.setAttribute("aria-expanded", "true");
        }, 500));
      });
      card.addEventListener("pointerleave", () => {
        clearTimeout(dwellTimers.get(card));
        card.classList.remove("is-dwelling");
        if (!card.classList.contains("is-pinned")) {
          card.classList.remove("is-expanded");
          card.setAttribute("aria-expanded", "false");
          restore();
        }
      });
      // Only the top-right "Preview →" hint toggles expand/pin; clicking
      // anywhere else on the card body prefills the form to this discipline.
      card.addEventListener("click", (event) => {
        if (!event.target.closest(".agent-expand-hint")) return;
        clearTimeout(dwellTimers.get(card));
        card.classList.remove("is-dwelling");
        const pinned = !(card.classList.contains("is-expanded") && card.classList.contains("is-pinned"));
        card.classList.toggle("is-expanded", pinned);
        card.classList.toggle("is-pinned", pinned);
        card.setAttribute("aria-expanded", String(pinned));
      });
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          if (event.target.closest("a")) return;
          event.preventDefault();
          card.click();
        }
      });

      card.querySelectorAll(".tech-tag[data-example-field]").forEach((tag) => {
        const show = () => {
          const examples = window.JONGO_CAPABILITY_EXAMPLES || {};
          const [capKey, solId] = (card.dataset.exampleKey || "").split(":");
          const entry = (((examples[capKey] || {})[solId] || {}).subfields) || {};
          const ex = entry[tag.dataset.exampleField];
          card.querySelectorAll(".is-exploring").forEach((el) => {
            if (el !== tag) el.classList.remove("is-exploring");
          });
          tag.classList.add("is-exploring");
          if (!card.classList.contains("is-pinned")) card.classList.add("is-expanded");
          if (ex) {
            if (userEl) userEl.textContent = ex.ask;
            if (aiEl) aiEl.textContent = ex.out;
            if (metas[0]) metas[0].textContent = ex.meta1;
            if (metas[1]) metas[1].textContent = ex.meta2;
          }
          chat?.classList.remove("is-swapping");
          void chat?.offsetWidth;
          chat?.classList.add("is-swapping");
        };
        tag.addEventListener("pointerenter", show);
        tag.addEventListener("focusin", show);
      });
    });

    scope.querySelectorAll(".faq-q").forEach((btn) => {
      if (btn.dataset.faqWired === "1") return;
      btn.dataset.faqWired = "1";
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const willOpen = !item.classList.contains("is-open");
        scope.querySelectorAll(".faq-item.is-open").forEach((o) => {
          o.classList.remove("is-open");
          o.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  window.JongoCapabilityView = { wire };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => wire(document));
  else wire(document);
})();
