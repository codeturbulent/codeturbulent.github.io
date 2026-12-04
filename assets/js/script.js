/* Theme, year, and a way back to the top. That's all this page needs. */

(() => {
  "use strict";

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
    if (themeColor) themeColor.content = dark ? "#121311" : "#f7f7f2";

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
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  });
})();
