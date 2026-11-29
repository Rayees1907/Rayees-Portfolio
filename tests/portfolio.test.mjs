import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(import.meta.dirname, "..");

const { RESUME_DATA, matchJobDescription, filterProjects } = require(path.join(ROOT, "js/data.js"));

const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const stylesCss = fs.readFileSync(path.join(ROOT, "css/styles.css"), "utf8");
const swarmCss = fs.readFileSync(path.join(ROOT, "css/swarm.css"), "utf8");
const dataJs = fs.readFileSync(path.join(ROOT, "js/data.js"), "utf8");
const swarmJs = fs.readFileSync(path.join(ROOT, "js/swarm.js"), "utf8");
const appJs = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");

test("resume identity and credentials match PDF resume accurately", () => {
  assert.equal(RESUME_DATA.identity.fullName, "Syed Mohammad Rayees");
  assert.equal(RESUME_DATA.identity.email, "syedrayees1907@gmail.com");
  assert.equal(RESUME_DATA.identity.phone, "+91 9640728610");
  assert.match(RESUME_DATA.identity.location, /Hubli, Karnataka, India/);
  assert.match(RESUME_DATA.identity.linkedin, /linkedin\.com\/in\/rayees-devops/);
  assert.match(RESUME_DATA.identity.github, /github\.com\/Rayees1907/);

  const serialized = JSON.stringify(RESUME_DATA);
  for (const requiredToken of [
    "AKHM Software Solutions Pvt. Ltd.",
    "Dec 2025",
    "May 2026",
    "School Management System",
    "Java Board Game Application",
    "AWS Solutions Architect - Associate Training",
    "upGrad",
    "Master of Computer Applications (MCA)",
    "7.90/10",
    "Bachelor of Science (B.Sc.) in Computer Science",
    "7.45/10",
    "EC2",
    "S3",
    "IAM",
    "VPC",
    "RDS",
    "SonarQube",
    "Trivy",
    "Gitleaks",
    "Terraform",
    "Ansible",
    "Kubernetes",
    "PostgreSQL",
    "Redis",
    "Nginx"
  ]) {
    assert.ok(serialized.includes(requiredToken), `Missing resume detail: ${requiredToken}`);
  }
});

test("no reference-creator placeholders remain in project files", () => {
  const combined = [indexHtml, stylesCss, swarmCss, dataJs, swarmJs, appJs].join("\n");
  for (const forbidden of ["Atif Afzal", "atifsportfolio", "SystemVerilog", "Silicon Design Verification", "BITS Pilani"]) {
    assert.equal(combined.includes(forbidden), false, `Found forbidden reference text: ${forbidden}`);
  }
});

test("filterProjects filters by group and search query accurately", () => {
  const all = filterProjects(RESUME_DATA.projects, "all", "");
  assert.equal(all.length, RESUME_DATA.projects.length);

  const devsecops = filterProjects(RESUME_DATA.projects, "devsecops", "");
  assert.equal(devsecops.length, 1);
  assert.equal(devsecops[0].id, "java-board-game-devsecops");

  const trivyHits = filterProjects(RESUME_DATA.projects, "all", "trivy");
  assert.equal(trivyHits.length, 1);
  assert.equal(trivyHits[0].id, "java-board-game-devsecops");

  const azureHits = filterProjects(RESUME_DATA.projects, "all", "azure");
  assert.ok(azureHits.length >= 3);

  const emptyHits = filterProjects(RESUME_DATA.projects, "all", "zzznonexistentstack");
  assert.equal(emptyHits.length, 0);
});

test("matchJobDescription scores empty, DevOps, and unrelated inputs correctly", () => {
  const empty = matchJobDescription("   ");
  assert.equal(empty.score, "--");
  assert.equal(empty.matches.length, 0);

  const devopsJd =
    "Looking for a DevOps Engineer skilled in AWS (EC2, S3, VPC), Microsoft Azure, Jenkins, GitHub Actions, Docker, Kubernetes, Terraform, SonarQube, Trivy, Gitleaks, Nginx, Linux, and PostgreSQL.";
  const matchRes = matchJobDescription(devopsJd);
  assert.ok(matchRes.matches.includes("aws"));
  assert.ok(matchRes.matches.includes("jenkins"));
  assert.ok(matchRes.matches.includes("trivy"));
  assert.ok(matchRes.matches.includes("gitleaks"));
  assert.ok(matchRes.matches.includes("terraform"));
  assert.ok(parseInt(matchRes.score, 10) >= 60);

  const unrelated = matchJobDescription("Seeking a pastry chef for bakery operations.");
  assert.equal(unrelated.score, "0%");
  assert.equal(unrelated.matches.length, 0);
});

