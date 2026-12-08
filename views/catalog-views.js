// Экраны обучения, каталога 43 инструментов, конструктора сравнения и подбора стека
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const {
    META,
    LEARNING,
    TOOLS,
    toolById,
    catById,
    state,
    esc,
    showToast,
    copyText,
    avgScore,
    categoryPill,
    verdictPill,
    statusPill,
    costLabel,
    toolChip,
    sectionSubnavHtml,
    catalogSubnavHtml,
    updateCompareCount,
    saveCompletedSteps
  } = ctx;

  function renderLearnView() {
    const tracks = LEARNING.tracks || [];
    const allSteps = tracks.flatMap((tr) => tr.steps);
    const totalDone = allSteps.filter((s) => state.completedSteps.has(s.id)).length;
    const totalPct = allSteps.length ? Math.round((totalDone / allSteps.length) * 100) : 0;

    const activeTrack = tracks.find((t) => t.id === state.activeTrackId) || tracks[0];
    const trackBtns = tracks
      .map((tr) => {
        const done = tr.steps.filter((s) => state.completedSteps.has(s.id)).length;
        return `<button class="cat-filter-btn ${tr.id === activeTrack.id ? "active" : ""}" data-track-id="${esc(tr.id)}" type="button"><span class="dot" style="background:${tr.color};margin-right:6px;"></span>${esc(tr.badge)} (${done}/${tr.steps.length})</button>`;
      })
      .join("");

    const stepsHtml = activeTrack
      ? activeTrack.steps
          .map((step) => {
            const checked = state.completedSteps.has(step.id);
            return `
            <article class="step-card ${checked ? "is-done" : ""}" style="--track-color:${activeTrack.color}">
              <div class="step-header">
                <label class="step-check-label">
                  <input type="checkbox" data-step-toggle="${esc(step.id)}" ${checked ? "checked" : ""} />
                  <span>${esc(step.title)}</span>
                </label>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                  <span class="pill" style="background:var(--bg-soft);color:var(--text-muted);">~${step.minutes} мин</span>
                  <a class="btn btn-sm btn-outline" href="${esc(step.tryUrl)}" target="_blank" rel="noopener noreferrer">${esc(step.tryLabel)}</a>
                </div>
              </div>
              <p style="margin:8px 0 4px;font-size:13.5px;"><strong>Цель:</strong> ${esc(step.goal)}</p>
              <p style="margin:0 0 10px;font-size:13.5px;color:var(--text-soft);"><strong>Что сделать:</strong> ${esc(step.action)}</p>
              <div class="chips-wrap">${(step.toolIds || []).map(toolChip).join("")}</div>
              <div class="snippet-box">
                <div class="snippet-head">
                  <span>${esc(step.copyLabel)}</span>
                  <button class="btn btn-sm" type="button" data-copy-step="${esc(step.id)}">Скопировать</button>
                </div>
                <pre>${esc(step.copySnippet)}</pre>
              </div>
            </article>`;
          })
          .join("")
      : "";

    document.getElementById("view-learn").innerHTML = `
      ${sectionSubnavHtml("projects", "learn")}
      <div class="section-header">
        <div>
          <h2>Интерактивное обучение: 4 практических трека</h2>
          <p>Отмечайте выполненные шаги (прогресс сохраняется локально в браузере), копируйте готовые промпты и команды</p>
        </div>
        <button id="btn-reset-progress" class="btn btn-outline" type="button">Сбросить прогресс</button>
      </div>

      <div class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:13.5px;">
          <strong>Общий прогресс обучения</strong>
          <span>${totalDone} из ${allSteps.length} шагов (${totalPct}%)</span>
        </div>
        <div class="progress-wrap"><div class="progress-fill" style="width:${totalPct}%"></div></div>
      </div>

      <div class="cat-pills-row">${trackBtns}</div>

      ${
        activeTrack
          ? `<div class="panel" style="border-left:4px solid ${activeTrack.color};">
              <h3 style="margin:0 0 6px;">${esc(activeTrack.title)}</h3>
              <p style="margin:0;color:var(--text-muted);font-size:13.5px;">${esc(activeTrack.description)}</p>
            </div>${stepsHtml}`
          : ""
      }
    `;

    document.querySelectorAll("[data-track-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTrackId = btn.dataset.trackId;
        renderLearnView();
      });
    });
    document.querySelectorAll("[data-step-toggle]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const sid = cb.dataset.stepToggle;
        if (cb.checked) state.completedSteps.add(sid);
        else state.completedSteps.delete(sid);
        saveCompletedSteps(state.completedSteps);
        renderLearnView();
      });
    });
    document.querySelectorAll("[data-copy-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const step = allSteps.find((s) => s.id === btn.dataset.copyStep);
        if (step) copyText(step.copySnippet, `Скопировано: ${step.copyLabel}`);
      });
    });
    document.getElementById("btn-reset-progress").addEventListener("click", () => {
      state.completedSteps.clear();
      saveCompletedSteps(state.completedSteps);
      showToast("Прогресс обучения сброшен");
      renderLearnView();
    });
  }

  function getFilteredTools() {
    const q = state.search.trim().toLowerCase();
    const list = TOOLS.filter((t) => {
      if (state.category !== "all" && t.categoryId !== state.category) return false;
      if (state.verdict !== "all" && t.verdict !== state.verdict) return false;
      if (state.costTier !== "all" && String(t.costTier) !== state.costTier) return false;
      if (state.status !== "all" && t.status !== state.status) return false;
      if (q) {
        const hay = [
          t.name,
          t.simpleExplanation,
          t.pricingAndFreeLimits,
          t.verdictReason,
          ...(t.capabilities || []),
          ...(t.bestFor || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (state.sort === "name") return a.name.localeCompare(b.name, "ru");
      if (state.sort === "cost") return b.scores.costValue - a.scores.costValue;
      if (state.sort === "simplicity") return b.scores.simplicity - a.scores.simplicity;
      return b.scores.practicality - a.scores.practicality;
    });
    return list;
  }

  function renderCatalogView() {
    const filtered = getFilteredTools();
    const catButtons = [
      `<button class="cat-filter-btn ${state.category === "all" ? "active" : ""}" data-cat="all" type="button">Все (${TOOLS.length})</button>`
    ]
      .concat(
        META.categories.map((c) => {
          const cnt = TOOLS.filter((t) => t.categoryId === c.id).length;
          return `<button class="cat-filter-btn ${state.category === c.id ? "active" : ""}" data-cat="${c.id}" type="button"><span class="dot" style="background:${c.color};margin-right:6px;"></span>${esc(c.shortName)} (${cnt})</button>`;
        })
      )
      .join("");

    const cardsHtml = filtered.length
      ? filtered
          .map((t) => {
            const c = catById[t.categoryId];
            const inCompare = state.compareIds.includes(t.id);
            return `
            <article class="tool-card" style="--cat-color:${c.color}">
              <div>
                <div class="tool-card-top">
                  ${categoryPill(t.categoryId)}
                  ${statusPill(t.status)}
                </div>
                <h3>${esc(t.name)}</h3>
                <p class="tool-card-desc">${esc(t.simpleExplanation)}</p>
                <div class="tool-card-meta">
                  ${verdictPill(t.verdict)}
                  <span class="pill" style="background:var(--bg-soft);color:var(--text-soft);">${esc(costLabel(t.costTier))}</span>
                </div>
              </div>
              <div class="tool-card-footer">
                <span class="score-mini">Ср. оценка: ${avgScore(t)}/10 · Польза ${t.scores.practicality}/10</span>
                <div style="display:flex;gap:6px;">
                  <button class="btn btn-sm ${inCompare ? "btn-primary" : ""}" type="button" data-toggle-compare="${esc(t.id)}">${inCompare ? "В сравнении ✓" : "+ Сравнить"}</button>
                  <button class="btn btn-sm btn-primary" type="button" data-open-tool="${esc(t.id)}">Карточка</button>
                </div>
              </div>
            </article>`;
          })
          .join("")
      : `<div class="panel">По выбранным фильтрам инструменты не найдены. Попробуйте сбросить фильтры.</div>`;

    document.getElementById("view-catalog").innerHTML = `
      ${catalogSubnavHtml("catalog")}
      <div class="section-header">
        <div>
          <h2>Каталог инструментов (${filtered.length} из ${TOOLS.length})</h2>
          <p>Поиск, фильтрация по категории, вердикту, стоимости и статусу</p>
        </div>
        <button id="btn-reset-filters" class="btn btn-outline" type="button">Сбросить фильтры</button>
      </div>

      <div class="cat-pills-row">${catButtons}</div>

      <div class="filter-bar">
        <div class="filter-field">
          <label for="f-search">Поиск</label>
          <input id="f-search" type="search" placeholder="BigQuery, GPU, видео, $0..." value="${esc(state.search)}" />
        </div>
        <div class="filter-field">
          <label for="f-verdict">Решение</label>
          <select id="f-verdict">
            <option value="all">Все решения</option>
            ${META.verdicts.map((v) => `<option value="${esc(v.id)}" ${state.verdict === v.id ? "selected" : ""}>${esc(v.id)}</option>`).join("")}
          </select>
        </div>
        <div class="filter-field">
          <label for="f-cost">Стоимость</label>
          <select id="f-cost">
            <option value="all">Любая</option>
            ${META.costTiers.map((ct) => `<option value="${ct.id}" ${state.costTier === String(ct.id) ? "selected" : ""}>${esc(ct.label)}</option>`).join("")}
          </select>
        </div>
        <div class="filter-field">
          <label for="f-status">Статус</label>
          <select id="f-status">
            <option value="all">Любой статус</option>
            ${META.statuses.map((s) => `<option value="${s.id}" ${state.status === s.id ? "selected" : ""}>${esc(s.label)}</option>`).join("")}
          </select>
        </div>
        <div class="filter-field">
          <label for="f-sort">Сортировка</label>
          <select id="f-sort">
            <option value="practicality" ${state.sort === "practicality" ? "selected" : ""}>По полезности</option>
            <option value="cost" ${state.sort === "cost" ? "selected" : ""}>По выгоде ($0)</option>
            <option value="simplicity" ${state.sort === "simplicity" ? "selected" : ""}>По простоте</option>
            <option value="name" ${state.sort === "name" ? "selected" : ""}>По названию</option>
          </select>
        </div>
      </div>

      <div class="catalog-grid">${cardsHtml}</div>
    `;

    document.getElementById("f-search").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalogView();
      const inp = document.getElementById("f-search");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });
    document.getElementById("f-verdict").addEventListener("change", (e) => { state.verdict = e.target.value; renderCatalogView(); });
    document.getElementById("f-cost").addEventListener("change", (e) => { state.costTier = e.target.value; renderCatalogView(); });
    document.getElementById("f-status").addEventListener("change", (e) => { state.status = e.target.value; renderCatalogView(); });
    document.getElementById("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; renderCatalogView(); });
    document.getElementById("btn-reset-filters").addEventListener("click", () => {
      state.search = "";
      state.category = "all";
      state.verdict = "all";
      state.costTier = "all";
      state.status = "all";
      renderCatalogView();
    });
    document.querySelectorAll(".cat-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => { state.category = btn.dataset.cat; renderCatalogView(); });
    });
  }

  function renderCompareView() {
    const activeComp = META.comparisons.find((c) => c.id === state.activeComparisonId) || META.comparisons[0];
    const selectedTools = state.compareIds.map((id) => toolById[id]).filter(Boolean);

    const scenarioBtns = META.comparisons
      .map(
        (c) => `<button class="cat-filter-btn ${c.id === activeComp.id ? "active" : ""}" data-comp-id="${c.id}" type="button">${esc(c.title)}</button>`
      )
      .join("");

    const scenarioTable = `
      <div class="panel">
        <h3>${esc(activeComp.title)}</h3>
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:13.5px;">${esc(activeComp.subtitle)}</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr>${activeComp.columns.map((col) => `<th>${esc(col)}</th>`).join("")}</tr></thead>
            <tbody>
              ${activeComp.rows.map((row) => `<tr>${row.map((cell, i) => `<td>${i === row.length - 1 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`;

    const selectorsHtml = [0, 1, 2]
      .map(
        (slot) => `
      <div class="filter-field">
        <label>Инструмент ${slot + 1}</label>
        <select class="cmp-slot-select" data-slot="${slot}">
          <option value="">— Не выбрано —</option>
          ${TOOLS.map((t) => `<option value="${t.id}" ${state.compareIds[slot] === t.id ? "selected" : ""}>${esc(t.name)}</option>`).join("")}
        </select>
      </div>`
      )
      .join("");

    const customTable = selectedTools.length
      ? `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Критерий / Поле</th>
              ${selectedTools.map((t) => `<th><button class="tool-chip" type="button" data-open-tool="${t.id}">${esc(t.name)}</button></th>`).join("")}
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Категория и статус</strong></td>${selectedTools.map((t) => `<td>${categoryPill(t.categoryId)} ${statusPill(t.status)}</td>`).join("")}</tr>
            <tr><td><strong>Решение (Вердикт)</strong></td>${selectedTools.map((t) => `<td>${verdictPill(t.verdict)}<div style="margin-top:6px;font-size:12.5px;color:var(--text-muted)">${esc(t.verdictReason)}</div></td>`).join("")}</tr>
            <tr><td><strong>Простое объяснение</strong></td>${selectedTools.map((t) => `<td>${esc(t.simpleExplanation)}</td>`).join("")}</tr>
            <tr><td><strong>Стоимость и лимиты <span class="fact-tag">Факт</span></strong></td>${selectedTools.map((t) => `<td>${esc(t.pricingAndFreeLimits)}</td>`).join("")}</tr>
            <tr><td><strong>Для каких задач подходит</strong></td>${selectedTools.map((t) => `<td><ul>${t.bestFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></td>`).join("")}</tr>
            <tr><td><strong>Сильные стороны</strong></td>${selectedTools.map((t) => `<td><ul>${t.pros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></td>`).join("")}</tr>
            <tr><td><strong>Слабые стороны</strong></td>${selectedTools.map((t) => `<td><ul>${t.cons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></td>`).join("")}</tr>
            <tr><td><strong>Экспертные оценки <span class="opinion-tag">1–10</span></strong></td>${selectedTools.map((t) => `<td>${Object.entries(META.scoreCriteriaLabels).map(([k, lbl]) => `<div>${esc(lbl)}: <strong>${t.scores[k]}/10</strong></div>`).join("")}</td>`).join("")}</tr>
          </tbody>
        </table>
      </div>`
      : `<p>Выберите хотя бы один инструмент выше или нажмите «+ Сравнить» в каталоге.</p>`;

    document.getElementById("view-compare").innerHTML = `
      ${catalogSubnavHtml("compare")}
      <div class="section-header">
        <div>
          <h2>Сравнение инструментов по сценариям</h2>
          <p>Готовые разборы ключевых развилок Google и интерактивное сравнение любых 2–3 инструментов</p>
        </div>
      </div>

      <div class="cat-pills-row">${scenarioBtns}</div>
      ${scenarioTable}

      <div class="panel">
        <h3>Конструктор сравнения (до 3 инструментов)</h3>
        <div class="filter-bar" style="margin-top:12px;">${selectorsHtml}</div>
        ${customTable}
      </div>
    `;

    document.querySelectorAll("[data-comp-id]").forEach((b) => {
      b.addEventListener("click", () => { state.activeComparisonId = b.dataset.compId; renderCompareView(); });
    });
    document.querySelectorAll(".cmp-slot-select").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        const slot = Number(e.target.dataset.slot);
        const next = state.compareIds.slice();
        next[slot] = e.target.value;
        state.compareIds = Array.from(new Set(next.filter(Boolean)));
        updateCompareCount();
        renderCompareView();
      });
    });
  }

  ctx.registerView("learn", renderLearnView);
  ctx.registerView("catalog", renderCatalogView);
  ctx.registerView("compare", renderCompareView);
})();
