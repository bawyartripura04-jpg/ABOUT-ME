
/* =====================================
   BAWYAR TRIPURA — WEBSITE INTERACTIONS
   ===================================== */

// CREATE ICONS
document.addEventListener("DOMContentLoaded", () => {

  if (window.lucide) {
    lucide.createIcons();
  }

  // THEME SWITCHER
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let currentTheme = savedTheme || (prefersDark ? "dark" : "light");

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme =
      theme === "dark" ? "dark" : "light";

    const isDark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", isDark);
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeToggle.innerHTML =
      `<i data-lucide="${isDark ? "sun" : "moon"}"></i>`;

    if (window.lucide) {
      lucide.createIcons();
    }
  };

  applyTheme(currentTheme);

  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", currentTheme);
    applyTheme(currentTheme);
  });

  // CURRENT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
      ? '<i data-lucide="x"></i>'
      : '<i data-lucide="menu"></i>';

    if (window.lucide) {
      lucide.createIcons();
    }

  });

  // CLOSE MOBILE MENU AFTER CLICKING A LINK
  document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.innerHTML = '<i data-lucide="menu"></i>';

      if (window.lucide) {
        lucide.createIcons();
      }

    });

  });

  // BACK TO TOP BUTTON
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {

    if (window.scrollY > 450) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }

  });

  backToTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

  // REVEAL ANIMATIONS
  const animatedElements = document.querySelectorAll(
    ".section-heading, .about-main, .about-card, " +
    ".education-card, .project-card, .skill-card, " +
    ".quote-inner, .contact-grid"
  );

  animatedElements.forEach(element => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  animatedElements.forEach(element => {
    observer.observe(element);
  });

  // SOCIAL MEDIA LINKS
  // Replace these with your actual public profile URLs.

  const socialLinks = {
    instagram: "https://instagram.com/YOUR_USERNAME",
    linkedin: "https://linkedin.com/in/YOUR_USERNAME",
    github: "https://github.com/YOUR_USERNAME"
  };

  document.getElementById("instagramLink").href =
    socialLinks.instagram;

  document.getElementById("linkedinLink").href =
    socialLinks.linkedin;

  document.getElementById("githubLink").href =
    socialLinks.github;

  // OPEN SOCIAL LINKS IN NEW TAB
  ["instagramLink", "linkedinLink", "githubLink"].forEach(id => {

    const link = document.getElementById(id);

    link.target = "_blank";
    link.rel = "noopener noreferrer";

  });

});
