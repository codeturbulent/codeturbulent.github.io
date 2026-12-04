/* Small interactions only. The work should do the showing off. */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const themeToggle = document.querySelector("#theme-toggle");
  const themeLabel = document.querySelector("#theme-label");
  const themeIcon = document.querySelector("#theme-icon");
  const themeColor = document.querySelector("#theme-color");
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

  const applyTheme = (theme, persist = false) => {
    const dark = theme === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    themeToggle?.setAttribute("aria-pressed", String(dark));
    themeToggle?.setAttribute(
      "aria-label",
      `Switch to ${dark ? "light" : "dark"} theme`,
    );
    if (themeLabel) themeLabel.textContent = dark ? "Light" : "Dark";
    if (themeIcon) themeIcon.textContent = dark ? "☀" : "☾";
    if (themeColor) themeColor.content = dark ? "#131315" : "#f3f0e9";

    if (persist) {
      try {
        localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
      } catch {
        /* The theme still works when storage is unavailable. */
      }
    }
  };

  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

  themeToggle?.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
  });

  systemTheme.addEventListener("change", (event) => {
    try {
      if (localStorage.getItem("portfolio-theme")) return;
    } catch {
      /* Follow the system theme when storage is unavailable. */
    }
    applyTheme(event.matches ? "dark" : "light");
  });

  const year = document.querySelector("#copyright-year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelector("#back-to-top")?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    reveals.forEach((element) => element.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -35px", threshold: 0.05 },
    );

    reveals.forEach((element) => observer.observe(element));
  }

  const clarity = document.querySelector("#clarity-demo");
  const toggle = document.querySelector("#clarity-toggle");
  const inputLabel = document.querySelector("#clarity-input-label");
  const chaos = document.querySelector(".clarity-chaos");
  const order = document.querySelector(".clarity-order");

  toggle?.addEventListener("click", () => {
    const ordered = clarity.classList.toggle("is-ordered");
    toggle.setAttribute("aria-pressed", String(ordered));
    toggle.innerHTML = ordered
      ? 'Embrace the chaos <span aria-hidden="true">↙</span>'
      : 'Make it make sense <span aria-hidden="true">↗</span>';

    if (inputLabel) inputLabel.textContent = ordered ? "A system" : "A mess";
    chaos?.setAttribute("aria-hidden", String(ordered));
    order?.setAttribute("aria-hidden", String(!ordered));
  });
})();
