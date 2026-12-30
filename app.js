/* ============================================================================
   NOOR AFIFA — INTERACTIVE PORTFOLIO LOGIC
   All case-study metrics match verified synthetic CSV outputs in PROJECTS-ANSWER-KEY.md
   ============================================================================ */

(() => {
  "use strict";

  // 1. Scroll progress bar & active nav
  const progressBar = document.getElementById("progressBar");
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0}%`;

    let activeId = "";
    sections.forEach(sec => {
      if (scrollTop >= sec.offsetTop - 160) activeId = sec.id;
    });
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
  }, { passive: true });

  // 2. Warm Cream / Espresso Dark theme toggle
  const html = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  const applyTheme = (mode) => {
    html.setAttribute("data-theme", mode);
    const isDark = mode === "espresso";
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeLabel.textContent = isDark ? "Warm Sand" : "Walnut";
    localStorage.setItem("noor-theme", mode);
  };
  applyTheme(localStorage.getItem("noor-theme") || "warm");
  themeBtn.addEventListener("click", () => {
    applyTheme(html.getAttribute("data-theme") === "espresso" ? "warm" : "espresso");
  });

  // 3. Scroll reveal & KPI counter animation
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll("[data-count]").forEach(c => {
          if (!c.dataset.done) { c.dataset.done = "1"; animateCounter(c); }
        });
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

  // 4. Story Timeline Tabs
  const chapters = {
    altruist: {
      title: "Altruist India Pvt. Ltd. — Tanishq",
      meta: "Sep 2024 – Aug 2025  ·  Business Development Associate",
      highlight: "150% lead target (12 vs 8/day) · 95%+ QA · 90%+ CSAT",
      saw: "Customer enquiries poured in across 100+ daily interactions, often clustering right around sharp gold price swings.",
      did: "Built structured Excel trackers with conditional formatting, validated Salesforce CRM records, and grouped recurring issues.",
      changed: "Spotted and escalated a surge in digital gold transaction complaints to the tech team — turning raw tickets into fixes."
    },
    bca: {
      title: "Bachelor of Computer Applications",
      meta: "Graduated Aug 2025  ·  Shridevi Degree College, Tumkur",
      highlight: "CGPA 9.1 / 10  ·  Strong analytical & database foundations",
      saw: "Working full-time while finishing a technical degree taught me to value clarity, clean logic, and disciplined prioritisation.",
      did: "Built foundations in relational databases, SQL querying, programming logic, and structured problem solving.",
      changed: "Combined academic rigour with real operations pressure — bridging how databases work with how teams actually decide."
    },
    sagility: {
      title: "Sagility India — Resolution Team",
      meta: "Jan 2026 – Sep 2026  ·  Process Consultant – Operations",
      highlight: "90+ active queue · 30-day SLA · 95%+ quality scores",
      saw: "Complex healthcare appeals and claim payment discrepancies pile up quickly when ageing deadlines aren't tracked tightly.",
      did: "Reconciled claim amounts against records, tracked backlog ageing in Excel, and flagged recurring grievance patterns and Power BI template errors.",
      changed: "Kept 90+ active cases visible and prioritised by breach risk while upholding 95%+ quality and raising corrective escalations."
    },
    next: {
      title: "Ready for Full-Time Data Analytics",
      meta: "Bengaluru, India  ·  Available for Data / Ops / BI Analyst Roles",
      highlight: "Excel Power Query · SQL · Power BI · Python (Pandas)",
      saw: "Teams don't just need more charts — they need analysts who understand SLAs, revenue leaks, and human workflows.",
      did: "Built two deep portfolio labs (manufacturing BI & healthcare breach prediction) with full ETL, SQL CTEs, dashboards, and logistic regression.",
      changed: "Ready to turn messy operational data into crisp recommendations your stakeholders can act on immediately."
    }
  };

  const chapterCard = document.getElementById("chapterCard");
  const renderChapter = (key) => {
    const c = chapters[key];
    chapterCard.innerHTML = `
      <div class="chapter-role">
        <h3>${c.title}</h3>
        <div class="meta">${c.meta}</div>
        <span class="chapter-highlight">${c.highlight}</span>
      </div>
      <div class="chapter-pillars">
        <div class="pillar"><span>What I Saw</span><p>${c.saw}</p></div>
        <div class="pillar"><span>How I Analysed It</span><p>${c.did}</p></div>
        <div class="pillar"><span>What Changed</span><p>${c.changed}</p></div>
      </div>`;
  };
  renderChapter("altruist");

  document.querySelectorAll(".chapter-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".chapter-tab").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderChapter(btn.dataset.chapter);
    });
  });

  // 5. Lab Switcher
  document.querySelectorAll(".lab-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".lab-pill").forEach(p => {
        p.classList.remove("active");
        p.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".lab-panel").forEach(panel => panel.classList.remove("active"));
      pill.classList.add("active");
      pill.setAttribute("aria-selected", "true");
      document.getElementById(`lab-${pill.dataset.lab}`).classList.add("active");
    });
  });

  // 6. DORM FURNITURE — Widget A: Speed-to-Lead Gauge
  const speedData = {
    lt2:    { rate: 65.3, n: 678, won: 443, color: "var(--sage)",       note: "Replying within <strong>2 hours</strong> converts at <strong>3.2×</strong> the rate of waiting over a day." },
    "2to12":{ rate: 52.7, n: 700, won: 369, color: "var(--sage)",       note: "Still strong — but delaying past 2 hours already leaves <strong>12.6 percentage points</strong> of conversion on the table." },
    "12to24":{rate: 34.6, n: 494, won: 171, color: "var(--gold)",       note: "Nearly half the buyer momentum cools off inside <strong>12–24 hours</strong> as buyers compare quotes." },
    "24plus":{rate: 20.4, n: 431, won: 88,  color: "var(--terracotta)", note: "After 24 hours, <strong>4 out of 5 leads</strong> are lost — fast SLA rules outperform bigger ad spend." }
  };
  const circ = 2 * Math.PI * 50;
  const arc = document.getElementById("speedGaugeArc");
  const txt = document.getElementById("speedGaugeText");
  const updateSpeed = (k) => {
    const d = speedData[k];
    arc.style.strokeDashoffset = (circ * (1 - d.rate / 100)).toFixed(2);
    arc.style.stroke = d.color;
    txt.textContent = `${d.rate}%`;
    document.getElementById("speedN").textContent = d.n;
    document.getElementById("speedWon").textContent = d.won;
    document.getElementById("speedInsight").innerHTML = d.note;
  };
  updateSpeed("lt2");
  document.querySelectorAll("#speedButtons .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#speedButtons .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateSpeed(btn.dataset.speed);
    });
  });

  // 7. DORM FURNITURE — Widget B: Factory Stage Bottleneck Toggle
  const stagesOff = [
    { name: "Cutting", val: 2.83, hot: false },
    { name: "Welding", val: 6.71, hot: false },
    { name: "Grinding", val: 2.70, hot: false },
    { name: "Powder Coating", val: 6.40, hot: false },
    { name: "Assembly", val: 2.15, hot: false },
    { name: "Quality Check", val: 1.40, hot: false }
  ];
  const stagesPeak = [
    { name: "Cutting", val: 2.93, hot: false },
    { name: "Welding (1.74×)", val: 11.65, hot: true },
    { name: "Grinding", val: 2.87, hot: false },
    { name: "Powder Coat (1.73×)", val: 11.07, hot: true },
    { name: "Assembly", val: 2.26, hot: false },
    { name: "Quality Check", val: 1.49, hot: false }
  ];
  const renderBars = (containerId, items, maxVal, formatVal, wide = false) => {
    const el = document.getElementById(containerId);
    el.innerHTML = items.map(it => {
      const pct = Math.max(4, (it.val / maxVal) * 100);
      const cls = it.hot ? "hot" : (it.gold ? "gold" : "");
      return `
        <div class="bar-row ${wide ? "wide-lbl" : ""}">
          <span class="bar-label" title="${it.name}">${it.name}</span>
          <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct.toFixed(1)}%"></div></div>
          <span class="bar-val">${formatVal(it.val, it)}</span>
        </div>`;
    }).join("");
  };
  const updateSeason = (s) => {
    const banner = document.getElementById("seasonSlaBanner");
    if (s === "peak") {
      banner.classList.add("alert");
      banner.innerHTML = "Order SLA breach rate: <strong>7.7%</strong> (586 peak orders — <strong>12.8× higher!</strong>)";
      renderBars("stageBars", stagesPeak, 12.5, v => `${v.toFixed(2)} h`);
    } else {
      banner.classList.remove("alert");
      banner.innerHTML = "Order SLA breach rate: <strong>0.6%</strong> (524 off-peak orders)";
      renderBars("stageBars", stagesOff, 12.5, v => `${v.toFixed(2)} h`);
    }
  };
  updateSeason("off");
  document.querySelectorAll("#seasonButtons .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#seasonButtons .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateSeason(btn.dataset.season);
    });
  });

  // 8. DORM FURNITURE — Widget C: Margin Erosion by Segment
  const marginData = [
    { name: "Hospital", val: 22.20, hot: true },
    { name: "College / Univ.", val: 19.27, hot: true },
    { name: "PG / Hostel", val: 16.27, gold: true },
    { name: "Corporate", val: 5.26, hot: false },
    { name: "Hotel", val: 4.13, hot: false }
  ];
  renderBars("marginBars", marginData, 24, v => `₹${v.toFixed(2)}L`);

  // 9. DORM FURNITURE — Widget D: Claims Pareto Toggle
  const paretoVol = [
    { name: "Powder Coat Scratches", val: 136, hot: true },
    { name: "Missing Hardware", val: 100, gold: true },
    { name: "Invoice / GST Discrep.", val: 78, hot: true },
    { name: "Resold Mattress Issue", val: 66, hot: false },
    { name: "Weld Joint Defect", val: 41, hot: false }
  ];
  const paretoBr = [
    { name: "Invoice / GST Discrep.", val: 25, hot: true },
    { name: "Weld Joint Defect", val: 20, hot: true },
    { name: "Powder Coat Scratches", val: 16, hot: true },
    { name: "Missing Hardware", val: 0, hot: false },
    { name: "Resold Mattress Issue", val: 0, hot: false }
  ];
  const updatePareto = (mode) => {
    const note = document.getElementById("dormParetoNote");
    if (mode === "volume") {
      renderBars("dormParetoBars", paretoVol, 145, v => `${v} tkts`);
      note.innerHTML = "Top 3 categories drive <strong>62.3%</strong> of post-delivery ticket volume.";
    } else {
      renderBars("dormParetoBars", paretoBr, 28, v => `${v} late`);
      note.innerHTML = "Plot twist: <strong>100% of all 61 SLA breaches</strong> come from just 3 root causes — missing hardware causes 0 late closures!";
    }
  };
  updatePareto("volume");
  document.querySelectorAll("#paretoButtons .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#paretoButtons .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updatePareto(btn.dataset.pareto);
    });
  });

  // 10. HEALTHCARE CLAIMS — Driver Toggle & Pareto
  const drivers = {
    workload: {
      riskVal: "52.3%", riskLbl: "4 Overloaded Examiners", riskSub: "Queues of 88–128 active cases",
      safeVal: "17.8%", safeLbl: "Remaining 14 Examiners", safeSub: "Balanced queues (48–87 cases)",
      note: "Workload skew creates a <strong>2.9× higher SLA breach rate</strong> — capping queues at ≤85 cases unlocks immediate relief."
    },
    docs: {
      riskVal: "52.3%", riskLbl: "Missing Docs at Intake", riskSub: "Repeated back-and-forth delays",
      safeVal: "27.4%", safeLbl: "Complete Docs at Intake", safeSub: "Faster review & closure cycle",
      note: "Incomplete intake paperwork drives a <strong>1.9× jump in SLA breaches</strong> — automated Day-5 nudges stop stalled appeals."
    }
  };
  const updateDriver = (k) => {
    const d = drivers[k];
    document.getElementById("driverCompare").innerHTML = `
      <div class="driver-box risk"><strong>${d.riskVal}</strong><span>${d.riskLbl}</span><small>${d.riskSub}</small></div>
      <div class="driver-box safe"><strong>${d.safeVal}</strong><span>${d.safeLbl}</span><small>${d.safeSub}</small></div>`;
    document.getElementById("driverNote").innerHTML = d.note;
  };
  updateDriver("workload");
  document.querySelectorAll("#driverButtons .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#driverButtons .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateDriver(btn.dataset.driver);
    });
  });

  const hcCategories = [
    { name: "Claim Amount / Payment Variation", val: 585, hot: true },
    { name: "Coverage Denial Appeal", val: 492, hot: true },
    { name: "Hospital Care & Treatment Grievance", val: 334, gold: true },
    { name: "All Other 5 Categories Combined", val: 789, hot: false }
  ];
  renderBars("hcParetoBars", hcCategories, 820, v => `${v} (${((v/2200)*100).toFixed(1)}%)`, true);

  // 11. TATA iQ / GELDIUM — Interactive EDA Explorer (Exact ChatGPT-verified Excel outputs)
  const geldiumDims = {
    credit: {
      note: "Counterintuitive paradox: <strong>Excellent credit scores (800+) hit 23.33% delinquency</strong> — nearly 9 points above Poor (&lt;580). Score alone misses real payment risk!",
      items: [
        { name: "Excellent (800+)", val: 23.33, sub: "14/60", hot: true },
        { name: "Good (670–739)", val: 17.46, sub: "11/63", gold: true },
        { name: "Fair (580–669)", val: 16.25, sub: "13/80", hot: false },
        { name: "Poor (<580)", val: 14.40, sub: "35/243", hot: false },
        { name: "Very Good (740–799)", val: 12.96, sub: "7/54", hot: false }
      ]
    },
    card: {
      note: "<strong>Business cards (21.30%)</strong> and <strong>Student cards (17.86%)</strong> drive the highest delinquency — nearly 2× Platinum (11.84%).",
      items: [
        { name: "Business", val: 21.30, sub: "23/108", hot: true },
        { name: "Student", val: 17.86, sub: "20/112", gold: true },
        { name: "Gold", val: 14.41, sub: "17/118", hot: false },
        { name: "Standard", val: 12.79, sub: "11/86", hot: false },
        { name: "Platinum", val: 11.84, sub: "9/76", hot: false }
      ]
    },
    emp: {
      note: "<strong>Unemployed customers hit 19.35%</strong> (+3.10 pp above Employed &amp; Self-Employed), while Retired customers sit lowest at 11.49%.",
      items: [
        { name: "UnEmployed", val: 19.35, sub: "18/93", hot: true },
        { name: "Employed", val: 16.25, sub: "39/240", gold: true },
        { name: "Self-Employed", val: 16.25, sub: "13/80", hot: false },
        { name: "Retired", val: 11.49, sub: "10/87", hot: false }
      ]
    },
    loc: {
      note: "<strong>Los Angeles (19.63%)</strong> tops all cities — 7.67 percentage points higher than New York (11.96%).",
      items: [
        { name: "Los Angeles", val: 19.63, sub: "21/107", hot: true },
        { name: "Houston", val: 16.84, sub: "16/95", gold: true },
        { name: "Phoenix", val: 16.50, sub: "17/103", hot: false },
        { name: "Chicago", val: 14.56, sub: "15/103", hot: false },
        { name: "New York", val: 11.96, sub: "11/92", hot: false }
      ]
    },
    age: {
      note: "<strong>Middle-aged borrowers (45–59) peak at 19.86%</strong>, outpacing Adults (30–44) at 13.08% by 6.78 percentage points.",
      items: [
        { name: "Middle-aged (45–59)", val: 19.86, sub: "29/146", hot: true },
        { name: "Seniors (60+)", val: 15.20, sub: "19/125", gold: true },
        { name: "Young Adults (18–29)", val: 15.15, sub: "15/99", hot: false },
        { name: "Adults (30–44)", val: 13.08, sub: "17/130", hot: false }
      ]
    }
  };
  const updateGeldium = (dim) => {
    const d = geldiumDims[dim];
    renderBars("geldiumBars", d.items, 26, (v, it) => `${v.toFixed(2)}% (${it.sub})`, true);
    document.getElementById("geldiumNote").innerHTML = d.note;
  };
  updateGeldium("credit");
  document.querySelectorAll("#geldiumButtons .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#geldiumButtons .seg-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      updateGeldium(btn.dataset.gdim);
    });
  });

  // 12. Skills filter
  document.querySelectorAll("#skillFilters .filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#skillFilters .filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const filter = chip.dataset.filter;
      document.querySelectorAll("#skillsDeck .skill-card").forEach(card => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.cat !== filter);
      });
    });
  });

  // 12. Copy email with warm toast
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };
  document.querySelectorAll(".copy-email-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} — talk soon! ✦`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });
})();
