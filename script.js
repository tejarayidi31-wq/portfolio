(() => {
  const root = document.documentElement;
  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem("portfolio-theme");
  } catch (_) {
    storedTheme = null;
  }
  const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  root.dataset.theme = storedTheme || (systemPrefersLight ? "light" : "dark");

  const themeButton = document.querySelector(".theme-toggle");
  themeButton?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch (_) {
      // Theme still changes for the current page when storage is unavailable.
    }
  });

  const menuButton = document.querySelector(".menu-button");
  const navLinks = document.querySelector(".nav-links");
  menuButton?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("open") ?? false;
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  const config = window.PORTFOLIO_CONFIG || {};
  document.querySelectorAll('[data-link="email"]').forEach((link) => {
    if (config.email) link.href = `mailto:${config.email}`;
  });
  document.querySelectorAll('[data-link="linkedin"]').forEach((link) => {
    if (config.linkedin) link.href = config.linkedin;
  });
  document.querySelectorAll('[data-link="github"]').forEach((link) => {
    if (config.github) link.href = config.github;
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const header = document.querySelector(".site-header");
  const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
})();
