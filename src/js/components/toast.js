(function (global) {
  "use strict";

  /**
   * Displays transient accessible toast notifications.
   */
  function showToast(message, durationMs) {
    const region = document.getElementById("toast-region");
    if (!region) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    region.appendChild(toast);

    global.setTimeout(function () {
      toast.remove();
    }, durationMs || 2800);
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.toast = { showToast };
})(window);
