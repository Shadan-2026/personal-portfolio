(function (global) {
  "use strict";

  /**
   * Accessible modal controller for project architecture details.
   */
  function createProjectModal() {
    const backdrop = document.getElementById("project-modal");
    if (!backdrop) return { open: function () {}, close: function () {} };

    const dialog = backdrop.querySelector(".modal-dialog");
    const closeBtn = document.getElementById("modal-close");
    const categoryEl = document.getElementById("modal-category");
    const titleEl = document.getElementById("modal-title");
    const roleEl = document.getElementById("modal-role");
    const bodyEl = document.getElementById("modal-body");
    const footerEl = document.getElementById("modal-footer");

    let lastFocusedEl = null;

    function close() {
      backdrop.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
      lastFocusedEl = null;
    }

    function open(project, triggerEl) {
      lastFocusedEl = triggerEl || document.activeElement;

      categoryEl.textContent = project.category + " • " + project.year;
      titleEl.textContent = project.title;
      roleEl.textContent = "Role: " + project.role;

      bodyEl.replaceChildren();
      const desc = document.createElement("p");
      desc.textContent = project.description;
      bodyEl.appendChild(desc);

      const listHeading = document.createElement("h4");
      listHeading.textContent = "Key Engineering Highlights";
      listHeading.style.color = "var(--text-primary)";
      listHeading.style.marginTop = "0.5rem";
      bodyEl.appendChild(listHeading);

      const ul = document.createElement("ul");
      ul.className = "checklist";
      project.highlights.forEach(function (item) {
        const li = document.createElement("li");
        li.className = "checklist-item";

        const icon = document.createElement("span");
        icon.className = "checklist-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "✓";

        const text = document.createElement("span");
        text.textContent = item;

        li.appendChild(icon);
        li.appendChild(text);
        ul.appendChild(li);
      });
      bodyEl.appendChild(ul);

      const techWrap = document.createElement("div");
      techWrap.className = "tag-list";
      techWrap.style.marginTop = "0.5rem";
      project.tech.forEach(function (tag) {
        const span = document.createElement("span");
        span.className = "badge";
        span.textContent = tag;
        techWrap.appendChild(span);
      });
      bodyEl.appendChild(techWrap);

      footerEl.replaceChildren();

      const repoLink = document.createElement("a");
      repoLink.className = "btn btn-secondary btn-sm";
      repoLink.href = project.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.textContent = "Source Code";

      const liveLink = document.createElement("a");
      liveLink.className = "btn btn-primary btn-sm";
      liveLink.href = project.liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.textContent = "Live Preview ↗";

      footerEl.appendChild(repoLink);
      footerEl.appendChild(liveLink);

      backdrop.hidden = false;
      document.body.style.overflow = "hidden";
      if (dialog) dialog.focus();
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", close);
    }

    backdrop.addEventListener("click", function (event) {
      if (event.target === backdrop) {
        close();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !backdrop.hidden) {
        close();
      }
    });

    return { open, close };
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.modal = { createProjectModal };
})(window);
