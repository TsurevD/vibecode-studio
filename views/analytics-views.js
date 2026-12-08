// Экраны графа взаимосвязей, калькулятора цен Gemini 4 и 2-недельного дайджеста обновлений
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const {
    META,
    LEARNING,
    RIVALS,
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
    sectionSubnavHtml,
    catalogSubnavHtml
  } = ctx;

  function renderGraphView() {
    const W = 960;
    const H = 560;
    const cx = W / 2;
    const cy = H / 2;

    const visibleTools = state.graphCategory === "all"
      ? TOOLS
      : TOOLS.filter((t) => t.categoryId === state.graphCategory);

    const nodes = {};
    if (state.graphCategory !== "all") {
      const cat = catById[state.graphCategory] || { color: "#1d4ed8" };
      const count = visibleTools.length;
      const radius = count <= 2 ? 140 : 185;
      visibleTools.forEach((t, ti) => {
        const angle = (ti / Math.max(1, count)) * Math.PI * 2 - Math.PI / 2;
        nodes[t.id] = {
          tool: t,
          color: cat.color,
          x: cx + Math.cos(angle) * radius,
          y: cy + Math.sin(angle) * radius
        };
      });
    } else {
      const catCount = META.categories.length;
      META.categories.forEach((cat, ci) => {
        const catTools = visibleTools.filter((t) => t.categoryId === cat.id);
        const baseAngle = (ci / catCount) * Math.PI * 2 - Math.PI / 2;
        const spread = (Math.PI * 2) / catCount;
        catTools.forEach((t, ti) => {
          const frac = catTools.length === 1 ? 0.5 : (ti + 0.5) / catTools.length;
          const angle = baseAngle + (frac - 0.5) * spread * 0.78;
          const radius = ti % 2 === 0 ? 220 : 145;
          nodes[t.id] = {
            tool: t,
            color: cat.color,
            x: cx + Math.cos(angle) * radius,
            y: cy + Math.sin(angle) * radius
          };
        });
      });
    }

    const edges = [];
    const seenEdge = new Set();
    visibleTools.forEach((t) => {
      if (state.graphEdgeFilter === "all" || state.graphEdgeFilter === "integrations") {
        (t.integrations || []).forEach((targetId) => {
          if (!nodes[targetId] || targetId === t.id) return;
          const key = ["int", [t.id, targetId].sort().join("|")].join(":");
          if (!seenEdge.has(key)) {
            seenEdge.add(key);
            edges.push({ from: t.id, to: targetId, kind: "integration" });
          }
        });
      }
      if (state.graphEdgeFilter === "all" || state.graphEdgeFilter === "overlaps") {
        (t.overlaps || []).forEach((targetId) => {
          if (!nodes[targetId] || targetId === t.id) return;
          const key = ["ovl", [t.id, targetId].sort().join("|")].join(":");
          if (!seenEdge.has(key)) {
            seenEdge.add(key);
            edges.push({ from: t.id, to: targetId, kind: "overlap" });
          }
        });
      }
    });

    const selected = toolById[state.graphSelectedId] && nodes[state.graphSelectedId]
      ? toolById[state.graphSelectedId]
      : visibleTools[0];

    const connectedIds = new Set([selected ? selected.id : ""]);
    edges.forEach((e) => {
      if (selected && (e.from === selected.id || e.to === selected.id)) {
        connectedIds.add(e.from);
        connectedIds.add(e.to);
      }
    });

    const edgesSvg = edges
      .map((e) => {
        const a = nodes[e.from];
        const b = nodes[e.to];
        const isHot = selected && (e.from === selected.id || e.to === selected.id);
        const stroke = e.kind === "overlap" ? "#d97706" : "#1d4ed8";
        const dash = e.kind === "overlap" ? 'stroke-dasharray="5,4"' : "";
        const opacity = isHot ? 0.92 : 0.14;
        const width = isHot ? 2.2 : 1;
        return `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${stroke}" stroke-width="${width}" stroke-opacity="${opacity}" ${dash} />`;
      })
      .join("");

    const nodesSvg = Object.values(nodes)
      .map((n) => {
        const isSel = selected && n.tool.id === selected.id;
        const isConn = connectedIds.has(n.tool.id);
        const op = isConn ? 1 : 0.3;
        const r = isSel ? 12 : 8.5;
        const label = n.tool.name.split(" (")[0];
        return `
        <g class="graph-node" data-graph-node="${esc(n.tool.id)}" style="cursor:pointer;opacity:${op}">
          <circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${r}" fill="${n.color}" stroke="var(--bg-card)" stroke-width="${isSel ? 3 : 1.5}" />
          <text x="${n.x.toFixed(1)}" y="${(n.y + 19).toFixed(1)}" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="${isSel ? 700 : 500}">${esc(label)}</text>
        </g>`;
      })
      .join("");

    const sideHtml = selected
      ? `
      <div class="panel" style="margin:0;">
        ${categoryPill(selected.categoryId)} ${statusPill(selected.status)}
        <h3 style="margin-top:10px;">${esc(selected.name)}</h3>
        <p style="font-size:13px;color:var(--text-soft);">${esc(selected.simpleExplanation)}</p>
        <div style="margin:10px 0;">${verdictPill(selected.verdict)}</div>
        <h4 style="margin:12px 0 6px;font-size:13px;">Интеграции</h4>
        <div class="chips-wrap">${(selected.integrations || []).map(toolChip).join("") || "<span style='font-size:12px;color:var(--text-muted)'>Нет прямых связей в выборке</span>"}</div>
        <h4 style="margin:12px 0 6px;font-size:13px;">Дублирование функций</h4>
        <div class="chips-wrap">${(selected.overlaps || []).map(toolChip).join("") || "<span style='font-size:12px;color:var(--text-muted)'>Явных пересечений нет</span>"}</div>
        <div style="margin-top:14px;">
          <button class="btn btn-primary" type="button" data-open-tool="${esc(selected.id)}">Открыть полную карточку →</button>
        </div>
      </div>`
      : "";

    document.getElementById("view-graph").innerHTML = `
      ${catalogSubnavHtml("graph")}
      <div class="section-header">
        <div>
          <h2>Схема взаимосвязей и дублирований</h2>
          <p>Кликните на узел графа, чтобы подсветить интеграции (сплошная линия) и пересечения функций (пунктир)</p>
        </div>
      </div>

      <div class="filter-bar">
        <div class="filter-field">
          <label for="g-edge">Тип связей</label>
          <select id="g-edge">
            <option value="all" ${state.graphEdgeFilter === "all" ? "selected" : ""}>Все связи (Интеграции + Дублирование)</option>
            <option value="integrations" ${state.graphEdgeFilter === "integrations" ? "selected" : ""}>Только интеграции</option>
            <option value="overlaps" ${state.graphEdgeFilter === "overlaps" ? "selected" : ""}>Только дублирование (Overlaps)</option>
          </select>
        </div>
        <div class="filter-field">
          <label for="g-cat">Фокус по категории</label>
          <select id="g-cat">
            <option value="all" ${state.graphCategory === "all" ? "selected" : ""}>Все 8 категорий</option>
            ${META.categories.map((c) => `<option value="${c.id}" ${state.graphCategory === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="legend-row">
        <span><span class="dot" style="background:#1d4ed8"></span> Сплошная — интеграция / связка в работе</span>
        <span><span class="dot" style="background:#d97706"></span> Пунктир — пересечение / дублирование функций</span>
      </div>

      <div class="viz-layout">
        <div class="svg-stage">
          <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Граф взаимосвязей инструментов Google">
            ${edgesSvg}
            ${nodesSvg}
          </svg>
        </div>
        <div>${sideHtml}</div>
      </div>
    `;

    document.getElementById("g-edge").addEventListener("change", (e) => { state.graphEdgeFilter = e.target.value; renderGraphView(); });
    document.getElementById("g-cat").addEventListener("change", (e) => { state.graphCategory = e.target.value; renderGraphView(); });
    document.querySelectorAll("[data-graph-node]").forEach((g) => {
      g.addEventListener("click", () => { state.graphSelectedId = g.dataset.graphNode; renderGraphView(); });
    });
  }

  function calculateModelCost(m) {
    if (m.inputPer1M === 0 && m.outputPer1M === 0) return { total: 0, note: "$0.00" };
    const cacheShare = m.supportsSsdCache ? state.calcCacheHitPct / 100 : 0;
    const effectiveInput = state.calcInputM * (1 - cacheShare) + state.calcInputM * cacheShare * 0.25;
    let total = effectiveInput * m.inputPer1M + state.calcOutputM * m.outputPer1M;
    if (state.calcBatch && m.supportsBatch) total *= 0.5;
    return { total, note: `$${total.toFixed(2)} / мес` };
  }

  function renderMatrixView() {
    const models = LEARNING.calculatorModels || [];
    const calcRows = models.map((m) => {
      const res = calculateModelCost(m);
      return { model: m, total: res.total, label: res.note };
    });
    const paidOnly = calcRows.filter((r) => r.model.inputPer1M > 0);
    const minPaid = paidOnly.length ? Math.min(...paidOnly.map((r) => r.total)) : 0;

    const calcTableHtml = calcRows
      .map((r) => {
        const isBestPaid = r.model.inputPer1M > 0 && Math.abs(r.total - minPaid) < 0.001;
        return `
        <tr class="${isBestPaid ? "calc-best-row" : ""}">
          <td><strong>${esc(r.model.name)}</strong></td>
          <td>$${r.model.inputPer1M.toFixed(2)} / $${r.model.outputPer1M.toFixed(2)}</td>
          <td>${r.model.supportsBatch ? "Да (-50%)" : "—"}</td>
          <td>${r.model.supportsSsdCache ? "Да (SSD 12 ч)" : "—"}</td>
          <td><strong>${esc(r.label)}</strong>${isBestPaid ? ' <span class="pill" style="background:rgba(5,150,105,0.18);color:#10b981;">Самый выгодный Paid</span>' : ""}</td>
          <td style="font-size:12.5px;color:var(--text-soft);">${esc(r.model.note)}</td>
        </tr>`;
      })
      .join("");

    const W = 900;
    const H = 480;
    const pad = 78;
    const plotW = W - pad * 2;
    const plotH = H - pad * 2;
    const toX = (costVal) => pad + ((costVal - 1) / 9) * plotW;
    const toY = (val) => H - pad - ((val - 1) / 9) * plotH;
    const landmarkIds = new Set(["google-antigravity", "vertex-ai", "cloud-spanner"]);

    const dotsSvg = TOOLS.map((t, i) => {
      const c = catById[t.categoryId];
      const valueScore = (t.scores.practicality + t.scores.commercialPotential) / 2;
      const jx = ((i % 5) - 2) * 5;
      const jy = (((i * 3) % 5) - 2) * 5;
      const x = Math.max(pad + 14, Math.min(W - pad - 14, toX(t.scores.costValue) + jx));
      const y = Math.max(pad + 18, Math.min(H - pad - 14, toY(valueScore) + jy));
      const short = t.name.split(" (")[0];
      const anchor = x > W - 165 ? "end" : x < 165 ? "start" : "middle";
      const showLabel = landmarkIds.has(t.id);
      return `
        <g style="cursor:pointer" data-open-tool="${esc(t.id)}">
          <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" fill="${c.color}" stroke="var(--bg-card)" stroke-width="1.5" opacity="0.92">
            <title>${esc(t.name)} — Выгода по цене: ${t.scores.costValue}/10, Польза/коммерция: ${valueScore.toFixed(1)}/10</title>
          </circle>
          ${showLabel ? `<text x="${x.toFixed(1)}" y="${(y - 12).toFixed(1)}" text-anchor="${anchor}" fill="currentColor" font-size="10.5" font-weight="600">${esc(short)}</text>` : ""}
        </g>`;
    }).join("");

    const rowsHtml = TOOLS.slice()
      .sort((a, b) => b.scores.costValue - a.scores.costValue || b.scores.practicality - a.scores.practicality)
      .map((t) => `
        <tr>
          <td class="mx-name-cell"><button class="tool-chip mx-tool-chip" type="button" data-open-tool="${esc(t.id)}"><span class="dot" style="background:${catById[t.categoryId].color}"></span><span>${esc(t.name)}</span></button></td>
          <td class="mx-nowrap">${esc(costLabel(t.costTier))}</td>
          <td class="mx-nowrap"><strong>${t.scores.costValue}/10</strong></td>
          <td class="mx-nowrap"><strong>${t.scores.practicality}/10</strong></td>
          <td class="mx-price-cell">${esc(t.pricingAndFreeLimits)}</td>
          <td class="mx-verdict-cell">${verdictPill(t.verdict)}</td>
        </tr>`)
      .join("");

    document.getElementById("view-matrix").innerHTML = `
      ${sectionSubnavHtml("models", "matrix")}
      <div class="section-header">
        <div>
          <h2>Калькулятор стоимости Gemini 4 и матрица бесплатных лимитов</h2>
          <p>Рассчитайте примерный месячный чек с учётом Batch API (-50%) и SSD-кэша или найдите бесплатную альтернативу</p>
        </div>
      </div>

      <div class="panel">
        <h3>Калькулятор стоимости токенов (оценка по тарифам 2026-12-04)</h3>
        <div class="calc-grid">
          <div class="filter-field">
            <label for="c-in">Входные токены (млн / мес)</label>
            <input id="c-in" type="number" min="0" max="10000" step="1" value="${state.calcInputM}" />
          </div>
          <div class="filter-field">
            <label for="c-out">Выходные токены (млн / мес)</label>
            <input id="c-out" type="number" min="0" max="10000" step="0.5" value="${state.calcOutputM}" />
          </div>
          <div class="filter-field">
            <label for="c-cache">Попадания в SSD-кэш Gemini 4: <strong id="c-cache-val">${state.calcCacheHitPct}%</strong></label>
            <input id="c-cache" type="range" min="0" max="80" step="10" value="${state.calcCacheHitPct}" />
          </div>
          <div class="filter-field" style="display:flex;align-items:flex-end;">
            <label style="display:flex;align-items:center;gap:8px;text-transform:none;font-size:13.5px;color:var(--text);cursor:pointer;">
              <input id="c-batch" type="checkbox" ${state.calcBatch ? "checked" : ""} />
              Асинхронный Batch API (-50%)
            </label>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Модель / Вариант</th><th>Ставка In / Out за 1M</th><th>Batch API</th><th>Кэш</th><th>Оценка в месяц</th><th>Комментарий</th></tr>
            </thead>
            <tbody>${calcTableHtml}</tbody>
          </table>
        </div>
        <p style="margin:10px 0 0;font-size:12px;color:var(--text-muted);">Примечание: экономия на кэшировании указана ориентировочно (до 75% на повторяющихся входных префиксах). Точные ставки проверяйте в официальном прайсинге <code>ai.google.dev</code>.</p>
      </div>

      <div class="svg-stage" style="margin-bottom:20px;">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Матрица стоимости и возможностей">
          <rect x="${pad}" y="${pad}" width="${plotW}" height="${plotH}" fill="none" stroke="rgba(148,163,184,0.3)" />
          <line x1="${pad + plotW / 2}" y1="${pad}" x2="${pad + plotW / 2}" y2="${H - pad}" stroke="rgba(148,163,184,0.25)" stroke-dasharray="4,4" />
          <line x1="${pad}" y1="${pad + plotH / 2}" x2="${W - pad}" y2="${pad + plotH / 2}" stroke="rgba(148,163,184,0.25)" stroke-dasharray="4,4" />
          <text x="${W - pad}" y="${pad - 18}" text-anchor="end" fill="#15803d" font-size="11.5" font-weight="700">ЗОНА МАКСИМАЛЬНОЙ ВЫГОДЫ ($0 + высокая польза)</text>
          <text x="${pad}" y="${pad - 18}" text-anchor="start" fill="#b45309" font-size="11.5" font-weight="700">МОЩНО / ENTERPRISE</text>
          <text x="${pad + 10}" y="${pad + plotH / 2 + 22}" text-anchor="start" fill="#b91c1c" font-size="11.5" font-weight="700">DEPRECATED (не тратить время)</text>
          <text x="${W / 2}" y="${H - 16}" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">Выгода по стоимости / доступность Free Tier (1 → 10) [Экспертная оценка]</text>
          <text x="16" y="${H / 2}" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600" transform="rotate(-90 16 ${H / 2})">Польза и коммерческий потенциал (1 → 10)</text>
          ${dotsSvg}
        </svg>
      </div>

      <div class="panel">
        <h3>Сводка бесплатных лимитов и стоимости по всем ${TOOLS.length} инструментам (проверено 2026-12-08)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Инструмент</th><th>Категория цены</th><th>Выгода</th><th>Польза</th><th>Проверенные цены и бесплатные лимиты</th><th>Решение</th></tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById("c-in").addEventListener("input", (e) => { state.calcInputM = Math.max(0, Number(e.target.value) || 0); renderMatrixView(); });
    document.getElementById("c-out").addEventListener("input", (e) => { state.calcOutputM = Math.max(0, Number(e.target.value) || 0); renderMatrixView(); });
    document.getElementById("c-cache").addEventListener("input", (e) => { state.calcCacheHitPct = Number(e.target.value) || 0; renderMatrixView(); });
    document.getElementById("c-batch").addEventListener("change", (e) => { state.calcBatch = e.target.checked; renderMatrixView(); });
  }

  ctx.registerView("graph", renderGraphView);
  ctx.registerView("matrix", renderMatrixView);
})();
