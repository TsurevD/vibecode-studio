// Оркестратор приложения: роутинг, модальные окна (карточка + Ctrl+K поиск) и глобальные события
(function () {
  "use strict";

  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const {
    META,
    LEARNING,
    RIVALS,
    AGY_COMMANDS,
    TOOLS,
    toolById,
    catById,
    state,
    esc,
    categoryPill,
    verdictPill,
    statusPill,
    costLabel,
    toolChip,
    toggleCompare,
    updateCompareCount,
    applyTheme,
    loadSavedTheme,
    saveTheme
  } = ctx;

  function syncHashFromState() {
    if (state.view === "wizard") {
      history.replaceState(null, "", `#wizard:${state.wizardTaskId}:${state.wizardBudget}:${state.wizardPrivacy}`);
    } else {
      history.replaceState(null, "", `#${state.view}`);
    }
  }

  function applyHashOnLoad() {
    const hash = (window.location.hash || "").replace(/^#/, "");
    if (!hash) return;
    if (hash.startsWith("tool:")) {
      const id = hash.slice(5);
      if (toolById[id]) setTimeout(() => openToolModal(id), 50);
      return;
    }
    if (hash.startsWith("wizard:")) {
      const parts = hash.split(":");
      if (parts[1] && META.wizardScenarios.some((s) => s.id === parts[1])) state.wizardTaskId = parts[1];
      if (parts[2] === "free" || parts[2] === "paid") state.wizardBudget = parts[2];
      if (parts[3] === "public" || parts[3] === "sensitive") state.wizardPrivacy = parts[3];
      state.view = "wizard";
      return;
    }
    const allowed = new Set(["map", "rivals", "vibecoding", "agy-commands", "learn", "catalog", "compare", "graph", "matrix", "wizard", "updates", "quest", "assistants"]);
    if (allowed.has(hash)) state.view = hash;
  }

  const NAV_PARENT = {
    map: "map",
    rivals: "rivals",
    matrix: "rivals",
    assistants: "rivals",
    vibecoding: "vibecoding",
    learn: "vibecoding",
    wizard: "vibecoding",
    "agy-commands": "agy-commands",
    catalog: "catalog",
    updates: "catalog",
    graph: "catalog",
    compare: "catalog",
    quest: "quest"
  };

  function renderCurrentView() {
    const navTarget = NAV_PARENT[state.view] || state.view;
    document.querySelectorAll(".nav-tab").forEach((b) => {
      const isActive = b.dataset.view === navTarget;
      b.classList.toggle("active", isActive);
      if (isActive) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${state.view}`);
    });
    const renderFn = ctx.views[state.view];
    if (typeof renderFn === "function") renderFn();
  }

  function switchView(viewName) {
    state.view = viewName;
    syncHashFromState();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  ctx.syncHashFromState = syncHashFromState;
  ctx.renderCurrentView = renderCurrentView;
  ctx.switchView = switchView;

  function openToolModal(id) {
    const t = toolById[id];
    if (!t) return;
    const c = catById[t.categoryId];

    const scoresHtml = Object.entries(META.scoreCriteriaLabels)
      .map(([key, label]) => {
        const val = t.scores[key] || 0;
        return `
        <div class="score-row">
          <span>${esc(label)}</span>
          <div class="score-bar-track"><div class="score-bar-fill" style="width:${val * 10}%"></div></div>
          <strong>${val}/10</strong>
        </div>`;
      })
      .join("");

    const integrationsHtml = (t.integrations || []).map(toolChip).join("") || "<span style='font-size:13px;color:var(--text-muted)'>Автономный инструмент</span>";

    document.getElementById("modal-body").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;">
        ${categoryPill(t.categoryId)}
        ${statusPill(t.status)}
        ${verdictPill(t.verdict)}
        <span class="pill" style="background:var(--bg-soft);color:var(--text-soft);">12. Проверено: ${esc(t.lastChecked)}</span>
      </div>
      <h2 id="modal-title" style="margin:4px 0 6px;">${esc(t.name)}</h2>
      <div style="margin-bottom:14px;font-size:13.5px;color:var(--text-muted);">
        ${esc(costLabel(t.costTier))} · Официальный сайт: <a href="${esc(t.officialUrl)}" target="_blank" rel="noopener noreferrer">${esc(t.officialUrl)}</a>
        · Источники: <code>${esc((t.sources || []).join(", "))}</code>
      </div>
      ${t.id === "google-antigravity" ? `<div style="margin-bottom:14px;"><button class="btn btn-sm btn-primary" type="button" data-go-view="agy-commands" onclick="document.getElementById('tool-modal').classList.add('hidden')">Открыть справочник всех команд Antigravity →</button></div>` : ""}

      <div class="panel" style="margin-bottom:14px;border-left:4px solid ${c.color};">
        <h4 style="margin:0 0 6px;font-size:13.5px;color:var(--text);">Краткое объяснение простыми словами</h4>
        <p style="margin:0;font-size:14.5px;">${esc(t.simpleExplanation)}</p>
      </div>

      <div class="panel" style="margin-bottom:14px;">
        <h4 style="margin:0 0 6px;font-size:13.5px;">Итоговая рекомендация <span class="opinion-tag">Экспертная оценка</span></h4>
        <p style="margin:0 0 12px;font-size:13.5px;"><strong>${esc(t.verdict)}:</strong> ${esc(t.verdictReason)}</p>
        ${scoresHtml}
      </div>

      <div class="modal-grid">
        <div class="detail-block">
          <h4>3. Основные возможности <span class="fact-tag">Факты</span></h4>
          <ul>${t.capabilities.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="detail-block">
          <h4>4. Для каких задач подходит</h4>
          <ul>${t.bestFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="detail-block">
          <h4>5. Практические примеры использования</h4>
          <ul>${t.useCases.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="detail-block">
          <h4>6. Сильные и слабые стороны</h4>
          <strong style="font-size:12px;color:var(--success);">Плюсы:</strong>
          <ul style="margin-bottom:8px;">${t.pros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <strong style="font-size:12px;color:var(--danger);">Минусы:</strong>
          <ul>${t.cons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="detail-block">
          <h4>7. Стоимость и бесплатные лимиты <span class="fact-tag">Факты</span></h4>
          <p style="margin:0;font-size:13px;">${esc(t.pricingAndFreeLimits)}</p>
        </div>
        <div class="detail-block">
          <h4>8. Ограничения и требования <span class="fact-tag">Факты</span></h4>
          <ul>${t.limitationsAndReqs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="detail-block">
          <h4>9. Аналоги Google и конкурентов</h4>
          <div style="font-size:13px;margin-bottom:8px;"><strong>Внутри Google:</strong><div class="chips-wrap" style="margin-top:4px;">${(t.analogues.google || []).map(toolChip).join("") || "Нет"}</div></div>
          <div style="font-size:13px;"><strong>Конкуренты:</strong> ${esc((t.analogues.competitors || []).join(", ") || "Нет")}</div>
        </div>
        <div class="detail-block">
          <h4>10. Интеграции с другими сервисами</h4>
          <div class="chips-wrap">${integrationsHtml}</div>
        </div>
        <div class="detail-block">
          <h4>11. Примеры проектов</h4>
          <ul>${t.projectExamples.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
      </div>
    `;

    document.getElementById("tool-modal").classList.remove("hidden");
  }

  function closeToolModal() {
    document.getElementById("tool-modal").classList.add("hidden");
  }

  function openQuickSearch() {
    document.getElementById("quick-search-modal").classList.remove("hidden");
    const inp = document.getElementById("qs-input");
    inp.value = "";
    renderQuickSearchResults("");
    inp.focus();
  }

  function closeQuickSearch() {
    document.getElementById("quick-search-modal").classList.add("hidden");
  }

  function renderQuickSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matchedTools = TOOLS.filter((t) => {
      if (!q) return t.verdict === "Рекомендую изучить";
      return (t.name + " " + t.simpleExplanation + " " + t.pricingAndFreeLimits).toLowerCase().includes(q);
    }).slice(0, 10);

    const matchedSteps = [];
    if (q) {
      (LEARNING.tracks || []).forEach((tr) => {
        tr.steps.forEach((st) => {
          if ((st.title + " " + st.goal + " " + st.action).toLowerCase().includes(q)) {
            matchedSteps.push({ track: tr, step: st });
          }
        });
      });
    }

    const htmlTools = matchedTools
      .map(
        (t) => `
      <button class="qs-item" type="button" data-qs-tool="${esc(t.id)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong>${esc(t.name)}</strong>
          ${verdictPill(t.verdict)}
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">${esc(t.simpleExplanation)}</div>
      </button>`
      )
      .join("");

    const htmlSteps = matchedSteps
      .slice(0, 5)
      .map(
        ({ track, step }) => `
      <button class="qs-item" type="button" data-qs-track="${esc(track.id)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong>Урок: ${esc(step.title)}</strong>
          <span class="pill" style="background:var(--accent-bg);color:var(--accent);">${esc(track.badge)}</span>
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">${esc(step.goal)}</div>
      </button>`
      )
      .join("");

    const matchedCmds = [];
    if (q) {
      (AGY_COMMANDS.items || []).forEach((cmd) => {
        if ((cmd.command + " " + cmd.what + " " + cmd.whenToUse).toLowerCase().includes(q)) {
          matchedCmds.push(cmd);
        }
      });
    }

    const htmlCmds = matchedCmds
      .slice(0, 5)
      .map(
        (cmd) => `
      <button class="qs-item" type="button" data-qs-agy="${esc(cmd.command)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong>Команда: ${esc(cmd.command)}</strong>
          <span class="pill" style="background:var(--accent-bg);color:var(--accent);">Antigravity</span>
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">${esc(cmd.what)}</div>
      </button>`
      )
      .join("");

    document.getElementById("qs-results").innerHTML =
      htmlTools + htmlSteps + htmlCmds || `<div style="font-size:13px;color:var(--text-muted);">Ничего не найдено по запросу «${esc(query)}».</div>`;
  }

  document.addEventListener("click", (e) => {
    const qsAgy = e.target.closest("[data-qs-agy]");
    if (qsAgy) {
      closeQuickSearch();
      state.agyGroup = "all";
      state.agySearch = qsAgy.dataset.qsAgy;
      switchView("agy-commands");
      return;
    }
    const qsTool = e.target.closest("[data-qs-tool]");
    if (qsTool) {
      closeQuickSearch();
      openToolModal(qsTool.dataset.qsTool);
      return;
    }
    const qsTrack = e.target.closest("[data-qs-track]");
    if (qsTrack) {
      closeQuickSearch();
      state.activeTrackId = qsTrack.dataset.qsTrack;
      switchView("learn");
      return;
    }
    const openBtn = e.target.closest("[data-open-tool]");
    if (openBtn) {
      openToolModal(openBtn.dataset.openTool);
      return;
    }
    const cmpBtn = e.target.closest("[data-toggle-compare]");
    if (cmpBtn) {
      toggleCompare(cmpBtn.dataset.toggleCompare);
      return;
    }
    const goBtn = e.target.closest("[data-go-view]");
    if (goBtn) {
      switchView(goBtn.dataset.goView);
      return;
    }
    const tabBtn = e.target.closest(".nav-tab");
    if (tabBtn) {
      switchView(tabBtn.dataset.view);
    }
  });

  document.getElementById("modal-close").addEventListener("click", closeToolModal);
  document.getElementById("tool-modal").addEventListener("click", (e) => {
    if (e.target.id === "tool-modal") closeToolModal();
  });
  document.getElementById("btn-quick-search").addEventListener("click", openQuickSearch);
  document.getElementById("qs-close").addEventListener("click", closeQuickSearch);
  document.getElementById("quick-search-modal").addEventListener("click", (e) => {
    if (e.target.id === "quick-search-modal") closeQuickSearch();
  });
  document.getElementById("qs-input").addEventListener("input", (e) => renderQuickSearchResults(e.target.value));

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openQuickSearch();
    } else if (e.key === "Escape") {
      closeToolModal();
      closeQuickSearch();
    }
  });

  document.getElementById("btn-compare-tray").addEventListener("click", () => switchView("compare"));
  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    const nextDark = !document.body.classList.contains("dark-theme");
    applyTheme(nextDark);
    saveTheme(nextDark);
  });

  applyTheme(loadSavedTheme());
  const liveDate = window.AI_LIVE_NEWS && window.AI_LIVE_NEWS.updatedDate;
  document.getElementById("meta-updated").textContent = liveDate || RIVALS.lastUpdated || META.lastUpdated;
  window.addEventListener("hashchange", () => {
    applyHashOnLoad();
    renderCurrentView();
  });
  applyHashOnLoad();
  updateCompareCount();
  renderCurrentView();
})();
