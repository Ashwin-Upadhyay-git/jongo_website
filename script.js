(() => {
  const jongoFrame = window.JongoFrame;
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
  let howTotalLen = 1;
  let howNodeThresholds = [0.22, 0.42, 0.62, 0.82];
  // Cached scroll-frame metrics: updated only on layout/theme changes, never per frame.
  let cachedMaxScroll = 1;
  let docTops = { statement: 0, services: 0, why: 0, how: 0, wm: 0 };
  let lastProgress = -1;
  let lastProgressTransform = "";
  let lastHeroScale = "";
  let lastHeroShift = "";
  let lastHeaderScrolled = null;
  let lastScrollBtnVisible = null;
  let lastCircleOffset = "";
  let metricsDirty = false;
  let sweepColors = { ink: "#171817", muted: "#666962", soft: "#b8424b", accent: "#aa2934" };
  const lastWordColors = new Map();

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
    try {
      window.sessionStorage.setItem("jongo-intro-seen", "1");
    } catch (_) {}
    if (preloader) {
      const counter = preloader.querySelector(".preloader__counter span");
      const fill = preloader.querySelector(".preloader__progress-fill");
      if (counter) counter.textContent = "100";
      if (fill) fill.style.width = "100%";
    }
    // Non-blocking: release the page immediately on DOM ready with a <=250ms
    // CSS opacity fade, with no artificial counter or waiting timer.
    body.classList.add("intro-complete");
    startHeroTypewriter();
    if (preloader) {
      preloader.classList.add("is-hidden");
      preloader.addEventListener("transitionend", () => preloader.remove(), { once: true });
      window.setTimeout(() => preloader.remove(), 280);
    }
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

  function blendRgb(start, end, progress) {
    const channel = (index) => Math.round(start[index] + (end[index] - start[index]) * progress);
    return `rgb(${channel(0)} ${channel(1)} ${channel(2)})`;
  }

  function refreshTokens() {
    const cs = getComputedStyle(root);
    sweepColors = {
      ink: cs.getPropertyValue("--ink").trim(),
      muted: cs.getPropertyValue("--muted").trim(),
      soft: cs.getPropertyValue("--sweep-soft").trim(),
      accent: cs.getPropertyValue("--sweep-accent").trim(),
    };
    sweepColors.rgb = {
      ink: parseColor(sweepColors.ink),
      muted: parseColor(sweepColors.muted),
      soft: parseColor(sweepColors.soft),
      accent: parseColor(sweepColors.accent),
    };
    lastWordColors.clear();
  }

  function refreshMetrics() {
    const y = window.scrollY;
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const topOf = (el) => (el ? el.getBoundingClientRect().top + y : 0);
    docTops = {
      statement: statement ? statement.offsetTop : 0,
      statementHeight: statement ? statement.offsetHeight : 0,
      services: topOf(servicesWrap),
      servicesHeight: servicesWrap ? servicesWrap.offsetHeight : 1,
      why: topOf(whyWrap),
      whyHeight: whyWrap ? whyWrap.offsetHeight : 1,
      how: topOf(howStage),
      wm: topOf(wmStage),
    };
  }

  function updateWordSweep(scrollY) {
    if (!statement || !sweepWords.length) return;
    const { ink, muted, soft, accent, rgb } = sweepColors;
    if (reducedMotion.matches) {
      sweepWords.forEach((word) => {
        if (lastWordColors.get(word) !== ink) {
          word.style.color = ink;
          lastWordColors.set(word, ink);
        }
      });
      return;
    }
    const start = docTops.statement - window.innerHeight * 0.78;
    const finish = docTops.statement + docTops.statementHeight - window.innerHeight * 0.35;
    const progress = clamp((scrollY - start) / Math.max(1, finish - start));
    const count = sweepWords.length;

    sweepWords.forEach((word, index) => {
      const amount = clamp(progress * count - index);
      let color;
      if (amount === 0) color = muted;
      else if (amount === 1) color = ink;
      else if (amount < 0.34) color = blendRgb(rgb.muted, rgb.soft, amount / 0.34);
      else if (amount < 0.72) color = blendRgb(rgb.soft, rgb.accent, (amount - 0.34) / 0.38);
      else color = blendRgb(rgb.accent, rgb.ink, (amount - 0.72) / 0.28);
      if (lastWordColors.get(word) !== color) {
        word.style.color = color;
        lastWordColors.set(word, color);
      }
    });
  }

  const lastServiceActive = [];
  const lastServicePassed = [];
  function applyServiceState(activeIdx, p) {
    serviceRows.forEach((row, i) => {
      const isActive = i === activeIdx;
      if (lastServiceActive[i] !== isActive) {
        lastServiceActive[i] = isActive;
        row.classList.toggle("is-active", isActive);
      }
      // Reversible: passed state follows the current thread point down and back up.
      const passed = i <= activeIdx;
      if (lastServicePassed[i] !== passed) {
        lastServicePassed[i] = passed;
        row.classList.toggle("is-passed", passed);
      }
      const trigger = row.querySelector(".row-trigger");
      if (trigger && isActive !== (trigger.getAttribute("aria-current") === "true")) {
        if (isActive) trigger.setAttribute("aria-current", "true");
        else trigger.removeAttribute("aria-current");
      }
    });
    const railScale = `scaleY(${clamp(p).toFixed(4)})`;
    if (servicesRailFill && lastServicesRail !== railScale) {
      lastServicesRail = railScale;
      servicesRailFill.style.transform = railScale;
    }
  }
  let lastServicesRail = "";

  // Pure scroll-position mapping, matching the reference animation exactly.
  function updateServicesRows() {
    if (!servicesWrap || !serviceRows.length) return;
    if (reducedMotion.matches) {
      applyServiceState(0, 0);
      return;
    }
    const p = clamp((window.innerHeight * .56 - (docTops.services - window.scrollY)) / Math.max(1, docTops.servicesHeight));
    const activeIdx = Math.min(serviceRows.length - 1, Math.floor(clamp(p, 0, .999) * serviceRows.length));
    applyServiceState(activeIdx, p);
  }

  const lastWhyActive = [];
  let lastWhyRail = "";
  function applyWhyState(activeIdx, p) {
    whyItems.forEach((item, i) => {
      const isActive = i === activeIdx;
      if (lastWhyActive[i] !== isActive) {
        lastWhyActive[i] = isActive;
        item.classList.toggle("is-active", isActive);
        if (isActive) item.setAttribute("aria-current", "true");
        else item.removeAttribute("aria-current");
      }
    });
    const railScale = `scaleY(${clamp(p).toFixed(4)})`;
    if (whyRailFill && lastWhyRail !== railScale) {
      lastWhyRail = railScale;
      whyRailFill.style.transform = railScale;
    }
  }

  function updateWhySpotlight() {
    if (!whyWrap || !whyItems.length) return;
    if (reducedMotion.matches) {
      applyWhyState(0, 0);
      return;
    }
    const p = clamp((window.innerHeight * .58 - (docTops.why - window.scrollY)) / Math.max(1, docTops.whyHeight));
    const activeIdx = Math.min(whyItems.length - 1, Math.floor(clamp(p, 0, .999) * whyItems.length));
    applyWhyState(activeIdx, p);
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

  const cardTransforms = [];
  const cardRevealed = [];
  const nodeReached = [];
  function updateHowWeWork() {
    if (!howStage || !howCards.length) return;
    const vh = window.innerHeight;
    const compact = window.innerWidth <= 920;
    const settled = reducedMotion.matches || compact;
    const p = settled ? 1 : clamp((vh * .48 - (docTops.how - window.scrollY)) / (vh * .9));

    howCards.forEach((card, i) => {
      const hit = howNodeThresholds[i] ?? .82;
      const localP = settled ? 1 : clamp((p - (hit - .04)) / .16);
      const transform = localP >= .999 ? "none" : `translateY(${Math.round(lerp(73, 0, localP))}px)`;
      if (cardTransforms[i] !== transform) {
        card.style.transform = transform;
        cardTransforms[i] = transform;
      }
      // Background and content opacity are CSS class transitions, not per-frame paints.
      const revealed = localP >= .5;
      if (cardRevealed[i] !== revealed) {
        cardRevealed[i] = revealed;
        card.classList.toggle("is-revealed", revealed);
      }
      const reached = p >= hit;
      if (nodeReached[i] !== reached) {
        nodeReached[i] = reached;
        howNodes[i]?.classList.toggle("is-reached", reached);
      }
    });
  }

  serviceRows.forEach((row, i) => {
    row.querySelector(".row-trigger")?.addEventListener("click", () => {
      if (!servicesWrap) return;
      const rect = servicesWrap.getBoundingClientRect();
      const targetP = (i + 0.5) / serviceRows.length;
      const targetY = window.scrollY + rect.top - (window.innerHeight * 0.56 - targetP * rect.height);
      window.scrollTo({ top: targetY, behavior: reducedMotion.matches ? "auto" : "smooth" });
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

  const lastInkTransforms = [];
  function updateFooterWordmark() {
    if (!wmStage || !wmInks.length) return;
    if (reducedMotion.matches) {
      wmInks.forEach((el, i) => {
        if (lastInkTransforms[i] !== "none") {
          el.style.transform = "none";
          lastInkTransforms[i] = "none";
        }
      });
      return;
    }
    const start = docTops.wm - window.innerHeight;
    const p = clamp((window.scrollY - start) / Math.max(1, cachedMaxScroll - start));
    const spread = wmInks.length > 1 ? 0.42 : 0;
    wmInks.forEach((el, i) => {
      const start = wmInks.length > 1 ? (i / (wmInks.length - 1)) * spread : 0;
      const localP = 1 - Math.pow(1 - clamp((p - start) / (1 - spread)), 3);
      const transform = localP >= 0.999 ? "none" : `translateY(${lerp(105, 0, localP).toFixed(2)}%)`;
      if (lastInkTransforms[i] !== transform) {
        lastInkTransforms[i] = transform;
        el.style.transform = transform;
      }
    });
  }

  function updateScrollState() {
    scrollFrame = 0;
    const scrollY = window.scrollY;
    const pageProgress = clamp(scrollY / cachedMaxScroll);
    if (Math.abs(pageProgress - lastProgress) >= 0.0005) {
      lastProgress = pageProgress;
      // Update only the single top progress element instead of invalidating
      // --scroll-progress on <html> across every node in the document.
      if (progressBar) {
        const scale = `scaleX(${pageProgress.toFixed(4)})`;
        if (lastProgressTransform !== scale) {
          progressBar.style.transform = scale;
          lastProgressTransform = scale;
        }
      }
      if (scrollCircle) {
        const offset = (125.66 * (1 - pageProgress)).toFixed(2);
        if (lastCircleOffset !== offset) {
          scrollCircle.style.setProperty("stroke-dashoffset", offset);
          lastCircleOffset = offset;
        }
      }
    }
    const headerScrolled = scrollY > 80;
    if (lastHeaderScrolled !== headerScrolled) {
      lastHeaderScrolled = headerScrolled;
      document.querySelector(".site-header")?.classList.toggle("is-scrolled", headerScrolled);
    }
    const btnVisible = scrollY > 420;
    if (lastScrollBtnVisible !== btnVisible) {
      lastScrollBtnVisible = btnVisible;
      scrollButton?.classList.toggle("is-visible", btnVisible);
    }

    const heroProgress = reducedMotion.matches ? 0 : clamp(scrollY / Math.max(1, window.innerHeight * 0.9));
    const scale = `scale(${(1 - heroProgress * 0.045).toFixed(4)})`;
    if (heroCopy && lastHeroScale !== scale) {
      lastHeroScale = scale;
      heroCopy.style.transform = scale;
    }
    const shift = `translate3d(0, ${(heroProgress * 14).toFixed(2)}px, 0)`;
    if (heroShowcase && lastHeroShift !== shift) {
      lastHeroShift = shift;
      heroShowcase.style.transform = shift;
    }
    updateWordSweep(scrollY);

    updateServicesRows();
    updateWhySpotlight();
    updateHowWeWork();
    updateFooterWordmark();
  }

  function markMetricsDirty() {
    metricsDirty = true;
    requestScrollUpdate();
  }

  function handleResize() {
    rebuildHowPath();
    markMetricsDirty();
  }

  function requestScrollUpdate() {
    if (jongoFrame) jongoFrame.wake();
    else if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollState);
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const nextTheme = theme === "dark" ? "light" : "dark";
    themeToggle?.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeToggle?.setAttribute("title", `Switch to ${nextTheme} theme`);
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute("content", theme === "dark" ? "#111312" : "#f5f4f0");
    writeStorage("jongo-theme", theme);
    refreshTokens();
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
  document.addEventListener("pointerdown", (event) => {
    if (navigation?.classList.contains("is-open") && !event.target.closest("#site-navigation, .menu-toggle")) closeMenu();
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

    document.querySelectorAll(".statement__content, .capabilities__copy")
      .forEach((element, index) => {
        element.classList.add("reveal");
        element.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
        revealObserver.observe(element);
      });
  }

  // Smooth scrolling only for anchor link clicks; native wheel scroll stays untouched.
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
      if (window.history?.replaceState) window.history.replaceState(null, "", id);
    });
  });

  refreshTokens();
  refreshMetrics();
  if (jongoFrame) {
    jongoFrame.add(() => {
      if (metricsDirty) { metricsDirty = false; refreshMetrics(); }
      return false;
    }, 'read');
    jongoFrame.add(() => { updateScrollState(); return false; });
  }
  rebuildHowPath();
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", handleResize, { passive: true });
  window.addEventListener("jongo:home-ready", handleResize);
  if ("ResizeObserver" in window) {
    new ResizeObserver(markMetricsDirty).observe(document.body);
  }
  window.addEventListener("load", () => {
    rebuildHowPath();
    markMetricsDirty();
  }, { once: true });
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      rebuildHowPath();
      markMetricsDirty();
    });
  }
  reducedMotion.addEventListener?.("change", () => {
    rebuildHowPath();
    markMetricsDirty();
  });
  requestScrollUpdate();
})();
