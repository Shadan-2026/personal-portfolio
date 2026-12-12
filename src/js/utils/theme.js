(function (global) {
  "use strict";

  const STORAGE_KEY = "portfolio-theme";

  /**
   * Initializes light/dark theme persistence and toggle button wiring.
   */
  function initThemeToggle(toggleBtn, iconEl) {
    const root = document.documentElement;

    function getInitialTheme() {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
      return global.matchMedia && global.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      const isDark = theme === "dark";
      if (iconEl) {
        iconEl.textContent = isDark ? "☀️" : "🌙";
      }
      if (toggleBtn) {
        toggleBtn.setAttribute(
          "aria-label",
          isDark ? "Switch to light theme" : "Switch to dark theme"
        );
      }
    }

    let currentTheme = getInitialTheme();
    applyTheme(currentTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, currentTheme);
        applyTheme(currentTheme);
      });
    }
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.theme = { initThemeToggle };
})(window);
