// Экран «2. Модели и цены»: понятное сравнение 10 ИИ-платформ с переключателем режимов и раскрытием деталей
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { RIVALS, toolById, state, esc, ndaBadgeClass, sectionSubnavHtml, nextStepBannerHtml } = ctx;

  function renderModelsScatterSvg(providers, activeFilter) {
    const W = 880;
    const H = 370;
    const padL = 64;
    const padR = 138;
    const padT = 52;
    const padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const minX = 5.0;
    const maxX = 10.0;
    const minY = 7.5;
    const maxY = 10.0;

    const toX = (val) => padL + ((Math.max(minX, Math.min(maxX, val)) - minX) / (maxX - minX)) * plotW;
    const toY = (val) => padT + plotH - ((Math.max(minY, Math.min(maxY, val)) - minY) / (maxY - minY)) * plotH;

    const xTicks = [5, 6, 7, 8, 9, 10]
      .map((v) => {
        const x = toX(v);
        return `
          <line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${padT + plotH}" stroke="var(--border)" stroke-width="1" />
          <text x="${x.toFixed(1)}" y="${H - 22}" text-anchor="middle" font-size="11.5" font-weight="500" fill="var(--text-muted)">${v}</text>`;
      })
      .join("");

    const yTicks = [7.5, 8.0, 8.5, 9.0, 9.5, 10.0]
      .map((v) => {
        const y = toY(v);
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + plotW}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1" />
          <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="500" fill="var(--text-muted)">${v.toFixed(1)}</text>`;
      })
      .join("");

    const midX = toX(7.5);
    const midY = toY(8.6);

    const LABEL_LAYOUT = {
      claude: { text: "Claude · 9.7", dx: 16, dy: 4, anchor: "start" },
      chatgpt: { text: "ChatGPT · 9.3", dx: 0, dy: -15, anchor: "middle" },
      manus: { text: "Manus · 7.8", dx: 0, dy: -15, anchor: "middle" },
      grok: { text: "Grok + Build · 8.2", dx: 0, dy: -15, anchor: "middle" },
      kimi: { text: "Kimi · 8.4", dx: 0, dy: -15, anchor: "middle" },
      google: { text: "Google AI · 9.0", dx: -22, dy: -14, anchor: "end", line: true },
      deepseek: { text: "DeepSeek · 8.9", dx: 18, dy: -6, anchor: "start", line: true },
      qwen: { text: "Qwen 4 · 8.8", dx: -22, dy: 20, anchor: "end", line: true },
      openrouter: { text: "OpenRouter / Groq · 8.0", dx: -22, dy: -10, anchor: "end", line: true },
      ollama: { text: "Ollama · 7.9", dx: 18, dy: 6, anchor: "start", line: true }
    };

    const points = providers
      .map((p) => {
        const r = p.ratings || { code: 8, value: 8 };
        const isBest = activeFilter !== "all" && Array.isArray(p.bestFor) && p.bestFor.includes(activeFilter);
        const isDimmed = activeFilter !== "all" && !isBest;
        const cx = toX(r.value || 8);
        const cy = toY(r.code || 8);
        const color = p.ndaLevel === "safe" ? "#15803d" : p.ndaLevel === "paid_only" ? "#1d4ed8" : "#d97706";
        const cfg = LABEL_LAYOUT[p.id] || {
          text: `${String(p.name || "").split("(")[0].trim()} · ${(r.code || 0).toFixed(1)}`,
          dx: 0,
          dy: -14,
          anchor: "middle"
        };
        const lx = cx + cfg.dx;
        const ly = cy + cfg.dy;
        const lineEndX = cfg.anchor === "end" ? lx + 4 : cfg.anchor === "start" ? lx - 4 : lx;
        const lineEndY = ly - 3;

        return `
          <g data-jump-rival="${esc(p.id)}" style="opacity:${isDimmed ? "0.24" : "1"};cursor:pointer;transition:opacity .2s;">
            ${cfg.line ? `<line x1="${cx.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${lineEndX.toFixed(1)}" y2="${lineEndY.toFixed(1)}" stroke="${color}" stroke-opacity="0.55" stroke-width="1.3" />` : ""}
            ${isBest ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="15" fill="${color}" fill-opacity="0.18" />` : ""}
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isBest ? "8" : "6.8"}" fill="${color}" stroke="var(--bg-card)" stroke-width="2.2" />
            <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${cfg.anchor}" font-size="12" font-weight="${isBest ? "750" : "650"}" paint-order="stroke" stroke="var(--bg-card)" stroke-width="4" stroke-linejoin="round" fill="var(--text)">${esc(cfg.text)}</text>
          </g>`;
      })
      .join("");

    return `
      <div class="panel scatter-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">Карта позиционирования: Сила в коде vs Выгода и $0</h3>
            <p style="margin:3px 0 0;font-size:13.5px;color:var(--text-muted);">Выше — круче пишет код (шкала 7.5–10). Правее — дешевле тарифы и щедрее бесплатные лимиты (5–10). Клик по точке открывает карточку.</p>
          </div>
          <div class="scatter-legend">
            <span><i style="background:#15803d;"></i> NDA безопасно</span>
            <span><i style="background:#1d4ed8;"></i> NDA только Paid API</span>
            <span><i style="background:#d97706;"></i> Осторожно с данными</span>
          </div>
        </div>
        <div class="scatter-chart-wrap">
          <svg viewBox="0 0 ${W} ${H}" class="scatter-svg" role="img" aria-label="Карта 10 ИИ-моделей: сила в коде против цены">
            <rect x="${midX.toFixed(1)}" y="${padT}" width="${(padL + plotW - midX).toFixed(1)}" height="${(midY - padT).toFixed(1)}" fill="var(--accent)" fill-opacity="0.06" rx="8" />
            ${xTicks}
            ${yTicks}
            <line x1="${midX.toFixed(1)}" y1="${padT}" x2="${midX.toFixed(1)}" y2="${padT + plotH}" stroke="var(--accent)" stroke-opacity="0.35" stroke-dasharray="5 4" />
            <line x1="${padL}" y1="${midY.toFixed(1)}" x2="${padL + plotW}" y2="${midY.toFixed(1)}" stroke="var(--accent)" stroke-opacity="0.35" stroke-dasharray="5 4" />
            <text x="${padL}" y="${padT - 14}" text-anchor="start" font-size="12" font-weight="650" fill="var(--text-muted)">← Премиум для самой сложной логики</text>
            <text x="${padL + plotW}" y="${padT - 14}" text-anchor="end" font-size="12" font-weight="700" fill="var(--accent)">Золотой квадрат: сильный код + выгода / $0 →</text>
            <text x="${padL + plotW / 2}" y="${H - 4}" text-anchor="middle" font-size="12.5" font-weight="650" fill="var(--text-soft)">Выгода, цена API и бесплатные квоты $0 (5 → 10) →</text>
            <text x="18" y="${padT + plotH / 2}" text-anchor="middle" font-size="12.5" font-weight="650" fill="var(--text-soft)" transform="rotate(-90 18 ${padT + plotH / 2})">Сила в коде (7.5 → 10) →</text>
            ${points}
          </svg>
        </div>
      </div>`;
  }

  function renderRivalsView() {
    const filters = RIVALS.taskFilters || [];
    const activeFilter = state.rivalFilter || "all";
    const activeTab = state.rivalsTab || "overview";
    const expandAll = Boolean(state.rivalsExpandAll);
    const bannerText = (RIVALS.filterSummaries && RIVALS.filterSummaries[activeFilter]) || "";
    const providers = (RIVALS.providers || [])
      .slice()
      .sort((a, b) => (b.ratings?.overallVibe || 0) - (a.ratings?.overallVibe || 0));

    const filterBtnsHtml = filters
      .map(
        (f) => `<button class="cat-filter-btn ${activeFilter === f.id ? "active" : ""}" type="button" data-rival-filter="${esc(f.id)}">${esc(f.label)}</button>`
      )
      .join("");

    const summaryRowsHtml = providers
      .map((p, idx) => {
        const r = p.ratings || {};
        const isBest = activeFilter !== "all" && Array.isArray(p.bestFor) && p.bestFor.includes(activeFilter);
        return `
        <tr class="${isBest ? "row-highlighted" : ""}">
          <td>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="rank-num-badge">${idx + 1}</span>
              <div>
                <strong>${esc(p.name)}</strong>
                <div style="font-size:12px;color:var(--text-muted);">${esc(p.rankLabel || p.company)}</div>
              </div>
            </div>
          </td>
          <td>
            <strong>${(r.code || 0).toFixed(1)}/10</strong>
            <div style="font-size:11.5px;color:var(--text-muted);">Общий: ${(r.overallVibe || 0).toFixed(1)}</div>
          </td>
          <td style="font-size:13px;">${esc(p.freeTier)}</td>
          <td><span class="pill ${ndaBadgeClass(p.ndaLevel)}">${esc(p.ndaLabel || "Проверить")}</span></td>
          <td style="font-size:13px;">${esc(p.tableBest)}</td>
          <td>
            <button class="btn btn-sm btn-outline" type="button" data-jump-rival="${esc(p.id)}">Карточка →</button>
          </td>
        </tr>`;
      })
      .join("");

    const cardsHtml = providers
      .map((p, idx) => {
        const isBest = activeFilter !== "all" && Array.isArray(p.bestFor) && p.bestFor.includes(activeFilter);
        const isDimmed = activeFilter !== "all" && !isBest;
        const reason = isBest && p.bestForReason ? p.bestForReason[activeFilter] : "";
        const r = p.ratings || { code: 0, architecture: 0, value: 0, nda: 0 };
        const bars = [
          { lbl: "Код", val: r.code },
          { lbl: "Архитектура", val: r.architecture },
          { lbl: "Выгода / $0", val: r.value },
          { lbl: "Защита NDA", val: r.nda }
        ];
        return `
        <article id="rival-card-${esc(p.id)}" class="rival-card ${isBest ? "is-recommended" : ""} ${isDimmed ? "is-dimmed" : ""}">
          <div>
            <div class="rival-head">
              <div>
                <div class="rival-company">#${idx + 1} в рейтинге · ${esc(p.company)}</div>
                <h3>${esc(p.name)}</h3>
              </div>
              <span class="pill ${ndaBadgeClass(p.ndaLevel)}">${esc(p.ndaLabel || "")}</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
              <span class="pill" style="background:var(--bg-soft);color:var(--text);">${esc(p.rankLabel || "")}</span>
              ${isBest ? `<span class="pill" style="background:var(--accent-bg);color:var(--accent);">Рекомендовано под фильтр</span>` : ""}
            </div>
            <p class="rival-tagline">${esc(p.tagline)}</p>
          </div>

          ${reason ? `<div class="rival-reason-box"><strong>Почему подходит:</strong> ${esc(reason)}</div>` : ""}

          <div class="rating-bars-mini">
            ${bars
              .map(
                (b) => `
              <div class="rating-bar-line">
                <span>${esc(b.lbl)}</span>
                <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${Math.min(100, (b.val || 0) * 10)}%"></div></div>
                <strong>${(b.val || 0).toFixed(1)}</strong>
              </div>`
              )
              .join("")}
          </div>

          <div class="rival-quick-facts">
            <div class="quick-fact"><span>Бесплатно:</span> <strong>${esc(p.freeTier)}</strong></div>
            <div class="quick-fact"><span>Подписка:</span> <strong>${esc(p.paidPlan)}</strong></div>
          </div>

          <details class="rival-expand" ${expandAll || isBest ? "open" : ""}>
            <summary>Показать плюсы, минусы, модели и API-цены</summary>
            <div class="rival-expand-body">
              <div class="rival-meta-list" style="margin-bottom:12px;">
                <div><strong>Актуальные модели:</strong> ${esc(p.models)}</div>
                <div><strong>Стоимость API:</strong> ${esc(p.apiPrice)}</div>
                <div><strong>Лицензия и NDA:</strong> ${esc(p.licenseAndNda)}</div>
              </div>
              <div class="rival-lists">
                <div>
                  <strong style="color:var(--success);">Сильные стороны:</strong>
                  <ul>${(p.pros || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
                </div>
                <div>
                  <strong style="color:var(--danger);">Ограничения:</strong>
                  <ul>${(p.cons || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
                </div>
              </div>
            </div>
          </details>

          <div style="padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;">
            <span style="color:var(--text-muted);">${esc(p.googleEquivalent)}</span>
            ${p.toolId && toolById[p.toolId] ? `<button class="btn btn-sm btn-outline" type="button" data-open-tool="${esc(p.toolId)}">В каталоге →</button>` : ""}
          </div>
        </article>`;
      })
      .join("");

    const combosHtml = (RIVALS.combos || [])
      .map(
        (c) => `
      <article class="combo-card">
        <h4>${esc(c.title)}</h4>
        <div class="combo-audience">${esc(c.audience)}</div>
        <div class="combo-stack">${esc(c.stack)}</div>
        <p style="margin:0;font-size:14px;color:var(--text-soft);line-height:1.55;">${esc(c.why)}</p>
      </article>`
      )
      .join("");

    const overviewSection = `
      ${renderModelsScatterSvg(providers, activeFilter)}
      <div class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <h3 style="margin:0;">Сводная таблица 10 ИИ-экосистем</h3>
            <p style="margin:3px 0 0;font-size:13px;color:var(--text-muted);">Отсортировано по реальной пользе в разработке. Нажмите «Карточка →» для детального разбора.</p>
          </div>
          <button class="btn btn-sm btn-outline" type="button" data-rivals-tab="cards">Открыть все 10 карточек →</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Платформа</th>
                <th>Код</th>
                <th>Что дают за $0</th>
                <th>Статус NDA</th>
                <th>Главная суперсила</th>
                <th>Детали</th>
              </tr>
            </thead>
            <tbody>${summaryRowsHtml}</tbody>
          </table>
        </div>
      </div>`;

    const cardsSection = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:6px 0 16px;">
        <div>
          <h3 style="margin:0;font-size:19px;">Детальные карточки 10 платформ</h3>
          <p style="margin:3px 0 0;font-size:13.5px;color:var(--text-muted);">Главные цифры вынесены наверх, а списки плюсов/минусов аккуратно сворачиваются.</p>
        </div>
        <button class="btn btn-sm btn-outline" type="button" id="btn-toggle-expand-all">${expandAll ? "Свернуть подробности" : "Развернуть все подробности"}</button>
      </div>
      <div class="rivals-grid">${cardsHtml}</div>`;

    const combosSection = `
      <div style="margin:6px 0 16px;">
        <h3 style="margin:0;font-size:19px;">3 готовые связки под разный бюджет</h3>
        <p style="margin:4px 0 0;font-size:14px;color:var(--text-muted);">Оптимальные комбинации моделей, чтобы не переплачивать за лишние подписки.</p>
      </div>
      <div class="combos-grid">${combosHtml}</div>`;

    document.getElementById("view-rivals").innerHTML = `
      ${sectionSubnavHtml("models", "rivals")}
      <section class="visual-banner-card">
        <div class="visual-banner-copy">
          <span class="hero-kicker">Честное сравнение · Декабрь 2026</span>
          <h2>10 ИИ-моделей: кто сильнее в коде, где $0 и как не нарушить NDA</h2>
          <p>Выберите вашу задачу фильтром ниже — карта и рейтинг мгновенно подсветят лучших кандидатов.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
            <button class="btn btn-primary" type="button" data-go-view="quest">★ Проверить себя в квесте</button>
            <button class="btn btn-outline" type="button" data-go-view="matrix">Калькулятор токенов API</button>
          </div>
        </div>
        <div class="visual-banner-media">
          <img src="assets/models-landscape.jpg" alt="Сравнение облачных и локальных ИИ-моделей 2026" loading="lazy" />
        </div>
      </section>

      <div class="filter-panel-clean">
        <div class="filter-panel-label">1. Фильтр по задаче или бюджету:</div>
        <div class="cat-pills-row" style="margin-bottom:10px;">${filterBtnsHtml}</div>
        <div class="rivals-banner" style="margin-bottom:0;">${esc(bannerText)}</div>
      </div>

      <div class="workspace-tabs" role="tablist" aria-label="Режим просмотра моделей">
        <button class="workspace-tab ${activeTab === "overview" ? "active" : ""}" type="button" data-rivals-tab="overview">1. Карта и сводная таблица</button>
        <button class="workspace-tab ${activeTab === "cards" ? "active" : ""}" type="button" data-rivals-tab="cards">2. Карточки платформ (10)</button>
        <button class="workspace-tab ${activeTab === "combos" ? "active" : ""}" type="button" data-rivals-tab="combos">3. Готовые связки (3)</button>
      </div>

      ${activeTab === "overview" ? overviewSection : activeTab === "cards" ? cardsSection : combosSection}

      ${nextStepBannerHtml("Следующий раздел · 3 из 5", "Посчитайте стоимость заказа для клиента и заберите шаблон SPEC.md", "Реальные рыночные вилки Fiverr, Upwork и Израиля (₪ / $) + 4 готовых документа в репозиторий.", "vibecoding", "Перейти к «Смета и шаблоны» →")}
    `;

    document.querySelectorAll("[data-rival-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rivalFilter = btn.dataset.rivalFilter;
        renderRivalsView();
      });
    });

    document.querySelectorAll("[data-rivals-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rivalsTab = btn.dataset.rivalsTab;
        renderRivalsView();
      });
    });

    document.querySelectorAll("[data-jump-rival]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.jumpRival;
        state.rivalsTab = "cards";
        renderRivalsView();
        setTimeout(() => {
          const el = document.getElementById(`rival-card-${id}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            const det = el.querySelector("details");
            if (det) det.open = true;
          }
        }, 40);
      });
    });

    const expandBtn = document.getElementById("btn-toggle-expand-all");
    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        state.rivalsExpandAll = !state.rivalsExpandAll;
        renderRivalsView();
      });
    }
  }

  ctx.registerView("rivals", renderRivalsView);
})();
