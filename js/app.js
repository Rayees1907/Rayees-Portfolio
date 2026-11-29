(function () {
  "use strict";

  const DATA = window.RAYEES_PORTFOLIO_DATA;
  const UTILS = window.RAYEES_PORTFOLIO_UTILS;
  if (!DATA || !UTILS) return;

  const THUMB_PATTERNS = [
    "radial-gradient(circle at 78% 30%,rgba(229,50,62,.55),transparent 45%),repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 1px,transparent 1px 28px),repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 28px),#121010",
    "radial-gradient(circle at 20% 80%,rgba(229,50,62,.45),transparent 50%),repeating-linear-gradient(135deg,rgba(255,255,255,.045) 0 2px,transparent 2px 16px),#0f0f10",
    "linear-gradient(160deg,#6e0910 0%,#1a0b0c 55%,#0d0d0d 100%)",
    "radial-gradient(circle at 50% 120%,rgba(229,50,62,.6),transparent 55%),radial-gradient(circle,rgba(255,255,255,.12) 1px,transparent 1.5px) 0 0/18px 18px,#0e0e0e",
    "conic-gradient(from 210deg at 85% 15%,rgba(229,50,62,.5),transparent 25%),repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,transparent 1px 10px),#111"
  ];

  const CONTACT_ICONS = {
    mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    linkedin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
    github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-7.6 7-13a7 7 0 1 0-14 0c0 5.4 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/></svg>'
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function storeGet(key) {
    try {
      return localStorage.getItem(DATA.storageKey + "-" + key);
    } catch (_err) {
      return null;
    }
  }

  function storeSet(key, val) {
    try {
      localStorage.setItem(DATA.storageKey + "-" + key, val);
    } catch (_err) {
      // Ignore storage quota / privacy mode issues
    }
  }

  // State
  let theme = storeGet("theme") || "dark";
  const prefersReduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let motionOn = storeGet("motion") ? storeGet("motion") !== "off" : !prefersReduced;
  let activeFilter = "all";
  let searchQuery = "";
  let marqueePaused = false;
  let allToolsOpen = false;
  let openExperienceIndex = 0;
  let lastFocusedEl = null;
  let swarmInstance = null;

  // Renderers
  function renderWays() {
    const root = document.getElementById("waysGrid");
    if (!root) return;
    root.innerHTML = DATA.ways
      .map(
        (way, idx) =>
          '<article class="way rv' +
          (idx ? " d1" : "") +
          '" data-sw="box" data-sw-dup="way">' +
          '<span class="n">' +
          esc(way.num) +
          "</span>" +
          "<div>" +
          "<h3>" +
          esc(way.title) +
          "</h3>" +
          "<p>" +
          esc(way.description) +
          "</p>" +
          '<a class="ulink" href="' +
          esc(way.href) +
          '">' +
          esc(way.cta) +
          ' <span class="arrow">→</span></a>' +
          "</div>" +
          "</article>"
      )
      .join("");
  }

  function renderProjectTabs() {
    const root = document.getElementById("projectTabs");
    if (!root) return;
    root.innerHTML = DATA.projectFilters
      .map((f) => {
        const count =
          f.id === "all"
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.group === f.id).length;
        const activeCls = f.id === activeFilter ? ' class="on"' : "";
        return (
          '<button type="button" data-filter="' +
          esc(f.id) +
          '"' +
          activeCls +
          ' aria-pressed="' +
          (f.id === activeFilter) +
          '" data-sw="text">' +
          esc(f.label) +
          "<sup>" +
          count +
          "</sup></button>"
        );
      })
      .join("");
  }

  function renderProjects() {
    const root = document.getElementById("projectGrid");
    if (!root) return;
    const filtered = UTILS.filterProjects(DATA.projects, activeFilter, searchQuery);
    if (!filtered.length) {
      root.innerHTML = '<p class="empty">No matching projects or deliverables found.</p>';
      return;
    }

    root.innerHTML = filtered
      .map((p, idx) => {
        const pat = THUMB_PATTERNS[idx % THUMB_PATTERNS.length];
        const chips = p.stack
          .slice(0, 5)
          .map((t) => "<span>" + esc(t) + "</span>")
          .join("");
        return (
          '<button type="button" class="wcard rv" data-project-id="' +
          esc(p.id) +
          '" data-sw="box" data-sw-dup="wcard" aria-label="Inspect architecture for ' +
          esc(p.title) +
          '">' +
          '<div class="wthumb">' +
          '<div class="pat" style="background:' +
          pat +
          '"></div>' +
          '<span class="tag">' +
          esc(p.category) +
          "</span>" +
          '<span class="st ' +
          esc(p.badgeClass) +
          '">' +
          esc(p.badgeText) +
          "</span>" +
          '<div class="chips">' +
          chips +
          "</div>" +
          '<div class="big">' +
          esc(p.shortTitle) +
          "</div>" +
          '<div class="desc"><strong>Click for architecture &amp; pipeline</strong>' +
          esc(p.summary) +
          "</div>" +
          "</div>" +
          '<div class="wmeta">' +
          '<span class="num">' +
          String(idx + 1).padStart(2, "0") +
          "</span>" +
          "<div><h4>" +
          esc(p.title) +
          "</h4><small>" +
          esc(p.period) +
          " · " +
          esc(p.category) +
          "</small></div>" +
          '<span class="go" aria-hidden="true">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>' +
          "</span>" +
          "</div>" +
          "</button>"
        );
      })
      .join("");
  }

  function renderToolsMarquee() {
    const track = document.getElementById("marqueeTrack");
    const drawer = document.getElementById("allToolsDrawer");
    const countEl = document.getElementById("toolsCount");
    if (countEl) countEl.textContent = String(DATA.marqueeTools.length);

    if (track) {
      const items = DATA.marqueeTools.map((t) => "<span>" + esc(t) + "<i>.</i></span>").join("");
      const dups = DATA.marqueeTools
        .map((t) => '<span class="dup" aria-hidden="true">' + esc(t) + "<i>.</i></span>")
        .join("");
      track.innerHTML = items + dups;
    }

    if (drawer) {
      drawer.innerHTML = DATA.marqueeTools.map((t) => "<span>" + esc(t) + "</span>").join("");
    }
  }

  function renderLabSections() {
    const hlRoot = document.getElementById("labHighlights");
    if (hlRoot) {
      hlRoot.innerHTML = DATA.labHighlights
        .map(
          (item, i) =>
            '<article class="lc rv' +
            (i ? " d" + i : "") +
            '" data-sw="box" data-sw-dup="lc">' +
            '<span class="n">' +
            esc(item.num) +
            "</span>" +
            "<h3>" +
            esc(item.title) +
            "</h3>" +
            "<p>" +
            esc(item.desc) +
            "</p>" +
            '<span class="lt">' +
            esc(item.tag) +
            "</span>" +
            "</article>"
        )
        .join("");
    }

    const stageRoot = document.getElementById("stageGrid");
    if (stageRoot) {
      stageRoot.innerHTML = DATA.stageCards
        .map((card, i) => {
          const delay = i % 3 ? " d" + (i % 3) : "";
          const chips = card.chips.map((c) => "<span>" + esc(c) + "</span>").join("");
          return (
            '<article class="mc rv' +
            delay +
            '" data-sw="box" data-sw-dup="mc">' +
            '<div class="mtop">' +
            '<span class="n">' +
            esc(card.num) +
            "</span>" +
            '<span class="badge ' +
            esc(card.badgeClass) +
            '">' +
            esc(card.badge) +
            "</span>" +
            "</div>" +
            "<h3>" +
            esc(card.title) +
            "</h3>" +
            "<p>" +
            esc(card.desc) +
            "</p>" +
            '<div class="chips2">' +
            chips +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }
  }

  function renderAboutSection() {
    const eduRoot = document.getElementById("educationList");
    if (eduRoot) {
      eduRoot.innerHTML = DATA.education
        .map(
          (ed) =>
            '<div class="edu">' +
            '<div class="top"><h4>' +
            esc(ed.degree) +
            '</h4><span class="yr">' +
            esc(ed.meta) +
            "</span></div>" +
            "<p>" +
            esc(ed.detail) +
            "</p>" +
            "</div>"
        )
        .join("");
    }

    const barsRoot = document.getElementById("skillBars");
    if (barsRoot) {
      barsRoot.innerHTML = DATA.skillBars
        .map(
          (sk) =>
            '<div class="skr">' +
            esc(sk.name) +
            "<em>" +
            esc(sk.sub) +
            "</em>" +
            '<span class="bar"><b style="--lv:' +
            Number(sk.pct) +
            '%"></b></span>' +
            "</div>"
        )
        .join("");
    }

    const tagsRoot = document.getElementById("skillPillTags");
    if (tagsRoot) {
      tagsRoot.innerHTML = DATA.skillPillTags.map((t) => "<span>" + esc(t) + "</span>").join("");
    }

    const stepsRoot = document.getElementById("workflowSteps");
    if (stepsRoot) {
      stepsRoot.innerHTML = DATA.workflowSteps
        .map(
          (st, idx) =>
            '<div class="step">' +
            '<span class="n">0' +
            (idx + 1) +
            "</span>" +
            '<span class="pin"></span>' +
            "<div><h4>" +
            esc(st.title) +
            "</h4><p>" +
            esc(st.desc) +
            "</p></div>" +
            "</div>"
        )
        .join("");
    }

    const catRoot = document.getElementById("skillCategoriesGrid");
    if (catRoot) {
      catRoot.innerHTML = DATA.skillCategories
        .map(
          (cat, idx) =>
            '<article class="dc rv' +
            (idx ? " d1" : "") +
            '" data-sw="box" data-sw-dup="dc">' +
            '<p class="kick">' +
            esc(cat.kick) +
            "</p>" +
            "<h3>" +
            esc(cat.title) +
            "</h3>" +
            "<ul>" +
            cat.items.map((li) => "<li>" + esc(li) + "</li>").join("") +
            "</ul>" +
            "</article>"
        )
        .join("");
    }
  }

  function renderJourneySection() {
    const expRoot = document.getElementById("experienceAccordion");
    if (expRoot) {
      expRoot.innerHTML = DATA.experienceTimeline
        .map((item, idx) => {
          const isOpen = idx === openExperienceIndex;
          const chips = item.chips.map((c) => "<span>" + esc(c) + "</span>").join("");
          return (
            '<div class="ji rv' +
            (isOpen ? " open" : "") +
            '" data-exp-index="' +
            idx +
            '" data-sw="box" data-sw-dup="ji">' +
            '<button type="button" aria-expanded="' +
            isOpen +
            '">' +
            '<span class="dt">' +
            esc(item.date) +
            "</span>" +
            "<h3>" +
            esc(item.role) +
            "<small>" +
            esc(item.org) +
            "</small></h3>" +
            '<span class="pm" aria-hidden="true"></span>' +
            "</button>" +
            '<div class="body"><div>' +
            "<p>" +
            esc(item.desc) +
            "</p>" +
            '<div class="chips2">' +
            chips +
            "</div>" +
            "</div></div>" +
            "</div>"
          );
        })
        .join("");
    }

    const mileRoot = document.getElementById("milestoneLinks");
    if (mileRoot) {
      mileRoot.innerHTML = DATA.milestones
        .map((m, idx) => {
          const isExternal = /^https?:\/\//.test(m.href);
          const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<a class="mrowx" href="' +
            esc(m.href) +
            '"' +
            attrs +
            ">" +
            '<span class="n">0' +
            (idx + 1) +
            "</span>" +
            "<span><strong>" +
            esc(m.title) +
            "</strong><small>" +
            esc(m.sub) +
            "</small></span>" +
            '<span class="arrow" aria-hidden="true">↗</span>' +
            "</a>"
          );
        })
        .join("");
    }

    const certRoot = document.getElementById("certGrid");
    if (certRoot) {
      certRoot.innerHTML = DATA.certifications
        .map(
          (cert, idx) =>
            '<div class="achv rv' +
            (idx ? " d" + idx : "") +
            (cert.featured ? " featured" : "") +
            '" data-sw="box" data-sw-dup="achv">' +
            "<b>" +
            esc(cert.code) +
            "</b>" +
            "<strong>" +
            esc(cert.title) +
            "</strong>" +
            "<span>" +
            esc(cert.org) +
            "</span>" +
            "</div>"
        )
        .join("");
    }
  }

  function renderContactSection() {
    const root = document.getElementById("contactList");
    if (!root) return;
    root.innerHTML = DATA.contactRows
      .map((row) => {
        const icon = CONTACT_ICONS[row.type] || "";
        const body =
          '<span class="ic" aria-hidden="true">' +
          icon +
          "</span>" +
          "<span><small>" +
          esc(row.label) +
          "</small><strong>" +
          esc(row.value) +
          "</strong></span>";

        if (!row.href) {
          return '<div class="crow" data-sw="box" data-sw-dup="crow">' + body + "<span></span></div>";
        }
        const isExternal = /^https?:\/\//.test(row.href);
        const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return (
          '<a class="crow" href="' +
          esc(row.href) +
          '"' +
          attrs +
          ' data-sw="box" data-sw-dup="crow">' +
          body +
          '<span class="arrow" aria-hidden="true">↗</span></a>'
        );
      })
      .join("");
  }

  // Theme & Motion controls
  function applyTheme(next) {
    theme = next === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
    storeSet("theme", theme);
    const label = document.getElementById("themeLabel");
    if (label) label.textContent = theme === "dark" ? "Dark" : "Light";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#0a0a0a" : "#f3f0eb");
  }

  function applyMotion(next) {
    motionOn = Boolean(next);
    document.documentElement.classList.toggle("nomo", !motionOn);
    storeSet("motion", motionOn ? "on" : "off");
    const btn = document.getElementById("motionToggle");
    const label = document.getElementById("motionLabel");
    const icon = document.getElementById("motionIcon");
    if (btn) btn.setAttribute("aria-pressed", String(motionOn));
    if (label) label.textContent = motionOn ? "Motion on" : "Motion off";
    if (icon) {
      icon.innerHTML = motionOn
        ? '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>'
        : '<path d="M7 4v16l13-8z"/>';
    }
    if (!motionOn) {
      if (swarmInstance && swarmInstance.active) swarmInstance.stop();
      document.querySelectorAll(".rv").forEach((el) => el.classList.add("vis"));
      const sk = document.getElementById("skillBars");
      if (sk) sk.classList.add("vis");
    }
  }

  // Scroll Progress, Active Nav, Scroll Reveals, Skill Bars, Countups
  function setupObservers() {
    const prog = document.getElementById("scrollProg");
    function updateProg() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) {
        prog.style.width = (scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0) + "%";
      }
    }
    window.addEventListener("scroll", updateProg, { passive: true });
    updateProg();

    // Active navigation highlight
    const navIds = ["home", "ways", "work", "lab", "about", "journey", "contact"];
    const navLinks = Array.from(document.querySelectorAll(".nav a[data-nav]"));
    if ("IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const isMatch = link.dataset.nav === id;
              link.classList.toggle("on", isMatch);
              if (isMatch) link.setAttribute("aria-current", "true");
              else link.removeAttribute("aria-current");
            });
          });
        },
        { rootMargin: "-45% 0px -48% 0px" }
      );
      navIds.forEach((id) => {
        const sec = document.getElementById(id);
        if (sec) navObserver.observe(sec);
      });

      // Scroll reveal observer
      const rvObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("vis");
              rvObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );

      function watchReveals() {
        document.querySelectorAll(".rv:not(.vis):not([data-rv-watch])").forEach((el) => {
          el.setAttribute("data-rv-watch", "1");
          rvObserver.observe(el);
        });
      }
      watchReveals();

      const mo = new MutationObserver(watchReveals);
      mo.observe(document.body, { childList: true, subtree: true });

      // Skill bar animation trigger
      const skillEl = document.getElementById("skillBars");
      if (skillEl) {
        const skObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("vis");
                skObserver.disconnect();
              }
            });
          },
          { threshold: 0.18 }
        );
        skObserver.observe(skillEl);
      }

      // Count-up stat numbers
      document.querySelectorAll(".countup").forEach((el) => {
        const target = parseInt(el.dataset.to || "0", 10);
        if (!target || !motionOn) return;
        const textNode = el.firstChild;
        if (!textNode) return;
        const cObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              cObserver.disconnect();
              let cur = 0;
              textNode.textContent = "0";
              const stepTimer = setInterval(() => {
                cur = Math.min(target, cur + 1);
                textNode.textContent = String(cur);
                if (cur >= target) clearInterval(stepTimer);
              }, 85);
            });
          },
          { threshold: 0.7 }
        );
        cObserver.observe(el);
      });
    } else {
      document.querySelectorAll(".rv").forEach((el) => el.classList.add("vis"));
      const sk = document.getElementById("skillBars");
      if (sk) sk.classList.add("vis");
    }
  }

  // Interactive Comparison Slider (#pipelineCmp)
  function setupComparisonSlider() {
    const cmp = document.getElementById("pipelineCmp");
    if (!cmp) return;
    let dragging = false;
    let userLocked = false;
    let pct = 50;

    function setPct(next) {
      pct = Math.max(4, Math.min(96, next));
      cmp.style.setProperty("--x", pct + "%");
      cmp.setAttribute("aria-valuenow", String(Math.round(pct)));
    }

    function updateFromClientX(clientX) {
      const box = cmp.getBoundingClientRect();
      if (!box.width) return;
      setPct(((clientX - box.left) / box.width) * 100);
    }

    cmp.addEventListener("pointerdown", function (ev) {
      dragging = true;
      userLocked = true;
      cmp.setPointerCapture(ev.pointerId);
      updateFromClientX(ev.clientX);
    });

    cmp.addEventListener("pointermove", function (ev) {
      if (dragging) updateFromClientX(ev.clientX);
    });

    cmp.addEventListener("pointerup", function () {
      dragging = false;
    });

    cmp.addEventListener("pointercancel", function () {
      dragging = false;
    });

    cmp.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
        ev.preventDefault();
        userLocked = true;
        setPct(pct + (ev.key === "ArrowLeft" ? -6 : 6));
      }
    });

    window.addEventListener(
      "scroll",
      function () {
        if (userLocked || !motionOn) return;
        const r = cmp.getBoundingClientRect();
        const vh = window.innerHeight;
        if (r.bottom < 0 || r.top > vh) return;
        const ratio = 1 - (r.top + r.height / 2) / vh;
        setPct(Math.max(10, Math.min(90, 50 + (ratio - 0.5) * 76)));
      },
      { passive: true }
    );
  }

  // Live Cycling Terminal Console
  function setupTerminalConsole() {
    const cmdEl = document.getElementById("termCmd");
    const outEl = document.getElementById("termOut");
    if (!cmdEl || !outEl || !DATA.terminalSlides.length) return;

    let idx = 0;
    function showSlide(i) {
      const slide = DATA.terminalSlides[i];
      cmdEl.textContent = slide.cmd;
      outEl.textContent = slide.out;
    }
    showSlide(0);

    setInterval(function () {
      if (!motionOn) return;
      idx = (idx + 1) % DATA.terminalSlides.length;
      showSlide(idx);
    }, 3400);
  }

  // Project Pointer Spotlight + Filtering + Modal
  function setupProjects() {
    const tabsEl = document.getElementById("projectTabs");
    const searchEl = document.getElementById("projectSearch");
    const gridEl = document.getElementById("projectGrid");

    if (tabsEl) {
      tabsEl.addEventListener("click", function (ev) {
        const btn = ev.target.closest("button[data-filter]");
        if (!btn) return;
        activeFilter = btn.dataset.filter || "all";
        renderProjectTabs();
        renderProjects();
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", function (ev) {
        searchQuery = ev.target.value || "";
        renderProjects();
      });
    }

    if (gridEl) {
      gridEl.addEventListener("pointermove", function (ev) {
        const card = ev.target.closest(".wcard");
        if (!card) return;
        const thumb = card.querySelector(".wthumb");
        if (!thumb) return;
        const r = thumb.getBoundingClientRect();
        thumb.style.setProperty("--mx", ev.clientX - r.left + "px");
        thumb.style.setProperty("--my", ev.clientY - r.top + "px");
      });

      gridEl.addEventListener("click", function (ev) {
        const card = ev.target.closest(".wcard[data-project-id]");
        if (!card) return;
        const proj = DATA.projects.find((p) => p.id === card.dataset.projectId);
        if (proj) openProjectModal(proj, card);
      });
    }
  }

  // Modals (Project Architecture + Printable Resume)
  function openModal(html, triggerEl) {
    const backdrop = document.getElementById("detailModal");
    const content = document.getElementById("modalContent");
    const closeBtn = document.getElementById("modalClose");
    if (!backdrop || !content) return;
    lastFocusedEl = triggerEl || document.activeElement;
    content.innerHTML = html;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const backdrop = document.getElementById("detailModal");
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openProjectModal(proj, triggerEl) {
    const flowHtml = proj.architectureFlow
      .map((step) => "<li>" + esc(step) + "</li>")
      .join("");
    const bulletsHtml = proj.bullets.map((b) => "<li>" + esc(b) + "</li>").join("");
    const chipsHtml = proj.stack.map((s) => "<span>" + esc(s) + "</span>").join("");
    const githubBtn = proj.link
      ? '<a class="btn" href="' +
        esc(proj.link) +
        '" target="_blank" rel="noopener noreferrer">View GitHub Profile <span class="arrow">↗</span></a>'
      : "";

    const html =
      '<p class="modal-kicker">' +
      esc(proj.category) +
      " · " +
      esc(proj.period) +
      "</p>" +
      '<h3 class="modal-title" id="modalTitle">' +
      esc(proj.title) +
      "</h3>" +
      '<p class="modal-summary">' +
      esc(proj.summary) +
      "</p>" +
      '<div class="modal-flow"><h4>Architecture &amp; Pipeline Flow</h4><ol>' +
      flowHtml +
      "</ol></div>" +
      '<ul class="modal-bullets">' +
      bulletsHtml +
      "</ul>" +
      '<div class="chips2">' +
      chipsHtml +
      "</div>" +
      '<div class="modal-actions">' +
      githubBtn +
      '<button type="button" class="btn ghost" id="modalPrintResume">Open Full Resume</button>' +
      "</div>";

    openModal(html, triggerEl);
    const resumeJump = document.getElementById("modalPrintResume");
    if (resumeJump) {
      resumeJump.addEventListener("click", () => openResumeModal(lastFocusedEl));
    }
  }

  function openResumeModal(triggerEl) {
    const id = DATA.identity;
    const html =
      '<p class="modal-kicker">Formatted Resume · Ready to Print / Save PDF</p>' +
      '<h3 class="modal-title" id="modalTitle">' +
      esc(id.fullName) +
      "</h3>" +
      '<p class="modal-summary"><strong>' +
      esc(id.title) +
      "</strong><br>" +
      esc(id.location) +
      " · " +
      esc(id.phone) +
      " · " +
      esc(id.email) +
      "<br>" +
      esc(id.linkedinHandle) +
      " · " +
      esc(id.githubHandle) +
      "</p>" +
      '<div class="resume-sheet">' +
      '<div class="resume-block"><h4>Professional Summary</h4><p>' +
      esc(id.summary) +
      "</p></div>" +
      '<div class="resume-block"><h4>Work Experience</h4>' +
      "<p><strong>DevOps Engineer Intern | AKHM Software Solutions Pvt. Ltd.</strong> · Bengaluru, Karnataka (Dec 2025 – May 2026)</p>" +
      "<ul>" +
      "<li>Built and maintained Jenkins CI/CD pipelines using GitHub webhooks to automate Docker image builds and application deployments to Azure Virtual Machines.</li>" +
      "<li>Configured Nginx reverse proxy and load balancing, and provisioned Azure infrastructure and virtual networking for application deployments.</li>" +
      "<li>Containerized multi-service applications with Docker and Docker Compose to standardize builds and isolate services across environments.</li>" +
      "</ul></div>" +
      '<div class="resume-block"><h4>Projects</h4>' +
      "<p><strong>School Management System | Azure 3-Tier Deployment</strong> (Jan 2026 – Mar 2026)</p>" +
      "<ul><li>Deployed a three-tier application on Microsoft Azure using Docker and configured Nginx routing for frontend and backend services.</li>" +
      "<li>Automated application builds and deployments with Jenkins and GitHub webhooks; integrated Azure Blob Storage, PostgreSQL and Redis caching.</li></ul>" +
      '<p style="margin-top:10px"><strong>Java Board Game Application | DevSecOps CI/CD</strong> (Apr 2026 – May 2026)</p>' +
      "<ul><li>Implemented a GitHub Actions CI/CD pipeline on a self-hosted runner to automate Maven builds, tests, artifact handling and Docker Hub image publishing.</li>" +
      "<li>Integrated SonarQube quality gates and SAST, Trivy vulnerability scanning and Gitleaks secret detection into the pipeline; containerized the application using Docker.</li></ul>" +
      "</div>" +
      '<div class="resume-block"><h4>Technical Skills</h4>' +
      "<p><strong>Cloud Platforms:</strong> AWS (EC2, S3, IAM, VPC, RDS); Microsoft Azure (VMs, VNet, Blob Storage)</p>" +
      "<p><strong>CI/CD &amp; Version Control:</strong> Jenkins, GitHub Actions, GitLab CI/CD, Azure DevOps, Git, GitHub</p>" +
      "<p><strong>Containers &amp; IaC:</strong> Docker, Docker Compose, Kubernetes, Terraform, Ansible</p>" +
      "<p><strong>DevSecOps:</strong> SonarQube, Trivy, Gitleaks, SAST, vulnerability scanning, secret detection</p>" +
      "<p><strong>Scripting, Systems &amp; Databases:</strong> Python, Bash, Linux administration, Nginx, PostgreSQL</p>" +
      "</div>" +
      '<div class="resume-block"><h4>Certifications &amp; Education</h4>' +
      "<ul>" +
      "<li>AWS Solutions Architect - Associate Training | upGrad</li>" +
      "<li>DevOps Engineer Internship Certificate | AKHM Software Solutions Pvt. Ltd.</li>" +
      "<li>Master of Computer Applications (MCA) | 2023 – 2025 · Sri Sai College of IT &amp; Management, JNTUA, Kadapa · GPA: 7.90/10</li>" +
      "<li>Bachelor of Science (B.Sc.) in Computer Science | 2021 – 2023 · Rani Tirumala Devi Degree College, Yogi Vemana University, Proddatur · GPA: 7.45/10</li>" +
      "</ul></div>" +
      "</div>" +
      '<div class="modal-actions">' +
      '<button type="button" class="btn" id="triggerPrintBtn">Print / Save as PDF</button>' +
      '<a class="btn ghost" href="mailto:' +
      esc(id.email) +
      '">Email Rayees <span class="arrow">↗</span></a>' +
      "</div>";

    openModal(html, triggerEl);
    const printBtn = document.getElementById("triggerPrintBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
  }

  function setupInteractions() {
    // Theme & Motion buttons
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));
    }

    const motionBtn = document.getElementById("motionToggle");
    const mobileMotionBtn = document.getElementById("mobileMotionBtn");
    if (motionBtn) motionBtn.addEventListener("click", () => applyMotion(!motionOn));
    if (mobileMotionBtn) mobileMotionBtn.addEventListener("click", () => applyMotion(!motionOn));

    // Mobile Navigation Drawer
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mNav");
    const menuIcon = document.getElementById("menuIcon");
    let menuOpen = false;

    function setMenuOpen(open) {
      menuOpen = Boolean(open);
      if (!mobileNav || !menuToggle) return;
      mobileNav.classList.toggle("open", menuOpen);
      mobileNav.setAttribute("aria-hidden", String(!menuOpen));
      menuToggle.setAttribute("aria-expanded", String(menuOpen));
      menuToggle.setAttribute("aria-label", menuOpen ? "Close menu" : "Open menu");
      document.body.style.overflow = menuOpen ? "hidden" : "";
      mobileNav.querySelectorAll("a, button").forEach((el) => {
        el.tabIndex = menuOpen ? 0 : -1;
      });
      if (menuIcon) {
        menuIcon.innerHTML = menuOpen
          ? '<path d="M6 6l12 12M18 6 6 18"/>'
          : '<path d="M3 7h18M3 17h18"/>';
      }
      if (!menuOpen) menuToggle.focus();
    }

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener("click", () => setMenuOpen(!menuOpen));
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
      });
    }

    // Marquee controls
    const marqEl = document.getElementById("toolsMarquee");
    const marqToggle = document.getElementById("marqueeToggle");
    const marqIcon = document.getElementById("marqueeIcon");
    const drawer = document.getElementById("allToolsDrawer");
    const drawerBtn = document.getElementById("toggleAllToolsBtn");

    if (marqToggle && marqEl) {
      marqToggle.addEventListener("click", function () {
        marqueePaused = !marqueePaused;
        marqEl.classList.toggle("paused", marqueePaused);
        marqToggle.setAttribute("aria-label", marqueePaused ? "Play marquee" : "Pause marquee");
        if (marqIcon) {
          marqIcon.innerHTML = marqueePaused
            ? '<path d="M7 4v16l13-8z"/>'
            : '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>';
        }
      });
    }

    if (drawerBtn && drawer) {
      drawerBtn.addEventListener("click", function () {
        allToolsOpen = !allToolsOpen;
        drawer.classList.toggle("open", allToolsOpen);
        drawerBtn.innerHTML =
          (allToolsOpen ? "Hide (" : "See all (") +
          '<span id="toolsCount">' +
          DATA.marqueeTools.length +
          "</span>) " +
          (allToolsOpen ? "−" : "+");
      });
    }

    // Experience accordion
    const expRoot = document.getElementById("experienceAccordion");
    if (expRoot) {
      expRoot.addEventListener("click", function (ev) {
        const btn = ev.target.closest(".ji button");
        if (!btn) return;
        const item = btn.closest(".ji");
        if (!item) return;
        const idx = Number(item.dataset.expIndex);
        openExperienceIndex = openExperienceIndex === idx ? -1 : idx;
        expRoot.querySelectorAll(".ji").forEach((row) => {
          const rowIdx = Number(row.dataset.expIndex);
          const open = rowIdx === openExperienceIndex;
          row.classList.toggle("open", open);
          const rowBtn = row.querySelector("button");
          if (rowBtn) rowBtn.setAttribute("aria-expanded", String(open));
        });
      });
    }

    // Recruiter & JD Matcher accordions
    ["accBrief", "accJd"].forEach((id) => {
      const acc = document.getElementById(id);
      if (!acc) return;
      const btn = acc.querySelector(":scope > button");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const open = !acc.classList.contains("open");
        acc.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
      });
    });

    const jdBtn = document.getElementById("jdAnalyzeBtn");
    const jdInput = document.getElementById("jdInput");
    const jdScore = document.getElementById("jdScore");
    const jdResult = document.getElementById("jdResult");

    if (jdBtn && jdInput && jdScore && jdResult) {
      jdBtn.addEventListener("click", function () {
        const res = UTILS.matchJobDescription(jdInput.value);
        jdScore.textContent = res.score;
        if (res.message) {
          jdResult.textContent = res.message;
        } else {
          const preview = res.matches.slice(0, 12).map(esc).join(", ");
          const suffix = res.matches.length > 12 ? " …" : "";
          jdResult.innerHTML =
            "<strong>" +
            res.matches.length +
            " skill match" +
            (res.matches.length > 1 ? "es" : "") +
            "</strong>: <em>" +
            preview +
            suffix +
            "</em>";
        }
      });
    }

    // Resume modal triggers
    ["heroResumeBtn", "journeyResumeBtn", "contactResumeCard", "briefResumeBtn", "mobileResumeBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("click", function () {
          if (menuOpen) setMenuOpen(false);
          openResumeModal(el);
        });
      }
    });

    const backdrop = document.getElementById("detailModal");
    const closeBtn = document.getElementById("modalClose");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", function (ev) {
        if (ev.target === backdrop) closeModal();
      });
    }

    window.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        if (backdrop && backdrop.classList.contains("open")) {
          closeModal();
        } else if (menuOpen) {
          setMenuOpen(false);
        }
      }
    });

    // Builder Swarm wiring
    const swarm =
      window.DevOpsSwarm &&
      window.DevOpsSwarm.create({
        logo: "[data-logo]",
        finaleDelay: 0,
        onComplete: function () {
          document.querySelectorAll(".rv").forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < window.innerHeight * 0.95) el.classList.add("vis");
          });
        }
      });
    swarmInstance = swarm;

    const swarmBtn = document.getElementById("swarmTrigger");
    const mobileSwarmBtn = document.getElementById("mobileSwarmBtn");
    if (swarmBtn && swarm) swarmBtn.addEventListener("click", () => swarm.start());
    if (mobileSwarmBtn && swarm) {
      mobileSwarmBtn.addEventListener("click", () => {
        setMenuOpen(false);
        setTimeout(() => swarm.start(), 320);
      });
    }

    // Auto-run Swarm once per desktop session when motion is enabled
    if (swarm && motionOn) {
      const isDesktopFine =
        typeof matchMedia !== "undefined" &&
        matchMedia("(pointer: fine)").matches &&
        window.innerWidth >= 900;
      let alreadySeen = false;
      try {
        alreadySeen = sessionStorage.getItem(DATA.storageKey + "-swarm-seen") === "1";
      } catch (_err) {
        alreadySeen = false;
      }
      if (isDesktopFine && !alreadySeen) {
        try {
          sessionStorage.setItem(DATA.storageKey + "-swarm-seen", "1");
        } catch (_err) {
          // Ignore sessionStorage restriction
        }
        setTimeout(() => swarm.start(), 260);
      }
    }
  }

  function init() {
    const yearEl = document.getElementById("yearNow");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    applyTheme(theme);
    applyMotion(motionOn);

    renderWays();
    renderProjectTabs();
    renderProjects();
    renderToolsMarquee();
    renderLabSections();
    renderAboutSection();
    renderJourneySection();
    renderContactSection();

    setupObservers();
    setupComparisonSlider();
    setupTerminalConsole();
    setupProjects();
    setupInteractions();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
