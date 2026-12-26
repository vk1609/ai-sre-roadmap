(() => {
  const DATA = window.ROADMAP_DATA;
  const STORAGE_KEY = "ai_sre_roadmap_progress_v1";
  const THEME_KEY = "ai_sre_roadmap_theme_v1";
  const STATUS_OPTIONS = ["Not Started", "In Progress", "Done"];

  const defaultState = {
    weeks: {},
    notes: {},
    resources: {},
    week1: {}
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        weeks: parsed.weeks || {},
        notes: parsed.notes || {},
        resources: parsed.resources || {},
        week1: parsed.week1 || {}
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  let activeMonth = "All";

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
    updateKPIs();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function statusClass(val) {
    if (val === "Done") return "done";
    if (val === "In Progress") return "in-progress";
    return "not-started";
  }

  function makeStatusSelect(currentVal, onChange) {
    const sel = document.createElement("select");
    sel.className = `status-select ${statusClass(currentVal)}`;
    sel.setAttribute("aria-label", "Status");
    STATUS_OPTIONS.forEach((optVal) => {
      const opt = document.createElement("option");
      opt.value = optVal;
      opt.textContent = optVal;
      if (optVal === currentVal) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", () => {
      sel.className = `status-select ${statusClass(sel.value)}`;
      onChange(sel.value);
    });
    return sel;
  }

  // Links
  document.getElementById("sheetLinkBtn").href = DATA.sheetUrl;
  document.getElementById("footerSheetLink").href = DATA.sheetUrl;
  document.getElementById("footerFolderLink").href = DATA.driveFolderUrl;

  // Theme
  const themeBtn = document.getElementById("themeToggle");
  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      themeBtn.textContent = "☀️ Light";
    } else {
      document.documentElement.removeAttribute("data-theme");
      themeBtn.textContent = "🌙 Dark";
    }
  }
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  document.getElementById("printBtn").addEventListener("click", () => window.print());

  // Tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  function switchTab(tabId) {
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
    if (location.hash !== `#${tabId}`) {
      history.replaceState(null, "", `#${tabId}`);
    }
  }
  tabButtons.forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
  const initialHash = location.hash.replace("#", "");
  if (["overview", "roadmap", "resources", "stackmap", "week1"].includes(initialHash)) {
    switchTab(initialHash);
  }

  // Render Overview
  function renderOverview() {
    const milestonesGrid = document.getElementById("milestonesGrid");
    DATA.milestones.forEach((m) => {
      const card = document.createElement("div");
      card.className = "card";
      const tag = document.createElement("div");
      tag.className = "milestone-tag";
      tag.textContent = `${m.month} • ${m.weeks}`;
      const h3 = document.createElement("h3");
      h3.textContent = m.title;
      const p = document.createElement("p");
      p.textContent = m.desc;
      card.append(tag, h3, p);
      milestonesGrid.appendChild(card);
    });

    const profileList = document.getElementById("profileList");
    DATA.profile.forEach(([k, v]) => {
      const dt = document.createElement("dt");
      dt.textContent = k;
      const dd = document.createElement("dd");
      dd.textContent = v;
      profileList.append(dt, dd);
    });

    const rulesList = document.getElementById("rulesList");
    DATA.rules.forEach((r) => {
      const wrap = document.createElement("div");
      const title = document.createElement("div");
      title.style.fontWeight = "700";
      title.style.fontSize = "14px";
      title.textContent = r.title;
      const desc = document.createElement("div");
      desc.style.fontSize = "13.5px";
      desc.style.color = "var(--text-muted)";
      desc.textContent = r.desc;
      wrap.append(title, desc);
      rulesList.appendChild(wrap);
    });
  }

  // Render Roadmap
  function renderRoadmap() {
    const list = document.getElementById("weekList");
    list.innerHTML = "";
    const statusFilter = document.getElementById("roadmapStatusFilter").value;
    const query = document.getElementById("roadmapSearch").value.trim().toLowerCase();

    const filtered = DATA.weeks.filter((w) => {
      const st = state.weeks[w.id] || "Not Started";
      if (activeMonth !== "All" && w.month !== activeMonth) return false;
      if (statusFilter !== "All" && st !== statusFilter) return false;
      if (query) {
        const hay = `${w.month} ${w.week} ${w.theme} ${w.topics} ${w.lab} ${state.notes[w.id] || ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "empty";
      empty.textContent = "No weeks match your current filters.";
      list.appendChild(empty);
      return;
    }

    filtered.forEach((w) => {
      const st = state.weeks[w.id] || "Not Started";
      const card = document.createElement("article");
      card.className = `week-card status-${statusClass(st)}`;

      const head = document.createElement("div");
      head.className = "week-head";

      const titleWrap = document.createElement("div");
      titleWrap.className = "week-title-wrap";

      const badges = document.createElement("div");
      badges.className = "week-badges";
      const bMonth = document.createElement("span");
      bMonth.className = "badge badge-month";
      bMonth.textContent = `${w.month} • ${w.week}`;
      const bHrs = document.createElement("span");
      bHrs.className = "badge badge-hours";
      bHrs.textContent = `${w.hours} hrs`;
      badges.append(bMonth, bHrs);

      const h3 = document.createElement("h3");
      h3.className = "week-title";
      h3.textContent = w.theme;
      titleWrap.append(badges, h3);

      const sel = makeStatusSelect(st, (newVal) => {
        state.weeks[w.id] = newVal;
        card.className = `week-card status-${statusClass(newVal)}`;
        saveState();
        showToast(`${w.week} marked ${newVal}`);
      });

      head.append(titleWrap, sel);

      const body = document.createElement("div");
      body.className = "week-body";

      const colTopics = document.createElement("div");
      colTopics.className = "week-col";
      const hTopics = document.createElement("h4");
      hTopics.textContent = "Core Topics";
      const pTopics = document.createElement("p");
      pTopics.textContent = w.topics;
      colTopics.append(hTopics, pTopics);

      const colLab = document.createElement("div");
      colLab.className = "week-col";
      const hLab = document.createElement("h4");
      hLab.textContent = "Hands-On Lab / Deliverable";
      const pLab = document.createElement("p");
      pLab.textContent = w.lab;
      colLab.append(hLab, pLab);

      body.append(colTopics, colLab);

      const noteInput = document.createElement("input");
      noteInput.type = "text";
      noteInput.className = "week-note-input";
      noteInput.placeholder = "Add personal note, GitHub repo link, or key takeaway (saved locally)...";
      noteInput.value = state.notes[w.id] || "";
      noteInput.addEventListener("change", () => {
        state.notes[w.id] = noteInput.value;
        saveState();
      });

      card.append(head, body, noteInput);
      list.appendChild(card);
    });
  }

  document.querySelectorAll("#monthFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#monthFilters .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeMonth = chip.dataset.month;
      renderRoadmap();
    });
  });
  document.getElementById("roadmapStatusFilter").addEventListener("change", renderRoadmap);
  document.getElementById("roadmapSearch").addEventListener("input", renderRoadmap);

  // Populate resource filter dropdowns
  function initResourceFilters() {
    const topicSel = document.getElementById("resourceTopicFilter");
    const typeSel = document.getElementById("resourceTypeFilter");
    [...new Set(DATA.resources.map((r) => r.topic))].forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      topicSel.appendChild(opt);
    });
    [...new Set(DATA.resources.map((r) => r.type))].forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      typeSel.appendChild(opt);
    });
    topicSel.addEventListener("change", renderResources);
    typeSel.addEventListener("change", renderResources);
    document.getElementById("resourcePriorityFilter").addEventListener("change", renderResources);
    document.getElementById("resourceSearch").addEventListener("input", renderResources);
  }

  function renderResources() {
    const body = document.getElementById("resourcesBody");
    body.innerHTML = "";
    const query = document.getElementById("resourceSearch").value.trim().toLowerCase();
    const topic = document.getElementById("resourceTopicFilter").value;
    const type = document.getElementById("resourceTypeFilter").value;
    const priority = document.getElementById("resourcePriorityFilter").value;

    const filtered = DATA.resources.filter((r) => {
      if (topic !== "All" && r.topic !== topic) return false;
      if (type !== "All" && r.type !== type) return false;
      if (priority !== "All" && r.priority !== priority) return false;
      if (query) {
        const hay = `${r.topic} ${r.type} ${r.title} ${r.bestFor} ${r.priority}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 6;
      td.style.textAlign = "center";
      td.style.padding = "28px";
      td.textContent = "No resources match your search.";
      tr.appendChild(td);
      body.appendChild(tr);
      return;
    }

    filtered.forEach((r) => {
      const tr = document.createElement("tr");

      const tdTopic = document.createElement("td");
      tdTopic.className = "cell-strong";
      tdTopic.textContent = r.topic;

      const tdType = document.createElement("td");
      const bType = document.createElement("span");
      bType.className = "badge badge-type";
      bType.textContent = r.type;
      tdType.appendChild(bType);

      const tdRes = document.createElement("td");
      const link = document.createElement("a");
      link.className = "res-link";
      link.href = r.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${r.title} ↗`;
      tdRes.appendChild(link);

      const tdBest = document.createElement("td");
      tdBest.textContent = r.bestFor;

      const tdPrio = document.createElement("td");
      const bPrio = document.createElement("span");
      bPrio.className = `badge ${r.priority === "Must" ? "badge-must" : "badge-high"}`;
      bPrio.textContent = r.priority;
      tdPrio.appendChild(bPrio);

      const tdStatus = document.createElement("td");
      const cur = state.resources[r.id] || "Not Started";
      tdStatus.appendChild(
        makeStatusSelect(cur, (val) => {
          state.resources[r.id] = val;
          saveState();
        })
      );

      tr.append(tdTopic, tdType, tdRes, tdBest, tdPrio, tdStatus);
      body.appendChild(tr);
    });
  }

  // Render Stack Map
  function renderStackMap() {
    const body = document.getElementById("stackMapBody");
    DATA.stackMap.forEach((row) => {
      const tr = document.createElement("tr");
      const c1 = document.createElement("td");
      c1.className = "cell-strong";
      c1.textContent = row.work;
      const c2 = document.createElement("td");
      c2.textContent = row.lab;
      const c3 = document.createElement("td");
      c3.textContent = row.skill;
      const c4 = document.createElement("td");
      c4.textContent = row.why;
      tr.append(c1, c2, c3, c4);
      body.appendChild(tr);
    });
  }

  // Render Week 1 Plan
  function renderWeek1() {
    const container = document.getElementById("week1List");
    container.innerHTML = "";

    DATA.week1.forEach((d) => {
      const cur = state.week1[d.id] || "Not Started";
      const card = document.createElement("div");
      card.className = `day-card ${cur === "Done" ? "checked" : ""}`;

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.className = "day-check";
      cb.checked = cur === "Done";
      cb.setAttribute("aria-label", `Mark ${d.day} complete`);

      const dayCol = document.createElement("div");
      const dLabel = document.createElement("div");
      dLabel.className = "day-label";
      dLabel.textContent = d.day;
      const dFocus = document.createElement("div");
      dFocus.className = "day-focus";
      dFocus.textContent = d.focus;
      dayCol.append(dLabel, dFocus);

      const actCol = document.createElement("div");
      actCol.className = "day-action-wrap";
      const act = document.createElement("div");
      act.className = "day-action";
      act.textContent = d.action;
      const crit = document.createElement("div");
      crit.className = "day-done-crit";
      crit.textContent = `Done criteria: ${d.criteria}`;
      actCol.append(act, crit);

      const statusWrap = document.createElement("div");
      statusWrap.className = "status-wrap";
      const sel = makeStatusSelect(cur, (val) => {
        state.week1[d.id] = val;
        cb.checked = val === "Done";
        card.classList.toggle("checked", val === "Done");
        saveState();
      });
      cb.addEventListener("change", () => {
        const next = cb.checked ? "Done" : "Not Started";
        state.week1[d.id] = next;
        sel.value = next;
        sel.className = `status-select ${statusClass(next)}`;
        card.classList.toggle("checked", cb.checked);
        saveState();
      });
      statusWrap.appendChild(sel);

      card.append(cb, dayCol, actCol, statusWrap);
      container.appendChild(card);
    });
  }

  // KPIs
  function updateKPIs() {
    const totalWeeks = DATA.weeks.length;
    const doneWeeks = DATA.weeks.filter((w) => state.weeks[w.id] === "Done");
    const weeksPct = Math.round((doneWeeks.length / totalWeeks) * 100);
    const totalHours = DATA.weeks.reduce((sum, w) => sum + w.hours, 0);
    const doneHours = doneWeeks.reduce((sum, w) => sum + w.hours, 0);
    const hoursPct = Math.round((doneHours / totalHours) * 100);

    const totalRes = DATA.resources.length;
    const doneRes = DATA.resources.filter((r) => state.resources[r.id] === "Done").length;
    const resPct = Math.round((doneRes / totalRes) * 100);

    const totalW1 = DATA.week1.length;
    const doneW1 = DATA.week1.filter((d) => state.week1[d.id] === "Done").length;
    const w1Pct = Math.round((doneW1 / totalW1) * 100);

    document.getElementById("kpiWeeks").textContent = `${doneWeeks.length} / ${totalWeeks}`;
    document.getElementById("kpiWeeksPct").textContent = `${weeksPct}% complete`;
    document.getElementById("barWeeks").style.width = `${weeksPct}%`;

    document.getElementById("kpiHours").textContent = `${doneHours} / ${totalHours}h`;
    document.getElementById("barHours").style.width = `${hoursPct}%`;

    document.getElementById("kpiResources").textContent = `${doneRes} / ${totalRes}`;
    document.getElementById("kpiResourcesPct").textContent = `${resPct}% completed`;
    document.getElementById("barResources").style.width = `${resPct}%`;

    document.getElementById("kpiWeek1").textContent = `${doneW1} / ${totalW1}`;
    document.getElementById("kpiWeek1Pct").textContent = doneW1 === totalW1 ? "Week 1 finished!" : `${w1Pct}% done`;
    document.getElementById("barWeek1").style.width = `${w1Pct}%`;
  }

  // Export / Import / Reset
  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-sre-roadmap-progress.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Progress exported as JSON");
  });

  document.getElementById("importInput").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      state = {
        weeks: parsed.weeks || {},
        notes: parsed.notes || {},
        resources: parsed.resources || {},
        week1: parsed.week1 || {}
      };
      saveState();
      renderRoadmap();
      renderResources();
      renderWeek1();
      showToast("Progress imported!");
    } catch {
      showToast("Invalid JSON file");
    }
    e.target.value = "";
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("Reset all your local progress, checkboxes, and notes?")) return;
    state = structuredClone(defaultState);
    saveState();
    renderRoadmap();
    renderResources();
    renderWeek1();
    showToast("All progress reset");
  });

  // Init
  renderOverview();
  initResourceFilters();
  renderRoadmap();
  renderResources();
  renderStackMap();
  renderWeek1();
  updateKPIs();
})();
