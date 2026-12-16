// Общее состояние приложения, persistent-настройки и UI-хелперы
(function () {
  "use strict";

  const META = window.GOOGLE_ECOSYSTEM_META;
  const LEARNING = window.GOOGLE_LEARNING_DATA || { tracks: [], calculatorModels: [] };
  const RIVALS = window.ECOSYSTEM_RIVALS || { taskFilters: [], filterSummaries: {}, providers: [], combos: [] };
  const TOOLKIT = window.VIBECODING_TOOLKIT || { templates: [], dealPresets: [], aiStackCosts: [], antiPatterns: [] };
  const AGY_COMMANDS = window.ANTIGRAVITY_COMMANDS || { groups: [], quickSituations: [], items: [] };
  const TOOLS = []
    .concat(window.GOOGLE_TOOLS_PART1 || [])
    .concat(window.GOOGLE_TOOLS_PART2 || []);

  const toolById = Object.fromEntries(TOOLS.map((t) => [t.id, t]));
  const catById = Object.fromEntries(META.categories.map((c) => [c.id, c]));
  const verdictById = Object.fromEntries(META.verdicts.map((v) => [v.id, v]));
  const statusById = Object.fromEntries(META.statuses.map((s) => [s.id, s]));

  const STORAGE_KEY = "google_explorer_progress_v1";
  const THEME_KEY = "google_ai_explorer_theme";
  const VIBE_CHECK_KEY = "google_explorer_vibe_check_v1";

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", Boolean(isDark));
    const btn = document.getElementById("btn-theme-toggle");
    if (btn) btn.textContent = isDark ? "Светлая тема" : "Тёмная тема";
  }

  function loadSavedTheme() {
    try {
      return window.localStorage.getItem(THEME_KEY) === "dark";
    } catch {
      return false;
    }
  }

  function saveTheme(isDark) {
    try {
      window.localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage restrictions
    }
  }

  function loadSet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      window.localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch {
      // Ignore storage restrictions on strict contexts
    }
  }

  const state = {
    view: "map",
    startTaskId: "code",
    rivalFilter: "all",
    rivalsTab: "overview",
    rivalsExpandAll: false,
    vibeTab: "calc",
    updatesScope: "all",
    agyGroup: "all",
    agySearch: "",
    activeTemplateId: TOOLKIT.templates[0] ? TOOLKIT.templates[0].id : "spec",
    dealPresetId: "crm",
    dealCurrency: "ILS",
    dealPlatformId: "direct_il",
    dealHours: 35,
    dealRate: 115,
    dealStackId: "pro",
    dealIncludeSupport: true,
    search: "",
    category: "all",
    verdict: "all",
    costTier: "all",
    status: "all",
    sort: "practicality",
    compareIds: ["google-antigravity", "google-ai-studio", "gemini-api"],
    activeComparisonId: META.comparisons[0].id,
    graphEdgeFilter: "all",
    graphCategory: META.categories[0] ? META.categories[0].id : "all",
    graphSelectedId: "gemini-4",
    wizardTaskId: META.wizardScenarios[0].id,
    wizardBudget: "free",
    wizardPrivacy: "sensitive",
    activeTrackId: LEARNING.tracks[0] ? LEARNING.tracks[0].id : "",
    completedSteps: loadSet(STORAGE_KEY),
    vibeChecks: loadSet(VIBE_CHECK_KEY),
    calcInputM: 10,
    calcOutputM: 2,
    calcBatch: false,
    calcCacheHitPct: 40
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2200);
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg || "Скопировано в буфер обмена");
    } catch {
      showToast("Не удалось скопировать автоматически");
    }
    document.body.removeChild(ta);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg || "Скопировано в буфер обмена"),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function avgScore(tool) {
    const vals = Object.values(tool.scores || {});
    if (!vals.length) return 0;
    return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
  }

  function categoryPill(catId) {
    const c = catById[catId] || { name: catId, color: "#64748b", bg: "rgba(100,116,139,0.15)" };
    return `<span class="pill" style="background:${c.bg};color:${c.color};border:1px solid ${c.color}44;"><span class="dot" style="background:${c.color}"></span>${esc(c.shortName || c.name)}</span>`;
  }

  function verdictPill(verdict) {
    const v = verdictById[verdict] || { color: "#64748b", bg: "rgba(100,116,139,0.15)" };
    return `<span class="pill" style="background:${v.bg};color:${v.color};border:1px solid ${v.color}44;">${esc(verdict)}</span>`;
  }

  function statusPill(status) {
    const s = statusById[status] || { color: "#64748b" };
    return `<span class="pill" style="background:${s.color}22;color:${s.color};border:1px solid ${s.color}55;">${esc(status)}</span>`;
  }

  function costLabel(tierId) {
    const ct = META.costTiers.find((c) => c.id === tierId);
    return ct ? ct.short : String(tierId);
  }

  function toolChip(id) {
    const t = toolById[id];
    if (!t) return "";
    const c = catById[t.categoryId];
    return `<button class="tool-chip" type="button" data-open-tool="${esc(t.id)}"><span class="dot" style="background:${c.color}"></span>${esc(t.name)}</button>`;
  }

  function ndaBadgeClass(level) {
    if (level === "safe") return "nda-badge-safe";
    if (level === "paid_only") return "nda-badge-paid";
    return "nda-badge-caution";
  }

  function sectionSubnavHtml(group, activeView) {
    const groups = {
      models: [
        { id: "rivals", label: "Сравнение 10 ИИ-моделей" },
        { id: "assistants", label: "ChatGPT и Claude: функции и экономия" },
        { id: "matrix", label: "Калькулятор API и лимиты $0" }
      ],
      projects: [
        { id: "vibecoding", label: "Смета, шаблоны и NDA" },
        { id: "wizard", label: "Подбор стека под задачу" },
        { id: "learn", label: "Практикум (4 трека)" }
      ],
      google: [
        { id: "catalog", label: `Каталог (${TOOLS.length})` },
        { id: "updates", label: `Новости ИИ (${((window.AI_LIVE_NEWS && window.AI_LIVE_NEWS.items) || []).length})` },
        { id: "graph", label: "Схема связей" },
        { id: "compare", label: `Сравнить выбранные (${state.compareIds.length}/3)` }
      ]
    };
    const items = groups[group] || groups.google;
    return `<div class="subnav-pills">${items
      .map((it) => `<button class="subnav-pill ${activeView === it.id ? "active" : ""}" type="button" data-go-view="${it.id}">${esc(it.label)}</button>`)
      .join("")}</div>`;
  }

  function catalogSubnavHtml(activeView) {
    return sectionSubnavHtml("google", activeView);
  }

  function nextStepBannerHtml(kicker, title, desc, targetView, btnLabel) {
    return `
      <div class="next-step-bar">
        <div>
          <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--accent);margin-bottom:2px;">${esc(kicker)}</div>
          <strong style="font-size:15.5px;">${esc(title)}</strong>
          <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">${esc(desc)}</div>
        </div>
        <button class="btn btn-primary" type="button" data-go-view="${esc(targetView)}">${esc(btnLabel)}</button>
      </div>`;
  }

  function updateCompareCount() {
    const el = document.getElementById("compare-count");
    if (el) el.textContent = String(state.compareIds.length);
  }

  const ctx = {
    META,
    LEARNING,
    RIVALS,
    TOOLKIT,
    AGY_COMMANDS,
    TOOLS,
    toolById,
    catById,
    verdictById,
    statusById,
    state,
    applyTheme,
    loadSavedTheme,
    saveTheme,
    saveCompletedSteps: (s) => saveSet(STORAGE_KEY, s),
    saveVibeChecks: (s) => saveSet(VIBE_CHECK_KEY, s),
    esc,
    showToast,
    copyText,
    avgScore,
    categoryPill,
    verdictPill,
    statusPill,
    costLabel,
    toolChip,
    ndaBadgeClass,
    sectionSubnavHtml,
    catalogSubnavHtml,
    nextStepBannerHtml,
    updateCompareCount,
    toggleCompare(id) {
      const idx = state.compareIds.indexOf(id);
      if (idx >= 0) state.compareIds.splice(idx, 1);
      else {
        if (state.compareIds.length >= 3) state.compareIds.shift();
        state.compareIds.push(id);
      }
      updateCompareCount();
      ctx.renderCurrentView();
    },
    views: {},
    registerView(name, fn) {
      ctx.views[name] = fn;
    },
    switchView: () => {},
    renderCurrentView: () => {},
    syncHashFromState: () => {}
  };

  window.ExplorerCtx = ctx;
})();
