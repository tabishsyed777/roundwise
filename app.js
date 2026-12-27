/* ==========================================================================
   Roundwise — Vanilla Classic JS (Offline, zero build, zero fetch)
   Expects window.PRACTICE loaded by practice.js before this script.
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "roundwise_saved_v1";

  /* 10 exact role editions matching previews/{Slug}-Preview.pdf */
  var BOOKS = [
    {
      name: "AI Engineer",
      short: "AI ENGINEER",
      vol: "01",
      tag: "Edition 1.1",
      cat: "ai-data",
      catLabel: "AI & Data",
      cover: "#0F1D32",
      spine: "#081220",
      tileBg: "#E9ECEF",
      foil: "#E5C787",
      sub: "RAG, retrieval, grounding, evals & serving",
      desc: "From Python and SQL ingestion to hybrid BM25 + dense ranking, abstention gates, tool idempotency, inference cost math, and a multilingual policy-citing capstone.",
      pdf: "previews/AI-Engineer-Preview.pdf?v=2",
      art: "lissajous",
      keywords: "python sql rag llm embeddings rerank bm25 rrf evals prompt injection cost kv cache",
      syllabus: [
        "Diagnostic routes & adjacent-role evidence framing",
        "Hybrid retrieval, RRF fusion & cross-encoder reranking",
        "Class imbalance, Bayes triage & data-leakage audits",
        "Grounded citations, abstention & idempotent tool calling",
        "Inference cost, quantization, drift & canary rollouts",
        "Capstone: multilingual policy-citing support assistant"
      ]
    },
    {
      name: "Machine Learning Engineer",
      short: "ML ENGINEER",
      vol: "02",
      tag: "Edition 1.1",
      cat: "ai-data",
      catLabel: "AI & Data",
      cover: "#14382B",
      spine: "#0C241B",
      tileBg: "#E9EFEA",
      foil: "#E5C787",
      sub: "Leakage, calibration, ranking & drift",
      desc: "End-to-end applied ML under real constraints: delayed chargeback labels, asymmetric cost thresholds, feature skew, Brier calibration, and fixed-capacity ranking.",
      pdf: "previews/Machine-Learning-Engineer-Preview.pdf?v=2",
      art: "rose",
      keywords: "ml leakage calibration brier fraud ranking xgboost lightgbm drift feature store serving",
      syllabus: [
        "Precision@capacity, F2 & asymmetric rupee cost thresholds",
        "Preprocessing, temporal, group & delayed-label leakage",
        "Calibration, Brier score, target encoding & missingness",
        "Trees vs neural nets, regularization, InfoNCE & mixed precision",
        "Offline-online skew, drift PSI, shadow deploys & rollbacks",
        "Capstone: delayed-label fraud classifier with review cap"
      ]
    },
    {
      name: "Frontend Engineer",
      short: "FRONTEND",
      vol: "03",
      tag: "Edition 1.1",
      cat: "web-systems",
      catLabel: "Web & Systems",
      cover: "#BA4432",
      spine: "#8F2F21",
      tileBg: "#F4E9E5",
      foil: "#F2DEB3",
      sub: "Accessibility, React, browser & speed",
      desc: "Browser-first craft for slow mobile networks: race-safe search, keyboard focus traps, Core Web Vitals (LCP/CLS/INP), hydration, virtualization, and resilient forms.",
      pdf: "previews/Frontend-Engineer-Preview.pdf?v=2",
      art: "spiro",
      keywords: "html css javascript typescript react accessibility aria lcp cls inp web vitals cors xss",
      syllabus: [
        "AbortController race guards, keys, closures & event loop",
        "Semantic HTML, ARIA comboboxes, modals & focus restoration",
        "LCP, CLS, INP optimization, fonts & Indic script typography",
        "CSS Grid/Flexbox, cascade layers, XSS & CSRF defences",
        "Virtualization, Workers, code splitting & Service Workers",
        "Capstone: accessible slow-network product catalogue"
      ]
    },
    {
      name: "Backend Engineer",
      short: "BACKEND",
      vol: "04",
      tag: "Edition 1.1",
      cat: "web-systems",
      catLabel: "Web & Systems",
      cover: "#12464D",
      spine: "#0A2D32",
      tileBg: "#E6EFEF",
      foil: "#E5C787",
      sub: "APIs, SQL, locking & reliability",
      desc: "Transactional services that hold steady under retries and spikes: idempotency keys, optimistic/pessimistic locking, outbox messaging, pool safety, and rate limits.",
      pdf: "previews/Backend-Engineer-Preview.pdf?v=2",
      art: "interference",
      keywords: "api sql postgres transactions locks redis kafka idempotency outbox rate limit ssrf",
      syllabus: [
        "Idempotency, deadlock ordering & conditional seat holds",
        "Composite indexes, cursor pagination & N+1 elimination",
        "Transactional outbox, Kafka vs SQS & poison-pill DLQs",
        "Token buckets, circuit breakers, bulkheads & load shedding",
        "Zero-downtime migrations, RLS, SSRF & immutable ledgers",
        "Capstone: oversell-proof reservation & webhook service"
      ]
    },
    {
      name: "Full-Stack Engineer",
      short: "FULL-STACK",
      vol: "05",
      tag: "Edition 1.1",
      cat: "web-systems",
      catLabel: "Web & Systems",
      cover: "#3A213E",
      spine: "#241327",
      tileBg: "#EFEAF0",
      foil: "#E8CA91",
      sub: "Contracts, auth, state & delivery",
      desc: "Connecting schema to interface without drift: shared Zod/OpenAPI contracts, rotating refresh sessions, optimistic conflict recovery, SSE/WebSockets, and Unicode safety.",
      pdf: "previews/Full-Stack-Engineer-Preview.pdf?v=2",
      art: "epitrochoid",
      keywords: "fullstack contracts zod openapi auth rbac optimistic updates sse websockets timezone",
      syllabus: [
        "Shared schemas, codegen drift gates & uniform error shapes",
        "Cookie/refresh rotation, server RBAC & Server Action security",
        "Optimistic UI conflicts, draft sync & multi-pod SSE/WS",
        "Presigned uploads, IST/UTC timezones & Devanagari validation",
        "Expand-contract migrations, Testcontainers & CDN cache tags",
        "Capstone: collaborative issue tracker, schema to deploy"
      ]
    },
    {
      name: "Data Scientist",
      short: "DATA SCIENCE",
      vol: "06",
      tag: "Edition 1.1",
      cat: "ai-data",
      catLabel: "AI & Data",
      cover: "#6D461A",
      spine: "#4B2F10",
      tileBg: "#F2ECE1",
      foil: "#F1D499",
      sub: "Experiments, causal logic & metrics",
      desc: "Separating true lift from mix shifts and noise: Simpson’s Paradox, power math, SRM checks, CUPED, DiD, cohort retention SQL, WAPE forecasting, and stakeholder clarity.",
      pdf: "previews/Data-Scientist-Preview.pdf?v=2",
      art: "polargrid",
      keywords: "sql statistics ab test power srm cuped causal simpson paradox forecasting uplift",
      syllabus: [
        "Power math, SRM diagnostics, peeking & multiple testing",
        "Simpson’s Paradox, direct standardization & SUTVA spillover",
        "Retention cohorts, rolling spines, funnels & LTV SQL",
        "Mean vs median skew, heteroscedasticity, VIF & missingness",
        "WAPE forecasting, uplift modeling & executive storytelling",
        "Capstone: isolating retention lift amid shifting user mix"
      ]
    },
    {
      name: "Software Development Engineer",
      short: "SDE · DSA",
      vol: "07",
      tag: "Edition 1.1",
      cat: "web-systems",
      catLabel: "Web & Systems",
      cover: "#212630",
      spine: "#13161C",
      tileBg: "#E9EAED",
      foil: "#DFC287",
      sub: "Algorithms, OS, networks & scale",
      desc: "Deep computer-science foundations paired with clean systems design: hash maps, windows, graphs, DP, concurrency, paging, TCP/QUIC, consistent hashing, and storage engines.",
      pdf: "previews/Software-Development-Engineer-Preview.pdf?v=2",
      art: "lattice",
      keywords: "dsa algorithms graphs dp trees heap trie os concurrency tcp http cap lsm btree",
      syllabus: [
        "Arrays, sliding windows, binary search & monotonic stacks",
        "Trees, BST bounds, graphs, BFS, topo sort & Union-Find",
        "Dynamic programming, backtracking, heaps, tries & XOR",
        "Processes, threads, async, mutexes, paging & cache locality",
        "TCP/QUIC, DNS, consistent hashing, CAP, Raft & B-Tree/LSM",
        "Capstone: resilient distributed job scheduler"
      ]
    },
    {
      name: "Data Engineer",
      short: "DATA ENGINEER",
      vol: "08",
      tag: "Edition 1.1",
      cat: "ai-data",
      catLabel: "AI & Data",
      cover: "#173654",
      spine: "#0E2236",
      tileBg: "#E8EEF3",
      foil: "#E5C787",
      sub: "Pipelines, lakes, CDC & quality",
      desc: "Trustworthy data platforms at scale: idempotent backfills, SCD Type 2, watermarks, Spark skew salting, Parquet compaction, Debezium CDC, Iceberg ACID, and FinOps.",
      pdf: "previews/Data-Engineer-Preview.pdf?v=2",
      art: "waves",
      keywords: "etl spark sql airflow kafka cdc debezium iceberg parquet scd2 dbt wap",
      syllabus: [
        "Idempotent overwrites, SCD Type 2 & event-time watermarks",
        "Small files, Spark skew salting, UDF traps & spill tuning",
        "Parquet/Zstd, Star Schema, clustering & DuckDB vs Spark",
        "Debezium CDC, Kafka ordering, consumer lag & DLQs",
        "Write-Audit-Publish, PII vaults, lineage & warehouse FinOps",
        "Capstone: 200M/day fintech Bronze-Silver-Gold platform"
      ]
    },
    {
      name: "DevOps Engineer",
      short: "DEVOPS",
      vol: "09",
      tag: "Edition 1.1",
      cat: "infra-qa",
      catLabel: "Infra & QA",
      cover: "#7C2F23",
      spine: "#541E15",
      tileBg: "#F2EAE6",
      foil: "#EFD39B",
      sub: "Kubernetes, CI/CD, IaC & SRE",
      desc: "Calm production operations across clouds: CrashLoop triage, zero-downtime rollouts, Terraform locking, GitOps, OIDC CI, burn-rate SLO alerts, DR drills, and PgBouncer.",
      pdf: "previews/DevOps-Engineer-Preview.pdf?v=2",
      art: "orbits",
      keywords: "kubernetes docker terraform argocd cicd prometheus slo linux dns security dr",
      syllabus: [
        "CrashLoopBackOff, zero-downtime drains & CFS throttling",
        "Multi-stage Docker, OIDC CI/CD, SBOMs & ArgoCD GitOps",
        "Terraform state locking, SemVer modules & drift checks",
        "Burn-rate SLO alerts, DNS ndots:5, I/O wait & emfile debug",
        "NetworkPolicies, pod hardening, PITR backups & DR failover",
        "Capstone: 3-AZ Kubernetes platform for 50M req/day"
      ]
    },
    {
      name: "QA Automation Engineer",
      short: "QA AUTOMATION",
      vol: "10",
      tag: "Edition 1.1",
      cat: "infra-qa",
      catLabel: "Infra & QA",
      cover: "#3A4223",
      spine: "#242A15",
      tileBg: "#ECEFE6",
      foil: "#E8CA8C",
      sub: "Playwright, contracts & reliability",
      desc: "Fast, trustworthy release gates without brittle sleeps: test pyramids, resilient locators, boundary analysis, parallel data isolation, k6 load testing, and flake quarantine.",
      pdf: "previews/QA-Automation-Engineer-Preview.pdf?v=2",
      art: "mesh",
      keywords: "playwright selenium testing api contract k6 accessibility flaky mutation localization",
      syllabus: [
        "Web-first assertions, durable locators & flaky quarantine",
        "Test pyramid ROI, boundary values & IEEE-754 paise math",
        "Parallel data factories, contract tests & payment stubs",
        "Concurrency races, DB invariants, GraphQL & fault injection",
        "k6 load/soak, axe + keyboard checks & Indic localization QA",
        "Capstone: multi-squad checkout automation & prod synthetics"
      ]
    }
  ];

  /* Build bespoke fine geometric mathematical guilloche SVG cover art */
  function buildGuillocheSVG(kind, foilColor) {
    var c = foilColor || "#E5C787";
    var paths = [];
    var i, t, x, y, r, pts;

    if (kind === "lissajous") {
      // Sweeping harmonic Lissajous ribbon (AI Engineer)
      for (i = 0; i < 14; i++) {
        pts = [];
        var ph = i * 0.22;
        for (var s = 0; s <= 120; s++) {
          t = (s / 120) * Math.PI * 2;
          x = 110 + 96 * Math.sin(3 * t + ph);
          y = 148 + 112 * Math.sin(2 * t);
          pts.push(x.toFixed(1) + "," + y.toFixed(1));
        }
        paths.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + c + '" stroke-width="0.6" stroke-opacity="' + (0.09 + i * 0.013).toFixed(3) + '"/>');
      }
    } else if (kind === "rose") {
      // Polar rose curve (ML Engineer)
      for (i = 0; i < 10; i++) {
        pts = [];
        var scale = 42 + i * 6.5;
        for (var s2 = 0; s2 <= 160; s2++) {
          t = (s2 / 160) * Math.PI * 2;
          r = scale * Math.cos(4 * t + i * 0.08);
          x = 132 + r * Math.cos(t);
          y = 130 + r * Math.sin(t);
          pts.push(x.toFixed(1) + "," + y.toFixed(1));
        }
        paths.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + c + '" stroke-width="0.62" stroke-opacity="0.18"/>');
      }
    } else if (kind === "spiro") {
      // Epicyclic spirograph arcs (Frontend)
      for (i = 0; i < 12; i++) {
        var cx = 145 + 32 * Math.cos((i / 12) * Math.PI * 2);
        var cy = 112 + 32 * Math.sin((i / 12) * Math.PI * 2);
        paths.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="68" fill="none" stroke="' + c + '" stroke-width="0.6" stroke-opacity="0.22"/>');
      }
      paths.push('<circle cx="145" cy="112" r="98" fill="none" stroke="' + c + '" stroke-width="0.55" stroke-dasharray="3,4" stroke-opacity="0.28"/>');
    } else if (kind === "interference") {
      // Concentric wave interference (Backend)
      for (i = 1; i <= 11; i++) {
        paths.push('<circle cx="195" cy="86" r="' + (i * 18) + '" fill="none" stroke="' + c + '" stroke-width="0.58" stroke-opacity="0.2"/>');
        paths.push('<circle cx="24" cy="240" r="' + (i * 16) + '" fill="none" stroke="' + c + '" stroke-width="0.5" stroke-opacity="0.13"/>');
      }
    } else if (kind === "epitrochoid") {
      // Interlaced loops (Full-Stack)
      for (i = 0; i < 12; i++) {
        pts = [];
        var offset = i * 0.14;
        for (var s3 = 0; s3 <= 120; s3++) {
          t = (s3 / 120) * Math.PI * 2;
          x = 122 + (58 * Math.cos(t) - 28 * Math.cos(5 * t + offset));
          y = 122 + (58 * Math.sin(t) - 28 * Math.sin(5 * t + offset));
          pts.push(x.toFixed(1) + "," + y.toFixed(1));
        }
        paths.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + c + '" stroke-width="0.55" stroke-opacity="0.18"/>');
      }
    } else if (kind === "polargrid") {
      // Radial polar grid (Data Science)
      for (i = 1; i <= 8; i++) {
        paths.push('<circle cx="128" cy="126" r="' + (i * 17) + '" fill="none" stroke="' + c + '" stroke-width="0.5" stroke-opacity="0.18"/>');
      }
      for (i = 0; i < 18; i++) {
        t = (i / 18) * Math.PI * 2;
        paths.push('<line x1="128" y1="126" x2="' + (128 + 145 * Math.cos(t)).toFixed(1) + '" y2="' + (126 + 145 * Math.sin(t)).toFixed(1) + '" stroke="' + c + '" stroke-width="0.45" stroke-opacity="0.15"/>');
      }
    } else if (kind === "lattice") {
      // Hyperbolic diamond lattice (SDE)
      for (i = 0; i <= 14; i++) {
        var p = i * 16;
        paths.push('<line x1="' + p + '" y1="0" x2="220" y2="' + (290 - p * 1.1).toFixed(1) + '" stroke="' + c + '" stroke-width="0.5" stroke-opacity="0.18"/>');
        paths.push('<line x1="0" y1="' + (p * 1.2).toFixed(1) + '" x2="' + (220 - p * 0.9).toFixed(1) + '" y2="290" stroke="' + c + '" stroke-width="0.5" stroke-opacity="0.14"/>');
      }
    } else if (kind === "waves") {
      // Parallel sine contours (Data Engineer)
      for (i = 0; i < 16; i++) {
        pts = [];
        var baseY = 30 + i * 16;
        for (var xw = -10; xw <= 220; xw += 8) {
          y = baseY + Math.sin(xw * 0.045 + i * 0.42) * 18;
          pts.push(xw + "," + y.toFixed(1));
        }
        paths.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + c + '" stroke-width="0.6" stroke-opacity="0.19"/>');
      }
    } else if (kind === "orbits") {
      // Rotated elliptical orbits (DevOps)
      for (i = 0; i < 12; i++) {
        paths.push('<ellipse cx="122" cy="138" rx="98" ry="34" transform="rotate(' + (i * 15) + ' 122 138)" fill="none" stroke="' + c + '" stroke-width="0.58" stroke-opacity="0.2"/>');
      }
    } else {
      // Precision diagonal harmonic mesh (QA Automation)
      for (i = 0; i < 18; i++) {
        var o = i * 18 - 60;
        paths.push('<line x1="' + o + '" y1="0" x2="' + (o + 190) + '" y2="290" stroke="' + c + '" stroke-width="0.52" stroke-opacity="0.18"/>');
        paths.push('<line x1="' + (o + 190) + '" y1="0" x2="' + o + '" y2="290" stroke="' + c + '" stroke-width="0.52" stroke-opacity="0.13"/>');
      }
      paths.push('<rect x="34" y="64" width="142" height="162" rx="71" fill="none" stroke="' + c + '" stroke-width="0.6" stroke-opacity="0.25"/>');
    }

    return '<svg class="hb-art" viewBox="0 0 210 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + paths.join("") + "</svg>";
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Render a realistic physical hardback book element */
  function renderHardback(book, variant) {
    var cls = "hardback" + (variant ? " " + variant : "");
    var titleLines = escapeHtml(book.name);
    return (
      '<div class="' + cls + '" data-edition="' + book.vol + '" >' +
        '<div class="hb-spine" aria-hidden="true">' +
          '<span class="hb-spine-num">' + book.vol + '</span>' +
          '<span class="hb-spine-title">' + escapeHtml(book.short) + '</span>' +
        '</div>' +
        '<div class="hb-front">' +
          buildGuillocheSVG(book.art, book.foil) +
          '<div class="hb-frame" aria-hidden="true"></div>' +
          '<div class="hb-top">' +
            '<span class="hb-foil-tag">Roundwise</span>' +
            '<span class="hb-vol">NO. ' + book.vol + '</span>' +
          '</div>' +
          '<div class="hb-mid">' +
            '<div class="hb-rule" aria-hidden="true"></div>' +
            '<h3 class="hb-title">' + titleLines + '</h3>' +
            '<p class="hb-sub">' + escapeHtml(book.sub) + '</p>' +
          '</div>' +
          '<div class="hb-bot">' +
            '<span>Interview Press</span>' +
            '<strong>' + escapeHtml(book.tag) + '</strong>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /* ==========================================================================
     STATE (Saved bookmarks in localStorage, Hero index, Filters, Practice)
     ========================================================================== */
  var state = {
    featuredIndex: 0, // 0 = AI Engineer centered; default left = Frontend (coral), right = Backend (teal)
    category: "all",
    query: "",
    saved: loadSaved(),
    practiceRole: BOOKS[0].name,
    practiceIndex: 0,
    revealAnswer: false,
    revealFollow: false,
    revealReply: false
  };

  function loadSaved() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var arr = raw && raw.length < 4096 ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? [...new Set(arr.filter(name => BOOKS.some(b => b.name === name)))] : [];
    } catch (e) {
      return [];
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.saved));
    } catch (e) {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function isSaved(name) {
    return state.saved.indexOf(name) !== -1;
  }

  function toggleSaved(name) {
    var idx = state.saved.indexOf(name);
    if (idx === -1) {
      state.saved.push(name);
    } else {
      state.saved.splice(idx, 1);
    }
    persistSaved();
    updateSavedHeader();
    renderCollection();
  }

  function updateSavedHeader() {
    var btn = document.getElementById("openSavedBtn");
    var cnt = document.getElementById("savedCount");
    cnt.textContent = String(state.saved.length);
    btn.classList.toggle("has-items", state.saved.length > 0);
  }

  function getBookByName(name) {
    for (var i = 0; i < BOOKS.length; i++) {
      if (BOOKS[i].name === name) return BOOKS[i];
    }
    return BOOKS[0];
  }

  /* ==========================================================================
     HERO 3-BOOK FAN
     When featuredIndex === 0 (initial load):
       Left   -> Frontend Engineer (coral)
       Center -> AI Engineer (dark navy)
       Right  -> Backend Engineer (teal)
     Rotating moves cleanly through all 10 handbooks.
     ========================================================================== */
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function renderHeroFan(direction) {
    var fan = document.getElementById("heroFan");
    var counter = document.getElementById("fanCounter");
    var caption = document.getElementById("fanCaption");
    var n = BOOKS.length;

    var centerIdx = state.featuredIndex;
    var leftIdx = centerIdx === 0 ? 2 : (centerIdx - 1 + n) % n;
    var rightIdx = centerIdx === 0 ? 3 : (centerIdx + 1) % n;

    var slots = [
      { cls: "slot-left", book: BOOKS[leftIdx], label: "Open " + BOOKS[leftIdx].name },
      { cls: "slot-right", book: BOOKS[rightIdx], label: "Open " + BOOKS[rightIdx].name },
      { cls: "slot-center", book: BOOKS[centerIdx], label: "Open " + BOOKS[centerIdx].name }
    ];

    fan.classList.remove("is-rot-next", "is-rot-prev");
    fan.innerHTML = slots.map(function (s) {
      return (
        '<button type="button" class="fan-slot ' + s.cls + '" data-open-book="' + escapeHtml(s.book.name) + '" aria-label="' + escapeHtml(s.label) + '">' +
          renderHardback(s.book, "") +
        '</button>'
      );
    }).join("");

    if (direction && !prefersReducedMotion()) {
      void fan.offsetWidth;
      fan.classList.add(direction === "prev" ? "is-rot-prev" : "is-rot-next");
      counter.classList.remove("is-tick");
      void counter.offsetWidth;
      counter.classList.add("is-tick");
    }

    var num = String(centerIdx + 1).padStart(2, "0");
    counter.textContent = num + " / " + n;
    caption.textContent = "Featured: " + BOOKS[centerIdx].name + " — click any cover to inspect";

    var btns = fan.querySelectorAll("[data-open-book]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", onOpenBookClick);
    }
  }

  function onOpenBookClick(e) {
    var name = e.currentTarget.getAttribute("data-open-book");
    openBookDialog(name);
  }

  /* ==========================================================================
     COLLECTION GRID + SEARCH + CATEGORY FILTER
     ========================================================================== */
  function filteredBooks() {
    var q = state.query.trim().toLowerCase();
    return BOOKS.filter(function (b) {
      var catOk = state.category === "all" || b.cat === state.category;
      if (!catOk) return false;
      if (!q) return true;
      var hay = (b.name + " " + b.sub + " " + b.desc + " " + b.catLabel + " " + b.keywords).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function bookmarkSvg(filled) {
    return (
      '<svg viewBox="0 0 24 24" fill="' + (filled ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>' +
      '</svg>'
    );
  }

  function renderCollection() {
    var grid = document.getElementById("bookGrid");
    var list = filteredBooks();

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
          '<p data-layout="0">No handbooks match “' + escapeHtml(state.query) + '”.</p>' +
          '<button type="button" class="btn btn-outline btn-sm" id="clearSearchBtn">Reset filters</button>' +
        '</div>';
      var clr = document.getElementById("clearSearchBtn");
      if (clr) {
        clr.addEventListener("click", function () {
          state.query = "";
          state.category = "all";
          document.getElementById("searchInput").value = "";
          syncFilterPills();
          renderCollection();
        });
      }
      return;
    }

    grid.innerHTML = list.map(function (b) {
      var saved = isSaved(b.name);
      return (
        '<article class="book-tile-wrap">' +
          '<div class="book-stage" data-edition="' + b.vol + '" >' +
            '<button type="button" class="book-tile" data-open-book="' + escapeHtml(b.name) + '" aria-label="Open ' + escapeHtml(b.name) + ' handbook details">' +
              renderHardback(b, "is-shelf") +
            '</button>' +
            '<button type="button" class="tile-save-dot' + (saved ? " is-saved" : "") + '" data-save-book="' + escapeHtml(b.name) + '" aria-label="' + (saved ? "Remove " : "Save ") + escapeHtml(b.name) + '" aria-pressed="' + saved + '">' +
              bookmarkSvg(saved) +
            '</button>' +
          '</div>' +
          '<button type="button" class="book-tile" data-open-book="' + escapeHtml(b.name) + '">' +
            '<div class="tile-meta">' +
              '<div class="tile-kicker"><span>No. ' + b.vol + ' · ' + escapeHtml(b.catLabel) + '</span><span>Full book · $5</span></div>' +
              '<h3 class="tile-title">' + escapeHtml(b.name) + '</h3>' +
              '<p class="tile-desc">' + escapeHtml(b.sub) + '</p>' +
            '</div>' +
          '</button>' +
        '</article>'
      );
    }).join("");

    var openBtns = grid.querySelectorAll("[data-open-book]");
    for (var i = 0; i < openBtns.length; i++) {
      openBtns[i].addEventListener("click", onOpenBookClick);
    }

    var saveBtns = grid.querySelectorAll("[data-save-book]");
    for (var j = 0; j < saveBtns.length; j++) {
      saveBtns[j].addEventListener("click", function (e) {
        e.stopPropagation();
        toggleSaved(e.currentTarget.getAttribute("data-save-book"));
      });
    }
  }

  function syncFilterPills() {
    var pills = document.querySelectorAll("#categoryFilters .filter-pill");
    for (var i = 0; i < pills.length; i++) {
      var active = pills[i].getAttribute("data-cat") === state.category;
      pills[i].classList.toggle("is-active", active);
      pills[i].setAttribute("aria-selected", active ? "true" : "false");
    }
  }

  /* ==========================================================================
     BOOK DETAIL DIALOG
     ========================================================================== */
  function closeDialogSmooth(dialog) {
    if (!dialog || !dialog.open) return;
    if (prefersReducedMotion()) {
      dialog.classList.remove("is-closing");
      dialog.close();
      return;
    }
    if (dialog.classList.contains("is-closing")) return;
    dialog.classList.add("is-closing");
    window.setTimeout(function () {
      dialog.classList.remove("is-closing");
      if (dialog.open) dialog.close();
    }, 240);
  }

  function openBookDialog(name) {
    var book = getBookByName(name);
    var dialog = document.getElementById("bookDialog");
    var kicker = document.getElementById("bookModalKicker");
    var body = document.getElementById("bookDialogBody");
    var saved = isSaved(book.name);

    kicker.textContent = "Handbook No. " + book.vol + " · " + book.catLabel;

    var sylHtml = book.syllabus.map(function (item, idx) {
      return '<li><span>0' + (idx + 1) + '</span><div>' + escapeHtml(item) + '</div></li>';
    }).join("");

    body.innerHTML =
      '<div class="book-modal-grid">' +
        '<div class="book-modal-cover">' + renderHardback(book, "is-modal") + '</div>' +
        '<div>' +
          '<h2 class="modal-title" id="bookModalTitle">' + escapeHtml(book.name) + '</h2>' +
          '<p class="modal-desc">' + escapeHtml(book.desc) + '</p>' +
          '<div class="modal-specs">' +
            '<span>Edition 1.1</span>' +
            '<span>20-page free PDF</span>' +
            '<span>Full book · $5 USD</span>' +
          '</div>' +
          '<div class="modal-actions">' +
            '<a class="btn btn-ink btn-sm" href="' + escapeHtml(book.pdf) + '" target="_blank" rel="noopener">Read 20 free pages</a>' +
            '<a class="btn btn-vermilion btn-sm" href="' + escapeHtml(book.pdf) + '" download>Download preview</a>' +
            '<button type="button" class="btn btn-outline btn-sm" id="modalPracticeBtn">Practice</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="modalSaveBtn" aria-pressed="' + saved + '">' +
              bookmarkSvg(saved) + '<span>' + (saved ? "Saved" : "Save") + '</span>' +
            '</button>' +
          '</div>' +
          '<h3 class="syllabus-title">Inside this edition</h3>' +
          '<ol class="syllabus-list">' + sylHtml + '</ol>' +
        '</div>' +
      '</div>';

    var checkoutUrl = window.roundwiseCheckout?.(book.name);
    if (checkoutUrl) {
      var purchase = document.createElement("a");
      purchase.className = "btn btn-ink btn-sm";
      purchase.textContent = "Buy full PDF · $5 USD";
      purchase.href = checkoutUrl;
      purchase.rel = "noreferrer noopener";
      document.querySelector("#bookDialog .modal-actions").appendChild(purchase);
    }
    document.getElementById("modalPracticeBtn").addEventListener("click", function () {
      closeDialogSmooth(dialog);
      selectPracticeRole(book.name);
      document.getElementById("practice").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });

    document.getElementById("modalSaveBtn").addEventListener("click", function () {
      toggleSaved(book.name);
      var nowSaved = isSaved(book.name);
      var btn = document.getElementById("modalSaveBtn");
      btn.setAttribute("aria-pressed", nowSaved ? "true" : "false");
      btn.innerHTML = bookmarkSvg(nowSaved) + '<span>' + (nowSaved ? "Saved" : "Save") + '</span>';
    });

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  /* ==========================================================================
     SAVED HANDBOOKS DIALOG
     ========================================================================== */
  function openSavedDialog() {
    var dialog = document.getElementById("savedDialog");
    renderSavedDialogBody();
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function renderSavedDialogBody() {
    var body = document.getElementById("savedDialogBody");
    if (!state.saved.length) {
      body.innerHTML =
        '<div class="empty-state">' +
          '<p data-layout="1"><strong>No handbooks saved yet.</strong></p>' +
          '<p data-layout="2">Tap the bookmark icon on any handbook to keep it handy inside this browser.</p>' +
        '</div>';
      return;
    }

    body.innerHTML = '<div class="saved-list">' + state.saved.map(function (name) {
      var b = getBookByName(name);
      return (
        '<div class="saved-row">' +
          '<div class="saved-row-left">' +
            '<span class="saved-mini-swatch" data-edition="' + b.vol + '"  aria-hidden="true"></span>' +
            '<div>' +
              '<h3 class="saved-row-title">' + escapeHtml(b.name) + '</h3>' +
              '<p class="saved-row-sub">No. ' + b.vol + ' · ' + escapeHtml(b.catLabel) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="saved-row-actions">' +
            '<a class="btn btn-ink btn-sm" href="' + escapeHtml(b.pdf) + '" target="_blank" rel="noopener">Preview</a>' +
            '<button type="button" class="btn btn-outline btn-sm" data-saved-practice="' + escapeHtml(b.name) + '">Practice</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-saved-remove="' + escapeHtml(b.name) + '" aria-label="Remove ' + escapeHtml(b.name) + '">Remove</button>' +
          '</div>' +
        '</div>'
      );
    }).join("") + '</div>';

    var prBtns = body.querySelectorAll("[data-saved-practice]");
    for (var i = 0; i < prBtns.length; i++) {
      prBtns[i].addEventListener("click", function (e) {
        var r = e.currentTarget.getAttribute("data-saved-practice");
        closeDialogSmooth(document.getElementById("savedDialog"));
        selectPracticeRole(r);
        document.getElementById("practice").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
    }

    var rmBtns = body.querySelectorAll("[data-saved-remove]");
    for (var j = 0; j < rmBtns.length; j++) {
      rmBtns[j].addEventListener("click", function (e) {
        toggleSaved(e.currentTarget.getAttribute("data-saved-remove"));
        renderSavedDialogBody();
      });
    }
  }

  /* ==========================================================================
     PRACTICE MODE (Uses window.PRACTICE from practice.js)
     150 original questions · local progress · hints · timed challenge · rail
     ========================================================================== */
  var PROGRESS_KEY = "roundwise_practice_progress_v2";
  var TIMER_SECONDS = 180;
  var timerHandle = null;
  state.revealHint = false;
  state.timerLeft = TIMER_SECONDS;
  state.timerRunning = false;
  state.progress = loadProgress();

  function loadProgress() {
    try {
      var raw = localStorage.getItem(PROGRESS_KEY);
      var obj = raw && raw.length < 65536 ? JSON.parse(raw) : {};
      var clean = {};
      for (const {name} of BOOKS) {
        if (Array.isArray(obj?.[name])) {
          const valid = new Set((window.PRACTICE?.[name] || []).map(q => q.title));
          clean[name] = [...new Set(obj[name].filter(t => valid.has(t)))];
        }
      }
      return clean;
    } catch (e) {
      return {};
    }
  }

  function persistProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress));
    } catch (e) {}
  }

  function getRoleDone(roleName) {
    var arr = state.progress[roleName];
    return Array.isArray(arr) ? arr : [];
  }

  function isQuestionDone(roleName, title) {
    return getRoleDone(roleName).indexOf(title) !== -1;
  }

  function toggleQuestionDone(roleName, title) {
    if (!Array.isArray(state.progress[roleName])) {
      state.progress[roleName] = [];
    }
    var arr = state.progress[roleName];
    var idx = arr.indexOf(title);
    if (idx === -1) arr.push(title);
    else arr.splice(idx, 1);
    persistProgress();
    updateGlobalProgress();
    renderPracticeSelectors();
  }

  function updateGlobalProgress() {
    var totalAll = 0;
    var doneAll = 0;
    for (var i = 0; i < BOOKS.length; i++) {
      var items = getPracticeBank(BOOKS[i].name);
      totalAll += items.length;
      var doneList = getRoleDone(BOOKS[i].name);
      for (var j = 0; j < items.length; j++) {
        if (doneList.indexOf(items[j].title) !== -1) doneAll++;
      }
    }
    var pct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;
    var textEl = document.getElementById("practiceGlobalText");
    var barEl = document.getElementById("practiceGlobalBar");
    var wrapEl = document.getElementById("practiceGlobalBarWrap");
    if (textEl) textEl.textContent = doneAll + " / " + totalAll + " completed (" + pct + "%)";
    if (barEl) barEl.style.width = pct + "%";
    if (wrapEl) {
      wrapEl.setAttribute("aria-valuemax", String(totalAll));
      wrapEl.setAttribute("aria-valuenow", String(doneAll));
    }
  }

  function formatTimer(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  function stopTimer() {
    if (timerHandle !== null) {
      window.clearInterval(timerHandle);
      timerHandle = null;
    }
    state.timerRunning = false;
  }

  function resetTimer() {
    stopTimer();
    state.timerLeft = TIMER_SECONDS;
  }

  function syncTimerDom() {
    var bar = document.getElementById("practiceTimerBar");
    var readout = document.getElementById("timerReadout");
    var toggleBtn = document.getElementById("timerToggleBtn");
    if (readout) readout.textContent = formatTimer(state.timerLeft);
    if (bar) {
      bar.classList.toggle("is-running", state.timerRunning);
      bar.classList.toggle("is-urgent", state.timerLeft > 0 && state.timerLeft <= 30);
    }
    if (toggleBtn) toggleBtn.textContent = state.timerRunning ? "Pause" : (state.timerLeft === 0 ? "Done" : "Start");
  }

  function getPracticeBank(roleName) {
    var src = window.PRACTICE;
    if (src && Array.isArray(src[roleName]) && src[roleName].length) {
      return src[roleName];
    }
    return [];
  }

  function renderPracticeSelectors() {
    var sel = document.getElementById("roleSelect");
    var list = document.getElementById("roleList");

    sel.innerHTML = BOOKS.map(function (b) {
      var items = getPracticeBank(b.name);
      var dCnt = 0;
      var doneList = getRoleDone(b.name);
      for (var k = 0; k < items.length; k++) {
        if (doneList.indexOf(items[k].title) !== -1) dCnt++;
      }
      return '<option value="' + escapeHtml(b.name) + '"' + (b.name === state.practiceRole ? " selected" : "") + '>' + escapeHtml(b.name) + ' (' + dCnt + '/' + items.length + ')</option>';
    }).join("");

    list.innerHTML = BOOKS.map(function (b) {
      var items = getPracticeBank(b.name);
      var cnt = items.length;
      var doneList = getRoleDone(b.name);
      var dCnt = 0;
      for (var k = 0; k < items.length; k++) {
        if (doneList.indexOf(items[k].title) !== -1) dCnt++;
      }
      var allDone = cnt > 0 && dCnt === cnt;
      var active = b.name === state.practiceRole;
      return (
        '<button type="button" class="role-chip' + (active ? " is-active" : "") + '" data-practice-role="' + escapeHtml(b.name) + '">' +
          '<span class="role-chip-left">' +
            '<span class="role-swatch" data-edition="' + b.vol + '"  aria-hidden="true"></span>' +
            '<span>' + escapeHtml(b.name) + '</span>' +
          '</span>' +
          '<span class="role-chip-count' + (allDone ? " is-done" : "") + '">' + (cnt ? (dCnt + "/" + cnt) : "–") + '</span>' +
        '</button>'
      );
    }).join("");

    var chips = list.querySelectorAll("[data-practice-role]");
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function (e) {
        selectPracticeRole(e.currentTarget.getAttribute("data-practice-role"));
      });
    }
    updateGlobalProgress();
  }

  function selectPracticeRole(roleName) {
    state.practiceRole = roleName;
    state.practiceIndex = 0;
    state.revealHint = false;
    state.revealAnswer = false;
    state.revealFollow = false;
    state.revealReply = false;
    resetTimer();
    renderPracticeSelectors();
    renderPracticeCard(true);
  }

  function renderPracticeCard(animateSwap) {
    var card = document.getElementById("practiceCard");
    var book = getBookByName(state.practiceRole);
    var items = getPracticeBank(state.practiceRole);

    if (!items.length) {
      card.innerHTML =
        '<div class="practice-empty">' +
          '<p data-layout="3"><strong>No practice items loaded for ' + escapeHtml(state.practiceRole) + '.</strong></p>' +
          '<p data-layout="4">Place <code>practice.js</code> beside <code>index.html</code> to unlock interactive drills, or open the free PDF preview below.</p>' +
          '<a class="btn btn-ink btn-sm" href="' + escapeHtml(book.pdf) + '" target="_blank" rel="noopener">Read 20 free pages</a>' +
        '</div>';
      return;
    }

    var idx = ((state.practiceIndex % items.length) + items.length) % items.length;
    state.practiceIndex = idx;
    var item = items[idx];
    var doneList = getRoleDone(state.practiceRole);
    var qDone = isQuestionDone(state.practiceRole, item.title);
    var roleDoneCount = 0;
    for (var d = 0; d < items.length; d++) {
      if (doneList.indexOf(items[d].title) !== -1) roleDoneCount++;
    }
    var roleComplete = roleDoneCount === items.length;

    var hintText = item.hint || "Clarify constraints first, walk through one concrete numeric or edge case, then explain the trade-off.";

    var railHtml = '<div class="q-rail" role="tablist" aria-label="Jump to question">';
    for (var r = 0; r < items.length; r++) {
      var rDone = doneList.indexOf(items[r].title) !== -1;
      var cls = "q-pill" + (r === idx ? " is-current" : "") + (rDone ? " is-done" : "");
      railHtml += '<button type="button" class="' + cls + '" data-jump-q="' + r + '" role="tab" aria-selected="' + (r === idx) + '" aria-label="Question ' + (r + 1) + (rDone ? " completed" : "") + '">' + String(r + 1).padStart(2, "0") + '</button>';
    }
    railHtml += '</div>';

    var html =
      '<div class="practice-card-top">' +
        '<span class="practice-badge">' +
          '<span class="role-swatch" data-edition="' + book.vol + '"  aria-hidden="true"></span>' +
          escapeHtml(book.name) +
        '</span>' +
        '<div data-layout="5">' +
          '<div class="practice-timer-bar' + (state.timerRunning ? " is-running" : "") + (state.timerLeft > 0 && state.timerLeft <= 30 ? " is-urgent" : "") + '" id="practiceTimerBar" aria-label="3 minute practice timer">' +
            '<span class="timer-readout" id="timerReadout">' + formatTimer(state.timerLeft) + '</span>' +
            '<button type="button" class="timer-btn" id="timerToggleBtn">' + (state.timerRunning ? "Pause" : "Start") + '</button>' +
            '<button type="button" class="timer-btn is-ghost" id="timerResetBtn" aria-label="Reset timer">Reset</button>' +
          '</div>' +
          '<span class="practice-progress">' + (idx + 1) + ' / ' + items.length + '</span>' +
        '</div>' +
      '</div>' +
      railHtml;

    if (roleComplete) {
      var curBookIdx = BOOKS.findIndex(function (b) { return b.name === state.practiceRole; });
      var nextBook = BOOKS[(curBookIdx + 1) % BOOKS.length];
      html +=
        '<div class="role-complete-banner">' +
          '<span><strong>All ' + items.length + ' questions completed in ' + escapeHtml(book.name) + '!</strong> Solid work.</span>' +
          '<button type="button" class="btn btn-ink btn-sm" id="nextRoleBtn">Try ' + escapeHtml(nextBook.name) + '</button>' +
        '</div>';
    }

    html +=
      '<p class="practice-topic">' + escapeHtml(item.title || "Practice Case") + '</p>' +
      '<h3 class="practice-question">' + escapeHtml(item.question || "") + '</h3>' +
      '<div class="practice-controls">' +
        '<button type="button" class="btn btn-ink btn-sm" id="toggleAnswerBtn">' + (state.revealAnswer ? "Hide answer" : "Reveal answer") + '</button>' +
        '<button type="button" class="btn btn-outline btn-sm" id="toggleHintBtn">' + (state.revealHint ? "Hide hint" : "Hint") + '</button>' +
        (item.follow
          ? '<button type="button" class="btn btn-outline btn-sm" id="toggleFollowBtn">' + (state.revealFollow ? "Hide follow-up" : "Follow-up") + '</button>'
          : '') +
        '<button type="button" class="btn btn-outline btn-sm' + (qDone ? " btn-done" : "") + '" id="toggleDoneBtn" aria-pressed="' + qDone + '">' + (qDone ? "Practiced ✓" : "Mark practiced") + '</button>' +
      '</div>';

    if (state.revealHint) {
      html +=
        '<div class="practice-panel is-hint">' +
          '<div class="practice-panel-label">Hint</div>' +
          '<p>' + escapeHtml(hintText) + '</p>' +
        '</div>';
    }

    if (state.revealAnswer) {
      html +=
        '<div class="practice-panel">' +
          '<div class="practice-panel-label">One way to answer</div>' +
          '<p>' + escapeHtml(item.answer || "") + '</p>' +
        '</div>';
    }

    if (state.revealFollow && item.follow) {
      html +=
        '<div class="practice-panel is-follow">' +
          '<div class="practice-panel-label">Follow-up</div>' +
          '<p>' + escapeHtml(item.follow) + '</p>' +
          (item.reply
            ? (state.revealReply
                ? '<div class="practice-reply"><div class="practice-panel-label">Follow-up answer</div><p>' + escapeHtml(item.reply) + '</p></div>'
                : '<div data-layout="6"><button type="button" class="btn btn-vermilion btn-sm" id="toggleReplyBtn">Reveal follow-up answer</button></div>')
            : '') +
        '</div>';
    }

    html +=
      '<div class="practice-footer-nav">' +
        '<div data-layout="7">' +
          '<button type="button" class="btn btn-outline btn-sm" id="prevQBtn">Previous</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="nextQBtn">Next question</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="randomQBtn">Shuffle</button>' +
        '</div>' +
        '<a class="btn btn-outline btn-sm" href="' + escapeHtml(book.pdf) + '" target="_blank" rel="noopener">Free 20-page PDF</a>' +
      '</div>';

    card.innerHTML = html;

    if (animateSwap && !prefersReducedMotion()) {
      card.classList.remove("is-swapping");
      void card.offsetWidth;
      card.classList.add("is-swapping");
    }

    var jumpBtns = card.querySelectorAll("[data-jump-q]");
    for (var j = 0; j < jumpBtns.length; j++) {
      jumpBtns[j].addEventListener("click", function (e) {
        state.practiceIndex = parseInt(e.currentTarget.getAttribute("data-jump-q"), 10) || 0;
        state.revealHint = false;
        state.revealAnswer = false;
        state.revealFollow = false;
        state.revealReply = false;
        resetTimer();
        renderPracticeCard(true);
      });
    }

    document.getElementById("timerToggleBtn").addEventListener("click", function () {
      if (state.timerRunning) {
        stopTimer();
        syncTimerDom();
        return;
      }
      if (state.timerLeft <= 0) state.timerLeft = TIMER_SECONDS;
      state.timerRunning = true;
      syncTimerDom();
      timerHandle = window.setInterval(function () {
        if (state.timerLeft > 0) {
          state.timerLeft--;
          syncTimerDom();
        } else {
          stopTimer();
          syncTimerDom();
        }
      }, 1000);
    });

    document.getElementById("timerResetBtn").addEventListener("click", function () {
      resetTimer();
      syncTimerDom();
    });

    document.getElementById("toggleHintBtn").addEventListener("click", function () {
      state.revealHint = !state.revealHint;
      renderPracticeCard();
    });

    document.getElementById("toggleAnswerBtn").addEventListener("click", function () {
      state.revealAnswer = !state.revealAnswer;
      renderPracticeCard();
    });

    document.getElementById("toggleDoneBtn").addEventListener("click", function () {
      toggleQuestionDone(state.practiceRole, item.title);
      renderPracticeCard();
    });

    var nrBtn = document.getElementById("nextRoleBtn");
    if (nrBtn) {
      nrBtn.addEventListener("click", function () {
        var curBookIdx = BOOKS.findIndex(function (b) { return b.name === state.practiceRole; });
        selectPracticeRole(BOOKS[(curBookIdx + 1) % BOOKS.length].name);
      });
    }

    var fBtn = document.getElementById("toggleFollowBtn");
    if (fBtn) {
      fBtn.addEventListener("click", function () {
        state.revealFollow = !state.revealFollow;
        if (!state.revealFollow) state.revealReply = false;
        renderPracticeCard();
      });
    }

    var rBtn = document.getElementById("toggleReplyBtn");
    if (rBtn) {
      rBtn.addEventListener("click", function () {
        state.revealReply = true;
        renderPracticeCard();
      });
    }

    document.getElementById("prevQBtn").addEventListener("click", function () {
      state.practiceIndex = (state.practiceIndex - 1 + items.length) % items.length;
      state.revealHint = false;
      state.revealAnswer = false;
      state.revealFollow = false;
      state.revealReply = false;
      resetTimer();
      renderPracticeCard(true);
    });

    document.getElementById("nextQBtn").addEventListener("click", function () {
      state.practiceIndex = (state.practiceIndex + 1) % items.length;
      state.revealHint = false;
      state.revealAnswer = false;
      state.revealFollow = false;
      state.revealReply = false;
      resetTimer();
      renderPracticeCard(true);
    });

    document.getElementById("randomQBtn").addEventListener("click", function () {
      var nextIdx = idx;
      if (items.length > 1) {
        while (nextIdx === idx) {
          nextIdx = Math.floor(Math.random() * items.length);
        }
      }
      state.practiceIndex = nextIdx;
      state.revealHint = false;
      state.revealAnswer = false;
      state.revealFollow = false;
      state.revealReply = false;
      resetTimer();
      renderPracticeCard(true);
    });
  }

  function setupScrollReveals() {
    if (prefersReducedMotion() || typeof window.IntersectionObserver !== "function") {
      return;
    }
    var targets = document.querySelectorAll(
      ".section-head, .toolbar, .practice-shell, .about-copy, .about-pillars, .maker-signature, .faq-list, .footer-inner"
    );
    if (!targets.length) return;

    document.documentElement.classList.add("js-reveal");
    for (var i = 0; i < targets.length; i++) {
      targets[i].setAttribute("data-reveal", "");
    }

    var observer = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add("is-revealed");
          observer.unobserve(entries[j].target);
        }
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    for (var k = 0; k < targets.length; k++) {
      observer.observe(targets[k]);
    }
  }

  /* ==========================================================================
     BOOTSTRAP & EVENT WIRING
     ========================================================================== */
  function init() {
    updateSavedHeader();
    renderHeroFan();
    renderCollection();
    renderPracticeSelectors();
    renderPracticeCard();
    setupScrollReveals();

    // Hero fan controls + keyboard arrow navigation
    document.getElementById("fanPrev").addEventListener("click", function () {
      state.featuredIndex = (state.featuredIndex - 1 + BOOKS.length) % BOOKS.length;
      renderHeroFan("prev");
    });
    document.getElementById("fanNext").addEventListener("click", function () {
      state.featuredIndex = (state.featuredIndex + 1) % BOOKS.length;
      renderHeroFan("next");
    });
    var heroStage = document.querySelector(".hero-stage");
    if (heroStage) {
      heroStage.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          state.featuredIndex = (state.featuredIndex - 1 + BOOKS.length) % BOOKS.length;
          renderHeroFan("prev");
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          state.featuredIndex = (state.featuredIndex + 1) % BOOKS.length;
          renderHeroFan("next");
        }
      });
    }

    // Try a question jump (guarded for optional legacy button)
    var tryBtn = document.getElementById("tryQuestionBtn");
    if (tryBtn) {
      tryBtn.addEventListener("click", function () {
        selectPracticeRole(BOOKS[state.featuredIndex].name);
        document.getElementById("practice").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
    }

    // Category filter pills
    var pills = document.querySelectorAll("#categoryFilters .filter-pill");
    for (var i = 0; i < pills.length; i++) {
      pills[i].addEventListener("click", function (e) {
        state.category = e.currentTarget.getAttribute("data-cat");
        syncFilterPills();
        renderCollection();
      });
    }

    // Search input
    document.getElementById("searchInput").addEventListener("input", function (e) {
      state.query = e.target.value;
      renderCollection();
    });

    // Role select (mobile + desktop synced)
    document.getElementById("roleSelect").addEventListener("change", function (e) {
      selectPracticeRole(e.target.value);
    });

    // Dialog open/close + backdrop click dismissal + smooth Escape cancel
    document.getElementById("openSavedBtn").addEventListener("click", openSavedDialog);
    document.getElementById("closeBookDialog").addEventListener("click", function () {
      closeDialogSmooth(document.getElementById("bookDialog"));
    });
    document.getElementById("closeSavedDialog").addEventListener("click", function () {
      closeDialogSmooth(document.getElementById("savedDialog"));
    });

    var dialogs = document.querySelectorAll("dialog.editorial-dialog");
    for (var d = 0; d < dialogs.length; d++) {
      dialogs[d].addEventListener("click", function (e) {
        if (e.target === e.currentTarget) {
          closeDialogSmooth(e.currentTarget);
        }
      });
      dialogs[d].addEventListener("cancel", function (e) {
        e.preventDefault();
        closeDialogSmooth(e.currentTarget);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

(() => {
 const nav=document.querySelector('#mainMenu'), button=document.querySelector('.menu-toggle');
 const show=open=>{nav.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open))};
 button.addEventListener('click',()=>show(!nav.classList.contains('open')));
 document.addEventListener('click',e=>{if(!button.contains(e.target))show(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){show(false);button.focus()}});
})();
