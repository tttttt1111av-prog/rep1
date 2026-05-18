(function () {
  const header = document.querySelector(".header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  const navBackdrop = document.getElementById("nav-backdrop");
  const appMenuBtn = document.getElementById("app-menu");
  const yearEl = document.getElementById("year");
  const appBarLinks = document.querySelectorAll(".app-bar__item[data-nav]");

  const isCoarsePointer = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) {
    document.body.classList.add("is-standalone");
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setMenuOpen(open) {
    document.body.classList.toggle("menu-open", open);

    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(open));
    }
    if (appMenuBtn) {
      appMenuBtn.setAttribute("aria-expanded", String(open));
    }
    if (nav) {
      nav.classList.toggle("is-open", open);
    }
    if (navBackdrop) {
      navBackdrop.hidden = !open;
      navBackdrop.classList.toggle("is-visible", open);
    }
  }

  function toggleMenu() {
    const open = navToggle
      ? navToggle.getAttribute("aria-expanded") === "true"
      : nav?.classList.contains("is-open");
    setMenuOpen(!open);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 48);
    updateActiveNav();
  }

  function updateActiveNav() {
    if (!isCoarsePointer || !appBarLinks.length) return;

    const sections = [
      { id: "top", el: document.getElementById("top") || document.querySelector(".hero") },
      { id: "services", el: document.getElementById("services") },
      { id: "contact", el: document.getElementById("contact") },
    ].filter((s) => s.el);

    const offset = 120;
    let current = "top";

    sections.forEach((section) => {
      const top = section.el.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY + offset >= top) {
        current = section.id;
      }
    });

    appBarLinks.forEach((link) => {
      const navId = link.getAttribute("data-nav");
      link.classList.toggle("is-active", navId === current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  navToggle?.addEventListener("click", toggleMenu);
  appMenuBtn?.addEventListener("click", toggleMenu);
  navBackdrop?.addEventListener("click", closeMenu);

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    },
    { passive: true }
  );

  const revealTargets = document.querySelectorAll(
    ".trust__item, .about__media, .about__copy, .card, .review, .gallery__item, .contact__info, .contact__map"
  );

  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }
})();
