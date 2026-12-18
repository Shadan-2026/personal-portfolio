(function (global) {
  "use strict";

  /**
   * Accessible modal controller for Featured Projects and Work/Education details.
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

    function open(item, triggerEl) {
      lastFocusedEl = triggerEl || document.activeElement;

      const badgeText = item.category
        ? item.category + (item.year ? " • " + item.year : "")
        : item.period || "Details";
      categoryEl.textContent = badgeText;
      titleEl.textContent = item.title;
      roleEl.textContent = item.role
        ? "Role: " + item.role
        : item.organization || "";

      bodyEl.replaceChildren();
      const desc = document.createElement("p");
      desc.textContent = item.description || item.summary || "";
      bodyEl.appendChild(desc);

      if (item.highlights && item.highlights.length) {
        const listHeading = document.createElement("h4");
        listHeading.textContent = "Key Highlights";
        listHeading.style.color = "#ffffff";
        listHeading.style.marginTop = "0.35rem";
        bodyEl.appendChild(listHeading);

        const ul = document.createElement("ul");
        ul.className = "checklist";
        item.highlights.forEach(function (point) {
          const li = document.createElement("li");
          li.className = "checklist-item";

          const icon = document.createElement("span");
          icon.className = "checklist-icon";
          icon.setAttribute("aria-hidden", "true");
          icon.textContent = "✓";

          const text = document.createElement("span");
          text.textContent = point;

          li.appendChild(icon);
          li.appendChild(text);
          ul.appendChild(li);
        });
        bodyEl.appendChild(ul);
      }

      if (item.tech && item.tech.length) {
        const techWrap = document.createElement("div");
        techWrap.className = "showcase-tags";
        item.tech.forEach(function (tag) {
          const span = document.createElement("span");
          span.className = "badge";
          span.textContent = tag;
          techWrap.appendChild(span);
        });
        bodyEl.appendChild(techWrap);
      }

      footerEl.replaceChildren();

      if (item.repoUrl) {
        const repoLink = document.createElement("a");
        repoLink.className = "btn btn-secondary btn-sm";
        repoLink.href = item.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.textContent = "Source Code";
        footerEl.appendChild(repoLink);
      }

      if (item.liveUrl) {
        const liveLink = document.createElement("a");
        liveLink.className = "btn btn-primary btn-sm";
        liveLink.href = item.liveUrl;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        liveLink.textContent = item.repoUrl ? "Live Preview ↗" : "Verify Credential ↗";
        footerEl.appendChild(liveLink);
      }

      if (!item.repoUrl && !item.liveUrl) {
        const doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.className = "btn btn-primary btn-sm";
        doneBtn.textContent = "Close";
        doneBtn.addEventListener("click", close);
        footerEl.appendChild(doneBtn);
      }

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
