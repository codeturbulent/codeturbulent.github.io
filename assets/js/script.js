/* ==========================================
   CODETURBULENT — TURBULENT SYSTEMS
   Small, dependency-free interactions.
   ========================================== */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [
    ...scope.querySelectorAll(selector),
  ];

  /* Footer utilities */
  const year = $("#copyright-year");
  if (year) year.textContent = new Date().getFullYear();

  const clock = $("#local-time");
  const updateClock = () => {
    if (!clock) return;
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(now);
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  $("#back-to-top")?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  });

  /* Header, reading progress, and active section */
  const header = $("#site-header");
  const progress = $("#scroll-progress-bar");
  let scrollQueued = false;

  const updateScrollUI = () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 24);

    if (progress) {
      const available =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = available > 0 ? Math.min(y / available, 1) : 0;
      progress.style.width = `${ratio * 100}%`;
    }
    scrollQueued = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollQueued) {
        window.requestAnimationFrame(updateScrollUI);
        scrollQueued = true;
      }
    },
    { passive: true },
  );
  updateScrollUI();

  const navLinks = $$('.desktop-nav a[href^="#"]');
  const observedSections = navLinks
    .map((link) => $(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-28% 0px -62% 0px", threshold: 0 },
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* Mobile navigation */
  const menuButton = $(".menu-toggle");
  const mobileMenu = $("#mobile-menu");

  const setMenu = (open) => {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.hidden = !open;
    header?.classList.toggle("menu-active", open);
    document.body.classList.toggle("menu-open", open);
    if (open) $("a", mobileMenu)?.focus();
  };

  menuButton?.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });

  $$("a", mobileMenu).forEach((link) =>
    link.addEventListener("click", () => setMenu(false)),
  );

  window.addEventListener("resize", () => {
    if (
      window.innerWidth > 820 &&
      menuButton?.getAttribute("aria-expanded") === "true"
    ) {
      setMenu(false);
    }
  });

  /* Reveal content as it enters the viewport */
  const reveals = $$(".reveal");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    reveals.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -45px", threshold: 0.06 },
    );

    reveals.forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index % 3, 2) * 55}ms`;
      revealObserver.observe(element);
    });
  }

  /* Project index filtering */
  const filterButtons = $$(".filter-button");
  const projectRows = $$(".index-row");
  const filterStatus = $("#filter-status");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visible = 0;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      projectRows.forEach((row) => {
        const show = filter === "all" || row.dataset.kind === filter;
        row.hidden = !show;
        if (show) visible += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = `${visible} project${visible === 1 ? "" : "s"} shown.`;
      }
    });
  });

  /* Progressive disclosure for the full project index */
  const indexToggle = $("#index-toggle");
  const indexPanel = $("#project-index-panel");

  if (indexToggle && indexPanel) {
    indexToggle.hidden = false;
    indexPanel.hidden = true;

    indexToggle.addEventListener("click", () => {
      const open = indexToggle.getAttribute("aria-expanded") !== "true";
      indexToggle.setAttribute("aria-expanded", String(open));
      indexPanel.hidden = !open;
      const label = $("span", indexToggle);
      if (label)
        label.textContent = open
          ? "Hide project index"
          : "Browse all 16 projects";
      const icon = $("span[aria-hidden='true']", indexToggle);
      if (icon) icon.textContent = open ? "−" : "＋";
    });
  }

  /* Quick navigation command palette */
  const palette = $("#command-palette");
  const commandInput = $("#command-input");
  const commandLinks = $$(".command-list > a");
  const commandEmpty = $(".command-empty");
  let selectedCommand = 0;

  const visibleCommands = () => commandLinks.filter((link) => !link.hidden);

  const selectCommand = (index) => {
    const links = visibleCommands();
    commandLinks.forEach((link) => link.classList.remove("selected"));
    if (!links.length) return;
    selectedCommand = (index + links.length) % links.length;
    links[selectedCommand].classList.add("selected");
    links[selectedCommand].scrollIntoView({ block: "nearest" });
  };

  const filterCommands = () => {
    const query = commandInput.value.trim().toLowerCase();
    commandLinks.forEach((link) => {
      const haystack =
        `${link.textContent} ${link.dataset.command || ""}`.toLowerCase();
      link.hidden = !haystack.includes(query);
    });
    commandEmpty.hidden = visibleCommands().length > 0;
    selectCommand(0);
  };

  const openPalette = () => {
    if (!palette || !commandInput) return;
    commandInput.value = "";
    filterCommands();
    palette.showModal();
    window.setTimeout(() => commandInput.focus(), 0);
  };

  const closePalette = () => palette?.close();

  $$("[data-command-open]").forEach((button) =>
    button.addEventListener("click", openPalette),
  );
  commandInput?.addEventListener("input", filterCommands);

  palette?.addEventListener("click", (event) => {
    if (event.target === palette) closePalette();
  });

  commandLinks.forEach((link) => link.addEventListener("click", closePalette));

  palette?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      selectCommand(selectedCommand + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      selectCommand(selectedCommand - 1);
    } else if (event.key === "Enter") {
      const selected = visibleCommands()[selectedCommand];
      if (selected && document.activeElement !== selected) {
        event.preventDefault();
        selected.click();
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target?.isContentEditable;

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      palette?.open ? closePalette() : openPalette();
    } else if (event.key === "Escape" && mobileMenu && !mobileMenu.hidden) {
      setMenu(false);
      menuButton?.focus();
    } else if (event.key === "/" && !isTyping && !palette?.open) {
      event.preventDefault();
      openPalette();
    }
  });

  /* Pointer light: transform only, desktop pointers only */
  if (finePointer.matches && !reducedMotion.matches) {
    const glow = $(".pointer-glow");
    let pointerQueued = false;
    let pointerX = 0;
    let pointerY = 0;

    window.addEventListener(
      "pointermove",
      (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!pointerQueued) {
          window.requestAnimationFrame(() => {
            glow?.style.setProperty("--pointer-x", `${pointerX}px`);
            glow?.style.setProperty("--pointer-y", `${pointerY}px`);
            pointerQueued = false;
          });
          pointerQueued = true;
        }
      },
      { passive: true },
    );
  }

  /* Turbulent flow field
     A lightweight canvas sketch: particles follow a changing vector field,
     with a gentle pointer vortex. It pauses offscreen and respects reduced motion. */
  const canvas = $("#flow-field");
  const hero = $(".hero");

  if (canvas && hero && !reducedMotion.matches) {
    const context = canvas.getContext("2d", { alpha: true });
    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrame = 0;
    let previousTime = 0;
    let inView = true;
    let resizeFrame = 0;
    const pointer = { x: 0, y: 0, active: false };
    const random = (min, max) => Math.random() * (max - min) + min;

    const makeParticle = (randomizeAge = true) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      oldX: 0,
      oldY: 0,
      speed: random(0.35, 1.05),
      life: randomizeAge ? Math.random() * 180 : 0,
      maxLife: random(100, 240),
      tint: Math.random() > 0.86 ? "119,220,209" : "200,250,114",
    });

    const resetParticle = (particle) => {
      particle.x = Math.random() * width;
      particle.y = Math.random() * height;
      particle.oldX = particle.x;
      particle.oldY = particle.y;
      particle.life = 0;
      particle.maxLife = random(100, 240);
    };

    const resizeField = () => {
      const bounds = hero.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(bounds.width, 1);
      height = Math.max(hero.offsetHeight, 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      const count = Math.round(Math.min(Math.max(width / 16, 55), 115));
      particles = Array.from({ length: count }, () => makeParticle());
    };

    const draw = (time) => {
      animationFrame = window.requestAnimationFrame(draw);
      if (!inView || document.hidden || time - previousTime < 32) return;
      previousTime = time;

      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgba(0, 0, 0, 0.075)";
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = "lighter";
      context.lineWidth = 0.65;

      particles.forEach((particle) => {
        particle.oldX = particle.x;
        particle.oldY = particle.y;

        let angle =
          Math.sin(particle.y * 0.004 + time * 0.00022) * 1.55 +
          Math.cos(particle.x * 0.0027 - time * 0.00016) * 1.35;

        if (pointer.active) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 210 && distance > 4) {
            const influence = (1 - distance / 210) * 1.5;
            angle += Math.atan2(dy, dx) + (Math.PI / 2) * influence;
          }
        }

        particle.x += Math.cos(angle) * particle.speed * 2.1;
        particle.y += Math.sin(angle) * particle.speed * 2.1;
        particle.life += 1;

        const fade = Math.sin(
          Math.min(particle.life / particle.maxLife, 1) * Math.PI,
        );
        context.strokeStyle = `rgba(${particle.tint},${0.12 * fade})`;
        context.beginPath();
        context.moveTo(particle.oldX, particle.oldY);
        context.lineTo(particle.x, particle.y);
        context.stroke();

        if (
          particle.life >= particle.maxLife ||
          particle.x < -20 ||
          particle.x > width + 20 ||
          particle.y < -20 ||
          particle.y > height + 20
        ) {
          resetParticle(particle);
        }
      });
    };

    hero.addEventListener(
      "pointermove",
      (event) => {
        const bounds = hero.getBoundingClientRect();
        pointer.x = event.clientX - bounds.left;
        pointer.y = event.clientY - bounds.top;
        pointer.active = true;
      },
      { passive: true },
    );

    hero.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    if ("IntersectionObserver" in window) {
      const canvasObserver = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: "100px" },
      );
      canvasObserver.observe(hero);
    }

    window.addEventListener("resize", () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(resizeField);
    });

    document.addEventListener("visibilitychange", () => {
      previousTime = 0;
    });

    resizeField();
    animationFrame = window.requestAnimationFrame(draw);

    window.addEventListener(
      "pagehide",
      () => {
        window.cancelAnimationFrame(animationFrame);
      },
      { once: true },
    );
  }
})();
