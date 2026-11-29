(function (global) {
  "use strict";

  const AGENT_NAMES = [
    "JENKINS_BOT",
    "DOCKER_AGENT",
    "TERRAFORM",
    "K8S_SCHED",
    "TRIVY_SCAN",
    "SONAR_GATE",
    "NGINX_PROXY",
    "ANSIBLE_BOT",
    "GITLEAKS",
    "AZURE_VM",
    "AWS_VPC",
    "POSTGRES_DB"
  ];

  const AGENT_COLORS = [
    "#e5323e",
    "#f2efe9",
    "#ff8a5c",
    "#ffd166",
    "#7cc6ff",
    "#9b8cff",
    "#5fe39a",
    "#ff6b9a"
  ];

  const LIGHT_INK_COLORS = new Set(["#f2efe9", "#ffd166", "#5fe39a", "#7cc6ff"]);
  const CHIME_NOTES = [329.63, 369.99, 415.3, 493.88, 554.37, 659.25, 739.99, 830.61];

  const CURSOR_SVGS =
    '<svg class="m m-arrow" width="20" height="24" viewBox="0 0 20 24"><path d="M2 2v18l5-4.8 3.4 7.6 3.1-1.4-3.3-7.4H17z" fill="var(--c)" stroke="#0b0b0b" stroke-width="1.4" stroke-linejoin="round"/></svg>' +
    '<svg class="m m-cross" width="22" height="22" viewBox="0 0 22 22"><path d="M11 1v20M1 11h20" stroke="#0b0b0b" stroke-width="3.4"/><path d="M11 1v20M1 11h20" stroke="var(--c)" stroke-width="1.5"/></svg>' +
    '<svg class="m m-ibeam" width="12" height="24" viewBox="0 0 12 24"><path d="M2 2h8M2 22h8M6 2v20" stroke="#0b0b0b" stroke-width="3.6" stroke-linecap="round"/><path d="M2 2h8M2 22h8M6 2v20" stroke="var(--c)" stroke-width="1.7" stroke-linecap="round"/></svg>' +
    '<svg class="m m-pen" width="22" height="24" viewBox="0 0 22 24"><path d="M3 21 5 12l8-9 6 6-9 8z" fill="var(--c)" stroke="#0b0b0b" stroke-width="1.4" stroke-linejoin="round"/><circle cx="8.5" cy="14.5" r="1.6" fill="#0b0b0b"/></svg>';

  function createDevOpsSwarm(options) {
    const opts = options || {};
    const logoSelector = opts.logo || "[data-logo]";
    const finaleDelay = Number(opts.finaleDelay || 0);
    const onComplete = typeof opts.onComplete === "function" ? opts.onComplete : function () {};

    let rootOverlay = null;
    let hudEl = null;
    let hintEl = null;
    let active = false;
    let runId = 0;
    let targets = [];
    let agents = [];
    let speed = 2;
    let soundOn = false;
    let autoScroll = true;
    let doneCount = 0;
    let totalCount = 0;
    let pointerPos = null;
    let rafId = 0;
    let lastCheck = 0;
    let hasVisibleWaiting = false;
    let audioCtx = null;
    let scrollHistory = { y: 0, t: 0 };
    let guides = [];
    let nextScrollAt = 0;
    let allDone = false;
    let phase = "build";
    let restEndAt = 0;
    let bottomReachedAt = 0;
    const listeners = [];

    function listen(target, evt, fn, passiveOpts) {
      target.addEventListener(evt, fn, passiveOpts);
      listeners.push(function () {
        target.removeEventListener(evt, fn, passiveOpts);
      });
    }

    const waitMs = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const rect = (el) => el.getBoundingClientRect();
    const scaled = (ms) => ms / speed;
    const isCurrent = (id) => active && id === runId;

    function addOverlayNode(cls, parent) {
      const el = document.createElement("div");
      el.className = cls;
      (parent || rootOverlay).appendChild(el);
      return el;
    }

    function tween(ms, onFrame, id) {
      return new Promise((resolve) => {
        const start = performance.now();
        function step(now) {
          if (!isCurrent(id)) return resolve(false);
          const p = Math.min(1, (now - start) / Math.max(1, ms));
          onFrame(p);
          if (p < 1) {
            requestAnimationFrame(step);
          } else {
            resolve(true);
          }
        }
        step(start);
      });
    }

    function getAudioContext() {
      if (!audioCtx) {
        try {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) audioCtx = new Ctx();
        } catch (_err) {
          audioCtx = null;
        }
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    }

    let lastKeyTick = 0;
    function playSound(kind, xPos, idx) {
      if (!soundOn) return;
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const gain = ctx.createGain();
      if (ctx.createStereoPanner) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = Math.max(-1, Math.min(1, (xPos / Math.max(1, window.innerWidth)) * 2 - 1));
        gain.connect(pan);
        pan.connect(ctx.destination);
      } else {
        gain.connect(ctx.destination);
      }

      if (kind === "key") {
        if (performance.now() - lastKeyTick < 40) return;
        lastKeyTick = performance.now();
        const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.02), ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
        }
        const src = ctx.createBufferSource();
        const filter = ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.value = 2400 + Math.random() * 1100;
        src.buffer = buf;
        src.connect(filter);
        filter.connect(gain);
        gain.gain.value = 0.04;
        src.start(now);
      } else {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.value = CHIME_NOTES[idx % CHIME_NOTES.length] * (kind === "media" ? 0.5 : 1);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.48);
      }
    }

    function spawnAgent(idx, startX, startY) {
      const node = addOverlayNode("sw-ag");
      const color = AGENT_COLORS[idx % AGENT_COLORS.length];
      const inkColor = LIGHT_INK_COLORS.has(color) ? "#0b0b0b" : "#fff";
      node.style.setProperty("--c", color);
      node.style.setProperty("--ct", inkColor);
      node.dataset.m = "arrow";
      node.innerHTML =
        CURSOR_SVGS +
        '<span class="sw-alt">⌥</span><span class="sw-tag"><b></b><em></em></span>';
      node.querySelector("b").textContent = AGENT_NAMES[idx % AGENT_NAMES.length];

      const agent = {
        i: idx,
        el: node,
        c: color,
        ct: inkColor,
        x: startX,
        y: startY,
        busy: false,
        wx: startX,
        wy: startY,
        wt: 0,
        flipped: false,
        sayEl: node.querySelector("em")
      };

      agent.set = function (nx, ny) {
        agent.x = nx;
        agent.y = ny;
        node.style.transform = "translate3d(" + nx + "px," + ny + "px,0)";
        const shouldFlip = nx > window.innerWidth - 170;
        if (shouldFlip !== agent.flipped) {
          agent.flipped = shouldFlip;
          node.classList.toggle("flip", shouldFlip);
        }
      };

      agent.mode = function (m) {
        node.dataset.m = m;
      };

      agent.say = function (txt) {
        agent.sayEl.textContent = txt ? " · " + txt : "";
      };

      agent.press = function () {
        node.classList.add("press");
        setTimeout(() => node.classList.remove("press"), 140);
        if (!rootOverlay) return;
        const ripple = addOverlayNode("sw-rip");
        ripple.style.cssText = "left:" + agent.x + "px;top:" + agent.y + "px;--c:" + color;
        setTimeout(() => ripple.remove(), 580);
      };

      agent.set(startX, startY);
      agents.push(agent);
      return agent;
    }

    function moveAgentTo(agent, getDest, id, customDuration) {
      const sx = agent.x;
      const sy = agent.y;
      const initialDest = getDest();
      const dist = Math.hypot(initialDest.x - sx, initialDest.y - sy);
      const dur = customDuration || scaled(Math.min(760, Math.max(200, dist * 0.65)));
      const arc = (Math.random() - 0.5) * 0.28;

      return tween(
        dur,
        function (t) {
          const k = easeInOutCubic(t);
          const d = getDest();
          const dx = d.x - sx;
          const dy = d.y - sy;
          const bend = Math.sin(Math.PI * k) * arc;
          agent.set(sx + dx * k - dy * bend, sy + dy * k + dx * bend);
        },
        id
      );
    }

    function collectTargets() {
      const nodes = Array.from(document.querySelectorAll("[data-sw]")).filter(
        (el) => el.getClientRects().length > 0 && !el.closest("#sw")
      );
      const byEl = new Map();
      targets = [];

      nodes.forEach((el) => {
        const entry = {
          el: el,
          kind: el.dataset.sw,
          state: "wait",
          parent: null,
          master: null,
          kids: [],
          inherit: false,
          guide: el.hasAttribute("data-sw-guide")
        };
        byEl.set(el, entry);
        targets.push(entry);
      });

      targets.forEach((entry) => {
        for (let p = entry.el.parentElement; p; p = p.parentElement) {
          if (byEl.has(p)) {
            entry.parent = byEl.get(p);
            entry.parent.kids.push(entry);
            break;
          }
        }
      });

      const dupGroups = {};
      targets.forEach((entry) => {
        const g = entry.el.dataset.swDup;
        if (g) (dupGroups[g] = dupGroups[g] || []).push(entry);
      });
      Object.values(dupGroups).forEach((group) => {
        group.slice(1).forEach((entry) => {
          entry.kind = "dup";
          entry.master = group[0];
        });
      });

      targets.forEach((entry) => {
        for (let p = entry.parent; p; p = p.parent) {
          if (p.kind === "dup") {
            entry.inherit = true;
            break;
          }
        }
      });

      totalCount = targets.length;
      doneCount = 0;
    }

    function isInViewport(boxRect) {
      return (
        boxRect.width > 0 &&
        boxRect.bottom > 0 &&
        boxRect.top < window.innerHeight * 0.94 &&
        boxRect.right > 0 &&
        boxRect.left < window.innerWidth
      );
    }

    function revealTarget(entry, fadeMode) {
      if (entry.state === "done") return;
      entry.state = "done";
      doneCount++;
      const el = entry.el;
      el.style.clipPath = "";
      if (fadeMode) {
        el.classList.add("sw-show");
        el.classList.remove("sw-h");
        setTimeout(() => el.classList.remove("sw-show"), 420);
      } else {
        el.classList.remove("sw-h", "sw-fade");
      }
      if (entry.kind === "dup" || fadeMode === "tree") {
        entry.kids.forEach((kid) => revealTree(kid, Boolean(fadeMode)));
      }
      syncHud();
    }

    function revealTree(entry, fadeMode) {
      revealTarget(entry, fadeMode);
      entry.kids.forEach((kid) => revealTree(kid, fadeMode));
    }

    function canClaim(entry) {
      if (entry.state !== "wait" || entry.inherit) return false;
      if (entry.parent && entry.parent.state !== "done") return false;
      if (entry.master && entry.master.state !== "done") return false;
      return isInViewport(rect(entry.el));
    }

    function claimNextTarget(agent) {
      let best = null;
      let bestScore = Infinity;
      for (const entry of targets) {
        if (!canClaim(entry)) continue;
        const r = rect(entry.el);
        const score = r.top * 1.2 + Math.hypot(r.left - agent.x, r.top - agent.y) * 0.35 + (entry.kind === "text" ? 0 : -30);
        if (score < bestScore) {
          bestScore = score;
          best = entry;
        }
      }
      if (best) best.state = "claimed";
      return best;
    }

    function getTextLineBoxes(el) {
      const box = rect(el);
      const range = document.createRange();
      range.selectNodeContents(el);
      const rects = Array.from(range.getClientRects()).filter((r) => r.width > 1 && r.height > 1);
      const lines = [];
      rects.forEach((r) => {
        const cy = (r.top + r.bottom) / 2;
        let line = lines.find((item) => Math.abs(item.cy - cy) < Math.max(4, r.height * 0.3));
        if (!line) {
          line = { cy: cy, t: r.top, b: r.bottom, l: r.left, r: r.right };
          lines.push(line);
        }
        line.t = Math.min(line.t, r.top);
        line.b = Math.max(line.b, r.bottom);
        line.l = Math.min(line.l, r.left);
        line.r = Math.max(line.r, r.right);
      });
      return lines
        .sort((a, b) => a.t - b.t)
        .map((line) => ({
          t: line.t - box.top,
          b: line.b - box.top,
          l: line.l - box.left,
          r: line.r - box.left
        }));
    }

    async function drawGuideLine(agent, el, id) {
      const leftPx = Math.round(rect(el).left);
      if (guides.some((g) => Math.abs(g.x - leftPx) < 3)) return;
      const reached = await moveAgentTo(
        agent,
        () => ({ x: 9, y: Math.max(40, rect(el).top) }),
        id
      );
      if (!reached || !isCurrent(id) || !rootOverlay) return;
      agent.press();
      agent.mode("arrow");
      const guide = addOverlayNode("sw-guide");
      const label = document.createElement("b");
      guide.appendChild(label);
      guides.push({ x: leftPx, node: guide });
      if (guides.length > 5) guides.shift().node.remove();

      await tween(
        scaled(460),
        function (t) {
          const x = 9 + (leftPx - 9) * easeInOutCubic(t);
          guide.style.left = x + "px";
          label.textContent = Math.round(x) + "px";
          agent.set(x, agent.y);
        },
        id
      );
    }

    const handlers = {
      async box(agent, entry, id) {
        const el = entry.el;
        const ok = await moveAgentTo(
          agent,
          () => {
            const r = rect(el);
            return { x: r.left, y: r.top };
          },
          id
        );
        if (!ok || !isCurrent(id) || !rootOverlay) return;
        agent.mode("cross");
        agent.press();
        playSound("note", agent.x, agent.i);

        const ph = addOverlayNode("sw-ph");
        ph.style.setProperty("--c", agent.c);
        ph.innerHTML = "<i></i><i></i><i></i><i></i>";
        ph.style.borderRadius = getComputedStyle(el).borderRadius;

        const dim = addOverlayNode("sw-wh");
        dim.style.setProperty("--c", agent.c);
        dim.style.setProperty("--ct", agent.ct);

        const initial = rect(el);
        const dur = scaled(Math.min(880, Math.max(360, (initial.width + initial.height) * 0.65)));
        await tween(
          dur,
          function (t) {
            const k = easeInOutCubic(t);
            const r = rect(el);
            const w = Math.max(1, r.width * k);
            const h = Math.max(1, r.height * k);
            agent.set(r.left + w, r.top + h);
            ph.style.transform = "translate(" + r.left + "px," + r.top + "px)";
            ph.style.width = w + "px";
            ph.style.height = h + "px";
            dim.textContent = Math.round(w) + " × " + Math.round(h);
            const dimX = Math.min(window.innerWidth - 94, Math.max(8, r.left + w + 8));
            const dimY = Math.min(window.innerHeight - 54, Math.max(22, r.top + h + 8));
            dim.style.transform = "translate(" + dimX + "px," + dimY + "px)";
          },
          id
        );

        ph.classList.add("set");
        agent.mode("arrow");
        await waitMs(scaled(100));
        if (!isCurrent(id)) return;
        revealTarget(entry, true);
        dim.remove();
        const fin = rect(el);
        ph.style.transform = "translate(" + fin.left + "px," + fin.top + "px)";
        setTimeout(() => {
          ph.classList.add("out");
          setTimeout(() => ph.remove(), 420);
        }, scaled(220));
      },

      async text(agent, entry, id) {
        const el = entry.el;
        const lines = getTextLineBoxes(el);
        if (!lines.length) {
          revealTarget(entry, true);
          return;
        }
        if (entry.guide) await drawGuideLine(agent, el, id);
        if (!isCurrent(id)) return;

        const reached = await moveAgentTo(
          agent,
          () => {
            const r = rect(el);
            return { x: r.left + lines[0].l - 2, y: r.top + lines[0].t + (lines[0].b - lines[0].t) / 2 };
          },
          id
        );
        if (!reached || !isCurrent(id) || !rootOverlay) return;

        agent.mode("ibeam");
        agent.press();
        const caret = addOverlayNode("sw-caret");
        caret.style.setProperty("--c", agent.c);
        el.classList.remove("sw-h");
        el.style.clipPath = "polygon(0 0,0 0,0 0)";

        const totalWidth = lines.reduce((sum, item) => sum + (item.r - item.l), 0);
        const charCount = Math.max(1, (el.textContent || "").length);
        const isDisplay = parseFloat(getComputedStyle(el).fontSize) > 38;
        const dur = scaled(Math.min(isDisplay ? 980 : 1200, Math.max(220, charCount * (isDisplay ? 52 : 13))));
        let lastKeySound = 0;

        await tween(
          dur,
          function (t) {
            const r = rect(el);
            let rem = t * totalWidth;
            let idx = 0;
            while (idx < lines.length - 1 && rem > lines[idx].r - lines[idx].l) {
              rem -= lines[idx].r - lines[idx].l;
              idx++;
            }
            const ln = lines[idx];
            const xEdge = Math.min(ln.r, ln.l + rem);
            el.style.clipPath =
              "polygon(-20px -20px," +
              (r.width + 20) +
              "px -20px," +
              (r.width + 20) +
              "px " +
              ln.t +
              "px," +
              xEdge +
              "px " +
              ln.t +
              "px," +
              xEdge +
              "px " +
              (ln.b + 6) +
              "px,-20px " +
              (ln.b + 6) +
              "px)";
            caret.style.transform = "translate(" + (r.left + xEdge + 1) + "px," + (r.top + ln.t) + "px)";
            caret.style.height = Math.max(12, ln.b - ln.t) + "px";
            agent.set(r.left + xEdge + 8, r.top + ln.b - 2);
            if (t - lastKeySound > 0.025) {
              lastKeySound = t;
              playSound("key", agent.x, agent.i);
            }
          },
          id
        );

        caret.remove();
        revealTarget(entry, false);
        agent.mode("arrow");
      },

      async media(agent, entry, id) {
        const el = entry.el;
        const ok = await moveAgentTo(
          agent,
          () => {
            const r = rect(el);
            return { x: r.right - 6, y: r.top };
          },
          id
        );
        if (!ok || !isCurrent(id) || !rootOverlay) return;
        agent.press();
        playSound("media", agent.x, agent.i);
        el.classList.remove("sw-h");
        el.style.clipPath = "inset(0 0 100% 0)";

        const scan = addOverlayNode("sw-scan");
        scan.style.setProperty("--c", agent.c);
        const dur = scaled(Math.min(820, Math.max(380, rect(el).height * 1.4)));
        await tween(
          dur,
          function (t) {
            const k = easeInOutCubic(t);
            const r = rect(el);
            const y = r.top + r.height * k;
            el.style.clipPath = "inset(0 0 " + (100 - k * 100).toFixed(2) + "% 0)";
            scan.style.transform = "translate(" + r.left + "px," + y + "px)";
            scan.style.width = r.width + "px";
            agent.set(r.right - 6, y);
          },
          id
        );
        scan.remove();
        revealTarget(entry, false);
      },

      async line(agent, entry, id) {
        const el = entry.el;
        const isVertical = () => {
          const r = rect(el);
          return r.height > r.width;
        };
        const getStart = () => {
          const r = rect(el);
          return isVertical() ? { x: r.left + r.width / 2, y: r.top } : { x: r.left, y: r.top + r.height / 2 };
        };
        const getEnd = () => {
          const r = rect(el);
          return isVertical() ? { x: r.left + r.width / 2, y: r.bottom } : { x: r.right, y: r.top + r.height / 2 };
        };

        const ok = await moveAgentTo(agent, getStart, id);
        if (!ok || !isCurrent(id) || !rootOverlay) return;
        agent.mode("pen");
        agent.press();
        playSound("note", agent.x, agent.i + 2);

        const a1 = addOverlayNode("sw-anchor");
        const a2 = addOverlayNode("sw-anchor");
        a1.style.setProperty("--c", agent.c);
        a2.style.setProperty("--c", agent.c);
        a2.style.opacity = "0";

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("class", "sw-pen");
        svg.setAttribute("width", String(window.innerWidth));
        svg.setAttribute("height", String(window.innerHeight));
        const ln = document.createElementNS("http://www.w3.org/2000/svg", "line");
        ln.setAttribute("stroke", agent.c);
        ln.setAttribute("stroke-width", "1.5");
        ln.setAttribute("stroke-dasharray", "5 4");
        svg.appendChild(ln);
        rootOverlay.appendChild(svg);

        const s0 = getStart();
        const e0 = getEnd();
        agent.set(s0.x, s0.y);
        await tween(
          scaled(Math.min(820, Math.max(320, Math.hypot(e0.x - s0.x, e0.y - s0.y) * 0.8))),
          function (t) {
            const k = easeInOutCubic(t);
            const s = getStart();
            const e = getEnd();
            const cx = s.x + (e.x - s.x) * k;
            const cy = s.y + (e.y - s.y) * k;
            a1.style.left = s.x + "px";
            a1.style.top = s.y + "px";
            ln.setAttribute("x1", String(s.x));
            ln.setAttribute("y1", String(s.y));
            ln.setAttribute("x2", String(cx));
            ln.setAttribute("y2", String(cy));
            agent.set(cx, cy + (isVertical() ? 0 : Math.sin(k * Math.PI) * -10));
          },
          id
        );

        const endPt = getEnd();
        a2.style.left = endPt.x + "px";
        a2.style.top = endPt.y + "px";
        a2.style.opacity = "1";
        agent.press();
        ln.removeAttribute("stroke-dasharray");
        revealTarget(entry, true);
        agent.mode("arrow");
        setTimeout(() => {
          [a1, a2, svg].forEach((node) => {
            node.style.transition = "opacity 0.4s";
            node.style.opacity = "0";
            setTimeout(() => node.remove(), 420);
          });
        }, scaled(280));
      },

      async dup(agent, entry, id) {
        const el = entry.el;
        const master = entry.master.el;
        if (!isInViewport(rect(master))) {
          await handlers.box(agent, entry, id);
          revealTarget(entry, "tree");
          return;
        }
        const ok = await moveAgentTo(
          agent,
          () => {
            const r = rect(master);
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          },
          id
        );
        if (!ok || !isCurrent(id) || !rootOverlay) return;

        agent.el.classList.add("alt");
        agent.press();
        playSound("note", agent.x, agent.i + 4);

        const ph = addOverlayNode("sw-ph ghost");
        ph.style.setProperty("--c", agent.c);
        ph.style.borderRadius = getComputedStyle(master).borderRadius;
        const measure = addOverlayNode("sw-measure");
        const measureLabel = document.createElement("b");
        measure.appendChild(measureLabel);

        const mr0 = rect(master);
        const offset = { dx: agent.x - mr0.left, dy: agent.y - mr0.top };
        const tr0 = rect(el);
        const dur = scaled(Math.min(820, Math.max(320, Math.hypot(tr0.left - mr0.left, tr0.top - mr0.top) * 0.55)));

        await tween(
          dur,
          function (t) {
            const k = easeInOutCubic(t);
            const mr = rect(master);
            const tr = rect(el);
            const x = mr.left + (tr.left - mr.left) * k;
            const y = mr.top + (tr.top - mr.top) * k;
            const w = mr.width + (tr.width - mr.width) * k;
            const h = mr.height + (tr.height - mr.height) * k;
            ph.style.transform = "translate(" + x + "px," + y + "px)";
            ph.style.width = w + "px";
            ph.style.height = h + "px";
            agent.set(x + offset.dx, y + offset.dy);

            if (Math.abs(tr.top - mr.top) < 12) {
              const gap = x >= mr.right ? x - mr.right : mr.left - (x + w);
              const startX = x >= mr.right ? mr.right : x + w;
              measure.style.cssText =
                "transform:translate(" + startX + "px," + (y + h / 2) + "px);width:" + Math.max(0, gap) + "px;height:1px";
              measureLabel.textContent = Math.round(Math.max(0, gap)) + "px";
              measureLabel.style.cssText = "left:50%;top:6px;transform:translateX(-50%)";
            } else {
              const gap = y >= mr.bottom ? y - mr.bottom : mr.top - (y + h);
              const startY = y >= mr.bottom ? mr.bottom : y + h;
              measure.style.cssText =
                "transform:translate(" + (x + w / 2) + "px," + startY + "px);width:1px;height:" + Math.max(0, gap) + "px";
              measureLabel.textContent = Math.round(Math.max(0, gap)) + "px";
              measureLabel.style.cssText = "left:6px;top:50%;transform:translateY(-50%)";
            }
          },
          id
        );

        agent.el.classList.remove("alt");
        agent.press();
        revealTarget(entry, "tree");
        setTimeout(() => {
          measure.remove();
          ph.classList.add("out");
          setTimeout(() => ph.remove(), 420);
        }, scaled(220));
      }
    };

    async function processTarget(agent, entry) {
      const id = runId;
      agent.busy = true;
      agent.el.classList.remove("idle");
      agent.say({ box: "box", text: "type", media: "scan", line: "route", dup: "⌥ clone" }[entry.kind] || "");
      try {
        await (handlers[entry.kind] || handlers.box)(agent, entry, id);
      } catch (_err) {
        // Ensure target does not stay hidden on unexpected DOM shifts
      }
      if (isCurrent(id)) {
        revealTarget(entry, entry.kind === "dup" ? "tree" : true);
      }
      agent.mode("arrow");
      agent.el.classList.remove("alt");
      agent.say("");
      agent.busy = false;
    }

    async function runAgentLoop(agent, id) {
      while (isCurrent(id)) {
        const next = claimNextTarget(agent);
        if (next) {
          await processTarget(agent, next);
        } else {
          if (phase !== "finale" && phase !== "home") {
            agent.el.classList.add("idle");
          }
          await waitMs(120);
        }
      }
    }

    function autoRevealAboveViewport() {
      if (!active) return;
      for (const entry of targets) {
        if (entry.state === "wait" && !entry.inherit) {
          const r = rect(entry.el);
          if (r.bottom < 0 || (r.width === 0 && r.height === 0)) {
            revealTree(entry, false);
          }
        }
      }
    }

    function tick() {
      if (!active) return;
      const now = performance.now();
      const hasRemaining = targets.some((entry) => entry.state !== "done");
      allDone = !hasRemaining;

      agents.forEach((agent, idx) => {
        if (agent.busy || phase === "home") return;
        let destX;
        let destY;
        if (phase === "finale") {
          const radius = Math.min(window.innerWidth, window.innerHeight) * (window.innerWidth < 600 ? 0.34 : 0.28);
          const angle = now / 650 + (idx / agents.length) * Math.PI * 2;
          destX = window.innerWidth / 2 + Math.cos(angle) * radius;
          destY = window.innerHeight / 2 + Math.sin(angle) * radius * 0.78;
          agent.set(agent.x + (destX - agent.x) * 0.14, agent.y + (destY - agent.y) * 0.14);
          return;
        }
        if (allDone && pointerPos) {
          const angle = now / 1600 + (idx / agents.length) * Math.PI * 2;
          const r = 46 + (idx % 3) * 22;
          destX = pointerPos.x + Math.cos(angle) * r;
          destY = pointerPos.y + Math.sin(angle) * r * 0.7;
        } else {
          if (now > agent.wt) {
            agent.wx = 60 + Math.random() * Math.max(80, window.innerWidth - 120);
            agent.wy = window.innerHeight * (0.52 + Math.random() * 0.36);
            agent.wt = now + 1500 + Math.random() * 2000;
          }
          destX = agent.wx;
          destY = agent.wy;
        }
        agent.set(agent.x + (destX - agent.x) * 0.06, agent.y + (destY - agent.y) * 0.06);
      });

      const allIdle = agents.every((agent) => !agent.busy);
      if (now - lastCheck > 260) {
        lastCheck = now;
        hasVisibleWaiting = targets.some(canClaim);
      }

      if (hintEl) {
        hintEl.classList.toggle("on", phase === "build" && hasRemaining && allIdle && !hasVisibleWaiting && !autoScroll);
      }

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
      if (autoScroll && hasRemaining && allIdle && !hasVisibleWaiting && now > nextScrollAt && !atBottom) {
        nextScrollAt = now + scaled(950);
        window.scrollBy({ top: window.innerHeight * 0.65, behavior: "smooth" });
      }

      if (hasRemaining && allIdle && !hasVisibleWaiting && atBottom) {
        if (!bottomReachedAt) {
          bottomReachedAt = now;
        } else if (now - bottomReachedAt > 550) {
          targets.forEach((entry) => {
            if (entry.state !== "done") revealTarget(entry, true);
          });
        }
      } else {
        bottomReachedAt = 0;
      }

      if (!hasRemaining && phase === "build") {
        phase = "rest";
        restEndAt = now + finaleDelay;
        syncHud();
      }

      if (phase === "rest" && hudEl) {
        const remSec = Math.max(0, Math.ceil((restEndAt - now) / 1000));
        const txtEl = hudEl.querySelector(".sw-txt");
        if (txtEl) {
          const msg = "Built " + totalCount + " layers · finale in " + Math.floor(remSec / 60) + ":" + String(remSec % 60).padStart(2, "0");
          if (txtEl.textContent !== msg) txtEl.textContent = msg;
        }
        if (now >= restEndAt) runFinale(runId);
      }

      rafId = requestAnimationFrame(tick);
    }

    async function runFinale(id) {
      phase = "finale";
      autoScroll = false;
      syncHud();
      if (hudEl) {
        const txtEl = hudEl.querySelector(".sw-txt");
        if (txtEl) txtEl.textContent = "Pipeline verified";
      }
      agents.forEach((agent) => {
        agent.el.classList.remove("idle");
        agent.mode("arrow");
        agent.say("done ✓");
      });

      playSound("note", window.innerWidth / 2, 0);
      setTimeout(() => playSound("note", window.innerWidth / 2, 2), 150);
      setTimeout(() => playSound("note", window.innerWidth / 2, 5), 300);

      if (!rootOverlay) return;
      const doneBanner = addOverlayNode("sw-done");
      doneBanner.setAttribute("role", "status");
      doneBanner.innerHTML =
        '<span class="ok">✓</span><h3>Pipeline <em>Ready.</em></h3><p>' +
        totalCount +
        " layers assembled by " +
        agents.length +
        " agents</p>";
      requestAnimationFrame(() => requestAnimationFrame(() => doneBanner.classList.add("on")));

      await waitMs(1700);
      if (!isCurrent(id)) return;

      window.scrollTo({ top: 0, behavior: "smooth" });
      const waitStart = performance.now();
      while (isCurrent(id) && window.scrollY > 4 && performance.now() - waitStart < 4500) {
        await waitMs(90);
      }
      if (!isCurrent(id)) return;
      await waitMs(220);
      if (!isCurrent(id)) return;

      doneBanner.classList.remove("on");
      phase = "home";
      const logo = document.querySelector(logoSelector);
      const dest = logo ? rect(logo) : { left: 40, top: 20, width: 80, height: 30 };

      await Promise.all(
        agents.map(
          (agent, idx) =>
            new Promise((resolve) =>
              setTimeout(() => {
                moveAgentTo(
                  agent,
                  () => ({ x: dest.left + dest.width / 2, y: dest.top + dest.height / 2 }),
                  id,
                  620
                ).then(() => {
                  agent.el.style.opacity = "0";
                  resolve();
                });
              }, idx * 55)
            )
        )
      );

      if (isCurrent(id)) stop(true);
    }

    function onScrollDuringSwarm() {
      const now = performance.now();
      const speedPx = Math.abs(window.scrollY - scrollHistory.y) / Math.max(16, now - scrollHistory.t);
      scrollHistory = { y: window.scrollY, t: now };
      if (speedPx > 1.4 && agents.length < AGENT_NAMES.length) {
        const extra = spawnAgent(agents.length, Math.random() * window.innerWidth, window.innerHeight + 20);
        runAgentLoop(extra, runId);
      }
      requestAnimationFrame(autoRevealAboveViewport);
    }

    function buildHud() {
      hudEl = document.createElement("div");
      hudEl.className = "sw-hud";
      hudEl.setAttribute("role", "toolbar");
      hudEl.setAttribute("aria-label", "Swarm rebuild controls");
      hudEl.innerHTML =
        '<span class="sw-st" aria-live="polite"><i></i><span class="sw-txt">Building</span></span>' +
        '<span class="sep"></span>' +
        '<button type="button" data-a="tour" title="Auto-scroll at the swarm pace">Auto-scroll</button>' +
        '<button type="button" data-a="s1" aria-label="Speed 1x">1×</button>' +
        '<button type="button" data-a="s2" aria-label="Speed 2x">2×</button>' +
        '<button type="button" data-a="s3" aria-label="Speed 3x">3×</button>' +
        '<button type="button" data-a="snd" aria-label="Toggle sound (M)" title="Sound (M)">♪ off</button>' +
        '<span class="sep"></span>' +
        '<button type="button" data-a="replay" title="Rebuild again">Replay</button>' +
        '<button type="button" data-a="live" class="live" title="Esc">Go live</button>';

      hudEl.addEventListener("click", function (ev) {
        const btn = ev.target.closest("button");
        if (!btn) return;
        const action = btn.dataset.a;
        if (action === "live") {
          stop(true);
        } else if (action === "replay") {
          start();
        } else if (action === "tour") {
          autoScroll = !autoScroll;
          nextScrollAt = 0;
          syncHud();
        } else if (action === "snd") {
          toggleSound();
        } else if (action && action[0] === "s") {
          speed = Number(action.slice(1)) || 2;
          syncHud();
        }
      });

      hintEl = document.createElement("div");
      hintEl.className = "sw-hint";
      hintEl.textContent = "Scroll to keep building ↓";

      rootOverlay.appendChild(hudEl);
      rootOverlay.appendChild(hintEl);
    }

    function toggleSound() {
      soundOn = !soundOn;
      if (soundOn) getAudioContext();
      syncHud();
    }

    function syncHud() {
      if (!hudEl) return;
      const done = doneCount >= totalCount && totalCount > 0;
      const st = hudEl.querySelector(".sw-st");
      if (st) st.classList.toggle("done", done);
      if (phase === "build") {
        const txtEl = hudEl.querySelector(".sw-txt");
        if (txtEl) txtEl.textContent = done ? "Built " + totalCount + " layers" : "Building " + doneCount + "/" + totalCount;
      }
      hudEl.querySelectorAll('[data-a^="s"]').forEach((btn) => {
        if (btn.dataset.a !== "snd") {
          btn.classList.toggle("on", Number(btn.dataset.a.slice(1)) === speed);
        }
      });
      const tourBtn = hudEl.querySelector('[data-a="tour"]');
      if (tourBtn) tourBtn.classList.toggle("on", autoScroll);
      const sndBtn = hudEl.querySelector('[data-a="snd"]');
      if (sndBtn) sndBtn.textContent = soundOn ? "♪ on" : "♪ off";
    }

    function buildRulers() {
      addOverlayNode("sw-ruler sw-rt");
      addOverlayNode("sw-ruler sw-rl");
      addOverlayNode("sw-ruler sw-corner");
      const topRuler = rootOverlay.querySelector(".sw-rt");
      for (let x = 100; x < window.innerWidth; x += 100) {
        const tickEl = document.createElement("span");
        tickEl.style.left = x + "px";
        tickEl.textContent = String(x);
        topRuler.appendChild(tickEl);
      }
    }

    async function start() {
      if (active) cleanup(false);
      active = true;
      runId++;
      const id = runId;
      autoScroll = true;
      nextScrollAt = 0;
      allDone = false;
      guides = [];
      phase = "build";
      bottomReachedAt = 0;

      window.scrollTo(0, 0);

      rootOverlay = document.createElement("div");
      rootOverlay.id = "sw";
      rootOverlay.setAttribute("aria-hidden", "false");
      document.body.appendChild(rootOverlay);

      collectTargets();
      buildRulers();
      buildHud();
      syncHud();

      targets.forEach((entry) => entry.el.classList.add("sw-fade"));
      await waitMs(420);
      if (!isCurrent(id)) return;

      targets.forEach((entry) => {
        entry.el.classList.remove("sw-fade");
        entry.el.classList.add("sw-h");
      });
      if (rootOverlay) rootOverlay.classList.add("ready");

      const logo = document.querySelector(logoSelector);
      const origin = logo ? rect(logo) : { left: window.innerWidth / 2 - 40, top: 20, width: 80, height: 32 };
      const ox = origin.left + Math.min(origin.width, 60) / 2 + 6;
      const oy = origin.top + origin.height / 2 + 24;
      const count = window.innerWidth < 520 ? 4 : window.innerWidth < 900 ? 6 : 8;

      for (let i = 0; i < count; i++) {
        spawnAgent(i, ox, oy);
      }

      const orbitRing = addOverlayNode("sw-orbit");
      await tween(
        scaled(1150),
        function (t) {
          const r = 18 + 46 * easeInOutCubic(Math.min(1, t * 1.6));
          orbitRing.style.cssText =
            "left:" +
            (ox - r) +
            "px;top:" +
            (oy - r * 0.7) +
            "px;width:" +
            r * 2 +
            "px;height:" +
            r * 1.4 +
            "px;opacity:" +
            (1 - t);
          agents.forEach((agent, idx) => {
            const angle = t * Math.PI * 2.2 + (idx / count) * Math.PI * 2;
            agent.set(ox + Math.cos(angle) * r, oy + Math.sin(angle) * r * 0.7);
          });
        },
        id
      );

      orbitRing.remove();
      if (!isCurrent(id)) return;

      scrollHistory = { y: window.scrollY, t: performance.now() };
      agents.forEach((agent, idx) => {
        setTimeout(() => runAgentLoop(agent, id), idx * 65);
      });
      rafId = requestAnimationFrame(tick);
    }

    function cleanup(fadeOut) {
      active = false;
      runId++;
      cancelAnimationFrame(rafId);
      targets.forEach((entry) => {
        entry.el.classList.remove("sw-h", "sw-fade", "sw-show");
        entry.el.style.clipPath = "";
        entry.state = "done";
      });
      targets = [];
      agents = [];
      const overlay = rootOverlay;
      rootOverlay = null;
      hudEl = null;
      hintEl = null;
      if (overlay) {
        if (fadeOut) {
          overlay.classList.add("out");
          setTimeout(() => overlay.remove(), 520);
        } else {
          overlay.remove();
        }
      }
      onComplete();
    }

    function stop(fadeOut) {
      if (active) cleanup(Boolean(fadeOut));
    }

    listen(window, "keydown", function (ev) {
      if (ev.altKey && ev.shiftKey && (ev.key === "S" || ev.key === "s" || ev.code === "KeyS")) {
        ev.preventDefault();
        active ? stop(true) : start();
        return;
      }
      if (!active) return;
      if (ev.key === "Escape") {
        stop(true);
      } else if ((ev.key === "m" || ev.key === "M") && !/input|textarea|select/i.test(document.activeElement?.tagName || "")) {
        toggleSound();
      }
    });

    listen(
      window,
      "pointermove",
      function (ev) {
        if (ev.pointerType === "mouse") {
          pointerPos = { x: ev.clientX, y: ev.clientY };
        }
      },
      { passive: true }
    );

    listen(
      window,
      "scroll",
      function () {
        if (active) onScrollDuringSwarm();
      },
      { passive: true }
    );

    listen(window, "resize", function () {
      if (active) autoRevealAboveViewport();
    });

    return {
      start: start,
      stop: function () {
        stop(true);
      },
      get active() {
        return active;
      },
      destroy: function () {
        cleanup(false);
        listeners.forEach((off) => off());
      }
    };
  }

  global.DevOpsSwarm = {
    create: createDevOpsSwarm
  };
})(window);
