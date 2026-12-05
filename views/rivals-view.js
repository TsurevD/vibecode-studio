// Экран «Сравнение ИИ (10)»: объективный рейтинг платных, бесплатных и локальных моделей
(function () {
  "use strict";
  const ctx = window.ExplorerCtx;
  if (!ctx) return;

  const { RIVALS, toolById, state, esc, ndaBadgeClass, sectionSubnavHtml, nextStepBannerHtml } = ctx;

  function renderRivalsView() {
    const filters = RIVALS.taskFilters || [];
    const activeFilter = state.rivalFilter || "all";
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
        return `
        <tr>
          <td>
            <strong>${idx + 1}. ${esc(p.name)}</strong>
            <div style="font-size:12px;color:var(--text-muted);">${esc(p.rankLabel || p.company)}</div>
          </td>
          <td><strong>${(r.code || 0).toFixed(1)}/10</strong><div style="font-size:11.5px;color:var(--text-muted);">Итог: ${(r.overallVibe || 0).toFixed(1)}</div></td>
          <td style="font-size:12.5px;">${esc(p.freeTier)}</td>
          <td><span class="pill ${ndaBadgeClass(p.ndaLevel)}">${esc(p.ndaLabel || "Проверить")}</span></td>
          <td style="font-size:12.5px;">${esc(p.tableBest)}</td>
          <td style="font-size:12.5px;color:var(--text-muted);">${esc(p.tableWeak)}</td>
        </tr>`;
      })
      .join("");

    const cardsHtml = providers
      .map((p) => {
        const isBest = activeFilter !== "all" && Array.isArray(p.bestFor) && p.bestFor.includes(activeFilter);
        const isDimmed = activeFilter !== "all" && !isBest;
        const reason = isBest && p.bestForReason ? p.bestForReason[activeFilter] : "";
        const r = p.ratings || { code: 0, architecture: 0, value: 0, nda: 0 };
        const bars = [
          { lbl: "Код / вайбкод", val: r.code },
          { lbl: "Архитектура", val: r.architecture },
          { lbl: "Цена и $0", val: r.value },
          { lbl: "NDA клиента", val: r.nda }
        ];
        return `
        <article class="rival-card ${isBest ? "is-recommended" : ""} ${isDimmed ? "is-dimmed" : ""}">
          <div>
            <div class="rival-head">
              <div>
                <div class="rival-company">${esc(p.company)} · ${esc(p.categoryTag || "")}</div>
                <h3>${esc(p.name)}</h3>
              </div>
              <span class="pill ${ndaBadgeClass(p.ndaLevel)}">${esc(p.ndaLabel || "")}</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="pill" style="background:var(--bg-soft);color:var(--text);">${esc(p.rankLabel || "")}</span>
              ${isBest ? `<span class="pill" style="background:var(--accent-bg);color:var(--accent);">Лучший выбор под фильтр</span>` : ""}
            </div>
            <p class="rival-tagline">${esc(p.tagline)}</p>
          </div>

          ${reason ? `<div class="rival-reason-box"><strong>Почему подходит сюда:</strong> ${esc(reason)}</div>` : ""}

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

          <div class="rival-meta-list">
            <div><strong>Модели:</strong> ${esc(p.models)}</div>
            <div><strong>Бесплатно:</strong> ${esc(p.freeTier)}</div>
            <div><strong>Подписка:</strong> ${esc(p.paidPlan)}</div>
            <div><strong>API:</strong> ${esc(p.apiPrice)}</div>
            <div><strong>Лицензия и NDA:</strong> ${esc(p.licenseAndNda)}</div>
          </div>

          <div class="rival-lists">
            <div>
              <strong style="color:var(--success);">Где силён:</strong>
              <ul>${(p.pros || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
            <div>
              <strong style="color:var(--danger);">Честные минусы:</strong>
              <ul>${(p.cons || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            </div>
          </div>

          <div style="padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12.5px;">
            <span style="color:var(--text-muted);">${esc(p.googleEquivalent)}</span>
            ${p.toolId && toolById[p.toolId] ? `<button class="btn btn-sm btn-outline" type="button" data-open-tool="${esc(p.toolId)}">Открыть в каталоге →</button>` : ""}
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
        <p style="margin:0;font-size:13.5px;color:var(--text-soft);">${esc(c.why)}</p>
      </article>`
      )
      .join("");

    document.getElementById("view-rivals").innerHTML = `
      ${sectionSubnavHtml("models", "rivals")}
      <div class="section-header">
        <div>
          <h2>Объективное сравнение 10 ИИ-моделей и платформ (дек. 2026)</h2>
          <p>Честная оценка: кто сильнее по коду, где реально бесплатно (DeepSeek, Qwen, Ollama, OpenRouter), а что нельзя брать под NDA</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary" type="button" data-go-view="vibecoding">Шаблоны и расчёт сделки →</button>
          <button class="btn btn-outline" type="button" data-go-view="matrix">Калькулятор цен</button>
        </div>
      </div>

      <div class="cat-pills-row">${filterBtnsHtml}</div>
      <div class="rivals-banner">${esc(bannerText)}</div>

      <div class="panel">
        <h3>Сводный рейтинг: кто реально сильнее (отсортировано по силе для разработки)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Платформа и роль</th>
                <th>Код (1–10)</th>
                <th>Бесплатный доступ</th>
                <th>Лицензия / NDA</th>
                <th>В чём сильнее всех</th>
                <th>Главный минус</th>
              </tr>
            </thead>
            <tbody>${summaryRowsHtml}</tbody>
          </table>
        </div>
      </div>

      <h3 class="section-title-sm">Подробные карточки по всем 10 платформам</h3>
      <p class="section-sub-sm">Нажмите фильтр сверху, чтобы выделить победителей под вашу задачу или бюджет.</p>
      <div class="rivals-grid">${cardsHtml}</div>

      <h3 class="section-title-sm">3 проверенные связки под разный бюджет</h3>
      <p class="section-sub-sm">Необязательно платить за всё — комбинируйте сильные стороны каждой платформы.</p>
      <div class="combos-grid">${combosHtml}</div>

      ${nextStepBannerHtml("Следующий шаг маршрута · 3 из 5", "Подготовить SPEC.md, смету клиенту и юридическую базу", "Заберите 4 готовых шаблона, посчитайте маржу заказа и проверьте лицензии/NDA.", "vibecoding", "Перейти к «3. Проекты и продажа» →")}
    `;

    document.querySelectorAll("[data-rival-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.rivalFilter = btn.dataset.rivalFilter;
        renderRivalsView();
      });
    });
  }

  ctx.registerView("rivals", renderRivalsView);
})();
