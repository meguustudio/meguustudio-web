(() => {
  const STORAGE_KEY = "meguu-theme";

  function updateButtonState(btn) {
    const isDark = document.documentElement.classList.contains("dark");
    const label = isDark
      ? btn.dataset.labelLight || "Switch to light theme"
      : btn.dataset.labelDark || "Switch to dark theme";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.setAttribute("aria-pressed", String(isDark));
  }

  function initThemeToggle() {
    const btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;

    updateButtonState(btn);

    btn.addEventListener("click", () => {
      const nextDark = !document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", nextDark);
      document.documentElement.dataset.theme = nextDark ? "dark" : "light";
      try {
        localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
      } catch {
        // Storage unavailable in restricted browser context; session toggle still works
      }
      updateButtonState(btn);
    });

    requestAnimationFrame(() => {
      document.documentElement.classList.add("theme-ready");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeToggle, { once: true });
  } else {
    initThemeToggle();
  }
})();
