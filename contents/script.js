const header = document.getElementById("site-header");
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.getElementById("primary-nav");

function setNavigation(open) {
  if (!header || !navToggle) return;

  header.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  document.body.classList.toggle("nav-open", open);
}

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    setNavigation(navToggle.getAttribute("aria-expanded") !== "true");
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNavigation(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setNavigation(false);
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (header.classList.contains("nav-open") && !header.contains(event.target)) {
      setNavigation(false);
    }
  });

  const desktop = window.matchMedia("(min-width: 761px)");
  desktop.addEventListener("change", (event) => {
    if (event.matches) setNavigation(false);
  });
}

const sectionLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
const observedSections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      sectionLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${visible.target.id}`;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.2, 0.5] },
  );

  observedSections.forEach((section) => observer.observe(section));
}

const year = document.getElementById("copyright-year");
if (year) year.textContent = new Date().getFullYear();