test("all static DOM IDs referenced by app.js exist in index.html", () => {
  const dynamicIds = new Set(["modalPrintResume", "triggerPrintBtn"]);
  const idMatches = [...appJs.matchAll(/getElementById\("([^"]+)"\)/g)].map((m) => m[1]);
  assert.ok(idMatches.length > 15);
  for (const id of idMatches) {
    if (dynamicIds.has(id)) continue;
    assert.ok(
      indexHtml.includes(`id="${id}"`),
      `Missing id="${id}" in index.html referenced by js/app.js`
    );
  }
});

test("stylesheets include dynamic clamp scaling, responsive breakpoints, reduced-motion, and print styles", () => {
  assert.ok(stylesCss.includes("clamp("));
  assert.ok(stylesCss.includes("100svh"));
  assert.ok(stylesCss.includes("@media (max-width: 1020px)"));
  assert.ok(stylesCss.includes("@media (max-width: 720px)"));
  assert.ok(stylesCss.includes("@media (max-width: 440px)"));
  assert.ok(stylesCss.includes("@media (prefers-reduced-motion: reduce)"));
  assert.ok(stylesCss.includes("@media print"));
  assert.ok(swarmCss.includes(".sw-hud"));
  assert.ok(swarmCss.includes("@media (max-width: 560px)"));
});

test("DOM runtime initialization and interactions run without exceptions", () => {
  function makeClassList() {
    const set = new Set();
    return {
      add: (...cls) => cls.forEach((c) => set.add(c)),
      remove: (...cls) => cls.forEach((c) => set.delete(c)),
      toggle: (c, force) => {
        if (force === undefined) {
          if (set.has(c)) {
            set.delete(c);
            return false;
          }
          set.add(c);
          return true;
        }
        if (force) set.add(c);
        else set.delete(c);
        return Boolean(force);
      },
      contains: (c) => set.has(c)
    };
  }

  const elementsById = new Map();
  function createMockEl(tag = "div", id = "") {
    const listeners = {};
    const attrs = {};
    const el = {
      tagName: tag.toUpperCase(),
      id,
      innerHTML: "",
      textContent: "",
      value: "",
      dataset: {},
      children: [],
      parentElement: null,
      firstChild: { textContent: "6" },
      style: { setProperty: () => {} },
      classList: makeClassList(),
      setAttribute: (k, v) => {
        attrs[k] = String(v);
      },
      getAttribute: (k) => attrs[k] ?? null,
      removeAttribute: (k) => {
        delete attrs[k];
      },
      addEventListener: (evt, fn) => {
        (listeners[evt] = listeners[evt] || []).push(fn);
      },
      removeEventListener: () => {},
      dispatchEvent: (ev) => {
        (listeners[ev.type] || []).forEach((fn) => fn(ev));
      },
      appendChild: (child) => {
        child.parentElement = el;
        el.children.push(child);
        return child;
      },
      remove: () => {},
      focus: () => {},
      closest: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      getClientRects: () => [{ width: 100, height: 40 }],
      getBoundingClientRect: () => ({ left: 10, top: 10, right: 110, bottom: 50, width: 100, height: 40 })
    };
    if (id) elementsById.set(id, el);
    return el;
  }

  for (const m of indexHtml.matchAll(/id="([^"]+)"/g)) {
    createMockEl("div", m[1]);
  }
  const docListeners = {};
  const winListeners = {};
  const docEl = createMockEl("html");
  const bodyEl = createMockEl("body");
  const mockStorage = new Map();

  const scheduledTimers = [];
  const sandbox = {
    console,
    Math,
    Date,
    RegExp,
    Set,
    Map,
    Array,
    Object,
    String,
    Number,
    Boolean,
    Promise,
    JSON,
    parseInt,
    parseFloat,
    setTimeout: (fn) => {
      scheduledTimers.push(fn);
      return scheduledTimers.length;
    },
    clearTimeout: () => {},
    setInterval: () => 1,
    clearInterval: () => {},
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    performance: { now: () => 1000 },
    innerWidth: 1440,
    innerHeight: 900,
    scrollY: 0,
    scrollTo: () => {},
    scrollBy: () => {},
    print: () => {},
    getComputedStyle: () => ({ borderRadius: "0px", fontSize: "16px" }),
    matchMedia: (q) => ({ matches: q.includes("pointer: fine") }),
    localStorage: {
      getItem: (k) => mockStorage.get(k) ?? null,
      setItem: (k, v) => mockStorage.set(k, String(v))
    },
    sessionStorage: {
      getItem: (k) => mockStorage.get("sess:" + k) ?? null,
      setItem: (k, v) => mockStorage.set("sess:" + k, String(v))
    },
    document: {
      readyState: "complete",
      documentElement: Object.assign(docEl, { scrollHeight: 3000 }),
      body: bodyEl,
      activeElement: bodyEl,
      getElementById: (id) => elementsById.get(id) || null,
      querySelector: () => createMockEl("a"),
      querySelectorAll: () => [],
      createElement: (tag) => createMockEl(tag),
      createElementNS: (_ns, tag) => createMockEl(tag),
      createRange: () => ({ selectNodeContents: () => {}, getClientRects: () => [] }),
      addEventListener: (evt, fn) => {
        (docListeners[evt] = docListeners[evt] || []).push(fn);
      }
    },
    addEventListener: (evt, fn) => {
      (winListeners[evt] = winListeners[evt] || []).push(fn);
    },
    removeEventListener: () => {}
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  vm.createContext(sandbox);
  vm.runInContext(dataJs, sandbox);
  vm.runInContext(swarmJs, sandbox);
  vm.runInContext(appJs, sandbox);

  // Verify dynamic sections populated into DOM
  assert.ok(elementsById.get("waysGrid").innerHTML.includes("CI/CD &amp; Cloud"));
  assert.ok(elementsById.get("projectGrid").innerHTML.includes("School Management System"));
  assert.ok(elementsById.get("projectGrid").innerHTML.includes("Java Board Game Application"));
  assert.ok(elementsById.get("educationList").innerHTML.includes("Master of Computer Applications"));
  assert.ok(elementsById.get("experienceAccordion").innerHTML.includes("AKHM Software Solutions"));
  assert.ok(elementsById.get("certGrid").innerHTML.includes("AWS Solutions Architect"));
  assert.ok(elementsById.get("contactList").innerHTML.includes("syedrayees1907@gmail.com"));
  assert.equal(elementsById.get("toolsCount").textContent, String(RESUME_DATA.marqueeTools.length));

  // Verify simplified headings exist cleanly in HTML
  for (const simpleHeading of [">Projects<", ">Experience<", ">Certifications<", ">Contact<", ">Skills<"]) {
    assert.ok(indexHtml.includes(simpleHeading), `Expected simple heading ${simpleHeading} in index.html`);
  }

  // Verify JD analysis click updates score & result
  const jdInput = elementsById.get("jdInput");
  const jdBtn = elementsById.get("jdAnalyzeBtn");
  jdInput.value = "AWS, Azure, Jenkins, Docker, Kubernetes, Terraform, SonarQube, Trivy, Gitleaks, Nginx";
  jdBtn.dispatchEvent({ type: "click" });
  assert.notEqual(elementsById.get("jdScore").textContent, "--");
  assert.ok(elementsById.get("jdResult").innerHTML.includes("skill match"));

  // Verify theme toggle flips data-theme cleanly
  const themeBtn = elementsById.get("themeToggle");
  themeBtn.dispatchEvent({ type: "click" });
  assert.equal(docEl.getAttribute("data-theme"), "light");
  themeBtn.dispatchEvent({ type: "click" });
  assert.equal(docEl.getAttribute("data-theme"), "dark");

  // Verify resume modal opens and closes cleanly
  elementsById.get("heroResumeBtn").dispatchEvent({ type: "click" });
  assert.ok(elementsById.get("detailModal").classList.contains("open"));
  assert.ok(elementsById.get("modalContent").innerHTML.includes("Syed Mohammad Rayees"));
  elementsById.get("modalClose").dispatchEvent({ type: "click" });
  assert.equal(elementsById.get("detailModal").classList.contains("open"), false);
});

test("Swarm auto-starts on mobile viewports as well as desktop", () => {
  function runWithViewport(width, pointerMatches) {
    const els = new Map();
    const mk = (tag = "div", id = "") => {
      const listeners = {};
      const el = {
        tagName: tag.toUpperCase(),
        id,
        innerHTML: "",
        textContent: "",
        value: "",
        dataset: {},
        children: [],
        style: { setProperty: () => {} },
        classList: { add: () => {}, remove: () => {}, toggle: () => {}, contains: () => false },
        setAttribute: () => {},
        getAttribute: () => null,
        removeAttribute: () => {},
        addEventListener: (e, fn) => ((listeners[e] = listeners[e] || []).push(fn)),
        removeEventListener: () => {},
        appendChild: (c) => (el.children.push(c), c),
        remove: () => {},
        focus: () => {},
        closest: () => null,
        querySelector: () => mk("span"),
        querySelectorAll: () => [],
        getClientRects: () => [{ width: 80, height: 30 }],
        getBoundingClientRect: () => ({ left: 10, top: 10, right: 90, bottom: 40, width: 80, height: 30 })
      };
      if (id) els.set(id, el);
      return el;
    };
    for (const m of indexHtml.matchAll(/id="([^"]+)"/g)) mk("div", m[1]);
    const timers = [];
    const sess = new Map();
    const sbox = {
      console, Math, Date, RegExp, Set, Map, Array, Object, String, Number, Boolean, Promise, JSON, parseInt, parseFloat,
      setTimeout: (fn) => (timers.push(fn), timers.length),
      clearTimeout: () => {},
      setInterval: () => 1,
      clearInterval: () => {},
      requestAnimationFrame: () => 1,
      cancelAnimationFrame: () => {},
      performance: { now: () => 1000 },
      innerWidth: width,
      innerHeight: 844,
      scrollY: 0,
      scrollTo: () => {},
      scrollBy: () => {},
      getComputedStyle: () => ({ borderRadius: "0px", fontSize: "16px" }),
      matchMedia: (q) => ({ matches: q.includes("pointer: fine") ? pointerMatches : false }),
      localStorage: { getItem: () => null, setItem: () => {} },
      sessionStorage: {
        getItem: (k) => sess.get(k) ?? null,
        setItem: (k, v) => sess.set(k, String(v))
      },
      document: {
        readyState: "complete",
        documentElement: Object.assign(mk("html"), { scrollHeight: 3000 }),
        body: mk("body"),
        activeElement: mk("body"),
        getElementById: (id) => els.get(id) || null,
        querySelector: () => mk("a"),
        querySelectorAll: () => [],
        createElement: (t) => mk(t),
        createElementNS: (_n, t) => mk(t),
        createRange: () => ({ selectNodeContents: () => {}, getClientRects: () => [] }),
        addEventListener: () => {}
      },
      addEventListener: () => {},
      removeEventListener: () => {}
    };
    sbox.window = sbox;
    sbox.globalThis = sbox;
    vm.createContext(sbox);
    vm.runInContext(dataJs, sbox);
    vm.runInContext(swarmJs, sbox);
    vm.runInContext(appJs, sbox);
    return { timers, sess };
  }

  const mobileRun = runWithViewport(390, false);
  assert.equal(mobileRun.sess.get("rayees-portfolio-swarm-seen"), "1");
  assert.ok(mobileRun.timers.length >= 1, "Expected Swarm start timer scheduled on mobile");

  const desktopRun = runWithViewport(1440, true);
  assert.equal(desktopRun.sess.get("rayees-portfolio-swarm-seen"), "1");
  assert.ok(desktopRun.timers.length >= 1, "Expected Swarm start timer scheduled on desktop");
});
