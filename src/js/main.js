(function (global) {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const app = global.PortfolioApp || {};
    const data = app.data;
    const renderers = app.renderers;
    const toast = app.toast;

    if (!data || !renderers) return;

    // 1. Theme initialization
    app.theme.initThemeToggle(
      document.getElementById("theme-toggle"),
      document.getElementById("theme-icon")
    );

    // 2. Render Profile & About Sections
    function renderProfile() {
      const p = data.profile;
      document.getElementById("brand-mark").textContent = p.brandMark;
      document.getElementById("brand-name").textContent = p.name;
      document.getElementById("hero-availability").textContent = p.availability;
      document.getElementById("hero-heading").textContent = p.headline;
      document.getElementById("hero-intro").textContent = p.intro;

      const statsEl = document.getElementById("hero-stats");
      statsEl.replaceChildren();
      p.stats.forEach(function (stat) {
        const box = renderers.el("div");
        box.appendChild(renderers.el("span", "stat-value", stat.value));
        box.appendChild(renderers.el("span", "stat-label", stat.label));
        statsEl.appendChild(box);
      });

      const aboutCopy = document.getElementById("about-copy");
      aboutCopy.replaceChildren();
      p.aboutParagraphs.forEach(function (para) {
        aboutCopy.appendChild(renderers.el("p", "", para));
      });

      const highlightsEl = document.getElementById("about-highlights");
      highlightsEl.replaceChildren();
      p.resumeHighlights.forEach(function (item) {
        const li = renderers.el("li", "checklist-item");
        const icon = renderers.el("span", "checklist-icon", "✓");
        icon.setAttribute("aria-hidden", "true");
        li.appendChild(icon);
        li.appendChild(renderers.el("span", "", item));
        highlightsEl.appendChild(li);
      });

      document.getElementById("footer-copy").textContent =
        "© " + new Date().getFullYear() + " " + p.name + " • Built with HTML, CSS & JavaScript.";
    }

    // 3. Skills Section with Interactive Category Filter
    let activeSkillCategory = "All";

    function renderSkills() {
      const filtersEl = document.getElementById("skill-filters");
      const gridEl = document.getElementById("skills-grid");

      const categories = ["All"].concat(
        data.skills.map(function (group) {
          return group.category;
        })
      );

      filtersEl.replaceChildren();
      categories.forEach(function (cat) {
        filtersEl.appendChild(
          renderers.createFilterTab(cat, cat, cat === activeSkillCategory, function (next) {
            activeSkillCategory = next;
            renderSkills();
          })
        );
      });

      const visibleGroups =
        activeSkillCategory === "All"
          ? data.skills
          : data.skills.filter(function (g) {
              return g.category === activeSkillCategory;
            });

      gridEl.replaceChildren();
      visibleGroups.forEach(function (group) {
        gridEl.appendChild(renderers.createSkillCategoryCard(group));
      });
    }

    // 4. Projects Section with Category Filter, Search & Detail Modal
    const projectModal = app.modal.createProjectModal();
    let activeProjectCategory = "All";
    let projectSearchQuery = "";

    function renderProjectFilters() {
      const filtersEl = document.getElementById("project-filters");
      const uniqueCats = ["All"];
      data.projects.forEach(function (proj) {
        if (uniqueCats.indexOf(proj.category) === -1) {
          uniqueCats.push(proj.category);
        }
      });

      filtersEl.replaceChildren();
      uniqueCats.forEach(function (cat) {
        filtersEl.appendChild(
          renderers.createFilterTab(cat, cat, cat === activeProjectCategory, function (next) {
            activeProjectCategory = next;
            renderProjectFilters();
            renderProjectGrid();
          })
        );
      });
    }

    function renderProjectGrid() {
      const gridEl = document.getElementById("projects-grid");
      const query = projectSearchQuery.trim().toLowerCase();

      const filtered = data.projects.filter(function (proj) {
        const matchesCat =
          activeProjectCategory === "All" || proj.category === activeProjectCategory;
        if (!matchesCat) return false;
        if (!query) return true;

        const haystack = [proj.title, proj.summary, proj.category]
          .concat(proj.tech)
          .join(" ")
          .toLowerCase();
        return haystack.indexOf(query) !== -1;
      });

      gridEl.replaceChildren();
      if (!filtered.length) {
        const empty = renderers.el("div", "empty-state");
        empty.appendChild(
          renderers.el("p", "", "No projects matched your current filter or search.")
        );
        const resetBtn = renderers.el("button", "btn btn-secondary btn-sm", "Reset Filters");
        resetBtn.type = "button";
        resetBtn.style.marginTop = "0.75rem";
        resetBtn.addEventListener("click", function () {
          activeProjectCategory = "All";
          projectSearchQuery = "";
          document.getElementById("project-search").value = "";
          renderProjectFilters();
          renderProjectGrid();
        });
        empty.appendChild(resetBtn);
        gridEl.appendChild(empty);
        return;
      }

      filtered.forEach(function (project) {
        gridEl.appendChild(
          renderers.createProjectCard(project, function (selected, triggerBtn) {
            projectModal.open(selected, triggerBtn);
          })
        );
      });
    }

    const searchInput = document.getElementById("project-search");
    if (searchInput) {
      searchInput.addEventListener("input", function (event) {
        projectSearchQuery = event.target.value;
        renderProjectGrid();
      });
    }

    // 5. Experience & Education Interactive Switcher
    let activeJourneyView = "all";

    function renderJourney() {
      const gridEl = document.getElementById("journey-grid");
      const tabButtons = document.querySelectorAll("[data-journey-view]");

      tabButtons.forEach(function (btn) {
        const isCurrent = btn.dataset.journeyView === activeJourneyView;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });

      gridEl.classList.toggle("is-split", activeJourneyView === "all");
      gridEl.replaceChildren();

      if (activeJourneyView === "all" || activeJourneyView === "experience") {
        gridEl.appendChild(
          renderers.createTimelineColumn("Work Experience", data.experience)
        );
      }

      if (activeJourneyView === "all" || activeJourneyView === "education") {
        gridEl.appendChild(
          renderers.createTimelineColumn("Education & Certifications", data.education)
        );
      }
    }

    document.querySelectorAll("[data-journey-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeJourneyView = btn.dataset.journeyView;
        renderJourney();
      });
    });

    // 6. Contact Info & Form Validation
    function copyText(value, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(value)
          .then(function () {
            toast.showToast(label + " copied to clipboard.");
          })
          .catch(function () {
            toast.showToast("Copy unavailable — please copy manually.");
          });
      } else {
        toast.showToast(value);
      }
    }

    function renderContactInfo() {
      const c = data.contact;
      const listEl = document.getElementById("contact-info-list");
      listEl.replaceChildren();
      listEl.appendChild(renderers.createContactItem("Email", c.email, c.email, copyText));
      listEl.appendChild(renderers.createContactItem("Phone", c.phone, c.phone, copyText));
      listEl.appendChild(renderers.createContactItem("Location", c.location, "", copyText));

      document.getElementById("contact-response-time").textContent = c.responseTime;

      const socialsEl = document.getElementById("social-links");
      socialsEl.replaceChildren();
      c.socials.forEach(function (soc) {
        const link = renderers.el("a", "btn btn-secondary btn-sm", soc.label + " ↗");
        link.href = soc.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        socialsEl.appendChild(link);
      });
    }

    app.validation.initContactForm(document.getElementById("contact-form"), {
      onSuccess: function () {
        toast.showToast("Message validated and ready to send!");
      }
    });

    // 7. Mobile Navigation Drawer
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    function setDrawerOpen(open) {
      if (!menuBtn || !drawer) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        const isOpen = drawer.classList.contains("is-open");
        setDrawerOpen(!isOpen);
      });

      drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setDrawerOpen(false);
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && drawer.classList.contains("is-open")) {
          setDrawerOpen(false);
          menuBtn.focus();
        }
      });
    }

    // 8. Active Nav Scrollspy, Scroll Reveal & Back-to-Top
    const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const backToTop = document.getElementById("back-to-top");

    function updateScrollUI() {
      if (backToTop) {
        backToTop.classList.toggle("is-visible", global.scrollY > 420);
      }
    }

    global.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if ("IntersectionObserver" in global) {
      const spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-30% 0px -55% 0px" }
      );

      sections.forEach(function (sec) {
        spyObserver.observe(sec);
      });

      const revealObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      document.querySelectorAll(".reveal-target").forEach(function (node) {
        revealObserver.observe(node);
      });
    } else {
      document.querySelectorAll(".reveal-target").forEach(function (node) {
        node.classList.add("is-visible");
      });
    }

    // Initial render pass
    renderProfile();
    renderSkills();
    renderProjectFilters();
    renderProjectGrid();
    renderJourney();
    renderContactInfo();
  });
})(window);
