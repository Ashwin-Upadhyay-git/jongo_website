/*
 * Explorable core service rows: hovering or focusing any capability pill or
 * row CTA swaps that row's conversational preview in real time, with a gentle
 * fade, and restores the default preview when the pointer leaves the row.
 */
(function () {
  function wire(root) {
    root.querySelectorAll(".service-row").forEach((row) => {
      if (row.dataset.explore === "1") return;
      const chat = row.querySelector(".agent-chat");
      if (!chat) return;
      row.dataset.explore = "1";
      const userEl = chat.querySelector(".bubble-user");
      const aiEl = chat.querySelector(".bubble-ai");
      const metas = [...chat.querySelectorAll(".agent-meta span")];
      const defaults = {
        user: userEl?.textContent,
        ai: aiEl?.textContent,
        meta: metas.map((el) => el.textContent),
      };
      chat.addEventListener("animationend", () => chat.classList.remove("is-swapping"));

      const restore = () => {
        if (userEl) userEl.textContent = defaults.user;
        if (aiEl) aiEl.textContent = defaults.ai;
        metas.forEach((el, i) => {
          if (defaults.meta[i] !== undefined) el.textContent = defaults.meta[i];
        });
        row.querySelectorAll(".is-exploring").forEach((el) => el.classList.remove("is-exploring"));
      };

      row.querySelectorAll("[data-user]").forEach((btn) => {
        const show = () => {
          row.querySelectorAll(".is-exploring").forEach((el) => {
            if (el !== btn) el.classList.remove("is-exploring");
          });
          btn.classList.add("is-exploring");
          if (!row.classList.contains("is-pinned")) row.classList.add("is-expanded");
          if (userEl && btn.dataset.user) userEl.textContent = btn.dataset.user;
          if (aiEl && btn.dataset.ai) aiEl.textContent = btn.dataset.ai;
          if (btn.dataset.meta1 !== undefined && metas[0]) metas[0].textContent = btn.dataset.meta1;
          if (btn.dataset.meta2 !== undefined && metas[1]) metas[1].textContent = btn.dataset.meta2;
          chat.classList.remove("is-swapping");
          void chat.offsetWidth;
          chat.classList.add("is-swapping");
        };
        btn.addEventListener("pointerenter", show);
        btn.addEventListener("focusin", show);
      });

      row.addEventListener("pointerleave", () => {
        if (!row.classList.contains("is-pinned")) restore();
      });
      row.addEventListener("focusout", (event) => {
        if (!row.contains(event.relatedTarget) && !row.classList.contains("is-pinned")) restore();
      });
    });
  }
  wire(document);
})();
