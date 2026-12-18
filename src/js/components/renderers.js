(function (global) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    return node;
  }

  /**
   * Builds 3D-inspired glossy cosmic SVG icons matching the 4 Figma experience cards.
   */
  function createExperienceIcon(iconType) {
    const svg = svgEl("svg", {
      viewBox: "0 0 84 84",
      width: "80",
      height: "80",
      "aria-hidden": "true"
    });

    const defs = svgEl("defs");
    const grad = svgEl("linearGradient", {
      id: "iconGrad-" + iconType,
      x1: "0%",
      y1: "0%",
      x2: "100%",
      y2: "100%"
    });
    grad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#A362FF" }));
    grad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#5B21B6" }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    if (iconType === "bookmark") {
      svg.appendChild(
        svgEl("rect", {
          x: "18",
          y: "12",
          width: "44",
          height: "56",
          rx: "12",
          transform: "rotate(-10 40 40)",
          fill: "url(#iconGrad-bookmark)"
        })
      );
      svg.appendChild(
        svgEl("circle", { cx: "56", cy: "22", r: "10", fill: "#F59E0B" })
      );
      svg.appendChild(
        svgEl("path", {
          d: "M34 38 L40 44 L50 32",
          fill: "none",
          stroke: "#FFFFFF",
          "stroke-width": "3.5",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })
      );
    } else if (iconType === "bulb") {
      svg.appendChild(
        svgEl("circle", { cx: "42", cy: "34", r: "22", fill: "url(#iconGrad-bulb)" })
      );
      svg.appendChild(
        svgEl("circle", { cx: "42", cy: "34", r: "11", fill: "#FBBF24" })
      );
      svg.appendChild(
        svgEl("rect", { x: "33", y: "55", width: "18", height: "11", rx: "5", fill: "#C4B5FD" })
      );
    } else if (iconType === "cup") {
      svg.appendChild(
        svgEl("ellipse", { cx: "42", cy: "62", rx: "28", ry: "8", fill: "#4C1D95" })
      );
      svg.appendChild(
        svgEl("path", {
          d: "M24 30 H58 V46 C58 55, 51 60, 41 60 C31 60, 24 55, 24 46 Z",
          fill: "url(#iconGrad-cup)"
        })
      );
      svg.appendChild(
        svgEl("path", {
          d: "M58 34 C66 34, 66 47, 58 47",
          fill: "none",
          stroke: "#C4B5FD",
          "stroke-width": "3.5",
          "stroke-linecap": "round"
        })
      );
      svg.appendChild(
        svgEl("circle", { cx: "36", cy: "20", r: "3.5", fill: "#F472B6" })
      );
      svg.appendChild(
        svgEl("circle", { cx: "47", cy: "17", r: "2.5", fill: "#A362FF" })
      );
    } else {
      svg.appendChild(
        svgEl("rect", {
          x: "20",
          y: "20",
          width: "44",
          height: "44",
          rx: "14",
          transform: "rotate(12 42 42)",
          fill: "url(#iconGrad-pin)"
        })
      );
      svg.appendChild(
        svgEl("circle", { cx: "42", cy: "42", r: "10", fill: "#F8FAFC" })
      );
      svg.appendChild(
        svgEl("circle", { cx: "56", cy: "26", r: "6", fill: "#38BDF8" })
      );
    }

    return svg;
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
   * Reusable Cosmic Experience / Education Card (2x2 Figma grid).
   */
  function createExperienceCard(entry, onLearnMore) {
    const card = el("article", "cosmic-exp-card");

    const iconWrap = el("div", "exp-icon-wrap");
    iconWrap.appendChild(createExperienceIcon(entry.iconType || "bookmark"));
    card.appendChild(iconWrap);

    const body = el("div", "exp-card-body");
    body.appendChild(el("h3", "exp-card-title", entry.title));
    body.appendChild(
      el("p", "exp-card-meta", entry.organization + " • " + entry.period)
    );
    body.appendChild(el("p", "exp-card-desc", entry.summary));

    const btn = el("button", "btn btn-cosmic", "Learn More");
    btn.type = "button";
    btn.addEventListener("click", function () {
      onLearnMore(entry, btn);
    });
    body.appendChild(btn);

    card.appendChild(body);
    return card;
  }

  /**
   * Reusable Skill Category Card.
   */
  function createSkillCategoryCard(group) {
    const card = el("article", "skill-card");
    card.appendChild(el("h3", "skill-card-title", group.category));
    card.appendChild(el("p", "skill-card-summary", group.summary));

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
   * Builds a crisp realistic white app UI mockup inside the dark #2B0B3A pedestal.
   */
  function createProjectMockup(project) {
    const pedestal = el("div", "mockup-pedestal");
    const win = el("div", "mockup-window");

    const topbar = el("div", "mockup-topbar");
    const dots = el("div", "mockup-dots");
    dots.appendChild(el("span"));
    dots.appendChild(el("span"));
    dots.appendChild(el("span"));

    const slug = project.id + ".dev";
    topbar.appendChild(dots);
    topbar.appendChild(el("span", "mockup-url", slug));
    win.appendChild(topbar);

    const meta = project.mockupMeta || {};

    if (project.mockupVariant === "workspace") {
      const lanes = el("div", "mockup-lanes");

      const lane1 = el("div", "mockup-lane");
      lane1.appendChild(el("span", "mockup-lane-title", meta.lane1Title || "In Progress"));
      (meta.lane1Items || ["Core Implementation", "Responsive UI"]).forEach(function (item) {
        lane1.appendChild(el("div", "mockup-task-pill", item));
      });

      const lane2 = el("div", "mockup-lane");
      lane2.appendChild(el("span", "mockup-lane-title", meta.lane2Title || "Shipped"));
      (meta.lane2Items || ["Unit Tests", "GitHub Actions"]).forEach(function (item) {
        lane2.appendChild(el("div", "mockup-task-pill", item));
      });

      lanes.appendChild(lane1);
      lanes.appendChild(lane2);
      win.appendChild(lanes);
    } else {
      const kpis = el("div", "mockup-kpis");
      (meta.kpis || [
        { label: "Status", val: "Shipped" },
        { label: "Stack", val: "Full-Stack" },
        { label: "Tests", val: "Passing" }
      ]).forEach(function (kpi) {
        const box = el("div", "mockup-kpi-box");
        box.appendChild(el("span", "mockup-kpi-label", kpi.label));
        box.appendChild(el("span", "mockup-kpi-val", kpi.val));
        kpis.appendChild(box);
      });
      win.appendChild(kpis);

      const bars = el("div", "mockup-bars");
      [42, 68, 54, 86, 72, 94, 80].forEach(function (heightPct) {
        const bar = el("div", "mockup-bar");
        bar.style.height = heightPct + "%";
        bars.appendChild(bar);
      });
      win.appendChild(bars);
    }

    pedestal.appendChild(win);
    return pedestal;
  }

  /**
   * Reusable Alternating Featured Project Showcase (overlapping glassmorphism + mockup).
   */
  function createFeaturedProjectRow(project, index, onOpenDetails) {
    const isReversed = index % 2 === 1;
    const row = el("article", "showcase-item" + (isReversed ? " is-reversed" : ""));

    const content = el("div", "showcase-content");
    content.appendChild(
      el("p", "project-eyebrow", project.eyebrow + " • " + project.category)
    );
    content.appendChild(el("h3", "project-title", project.title));

    const glass = el("div", "project-glass-box");
    glass.appendChild(el("p", "", project.summary));
    content.appendChild(glass);

    const tags = el("div", "showcase-tags");
    project.tech.forEach(function (t) {
      tags.appendChild(el("span", "badge", t));
    });
    content.appendChild(tags);

    const actions = el("div", "showcase-actions");
    const detailsBtn = el("button", "btn btn-cosmic", "Case Study");
    detailsBtn.type = "button";
    detailsBtn.addEventListener("click", function () {
      onOpenDetails(project, detailsBtn);
    });
    actions.appendChild(detailsBtn);

    const codeLink = el("a", "showcase-icon-link", "</>");
    codeLink.href = project.repoUrl;
    codeLink.target = "_blank";
    codeLink.rel = "noopener noreferrer";
    codeLink.setAttribute("aria-label", project.title + " source code");
    actions.appendChild(codeLink);

    if (project.liveUrl && project.liveUrl !== project.repoUrl) {
      const demoLink = el("a", "showcase-icon-link", "↗");
      demoLink.href = project.liveUrl;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.setAttribute("aria-label", project.title + " live preview");
      actions.appendChild(demoLink);
    }

    content.appendChild(actions);

    const visual = el("div", "showcase-visual");
    visual.appendChild(createProjectMockup(project));

    row.appendChild(content);
    row.appendChild(visual);
    return row;
  }

  /**
   * Reusable Contact Info Row component with copy button.
   */
  function createContactItem(label, value, copyValue, onCopy) {
    const row = el("div", "contact-item");

    const info = el("div");
    info.appendChild(el("span", "contact-item-label", label));
    info.appendChild(el("span", "contact-item-value", value));
    row.appendChild(info);

    if (copyValue) {
      const btn = el("button", "btn btn-cosmic", "Copy");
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
    createExperienceCard,
    createSkillCategoryCard,
    createFeaturedProjectRow,
    createContactItem
  };
})(window);
