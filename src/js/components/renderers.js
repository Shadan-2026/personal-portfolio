(function (global) {
  "use strict";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /**
   * Reusable filter tab button.
   */
  function createFilterTab(label, value, isActive, onSelect) {
    const btn = el("button", "filter-tab" + (isActive ? " is-active" : ""), label);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(Boolean(isActive)));
    btn.dataset.filterValue = value;
    btn.addEventListener("click", function () {
      onSelect(value);
    });
    return btn;
  }

  /**
   * Reusable Skill Category Card component.
   */
  function createSkillCategoryCard(group) {
    const card = el("article", "card card-interactive");

    const header = el("div", "skill-card-header");
    header.appendChild(el("h3", "skill-card-title", group.category));
    header.appendChild(el("p", "skill-card-summary", group.summary));
    card.appendChild(header);

    const list = el("ul", "skill-list");
    group.items.forEach(function (skill) {
      const li = el("li");

      const top = el("div", "skill-row-top");
      top.appendChild(el("span", "", skill.name));
      top.appendChild(el("span", "skill-percent", skill.level + "%"));

      const track = el("div", "skill-track");
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-label", skill.name + " proficiency");
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", String(skill.level));

      const fill = el("div", "skill-fill");
      fill.style.width = skill.level + "%";
      track.appendChild(fill);

      li.appendChild(top);
      li.appendChild(track);
      list.appendChild(li);
    });

    card.appendChild(list);
    return card;
  }

  /**
   * Reusable Project Card component.
   */
  function createProjectCard(project, onOpenDetails) {
    const card = el("article", "card card-interactive project-card");

    const top = el("div");
    const meta = el("div", "project-meta");
    meta.appendChild(el("span", "badge badge-accent", project.category));
    meta.appendChild(el("span", "project-year", project.year));
    top.appendChild(meta);

    top.appendChild(el("h3", "project-title", project.title));
    top.appendChild(el("p", "project-summary", project.summary));

    const tags = el("div", "tag-list");
    project.tech.forEach(function (tech) {
      tags.appendChild(el("span", "badge", tech));
    });
    top.appendChild(tags);
    card.appendChild(top);

    const actions = el("div", "project-actions");
    const detailsBtn = el("button", "btn btn-primary btn-sm", "View Details");
    detailsBtn.type = "button";
    detailsBtn.addEventListener("click", function () {
      onOpenDetails(project, detailsBtn);
    });

    const repoLink = el("a", "btn btn-secondary btn-sm", "Code");
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";

    const liveLink = el("a", "btn btn-ghost btn-sm", "Demo ↗");
    liveLink.href = project.liveUrl;
    liveLink.target = "_blank";
    liveLink.rel = "noopener noreferrer";

    actions.appendChild(detailsBtn);
    actions.appendChild(repoLink);
    actions.appendChild(liveLink);
    card.appendChild(actions);

    return card;
  }

  /**
   * Reusable Timeline Column component for Experience and Education.
   */
  function createTimelineColumn(heading, items) {
    const column = el("div");
    column.appendChild(el("h3", "timeline-column-title", heading));

    const list = el("div", "timeline-list");
    items.forEach(function (entry) {
      const card = el("article", "card timeline-item");
      card.appendChild(el("p", "timeline-period", entry.period));
      card.appendChild(el("h4", "timeline-title", entry.title));
      card.appendChild(
        el("p", "timeline-org", entry.organization + " • " + entry.location)
      );
      card.appendChild(el("p", "timeline-summary", entry.summary));

      if (entry.highlights && entry.highlights.length) {
        const ul = el("ul", "timeline-highlights");
        entry.highlights.forEach(function (point) {
          ul.appendChild(el("li", "", point));
        });
        card.appendChild(ul);
      }

      list.appendChild(card);
    });

    column.appendChild(list);
    return column;
  }

  /**
   * Reusable Contact Info Row component with optional copy button.
   */
  function createContactItem(label, value, copyValue, onCopy) {
    const row = el("div", "contact-item");

    const info = el("div");
    info.appendChild(el("span", "contact-item-label", label));
    info.appendChild(el("span", "contact-item-value", value));
    row.appendChild(info);

    if (copyValue) {
      const btn = el("button", "btn btn-secondary btn-sm", "Copy");
      btn.type = "button";
      btn.setAttribute("aria-label", "Copy " + label);
      btn.addEventListener("click", function () {
        onCopy(copyValue, label);
      });
      row.appendChild(btn);
    }

    return row;
  }

  global.PortfolioApp = global.PortfolioApp || {};
  global.PortfolioApp.renderers = {
    el,
    createFilterTab,
    createSkillCategoryCard,
    createProjectCard,
    createTimelineColumn,
    createContactItem
  };
})(window);
