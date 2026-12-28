(() => {
  const root = document.documentElement;
  const body = document.body;
  const preloader = document.querySelector(".preloader");
  const progressBar = document.querySelector(".top-progress span");
  const scrollButton = document.querySelector(".scroll-top");
  const scrollCircle = document.querySelector(".scroll-top__progress");
  const statement = document.querySelector("#about");
  const sweepWords = [...document.querySelectorAll(".sweep-word")];
  const heroCopy = document.querySelector(".hero__copy");
  const heroShowcase = document.querySelector(".hero-showcase");
  const heroFirstLine = document.querySelector(".hero-title__line:not(.hero-title__line--accent)");
  const heroAccentLine = document.querySelector(".hero-title__line--accent");
  const capabilitiesCopy = document.querySelector(".capabilities__copy");
  const main = document.querySelector("#main");
  const servicesWrap = document.querySelector("#servicesWrap");
  const servicesRailFill = document.querySelector("#servicesRailFill");
  const serviceRows = [...document.querySelectorAll("#servicesWrap .tech-row")];
  const whyWrap = document.querySelector("#whyWrap");
  const whyRailFill = document.querySelector("#whyRailFill");
  const whyItems = [...document.querySelectorAll(".spotlight-item")];
  const howStage = document.querySelector("#howStage");
  const howSvg = document.querySelector("#frameworkSvg");
  const howTrackPath = document.querySelector("#trackPath");
  const howLitPath = document.querySelector("#litPath");
  const howNodes = [...document.querySelectorAll(".node-outer")];
  const howCards = [...document.querySelectorAll(".step-card")];
  const wmStage = document.querySelector("#wmStage");
  const wmInks = [...document.querySelectorAll("#wmStage .wm-ink")];
  const themeToggle = document.querySelector(".theme-toggle");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const lerp = (start, end, amount) => start + (end - start) * amount;
  const easeOutExpo = (amount) => amount === 1 ? 1 : 1 - Math.pow(2, -10 * amount);
  let scrollFrame = 0;
  let introFrame = 0;
  let howTotalLen = 1;
  let howNodeThresholds = [0.22, 0.42, 0.62, 0.82];

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      console.warn("Could not read the saved JONGO preference.", error);
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      console.warn("Could not save the JONGO preference.", error);
    }
  }

  function typeText(element, interval, onComplete) {
    if (!element) {
      onComplete?.();
      return;
    }

    const text = element.textContent ?? "";
    const characters = Array.from(text);
    if (reducedMotion.matches) {
      onComplete?.();
      return;
    }

    element.textContent = "";
    element.classList.add("is-typing");
    let index = 0;
    const typeNext = () => {
      if (reducedMotion.matches) {
        element.textContent = text;
        element.classList.remove("is-typing");
        onComplete?.();
        return;
      }
      if (index >= characters.length) {
        element.classList.remove("is-typing");
        onComplete?.();
        return;
      }
      element.textContent += characters[index];
      index += 1;
      window.setTimeout(typeNext, interval);
    };
    typeNext();
  }

  function startHeroTypewriter() {
    if (reducedMotion.matches || !heroFirstLine || !heroAccentLine) return;
    body.classList.add("is-typewriting-hero");
    typeText(heroFirstLine, 38, () => heroAccentLine.classList.add("is-shadow-revealed"));
  }

  function runPreloader() {
    if (!preloader) {
      body.classList.add("intro-complete");
      startHeroTypewriter();
      return;
    }
    let hasSeenIntro = false;
    try {
      hasSeenIntro = window.sessionStorage.getItem("jongo-intro-seen") === "1";
    } catch (error) {
      console.warn("Session storage is unavailable; showing the intro for this visit.", error);
    }

    if (reducedMotion.matches || hasSeenIntro) {
      preloader.remove();
      body.classList.add("intro-complete");
      startHeroTypewriter();
      return;
    }

    const counter = preloader.querySelector(".preloader__counter span");
    const fill = preloader.querySelector(".preloader__progress-fill");
    const startedAt = performance.now();
    const duration = 680;
    let finished = false;
    let completionTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(completionTimer);
      cancelAnimationFrame(introFrame);
      counter.textContent = "100";
      fill.style.width = "100%";
      try {
        window.sessionStorage.setItem("jongo-intro-seen", "1");
      } catch (error) {
        console.warn("Session storage is unavailable; the intro may appear again.", error);
      }
      body.classList.add("intro-complete");
      startHeroTypewriter();
      window.setTimeout(() => {
        preloader.classList.add("is-hidden");
        preloader.remove();
      }, 520);
    };

    const tick = (now) => {
      if (finished) return;
      const progress = clamp((now - startedAt) / duration);
      const percent = Math.floor(progress * 100);
      counter.textContent = String(percent).padStart(3, "0");
      fill.style.width = `${percent}%`;
      if (progress < 1) {
        introFrame = requestAnimationFrame(tick);
        return;
      }
      finish();
    };

    introFrame = requestAnimationFrame(tick);
    completionTimer = window.setTimeout(finish, duration);
  }

  function parseColor(color) {
    if (color.startsWith("#")) {
      const value = color.slice(1);
      return [
        Number.parseInt(value.slice(0, 2), 16),
        Number.parseInt(value.slice(2, 4), 16),
        Number.parseInt(value.slice(4, 6), 16),
      ];
    }
    const channels = color.match(/[\d.]+/g);
    if (!channels || channels.length < 3) {
      console.error("Could not parse a JONGO theme color.", color);
      return [23, 24, 23];
    }
    return channels.slice(0, 3).map(Number);
  }

  function blendColor(first, second, progress) {
    const start = parseColor(first);
    const end = parseColor(second);
    const channel = (index) => Math.round(start[index] + (end[index] - start[index]) * progress);
    return `rgb(${channel(0)} ${channel(1)} ${channel(2)})`;
  }

  function updateWordSweep(scrollY) {
    if (!statement || !sweepWords.length) return;
    const ink = getComputedStyle(root).getPropertyValue("--ink").trim();
    if (reducedMotion.matches) {
      sweepWords.forEach((word) => { word.style.color = ink; });
      return;
    }
    const start = statement.offsetTop - window.innerHeight * 0.78;
    const finish = statement.offsetTop + statement.offsetHeight - window.innerHeight * 0.35;
    const progress = clamp((scrollY - start) / Math.max(1, finish - start));
    const muted = getComputedStyle(root).getPropertyValue("--muted").trim();
    const softAccent = getComputedStyle(root).getPropertyValue("--sweep-soft").trim();
    const accent = getComputedStyle(root).getPropertyValue("--sweep-accent").trim();
    const count = sweepWords.length;

    sweepWords.forEach((word, index) => {
      const amount = clamp(progress * count - index);
      let color;
      if (amount < 0.34) {
        color = blendColor(muted, softAccent, amount / 0.34);
      } else if (amount < 0.72) {
        color = blendColor(softAccent, accent, (amount - 0.34) / 0.38);
      } else {
        color = blendColor(accent, ink, (amount - 0.72) / 0.28);
      }
      if (amount === 0) color = muted;
      if (amount === 1) color = ink;
      word.style.color = color;
    });
  }

  function applyServiceState(activeIdx, p) {
    serviceRows.forEach((row, i) => {
      const isActive = i === activeIdx;
      row.classList.toggle("is-active", isActive);
      row.classList.toggle("is-passed", i <= activeIdx);
      const trigger = row.querySelector(".row-trigger");
      if (!trigger) return;
      if (isActive) trigger.setAttribute("aria-current", "true");
      else trigger.removeAttribute("aria-current");
    });
    if (servicesRailFill) servicesRailFill.style.transform = `scaleY(${clamp(p).toFixed(4)})`;
  }

  function updateServicesRows() {
    if (!servicesWrap || !serviceRows.length) return;
    if (reducedMotion.matches) {
      applyServiceState(0, 0);
      return;
    }
    // thread.js loads after script.js, so query the tip lazily on each update.
    const threadHead = document.querySelector(".thread__head");
    if (!threadHead || !main) {
      const rect = servicesWrap.getBoundingClientRect();
      const p = clamp((window.innerHeight * .56 - rect.top) / Math.max(1, rect.height));
      const activeIdx = Math.min(serviceRows.length - 1, Math.floor(clamp(p, 0, .999) * serviceRows.length));
      applyServiceState(activeIdx, p);
      return;
    }
    // Activate a row only once the orange thread's tip actually reaches it.
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    const tipY = Number(threadHead.getAttribute("cy")) + mainTop;
    // Use settled geometry so expanding/collapsing rows cannot shift thresholds
    // mid-transition and cause activation flicker.
    const thresholds = serviceRows.map((_, i) => serviceNodeY(i));
    let activeIdx = -1;
    for (let i = 0; i < thresholds.length; i += 1) {
      if (tipY >= thresholds[i]) activeIdx = i;
    }
    const span = Math.max(1, thresholds[thresholds.length - 1] - thresholds[0]);
    applyServiceState(activeIdx, (tipY - thresholds[0]) / span);
  }

  function applyWhyState(activeIdx, p) {
    whyItems.forEach((item, i) => {
      const isActive = i === activeIdx;
      item.classList.toggle("is-active", isActive);
      if (isActive) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });
    if (whyRailFill) whyRailFill.style.transform = `scaleY(${clamp(p).toFixed(4)})`;
  }

  function updateWhySpotlight() {
    if (!whyWrap || !whyItems.length) return;
    if (reducedMotion.matches) {
      applyWhyState(0, 0);
      return;
    }
    const threadHead = document.querySelector(".thread__head");
    if (!threadHead || !main) {
      const rect = whyWrap.getBoundingClientRect();
      const p = clamp((window.innerHeight * .58 - rect.top) / Math.max(1, rect.height));
      const activeIdx = Math.min(whyItems.length - 1, Math.floor(clamp(p, 0, .999) * whyItems.length));
      applyWhyState(activeIdx, p);
      return;
    }
    // Activate a pillar only once the orange thread's tip actually reaches it.
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    const tipY = Number(threadHead.getAttribute("cy")) + mainTop;
    const wrapTop = whyWrap.getBoundingClientRect().top + window.scrollY;
    const collapsed = whyItems.find((item) => !item.classList.contains("is-active"));
    const itemHeight = collapsed ? collapsed.offsetHeight : 68;
    const thresholds = whyItems.map((_, i) => wrapTop + i * itemHeight + 30);
    let activeIdx = -1;
    for (let i = 0; i < thresholds.length; i += 1) {
      if (tipY >= thresholds[i]) activeIdx = i;
    }
    const span = Math.max(1, thresholds[thresholds.length - 1] - thresholds[0]);
    applyWhyState(activeIdx, (tipY - thresholds[0]) / span);
  }

  function rebuildHowPath() {
    if (!howStage || !howSvg || !howTrackPath || !howLitPath || !howNodes.length) return;
    const sr = howStage.getBoundingClientRect();
    if (!sr.width || getComputedStyle(howSvg).display === "none") return;
    howSvg.setAttribute("viewBox", `0 0 ${sr.width} ${sr.height}`);
    const railX = 16;
    const rightX = sr.width - 10;
    const radius = 34;
    const nr0 = howNodes[0].getBoundingClientRect();
    const railY = nr0.top + nr0.height / 2 - sr.top;
    const d = `M ${railX} -60 L ${railX} ${railY - radius} Q ${railX} ${railY} ${railX + radius} ${railY} L ${rightX - radius} ${railY} Q ${rightX} ${railY} ${rightX} ${railY + radius} L ${rightX} ${sr.height + 50}`;
    howTrackPath.setAttribute("d", d);
    howLitPath.setAttribute("d", d);
    howTotalLen = howLitPath.getTotalLength();
    const lead = (railY - radius) + 60 + (Math.PI * radius) / 2;
    howNodeThresholds = howNodes.map((node) => {
      const nr = node.getBoundingClientRect();
      const cx = nr.left + nr.width / 2 - sr.left;
      return clamp((lead + (cx - (railX + radius))) / howTotalLen, 0.05, 0.95);
    });
  }

  function updateHowWeWork() {
    if (!howStage || !howSvg || !howLitPath || !howCards.length) return;
    const sr = howStage.getBoundingClientRect();
    const vh = window.innerHeight;
    const compact = window.innerWidth <= 920;
    const settled = reducedMotion.matches || compact;
    const p = settled ? 1 : clamp((vh * .48 - sr.top) / (vh * .9));

    if (!compact && getComputedStyle(howSvg).display !== "none" && howTotalLen > 1) {
      howLitPath.setAttribute("stroke-dasharray", `${p.toFixed(4)} 1`);
    }

    const rootStyles = getComputedStyle(root);
    const r0 = parseFloat(rootStyles.getPropertyValue("--card-r0"));
    const g0 = parseFloat(rootStyles.getPropertyValue("--card-g0"));
    const b0 = parseFloat(rootStyles.getPropertyValue("--card-b0"));
    const r1 = parseFloat(rootStyles.getPropertyValue("--card-r1"));
    const g1 = parseFloat(rootStyles.getPropertyValue("--card-g1"));
    const b1 = parseFloat(rootStyles.getPropertyValue("--card-b1"));

    howCards.forEach((card, i) => {
      const hit = howNodeThresholds[i] ?? .82;
      const localP = settled ? 1 : clamp((p - (hit - .04)) / .16);
      card.style.transform = localP >= .999 ? "none" : `translateY(${lerp(73, 0, localP).toFixed(2)}px)`;
      card.style.backgroundColor = `rgb(${Math.round(lerp(r0, r1, localP))}, ${Math.round(lerp(g0, g1, localP))}, ${Math.round(lerp(b0, b1, localP))})`;
      card.querySelectorAll(".step-icon, .step-num, .step-title, .step-desc").forEach((el) => {
        el.style.opacity = lerp(.27, 1, localP).toFixed(3);
      });
      howNodes[i]?.classList.toggle("is-reached", p >= hit);
    });
  }

  // The thread tip sits at scrollY + 56vh. In the settled state every earlier row
  // is collapsed, so the clicked row's node sits at a fixed, predictable position.
  function serviceNodeY(index) {
    const listTop = servicesWrap.getBoundingClientRect().top + window.scrollY;
    const collapsed = serviceRows.find((row) => !row.classList.contains("is-active"));
    const rowHeight = collapsed ? collapsed.offsetHeight : 93;
    return listTop + index * rowHeight + 40;
  }

  serviceRows.forEach((row, i) => {
    row.querySelector(".row-trigger")?.addEventListener("click", () => {
      if (!servicesWrap) return;
      const target = () => serviceNodeY(i) + 2 - window.innerHeight * 0.56;
      window.scrollTo({ top: target(), behavior: reducedMotion.matches ? "auto" : "smooth" });
      // One exact final snap if the browser's smooth scroll stopped short.
      if (!reducedMotion.matches) {
        let done = false;
        const correct = () => {
          if (done) return;
          done = true;
          const want = target();
          if (Math.abs(want - window.scrollY) > 3) {
            window.scrollTo({ top: want, behavior: "instant" });
          }
        };
        if ("onscrollend" in window) window.addEventListener("scrollend", correct, { once: true });
        let frames = 0;
        function fallback() {
          if (done) return;
          frames += 1;
          if (frames > 25) correct();
          else requestAnimationFrame(fallback);
        }
        requestAnimationFrame(fallback);
      }
    });
  });

  whyItems.forEach((item, i) => {
    item.addEventListener("click", () => {
      if (!whyWrap) return;
      const rect = whyWrap.getBoundingClientRect();
      const targetP = (i + .5) / whyItems.length;
      const targetY = window.scrollY + rect.top - (window.innerHeight * .58 - targetP * rect.height);
      window.scrollTo({ top: targetY, behavior: reducedMotion.matches ? "auto" : "smooth" });
    });
  });

  function updateFooterWordmark() {
    if (!wmStage || !wmInks.length) return;
    if (reducedMotion.matches) {
      wmInks.forEach((el) => (el.style.transform = "none"));
      return;
    }
    const rect = wmStage.getBoundingClientRect();
    const stageTop = rect.top + window.scrollY;
    const start = stageTop - window.innerHeight;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const p = clamp((window.scrollY - start) / Math.max(1, maxScroll - start));
    const spread = wmInks.length > 1 ? 0.42 : 0;
    wmInks.forEach((el, i) => {
      const start = wmInks.length > 1 ? (i / (wmInks.length - 1)) * spread : 0;
      const localP = 1 - Math.pow(1 - clamp((p - start) / (1 - spread)), 3);
      el.style.transform = localP >= 0.999 ? "none" : `translateY(${lerp(105, 0, localP).toFixed(2)}%)`;
    });
  }

  function updateScrollState() {
    scrollFrame = 0;
    const scrollY = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pageProgress = scrollable > 0 ? clamp(scrollY / scrollable) : 0;
    root.style.setProperty("--scroll-progress", String(pageProgress));
    document.querySelector(".site-header")?.classList.toggle("is-scrolled", scrollY > 80);
    scrollButton?.classList.toggle("is-visible", scrollY > 420);
    scrollCircle?.style.setProperty("stroke-dashoffset", String(125.66 * (1 - pageProgress)));

    const heroProgress = reducedMotion.matches ? 0 : clamp(scrollY / Math.max(1, window.innerHeight * 0.9));
    heroCopy?.style.setProperty("--hero-scale", String(1 - heroProgress * 0.045));
    heroShowcase?.style.setProperty("--hero-shift", `${heroProgress * 14}px`);
    updateWordSweep(scrollY);

    updateServicesRows();
    updateWhySpotlight();
    updateHowWeWork();
    updateFooterWordmark();
  }

  function handleResize() {
    rebuildHowPath();
    requestScrollUpdate();
  }

  function requestScrollUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollState);
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const nextTheme = theme === "dark" ? "light" : "dark";
    themeToggle?.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeToggle?.setAttribute("title", `Switch to ${nextTheme} theme`);
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute("content", theme === "dark" ? "#111312" : "#f5f4f0");
    writeStorage("jongo-theme", theme);
    requestScrollUpdate();
  }

  function closeMenu() {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }

  runPreloader();

  const savedTheme = readStorage("jongo-theme");
  applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");

  themeToggle?.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation?.classList.toggle("is-open", !isOpen);
  });

  navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  scrollButton?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" }));

  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    body.classList.add("reveal-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    document.querySelectorAll(".statement__content, .capabilities__copy, .contact-band__content")
      .forEach((element, index) => {
        element.classList.add("reveal");
        element.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
        revealObserver.observe(element);
      });
  }

  rebuildHowPath();
  // Keep row/pillar focus locked to the exact frame of the orange thread tip.
  window.addEventListener("thread:render", () => {
    updateServicesRows();
    updateWhySpotlight();
  });
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", handleResize, { passive: true });
  window.addEventListener("load", () => {
    rebuildHowPath();
    requestScrollUpdate();
  }, { once: true });
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      rebuildHowPath();
      requestScrollUpdate();
    });
  }
  reducedMotion.addEventListener?.("change", () => {
    rebuildHowPath();
    requestScrollUpdate();
  });
  if (reducedMotion.matches) cancelAnimationFrame(introFrame);
  requestScrollUpdate();
})();
