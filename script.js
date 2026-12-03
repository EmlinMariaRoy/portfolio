const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
if (savedTheme === "dark" || (savedTheme === null && prefersDark)) {
  document.body.classList.add("dark");
}

function updateThemeControl() {
  const isDark = document.body.classList.contains("dark");
  const icon = themeToggle.querySelector("[aria-hidden='true']");
  if (icon) icon.textContent = isDark ? "☼" : "◐";
  themeToggle.setAttribute("aria-label", "Toggle dark mode");
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

if (themeToggle) {
  updateThemeControl();
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    updateThemeControl();
  });
}

const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  document.body.classList.add("js-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
