(function (global) {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const app = global.PortfolioApp || {};
    const data = app.data;
    const renderers = app.renderers;
    const toast = app.toast;

    if (!data || !renderers) return;

    // 1. Render Hero & Profile
    function renderProfile() {
      const p = data.profile;
      document.getElementById("brand-name").textContent = p.shortName;
      document.getElementById("hero-greeting-lead").textContent = p.greetingLead;
      document.getElementById("hero-greeting-name").textContent = p.name;
      document.getElementById("hero-hook-eyebrow").textContent = p.hookEyebrow;
      document.getElementById("hero-hook-line1").textContent = p.hookLine1;
      document.getElementById("hero-hook-line2-prefix").textContent = p.hookLine2Prefix;
      document.getElementById("hero-hook-highlight").textContent = p.hookHighlight;
      document.getElementById("hero-hook-sub").textContent = p.hookSubcaption;

      document.getElementById("hero-role-text").textContent = p.roleHeadline;
      document.getElementById("hero-current-prefix").textContent = p.currentPrefix;
      document.getElementById("hero-current-highlight").textContent = p.currentHighlight;
      document.getElementById("hero-bio").textContent = p.bio;

      const metricsEl = document.getElementById("hero-metrics");
      metricsEl.replaceChildren();
      p.stats.forEach(function (stat) {
        const box = renderers.el("div");
        box.appendChild(renderers.el("span", "metric-value", stat.value));
        box.appendChild(renderers.el("span", "metric-label", stat.label));
        metricsEl.appendChild(box);
      });

      document.getElementById("footer-copy").textContent =
        "© " + new Date().getFullYear() + " " + p.name + " • Built with HTML, CSS & JavaScript.";
    }

    // 2. Education & Certifications Switcher + Detail Modal
    const detailModal = app.modal.createProjectModal();
    let activeJourneyTab = "education";

    function renderJourney() {
      const gridEl = document.getElementById("experience-grid");
      const headingEl = document.getElementById("experience-heading");
      const tabs = document.querySelectorAll("[data-journey-tab]");

      tabs.forEach(function (btn) {
        const active = btn.dataset.journeyTab === activeJourneyTab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      const items =
        activeJourneyTab === "certifications" ? data.certifications : data.education;
      if (headingEl) {
        headingEl.textContent =
          activeJourneyTab === "certifications" ? "Certifications" : "Education";
      }

      gridEl.replaceChildren();
      items.forEach(function (entry) {
        gridEl.appendChild(
          renderers.createExperienceCard(entry, function (selected, triggerBtn) {
            detailModal.open(selected, triggerBtn);
          })
        );
      });
    }

    document.querySelectorAll("[data-journey-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeJourneyTab = btn.dataset.journeyTab;
        renderJourney();
      });
    });

    // 3. Skills Section + Signature Orbital Tech Diagram
    let activeSkillCategory = "All";

    function renderOrbitBadges() {
      const wrap = document.getElementById("orbit-badges-wrap");
      if (!wrap) return;

      const row1Items = data.orbitBadges.slice(0, 7);
      const row2Items = data.orbitBadges.slice(7);

      function buildRow(items) {
        const row = renderers.el("div", "orbit-badge-row");
        items.forEach(function (badge) {
          const isMatch =
            activeSkillCategory === "All" || badge.category === activeSkillCategory;
          const node = renderers.el(
            "button",
            "orbit-badge" + (isMatch ? "" : " is-dimmed")
          );
          node.type = "button";
          node.style.color = badge.color;
          node.setAttribute("aria-label", badge.name + " (" + badge.category + ")");
          node.textContent = badge.short;

          const tip = renderers.el("span", "orbit-badge-tooltip", badge.name);
          node.appendChild(tip);

          node.addEventListener("click", function () {
            activeSkillCategory = badge.category;
            renderSkills();
          });

          row.appendChild(node);
        });
        return row;
      }

      wrap.replaceChildren();
      wrap.appendChild(buildRow(row1Items));
      wrap.appendChild(buildRow(row2Items));
    }

    function renderSkills() {
      document.getElementById("skills-headline-prefix").textContent =
        data.skillsHeadlinePrefix;
      document.getElementById("skills-headline-highlight").textContent =
        data.skillsHeadlineHighlight;
      document.getElementById("skills-headline-suffix").textContent =
        data.skillsHeadlineSuffix;
      document.getElementById("skills-subheadline").textContent =
        data.skillsSubheadline;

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

      renderOrbitBadges();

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

    // 4. Featured Projects Showcase with Filter & Search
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
        const resetBtn = renderers.el("button", "btn btn-cosmic", "Reset Filters");
        resetBtn.type = "button";
        resetBtn.style.marginTop = "0.85rem";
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

      filtered.forEach(function (project, index) {
        gridEl.appendChild(
          renderers.createFeaturedProjectRow(project, index, function (selected, triggerBtn) {
            detailModal.open(selected, triggerBtn);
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

    // 5. Contact Info & Form Validation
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
      document.getElementById("contact-invite").textContent = c.invite;

      const listEl = document.getElementById("contact-info-list");
      listEl.replaceChildren();
      listEl.appendChild(renderers.createContactItem("Email", c.email, c.email, copyText));
      if (c.phone) {
        listEl.appendChild(renderers.createContactItem("Phone", c.phone, c.phone, copyText));
      }
      listEl.appendChild(renderers.createContactItem("Location", c.location, "", copyText));
      listEl.appendChild(
        renderers.createContactItem("Availability", c.responseTime, "", copyText)
      );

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
      recipientEmail: data.contact.email,
      onSuccess: function () {
        toast.showToast("Message sent successfully!");
      }
    });

    // 6. Mobile Navigation Drawer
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
        setDrawerOpen(!drawer.classList.contains("is-open"));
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

    // 7. Scrollspy, Reveal Animations & Back-to-Top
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
        { threshold: 0.1 }
      );

      document.querySelectorAll(".reveal-target").forEach(function (node) {
        revealObserver.observe(node);
      });
    } else {
      document.querySelectorAll(".reveal-target").forEach(function (node) {
        node.classList.add("is-visible");
      });
    }

    // Initial render
    renderProfile();
    renderJourney();
    renderSkills();
    renderProjectFilters();
    renderProjectGrid();
    renderContactInfo();
  });
})(window);
